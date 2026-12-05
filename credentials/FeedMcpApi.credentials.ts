import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class FeedMcpApi implements ICredentialType {
  name = 'feedMcpApi';
  displayName = 'FeedMCP API';
  documentationUrl = 'https://feedmcp.com/console/keys/?utm_source=n8n';

  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      placeholder: 'fmk_live_...',
      description:
        'Create a FeedMCP API key at https://feedmcp.com/console/keys/?utm_source=n8n ($0.10 free trial, no card required).',
    },
    {
      displayName: 'Base URL',
      name: 'baseUrl',
      type: 'string',
      default: 'https://api.feedmcp.com',
      required: true,
      description: 'FeedMCP API base URL (override only for testing).',
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.apiKey}}',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: '={{$credentials.baseUrl}}',
      url: '/v1/me',
      method: 'GET',
    },
  };
}
