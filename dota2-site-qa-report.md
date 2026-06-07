# Dota 2 Ancient Hub 自动化测试报告

测试站点：http://18.225.87.133
生成时间：2026-06-07T17:01:50.695Z
测试依据：Dota 2 Ancient Hub 中文 PRD V1.0

## 1. 测试结论

- 总用例数：75
- 通过：71
- 失败：4
- 通过率：95%
- 首页 HTTP 状态：200
- 首页响应时间：863ms
- Web Server：nginx/1.30.1

整体结论：未完全通过，存在需要修复或确认的项目。

## 2. 主要发现

- [导航] 锚点目标存在：heroes：未发现对应 section id
- [导航] 锚点目标存在：patches：未发现对应 section id
- [导航] 锚点目标存在：news：未发现对应 section id
- [性能] 静态资源启用 gzip/brotli 压缩：未检测到 Content-Encoding

## 3. 自动化测试范围

- HTTP 可达性与 nginx 静态服务返回。
- 首页 HTML、JS、CSS 静态资源可访问性。
- PRD 约定的品牌、首屏、英雄、赛事、Meta Signals 文案。
- Header、CTA、导航锚点与目标 section。
- 图片 alt、viewport、可读链接文本等基础可访问性。
- 响应式关键规则：320px 最小宽度、桌面最大容器、md/lg 布局断点。
- 主题色、bundle 体积、压缩头和英雄图片 CDN 可访问性。

## 4. 分模块结果

### 可达性

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 首页 HTTP 状态为 200 | 实际状态：200 |
| 通过 | 首页由 nginx 静态服务返回 | Server：nginx/1.30.1 |
| 通过 | 首页响应时间小于 3 秒 | 耗时：863ms |

### HTML

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 页面 title 符合 PRD 品牌 | 期望 title：Dota 2 Ancient Hub |
| 通过 | 页面包含 React root 容器 | 检查 #root 容器 |

### 资源

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 首页引用 JS bundle | /assets/index-DHQo6f95.js |
| 通过 | 首页引用 CSS bundle | /assets/index-lAbEsicE.css |
| 通过 | JS bundle 可访问 | 状态：200，大小：230489 bytes |
| 通过 | CSS bundle 可访问 | 状态：200，大小：12800 bytes |
| 通过 | 英雄图片可访问：juggernaut.png | 状态：200 |
| 通过 | 英雄图片可访问：invoker.png | 状态：200 |
| 通过 | 英雄图片可访问：phantom_assassin.png | 状态：200 |

### 首屏 Hero

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 展示文案：Welcome to the Ancients |  |
| 通过 | 展示文案：Every draft has a cost. Every fight decides the map. |  |
| 通过 | 展示文案：Follow The International |  |
| 通过 | 展示文案：Study Hero Pools |  |
| 通过 | 展示文案：Current Mode |  |
| 通过 | 展示文案：All Pick |  |
| 通过 | 展示文案：Ranked Season |  |
| 通过 | 展示文案：Active |  |
| 通过 | 展示文案：Aegis Watch |  |
| 通过 | 展示文案：The International |  |

### 英雄展示

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 展示英雄：Juggernaut |  |
| 通过 | 展示英雄：Invoker |  |
| 通过 | 展示英雄：Phantom Assassin |  |
| 通过 | 展示技能/标签：Blade Fury |  |
| 通过 | 展示技能/标签：Omnislash |  |
| 通过 | 展示技能/标签：Healing Ward |  |
| 通过 | 展示技能/标签：Quas |  |
| 通过 | 展示技能/标签：Wex |  |
| 通过 | 展示技能/标签：Exort |  |
| 通过 | 展示技能/标签：Stifling Dagger |  |
| 通过 | 展示技能/标签：Blur |  |
| 通过 | 展示技能/标签：Coup de Grace |  |

### 赛事专题

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 展示赛事内容：Tournament Section |  |
| 通过 | 展示赛事内容：The road to the Aegis is won before the throne falls. |  |
| 通过 | 展示赛事内容：Road to the Aegis |  |
| 通过 | 展示赛事内容：Regional rivalries, global pressure |  |
| 通过 | 展示赛事内容：Patch notes shape the battlefield |  |
| 通过 | 展示赛事内容：Captain's Mode |  |
| 通过 | 展示赛事内容：Upper Bracket |  |
| 通过 | 展示赛事内容：Live Meta |  |

### 版本信号

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 展示 Meta Signal：Roshan timings, high-ground pressure... |  |
| 通过 | 展示 Meta Signal：Core itemization still rewards clean... |  |
| 通过 | 展示 Meta Signal：Supports decide tempo through vision... |  |

### 导航

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 导航项存在：Heroes |  |
| 通过 | 导航项存在：Tournaments |  |
| 通过 | 导航项存在：Patches |  |
| 通过 | 导航项存在：News |  |
| 通过 | 锚点链接存在：#heroes | 源码包含对应 href 或动态 nav href |
| 失败 | 锚点目标存在：heroes | 未发现对应 section id |
| 通过 | 锚点链接存在：#tournaments | 源码包含对应 href 或动态 nav href |
| 通过 | 锚点目标存在：tournaments | 存在 section id |
| 通过 | 锚点链接存在：#patches | 源码包含对应 href 或动态 nav href |
| 失败 | 锚点目标存在：patches | 未发现对应 section id |
| 通过 | 锚点链接存在：#news | 源码包含对应 href 或动态 nav href |
| 失败 | 锚点目标存在：news | 未发现对应 section id |

### 可访问性

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 英雄图片具备 alt 文本 | 源码 alt 绑定数量：1 |
| 通过 | 主要 CTA 使用可读链接文本 | 检查 CTA 文案 |
| 通过 | 页面设置 viewport | 检查移动端 viewport meta |

### 响应式

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 支持 320px 最小页面宽度 | CSS body min-width |
| 通过 | 桌面最大容器宽度 1440px | max-w-container-max |
| 通过 | Header 桌面导航在 md 以上显示 | 检查 md:flex |
| 通过 | 赛事卡片在 md 以上三列展示 | 检查 md:grid-cols-3 |
| 通过 | 首屏桌面左右分栏 | 检查 lg:grid-cols-12 |

### 视觉规范

| 状态 | 用例 | 说明 |
|---|---|---|
| 通过 | 主题色存在：#1e1008 |  |
| 通过 | 主题色存在：#0a0a0a |  |
| 通过 | 主题色存在：#1a1a1a |  |
| 通过 | 主题色存在：#c5362b |  |
| 通过 | 主题色存在：#d4af37 |  |
| 通过 | 主题色存在：#faddce |  |
| 通过 | 主题色存在：#c4c7c7 |  |

### 性能

| 状态 | 用例 | 说明 |
|---|---|---|
| 失败 | 静态资源启用 gzip/brotli 压缩 | 未检测到 Content-Encoding |
| 通过 | JS bundle 小于 500KB | JS：230489 bytes |
| 通过 | CSS bundle 小于 100KB | CSS：12800 bytes |

## 5. 缺陷与优化建议

- 导航存在未落地锚点目标：`#heroes`、`#patches`、`#news` 当前没有对应独立 section。建议补齐对应模块，或在 V1.0 暂时移除这些导航项。
- nginx 当前未检测到 gzip/brotli 压缩响应头。建议开启 gzip，降低 JS/CSS 传输体积。

## 6. 复测方式

在当前工作区执行：

```bash
node work/qa/dota2_site_qa.mjs
```

输出文件：

- `outputs/dota2-site-qa-report.md`
- `outputs/dota2-site-qa-results.json`
