# 上游与移植范围

- **Halo 上游**：[guqing/halo-theme-higan](https://github.com/guqing/halo-theme-higan)，
  调研时 146 stars，MIT 许可，提交 `9798d4111b0fdc04711ca780ae71a76e0d6adf89`。
  主题名“彼岸”，黑白双色，强调留白与文字本身。
- **更早的灵感来源**：Halo 仓库 README 说明其原作为 Pieter Robberechts 的
  [hexo-theme-cactus](https://github.com/probberechts/hexo-theme-cactus)。
  本移植保留“窄版心 + 等宽字标题与导航 + 青绿点缀 + 日期列文章清单”的
  阅读体验，不复制上游模板或素材。
- **本仓库新增**：Hugo 模板、CSS、JavaScript 与 SVG 标识全部重新编写；
  正文使用系统衬线字体栈，不加载外部字体。

## 从 Halo 到 Hugo 的映射

| Halo Higan | 本主题的实现 |
| --- | --- |
| 头像 + 等宽字站点名 + 青绿导航 | `partials/header.html`，竖线分隔由 CSS 生成 |
| 个人简介与 “Find me on” 社交行 | 首页渲染 `content/_index.md` 的 `.Content` + `social-links.html` |
| “Writing” 日期列文章清单 | `_default/home.html`、`list.html` + `partials/higan/date.html`（中文月份） |
| 黑白双色 | `data-theme` + CSS 变量，本地记忆并遵循系统初始偏好 |
| Halo 插件 / 搜索 | 可选 Giscus；内置 `index.json` 客户端搜索 |
| 文章与分类/标签页 | `_default/single.html`、`list.html`（taxonomy 词条云） |

未移植：Halo 的评论、搜索、代码高亮、灯箱等插件依赖——Hugo 原生代码高亮已接管，
复制按钮、目录与搜索均由主题自带脚本实现。极简版式不包含封面图、侧栏卡片或背景音乐。
