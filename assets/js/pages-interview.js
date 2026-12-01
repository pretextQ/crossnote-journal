(function (global) {
  'use strict';
  var CJ = global.CJ;
  var esc = CJ.ui.esc;
  var P = (CJ.pages = CJ.pages || {});

  var followUps = [
    {
      title: '销量高、差评也多的品，值得跟吗？',
      prompt: '你只能先试一个SKU。某类目销量高，但头部评价积累深。竞品反复被抱怨胶贴撕下后留痕。你怎么判断这个机会？',
      answer: '先看同价位和同场景下，留痕是否是多款商品近期反复出现的问题。再用两版样品在常见桌面材质上做对比实测，确认能否改善、改善增加多少成本。最后按同一售价和费用口径算贡献。如果差异可验证、能在商品页讲清、最坏情境的亏损也可接受，再做小批量验证。',
      check: '说清一个支持试单的证据，以及一个会让你停止投入的条件。',
      lesson: 'm03l2',
      topic: '竞品分析'
    },
    {
      title: '商品流量掉了，先检查哪里？',
      prompt: '两周曝光各为5,000次，点击从70次降到35次，点击后的购买转化率基本持平。你先查什么？',
      answer: '点击率从1.4%跌到0.7%，先按搜索词、广告位置和流量来源拆开看。若流量构成变化，先查位置和匹配策略。若同类曝光下点击率也降了，再核对主图、到手价和竞品促销。有证据后优先测试一个变量，并在相同口径下复测点击率。',
      check: '能把「曝光到点击」和「点击到购买」分开，并说清要补看哪张数据表。',
      lesson: 'm04l6',
      topic: '上架后的迭代'
    },
    {
      title: 'ACOS降了，为什么还要看TACOS？',
      prompt: '广告花费从$50升到$60，广告归因销售额从$125升到$200，全商品销售额从$500降到$450。怎么解读？',
      answer: 'ACOS从40%降到30%，广告归因效率改善。TACOS从10%升到约13.3%，总销售额反而下降。先确认两周使用同一SKU、时间窗口和归因口径，再检查库存、自然流量及转化变化。单凭这两组比例还无法判断广告是否挤占了自然订单。',
      check: '算对两个比率，能说出各自分母，再给出一项能验证解释的数据。',
      lesson: 'm05l2',
      topic: 'ACOS、ROAS与TACOS'
    },
    {
      title: '现货还能卖12天，补货需要18天，怎么办？',
      prompt: '可售库存120件，近期日均卖10件，无在途库存。从下单到可售要18天，希望保留5天安全库存。你会怎么处理？',
      answer: '按均速销售预计12天售罄，普通补货预计有6天缺口。补货触发点是10×（18＋5）＝230件，现在已经低于触发点。先确认实际可售量、交期和销量波动，再比较少量加急的额外运费与缺货期可能损失的贡献。库存紧张时同步复核推广节奏。',
      check: '区分「现在怎样处理」和「下次何时触发补货」，并说明缺口是估算值。',
      lesson: 'm07l4',
      topic: '库存与补货'
    },
    {
      title: '同一批货连续收到破损反馈，先做哪三件事？',
      prompt: '本周连续三位买家说收到的商品外壳有裂痕。你接手时还不知道问题来自生产、包装还是运输。',
      answer: '先在售后渠道了解情况并按已核实的规则处理买家问题。再记录订单、批次、破损位置和外箱情况，检查同批库存并视风险暂停发货。最后核对出厂抽检、包装和运输记录，验证根因后决定改包装、返工或申报索赔，并跟踪后续破损率。',
      check: '回答要包含买家处理、控制影响范围和验证根因三个动作。',
      lesson: 'm09l1',
      topic: '售后与差评沟通'
    }
  ];

  function renderFollowUps() {
    return followUps.map(function (item) {
      return '<li><h3>' + esc(item.title) + '</h3><p>' + esc(item.prompt) + '</p>' +
        '<details class="interview-answer"><summary>参考答法与自查</summary><p>' + esc(item.answer) + '</p>' +
        '<p><strong>自查</strong>　' + esc(item.check) + '</p>' +
        '<a class="interview-link" href="#/lesson/' + esc(item.lesson) + '">复习课时 · ' + esc(item.topic) + '</a></details></li>';
    }).join('');
  }

  P.interview = function () {
    return `<div class="interview">
      <a class="interview-link" href="#/practice">← 练习与复习</a>
      <h1>跨境电商运营面试实练</h1>
      <p><a class="interview-link" href="#/review">查看完整复习讲义与我的回答</a></p>
      <p class="lead">先算一遍综合题，再用自己的话做口述练习。每题说出判断依据、下一步动作和验证方法，答完再展开参考。</p>
      <p class="interview-links"><a class="interview-link" href="#/glossary?stage=1">复习 43 个面试核心词</a></p>

      <section class="interview-section" aria-labelledby="interview-case">
        <h2 id="interview-case">综合题 · 给一个新品做周复盘</h2>
        <p>你接手一款售价 $24 的桌面理线夹（六件装）。以下均为虚构的同一商品、同一周数据，金额为美元。销售额按退款前口径记，另以预计净损失计提退货成本。</p>
        <div class="compare-table interview-cost" tabindex="0" role="region" aria-label="单件成本与费用">
          <table class="ctable">
            <caption>单件成本与费用</caption>
            <thead><tr><th scope="col">项目</th><th scope="col">样例数值</th></tr></thead>
            <tbody>
              <tr><th scope="row">采购与包装</th><td>$6.20</td></tr>
              <tr><th scope="row">头程分摊</th><td>$1.80</td></tr>
              <tr><th scope="row">单件配送</th><td>$4.00</td></tr>
              <tr><th scope="row">平台佣金</th><td>售价的 15%</td></tr>
              <tr><th scope="row">预计退货净损失</th><td>售价的 2.5%</td></tr>
            </tbody>
          </table>
        </div>
        <div class="compare-table" tabindex="0" role="region" aria-label="广告搜索词样表">
          <table class="ctable">
            <caption>广告搜索词样表</caption>
            <thead><tr><th scope="col">搜索词</th><th scope="col">点击</th><th scope="col">花费</th><th scope="col">归因销售额</th></tr></thead>
            <tbody>
              <tr><th scope="row" lang="en">desk cable clips</th><td>40</td><td>$24</td><td>$120</td></tr>
              <tr><th scope="row" lang="en">cable organizer</th><td>60</td><td>$48</td><td>$96</td></tr>
              <tr><th scope="row" lang="en">cord cover floor</th><td>30</td><td>$24</td><td>$0</td></tr>
            </tbody>
          </table>
        </div>
        <p>样表已包含该商品本周的全部广告花费。同期商品总销量为 40 件，总销售额为 $960。计算只计入题面列出的成本。</p>
        <ol>
          <li>算广告前单件贡献与盈亏平衡 ACOS。按本周广告费占总销售额的比例估算，再算广告后单件贡献和保本售价。售价以美分为单位。</li>
          <li>算本周的整体 ACOS 和 TACOS，说明这两项指标各能回答什么问题。</li>
          <li>逐条判断三个搜索词下周怎么处理。每项动作说出依据，以及下次复盘要看什么。</li>
        </ol>
        <details class="interview-answer">
          <summary>参考算式、口述示范与自查</summary>
          <h3>核算与广告指标</h3>
          <ol>
            <li><strong>广告前贡献</strong>　每件固定金额成本为 $6.20＋$1.80＋$4.00＝$12。按售价扣除佣金和退货净损失后，广告前贡献为 $24×（1−15%−2.5%）−$12＝$7.80。在单一商品、售价一致的题目口径下，盈亏平衡 ACOS 为 $7.80÷$24＝32.5%。</li>
            <li><strong>整体 ACOS 与 TACOS</strong>　广告花费为 $96，归因销售额为 $216。ACOS＝$96÷$216≈44.4%，TACOS＝$96÷$960＝10%。分母分别是广告归因销售额和商品总销售额。在题设口径下，广告归因销售的贡献不足以覆盖广告费，但总商品贡献扣掉广告费后仍为正。</li>
            <li><strong>广告后贡献与保本价</strong>　本周每件平均分摊广告费为 $96÷40＝$2.40，扣完后单件贡献为 $5.40。若售价变动后佣金、退货损失和广告占比仍按题设比例计，保本价为 $12÷（1−15%−2.5%−10%）≈$16.5517。要覆盖成本，向上取整到 $16.56。</li>
          </ol>
          <h3>逐词处理</h3>
          <ul>
            <li><strong lang="en">desk cable clips</strong>　ACOS 为 20%，低于 32.5% 的平衡线。先保留，再考虑小幅测试增加曝光，复盘新增成交和 ACOS。</li>
            <li><strong lang="en">cable organizer</strong>　ACOS 为 50%，高于平衡线，但已有成交。先核对相关性和归因是否完整，再试小幅降竞价或拆分匹配较好的搜索词，复盘成交量和成本。</li>
            <li><strong lang="en">cord cover floor</strong>　花费 $24 且无归因销售额，ACOS 无法计算。确认这是找地面线槽的意图、归因已成熟后，可先做精准否定，再检查无关流量花费是否减少。</li>
          </ul>
          <h3>口述示范</h3>
          <p>「在这个模拟题里，我先算出广告前每件贡献 $7.80，所以单品的保本 ACOS 是 32.5%。本周广告归因 ACOS 是 44.4%，但摊到全商品销售额，TACOS 是 10%，每件扣完题设成本还剩 $5.40。下周我会先处理明显不相关的地面线槽词，保留精准词，再单独测试宽泛词的竞价。复盘时同时看广告归因成交和整款商品的贡献。」</p>
          <h3>自评 · 每项 1 分</h3>
          <ul>
            <li>算出单件贡献、盈亏平衡 ACOS 和保本价，并交代保本价的假设。</li>
            <li>算对整体 ACOS 和 TACOS，并说明各自的分母。</li>
            <li>三个搜索词都有不同动作，说明了无归因成交时 ACOS 的处理。</li>
            <li>说明了要等归因数据完整，以及下一次复盘用什么指标验证。</li>
          </ul>
          <p class="interview-links">
            <a class="interview-link" href="#/lesson/m05l2">复习广告指标</a>
            <a class="interview-link" href="#/lesson/m06l2">复习盈亏平衡</a>
            <a class="interview-link" href="https://advertising.amazon.com/help/G3HEFZYWZF84NPS9">Amazon Ads 搜索词报告说明</a>
          </p>
        </details>
      </section>

      <section class="interview-section" aria-labelledby="interview-follow-ups">
        <h2 id="interview-follow-ups">情境追问</h2>
        <ol class="interview-questions">${renderFollowUps()}</ol>
      </section>
    </div>`;
  };
})(window);
