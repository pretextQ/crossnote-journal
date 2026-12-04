(function (global) {
  'use strict';
  const CJ = global.CJ;
  const P = CJ.pages = CJ.pages || {};
  const esc = CJ.ui.esc;
  const count = new Intl.NumberFormat('zh-CN');
  const chartFolder = 'assets/projects/olist/';

  function percent(value, digits = 2) { return value.toFixed(digits) + '%'; }

  function metric(value, label) {
    return '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  function table(title, headers, rows) {
    return `<div class="lesson-table olist-table" role="region" aria-label="${esc(title)}" tabindex="0">
      <table class="ctable"><caption>${esc(title)}</caption>
      <thead><tr>${headers.map(label => `<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${esc(name)}</th>${cells.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
  }

  function figure(image, alt) {
    const src = esc(chartFolder + image.file);
    return `<figure class="olist-figure">
      <img src="${src}" width="${image.width}" height="${image.height}" alt="${esc(alt)}" loading="lazy" decoding="async">
      <figcaption><a class="text-link" href="${src}" target="_blank" rel="noopener" aria-label="打开原图 · ${esc(alt)}">打开原图</a></figcaption>
    </figure>`;
  }

  P.olist = function () {
    const data = global.__OLIST_CASE;
    if (!data) return '<div class="empty"><h1>案例数据暂未加载</h1><p>请刷新页面后重试。</p></div>';
    const { baseline, groups, transport, transportScope, regions, cells, funnel, charts, reviewSql } = data;
    const onTime = groups.find(group => group.code === 'L0');
    const inTransit = groups.find(group => group.code === 'L0b');
    const lateWaiting = groups.find(group => group.code === 'L2');
    const [priority, comparison] = regions;
    const [pilot] = cells;
    const observedBadRate = 100 * baseline.badOrders / baseline.orders;
    const scenarioBadOrders = baseline.badOrders - lateWaiting.badOrders
      + lateWaiting.orders * onTime.badOrders / onTime.orders;
    const scenarioBadRate = 100 * scenarioBadOrders / baseline.orders;

    return `<article class="olist-page" aria-labelledby="olist-title">
      <header class="olist-hero">
        <p class="olist-context">个人数据分析项目 · 巴西电商公开数据</p>
        <h1 id="olist-title">Olist 履约与差评分析</h1>
        <p class="lead">如果只能先改善一个地区的一类订单，应该从哪里开始？</p>
        <p class="olist-period">${esc(data.period)}下单 · 已签收且有评价 · DuckDB SQL / Python</p>
        <dl class="olist-metrics" aria-label="案例摘要">
          ${metric(count.format(baseline.orders), '纳入分析的订单')}
          ${metric(percent(observedBadRate), '样本整体差评率')}
          ${metric(percent(lateWaiting.badRate), '逾期未达组差评率')}
        </dl>
        <nav class="olist-jump" aria-label="案例目录">
          <button class="text-link" type="button" data-olist-jump="olist-evidence">查看证据</button>
          <button class="text-link" type="button" data-olist-jump="olist-action">试点建议</button>
          <button class="text-link" type="button" data-olist-jump="olist-method">方法与复现</button>
        </nav>
      </header>

      <section class="olist-section" aria-labelledby="olist-evidence">
        <h2 id="olist-evidence" tabindex="-1">差评集中在哪里</h2>
        <p>按每单所选评价的作答日判断履约状态。作答时已经超过承诺日、仍未签收的 ${count.format(lateWaiting.orders)} 单，只占样本的 ${percent(lateWaiting.orderShare)}。全样本有 ${count.format(baseline.badOrders)} 单差评，其中 ${percent(lateWaiting.badShare)} 来自这一组。</p>
        ${figure(charts.groups, '按作答日履约状态比较各组订单占比和差评率，逾期未达组差评率最高。')}
        ${table('作答日履约状态分组', ['履约状态', '订单数', '差评单', '组内差评率'], groups.map(group => [group.label, count.format(group.orders), count.format(group.badOrders), percent(group.badRate)]))}

        <h3>时长差主要出现在交接之后</h3>
        <p>准时签收组从交承运商到客户签收平均用时 ${transport[0].after.toFixed(2)} 天，逾期组为 ${transport[1].after.toFixed(2)} 天。两组平均交付时长之差，约 ${data.transportShare}% 出现在这一段。这是排查链路的线索，具体节点还需要运单扫描记录确认。</p>
        <p>上表按作答日的履约状态分组。时长对比按最终签收日是否超过承诺日分组。上表「在途未超期」的 ${count.format(inTransit.orders)} 单中，${count.format(transportScope.inTransitEventuallyOnTime)} 单最终准时，计入下表的准时组。其余 ${count.format(inTransit.orders - transportScope.inTransitEventuallyOnTime)} 单最终逾期，其中 ${count.format(transportScope.lateWithoutHandoff)} 单缺少交接时间，未纳入时长对比。</p>
        ${figure(charts.transport, '比较准时和逾期订单在下单至交承运商、交承运商至签收两段的平均用时。')}
        ${table('履约环节平均用时', ['最终签收状态', '订单数', '交承运商前', '交承运商后'], transport.map(row => [row.label, count.format(row.orders), row.before.toFixed(2) + ' 天', row.after.toFixed(2) + ' 天']))}
      </section>

      <section class="olist-section" aria-labelledby="olist-action">
        <h2 id="olist-action" tabindex="-1">先从${esc(priority.code)}州做试点</h2>
        <p>${esc(priority.name)}（${esc(priority.code)}）的估算差额约为 ${count.format(Math.round(priority.estimated))} 单，按订单规模折合每百单 ${priority.per100.toFixed(2)} 单。${esc(comparison.name)}（${esc(comparison.code)}）有 ${count.format(comparison.orders)} 单，每百单的估算差额为 ${comparison.per100.toFixed(2)} 单。总量和每百单差额一起看，能判断试点覆盖多少单、问题又有多集中。</p>
        ${figure(charts.regions, '按地区比较采用本州准时组差评率后，各州的情景差额。')}
        ${table(priority.code + ' 州优先排查的品类', ['品类', '订单数', '估算差额（单）', '每百单差额'], cells.map(cell => [cell.category, count.format(cell.orders), cell.estimated.toFixed(2), cell.per100.toFixed(2)]))}
        <div class="callout"><h3 class="ct">试点动作</h3><p>从${esc(priority.code)}州的${esc(pilot.category)}开始，每天标记「过了承诺日仍未签收」的订单，核对交接后的物流节点。用同一观察窗口跟踪逾期未签收比例、交接至签收的 P90 时长和样本差评率。</p></div>
        <p class="olist-scenario">如果逾期未达组的差评率回到作答时已准时签收组的水平，其他组维持观测值，样本整体差评率预计由 ${percent(observedBadRate, 3)} 降至 <strong>${percent(scenarioBadRate, 3)}</strong>，约低 <strong>${(observedBadRate - scenarioBadRate).toFixed(2)} 个百分点</strong>。试点效果需另行验证。</p>
      </section>

      <section class="olist-section" aria-labelledby="olist-method">
        <h2 id="olist-method" tabindex="-1">方法与复现</h2>
        <details class="olist-detail">
          <summary>样本漏斗与指标定义</summary>
          ${table('订单筛选过程', ['筛选步骤', '剩余订单'], funnel.map(row => [row.label, count.format(row.orders)]))}
          <ul>
            <li>差评定义为 1 或 2 分。先按订单取最低评分；评分并列时取最早作答记录。作答时点取自该条评价的 <code>review_answer_timestamp</code>。</li>
            <li>按日期比较承诺、签收和作答。同日签收与作答归为已签收，承诺日内签收归为准时。州及州×品类各用组内准时样本作为替代基准，缺少该样本时使用全样本的准时组。</li>
            <li>分析限于已签收且有评价的订单。样本选择、品类和路线差异可能影响关联。运输时长对比仅纳入有交接时间的订单，交承运商到签收涵盖多个物流环节。</li>
          </ul>
        </details>
        <details class="olist-detail">
          <summary>关键 SQL 与运行步骤</summary>
          <p>用窗口函数选出同一条评价的评分和作答日，再与订单表按订单 ID 连接。</p>
          <pre tabindex="0"><code>${esc(reviewSql.trim())}</code></pre>
          <p>复现时将 Kaggle 的 9 张 CSV 解压到分析项目的 <code>data/</code>，在项目目录运行下列命令。流程依次探查数据、建视图、生成结果表、运行质量断言并生成图表。</p>
          <pre tabindex="0"><code>python -m pip install duckdb pandas matplotlib\npython run_all.py</code></pre>
        </details>
        <p class="olist-source">数据来源为 Olist 发布的巴西电商匿名数据。本页图表由公开数据聚合生成。</p>
        <p class="olist-links"><a class="text-link" href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">Olist 数据集</a>
          <a class="text-link" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></p>
      </section>

      <footer class="olist-related"><h2>关联课时</h2><p class="olist-links">
        <a class="text-link" href="#/lesson/m07l6">物流异常处理与索赔</a>
        <a class="text-link" href="#/lesson/m09l1">退货退款与差评的沟通框架</a></p>
      </footer>
    </article>`;
  };

  P.bindOlist = function (root) {
    root.querySelectorAll('[data-olist-jump]').forEach(function (button) {
      button.addEventListener('click', function () {
        const heading = root.querySelector('#' + button.dataset.olistJump);
        if (!heading) return;
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: 'start' });
      });
    });
  };
})(window);
