import type {
  IDataObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { buildFeedMcpRequest } from './helpers';

export class FeedMcp implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'FeedMCP',
    name: 'feedMcp',
    icon: 'file:feedmcp.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
    description:
      'Query public social media, creator marketing, ad library & trend data across 21 global and Chinese platforms (193 endpoints)',
    defaults: {
      name: 'FeedMCP',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'feedMcpApi',
        required: true,
      },
    ],
    properties: [
      {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        noDataExpression: true,
        options: [
          { name: 'Xiaohongshu (RedNote + PGY)', value: 'xiaohongshu' },
          { name: 'Douyin (+ Xingtu & Index)', value: 'douyin' },
          { name: 'WeChat (MP / Channels / Index)', value: 'wechat' },
          { name: 'Global Platforms (TikTok / YouTube / X / Meta Ads)', value: 'global' },
          { name: 'Any Endpoint (All 193 APIs)', value: 'custom' },
        ],
        default: 'xiaohongshu',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['xiaohongshu'] } },
        options: [
          { name: 'Search Notes', value: 'xiaohongshu.notes.search' },
          { name: 'Get Note Detail', value: 'xiaohongshu.notes.get' },
          { name: 'List Note Comments', value: 'xiaohongshu.notes.comments.list' },
          { name: 'Get Creator Profile', value: 'xiaohongshu.users.get' },
          { name: 'List Creator Notes', value: 'xiaohongshu.users.notes.list' },
          { name: 'Search PGY Creators', value: 'xiaohongshu.pgy.creators.search' },
          { name: 'Get PGY Keyword Metrics', value: 'xiaohongshu.pgy.keywords.metrics' },
        ],
        default: 'xiaohongshu.notes.search',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['douyin'] } },
        options: [
          { name: 'Search Videos', value: 'douyin.videos.search' },
          { name: 'Get Video Detail', value: 'douyin.videos.get' },
          { name: 'List Video Comments', value: 'douyin.videos.comments.list' },
          { name: 'Get Account Profile', value: 'douyin.users.get' },
          { name: 'List Account Videos', value: 'douyin.users.videos.list' },
          { name: 'List Trending Topics', value: 'douyin.trends.list' },
          { name: 'Get Xingtu Creator Rates', value: 'douyin.xingtu.creators.rates.get' },
          { name: 'Get Ocean Engine Keyword Index', value: 'douyin.index.keywords.history' },
        ],
        default: 'douyin.videos.search',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['wechat'] } },
        options: [
          { name: 'Search MP Articles', value: 'wechat_mp.articles.search' },
          { name: 'List Account Articles', value: 'wechat_mp.accounts.articles.list' },
          { name: 'Get Article Full Text', value: 'wechat_mp.articles.get' },
          { name: 'Get Article Read/Like Stats', value: 'wechat_mp.articles.stats' },
          { name: 'Search WeChat Channels Videos', value: 'wechat_channels.videos.search' },
          { name: 'Get WeChat Index History', value: 'wechat.index.history' },
        ],
        default: 'wechat_mp.accounts.articles.list',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['global'] } },
        options: [
          { name: 'TikTok Search Videos', value: 'tiktok.videos.search' },
          { name: 'TikTok Trending List', value: 'tiktok.trends.list' },
          { name: 'YouTube Search Videos', value: 'youtube.videos.search' },
          { name: 'YouTube Video Transcript', value: 'youtube.videos.transcript.get' },
          { name: 'X (Twitter) Search Posts', value: 'x.posts.search' },
          { name: 'Instagram User Posts', value: 'instagram.users.posts.list' },
          { name: 'Reddit Search Posts', value: 'reddit.posts.search' },
          { name: 'Meta Ad Library Search', value: 'meta.ads.search' },
        ],
        default: 'tiktok.videos.search',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['custom'] } },
        options: [{ name: 'Call Endpoint', value: 'custom.call' }],
        default: 'custom.call',
      },
      {
        displayName: 'Endpoint ID',
        name: 'customEndpointId',
        type: 'string',
        displayOptions: { show: { resource: ['custom'] } },
        default: 'weibo.trends.list',
        required: true,
        placeholder: 'e.g. bilibili.videos.search, zhihu.trends.list',
        description: 'Any of the 193 FeedMCP endpoint IDs (see https://feedmcp.com/apis/).',
      },
      {
        displayName: 'Parameters (JSON)',
        name: 'paramsJson',
        type: 'json',
        default: '{}',
        description:
          'Query parameters as JSON (e.g. {"keyword":"露营"} or {"url":"https://mp.weixin.qq.com/s/..."} or {"id":"..."}).',
      },
      {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        placeholder: 'Add Option',
        default: {},
        options: [
          {
            displayName: 'Max Price (USD)',
            name: 'maxPrice',
            type: 'string',
            default: '',
            placeholder: '0.05',
            description: 'Optional X-Max-Price safety guardrail header.',
          },
          {
            displayName: 'Idempotency Key',
            name: 'idempotencyKey',
            type: 'string',
            default: '',
            description: 'Optional Idempotency-Key header to prevent duplicate charges on retries.',
          },
          {
            displayName: 'View Mode',
            name: 'view',
            type: 'options',
            options: [
              { name: 'Default (Normalized)', value: 'default' },
              { name: 'Full (Include Reviewed Raw Fields)', value: 'full' },
            ],
            default: 'default',
          },
        ],
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];
    const credentials = await this.getCredentials('feedMcpApi');
    const baseUrl = String(credentials.baseUrl || 'https://api.feedmcp.com');

    for (let i = 0; i < items.length; i++) {
      try {
        const resource = this.getNodeParameter('resource', i) as string;
        const endpointId =
          resource === 'custom'
            ? (this.getNodeParameter('customEndpointId', i) as string)
            : (this.getNodeParameter('operation', i) as string);
        const rawParams = this.getNodeParameter('paramsJson', i) as string | Record<string, unknown>;
        const params =
          typeof rawParams === 'string'
            ? (JSON.parse(rawParams || '{}') as Record<string, unknown>)
            : rawParams || {};
        const options = this.getNodeParameter('options', i, {}) as IDataObject;

        const req = buildFeedMcpRequest({
          baseUrl,
          endpointId,
          params,
          maxPrice: options.maxPrice ? String(options.maxPrice) : undefined,
          idempotencyKey: options.idempotencyKey ? String(options.idempotencyKey) : undefined,
          view: options.view ? String(options.view) : undefined,
        });

        const response = await this.helpers.httpRequestWithAuthentication.call(this, 'feedMcpApi', req);
        returnData.push({
          json: (typeof response === 'object' && response !== null ? response : { result: response }) as IDataObject,
          pairedItem: { item: i },
        });
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as Error).message },
            pairedItem: { item: i },
          });
          continue;
        }
        throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
      }
    }

    return [returnData];
  }
}
