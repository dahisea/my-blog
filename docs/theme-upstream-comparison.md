# Halo 上游主题与 Hugo 移植：项目、演示入口与截图对照

本文把三套 Halo 上游项目、演示入口和上游自带截图，与本站对应 Hugo 移植的最终构建截图放在一起，方便判断「保留了什么、没搬什么、为什么看起来像」。

> **截图口径**：左栏 `UPSTREAM` 是上游仓库 / README 提供的示意图，取自下表所列的上游提交；右栏 `HUGO PORT` 是本站 `npm run theme:build` 后用浏览器截取的本地最终构建，内容为本站真实文章。两侧的日期、视口、浏览器和文章内容不同，只比较版式、配色、层次与组件语言，不把截图当作像素级一致性的证明。上游截图版权归原作者或原演示站所有，仅作对照存档在 `docs/theme-previews/upstream/`，不会进入任何主题模板或构建产物。

## 1. 原始项目与演示入口

| 主题 | 原始项目（核对提交） | 许可证 / 调研星标 | 上游演示入口 | 上游截图存档 | 本站移植 |
| --- | --- | --- | --- | --- | --- |
| Sakura | [LIlGG/halo-theme-sakura](https://github.com/LIlGG/halo-theme-sakura/tree/e635c232c526) | MIT / 956 | [作者演示站](https://lixingyong.com/)（README 的 DEMO）；[Halo 官方应用市场](https://halo.run/store/apps/app-YGkgz) | [首页](theme-previews/upstream/sakura-home.webp)、[文章页](theme-previews/upstream/sakura-article.webp)、[桌面与手机组合图](theme-previews/upstream/sakura-devices.webp) | [themes/halo-sakura](../themes/halo-sakura) |
| Aurora | [Roozenlz/halo-theme-aurora](https://github.com/Roozenlz/halo-theme-aurora/tree/66598cd3bfa6) | MIT / 102 | [Roozen 演示站（带主题预览参数）](https://roozen.top/?preview-theme=theme-aurora)（README 的预览地址）；[Halo 官方应用市场](https://halo.run/store/apps/app-pqKNX) | [浅色首页](theme-previews/upstream/aurora-light.webp)、[深色首页](theme-previews/upstream/aurora-dark.webp)（README 外链原图） | [themes/halo-aurora](../themes/halo-aurora) |
| Higan（彼岸） | [guqing/halo-theme-higan](https://github.com/guqing/halo-theme-higan/tree/9798d4111b0f) | MIT / 146 | [作者站点 guqing.io](https://guqing.io/)（仓库主页；README 未单列稳定演示地址） | [首页](theme-previews/upstream/higan-home.webp)、[归档页](theme-previews/upstream/higan-archive.webp)、[关于我](theme-previews/upstream/higan-about.webp)（均来自仓库 `screenshots/`） | [themes/halo-higan](../themes/halo-higan) |

星标为 2026-12-20 通过 GitHub `topic:halo-theme` 调研时的数值，仅作选型背景。演示站可能更新内容或更换主题，长期可核对的原始材料是上表的上游提交与截图存档。

## 2. Sakura：纸感暖色 + 大首屏 + 樱花卡片

### 首页：上游 vs 移植

![Sakura 上游与 Hugo 移植首页对比](theme-previews/compare-sakura-home.webp)

左：[上游首页原图](theme-previews/upstream/sakura-home.webp) · 右：[Hugo 移植首页原图](theme-previews/halo-sakura-home.webp)

- **保留的结构**：几乎满屏的欢迎区、居中的「Hi, 名字」、半透明引语条、社交图标、左下或顶部的圆形头像，以及下方暖色文章卡片。首屏底部保留波浪过渡，承接纸感底色。
- **移植的视觉表达**：[`sakura-hero.svg`](../themes/halo-sakura/assets/images/sakura-hero.svg) 是本次自绘的花枝、月亮与远山，不是上游动漫插画；下方按「首篇横向大卡 + 双列卡片」组织文章。
- **有意不搬的部分**：上游的动漫壁纸、人物头像、Live2D 看板娘、音乐播放器及具体站名文案。上游截图只展示首屏；右图视口更高，同时能看到「最近文章」区域。
- **观感差异**：上游首屏是强角色插画和较大的社交图标排；移植版更轻、更偏纸艺与花枝渐变，文字与引语对比度更适合长时间阅读。二者是同一布局语言下的两种素材方案。

### 文章页：上游 vs 移植

![Sakura 上游与 Hugo 移植文章页对比](theme-previews/compare-sakura-article.webp)

左：[上游文章页原图](theme-previews/upstream/sakura-article.webp) · 右：[Hugo 移植文章页原图](theme-previews/halo-sakura-article.webp)

- **保留的结构**：居中的文章阅读列、右上或文内的目录、带标题栏的终端风代码块、文末与侧边的小装饰，以及留白充足的阅读节奏。
- **移植的视觉表达**：暖米色纸感底、白色圆角文章卡、粉色胶囊标签、圆角目录面板；代码块继续使用圆点标题栏、语言标签、语法高亮与复制按钮。
- **观感差异**：上游更接近传统白底长文，正文列上直接放目录、终端框和悬挂小猫；移植版把目录收进独立浅色卡片，以更少的悬浮装饰换取更稳定的移动端与深浅色阅读表现。

## 3. Aurora：极光渐变 + 叠压大卡 + 深浅双色

### 浅色模式

![Aurora 浅色上游与 Hugo 移植首页对比](theme-previews/compare-aurora-light.webp)

左：[上游浅色首页原图](theme-previews/upstream/aurora-light.webp) · 右：[Hugo 移植首页原图](theme-previews/halo-aurora-home.webp)

### 深色模式

![Aurora 深色上游与 Hugo 移植首页对比](theme-previews/compare-aurora-dark.webp)

左：[上游深色首页原图](theme-previews/upstream/aurora-dark.webp) · 右：[Hugo 移植深色首页原图](theme-previews/halo-aurora-home-dark.webp)

- **保留的结构**：高饱和蓝 → 紫 → 品红渐变顶栏；左上站名与小标语，中部导航，右侧搜索与主题切换；下方是一张向上叠压、横跨渐变区的推荐大卡，左边封面、右边标签 / 标题 / 摘要 / 作者日期；再往下是三列渐变专题卡片。
- **移植的视觉表达**：自绘渐变网格与光斑封面（如右图 `security`），深浅两套背景、卡片与文字颜色；三列卡片各自使用不同渐变编号封面。深色模式只压暗页面与卡片，不把顶部极光压成灰黑色，因此仍保留 Aurora 的辨识度。
- **有意不搬的部分**：上游动漫人物大图、其首页示例中的二次元插画、Aurora 自己的 Live2D 挂件与具体站名文案。移植版使用本站文章和自绘封面。
- **截图范围**：上游 README 只提供浅色、深色两张首页预览，因此这里只做首页对照；移植版另有[文章页截图](theme-previews/halo-aurora-article.webp)可看粘性侧栏与移动端目录实现。
- **观感差异**：这是三套里视觉语言最接近上游的一套——渐变、叠压、卡片节奏和深色策略基本同源；但插画素材不同，且页面中的真实文章标题、摘要长度由本站内容决定。

## 4. Higan：大留白 + 等宽站名 + Writing 日期清单

![Higan 上游与 Hugo 移植首页对比](theme-previews/compare-higan-home.webp)

左：[上游首页原图](theme-previews/upstream/higan-home.webp) · 右：[Hugo 移植首页原图](theme-previews/halo-higan-home.webp)

- **保留的结构**：窄版心、大留白、圆形头像 + 等宽粗体站名、薄荷青绿色导航；头部简介、`Find me on` 社交行、青绿色 `Writing` 标题，以及「日期列 + 下划线标题」的文章清单与底部 `Page 1 of 6` 式分页。
- **移植的视觉表达**：760px 窄栏、约 1rem 的等宽站名、中文月份日期列（如「八月 01 2024」）、衬线正文、青绿链接下划线；并补齐浅 / 深色切换、搜索层、折叠目录、标签与上下篇，深浅截图均来自本地真实构建。
- **有意不搬的部分**：上游截图中的「小记、画簿、友链、关于我」等 Halo 菜单与相应插件页面；移植版导航收敛为「文章、友站、类目、标签」和搜索 / 主题按钮，避免造出没有内容的空页面。上游的 Halo 专属评论、相册与动态能力也没有被伪装成已实现。
- **观感差异**：上游首页简介更长、像个人说明页；移植版简介更短，首屏更快进入 `Writing` 清单。除了首页，上游仓库还提供两幅独立页面截图，见下节。

### Higan 上游另外两幅演示截图

| 归档页（按年分组） | 关于我（插图页） |
| --- | --- |
| [![Higan 上游归档页](theme-previews/upstream/higan-archive.webp)](theme-previews/upstream/higan-archive.webp) | [![Higan 上游关于我](theme-previews/upstream/higan-about.webp)](theme-previews/upstream/higan-about.webp) |

这两幅图用于说明 Higan 上游的完整信息架构：归档是年份分组的日期—标题列表，关于页允许大图与自由排版。本次 Hugo 移植保留了归档式列表的字体、日期列和留白手法，但没有照搬个人插画，也没有把上游演示站的具体页面当成本站内容。

## 5. 一句话结论

| 主题 | 视觉忠实度 | 主要保留 | 主要差异 / 缺口 |
| --- | --- | --- | --- |
| Sakura | 中高：结构与配色接近，素材重画 | 大首屏、透明引语、纸感暖色、文章卡与终端代码块 | 无动漫壁纸 / 角色 / Live2D；用自绘花枝 SVG 建立识别度 |
| Aurora | 高：三套里最接近上游 | 渐变顶栏、叠压推荐大卡、三列渐变卡片、深色模式 | 无动漫插画与挂件；封面改为自绘渐变网格，文章为本站真实内容 |
| Higan | 高：版式与字体气质接近 | 窄栏留白、等宽站名、薄荷绿、日期列 Writing 清单 | 导航与内容收敛到静态博客可用范围；未搬 Halo 专属页面 / 插件，无个人插画 |

三套都是**按上游视觉语言重新实现的 Hugo 原生主题**，不是把 Halo 源码、插画或依赖直接打包。构建、参数与已知边界见 [Halo 热门主题的 Hugo 移植](theme-ports.md)。

## 6. 文件索引

- 上游截图存档：`docs/theme-previews/upstream/`，8 张图均从上方链接的上游仓库或 README 外链取得，仅做尺寸压缩和 WebP 转码。
- 并排对照图：`docs/theme-previews/compare-*.webp`，5 张，左上游、右移植；图中只含英文来源标注，方便直接分享。
- 移植截图：`docs/theme-previews/halo-*.webp`，9 张，来自本地最终静态构建（三套主题各含浅色首页、深色首页、文章页）。
- 上游提交核对日期：2026-12-20；Sakura `e635c232c526`、Aurora `66598cd3bfa6`、Higan `9798d4111b0f`。
