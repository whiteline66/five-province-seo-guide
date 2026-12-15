# 实现结构

项目采用“内容数据、静态生成、自动检查、发布配置”四部分结构。

## 内容层

`src/content/pages.mjs` 保存 10 个页面的标题、摘要、正文、图片、常见问题和内部链接。页面以读者的搜索需求划分，不以原始 Word 的时间顺序机械拆分。

## 生成层

`scripts/build.mjs` 读取页面数据与 `src/site.config.mjs`，为每页输出：

- 唯一 title 和 description
- 单一 H1
- Canonical 与 Open Graph
- WebPage、BreadcrumbList、Article 和 FAQPage 等 JSON-LD
- 相关页面链接和完整导航

构建脚本同时生成 `robots.txt` 与 `sitemap.xml`。草稿模式输出 `noindex,nofollow` 和禁止抓取的 robots 配置；正式模式才允许收录。

## 验证层

`scripts/check.mjs` 检查重复元数据、H1 数量、Canonical、结构化数据、内部链接和占位文字。`scripts/layout-audit.mjs` 在移动端视口检查页面宽度与表格容器。

## 发布层

正式构建输出完整的静态目录，可部署到 Netlify、Vercel、Cloudflare Pages 或 GitHub Pages。线上版本部署在 Netlify。
