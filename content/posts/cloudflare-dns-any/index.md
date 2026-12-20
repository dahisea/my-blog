---
title: "Cloudflare DoH 在中国内地：可用端点与配置方法（2025）"
date: 2025-06-01T03:25:04Z
draft: false
description: "记录 Cloudflare DoH 的标准、家庭保护与安全端点，以及浏览器、路由器、Android 与 iOS 的配置方式，并说明 2025 年中国内地的可用性观察。"
tags: ["dns", "cloudflare"]
---

DNS over HTTPS（DoH）把 DNS 查询封装在 HTTPS 中传输，默认使用 443 端口，可减少查询内容在传输途中被篡改或监听的风险。Cloudflare 提供标准 DNS、家庭保护 DNS 与安全 DNS 三类服务，分别对应不同的拦截策略。

2025 年在中国内地测试时，我观察到 Cloudflare 的部分 DNS 域名无法正常使用，但同一服务下的其他子域仍可解析。因此本文一并记录主域名与当时可用的子域写法。**可用性会随地区、运营商与时间变化，以下仅为当时观察，不保证长期有效。**

## Cloudflare DoH 端点

| 模式 | 用途 | DoH 端点 |
| --- | --- | --- |
| 标准 DNS | 不附加内容过滤 | `https://cloudflare-dns.com/dns-query` |
| 标准 DNS（子域写法） | 当时的可用替代 | `https://[任意子域].cloudflare-gateway.com/dns-query` |
| 家庭保护 DNS | 拦截恶意内容与成人内容 | `https://family.cloudflare-dns.com/dns-query` |
| 家庭保护 DNS（子域写法） | 当时的可用替代 | `https://[任意子域].family.cloudflare-dns.com/dns-query` |
| 安全 DNS | 仅拦截恶意内容 | `https://security.cloudflare-dns.com/dns-query` |
| 安全 DNS（子域写法） | 当时的可用替代 | `https://[任意子域].security.cloudflare-dns.com/dns-query` |

表中的 `[任意子域]` 是占位符，实际使用时需要替换为一个具体前缀。启用 ECH 等附加功能的行为取决于浏览器与网络环境，本文不展开。

## 浏览器配置

在支持自定义安全 DNS 的浏览器中，进入“设置 → 隐私与安全（或安全）→ 使用安全 DNS / DNS over HTTPS”，选择自定义提供商，然后填入上表中的 DoH URL。不同浏览器的菜单名称与入口位置不同；若浏览器只提供固定服务商列表，需要先确认其是否允许手动填写 URL。

## 路由器配置

部分现代路由器支持自定义上游 DNS，但要注意区分两种能力：

- 如果路由器只支持填写普通 DNS 服务器 IP，它无法直接使用本文的 DoH URL。
- 若要在家用路由器上统一使用 DoH，需要固件本身支持 DoH，或安装相应客户端、插件后再配置上游地址。

在 OpenWrt 等可扩展固件上，可由固件包或第三方组件提供 DoH 支持；具体配置以所用固件版本为准。

## 移动设备配置

### Android 9 及以上

Android 的“私人 DNS（Private DNS）”使用的是 **DNS over TLS（DoT）**，要求填写主机名而不是 DoH URL：

1. 打开“设置 → 网络和互联网 → 私人 DNS”。
2. 选择“私人 DNS 提供商主机名”。
3. 填入 `security.cloudflare-dns.com`；也可以使用当时记录的任意子域形式 `[任意子域].security.cloudflare-dns.com`（需替换前缀）。

### iOS / iPadOS

系统设置不提供直接输入 DoH URL 的入口。可使用支持加密 DNS 的配置描述文件或第三方客户端，安装并按提示启用后再验证解析是否生效。仅把普通 DNS 改为 `1.1.1.1` 属于明文 DNS，不等同于 DoH。

## 注意事项

- 本文记录于 2025 年，任何端点都可能因网络环境变化而失效；使用前请先确认当前网络是否允许对应的 HTTPS 连接。
- 家庭保护与安全模式会按 Cloudflare 的分类策略拦截内容，是否启用取决于你的实际需求。
- 请遵守所在地相关法律法规。本站不维护、不担保 Cloudflare DNS 服务，也不对使用后果负责。
