---
title: "Cloudflare 错误 1034（Edge IP Restricted）：原因与排查"
date: 2021-07-20T03:25:04Z
draft: false
description: "依据 Cloudflare 官方文档整理 Error 1034（Edge IP Restricted）的成因与处理方法，涵盖保留 IP、SaaS 提供商 IP 限制与跨账户 BYOIP 地址映射三类常见情况。"
tags: ["cloud", "cloudflare"]
---

> **修订说明（2026-12）**：本文原稿写于 2021 年，对 1034 原因的描述不够准确。现依据 Cloudflare 官方 Error 1034 文档重写原因与排查部分，并保留原稿末尾的个人备注。

## 1034 是什么

Cloudflare 的 **Error 1034: Edge IP Restricted** 表示：访问该域名时使用的 IP 地址受到了 Cloudflare 边缘校验（Edge IP Validation，EIV）的限制。

EIV 用于保护仅供特定 Cloudflare 帐户使用的受限 IP 空间，例如 BYOIP（Bring Your Own IP）前缀、专用或静态 IP 分配，以及其他与客户关联的地址段。启用 EIV 后，Cloudflare 会检查进入这些 IP 的流量是否属于获得授权的帐户，不匹配时便阻断请求并返回 1034。

换句话说，1034 的核心是**域名、IP 与帐户归属之间的配置不匹配**，而不是普通的源站宕机或浏览器故障。普通访客通常无法靠清理缓存或更换浏览器解决，站长则需要检查 DNS 记录与 IP 分配关系。

## 常见原因与处理方法

### 1. DNS 记录指向了保留 IP

官方文档指出，此前把域名指向 `1.1.1.1` 的用户现在可能遇到 1034，这是边缘校验为防止错误配置与潜在滥用而进行的检查。

**处理方法**：

- 确保 DNS 记录指向你实际控制的 IP 地址。
- 如果“无源站（originless）”架构只是需要一个占位地址，应使用保留地址：IPv6 使用 `100::`，IPv4 使用 `192.0.2.0`。

这里的“无源站”通常指仅使用 Cloudflare 边缘能力、不把流量回源到自有服务器的架构；普通网站仍应填写真实源站或平台分配的地址。

### 2. SaaS 提供商的 IP 限制

如果你使用的 SaaS 平台基于 Cloudflare for SaaS，该平台可能只允许已经通过验证的 IP 访问其基础设施。当你的域名没有在平台侧正确配置时，访问这些 IP 就可能收到 1034。

**处理方法**：

1. 确认 DNS 记录指向 SaaS 提供商给出的正确 IP 或主机名。
2. 登录 SaaS 平台，确认域名已正确注册并通过验证。
3. 如果核对后仍被拦截，联系 SaaS 提供商支持，由平台侧检查域名绑定与 IP 访问策略。

### 3. 跨帐户的 BYOIP Address Map

这是较容易被忽略的一种情况：你的域名（Zone）被加入了某个 Address Map，而该映射包含的 BYOIP 前缀并不属于你当前的 Cloudflare 帐户。此时 EIV 会拦截该域名的全部流量并返回 1034。

常见触发场景包括：

- 域名过去接入过使用 Cloudflare BYOIP 的第三方 CDN 或 SaaS 服务，停用后地址映射中的成员关系没有清理。
- 域名在加入某个 BYOIP Address Map 之后，又从原 Cloudflare 帐户迁移到了另一个帐户。

**处理方法**：

1. 登录 Cloudflare Dashboard，进入 **Account Home → Network → Address Maps**。
2. 查找成员列表中出现受影响域名的 Address Map。如果该 Map 中的 IP 与域名当前解析结果一致，且这些 IP 不在 [Cloudflare 公布的 IP 段](https://www.cloudflare.com/ips/) 内，通常就属于这种情况。
3. 选中包含该域名的 Address Map，在 **Memberships** 标签页找到对应域名并选择 **Remove**。
4. 等待 1～2 分钟让变更生效，再重新访问测试。

如果无法自行移除（例如 Address Map 属于此前使用过该域名的第三方服务），请携带 Address Map ID 联系 Cloudflare 支持处理。

## 站长排查清单

1. **检查 DNS**：查看 A、AAAA、CNAME 记录是否指向了保留 IP、其他帐户的地址或未经平台确认的主机名，改为官方分配或 SaaS 平台提供的地址。
2. **检查平台侧配置**：若使用 SaaS 或第三方 CDN，确认域名已完成验证并绑定到正确的 IP。
3. **检查 Address Maps**：核对帐户下是否存在包含该域名的 BYOIP 地址映射，必要时移除成员关系。
4. **等待并复测**：修改 DNS 后等待解析生效，修改 Address Map 后等待 1～2 分钟再测。
5. **联系支持**：若以上均确认无误仍返回 1034，向 Cloudflare Support 提供域名、报错截图、复现步骤以及相关 Address Map ID。

## 个人备注（原稿保留）

原稿末尾记录过两条个人尝试方向：改用类似 `dahi.icu.cdn.cloudflare.net` 的 CNAME 目标，或参考 [ip-scanner/cloudflare](https://github.com/ip-scanner/cloudflare) 使用第三方扫描得到的 IP 做反代。

需要强调的是，这两条都不是 Cloudflare 官方给出的修复步骤。第三方扫描 IP 或非官方分配的地址可能随时失效，也可能带来可用性、隐私或合规风险，请自行评估并优先按上文的官方方法排查。

## 参考资料

- [Error 1034 · Cloudflare Support docs](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1034/)
- [Cloudflare IP Ranges](https://www.cloudflare.com/ips/)
