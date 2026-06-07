# Dota 2 Ancient Hub 中文 PRD

版本：V1.0  
站点地址：http://18.225.87.133  
生成日期：2026-06-07  
产品类型：Dota 2 主题静态资讯站 / 赛事与英雄导览页

## 1. 产品概述

Dota 2 Ancient Hub 是一个面向 Dota 2 玩家、赛事观众和策略内容读者的单页静态网站。当前版本以深色电竞视觉为主，围绕英雄池、赛事关注点、版本趋势和战术信号进行内容展示，帮助用户快速进入 Dota 2 的观赛和策略语境。

网站当前包含顶部导航、首屏介绍、精选英雄 Draft Board、赛事专题、版本与新闻信号、页脚导航等模块。

## 2. 产品目标

1. 建立 Dota 2 主题站点的第一视觉入口，突出 Ancient Hub 品牌感。
2. 用英雄、赛事、版本信号三个方向承载核心内容，让用户快速理解站点定位。
3. 提供可扩展的信息架构，为后续接入英雄图库、赛事列表、版本更新、新闻内容打基础。
4. 保持静态站点加载轻量、响应式适配良好，可通过普通 Web 服务器直接部署。

## 3. 目标用户

核心用户：

- Dota 2 玩家：关注英雄、版本、战术、上分思路。
- Dota 2 赛事观众：关注 The International、DPC、BO3/BO5、队伍状态和比赛节奏。
- 内容运营人员：需要一个主题明确、视觉统一的 Dota 2 内容门户原型。

潜在用户：

- 电竞社区内容创作者。
- Dota 2 新玩家或回归玩家。
- 赛事数据与攻略产品的早期访问用户。

## 4. 用户价值

用户进入站点后，应能在 10 秒内获得以下信息：

- 这是一个 Dota 2 主题的 Ancient Hub。
- 当前站点关注英雄池、赛事和版本策略。
- 可以通过按钮或导航跳转到赛事、英雄、版本、新闻等内容区域。
- 页面提供了典型英雄示例、赛事专题卡片和版本策略要点。

## 5. 当前页面信息架构

### 5.1 顶部导航 Header

内容：

- 品牌：Ancient Hub
- 图标：盾牌图标
- 导航项：Heroes、Tournaments、Patches、News
- 主行动按钮：Watch Matches

行为：

- Header 固定在页面顶部。
- 导航项使用锚点跳转。
- Watch Matches 跳转到赛事区域。

### 5.2 首屏 Hero

内容：

- 标签文案：Welcome to the Ancients
- 主标题：Every draft has a cost. Every fight decides the map.
- 简介：强调 Dota 2 是关于英雄、装备、时机、团战执行的竞技场。
- 主按钮：Follow The International
- 次按钮：Study Hero Pools
- 状态信息：
  - Current Mode：All Pick
  - Ranked Season：Active
  - Aegis Watch：The International

目标：

- 强化 Dota 2 赛事和策略氛围。
- 引导用户进入赛事或英雄内容。

### 5.3 精选英雄 Draft Board

内容：

- 模块标题：Featured Heroes / Draft Board
- 状态标签：Live Pool
- 英雄卡片：
  - Juggernaut：Agility，Carry / Pusher / Escape，Blade Fury / Omnislash / Healing Ward
  - Invoker：Intelligence，Carry / Nuker / Disabler，Quas / Wex / Exort
  - Phantom Assassin：Agility，Carry / Escape，Stifling Dagger / Blur / Coup de Grace
- 行动入口：Open Hero Gallery

目标：

- 展示站点具备英雄池和英雄详情扩展能力。
- 通过图片、属性、角色和技能标签形成可快速扫描的信息卡。

### 5.4 赛事专题 Tournament Section

内容：

- 模块标签：Tournament Section
- 模块标题：The road to the Aegis is won before the throne falls.
- 简介：从开局 BP、Roshan 控制、开雾时机、视野纪律、买活计算等角度理解赛事。

赛事卡片：

1. The International
   - 标题：Road to the Aegis
   - 指标：5v5
   - 元信息：Captain's Mode
   - 内容：关注世界冠军赛、BP、对线、Roshan 控制、后期纪律与冠军盾。

2. Dota Pro Circuit
   - 标题：Regional rivalries, global pressure
   - 指标：BO3
   - 元信息：Upper Bracket
   - 内容：追踪阵容势头、比赛状态、招牌英雄池、BO3/BO5 阶段表现。

3. Gameplay Update
   - 标题：Patch notes shape the battlefield
   - 指标：7.xx
   - 元信息：Live Meta
   - 内容：版本平衡会影响对线、装备节奏、中立目标和英雄生态。

目标：

- 把赛事信息抽象为可复用卡片结构。
- 为后续接入真实赛程、比分、队伍和版本数据预留空间。

### 5.5 Patches & News / Meta Signals

当前内容：

- Roshan 时间、高地压力、买活纪律仍是决定比赛的重要杠杆。
- 核心装备选择依然奖励稳定刷钱、开雾移动和资源交换。
- 辅助通过视野、符点控制、拉野叠野和精准技能使用决定节奏。

目标：

- 提供短句式版本洞察。
- 作为后续版本公告、新闻流或战术文章入口。

### 5.6 Footer

内容：

- 品牌：Ancient Hub
- 简介：Heroes, tournaments, patches, and the pressure points that decide Dota 2 matches.
- 导航项：Heroes、Tournaments、Patches、News

目标：

- 强化品牌收尾。
- 提供页面底部二次导航。

## 6. 功能需求

### 6.1 导航与锚点

- 用户点击顶部导航项，应跳转到对应内容区域。
- 用户点击 Watch Matches 或 Follow The International，应跳转至赛事模块。
- 用户点击 Study Hero Pools 或 Open Hero Gallery，应跳转至英雄相关模块。

当前注意点：

- 当前页面存在 `#tournaments` 区域。
- `#heroes`、`#patches`、`#news` 导航目标在当前实现中尚未作为独立 section 显式落地，后续版本应补齐，避免点击后无明确定位。

### 6.2 英雄展示

- 每个英雄卡片必须展示英雄图片、名称、属性、角色和技能/特色标签。
- 英雄图片应保持裁剪稳定，不应拉伸变形。
- 鼠标悬停时卡片应有边框高亮或阴影反馈。

### 6.3 赛事卡片

- 每张赛事卡应包含 eyebrow、title、body、metric、meta。
- 卡片在桌面端三列展示，在移动端单列展示。
- Hover 状态应提供边框高亮和金色发光反馈。

### 6.4 版本信号

- 版本信号以列表形式展示。
- 每条内容应配合图标，便于快速扫描。
- 内容应保持简短，建议单条不超过 40 个中文字符或 120 个英文字符。

### 6.5 响应式适配

- 页面最小宽度支持 320px。
- 移动端应保持单列阅读体验。
- 桌面端最大内容宽度为 1440px。
- Header 在移动端隐藏中间导航，保留品牌和主按钮或关键入口。

## 7. 视觉与交互规范

视觉关键词：

- 深色、战场感、电竞赛事、Dota 2、火焰红、神盾金、硬朗边框。

主要色彩：

- 背景深棕黑：`#1e1008`
- Basement 黑：`#0a0a0a`
- Abyssal 黑：`#1a1a1a`
- Berserker 红：`#c5362b`
- Aegis 金：`#d4af37`
- 主要文字：`#faddce`
- 次级文字：`#c4c7c7`

字体：

- 正文字体：Inter
- 展示字体：Montserrat
- 标签/辅助字体：JetBrains Mono

交互：

- 链接和卡片 Hover 时应出现颜色或阴影变化。
- Header 使用 sticky，滚动时保持可访问。
- 按钮应使用图标加文本，强化动作含义。

## 8. 非功能需求

性能：

- 首屏 HTML、CSS、JS 应可由 nginx 静态托管。
- 首页静态资源建议 gzip 或 brotli 压缩。
- 英雄图片来源于外部 CDN，应确保加载失败时不破坏布局。

可访问性：

- 图片必须包含 alt 文本。
- 链接文字应表达目标行为。
- 颜色对比度需满足深色背景下可读性。
- 键盘用户应能通过 Tab 访问主要链接。

兼容性：

- 支持现代桌面浏览器：Chrome、Edge、Safari、Firefox。
- 支持移动端浏览器访问。

部署：

- 静态构建目录为 `dist`。
- nginx Web Root 为 `/usr/share/nginx/html`。
- 当前公网访问地址为 `http://18.225.87.133`。

## 9. 数据结构建议

后续若接入 CMS 或接口，建议保持以下数据模型：

Hero：

- `name`
- `role`
- `attribute`
- `image`
- `tags`
- `slug`
- `summary`

TournamentCard：

- `eyebrow`
- `title`
- `body`
- `metric`
- `meta`
- `link`

PatchSignal：

- `content`
- `category`
- `publishedAt`
- `link`

## 10. 埋点建议

建议埋点事件：

- `nav_click`：顶部导航点击。
- `cta_click`：首屏按钮点击。
- `hero_card_view`：英雄卡片曝光。
- `hero_card_click`：英雄卡片点击。
- `tournament_card_view`：赛事卡片曝光。
- `tournament_card_click`：赛事卡片点击。
- `patch_signal_view`：版本信号曝光。

关键指标：

- 首屏 CTA 点击率。
- 英雄卡片点击率。
- 赛事模块滚动到达率。
- 页面停留时长。
- 移动端跳出率。

## 11. 验收标准

基础验收：

- 用户可通过 `http://18.225.87.133` 打开站点。
- 页面返回 HTTP 200。
- 首屏品牌、标题、简介、两个 CTA 和三项状态信息展示正常。
- 精选英雄区展示 3 个英雄卡片。
- 赛事区展示 3 个赛事卡片。
- Meta Signals 展示 3 条版本信号。
- Footer 展示品牌简介和导航。

交互验收：

- Watch Matches 和 Follow The International 可跳转到赛事区域。
- 卡片和按钮 Hover 有可见反馈。
- Header 滚动时保持顶部固定。

响应式验收：

- 320px 宽度下内容不溢出。
- 768px 以上展示顶部导航。
- 1024px 以上首屏形成左右分栏布局。
- 赛事卡片在中大屏为三列布局。

内容验收：

- 所有英文文案拼写正确。
- 英雄图片能正常加载。
- 关键内容不被 Header 遮挡。

待优化项：

- 补齐 `#heroes`、`#patches`、`#news` 对应独立页面区域或调整导航项。
- 为 Open Hero Gallery 增加真实英雄列表页或弹层。
- 接入真实赛事数据、版本数据和新闻数据。
- 增加 HTTPS 配置和域名绑定。
- 可考虑增加中文本地化版本。

## 12. 后续迭代建议

V1.1：

- 增加英雄图库区域，支持按属性、定位、技能标签筛选。
- 增加 Patches 独立区块，展示版本号、更新时间和关键改动。
- 增加 News 独立区块，展示新闻卡片列表。

V1.2：

- 接入赛事赛程和队伍信息。
- 增加英雄详情页。
- 增加中英文语言切换。

V1.3：

- 接入用户收藏英雄或关注赛事功能。
- 增加数据可视化，如英雄热度、胜率、出场率、Ban/Pick 趋势。
- 增加 SEO 和 Open Graph 分享图。
