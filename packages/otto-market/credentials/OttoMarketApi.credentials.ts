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
      displayName: 'Username',
      name: 'username',
      type: 'string',
      placeholder: 'username',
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
    const response = (await this.helpers.httpRequest({
      method: 'POST',
      url:
        credentials['environment'] === 'sandbox'
          ? 'https://sandbox.api.otto.market/v1/token'
          : 'https://api.otto.market/v1/token',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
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
      url: '/v5/products',
      qs: {
        limit: 1,
      },
    },
  };
}
