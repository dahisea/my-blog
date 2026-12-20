---
title: "Tyranor 模拟器（Kirikiri）字号调整：patch.tjs 示例"
date: 2024-04-20T09:25:04Z
draft: false
description: "一段用于 Tyranor 模拟器 Kirikiri 引擎的字号调整脚本：通过 patch.tjs 钩住 Font.height，把字体高度放大为原值的 2.0 倍。"
tags: ["gal", "krkr", "tyranor"]
---

## 调整思路

本文记录一段在 Tyranor 模拟器上调整 Kirikiri 引擎文字字号的 `patch.tjs` 脚本。它通过属性钩子拦截对 `Font.height` 的读写，把字体高度统一乘以缩放系数 `2.0`。将以下内容保存为游戏使用的 `patch.tjs`；如果目录中已经存在同名文件，请先备份并合并，不要直接覆盖。

```text
System.setArgument("-debugwin","no");
Plugins.link("kirikiroid2.dll");
with(Font) {
global._origFontHeightProp = &.height;
property hook_font_height {
setter(v) { global._origFontHeightProp = v * 2.0; }
getter { return global._origFontHeightProp; }
}
&.height = &(hook_font_height incontextof null);
}
```

## 参数说明

- `v * 2.0` 中的 `2.0` 是字号缩放系数：数值越大，文字越大；想恢复原字号可改为 `1.0`，想放大三倍可改为 `3.0`。
- 脚本只钩住 `Font.height`，不会修改字体文件。不同游戏可能自带 `patch.tjs` 或对界面布局有额外处理，覆盖前请备份。
- 如果放大后出现文字超出文本框、行距异常或界面错位，可把倍数逐步调小。
