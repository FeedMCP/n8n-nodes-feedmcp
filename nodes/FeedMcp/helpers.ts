export function endpointToPath(endpointId: string): string {
  const cleaned = endpointId.trim().replace(/^\/+|\/+$/g, '');
  if (!cleaned) {
    throw new Error('FeedMCP endpoint ID is required');
  }
  if (cleaned.startsWith('v1/')) {
    return `/${cleaned}`;
  }
  return `/v1/${cleaned.replace(/\./g, '/')}`;
}

export interface RequestSpecInput {
  baseUrl: string;
  endpointId: string;
  params: Record<string, unknown>;
  maxPrice?: string;
  idempotencyKey?: string;
  view?: string;
}

export function buildFeedMcpRequest(input: RequestSpecInput) {
  const qs: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.params || {})) {
    if (v !== undefined && v !== null && v !== '') {
      qs[k] = String(v);
    }
  }
  if (input.view && input.view !== 'default') {
    qs.view = input.view;
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (input.maxPrice && input.maxPrice.trim()) {
    headers['X-Max-Price'] = input.maxPrice.trim();
  }
  if (input.idempotencyKey && input.idempotencyKey.trim()) {
    headers['Idempotency-Key'] = input.idempotencyKey.trim();
  }

  return {
    method: 'GET' as const,
    url: `${input.baseUrl.replace(/\/+$/, '')}${endpointToPath(input.endpointId)}`,
    qs,
    headers,
    json: true,
  };
}
