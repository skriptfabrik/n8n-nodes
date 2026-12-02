import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestOptions,
  JsonObject,
} from 'n8n-workflow';
import { NodeApiError, sleep } from 'n8n-workflow';

export type OttoMarketRequestData = {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  uri: string;
  body: Record<string, unknown> | Record<string, unknown>[] | string;
};

export type OttoMarketRequestOptions<T> = {
  /**
   * Called after each page. Return `true` to stop before the next page is
   * requested, e.g. once enough results have been collected.
   */
  stopPagination?: (pages: T[]) => boolean;
};

interface OttoMarketResponse extends IDataObject {
  links?: { rel: string; href: string }[];
}

const credentialIdentifier = 'ottoMarketApi';

/** How often a request is retried after HTTP 429 Too Many Requests. */
const maxRateLimitRetries = 5;

/** Wait time before the first retry if the API sends no `Retry-After`. */
const initialRetryDelay = 1000;

/** Upper bound for a single wait, also for a `Retry-After` value. */
const maxRetryDelay = 60000;

async function getOttoMarketBaseUrl(this: IExecuteFunctions): Promise<string> {
  const credentials = await this.getCredentials(credentialIdentifier);

  return credentials['environment'] === 'sandbox'
    ? 'https://sandbox.api.otto.market'
    : 'https://api.otto.market';
}

/**
 * Returns the wait time in milliseconds requested by a `Retry-After` header,
 * which is either a number of seconds or an HTTP date.
 */
function parseRetryAfter(value: unknown): number | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return undefined;
  }

  const seconds = Number(value);

  if (Number.isFinite(seconds)) {
    return Math.max(0, seconds * 1000);
  }

  const date = Date.parse(String(value));

  return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

function getRateLimitRetryAfter(error: unknown): number | null | undefined {
  const apiError = error as {
    httpCode?: string | null;
    cause?: {
      status?: number;
      response?: { status?: number; headers?: Record<string, unknown> };
    };
  };

  const status =
    apiError.httpCode ??
    apiError.cause?.response?.status?.toString() ??
    apiError.cause?.status?.toString();

  if (status !== '429') {
    return null;
  }

  return parseRetryAfter(apiError.cause?.response?.headers?.['retry-after']);
}

async function requestWithRateLimitRetries<T>(
  this: IExecuteFunctions,
  options: IHttpRequestOptions,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return (await this.helpers.httpRequestWithAuthentication.call(
        this,
        credentialIdentifier,
        options,
      )) as T;
    } catch (error) {
      const retryAfter = getRateLimitRetryAfter(error);

      if (retryAfter === null || attempt >= maxRateLimitRetries) {
        throw new NodeApiError(this.getNode(), error as JsonObject);
      }

      await sleep(
        Math.min(retryAfter ?? initialRetryDelay * 2 ** attempt, maxRetryDelay),
      );
    }
  }
}

/**
 * Sends a request to the OTTO Market API and follows the `next` links of
 * paginated responses. Returns the response body of every page.
 */
export async function ottoMarketApiRequest<T extends OttoMarketResponse>(
  this: IExecuteFunctions,
  requestData: OttoMarketRequestData,
  itemIndex: number,
  options: OttoMarketRequestOptions<T> = {},
): Promise<T[]> {
  const baseUrl = await getOttoMarketBaseUrl.call(this);
  const pages: T[] = [];
  let uri: string | undefined = requestData.uri;

  try {
    while (uri !== undefined) {
      // Only keep path and query, so that the token is never sent to a host
      // other than the OTTO Market API, even if a `next` link is absolute.
      const { pathname, search } = new URL(uri, baseUrl);

      const page: T = await requestWithRateLimitRetries.call<
        IExecuteFunctions,
        [IHttpRequestOptions],
        Promise<T>
      >(this, {
        method: requestData.method,
        url: `${baseUrl}${pathname}${search}`,
        headers: {
          Accept: 'application/json',
        },
        body: requestData.body === '' ? undefined : requestData.body,
        json: true,
      });

      pages.push(page);

      if (options.stopPagination?.(pages)) {
        break;
      }

      uri = page?.links?.find((link) => link.rel === 'next')?.href;
    }
  } catch (error) {
    const apiError = new NodeApiError(this.getNode(), error as JsonObject, {
      itemIndex,
    });

    // Wrapping an error that is already a NodeApiError returns it unchanged,
    // without the item index, so set it on the error itself.
    apiError.context.itemIndex = itemIndex;

    throw apiError;
  }

  return pages;
}
