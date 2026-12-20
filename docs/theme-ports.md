# Halo 热门主题的 Hugo 移植

本次为博客新增了三套可独立运行的 Hugo 主题，分别移植自 Halo 生态中人气较高、许可证清晰且视觉差异明显的三个项目。它们共用仓库现有的 `content/`。调研阶段先以独立预览验证，正式站随后于 2026-12-20 切换到其中的 **Halo Sakura**，切换方式与整合范围见第 3 节。

> 调研口径：2026-12-20 通过 GitHub API 查询 `topic:halo-theme` 按 star 排序，并核对各仓库 `LICENSE` 与默认分支代码。星标数会随时间变化，仅用于说明当时的热度。

## 1. 选型与移植边界

| Hugo 主题目录 | Halo 上游 | 调研时星标 | 许可证 | 保留的视觉语言 | Hugo 实现重点 |
| --- | --- | ---: | --- | --- | --- |
| `themes/halo-sakura` | [LIlGG/halo-theme-sakura](https://github.com/LIlGG/halo-theme-sakura) | 956 | MIT | 日系纸感底色、圆角大首屏、樱花与头像、柔和卡片、暖色阅读页 | 自绘 SVG 花枝主视觉；首篇大卡 + 双列卡片；胶囊目录、终端风格代码块 |
| `themes/halo-aurora` | [Roozenlz/halo-theme-aurora](https://github.com/Roozenlz/halo-theme-aurora) | 102 | MIT | 高饱和极光渐变顶栏、悬浮叠压的大卡片、玻璃质感、鲜明深浅双色 | 渐变网格卡片；置顶/推荐横向大卡；文章页粘性目录与作者侧栏；渐变返回顶部按钮 |
| `themes/halo-higan` | [guqing/halo-theme-higan](https://github.com/guqing/halo-theme-higan) | 146 | MIT | 大量留白、等宽字站名与青绿导航、黑白双色、日期列 “Writing” 清单 | 760px 窄版心；中文月份日期列；衬线正文；极简目录、标签与分页 |

三者的上游关系都已记录在各主题的 `UPSTREAM.md` 与 `LICENSE` 中：Sakura 最初参照 WordPress Sakura 与 Halo Siren；Aurora 上游来自 Hexo Aurora；Higan 上游来自 hexo-theme-cactus。星标更高的部分 Halo 主题许可证不明确或并非宽松许可，因此没有纳入，也没有搬运任何上游插画、字体、JavaScript 包或主题源码。

**“移植”指用 Hugo 的原生能力重新实现。** 模板是 Hugo Go Template，样式为手写 CSS，交互为原生 JavaScript，插画为本次自绘 SVG；不依赖 Halo 运行时、FreeMarker、Node 构建链、Tailwind 或外部 CDN。参考 Blowfish 的部分主要是工程结构：配置驱动、单二进制静态输出、响应式、深浅色、客户端搜索、目录与代码复制体验，而不是照搬其模板代码。

## 2. 功能对照

| 能力 | Halo Sakura | Halo Aurora | Halo Higan |
| --- | --- | --- | --- |
| 首页首屏 | 大幅花枝插画 hero + 欢迎语 + 引语 + 社交入口 | 渐变顶栏 + 叠压的推荐大卡 | 窄栏简介 + 社交行 + “Writing” 清单 |
| 文章列表 | 首篇横向大卡，其余双列卡片 | 首篇推荐大卡，其余三列（平板两列/手机一列）渐变卡片 | 日期列 + 下划线标题，每页 10 篇 |
| 分类/标签/友站 | 统一卡片与词条云 | 渐变胶囊词条与卡片 | 极简词条云与带描述的外链清单 |
| 文章阅读页 | 居中暖色阅读卡、胶囊标签、可折叠目录、上下篇 | 主文面板 + 粘性侧栏（目录/作者/近期文章）+ 移动端折叠目录 | 窄栏衬线正文、青绿元信息、折叠目录、上下篇链接 |
| 深色模式 | 支持，记忆到 `localStorage` | 支持，记忆到 `localStorage` | 支持，记忆到 `localStorage` |
| 响应式导航 | ≤840px 折叠菜单 | ≤960px 折叠菜单 | 窄屏换行，无汉堡遮罩 |
| 客户端搜索 | 原生 `fetch(index.json)`，支持 `Ctrl/Cmd+K` 与方向键 | 同左，渐变边框搜索面板 | 同左，极简纸面搜索面板 |
| 代码块 | 自动加圆点标题栏、语言标签、COPY 按钮；无语言围栏也生效 | 同左，极光配色高亮 | 同左，浅色纸面/深色终端双套高亮变量 |
| 可选评论 | Giscus（默认关闭） | Giscus（默认关闭） | Giscus（默认关闭） |
| 可选封面 | `featureimage` / `cover` 优先，其次 `params.defaultFeaturedImage`；都未设时自绘封面 | 同左；都未设时生成渐变极光封面 | 不显示封面 |

三套主题的卡片标题、摘要、日期、阅读时间、标签、上下篇与搜索索引都直接读取标准 Hugo front matter。现有文章不需要为任何主题单独改写。

## 3. 目录与预览

```text
themes/
  halo-sakura/          # 可独立复制的 Hugo 主题（layouts/assets/i18n/theme.toml/LICENSE…）
  halo-aurora/
  halo-higan/
config/ports/
  _isolated/            # 预览时屏蔽正式站 layouts/ 与 static/ 的空目录
  halo-sakura/_default/hugo.toml
  halo-aurora/_default/hugo.toml
  halo-higan/_default/hugo.toml
scripts/theme-preview.mjs
docs/theme-previews/    # 最终构建的浏览器截图
```

在仓库根目录执行：

```powershell
# 三套主题全部构建到 .theme-preview/<主题名>（已在 .gitignore）
npm run theme:build

# 只构建一套
npm run theme:build -- halo-sakura

# 本地预览（默认端口 4173 / 4174 / 4175）
npm run theme:preview -- halo-aurora
npm run theme:preview -- halo-higan 4175
```

如果 `hugo` 不在 PATH 中，先指定可执行文件：

```powershell
$env:HUGO_BIN = 'C:\path\to\hugo.exe'
npm run theme:build
```

测试版本为 Hugo `0.161.1` extended。主题本身已构建进产物，不需要 Node.js；Node 仅用于一条命令批量调用 Hugo。

### 独立预览与正式站切换

`config/ports/<name>/_default/hugo.toml` 继续用于三套主题的独立预览，不加载正式站的统计与页脚增强，也不依赖旧 Blowfish 模板：

- `theme = "halo-<name>"` 只加载对应的本地主题，不导入 Blowfish 模块。
- `layoutDir` 与 `staticDir` 指向 `config/ports/_isolated/`，避免根目录 Blowfish 的 `baseof.html` 与静态文件渗入预览。
- `[module.mounts]` 挂载真实的 `content/` 与 `assets/images/`（头像），并通过 `files = ["! **/*.zh-SG.md", "! _index.zh-SG.md"]` 排除 prebuild 生成的简体镜像，预览只输出 `zh-tw`。
- 预览配置设置 `markup.goldmark.renderer.unsafe = false`，旧页面里的原始 `<script>` 不会在预览中执行；正式站仍按 `config/_default/markup.toml` 的 `unsafe = true` 渲染历史正文。
- 主题自带 `layouts/index.json`，预览配置启用 `home = ["HTML", "RSS", "JSON"]` 供搜索使用。

**2026-12-20 正式站切换已执行，当前生产主题为 `halo-sakura`：**

- `config/_default/hugo.toml` 设置 `theme = "halo-sakura"`；`config/_default/module.toml` 移除了 Blowfish 模块导入，只保留 `hugoVersion`。旧 `layouts/`、`go.mod`、`go.sum` 原样归档在 `legacy/blowfish/`，不会被 Hugo 加载。
- 根目录 `layouts/` 只保留正式站需要的 `robots.txt` 与 `partials/site/` 挂钩；Sakura 的 `baseof.html`、`head.html`、`footer.html`、`single.html`、`post-card.html` 通过 `templates.Exists` 检测这些挂钩，独立预览没有这些文件时不会执行任何站点专属代码。
- 已迁移到 Sakura 的正式能力：Umami Cloud 追踪与自定义 `:view` 事件、站点总浏览量、文章浏览量、上线计时、访客卡片、繁体/简体切换及真实 `/zh-sg/` 对照页、Giscus 评论、GTM、AdSense、按国家/地区隐藏内容、`og:image`/Twitter 大图卡片与既有 robots 规则。
- 站点专属模板位于 `layouts/partials/site/`，样式位于 `assets/css/site.css`。主题的 `partials/sakura/views.html` 只在设置 `[umamiStats]` 后输出浏览量占位，未设置时不渲染；主题本身仍不发起统计请求。
- 正式站 `[umamiStats] timeout` 调整为 `15000` 毫秒：首页/列表页会并发补齐未进入 path map 的文章，Cloud API 实测高并发单次可接近 10 秒，原本 5 秒会中止并显示「—」。
- `params.toml` 中仍保留一些旧 Blowfish 命名段落，但 Sakura 不读取它们；当前有效的主题文案在 `[sakura]`，评论在 `[giscus]`，统计/页脚/繁简在 `[umamiAnalytics]`、`[umamiStats]`、`[footApi]`、`[s2t]`。

## 4. 主题参数速查

公共参数（三套主题都读取）：

| 参数 | 说明 |
| --- | --- |
| `params.description` | 默认站点描述，用于首页引语后备与 SEO |
| `params.mainSections` | 首页/搜索/近期文章的文章分区，预览中为 `["posts"]` |
| `params.defaultFeaturedImage` | 可选，兼容 Blowfish 的缺省封面 URL。Sakura/Aurora 的卡片在未设 `featureimage`/`cover` 时读取；可填随机图片 API，构建时给每个封面 URL 追加随机 `t` 参数避开缓存。缺省远程封面加载失败时换随机参数重试一次，仍失败则自动回退内置封面；两者都未配置时直接回退。Higan 不显示封面，不读取此参数 |
| `params.author.name` / `image` | 作者名与头像（`assets/` 内路径；缺失时使用主题内置 SVG 头像） |
| `params.author.headline` / `bio` | Aurora 侧栏作者简介等 |
| `[[params.author.links]]` | 单键映射，如 `github = "..."`、`telegram = "..."`、`mail = "..."`；内置 GitHub、Telegram、邮箱、RSS 与通用链接图标 |
| `params.giscus.*` | 可选；提供 `repo`、`repoID`、`category`、`categoryID` 后启用 Giscus，可用 `theme`、`lang`、`mapping` 覆盖默认值 |

主题专属参数：

| 主题 | 参数 | 默认 / 作用 |
| --- | --- | --- |
| Sakura | `params.sakura.brand` | 顶栏、页脚字标 |
| Sakura | `params.sakura.greeting` / `kicker` / `quote` | Hero 欢迎语、小标题、引语卡片；引语缺省取站点描述 |
| Sakura | `params.sakura.recentKicker` / `footerText` | “最近文章”上方英文点缀与页脚说明 |
| Sakura | `params.sakura.heroImage` | 可选，覆盖 `assets/images/sakura-hero.svg` |
| Aurora | `params.aurora.brand` / `tagline` | 渐变顶栏标题与副标题 |
| Aurora | `params.aurora.footerText` | 页脚说明 |
| Higan | `params.higan.brand` | 头像右侧等宽字站名 |
| Higan | `params.higan.writingTitle` | 首页清单标题，默认 `Writing` |

主题内置文案位于各主题 `i18n/zh-TW.yaml`、`zh-CN.yaml`、`en.yaml`。预览配置默认语言为 `zh-tw`，所以界面控件显示繁体中文（如“閱讀全文”“分鐘”），而文章正文与作者撰写的文案保持原样。`theme.toml` 声明最低 Hugo 版本为本次验证过的 `0.161.1`。

随机封面沿用 Blowfish 的配置键，Sakura/Aurora 的独立预览配置已填入正式站同款地址：

```toml
[params]
  defaultFeaturedImage = "https://www.loliapi.com/acg/pc/"
```

优先级为 front matter 的 `featureimage` / `cover` → `params.defaultFeaturedImage` → 主题自绘或 CSS 渐变封面；`hideFeatureImage = true` 可强制使用内置封面。随机 API 的图片在浏览器运行时直接加载，Hugo 构建阶段不会下载它们。若缺省远程封面首次加载失败，脚本会换一个新的 `t` 参数重试一次；仍失败则隐藏并移除破图，显示自绘/CSS 封面。文章显式配置的封面加载失败时也会回退到内置封面，但不会重试或替换其地址。

## 5. 已知边界

- **未移植 Halo 插件专属能力**：Live2D 看板娘、音乐播放器、相册、瞬间/动态、留言板、Moment 搜索索引、Halo 评论与友链插件等均不属于本次范围。友站页面按普通内容页的 `externalUrl` 渲染为外链清单。
- **独立预览不包含正式站增强脚本**：Umami 浏览计数、页脚访客时长卡片、繁简切换、GTM、百度/Clarity、AdSense 与 Blowfish 的 `defaultBackgroundImage` 随机背景图均未捆绑进主题；主题也不加载这些第三方脚本。正式站由 `layouts/partials/site/` 单独接入，不影响预览隔离。
- **随机封面是可选热链**：Sakura/Aurora 预览沿用正式站的 `defaultFeaturedImage = "https://www.loliapi.com/acg/pc/"`；图片由浏览器直接请求，若线路或上游暂时不可用，重试一次后会自动回退到内置 SVG/CSS 封面，页面不会留下破图。删除该参数则始终使用内置封面；Higan 保持无封面版式。
- **搜索是静态子串检索**：支持空格分词后的 AND 匹配，匹配标题、摘要、标签与日期；没有分词、拼音、模糊纠错或搜索结果高亮。
- **独立主题不生成 `zh-SG` 镜像**：镜像由正式站 prebuild 生成。主题语言文件预留了多语言扩展能力，独立预览仍只验证 `zh-tw`；正式站已通过 `layouts/partials/site/` 接入并验证 `/zh-sg/`。
- **主题视觉插画为原创 SVG/CSS**：不包含上游或第三方动漫图片，所以不会与上游演示站的图片完全一致，但版式、配色倾向、卡片结构与交互特征是同一路数。

## 6. 验证记录

- 使用 Hugo `0.161.1` extended 构建三套主题，均以仓库真实 `content/`（16 篇已发布文章、草稿占位除外）成功产出 HTML、RSS 与 `index.json`。
- Chromium 实测三套首页、文章页的浅色/深色切换、移动端宽度无横向溢出、目录定位、代码块 COPY 工具栏。
- 封面接入实测：Sakura/Aurora 使用真实随机 API 时，桌面与移动视口下全部文章卡片封面加载成功且无横向溢出；本地测试桩验证首次失败后换参重试、持续失败时隐藏破图并显示内置封面，显式封面 URL 的查询参数与锚点保持不变。
- 正式站 Sakura 生产构建通过：`zh-TW` 128 页、`zh-SG` 130 页（含别名页），独立 Sakura 预览亦仍可构建。Chromium 在桌面 1280×900 与手机 390×844 下验证无横向溢出，浅/深色、移动菜单、搜索、文章目录、3 个代码块 COPY 工具栏均正常。
- 正式站接入实测：首页 10 张卡片及文章页浏览量全部完成加载，站点总浏览量显示 `677`，上线计时与访客卡片更新；页脚「简体/繁體」会实际跳转 `/zh-sg/` 与根路径并完成文字转换，代码块内容保持原样；文章页 Giscus iframe、超链接 `hreflang`、Umami 追踪器与广告脚本均存在。
- 最终站点的真实截图保存在 [theme-previews](theme-previews/)；文章与标题的修订明细见 [editorial-review.md](editorial-review.md)。
