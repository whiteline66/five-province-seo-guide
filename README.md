# 五省十日行：旅游攻略 SEO 项目

把一份记录时间、地点和费用的旅行文档，整理成 10 个可搜索、可阅读、可验证的内容页面。项目使用零依赖的 Node.js 脚本生成静态 HTML，并把内容组织、技术 SEO、自动检查和发布模式放在同一套流程中。

**在线地址：** <https://five-province-ten-days-guide.netlify.app/>

![五省十日行项目首页](docs/screenshot-home.png)

## 项目内容

- 将 10 天、五省的旅行资料拆分为路线总览、每日行程、城市、美食、交通住宿、官方信息和费用问答等 10 个正式页面。
- 按不同搜索与阅读需求组织标题、摘要、正文和内部链接，公开内容已匿名处理。
- 使用 33 张经过压缩的实拍照片，并为图片补充替代文本、实际宽高、懒加载和异步解码。
- 通过构建脚本统一生成页面元数据、Canonical、单一 H1、面包屑、Sitemap 和结构化数据。
- 区分草稿构建与可收录构建，避免未完成内容进入搜索引擎。
- 通过自动检查和 Lighthouse 记录页面结构、链接、移动端布局与性能。

## 技术内容

- Node.js 静态生成，无前端运行时依赖
- 语义化 HTML、CSS 和原生 JavaScript
- WebPage、WebSite、Article、BreadcrumbList、FAQPage 等 JSON-LD
- `robots.txt`、`sitemap.xml`、Canonical、Open Graph
- 草稿模式 `noindex` 与正式模式 `index`
- GA4 页面浏览、复制路线和外部链接事件代码
- 自动检查与移动端布局检查

## 本地运行

需要 Node.js 20 或更新版本。

```powershell
npm run dev
```

常用命令：

```powershell
npm run build           # 生成草稿版本
npm run build:indexable # 生成允许收录的正式版本
npm run check           # 检查页面结构、元数据、内部链接和占位内容
npm run audit:layout    # 检查移动端页面宽度
```

## 项目结构

```text
src/
  content/pages.mjs    页面内容与页面关系
  site.config.mjs      域名、构建模式、统计代码和发布配置
  static/              样式、脚本与旅行照片
scripts/
  build.mjs            静态页面、Sitemap、robots 和结构化数据生成
  check.mjs            自动检查
  layout-audit.mjs     移动端布局检查
  serve.mjs            本地预览服务
docs/
  architecture.md      实现结构
  validation.md        验证记录与边界
```

## 验证结果

2026-12-15 的本地正式构建结果：

- 10 个正式页面通过自动检查。
- 10 个页面均有唯一 title、唯一 description、单一 H1、Canonical 和结构化数据。
- Sitemap 包含 10 个正式页面地址。
- 33 张图片均有替代文本、实际宽高、懒加载和异步解码属性。
- 首页、每日行程、黄山页的移动端 Lighthouse Performance 分别为 96、97、97，SEO 为 100，CLS 为 0。

这些是本地实验室测试结果。Search Console 收录、搜索排名和 GA4 用户行为尚未形成可报告数据，项目中没有填入推测值。详细说明见 [验证记录](docs/validation.md)。

## 作者

林泽炫，计算机应用技术专业。项目中的旅行体验、费用记录和照片来自作者实际行程。
