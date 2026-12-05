# n8n-nodes-feedmcp

Community node for **n8n** integrating **FeedMCP** — one API key and one normalized JSON envelope for public social media, creator marketing, ad library, and search trend data across **21 global and Chinese platforms (193 endpoints)**.

> [中文文档](./README.zh-CN.md) · [Docs](https://feedmcp.com/docs/?utm_source=n8n) · [Get an API Key ($0.10 free trial)](https://feedmcp.com/console/keys/?utm_source=n8n)

## Installation

In n8n go to **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-feedmcp
```

## Credentials

Create a **FeedMCP API** credential using an API key (`fmk_live_...`) from [feedmcp.com/console/keys](https://feedmcp.com/console/keys/?utm_source=n8n) (`$0.10` free trial credit, no card). Built-in credential test calls `GET /v1/me`.

## Features

- Dedicated operations for **Xiaohongshu (+ PGY)**, **Douyin (+ Xingtu & Ocean Engine Index)**, **WeChat (MP / Channels / Index)**, and **Global Platforms (TikTok / YouTube / X / Instagram / Reddit / Meta Ads)**.
- **Any Endpoint** mode supporting all **193 FeedMCP endpoints** with optional `X-Max-Price` cap, `Idempotency-Key`, and `view=full`.
- Pay per call from `$0.0003`; failed calls are never charged.

## Build & Test

```bash
npm install
npm run build
npm test
```

## License

MIT
