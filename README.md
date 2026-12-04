# PretextQ · 跨境电商实务手册

从一笔出口订单学起，了解选品、上架、广告、定价、物流与售后。配套题库、术语词典、利润计算器、模拟订单和三天岗位实训。Olist 案例用公开订单数据演示如何定位履约问题和设计试点。

仓库名为 `crossnote-journal`，站点名称为 PretextQ。项目使用原生 HTML、CSS 和 JavaScript，内容随站点静态发布，学习记录保存在当前浏览器。

[查看网站](https://pretextq.github.io/crossnote-journal/) · [课程目录](https://pretextq.github.io/crossnote-journal/#/courses) · [岗位实训](https://pretextq.github.io/crossnote-journal/#/training) · [面试实练](https://pretextq.github.io/crossnote-journal/#/practice?mode=interview) · [Olist 履约与差评分析](https://pretextq.github.io/crossnote-journal/#/projects/olist)

页面采用暖白底色、深绿色品牌色与编辑式排版。首页按入门、进阶和实战展示课程，练习与工具集中在目录下方。课时页在宽屏显示简洁的侧边目录，窄屏使用正文开头的折叠目录，本课要点与模块练习入口位于正文末尾。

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

- **术语词典**：119 个词条，第一层是面试必备的 43 个核心词（ACOS、TACoS、CTR、CVR、SP/SB/SD、FBA、保本ACOS 等），后三层按「基础 → 进阶 → 实战」递进；层内再按商品 / 平台 / 选品 / 广告 / 物流 / 结算 / 合规 / 客服分组，支持跨层搜索。
- **对比速查**：11 组对比表（平台与载体对比、物流方式对比、广告类型对比、定价策略对比、收款方式对比、入驻主体与资质对比、货源渠道对比、履约模式对比、合规要求对比、售后处理方式对比、广告预算分配对比）。
- **练习与复习**共有 89 道附解析的题。随机练习和模块练习每轮最多 10 题，错题复习会加载全部待复习错题。答错自动进入错题本，答对后移出。
- **面试实练**：一道带成本和广告搜索词样表的综合题，以及五道运营情境追问，附口述示范、参考答法和自查要点。
- **我的面试复习**：按工作经历组织的十二节完整讲义，包含五小时安排、Listing、Excel 公式、广告核算、FBA 库存、英文售后和技术追问。入口为 `#/review`，可按节标记复习、保存个人回答，并随 JSON 备份迁移。
- **三天岗位实训**：以一款车充为背景，在模拟商品页与广告后台中练巡检、广告、选品定价、Listing 和面试复盘。提供教学、独立和自由复习模式，包含 21 个环节、两道书面复盘及可打印报告。入口为 `#/training`，每关可跳转对应课程。
- **数据分析案例**展示如何用 Olist 公开订单数据分析差评、拆解履约时长并选择优先排查的州和品类。入口为 `#/projects/olist`。
- **利润与定价计算**：输入售价、采购、头程、佣金、配送费、广告占比，实时算出净利、净利率、盈亏平衡价与目标定价。
- **模拟订单**：一笔十件订单的六个决策节点，评分叠加现金与客户信任。
- **学习进度**：查看已完成课时、连续学习天数、今日完成量、答题正确率和实训进度，继续下一课。
- **笔记与回顾**：在课时页记录笔记，按课时汇总并搜索。
- **数据与备份**：导出 / 导入 JSON，可跨设备迁移。

## 从哪里开始

- **第一次接触跨境电商**：从[第一课](https://pretextq.github.io/crossnote-journal/#/lesson/m01l1)开始，读完一个模块后做对应练习，再回顾错题关联的课时。
- **准备运营岗位面试**：先查[术语词典](https://pretextq.github.io/crossnote-journal/#/glossary)中的面试必备词，再做面试实练和三天岗位实训，结合解析写下自己的判断依据。
- **按业务问题查阅**：用顶部搜索定位课时，配合对比速查、利润计算器和模拟订单练习；学习记录可在[数据与备份](https://pretextq.github.io/crossnote-journal/#/backup)中导出。

## Olist 履约与差评分析

如果只能先改善一个州的一类订单，应该从哪里开始？这份个人项目使用 DuckDB SQL 和 Python，分析 2017 年 1 月至 2018 年 8 月下单、已签收且有评价的 **95,560 笔巴西电商订单**。 [查看在线案例](https://pretextq.github.io/crossnote-journal/#/projects/olist)

- **差评集中度**。样本整体差评率为 **12.84%**。作答时已经超过承诺日、仍未签收的订单有 **4,039 单**，占样本的 **4.23%**，组内差评率为 **82.20%**，贡献了全部差评订单的 **27.07%**。
- **履约时长**。以最终签收日判断是否逾期。交承运商至签收平均用时，准时组为 **7.93 天**，逾期组为 **27.78 天**。两组平均履约时长的差距约 **87%** 出现在这一段，可优先调取交接后的运单记录排查。
- **试点选择**。案例以里约热内卢州（RJ）的床品、卫浴与桌布为试点，建议监测超承诺日仍未签收的比例、交接至签收的 P90 时长和差评率。若逾期未达组的差评率回到准时组水平，其他组维持观测值，则整体差评率的情景估算为 **9.75%**。实际试点效果需另行验证。

![四种履约状态的订单占比与差评率](assets/projects/olist/review-groups.png)

差评按 1 或 2 分计算。每单取最低分，评分并列时取最早作答记录，履约状态取同一条记录的实际作答日期。案例页提供样本漏斗、关键 SQL、复现步骤和三张图表，也可从相关课时进入。 [物流异常处理与索赔](https://pretextq.github.io/crossnote-journal/#/lesson/m07l6) · [退货退款与差评的沟通框架](https://pretextq.github.io/crossnote-journal/#/lesson/m09l1)

数据由 Olist 发布。案例图表与汇总表由公开数据计算生成。 [Kaggle 数据集](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce) · [CC BY-NC-SA 4.0 数据许可](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## 阅读与导航

![课时阅读](docs/images/lesson.jpg)

- 桌面侧栏提供全站导航，窄屏通过顶部目录按钮展开。
- 顶部搜索可查找课程、模块、术语、题目和数据分析案例，支持 `Ctrl + K` / `Cmd + K` 打开、`Esc` 关闭。
- 课时目录支持键盘操作与章节跳转，移动端选中章节后自动收起。
- 表格在窄屏内横向滚动，计算器提供「查看计算结果」与「返回输入」入口。

## 本地打开

浏览站点需要启用 JavaScript 的现代浏览器。本地预览可使用 Python 3 自带的静态服务器；内容校验、测试和打包使用 Node.js 22 或更新版本。项目没有 npm 依赖，无需运行 `npm install`。

首次使用时克隆仓库并进入项目目录；已有本地副本可跳过这两步：

```bash
git clone https://github.com/pretextQ/crossnote-journal.git
cd crossnote-journal
```

在项目根目录启动静态服务器，然后打开 [本地站点](http://localhost:8080)：

```bash
python -m http.server 8080
```

如果系统使用 `python3` 命令，将上面的 `python` 替换为 `python3`。在终端按 `Ctrl + C` 停止服务器。

也可以直接双击 `index.html` 阅读。岗位实训与主站共用学习记录时，推荐使用本地服务器或线上站点，因为部分浏览器会按文件隔离 `file://` 页面的存储。请固定使用同一个地址和端口，`localhost`、`127.0.0.1` 和线上域名拥有各自的记录。

> 本项目用 hash 路由（地址形如 `#/lesson/m01l1`），所以放在任意子目录（例如 `https://name.github.io/crossnote-journal/`）都能正常工作，不需要 404 重写规则。

## 部署到 GitHub Pages

仓库提供 [GitHub Actions 工作流](.github/workflows/pages.yml)。首次配置时，在仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。

推送到 `main` 后，工作流使用 Node.js 22 依次校验内容、运行练习、实训和面试复习测试、打包静态文件并部署。也可从 Actions 页面手动触发。Fork 后的站点地址以自己仓库的 Pages 设置页为准。 [PretextQ 网站](https://pretextq.github.io/crossnote-journal/)

构建脚本分别合并主站与实训脚本，并为 JavaScript、CSS 和 CSS 引入的共享主题生成内容哈希版本。主题变化会同步更新引用它的样式地址，减少发布后新页面搭配旧缓存样式的问题。

本地可生成与 Actions 相同的部署文件，将产物放入 Git 忽略的 `.shots/` 目录：

```bash
node tools/build-pages.mjs .shots/site-build
python -m http.server 8080 --directory .shots/site-build
```

构建输出必须与项目根目录分开。发布后若已经打开的标签页仍显示旧布局，可使用 `Ctrl + Shift + R` 强制刷新。

## 目录结构

```text
.
├── .github/
│   └── workflows/pages.yml    # GitHub Pages 构建与发布
├── .gitignore                  # 本地与生成文件的忽略规则
├── index.html                  # 主站入口
├── assets/
│   ├── css/
│   │   ├── tokens.css          # 主站与实训共用的颜色、字体等变量
│   │   ├── base.css            # 导航骨架、排版与基础控件
│   │   ├── components.css      # 各页面组件
│   │   ├── public.css          # 首页
│   │   ├── review.css          # 面试复习
│   │   └── olist.css           # Olist 数据分析案例
│   ├── js/
│   │   ├── ui.js               # DOM 助手、图标、toast、modal
│   │   ├── store.js            # localStorage 数据层与备份兼容处理
│   │   ├── router.js           # hash 路由
│   │   ├── pages-*.js          # 首页、课程、案例等页面的渲染与事件绑定
│   │   ├── routes.js           # 路由注册表
│   │   ├── app.js              # 外壳、侧边栏、搜索
│   │   └── data/               # 全部内容数据
│   │       ├── modules/m01..m09.js
│   │       ├── quiz/q01..q09.js
│   │       ├── glossary.js
│   │       ├── compare.js
│   │       ├── review-a.js      # 面试复习讲义上篇
│   │       ├── review-b.js      # 面试复习讲义下篇
│   │       ├── training.js     # 实训数据结构、课程映射与进度摘要
│   │       └── olist.js        # Olist 案例汇总数据和关键 SQL
│   ├── projects/olist/         # Olist 案例图表
│   ├── training/
│   │   ├── index.html          # 岗位实训独立入口
│   │   ├── training.css
│   │   └── training.js         # 场景、模拟计算与交互
│   └── favicon.svg
├── docs/
│   ├── CONTENT-SCHEMA.md       # 内容数据结构说明（二次编辑必读）
│   └── images/                # README 截图
└── tools/
    ├── validate-content.mjs    # 内容校验脚本
    ├── practice.test.mjs       # 模块练习与错题回归
    ├── training.test.mjs       # 实训、恢复与备份回归
    ├── review.test.mjs         # 面试复习、回答保存与备份回归
    └── build-pages.mjs         # Pages 部署打包脚本
```

## 改内容

所有课程内容都在 `assets/js/data/` 里，是普通 JS 对象，不需要构建。改完跑一次校验：

```bash
node tools/validate-content.mjs
```

下列命令检查练习流程、岗位实训的公式和报告、面试复习回答的保存，以及进度恢复与备份。

```bash
node --test tools/content.test.mjs tools/practice.test.mjs tools/training.test.mjs tools/review.test.mjs
```

实训使用 `assets/training/index.html` 作为独立入口，样式与场景脚本分别位于同目录的 `training.css`、`training.js`。目录和课程映射在 `assets/js/data/training.js`。场景中的费用、活动门槛与需求曲线均为教学假设。`assets/training/training.js` 中的 `D2_COSTS` 统一定义定价成本，推荐价也使用这组成本计算。部署脚本会同时打包实训入口并给脚本、样式添加版本标识。

实训记录存入共用数据层的 `training` 字段，站点 JSON 导出、导入和清空操作包含这部分数据；实训内的“重新开始”只重置实训。术语阅读、当前答案得分和书面复盘分别记录，不将跳关或阅读直接计作掌握。

更新 Olist 案例时，先在独立的 `olist-fulfillment-analytics` 分析项目重跑 SQL 和 Python，再同步站点汇总数据与图表，核对案例页和 README 使用同一版数值。静态构建直接打包这些产物。 [案例数据](assets/js/data/olist.js) · [案例图表](assets/projects/olist/)

内容校验脚本会检查发布总量、模块与课时结构、标题和题干是否重复、表格行列对齐及题库选项。单课正文少于 1,000 字或同时缺少表格和步骤会报错，缺少表格或提示框也会收到写作警告。修改单个模块时，可指定模块编号查看它的问题及全站级提示。

```bash
node tools/validate-content.mjs --module m03
```

数据结构与写作要求详见[内容规范](docs/CONTENT-SCHEMA.md)。

## 数据与隐私

面试复习讲义随站点公开发布。课程进度、笔记、答题记录、面试复习进度与个人回答、计算器输入、模拟订单和岗位实训记录保存在浏览器的 `localStorage`，键名为 `crossborder.cj.v1`。

- 换浏览器、换设备或清理站点数据前，到「数据与备份」页导出 JSON，再在目标浏览器导入。
- 记录不会自动跨设备同步；导入会覆盖当前记录，建议先导出当前数据。导入支持本站导出的带 `app` / `state` 包装的备份及旧版直接存储状态的备份。
- 主站的导出、导入和清空操作覆盖实训与面试复习记录。实训页的「重新开始」只重置实训。

## 内容声明

课程里的佣金、费率、时效、认证要求均写成区间，仅用于建立判断框架；平台规则与费率会变化，**实操前请以官方最新政策为准**。本站不提供投资或收益建议。
