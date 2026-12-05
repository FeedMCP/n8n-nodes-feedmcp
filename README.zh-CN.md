# n8n-nodes-feedmcp

**n8n 社区节点：在 n8n 自动化工作流中直接拉取小红书（含蒲公英）、抖音（含星图与巨量算数）、微信公众号/视频号/搜一搜、微博、B站、知乎、快手以及 TikTok、YouTube、X、Instagram、Reddit、Meta/Google 广告库等 21 个平台 193 个公开数据接口。**

> [English README](./README.md) · [官网中文文档](https://feedmcp.com/zh/?utm_source=n8n) · [获取 API Key（送 $0.10 试用额度）](https://feedmcp.com/console/keys/?utm_source=n8n)

## 安装

在自托管 n8n 管理界面进入 **Settings → Community Nodes → Install**，输入：

```
n8n-nodes-feedmcp
```

## 凭据配置

1. 访问 [FeedMCP Console](https://feedmcp.com/console/keys/?utm_source=n8n) 邮箱登录（送 $0.10 试用额度，无需绑卡）创建 `fmk_live_...` API Key。
2. 在 n8n 中新建 **FeedMCP API** 凭据并填入 Key（内置 `/v1/me` 自动连通性校验）。

## 支持的能力

- **小红书 + 蒲公英**：笔记搜索、详情、评论、博主主页/笔记列表、蒲公英达人搜索与关键词指标
- **抖音 + 星图 + 巨量算数**：视频搜索/详情/评论、账号作品、热榜、星图达人报价、巨量算数词频趋势
- **微信生态**：公众号文章搜索/历史列表/正文/阅读点赞数据、视频号搜索、微信指数
- **海外社媒与广告库**：TikTok、YouTube（含字幕提取）、X、Instagram、Reddit、Meta 广告库
- **通用入口**：支持直接输入任意 193 个 FeedMCP Endpoint ID + JSON 参数，内置 `X-Max-Price` 价格保护与 `Idempotency-Key` 防重扣

## 开发与测试

```bash
npm install
npm run build
npm test
```
