---
title: "云·原神国际版节点调度接口抓包记录"
date: 2024-08-10T01:25:04Z
draft: false
description: "记录云·原神国际版延迟高、无法进入时的一次抓包排查：定位节点调度接口 getNodesInfo，并保留一份包含 A1、A2、S1 节点的响应示例。"
tags: ["game", "genshin"]
---

## 背景

使用云·原神国际版时遇到延迟很高、无法正常进入的情况。当时尝试用抓包工具排查，定位到节点调度接口，并记录了对该接口返回内容进行重写的一次示例。

接口地址：

```text
https://sg-cg-api.hoyoverse.com/hk4e_global/cg/dispatcher/api/getNodesInfo
```

## 响应示例

以下为当时改写或观察到的调度响应，保留原始字段与数值：

```json
{
  "retcode": 0,
  "message": "OK",
  "data": {
    "wait_seconds": 0,
    "nodes": [
      {
        "node_name": "A1",
        "net_state": "NetStateGood",
        "net_value": 22,
        "queue_state": "QueueStateLong",
        "queue_value": 2280,
        "recommend": true,
        "isp_type": 4,
        "region_ids": [
          "20107000055"
        ],
        "node_id": "2010",
        "node_alias": "A1",
        "vendor_id": 2,
        "node_alias_i18n": "dispatch_nodeName_1"
      },
      {
        "node_name": "A2",
        "net_state": "NetStateGood",
        "net_value": 33,
        "queue_state": "QueueStateLong",
        "queue_value": 1110,
        "recommend": false,
        "isp_type": 4,
        "region_ids": [
          "20207000065"
        ],
        "node_id": "2020",
        "node_alias": "A2",
        "vendor_id": 2,
        "node_alias_i18n": "dispatch_nodeName_2"
      },
      {
        "node_name": "S1",
        "net_state": "NetStateGood",
        "net_value": 400,
        "queue_state": "QueueStateLong",
        "queue_value": 1110,
        "recommend": true,
        "isp_type": 4,
        "region_ids": [
          "10907000036"
        ],
        "node_id": "1090",
        "node_alias": "S1",
        "vendor_id": 2,
        "node_alias_i18n": "dispatch_nodeName_0"
      }
    ],
    "network_info": null,
    "result_code": "NONE",
    "maintenance_info": null
  }
}
```

## 节点备注

示例中共有三个候选节点：`A1`、`A2` 与 `S1`。按当时的记录，节点别名中的 **A 代表美国**，**S 代表新加坡**。其中 `net_value`、`queue_value` 等字段记录了网络质量与排队情况，可作为阅读响应时的参考。

以上仅为一次抓包与改写过程的留档，接口字段、节点列表与服务策略都可能已经变化。
