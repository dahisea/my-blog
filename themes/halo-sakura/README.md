# Halo Sakura · Hugo port

把 Halo 热门主题 **Sakura（樱花）** 的视觉语言重新实现为独立的 Hugo 主题：纸感暖白、粉色点缀、圆角大幅花枝首屏、带圆点的终端风格代码块，以及阅读友好的暖色文章卡片。

- 上游、许可与移植范围：[UPSTREAM.md](UPSTREAM.md)、[LICENSE](LICENSE)
- 三套主题的横向对比与通用用法：[docs/theme-ports.md](../../docs/theme-ports.md)

![Sakura 首页（浅色）](../../docs/theme-previews/halo-sakura-home.webp)

## 快速预览

在仓库根目录执行（预览基于真实博客内容；独立预览不加载正式站的统计、页脚与语言增强）：

```powershell
npm run theme:build -- halo-sakura
npm run theme:preview -- halo-sakura 4173
```

构建产物位于 `.theme-preview/halo-sakura/`。`hugo` 不在 PATH 时设置 `$env:HUGO_BIN`。

## 主要特性

- `assets/images/sakura-hero.svg` 自绘花枝与暮色天空，首页 hero 含头像、欢迎语、毛玻璃引语与社交入口。
- 首篇文章横向大卡，其余双列柔和卡片；封面优先取文章配置，缺省可接随机封面 API，未配置时自动生成编号、渐变与樱花水印。
- 文章页居中阅读卡，圆角目录、标签胶囊、上一篇/下一篇、可选 Giscus。
- 代码块自动添加 mac 风格圆点、语言标签和 COPY 按钮，对无语言标记的围栏同样生效。
- 原生客户端搜索（`index.json`）、深浅色记忆、响应式折叠菜单、可访问性焦点与 `prefers-reduced-motion`。
- 可选浏览量占位：配置 `[umamiStats]` 后，文章页与首页卡片会输出 `data-views` 占位供站点的 Umami 客户端填充；主题自身不发起统计请求，未配置时不显示。
- 站点扩展挂钩：`baseof.html` 会按需调用 `partials/site/head.html`、`partials/site/body-start.html`，`footer.html` 会按需调用 `partials/site/footer-extra.html`。这些文件不存在时（例如独立预览）完全跳过，正式站实现位于仓库根目录的 `layouts/partials/site/`。
- 社交分享图：设置 `params.defaultSocialImage` 指向 `assets/` 图片时，输出 `og:image`、图片宽高与 `twitter:summary_large_image`。

## 常用参数

```toml
[params]
  # 缺省封面：兼容 Blowfish 的随机图片 API；删除或留空时使用主题自绘封面
  defaultFeaturedImage = "https://www.loliapi.com/acg/pc/"

[params.sakura]
  brand = "Dahi"
  greeting = "Hi, Dahi!"
  kicker = "Welcome to my little corner"
  quote = "一句话介绍或站点主张"
  recentKicker = "Recent Stories"
  footerText = "页脚说明"
  # heroImage = "images/custom-hero.svg"
```

公共参数：`params.description`、`params.mainSections`、`params.defaultSocialImage`、`params.author.name/image`、`[[params.author.links]]`。

评论：在 `[params.giscus]` 提供 `repo`、`repoID`、`category`、`categoryID` 即启用；文章可用 `showComments = false` 单独关闭。

封面：front matter 的 `featureimage` 或 `cover` 优先，支持远程 URL、页面资源或 `assets/` 资源；缺省读取 `params.defaultFeaturedImage`（可填随机图片 API，构建时自动追加 `t` 参数避开缓存）。缺省远程封面加载失败会换随机参数重试一次，仍失败则自动回退自绘封面；两者都未配置时直接回退。设置 `hideFeatureImage = true` 可强制使用自绘封面。

## 文件导航

- `layouts/_default/home.html`、`partials/post-card.html`（首篇与末篇宽卡由 `home.html` 传入的序号控制）、`partials/sakura/cover.html`（封面解析）、`partials/functions/random-image-url.html`（缓存参数）
- `partials/sakura/views.html`（可选浏览量占位）、`layouts/_default/baseof.html` 与 `partials/footer.html`（可选站点挂钩）
- `layouts/_default/list.html` / `single.html`：列表、标签词条、文章与友站外链
- `assets/css/main.css`、`assets/js/main.js`：全部样式与交互
- `i18n/`：`zh-TW`、`zh-CN`、`en`

## 许可

MIT。Hugo 实现与自绘素材为本次新增；上游 LIlGG/halo-theme-sakura 的版权声明保留在 [LICENSE](LICENSE)。
