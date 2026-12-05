import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { buildFeedMcpRequest, endpointToPath } from '../dist/nodes/FeedMcp/helpers.js';

test('endpointToPath converts dotted FeedMCP IDs to /v1/... routes', () => {
  assert.equal(endpointToPath('xiaohongshu.notes.search'), '/v1/xiaohongshu/notes/search');
  assert.equal(endpointToPath('wechat_mp.articles.stats'), '/v1/wechat_mp/articles/stats');
  assert.equal(endpointToPath('/v1/douyin/trends/list'), '/v1/douyin/trends/list');
});

test('buildFeedMcpRequest constructs URL, query params, and guardrail headers', () => {
  const req = buildFeedMcpRequest({
    baseUrl: 'https://api.feedmcp.com/',
    endpointId: 'douyin.videos.search',
    params: { keyword: '露营', sort: 'general', empty: '' },
    maxPrice: '0.05',
    idempotencyKey: 'job-001',
    view: 'full',
  });
  assert.equal(req.method, 'GET');
  assert.equal(req.url, 'https://api.feedmcp.com/v1/douyin/videos/search');
  assert.deepEqual(req.qs, { keyword: '露营', sort: 'general', view: 'full' });
  assert.equal(req.headers['X-Max-Price'], '0.05');
  assert.equal(req.headers['Idempotency-Key'], 'job-001');
});

test('package.json n8n manifest points to built dist artifacts', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.ok(pkg.keywords.includes('n8n-community-node-package'));
  for (const rel of [...pkg.n8n.credentials, ...pkg.n8n.nodes]) {
    assert.ok(existsSync(new URL(`../${rel}`, import.meta.url)), `missing built artifact ${rel}`);
  }
});
