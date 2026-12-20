---
title: "小米路由器 4A 千兆版（r4av2）刷入 OpenWrt 教程（Breed）"
date: 2023-05-19T01:25:04Z
draft: false
description: "面向小米路由器 4A 千兆版 r4av2（2.30.x 固件）的 OpenWrt 刷机记录：解锁 root、上传并写入 Breed、备份分区与 EEPROM，再刷入 OpenWrt，附风险与恢复提醒。"
tags: ["openwrt", "router", "xiaomi"]
---

> **适用型号与风险提示**
>
> - 本文仅适用于**小米路由器 4A 千兆版 r4av2 硬件版本（官方固件 2.30.x）**，与旧版 r4a / r3gv2 不通用，固件不可混刷。
> - 文中涉及第三方解锁脚本、Breed 引导程序与第三方 OpenWrt 固件，均非小米官方提供。刷机可能导致设备变砖、无线校准数据丢失或保修失效，请先完整备份并确认自己能承担风险。
> - 以下为 2023 年的个人操作记录，软件版本与下载链接可能已经变化。

## 前言

我购入了小米路由器 4A 千兆版（r4av2）替换旧路由器，但在使用官方固件时遇到几个问题：

1. 后台会持续请求 `api.miwifi.com`（小米云端服务）。
2. 通过自建 AdGuard Home 的 DNS 日志，还观察到路由器访问 `www.baidu.com` 与 `www.taobao.com`；具体原因我未进一步确认。
3. 2.4 GHz Wi-Fi 频繁断连，当时判断与官方固件 Bug 有关。

进一步核对后发现，这台路由器的硬件版本是 **r4av2**，与旧版 **r4a / r3gv2** 并不相同，固件不能通用。网上资料比较零散，因此我把解锁权限、刷入 Breed 再到安装 OpenWrt 的过程整理成一篇记录，供同型号用户参考。

## 准备工作

### 硬件

- 小米路由器 4A 千兆版（r4av2，2.30.x 固件）。
- 网线一根，用于连接电脑与路由器。
- 一台 Windows 电脑，并按需启用系统 Telnet 功能。若改用其他终端工具执行命令，可不受此限制。

### 软件与文件

1. **解锁脚本（V2 版）**：用于获取路由器 root 权限。运行过程中 Windows 可能报错或失败，可多尝试几次；原作者反馈安卓手机运行脚本基本不会成功，建议使用电脑。
2. **WinSCP**：用于把文件上传到路由器。
3. **Breed 引导程序**：`breed-mt7621-pbr-m1.bin`。
4. **OpenWrt 固件**：原作者使用了 `supes.top` 或恩山论坛的定制版，下载地址见文末参考资源。

所有第三方工具与固件请自行确认来源可信，并核对适用硬件版本。

## 刷机步骤

### 第一步：解锁路由器（获取 root 权限）

1. 用网线连接电脑与路由器，确认电脑可以访问默认后台 `192.168.31.1`。
2. 在电脑上运行解锁脚本 V2 版。
3. 按提示输入路由器 IP（默认 `192.168.31.1`）、本机局域网 IP 和管理密码。
4. 等待脚本尝试获取权限。若 Windows 下失败，可重试几次；原作者提示如遇报错也可检查防火墙或安全软件是否拦截，但请仅在可信的本机环境中临时调整，不要长期关闭防护。

### 第二步：上传 Breed 到路由器

1. 打开 WinSCP，新建站点并选择 **SCP** 协议。
2. 主机名填写 `192.168.31.1`，用户名为 `root`，密码按解锁后的实际情况填写（可能为空或为解锁后的密码）。
3. 登录后进入路由器的 `/tmp/` 目录，上传 `breed-mt7621-pbr-m1.bin`。

> 如果不熟悉 WinSCP，可参考恩山论坛的原帖教程，链接见文末。

### 第三步：备份分区并刷入 Breed

1. 使用 SSH 或 Telnet 连接路由器终端（例如 PuTTY）。
2. 进入 `/tmp` 并备份各分区。以下命令来自网络上的公开教程，**原作者并未实际验证过备份是否完整可用**；执行前请确认分区布局与命令匹配，并检查生成的文件存在且大小合理，再继续操作。

   ```bash
   cd /tmp
   mkdir backupB9AD
   cd backupB9AD
   dd if=/dev/mtd0 of=/tmp/backupB9AD/mtd0-ALL.bin
   dd if=/dev/mtd1 of=/tmp/backupB9AD/mtd1-Bootloader.bin
   dd if=/dev/mtd2 of=/tmp/backupB9AD/mtd2-Config.bin
   dd if=/dev/mtd3 of=/tmp/backupB9AD/mtd3-Bdata.bin
   dd if=/dev/mtd4 of=/tmp/backupB9AD/mtd4-Factory.bin
   dd if=/dev/mtd5 of=/tmp/backupB9AD/mtd5-crash.bin
   dd if=/dev/mtd6 of=/tmp/backupB9AD/mtd6-cfg_bak.bin
   dd if=/dev/mtd7 of=/tmp/backupB9AD/mtd7-overlay.bin
   dd if=/dev/mtd8 of=/tmp/backupB9AD/mtd8-OS1.bin
   dd if=/dev/mtd9 of=/tmp/backupB9AD/mtd9-rootfs.bin
   dd if=/dev/mtd10 of=/tmp/backupB9AD/mtd10-disk.bin
   ```

   备份完成后，用 WinSCP 把 `/tmp/backupB9AD/` 中的文件复制到电脑妥善保存，以后恢复官方固件时会用到。

3. 确认 Breed 文件位于 `/tmp/breed.bin`。如果第二步保留了原文件名 `breed-mt7621-pbr-m1.bin`，请先重命名，或把下面写入命令中的路径改成实际文件名：

   ```bash
   mv /tmp/breed-mt7621-pbr-m1.bin /tmp/breed.bin
   ```

4. 执行写入命令：

   ```bash
   mtd -r write /tmp/breed.bin Bootloader
   ```

5. 等待写入完成。路由器会自动重启，此时可进入下一步。

### 第四步：进入 Breed 控制台并再次备份

1. 拔掉路由器电源。
2. 按住复位键（RESET）不放。
3. 插上电源，约 3 秒后松开复位键。
4. 用电脑访问 `192.168.1.1` 进入 Breed 管理页面。

进入 Breed 后，请**立即备份 `full.bin` 与 `eeprom.bin`**：

- `full.bin`：完整闪存备份，可用于救砖。
- `eeprom.bin`：包含 Wi-Fi 校准数据与 MAC 等信息，非常关键。原作者建议每次刷写时使用从本机备份的 `eeprom.bin`，并且不要使用他人设备的备份；不同固件包对闪存布局的要求可能不同，实际操作前务必阅读所下载固件的说明。

Breed 是一个恢复控制台，可在系统无法启动时用于恢复备份或重新刷写固件。

### 第五步：刷入 OpenWrt

1. 在 Breed 页面选择“固件更新”。
2. 按所下载固件发布页的说明，上传 OpenWrt 固件，并视该固件要求一并选择本机备份的 `eeprom.bin`。如果不确定某选项的含义，先暂停操作并核对教程，不要凭猜测勾选。
3. 等待刷写进度完成，路由器会自动重启。
4. 重启后进入 OpenWrt 管理界面。默认管理地址可能是 `192.168.1.1`，以所刷固件的说明为准。

若遇到登录提示，可先查看固件发布页给出的默认用户名与密码。原文记录的常见组合包括 `root / root`、`root /（空）`、`root / password` 以及 `（默认）/ 88888888`，但不保证适用于你下载的固件。

## 注意事项

1. 刷机前完整备份所有分区与 Breed 下的 `full.bin`、`eeprom.bin`，并把备份复制到电脑等其他介质。
2. 刷写过程中不要断电、不要拔网线；若中途失败，可在 Breed 中尝试恢复备份。
3. 第三方固件的 Wi-Fi 信号、稳定性与功能可能与官方不同，无线校准数据尤其重要。
4. `eeprom.bin` 与具体设备绑定，不要混用其他路由器的备份。
5. 刷机有风险，后果自负。如果不确定命令或选项的含义，请先查证再操作。

## 参考资源

- [supes.top 定制固件（xiaomi_mi-router-4a-gigabit-v2）](https://op.supes.top/firmware/ramips_mt7621/xiaomi_mi-router-4a-gigabit-v2/)
- 恩山论坛相关帖子：
  - [教程 1 / 固件来源](https://www.right.com.cn/forum/thread-8261014-1-1.html)
  - [教程 2](https://www.right.com.cn/forum/thread-8269849-1-1.html)
  - [教程 3](https://www.right.com.cn/forum/thread-8275612-1-1.html)
- 原文附带的天翼云盘资源：<https://cloud.189.cn/t/BzMveiqyMnu2>（访问码：`6xhm`）
- 原始补充说明：<https://share.dahi.icu/r4av2_mi/>

刷机完成后，就可以在 OpenWrt 中按需配置网络、DNS 与其他服务了。如遇到问题，欢迎在评论区交流。
