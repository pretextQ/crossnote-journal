// 汇总自 olist-fulfillment-analytics 的 SQL 结果表。更新口径后同时刷新图和表。
window.__OLIST_CASE = {
  "period": "2017 年 1 月至 2018 年 8 月",
  "baseline": {
    "orders": 95560,
    "badOrders": 12266
  },
  "groups": [
    {
      "code": "L0",
      "label": "准时送达",
      "orders": 88955,
      "badOrders": 8239,
      "badRate": 9.26,
      "orderShare": 93.09,
      "badShare": 67.17
    },
    {
      "code": "L0b",
      "label": "在途未超期",
      "orders": 273,
      "badOrders": 57,
      "badRate": 20.88,
      "orderShare": 0.29,
      "badShare": 0.46
    },
    {
      "code": "L1",
      "label": "逾期已达",
      "orders": 2293,
      "badOrders": 650,
      "badRate": 28.35,
      "orderShare": 2.4,
      "badShare": 5.3
    },
    {
      "code": "L2",
      "label": "逾期未达",
      "orders": 4039,
      "badOrders": 3320,
      "badRate": 82.2,
      "orderShare": 4.23,
      "badShare": 27.07
    }
  ],
  "transport": [
    {
      "label": "最终准时签收",
      "orders": 89182,
      "before": 2.98,
      "after": 7.93
    },
    {
      "label": "最终逾期签收",
      "orders": 6377,
      "before": 5.99,
      "after": 27.78
    }
  ],
  "transportShare": 87,
  "transportScope": {
    "inTransitEventuallyOnTime": 227,
    "lateWithoutHandoff": 1
  },
  "regions": [
    {
      "code": "RJ",
      "name": "里约热内卢州",
      "orders": 12172,
      "estimated": 822.2,
      "per100": 6.75
    },
    {
      "code": "SP",
      "name": "圣保罗州",
      "orders": 40171,
      "estimated": 657.8,
      "per100": 1.64
    }
  ],
  // 品类估算差额由 SQL 未取整的差额四舍五入到两位小数。
  "cells": [
    {
      "category": "床品、卫浴与桌布",
      "orders": 1322,
      "estimated": 105.37,
      "per100": 7.97
    },
    {
      "category": "运动休闲",
      "orders": 878,
      "estimated": 68.60,
      "per100": 7.81
    },
    {
      "category": "电脑配件",
      "orders": 821,
      "estimated": 59.87,
      "per100": 7.29
    }
  ],
  "funnel": [
    {
      "label": "全表订单",
      "orders": 99441
    },
    {
      "label": "下单日在分析窗口内",
      "orders": 99092
    },
    {
      "label": "状态为已签收",
      "orders": 96211
    },
    {
      "label": "有签收时间",
      "orders": 96203
    },
    {
      "label": "有评价",
      "orders": 95560
    }
  ],
  "charts": {
    "groups": {
      "file": "review-groups.png",
      "width": 1629,
      "height": 654
    },
    "transport": {
      "file": "fulfillment-stages.png",
      "width": 1005,
      "height": 585
    },
    "regions": {
      "file": "regional-priority.png",
      "width": 1275,
      "height": 735
    }
  },
  "reviewSql": "CREATE OR REPLACE VIEW v_order_review AS\nSELECT\n    r.order_id,\n    r.review_score AS score_min,\n    r.review_answer_timestamp AS review_answer_timestamp,\n    CAST(r.review_answer_timestamp AS DATE) AS review_answer_date,\n    count(*) OVER (PARTITION BY r.order_id) AS n_reviews\nFROM order_reviews r\nQUALIFY row_number() OVER (\n    PARTITION BY r.order_id\n    ORDER BY r.review_score ASC NULLS LAST, r.review_answer_timestamp ASC NULLS LAST,\n             r.review_id, r.review_creation_date\n) = 1;"
};
