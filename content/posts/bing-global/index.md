---
title: "Bing 地区搜索 URL 模板：日本、台湾与香港"
date: 2023-03-20T03:25:04Z
draft: false
description: "Bing 日本、台湾与香港三个地区的搜索 URL 模板，记录 cc、setlang、mkt 等地区与语言参数，便于按地区测试搜索结果。"
tags: ["bing", "search"]
---

以下为 Bing 日本、台湾与香港三个地区的搜索地址模板，可用于对比不同地区与市场参数下的结果。`q` 为搜索词，模板中的 `%@` 是占位符，使用时替换为实际查询内容；`cc`、`setmkt`、`mkt` 与 `setlang` 等参数分别影响地区、市场与界面语言偏好。

URL 参数的行为可能随 Bing 调整，以下内容仅记录当时的可用写法，不保证长期有效。

## 日本

```
https://global.bing.com/search?q=%@&cc=jp&setlang=zh&setmkt=ja-jp&mkt=ja-jp&adlt=off&setadlt=off&qs=n&FORM=HDRSC1&sp=2&pq=123&sk=HS2&sc=10-2&cvid=0000&lq=1&ghc=1&ghsh=0&ghacc=0&ghpl=&ubiroff=1&toWww=1
```


## 台湾

```
https://global.bing.com/search?q=%@&cc=tw&setlang=zh&setmkt=zh-tw&mkt=zh-tw&adlt=off&setadlt=off&qs=n&FORM=HDRSC1&sp=2&pq=123&sk=HS2&sc=10-2&cvid=0000&lq=1&ghc=1&ghsh=0&ghacc=0&ghpl=&ubiroff=1&toWww=1
```

## 香港

```
https://global.bing.com/search?q=%@&cc=hk&setlang=zh&setmkt=zh-hk&mkt=zh-hk&adlt=off&setadlt=off&qs=n&FORM=HDRSC1&sp=2&pq=123&sk=HS2&sc=10-2&cvid=0000&lq=1&ghc=1&ghsh=0&ghacc=0&ghpl=&ubiroff=1&toWww=1
```
