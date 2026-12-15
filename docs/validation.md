# 验证记录

## 自动化检查

2026-12-15 的本地正式构建结果：

| 检查项 | 结果 |
| --- | ---: |
| 正式页面 | 10 |
| 唯一 title | 10 |
| 唯一 description | 10 |
| 单一 H1 | 10/10 |
| Canonical | 10/10 |
| JSON-LD | 10/10 |
| Sitemap 地址 | 10 |
| 自动检查失败项 | 0 |

## Lighthouse

测试环境为本地正式构建、Chrome Headless、移动端配置。

| 页面 | Performance | Accessibility | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 首页 | 96 | 100 | 100 | 2.3 s | 0 | 70 ms |
| 每日行程 | 97 | 100 | 100 | 2.1 s | 0 | 60 ms |
| 黄山 | 97 | 100 | 100 | 2.1 s | 0 | 20 ms |

本地 HTTP 环境中的 Best Practices 为 81，原因是测试地址未使用 HTTPS。该分数不代表正式 HTTPS 地址的线上结果。

## 尚未形成的线上数据

- Search Console 已编入索引数量
- 搜索展现、点击和平均排名
- GA4 真实用户页面与交互数据
- 线上 Core Web Vitals

这些数据需要在正式域名积累后再填写，不能由 Lighthouse 实验室结果替代。
