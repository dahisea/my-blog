# Halo Higan · Hugo port（彼岸）

把 Halo 极简主题 **Higan（彼岸）** 重新实现为独立的 Hugo 主题：黑与白之间只留一点青绿，窄版心、等宽字站名与导航、按日期排列的 “Writing” 文章清单，以及适合长文阅读的衬线正文。

- 上游、许可与移植范围：[UPSTREAM.md](UPSTREAM.md)、[LICENSE](LICENSE)
- 三套主题的横向对比与通用用法：[docs/theme-ports.md](../../docs/theme-ports.md)

![Higan 首页（浅色）](../../docs/theme-previews/halo-higan-home.webp)

## 快速预览

```powershell
npm run theme:build -- halo-higan
npm run theme:preview -- halo-higan 4175
```

构建产物位于 `.theme-preview/halo-higan/`；`hugo` 不在 PATH 时设置 `$env:HUGO_BIN`。

## 主要特性

- 760px 窄版心；头像 + 等宽字站名，导航用竖线分隔并带“搜尋”入口。
- 首页直接渲染 `content/_index.md` 的简介，下接 “Find me on” 社交行与 “Writing” 日期列清单。
- 日期列显示中文月份（如 `八月 27 2026`）；英文语言环境自动使用 `Aug 27 2026`。
- 正文采用系统衬线字体栈，标题、引用、表格、行内代码与代码块均为极简纸面风格；深色模式自动改用暗色纸面。
- 折叠目录、代码语言与 COPY 按钮、搜索弹窗、上下篇导航全部保持同一套等宽小字语言。

## 常用参数

```toml
[params.higan]
  brand = "Dahi's blog"
  writingTitle = "Writing"
```

公共参数：`params.description`、`params.mainSections`、`params.author.name/image`、`[[params.author.links]]`。

评论：`[params.giscus]` 提供 `repo`、`repoID`、`category`、`categoryID` 启用。

列表与标签：文章按日期倒序分页；标签索引渲染为带计数的极简词条云；友站页读取 `externalUrl` 并显示描述。

封面：本主题保持上游的文字清单版式，不显示封面，因此不读取 `defaultFeaturedImage`。

## 文件导航

- `layouts/_default/home.html`、`list.html`、`single.html`、`partials/post-row.html`、`partials/higan/date.html`
- `assets/css/main.css`、`assets/js/main.js`、`i18n/`

## 许可

MIT。Hugo 实现为本次新增；上游 guqing/halo-theme-higan 与 hexo-theme-cactus 的版权声明保留在 [LICENSE](LICENSE)。
