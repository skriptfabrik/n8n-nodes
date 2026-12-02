import type {
  Icon,
  IAuthenticateGeneric,
  ICredentialDataDecryptedObject,
  ICredentialTestRequest,
  ICredentialType,
  IHttpRequestHelper,
  INodeProperties,
} from 'n8n-workflow';

type TokenResponse = {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_expires_in: number;
  token_type: string;
  'not-before-policy': number;
  session_state: string;
  scope: string;
};

export class OttoMarketApi implements ICredentialType {
  name = 'ottoMarketApi';

  displayName = 'OTTO Market API';

  icon: Icon = {
    dark: 'file:../icons/Otto.svg',
    light: 'file:../icons/Otto.svg',
  };

  documentationUrl =
    "https://api.otto.market/docs#section/OTTO-Market-API-Developer's-Guide/Authorization-(OAuth2)";

  properties: INodeProperties[] = [
    {
      displayName: 'Environment',
      name: 'environment',
      type: 'options',
      options: [
        {
          name: 'Production',
          value: 'production',
        },
        {
          name: 'Sandbox',
          value: 'sandbox',
        },
      ],
      default: 'production',
      description:
        'The OTTO Market environment. The sandbox needs its own credentials.',
    },
    {
      displayName: 'Grant Type',
      name: 'grantType',
      type: 'options',
      options: [
        {
          name: 'Client Credentials (Recommended)',
          value: 'clientCredentials',
          description:
            'Client ID and client secret of an app created in the OTTO Partner Connect portal',
        },
        {
          name: 'Password (Legacy)',
          value: 'password',
          description:
            'Username and password of an OTTO Market API user. No longer documented by OTTO.',
        },
      ],
      // Credentials created before the grant type was added use the password
      // grant, and n8n fills in the default for fields that are missing.
      default: 'password',
    },
    {
      displayName: 'Client ID',
      name: 'clientId',
      type: 'string',
      displayOptions: {
        show: {
          grantType: ['clientCredentials'],
        },
      },
      required: true,
      default: '',
    },
    {
      displayName: 'Client Secret',
      name: 'clientSecret',
      type: 'string',
      typeOptions: {
        password: true,
      },
      displayOptions: {
        show: {
          grantType: ['clientCredentials'],
        },
      },
      required: true,
      default: '',
    },
    {
      displayName: 'Scopes',
      name: 'scopes',
      type: 'multiOptions',
      options: [
        {
          name: 'Orders',
          value: 'orders',
        },
        {
          name: 'Products',
          value: 'products',
        },
        {
          name: 'Returns',
          value: 'returns',
        },
      ],
      displayOptions: {
        show: {
          grantType: ['clientCredentials'],
        },
      },
      default: ['orders', 'products', 'returns'],
      description:
        'The APIs the access token is requested for. Select at least one. They must be enabled for the app.',
    },
    {
      displayName: 'Username',
      name: 'username',
      type: 'string',
      placeholder: 'username',
      displayOptions: {
        show: {
          grantType: ['password'],
        },
      },
      required: true,
      default: undefined,
    },
    {
      displayName: 'Password',
      name: 'password',
      type: 'string',
      typeOptions: {
        password: true,
      },
      displayOptions: {
        show: {
          grantType: ['password'],
        },
      },
      required: true,
      default: undefined,
    },
    {
      displayName: 'Access Token',
      name: 'accessToken',
      type: 'hidden',
      typeOptions: {
        expirable: true,
        password: true,
      },
      default: undefined,
    },
  ];

  async preAuthentication(
    this: IHttpRequestHelper,
    credentials: ICredentialDataDecryptedObject,
  ) {
    if (
      credentials['grantType'] === 'clientCredentials' &&
      ((credentials['scopes'] as string[] | undefined) ?? []).length === 0
    ) {
      throw new Error(
        'Select at least one scope in the OTTO Market credential',
      );
    }

    const response = (await this.helpers.httpRequest({
      method: 'POST',
      url:
        credentials['environment'] === 'sandbox'
          ? 'https://sandbox.api.otto.market/v1/token'
          : 'https://api.otto.market/v1/token',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
      },
      body:
        credentials['grantType'] === 'clientCredentials'
          ? new URLSearchParams({
              grant_type: 'client_credentials',
              client_id: credentials['clientId'] as string,
              client_secret: credentials['clientSecret'] as string,
              scope: (
                (credentials['scopes'] as string[] | undefined) ?? []
              ).join(' '),
            })
          : new URLSearchParams({
              username: credentials['username'] as string,
              password: credentials['password'] as string,
              grant_type: 'password',
              client_id: 'token-otto-api',
            }),
    })) as TokenResponse;

    return {
      accessToken: response.access_token,
    };
  }

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.accessToken}}',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL:
        '={{ $credentials.environment === "sandbox" ? "https://sandbox.api.otto.market" : "https://api.otto.market" }}',
      // Request an API the token has a scope for, preferring products as
      // before. Password grant tokens are not limited by scopes.
      url: '={{ $credentials.grantType !== "clientCredentials" || ($credentials.scopes ?? []).includes("products") ? "/v5/products" : ($credentials.scopes ?? []).includes("orders") ? "/v4/orders" : "/v3/returns" }}',
      qs: {
        limit: 1,
      },
    },
  };
}
