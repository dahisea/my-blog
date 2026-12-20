---
title: "博喻云管控 MITM 代理 PoC 记录"
date: 2026-08-27T09:25:04Z
draft: false
description: "记录博喻云管控场景下基于中间人（MITM）思路的代理 PoC 仓库与后续说明。"
tags: ["security", "mitm", "poc"]
---

本文只做简要记录，不展开完整实现细节。核心思路是**中间人（MITM）代理**：在客户端与目标服务之间转发流量，具体实现与适用边界以仓库中的代码和说明为准。

## PoC 仓库

- [boeyu-c-u-proxy](https://github.com/imdahi/boeyu-c-u-proxy)

仓库中包含 PoC 代码及后续更新。更多细节请直接查阅仓库；如后续有补充说明，将视情况通过公开技术社区或官方渠道发布。
