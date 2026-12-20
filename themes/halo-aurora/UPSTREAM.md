# 上游与移植范围

- **Halo 上游**：[Roozenlz/halo-theme-aurora](https://github.com/Roozenlz/halo-theme-aurora)，
  调研时 102 stars，MIT 许可，提交 `66598cd3bfa612596ede3517042e6edaeed8cdbf`。
- **更早的灵感来源**：Halo 仓库 README 说明该主题移植自 Hexo 社区的
  [auroral-ui/hexo-theme-aurora](https://github.com/auroral-ui/hexo-theme-aurora)
  （作者 Benny Guo）。视觉上保留了“极光渐变顶栏 + 悬浮圆角卡片 + 深浅双色”
  这套辨识度很高的语言，但未复制上游模板、样式或图片。
- **本仓库新增**：Hugo 模板、CSS、JavaScript 与 SVG 标识全部重写；
  零 Node 构建依赖，可离线产出完整站点。

## 从 Halo 到 Hugo 的映射

| Halo Aurora | 本主题的实现 |
| --- | --- |
| 极光渐变头图区、站点标题与导航 | `partials/header.html` + CSS 多层径向/线性渐变 |
| 置顶/推荐大卡片 | `partials/featured-card.html`，无封面时使用自绘渐变视觉 |
| 卡片瀑布流 | `partials/post-card.html` + CSS Grid，按屏幕宽度 3/2/1 列 |
| 文章详情与目录侧栏 | `_default/single.html`：正文面板 + 粘性侧栏（目录、作者、近期文章） |
| Halo 主题设置 | `params.aurora` 与 `params.author` |
| 评论/搜索插件 | 可选 Giscus partial；内置 `index.json` 客户端搜索 |

未移植：Halo 专属的留言板/友链/相册插件、背景动态粒子画布与 CDN 字体。
卡片封面优先使用 `featureimage`/`cover`，其次读取可选的 `params.defaultFeaturedImage`（可用随机图 API）；
都未配置时由 CSS 渐变生成，主题自身不捆绑外部图床或图片素材。
