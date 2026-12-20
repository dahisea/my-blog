# Halo Aurora · Hugo port

把 Halo 热门主题 **Aurora（极光）** 重新实现为独立的 Hugo 主题：青蓝到玫红的极光渐变顶栏、叠压在渐变上的白色大卡片、带光晕的渐变封面，以及带粘性目录侧栏的文章页。

- 上游、许可与移植范围：[UPSTREAM.md](UPSTREAM.md)、[LICENSE](LICENSE)
- 三套主题的横向对比与通用用法：[docs/theme-ports.md](../../docs/theme-ports.md)

![Aurora 首页（深色）](../../docs/theme-previews/halo-aurora-home-dark.webp)

## 快速预览

```powershell
npm run theme:build -- halo-aurora
npm run theme:preview -- halo-aurora 4174
```

构建产物位于 `.theme-preview/halo-aurora/`；`hugo` 不在 PATH 时设置 `$env:HUGO_BIN`。

## 主要特性

- 渐变 masthead + 多层径向光晕；主内容以负 margin 叠压在渐变上，形成标志性的悬浮层次。
- 首页第一篇为左右分栏的推荐大卡；显式封面或 `params.defaultFeaturedImage` 存在时显示图片，缺省时用 CSS 生成渐变极光、光球与大字标签。
- 其余文章为三列（平板两列、手机一列）渐变卡片，每张卡片有独立色调、光晕、星芒与序号。
- 文章页：正文面板 + 桌面粘性侧栏（目录高亮、作者卡片、近期文章）；≤960px 自动改为单列并显示正文上方折叠目录。
- 右下角渐变返回顶部按钮；原生客户端搜索、深浅色切换、代码块 COPY 工具栏。

## 常用参数

```toml
[params]
  # 缺省封面：兼容 Blowfish 的随机图片 API；删除或留空时使用 CSS 渐变封面
  defaultFeaturedImage = "https://www.loliapi.com/acg/pc/"

[params.aurora]
  brand = "Dahi 的小站"
  tagline = "开源技术 · 云端基础设施 · 折腾笔记"
  footerText = "页脚说明"
```

公共参数：`params.description`、`params.mainSections`、`params.author.name/image/headline`、`[[params.author.links]]`。

评论：`[params.giscus]` 提供 `repo`、`repoID`、`category`、`categoryID` 启用。

封面：front matter 的 `featureimage` 或 `cover` 优先，支持远程 URL、页面资源或 `assets/` 资源；缺省读取 `params.defaultFeaturedImage`（可填随机图片 API，构建时自动追加 `t` 参数避开缓存）。缺省远程封面加载失败会换随机参数重试一次，仍失败则自动回退 CSS 渐变封面；两者都未配置时直接回退。设置 `hideFeatureImage = true` 可强制使用渐变封面。

## 文件导航

- `layouts/_default/home.html`、`partials/featured-card.html`、`partials/post-card.html`、`partials/aurora/cover.html`（封面解析）、`partials/functions/random-image-url.html`（缓存参数）
- `layouts/_default/single.html`：正文 + 侧栏；`list.html`：列表、词条与友站
- `assets/css/main.css`、`assets/js/main.js`、`i18n/`

## 许可

MIT。Hugo 实现为本次新增；上游 Roozenlz/halo-theme-aurora 及其 Hexo 前身的版权说明见 [LICENSE](LICENSE) 与 [UPSTREAM.md](UPSTREAM.md)。
