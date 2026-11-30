# PretextQ · 跨境电商实务手册

从一笔出口订单学起，了解选品、上架、广告、定价、物流与售后。配套练习、利润计算器和模拟订单可用来检验学习成果。

[查看网站](https://pretextq.github.io/crossnote-journal/) · [课程目录](https://pretextq.github.io/crossnote-journal/#/courses)

本地可直接双击 `index.html`，无需构建或安装依赖。GitHub Actions 部署时会合并应用脚本和内容，并为脚本、样式及其共享主题生成基于内容的版本号，避免页面更新后浏览器仍加载旧样式。

![网站首页](docs/images/home.jpg)

## 它包含什么

跨境电商课程分为九个模块，包含五十四节课和八十九道练习题，正文约七万字。

| 模块 | 内容 | 难度 |
|---|---|---|
| 01 跨境电商全景 | 三种载体、订单链路、名词地图、利润结构、五个认知误区、90天起步路线 | 入门 |
| 02 平台与店铺基础 | 平台选择、站点与主体、后台五大板块、类目审核、首页转化、首月节奏 | 入门 |
| 03 选品与市场调研 | 需求验证、竞品六维、关键词与搜索量、利润倒推、供应链验证、选品决策表 | 进阶 |
| 04 商品与 Listing | 关键词调研、标题规则、五点与 A+、主图视频、变体管理、迭代节奏 | 进阶 |
| 05 流量与广告 | 三种广告结构、ACOS/ROAS/TACOS、匹配与竞价、冷启动、否定与预算、站外引流 | 进阶 |
| 06 定价与成本核算 | 落地成本八项、盈亏平衡、平台费率、定价策略、调价时机、三个核算案例 | 实战 |
| 07 国际物流与仓储 | 头程四种方式、入仓拒收、仓储费与 IPI、补货与安全库存、海外仓、异常索赔 | 进阶 |
| 08 国际结算与合规 | 收款结汇、回款与现金流、VAT 与 IOSS、产品认证、关税申报、汇率风险 | 实战 |
| 09 客服、售后与风险 | 退货差评框架、客服话术、账号绩效、关联与申诉、知产投诉、旺季备战 | 实战 |

除课程外还有：

- **术语词典**：119 个词条，第一层是面试必备的 43 个核心词（ACOS、TACoS、CTR、CVR、SP/SB/SD、FBA、保本 ACOS 等），后三层按「基础 → 进阶 → 实战」递进；层内再按商品 / 平台 / 选品 / 广告 / 物流 / 结算 / 合规 / 客服分组，支持跨层搜索。
- **对比速查**：11 组对比表（平台与载体、物流方式、广告类型、定价策略、收款方式、入驻主体、货源渠道、履约模式、目标市场合规、售后处理、广告预算分配）。
- **练习与复习**：89 道单题带解析，答错自动进错题本，答对一次才消掉。
- **面试实练**：一道带成本和广告搜索词样表的综合题，以及五道运营情境追问，附口述示范、参考答法和自查要点。
- **三天岗位实训**：以一款车充为背景，在模拟商品页与广告后台中练巡检、广告、选品定价、Listing 和面试复盘。提供教学、独立和自由复习模式，包含 21 个环节、两道书面复盘及可打印报告。入口为 `#/training`，每关可跳转对应课程。
- **利润与定价计算**：输入售价、采购、头程、佣金、配送费、广告占比，实时算出净利、净利率、盈亏平衡价与目标定价。
- **模拟订单**：一笔十件订单的六个决策节点，评分叠加现金与客户信任。
- **笔记与回顾**：在课时页随手记，汇总在一处。
- **数据与备份**：导出 / 导入 JSON，可跨设备迁移。

## 页面预览

| 学习中心 | 课时阅读 |
|---|---|
| ![学习中心](docs/images/courses.jpg) | ![课时阅读](docs/images/lesson.jpg) |

| 术语词典 | 基础计算 |
|---|---|
| ![术语词典](docs/images/glossary.jpg) | ![利润与定价计算](docs/images/calc.jpg) |

![移动端](docs/images/mobile.jpg)

## 本地打开

方式一，直接双击：

```bash
# Windows
start index.html
# macOS
open index.html
```

方式二，起一个本地服务器（推荐，避免个别浏览器对 file:// 的限制）：

岗位实训与主站共用学习备份时，请使用此方式或线上站点。直接双击 HTML 时，部分浏览器会按文件隔离存储，无法保证跨页面共享记录。

```bash
python -m http.server 8080
# 然后打开 http://localhost:8080
```

> 本项目用 hash 路由（地址形如 `#/lesson/m01l1`），所以放在任意子目录（例如 `https://name.github.io/crossnote-journal/`）都能正常工作，不需要 404 重写规则。

## 部署到 GitHub Pages

仓库里已经带好工作流 `.github/workflows/pages.yml`，推送到 `main` 后：

1. 打开仓库 **Settings → Pages**；
2. 在 **Build and deployment** 的 Source 里选择 **GitHub Actions**；
3. 推一次代码，等待 Actions 跑完，站点地址是 `https://<用户名>.github.io/crossnote-journal/`。

本地可运行 `node tools/build-pages.mjs <输出目录>` 生成与 Actions 相同的静态部署文件。

## 目录结构

```text
.
├── index.html                  # 唯一入口
├── assets/
│   ├── css/
│   │   ├── base.css            # 设计变量与骨架
│   │   ├── components.css      # 各页面组件
│   │   └── public.css          # 首页
│   ├── js/
│   │   ├── ui.js               # DOM 助手、图标、toast、modal
│   │   ├── store.js            # localStorage 数据层（进度/笔记/答题/模拟）
│   │   ├── router.js           # hash 路由
│   │   ├── pages-*.js          # 各页面渲染与事件绑定（含 pages-public.js）
│   │   ├── routes.js           # 路由注册表
│   │   ├── app.js              # 外壳、侧边栏、搜索
│   │   └── data/               # 全部内容数据
│   │       ├── modules/m01..m09.js
│   │       ├── quiz/q01..q09.js
│   │       ├── glossary.js
│   │       └── compare.js
│   └── favicon.svg
├── docs/
│   ├── CONTENT-SCHEMA.md       # 内容数据结构说明（二次编辑必读）
│   └── images/                 # README 截图
└── tools/
    ├── validate-content.mjs    # 内容校验脚本
    └── build-pages.mjs         # Pages 部署打包脚本
```

## 改内容

所有课程内容都在 `assets/js/data/` 里，是普通 JS 对象，不需要构建。改完跑一次校验：

```bash
node tools/validate-content.mjs
```

岗位实训的公式、进度恢复、报告与备份回归检查：

```bash
node --test tools/training.test.mjs
```

实训使用 `assets/training/index.html` 作为独立入口，样式与场景脚本分别位于同目录的 `training.css`、`training.js`；目录和课程映射在 `assets/js/data/training.js`。场景中的费用、活动门槛与需求曲线均为教学假设。定价成本由 `D2_COSTS` 统一定义，推荐价从同一模型计算。部署脚本会同时打包实训入口并给脚本、样式添加版本标识。

实训记录存入共用数据层的 `training` 字段，站点 JSON 导出、导入和清空操作包含这部分数据；实训内的“重新开始”只重置实训。术语阅读、当前答案得分和书面复盘分别记录，不将跳关或阅读直接计作掌握。

脚本会检查模块与课时结构、标题是否重复、表格行列对齐、每课是否有表格与提示框、单课字数下限和题库选项是否重复。只想改一个模块时可以只看该模块的报错：

```bash
node tools/validate-content.mjs --module m03
```

数据结构与写作要求详见[内容规范](docs/CONTENT-SCHEMA.md)。

## 数据与隐私

进度、笔记、答题记录、模拟结果全部保存在浏览器的 `localStorage`（键名 `crossborder.cj.v1`），**没有任何请求发往服务器**。换设备或清缓存前，去「数据与备份」页导出 JSON。

## 内容声明

课程里的佣金、费率、时效、认证要求均写成区间，仅用于建立判断框架；平台规则与费率会变化，**实操前请以官方最新政策为准**。本站不提供投资或收益建议。
