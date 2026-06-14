# weekends · starfluxes.com

> 你还剩多少个周末？一个轻量级 Next.js 单页小工具。

## 本地运行

```bash
npm install
npm run dev
# http://localhost:3000
```

## 验证

```bash
npm run check
```

## 推荐部署方式

推荐使用独立子域名：

```txt
weekends.starfluxes.com
```

原因：这是独立小工具，独立 Vercel 项目 + 独立子域名最轻、最快、最好回滚；不建议挂到 `starfluxes.com/weekends`，那会引入主站路由/代理/basePath 维护成本。

### Vercel

```bash
npm install -g vercel
vercel
vercel --prod
```

### Cloudflare DNS

添加一条 CNAME：

```txt
Type: CNAME
Name: weekends
Target: cname.vercel-dns.com
Proxy: Proxied（橙云）
```

### Vercel Domains

在 Vercel Project → Settings → Domains 添加：

```txt
weekends.starfluxes.com
```

## 文件结构

```txt
app/
  layout.tsx       metadata / viewport
  globals.css      全局 reset 与设计 token
  page.tsx         Server 页面入口
  page.module.css  页面样式
components/weekends/
  WeekendsClient.tsx  交互主组件
  weekends-data.ts    文案、计算、格式化
  share-poster.ts     无依赖 Canvas 分享图
```

## 当前功能

- 输入生日，计算已活天数、已用周末、剩余周末、人生进度
- 年龄自动匹配「文学经典系 / 抽象年轻系」文案
- 支持换语气、复制分享文案
- 支持生成分享图：移动端优先唤起系统分享，不支持时自动下载 PNG
- 纯前端本地计算，不上传生日
