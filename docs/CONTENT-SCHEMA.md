# 内容数据规范（CONTENT-SCHEMA）

本站是**纯静态**学习站：无构建、无后端、无外部 CDN、无 npm 依赖。所有内容都是 `assets/js/data/` 下的普通 JS 文件，
通过挂到 window 全局变量生效，`index.html` 用 `<script defer>` 按顺序加载。双击 index.html 也能直接打开。

## 1. 模块文件（assets/js/data/modules/mNN.js）

每个模块一个文件，文件名 `m01.js` … `m09.js`，文件内只做一件事：向 `window.__MODULES` 追加一个对象。

```js
(window.__MODULES = window.__MODULES || []).push({
  id: 'm01',              // 必填，与文件名一致
  no: '01',               // 必填，两位字符串，卡片大号编号
  title: '跨境电商全景',   // 必填，4-10 个汉字
  en: 'LANDSCAPE',        // 选填，全大写英文眉题
  level: '入门',           // 必填：入门 / 进阶 / 实战
  minutes: 45,            // 必填，模块预计分钟数
  subtitle: '一句话说清这个模块解决什么问题',
  intro: '2-3 句导语：为什么重要、学完能做什么。',
  outcomes: ['能…', '能…', '能…'],   // 3 条，动词开头
  lessons: [ /* 3 个课时，见下 */ ]
})
```

## 2. 课时结构

```js
{
  id: 'm01l1',        // 必填：<模块id>l<序号>
  title: '认识跨境电商：三种主流模式',
  minutes: 15,
  summary: '一句话概括本课时。',
  sections: [ ... ],  // 见第 3 节，4-6 个区块
  keyPoints: ['…', '…', '…']   // 3-5 条，必须能独立成句
}
```

## 3. 允许的区块类型（只能用这 6 种）

| type | 字段 | 说明 |
|---|---|---|
| `p` | `text` | 普通段落，1-3 句，纯文本，不要 Markdown |
| `h` | `text` | 课时内小标题，2-8 字 |
| `list` | `items: string[]`, `ordered?: boolean` | 3-6 条，每条一句 |
| `table` | `head: string[]`, `rows: string[][]`, `caption?: string` | 3-6 列，行列必须对齐 |
| `callout` | `tone: 'tip'|'warn'|'note'|'quote'`, `title`, `text` | 提示/警告/备注/金句 |
| `steps` | `items: [{title, text}]` | 3-5 步操作流程 |

禁止：Markdown 语法（**、#、-）、HTML 标签、图片链接、可点击外链。

## 4. 写作要求

1. 面向中国大陆做跨境出口的初学者，场景覆盖亚马逊、独立站、TikTok Shop。
2. 术语第一次出现给中文解释 + 英文原词，例如「ACOS（广告花费占销售额比）」。
3. 数字必须谨慎：费率、佣金、时效会变化，一律写区间并注明「以官方最新费率为准」，不要编造精确到小数点的官方数字。
4. 每个课时要有可执行的动作，至少一个 `table` 或 `steps`。
5. 不使用夸张营销话术，不承诺收益。
6. 中文用全角标点，中英文之间不加空格。

## 5. 校验

```bash
node tools/validate-content.mjs
```

会检查：id 唯一、字段齐全、区块类型合法、表格行列对齐、每模块 3 课时、共 9 模块。

## 6. AI 实操分享（assets/js/data/ai-workflows.js）

给 `window.__AI_WORKFLOWS` 添加一项即可更新分享列表、正文和站内搜索。列表第一篇也会出现在首页推荐区。

- `id` 使用唯一的小写英文、数字和连字符，正文地址为 `#/ai/<id>`。发出链接后保留原 ID。
- `title`、`category`、`summary` 用于分享卡片。`icon` 使用 `assets/js/ui.js` 中已有的图标名，`tone` 可填 `sage`、`blue` 或 `clay`。
- `scenario`、`input` 说明任务和已知材料。`steps`、`checks` 分别列出操作步骤和人工复核项。
- `prompt` 和 `example` 可使用多行纯文本，分别存放可复制的提示词和示例输出。
- `lesson` 填写相关课时的 `id` 与 `title`。练习素材应使用虚构或已脱敏的数据，注明样例性质。
