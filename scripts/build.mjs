import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../src/site.config.mjs";
import { pages } from "../src/content/pages.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const distDir = path.join(projectRoot, "dist");
const reportsDir = path.join(projectRoot, "reports");
const requestedIndexable = process.argv.includes("--indexable");
const placeholderDomain = siteConfig.baseUrl.includes("your-domain.example");
const indexable = requestedIndexable && !siteConfig.draft && !placeholderDomain;

if (requestedIndexable && !indexable) {
  const reason = siteConfig.draft
    ? "siteConfig.draft 仍为 true"
    : "siteConfig.baseUrl 仍为示例域名";
  throw new Error(`无法构建可收录版本：${reason}`);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value = "") {
  return escapeHtml(value);
}

function absoluteUrl(pagePath) {
  const normalized = pagePath === "/" ? "/" : `/${pagePath.replace(/^\/|\/$/g, "")}/`;
  return new URL(normalized, siteConfig.baseUrl).href;
}

function absoluteFile(filePath) {
  return new URL(filePath.replace(/^\//, ""), `${siteConfig.baseUrl.replace(/\/$/, "")}/`).href;
}

function pageFile(pagePath) {
  if (pagePath === "/") return path.join(distDir, "index.html");
  return path.join(distDir, pagePath.replace(/^\/|\/$/g, ""), "index.html");
}

function breadcrumbs(page) {
  const items = [
    { name: "首页", url: "/" },
    ...(page.path === "/" ? [] : [{ name: page.navLabel, url: page.path }])
  ];
  return { items };
}

function renderFaq(page) {
  if (!page.faq?.length) return "";
  return `
    <section class="content-section" aria-labelledby="faq-heading">
      <div class="section-heading">
        <p class="section-kicker">出发前确认</p>
        <h2 id="faq-heading">常见问题</h2>
      </div>
      <div class="faq-list">
        ${page.faq
          .map(
            (item) => `
              <details>
                <summary>${escapeHtml(item.question)}</summary>
                <p>${item.answer}</p>
              </details>`
          )
          .join("")}
      </div>
    </section>`;
}

function renderJsonLd(page) {
  const canonical = absoluteUrl(page.path);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: siteConfig.language,
      isPartOf: { "@id": `${siteConfig.baseUrl}/#website` }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: breadcrumbs(page).items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.url)
      }))
    }
  ];

  if (page.path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${siteConfig.baseUrl}/#website`,
      url: `${siteConfig.baseUrl}/`,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: siteConfig.language
    });
  } else {
    graph.push({
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: page.h1,
      description: page.description,
      dateModified: page.updated ?? siteConfig.updatedAt,
      inLanguage: siteConfig.language,
      author: {
        "@type": "Person",
        name: siteConfig.author
      },
      mainEntityOfPage: { "@id": `${canonical}#webpage` }
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer.replace(/<[^>]+>/g, "")
        }
      }))
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function renderHeaderNav(page) {
  return `
    <a class="skip-link" href="#main-content">跳到正文</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="${escapeHtml(siteConfig.name)}首页">
          <span class="brand-mark" aria-hidden="true">十</span>
          <span>
            <strong>${escapeHtml(siteConfig.name)}</strong>
            <small>广州出发 · 火车与自驾</small>
          </span>
        </a>
        <nav class="site-nav" aria-label="主导航">
          ${siteConfig.nav
            .map(
              (item) =>
                `<a href="${item.path}"${item.path === page.path ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`
            )
            .join("")}
        </nav>
      </div>
    </header>`;
}

function renderBreadcrumbs(page) {
  if (page.path === "/") return "";
  return `
    <nav class="breadcrumbs" aria-label="面包屑">
      <a href="/">首页</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(page.navLabel)}</span>
    </nav>`;
}

function renderPage(page) {
  const canonical = absoluteUrl(page.path);
  const robots = indexable ? "index,follow,max-image-preview:large" : "noindex,nofollow";
  const analytics = siteConfig.analyticsMeasurementId
    ? `
    <script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.analyticsMeasurementId)}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${escapeHtml(siteConfig.analyticsMeasurementId)}');
    </script>`
    : "";
  const draftBanner = indexable
    ? ""
    : `
      <div class="draft-banner" role="status">
        <strong>当前为内部底稿。</strong>
        页面使用 noindex，补全实地体验、原创照片和官方信息核验后再切换为可收录版本。
      </div>`;

  return `<!doctype html>
<html lang="${siteConfig.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="robots" content="${robots}">
  <meta name="author" content="${escapeHtml(siteConfig.author)}">
  <meta name="theme-color" content="${siteConfig.themeColor}">
  ${siteConfig.googleSiteVerification ? `<meta name="google-site-verification" content="${escapeHtml(siteConfig.googleSiteVerification)}">` : ""}
  ${siteConfig.bingSiteVerification ? `<meta name="msvalidate.01" content="${escapeHtml(siteConfig.bingSiteVerification)}">` : ""}
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <meta property="og:type" content="${page.path === "/" ? "website" : "article"}">
  <meta property="og:locale" content="${siteConfig.locale}">
  <meta property="og:site_name" content="${escapeHtml(siteConfig.name)}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteConfig.baseUrl}/assets/og-default.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <script type="application/ld+json">
${renderJsonLd(page)}
  </script>
  ${analytics}
</head>
<body>
  ${renderHeaderNav(page)}
  ${draftBanner}
  ${renderBreadcrumbs(page)}
  <main id="main-content" class="page-shell">
    <header class="page-header">
      <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
      <h1>${escapeHtml(page.h1)}</h1>
      <p class="lead">${page.lead}</p>
      <p class="page-meta">行程日期：2026.10.30 至 11.08 · 最后整理：${escapeHtml(page.updated ?? siteConfig.updatedAt)}</p>
    </header>
    ${page.body}
    ${renderFaq(page)}
  </main>
  <footer class="site-footer">
    <p>${escapeHtml(siteConfig.name)} · 由三人同行记录整理</p>
    <p>票价、开放时间和交通安排可能变化，出发前请以铁路、景区和租车平台的官方信息为准。</p>
  </footer>
  <script src="/assets/main.js" defer></script>
</body>
</html>`;
}

function build() {
  const resolvedDist = path.resolve(distDir);
  if (!resolvedDist.startsWith(`${projectRoot}${path.sep}`)) {
    throw new Error(`拒绝清理项目目录之外的路径：${resolvedDist}`);
  }

  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });
  fs.mkdirSync(reportsDir, { recursive: true });
  fs.cpSync(path.join(projectRoot, "src", "static"), path.join(distDir, "assets"), {
    recursive: true,
    filter: (source) =>
      !(
        source.includes(`${path.sep}photos${path.sep}`) &&
        source.toLowerCase().endsWith(".md")
      )
  });

  for (const page of pages) {
    const destination = pageFile(page.path);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, renderPage(page), "utf8");
  }

  const notFoundPage = pages.find((page) => page.path === "/") ?? pages[0];
  fs.writeFileSync(
    path.join(distDir, "404.html"),
    renderPage({
      ...notFoundPage,
      path: "/404/",
      title: "页面未找到｜五省十日行",
      description: "请求的页面不存在。返回路线总览继续浏览。",
      h1: "没有找到这个页面",
      lead: "地址可能已经变化。返回路线总览，再沿着城市和交通页面继续阅读。",
      navLabel: "页面未找到",
      body: '<section class="content-section"><a class="button" href="/">返回路线总览</a></section>'
    }),
    "utf8"
  );

  const sitemapUrls = pages.map((page) => absoluteUrl(page.path));
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${siteConfig.updatedAt}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

  const robots = indexable
    ? `User-agent: *
Allow: /

Sitemap: ${absoluteFile("sitemap.xml")}
`
    : `User-agent: *
Disallow: /

# 当前为底稿模式。完成内容审核后再运行 npm run build:indexable。
`;
  fs.writeFileSync(path.join(distDir, "robots.txt"), robots, "utf8");

  const titleCounts = new Map();
  const descriptionCounts = new Map();
  for (const page of pages) {
    titleCounts.set(page.title, (titleCounts.get(page.title) ?? 0) + 1);
    descriptionCounts.set(page.description, (descriptionCounts.get(page.description) ?? 0) + 1);
  }
  const report = {
    generatedAt: new Date().toISOString(),
    requestedIndexable,
    indexable,
    reason: indexable
      ? "站点允许收录"
      : placeholderDomain
        ? "baseUrl 仍为示例域名"
        : "siteConfig.draft 为 true",
    baseUrl: siteConfig.baseUrl,
    pageCount: pages.length,
    uniqueTitleCount: titleCounts.size,
    uniqueDescriptionCount: descriptionCounts.size,
    duplicateTitles: [...titleCounts].filter(([, count]) => count > 1).map(([title]) => title),
    duplicateDescriptions: [...descriptionCounts]
      .filter(([, count]) => count > 1)
      .map(([description]) => description),
    draftPlaceholders: pages
      .filter((page) => /待补|待核验/.test(page.body))
      .map((page) => page.path),
    sitemapUrlCount: sitemapUrls.length,
    pages: pages.map((page) => ({
      path: page.path,
      title: page.title,
      descriptionLength: page.description.length,
      updated: page.updated ?? siteConfig.updatedAt
    }))
  };
  fs.writeFileSync(path.join(reportsDir, "SEO生成报告.json"), JSON.stringify(report, null, 2), "utf8");

  console.log(`已生成 ${pages.length + 1} 个 HTML 页面。`);
  console.log(indexable ? "当前模式：允许搜索引擎收录。" : `当前模式：noindex 底稿。原因：${report.reason}`);
  console.log(`SEO 报告：${path.relative(projectRoot, path.join(reportsDir, "SEO生成报告.json"))}`);
}

build();
