---
title: "GitHub 与 Git 提交邮箱设置：隐私保护与查看方法"
date: 2024-04-10T01:25:04Z
draft: false
description: "Git 提交会记录作者与提交者邮箱。本文整理如何查看 GitHub 提交中的邮箱、GitHub noreply 地址的两种格式，以及用 git config 与隐私设置避免真实邮箱进入公开提交的方法。"
tags: ["github", "git", "mail", "privacy"]
---

## 为什么提交邮箱值得注意

Git 在每次提交时都会把作者（author）与提交者（committer）的姓名、邮箱写入提交对象。只要把这些提交推送到公开仓库，这些元数据就会随提交一起公开。很多人以为 GitHub 的隐私设置会自动隐藏一切，实际上它并不会替你改写本地已经用真实邮箱生成的旧提交。

## 如何查看提交里的邮箱

在 GitHub 上查看公开仓库的提交记录时，可以按以下方式找到邮箱：

1. 打开目标仓库，进入 **Commits** 提交历史。
2. 点击某个提交的哈希值进入详情页。如果提交者邮箱是公开的，页面上的作者信息会直接显示。
3. 若页面没有直接展示邮箱，可在该提交详情页的 URL 末尾加上 `.patch`，例如：

   ```text
   https://github.com/OWNER/REPO/commit/COMMIT_SHA.patch
   ```

   补丁文件的 `From:` 头通常会包含作者邮箱。

需要注意：如果对方已经启用邮箱隐私保护，或提交本身使用的是 GitHub 提供的 `noreply` 地址，那么通过上述方法看到的也只会是 `noreply` 地址，无法借此取得其真实邮箱。

## GitHub 的 noreply 地址格式

GitHub 提供专用的 `noreply` 地址，格式与账号创建时间及隐私设置有关：

- **2017 年 7 月 18 日之后创建的账号**：`ID+USERNAME@users.noreply.github.com`。其中 `ID` 是数字账号标识，`USERNAME` 是用户名。
- **2017 年 7 月 18 日之前创建，且在该日期前已开启邮箱隐私的账号**：`USERNAME@users.noreply.github.com`。

较新的 ID 型地址在修改用户名后仍能关联到账号，而旧式纯用户名地址可能随改名失去关联。获取地址最稳妥的方式是登录 GitHub，在 **Settings → Emails** 中开启 **Keep my email addresses private**，页面会显示分配给你的 `noreply` 地址，不要凭猜测拼凑。

## 设置 Git 提交邮箱

### 全局设置（对当前电脑上的所有仓库生效）

```shell
git config --global user.name "Your Name"
git config --global user.email "ID+USERNAME@users.noreply.github.com"
git config --global user.email
```

最后一条命令用于确认写入结果。把示例中的地址换成 GitHub 邮箱设置页给出的 `noreply` 地址即可。

### 仅对单个仓库设置

进入仓库目录后，去掉 `--global`：

```shell
git config user.name "Your Name"
git config user.email "ID+USERNAME@users.noreply.github.com"
git config user.email
```

仓库级配置会覆盖全局配置，只影响当前仓库之后产生的提交。

## GitHub 网页端设置

进入 **Settings → Emails**：

1. 勾选 **Keep my email addresses private**，网页端提交将使用 `noreply` 地址。
2. 可同时开启 **Block command line pushes that expose my email**，当命令行推送包含真实邮箱的提交时阻止推送，避免误把私人邮箱推上公开仓库。
3. 如希望使用真实邮箱展示提交，需要先把邮箱添加到账号并完成验证，GitHub 才会将其关联到你的贡献记录。

## 注意事项

- **`user.email` 只是提交元数据，不是登录凭证。** Git 不会验证邮箱是否属于你，不要填写他人的邮箱，否则会造成错误的提交归属，也可能泄露他人信息。
- **修改配置只影响未来的提交。** 之前已经产生的提交仍保留旧邮箱。若旧提交已经公开，需要重写历史并强制推送才能替换；对协作仓库这样做会影响其他成员，且 GitHub 可能仍保留旧提交缓存，应谨慎评估。
- GitHub 官方文档： [Setting your commit email address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)、[Email addresses reference](https://docs.github.com/en/account-and-profile/reference/email-addresses-reference)。
