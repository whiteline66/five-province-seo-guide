import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages } from "../src/content/pages.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const distDir = path.join(projectRoot, "dist");
const failures = [];

function read(pagePath) {
  const file =
    pagePath === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, pagePath.replace(/^\/|\/$/g, ""), "index.html");
  if (!fs.existsSync(file)) {
    failures.push(`缺少页面：${pagePath}`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

const titleCounts = new Map();
const descriptionCounts = new Map();
const pageResults = [];

for (const page of pages) {
  const html = read(page.path);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim() ?? "";
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]?.trim() ?? "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]?.trim() ?? "";
  const h1Count = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  const jsonLdCount = (html.match(/application\/ld\+json/g) ?? []).length;
  const placeholder = /待补|待核验/.test(html);

  titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1);
  descriptionCounts.set(description, (descriptionCounts.get(description) ?? 0) + 1);

  if (!title) failures.push(`${page.path} 缺少 title`);
  if (!description) failures.push(`${page.path} 缺少 meta description`);
  if (!canonical) failures.push(`${page.path} 缺少 canonical`);
  if (h1Count !== 1) failures.push(`${page.path} 应有且仅有 1 个 H1，实际 ${h1Count}`);
  if (jsonLdCount < 1) failures.push(`${page.path} 缺少 JSON-LD`);

  pageResults.push({
    path: page.path,
    title,
    descriptionLength: description.length,
    h1Count,
    jsonLdCount,
    hasPlaceholder: placeholder
  });
}

for (const [title, count] of titleCounts) {
  if (count > 1) failures.push(`重复 title：${title}`);
}
for (const [description, count] of descriptionCounts) {
  if (count > 1) failures.push(`重复 description：${description}`);
}

const sitemapPath = path.join(distDir, "sitemap.xml");
const robotsPath = path.join(distDir, "robots.txt");
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, "utf8") : "";
const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, "utf8") : "";
if (!sitemap.includes("<urlset")) failures.push("sitemap.xml 无效");
if (!robots) failures.push("缺少 robots.txt");

const report = {
  checkedAt: new Date().toISOString(),
  pageCount: pageResults.length,
  failures,
  pages: pageResults
};

fs.mkdirSync(path.join(projectRoot, "reports"), { recursive: true });
fs.writeFileSync(path.join(projectRoot, "reports", "SEO自动检查.json"), JSON.stringify(report, null, 2), "utf8");

console.table(pageResults);
if (failures.length) {
  console.error(`检查失败：${failures.length} 项`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`检查通过：${pageResults.length} 个页面均包含 title、description、canonical、单一 H1 和 JSON-LD。`);
}
