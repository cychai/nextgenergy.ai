# 上线记录

按日期倒序（多伦多日期），每次发布在最上方追加；每条一句，带 commit hash。dist/ 随源码一起提交，push main 即由 Cloudflare Workers Builds 上线。

## 2026-11-28

- 视觉改版，文案基本不动。首页首屏改成左深右浅的通栏分屏，产品图放大铺到右边缘，下方四格数字单独成深色带；三条主线改成大字三栏；新增白皮书深色通栏（新写一句导语）；预制产品改成四张图卡。内页页头（PageHero，38 页）统一成深色通栏，文章页与新闻详情页保持浅色。全站：小标签由等宽字改无衬线字，深色带去掉网格底纹，页头上方加细工具条（仿真台、液冷学院、联系、电话，900px 以下不显示，组件 TopBar.astro）。首页调试段第二个按钮由 Download the white paper 改为 Scope and gates。Jim 当天说「可以上线」。回滚点 eb7b31d。
- `12cb30d` 调试作为主营业务的改版。首页头条改为液冷调试，预制化第二、仿真台第三，首屏换成「六边界 × 四闸门」证据矩阵，slogan 落成 Prove · Prefabricate · Predict，加六条优势；数字块去掉 Toronto 一格。新建调试栏目四页：/commissioning、/commissioning/scope、/commissioning/pre-fill、/commissioning/site-acceptance，共用数据在 src/data/commissioning.ts。产品主页重做为预制主页，仿真台提到第二屏并标 Sign-in required。导航改六项（Commissioning 在前）；/services/commissioning 跳 /commissioning，/services/operations 跳 /services/field#operations。口径统一：G3 为 Before production；「十个边界」改回「十个泄漏点」，交付资料包按六边界 × 四闸门编索引；故障分级 L0–L3 改 Sev 0–3；调试等级 L0–L6；commissioning authority (CxA)；controlled commissioning permit；Engineering tools 改 Planning tools。产品页、方案页加出厂放行与调试要点，设计、集成、冷板、边缘、合作方等短页扩写。经 ChatGPT 四轮校核，按白皮书 V1.6 与 SOP 对齐。白皮书留资、联系表单、短链接、后端均未动。中文站未同步；记录样张 PDF 未重做（第 2 份标题与网页不一致）。回滚点 17d87ea。

## 2026-11-26

- `1d35b8a` 隐私页加「When you scan a code or follow a short link」一节（#short-links）：/go/ 链接跳转前计一次数，只记国家和手机或电脑，不记 IP、不设 Cookie；页尾更新日期改为 2026-11-26。Jim 当天确认加。
- 短码表加 lcr-en1-back：《The Liquid Cooling Revolution》英文版封底二维码，去向同作者页（Jim 的 LinkedIn），单独计数。
- `84b962b` 短链接计数：`/go/<短码>` 先记一次点击再 302 跳走，短码表在 worker/go-links.json（每样印刷品一行，印出去的短码不删不改名，只改去向；未知短码跳首页）。点击记在 R2 桶 nextgenergy-gated 的 go-log/ 前缀，只存国家与设备类型（手机、电脑、机器人），不存 IP、不设 Cookie、页面不加脚本。`/api/go-report` 把按短码的汇总发到公司邮箱，十分钟内只发一次，浏览器里不显示数字。首个短码 lcr-en1-author 用于《The Liquid Cooling Revolution》英文版作者简介页二维码。wrangler.jsonc 的 run_worker_first 加了 /go、/go/*。

## 2026-11-08

- `85d3019` Insights 新增《The Bubble Lays the Rails》（Substack 11-08 同篇，导入脚本生成，标签 ai-economics/power/commissioning，关联 /evidence/commissioning）；修正 Insights 列表、标签页、详情页日期比实际早一天（格式化加 timeZone UTC）。

## 2026-10-02

- `073ad72` 按 Jim 10-02 决定：页脚不点名任何法律主体，改为「NextGenergy · North America. The contracting entity for your region is named on each quotation.」，版权行只写 NextGenergy，液冷学院改「operated by NextGenergy」，首页、Track record、News 详情页去掉 Technology Inc.（JSON-LD legalName、llms.txt 与隐私页保留「NextGenergy (NextGenergy Technology Inc.)」，全站无美国公司）；GA 改为同意后才加载：未选择或「Decline」时不加载 gtag、不发任何请求，「Accept analytics」后动态加载，撤回同意即停发并删除 _ga 类 Cookie、以后访问不再加载，页面源码不再静态引用 googletagmanager，隐私页与横幅按新行为重写（CSP 仍放行 GA 域名）；水产案例改回「Measured pond temperature about 25 °C (project operating record, not published)」，第六栏改为「System diagrams and acceptance records: Not published; explained under a non-disclosure agreement」，删「ask us and we will set up the NDA」类暗示，claims.ts 新增 case-aquaculture-25c；六边界统一为设施→芯片 B1–B6（记录样例页、热通路页 B 编号、geo.ts 定义），删除编号对照说明，记录模板 PDF 重新生成。
- `8826013` 按 ChatGPT 2026-10-02 审核（E01、E03–E05、跨站）：CDU 与撬块页加「Specification and interfaces」框架表（撬块含运输分段、现场接口数量、FAT 清单、安装条件、供应边界），数值一律「Configured per project; data sheet on request」，加「Request the data sheet」→ 联系页预选产品主题并带上产品名；Track record 四个案例改为统一六栏，未公开项写「Provided under a non-disclosure agreement」，水产案例改为控制目标；Standards 页改为版本表（全名、编号/版本、状态、原文入口、关注主题），缺口一句限定「本页所列文件及版本范围内」，最后复核 2026-10-02；联系表单按主题显示选填项目信息，成功给回执编号与「两个工作日内回复」，失败明确「Not delivered」并给邮箱、复制与可选草稿，不再自动打开邮件客户端；GDCC 预约加 10/20、10/21 与上午/下午，注明需邮件确认才算锁定；隐私页与横幅写明点「Decline」后不设 Cookie 但 Google 标签仍发送无 Cookie 的页面浏览信号（2026-10-02 线上实测 gcs=G100）；页脚写明 NextGenergy Technology Inc. 与 NextGenergy USA, LLC 在北美运营、主体在报价单注明，加相关网站（仿真台、液冷学院由 NextGenergy USA, LLC 运营）；热通路页与记录样例页加与仿真台 B1–B6 的编号对照。

## 2026-10-01

- `57f59b2` Standards 页标题改为「Standards we follow」，页脚、Evidence 总览、Resources、geo 核心页与 llms.txt 的链接文字同步，网址不变。
- `54107fc` 补记：新增本 CHANGELOG 的 10-01 条目，并重建 dist（News 栏目各页进入 dist、样式文件更新）。
- `617d9d9` 首页 GDCC Canada 2026 展位 A20 横幅从首屏末尾移到页眉之上，改为全宽海军蓝通栏（右侧「Book a time」→ 联系页 topic=gdcc），只在首页显示，手机端精简为一行短文案，10-22 起自动隐藏。
- `0d67b02` 新增 News 栏目：/company/news 列表和四条带日期的详情页（GDCC 展位、液冷学院开放报名、液冷仿真台上线、加拿大数据中心原则测量页），每条带 NewsArticle JSON-LD，并从 About、Resources、页脚 Company 栏和 llms.txt 加入口。
- `c15f7e7` Standards 页、Evidence 总览与 FAQ 改为「我们跟踪 OCP 公开草案与已发布规范」，删除参与评审、提交意见、提供条文等说法。
- `50821b2` 审校修正：Deschutes 规范日期、温差单位改 K、展会条目加浏览器端过期隐藏（event-expiry.js）、条件声明可折叠、文案整理。
- `de18907` OCP 亚太峰会证据入站：CDU 逼近温度 3–4 K 与 25 µm 全流量过滤、快接互换性缺口与 3 m/s 设计流速、线缆护套耐液研究、热路径第四至六边界的下一步、寒冷气候干冷器 WUE 与冬季过冷；产品与方案页带条件展示声明；首页横幅与联系页卡片上线 GDCC Canada 2026 展位 A20（topic=gdcc，10-22 后的构建自动去掉）。
