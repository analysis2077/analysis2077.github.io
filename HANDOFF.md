# HANDOFF · 打工战士之家 工程交接说明

> 交接日期：2026-12-01 · 版本：无 git 历史（非 git 仓库），以交付 ZIP 内文件的修改时间为准
> 对应《网站骨架交接清单》全部 7 节。验证结果见文末 §V。

## 0. 工程入口与环境

| 项 | 值 |
|---|---|
| 工程根目录 | 解压后的 `serika-archive/`（全部命令在此目录执行） |
| Node.js | v24.22.1（开发实际使用；建议 ≥ 20） |
| 包管理器 | npm 11.19.1（锁文件为 `package-lock.json`） |
| Astro | 5.18.2（`package.json` 声明 `^5.18.2`，构建经 `npx pagefind` 调 Pagefind） |
| 环境变量 | **无**。构建与运行不依赖任何 `.env` |

```bash
npm install          # 安装依赖
npm run dev          # 本地开发 http://localhost:4321
npm run build        # 构建 → dist/（已包含 Pagefind 索引生成，见 §4）
npm run preview      # 本地预览 dist → http://localhost:4321
```

构建输出目录：`dist/`。纯静态，可直接交给任何静态托管。

## 1. 工程内容对照清单 §1

- [x] 完整源码（见交付 ZIP；无 git 仓库，故无分支/提交号，ZIP 即版本）
- [x] `package.json` + `package-lock.json` + `astro.config.mjs` + `.github/workflows/deploy.yml` + `tsconfig.json`
- [x] `src/` 全量：7 个页面组（首页/个人介绍/school-notes/notes/seminars/essays/works）+ 列表与 `[slug].astro` 详情页、`/character/` 彩蛋页、`/search/`、`404.astro`
- [x] 共用件：`src/layouts/Base.astro`（导航/页脚/主题持久化/View Transitions）、`src/components/SiteBackdrop.astro`（全站 Live2D 场景层）、`src/styles/global.css`（全部样式 + 设计 token）
- [x] 保留的现有功能：背景双场景轮播（Ken Burns/粒子/鼠标视差/滚轮柔焦）、深浅色（localStorage 记忆 + `prefers-reduced-motion` 降级）、移动端玻璃抽屉菜单、首页头像硬币翻转转场、卡片滑动换页（View Transitions）、Pagefind 搜索
- [x] `public/` 全量：`admin/`（CMS）、`assets/`（立绘/场景/视频/PDF 占位/favicon）

## 2. 内容模板与录入（对照清单 §2）

内容 = **Markdown 文件 + YAML frontmatter**，放入对应集合目录即自动上站。全部集合定义带 zod 校验：字段写错构建会报错并指出文件与字段，照报错改即可。

| 栏目 | 目录 | 现有样例 | 必填字段 | 可选/说明 |
|---|---|---|---|---|
| 学校笔记 | `src/content/school-notes/` | `grad-501-real-functional.md` 等 5 条 | `code, title, stage(undergrad/grad), term, status(done/wip), date, pages, summary` | `pdf`（放 `public/assets/pdf/` 后填 `/assets/pdf/xxx.pdf`）、`toc[]`（title/page/desc/thm/formula，网页内嵌目录联动 `pdf#page=N`）、`exams[]`、`featured/isNew` 控制首页精选与 NEW 标 |
| 个人笔记 | `src/content/personal-notes/` | `basic-partial-differential-equations.md` 等 6 条 | `abbr, title, enTitle, status, totalPages, date, summary` | `order` 排序、`volumes[]`（分卷：vol/title/pages/pdf/status…）、`fullPdf`（合订本，可指 GitHub Releases 直链）、`cover`、`featured` |
| 讨论班 | `src/content/seminars/` | `sem-harmonic-analysis.md` 等 3 条 | `code, title, status(ongoing/archived), term, date, summary` | `sessions[]`（第 N 讲/日期/主题/主讲人/单场 pdf）、`bundlePdf/bundlePages`、`cover`、`prerequisites/references` |
| 个人随笔 | `src/content/essays/` | 3 条 | `title, category(history/expository/theory), date, summary` | 正文写在 frontmatter 之后的 Markdown；**数学公式用 LaTeX**：行内 `$H_0^1(U)$`、独立 `$$ \int_U f \,dx $$`（已接入 remark-math + KaTeX，样式已在 global.css 适配玻璃卡）；图片 `![alt](/assets/...)`；`subtitle/readTime/tags/isNew/featured` |
| 作品与代码 | `src/content/works/` | 3 条 | `title, kind(latex), date, summary` | `order`（手动排序）、`snippet`（网页内展开复制的高亮代码）、`highlights[]`、`repoUrl/demoUrl/demoLabel`、`cover` |
| 更新日志 | `src/content/changelog/` | 6 条 | `date, text, status(done/wip/new)` | `new` 会在首页与顶条显示 NEW! 徽章 |

**录入流程**：新建 `.md` → 填 frontmatter（照抄同目录样例改值）→ PDF 放 `public/assets/pdf/` → `npm run build`。列表页、详情页、首页精选（`featured: true`）、NEW 标（`isNew/status: new`）、搜索**全部自动更新，无需改任何页面代码**。

> ⚠️ **两个已踩过的录入坑**（构建报错时先对照这两条）：
> 1. frontmatter 必须有**成对的 `---` 围栏**（开头一行 + 结尾一行），漏了闭合围栏会报 "Required" 全字段错误；
> 2. frontmatter 里写长文本/含逗号内容时用**块状写法**（每个字段独立一行），不要用 `{ a: x, b: (f(x), y) }` 行内流式——值里出现 ASCII 逗号会解析炸裂；日期值加引号（`date: "2026-11-28"`）防被解析成 Date 类型。

**写死在代码里的少量数据**（清单 §2 要求指出）：首页第二/三行胶囊（学科直达、外链）在 `src/pages/index.astro` 的 `portal-pill-groups`；随笔三分类枚举、笔记 branch 枚举在 `src/content.config.ts`——扩分类需同步改这两处。

## 3. 角色素材与设计文件（对照清单 §3）

| 用途 | 路径（`public/assets/` 下） | 约定 |
|---|---|---|
| 首页/全站动态场景 | `memorial-swing.mp4`、`memorial-newyear.mp4` + `*-poster.jpg` | 声明在 `src/components/SiteBackdrop.astro` 的 `SCENES` 数组（src/poster/pos/label），增删场景改这里；视频 mp4 静音循环，**务必配 poster** |
| 站长头像（首页/导航） | `scene-twilight-147986337.jpg`（object-position 裁脸） | 圆形裁切，建议 ≥400px 方图 |
| 角色页五套立绘 | `full-{uniform,shibaseki,swimsuit,newyear,idol}.png` + `expr-*-smile.*` | 立绘透明底 PNG；新春差分为白底 JPG（自动走卡纸相框样式），对应服装数据在 `src/pages/character.astro` 顶部 `outfits` 数组 |
| favicon | `expr-uniform-smile.png` | 32×32 以上即可 |
| 404 主视觉 | `404-serika-crying.png` | 720×720 RGBA（白底已抠除）；替换时同样需透明底 |
| 资料 PDF | `assets/pdf/placeholder.pdf`（占位） | 换真 PDF 后把 frontmatter 的 `pdf/fullPdf/bundlePdf` 指过去；千页大文件建议挂 GitHub Releases 外链 |

设计参考文件在工程外（工作区 `设计稿/`：v2.0 设计稿 HTML + `_src` 可编辑源；`原型/`：已否决的 theme 包演示），未打进 ZIP，需要可单独索取。无切图/转码脚本——视频与图片均为成品直接入库。

## 4. 本地运行、构建与搜索（对照清单 §4）

- Pagefind 已并入构建：`npm run build` = `astro build && npx pagefind --site dist`。更新内容后**只需重跑这一条**；`npm run dev` 开发模式无搜索索引属正常（构建预览才有）。
- 无环境变量、无 `.env`。

## 5. 后台与发布现状（对照清单 §5）——未完全接通，如实说明

- **CMS**：`public/admin/` 已内置 Sveltia CMS（`config.yml` 六个集合的字段表单齐全）。**未接通项**：① `backend.repo` 仍是占位 `serika-archive/serika-archive.github.io`，需改成实际 `用户名/仓库名`；② Sveltia 的 GitHub 登录需要一个 OAuth 回调服务（计划用 Cloudflare Worker，**尚未部署**）。接通前用 git 录入内容完全不受影响。
- **部署**：`.github/workflows/deploy.yml` 已就绪（push main → 构建 → 发布 GitHub Pages，含 Pagefind）。**未完成项**：仓库尚未创建、`astro.config.mjs` 的 `site` 仍是占位 `https://serika-archive.github.io`（建仓后改为实际用户名域名）。接收方建仓推送后在仓库 Settings → Pages 选择 "GitHub Actions" 来源即可，发布无需人工步骤。

## V. 验证结果（对照清单 §6.3，实际执行）

1. 交付 ZIP 在**独立目录**解压 → `npm install` → `npm run build` → `npm run preview`：全部成功，首页/栏目/详情/404 返回 200，场景视频、立绘、搜索索引正常。
2. 试加一条示例内容（`changelog` 测试条目 + 新建测试条目）→ 重建：条目出现在首页更新日志与对应栏目列表，Pagefind 索引页数 +1。（详细命令与输出见交付回复。）

## VI. 待补清单（如实）

| 缺项 | 影响 |
|---|---|
| GitHub 仓库未建 / `site` 占位 | 部署未生效；上线需建仓 + 改 `astro.config.mjs` + 推送 |
| Sveltia OAuth Worker 未部署 | `/admin/` 后台无法登录；期间用 git 提交录入 |
| 所有 PDF 均为占位文件 | 前端链路（阅读/下载/页码锚点）已通，换真文件即可 |
| 个人介绍页时间线等处标注「待替换」 | 文案占位，接收方自行填写 |
