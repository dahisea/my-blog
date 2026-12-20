# 上游与移植范围

- **Halo 上游**：[LIlGG/halo-theme-sakura](https://github.com/LIlGG/halo-theme-sakura)，
  调研时 956 stars，MIT 许可，提交 `e635c232c526feddfa41aafffb49e15cb7d4f63b`。
- **更早的灵感来源**：该仓库 README 说明其参照 WordPress 主题
  [Sakura](https://github.com/mashirozx/Sakura)（作者 mashirozx）制作，
  并在 Halo 的 Siren 主题基础上发展。本移植只借鉴公开可见的视觉语言，
  不包含这些项目的源代码或受版权保护的插画。
- **本仓库新增**：全部 Hugo 模板、CSS、JavaScript、SVG 插画与文档均为
  本次移植重新编写，可离线构建，不依赖 Halo 运行时、Node 构建链或外部 CDN。

## 从 Halo 到 Hugo 的映射

| Halo Sakura | 本主题的实现 |
| --- | --- |
| FreeMarker 模板 + 主题设置 | Hugo Go 模板 + `params.sakura` 参数 |
| 首屏大图、头像、欢迎语、引语、社交入口、波浪 | `layouts/_default/home.html` 中的 hero，插画为 `assets/images/sakura-hero.svg` |
| 文章卡片与文章阅读页 | `post-card.html`、`_default/single.html`、`assets/css/main.css` |
| Halo 评论 / 搜索插件 | 可选 Giscus partial；内置基于 `index.json` 的客户端搜索 |
| 深色模式（Halo 设置） | `data-theme` + `localStorage`，无闪屏初始化 |

未移植：Live2D 看板娘、音乐播放器、相册/瞬间/日志等 Halo 插件专属页面；
评论需要站点自行提供 Giscus 配置，默认不加载任何第三方脚本。

随机封面是可选配置：在 `params.defaultFeaturedImage` 填入图片或随机图片 API 后由浏览器直接加载；不配置时仍使用主题自绘 SVG，构建过程不请求外部图片。
