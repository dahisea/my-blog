---
title: "OpenWrt 配置 Cloudflare DDNS：ddns-scripts 与 API 令牌"
date: 2024-08-01T10:25:04Z
draft: false
description: "在 OpenWrt 上使用 ddns-scripts 的 cloudflare.com-v4 服务配置 Cloudflare DDNS：创建 A/AAAA 记录与最小权限 API Token，填写用户名 Bearer 与令牌，并验证解析自动更新。"
tags: ["openwrt", "ddns", "cloudflare"]
---

本文记录在 OpenWrt 上为 Cloudflare 托管的域名配置 DDNS 的过程。不同固件打包的 LuCI 与 `ddns-scripts` 版本界面略有差异，请以实际环境为准。

## 1. 确认 DDNS 服务支持 Cloudflare

在 OpenWrt 的 DDNS 设置中新增配置，先查看“DDNS 服务”下拉列表，确认其中包含 **`cloudflare.com-v4`**。如果没有该选项，说明固件中的 `ddns-scripts` 过旧或未打包对应服务脚本，需要先升级或更换固件。

![DDNS 服务列表](https://p.yu.ac.cn/pic/Screenshot_20240802-183356.png)

![DDNS 服务选项](https://p.yu.ac.cn/pic/Screenshot_20240802-183347.png)

## 2. 在 Cloudflare 建立 DNS 记录

1. 登录 Cloudflare 控制台，选择要更新的域名。
2. 进入 **DNS → Records**，新增一条记录：
   - IPv4 选择 **A** 记录。
   - IPv6 选择 **AAAA** 记录。
3. 填写要使用的主机记录名（例如 `home` 或 `@`）。记录值可先填一个临时地址，稍后会被 DDNS 自动更新。
4. 如需让脚本同时管理 IPv4 与 IPv6，请分别为两种类型建立记录并配置两条 DDNS 任务。

## 3. 创建 Cloudflare API Token

1. 前往 [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) 页面。
2. 选择 **Create Token → Create Custom Token**。
3. 按下表配置最小权限：

   | 权限类别 | 权限 | 作用 |
   | --- | --- | --- |
   | Zone | Zone → Read | 查询域名对应的 Zone ID |
   | Zone | DNS → Edit | 查询并更新 A/AAAA 记录 |

4. **Zone Resources** 建议仅包含需要 DDNS 的目标域名，不要授权整个帐户下的所有域名。
5. 创建后立即复制并妥善保存 Token。页面只完整显示一次，不要写入公开仓库或截图。

`cloudflare.com-v4` 脚本会先查询 Zone，再按域名与记录类型查询并更新记录，因此需要读取 Zone 与编辑 DNS 记录的权限。

## 4. OpenWrt DDNS 模块设置

![OpenWrt DDNS 设置画面](https://p.yu.ac.cn/pic/Screenshot_20240802-194810~2.png)

在 DDNS 配置页中，按实际网络情况填写主机名、IP 版本、检查间隔等选项，并重点确认以下字段：

- **DDNS 服务**：选择 `cloudflare.com-v4`。
- **域名（Domain）**：按界面要求填写主机记录与根域名，例如 `home@example.com`；以所用 LuCI 版本的提示为准。
- **用户名（Username）**：填写 `Bearer`。
- **密码（Password）**：填写上一步生成的 Cloudflare API Token。

> **版本提示**：旧版脚本通常把 Username 当作 Cloudflare 账号邮箱、Password 当作 Global API Key。较新的 `ddns-scripts` 已支持 API Token：Username 必须为 `Bearer`，Password 填 Token。文中记录在 2026 年再次核对时，用户名需要设置为 `Bearer`。如果填写后仍提示认证失败，请先确认固件内脚本版本是否支持该方式，以及 Token 权限是否完整。

其余选项按页面提示和实际网络环境填写，不要照搬截图中的数值。

![设置成功画面](https://p.yu.ac.cn/pic/Screenshot_20240802-195526.png)

## 5. 保存并验证

1. 点击“保存并应用”。
2. 如页面提示需要重启服务或路由器，按提示操作；也可以通过 DDNS 页面手动触发一次更新。
3. 等待几分钟，在 Cloudflare 控制台查看对应的 A/AAAA 记录是否已经变为当前公网 IP，或在 OpenWrt 的系统日志中检索 `ddns` 相关输出。
4. 如果记录没有变化，依次检查：Token 权限与资源范围、Username 是否为 `Bearer`、记录名称与类型是否匹配、OpenWrt 能否正常访问 `api.cloudflare.com`。

## 注意事项

- API Token 等同于更新 DNS 的凭据，请妥善保管，不要外泄；一旦怀疑泄露应立即在 Cloudflare 后台撤销并重新生成。
- 使用 API Token 时，用户名是字面量 `Bearer`，密码才是 Token；不要把 Token 同时填进用户名和密码字段。
- `cloudflare.com-v4` 只更新源站记录内容，不会修改云朵代理状态（Proxied / DNS only），如有需要请在控制台手动调整。
- 如果记录开启了 Cloudflare 代理，本地查询域名看到的是 Cloudflare 边缘 IP，并不代表 DDNS 没有更新成功；应以控制台记录值或 API 返回为准。
- IP 变更不频繁时不必把检查间隔设得过短，以免触发 Cloudflare API 速率限制。仅需一个协议时，不必同时配置 IPv4 与 IPv6。

## 参考资源

- [OpenWrt DDNS client 官方文档](https://openwrt.org/docs/guide-user/services/ddns/client)
- [Cloudflare API 文档](https://developers.cloudflare.com/api/)
- [DYNAMIC DNS (DDNS) WITH OPENWRT AND CLOUDFLARE](https://alexskra.com/blog/dynamc-dnsddns-with-openwrt-and-cloudflare/)
