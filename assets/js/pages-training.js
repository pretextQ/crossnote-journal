(function (global) {
  'use strict';
  var CJ = global.CJ, esc = CJ.ui.esc;
  var P = (CJ.pages = CJ.pages || {});
  P.training = function () {
    var data = global.__TRAINING;
    var progress = data.summary(CJ.store.state.training);
    var report = progress.report;
    return '<div class="training-page">' +
      '<header class="training-intro"><span class="tag">情境练习 · 3 天业务</span>' +
      '<h1>做一次跨境运营</h1>' +
      '<p class="lead">接手一款车载充电器，在模拟的商品页和广告后台中做判断。遇到不会的地方，随时回课程查，再继续练。</p>' +
      '<div class="row wrap"><a class="btn primary" href="assets/training/index.html">' + (progress.started ? '继续实训' : '开始第一天') + '</a>' +
      '<a class="btn" href="assets/training/index.html?mode=review">自由复习</a></div>' +
      '<p class="training-meta">' + (progress.started ? '上次停在：' + esc(progress.label) + ' · 已浏览 ' + progress.visited + ' / ' + progress.total + ' 个环节' : '支持自动保存，可分次完成。建议在电脑上体验，手机也可学习。') + '</p></header>' +
      (global.location.protocol === 'file:' ? '<p class="callout note">要让课程与实训共享进度和备份，请通过本地 HTTP 服务或线上站点访问；直接双击文件时，浏览器可能分别保存两个页面的数据。运行方式见项目 README。</p>' : '') +
      '<div class="training-days">' + data.days.map(function (day, i) {
        return '<section class="card training-day"><span class="tag">第 ' + (i + 1) + ' 天</span><h2>' + day.title + '</h2><p>' + day.summary + '</p>' +
          '<a href="assets/training/index.html?mode=review#' + day.start + '">复习这一天</a></section>';
      }).join('') + '</div>' +
      (report ? '<section class="training-report card"><h2>最近的练习记录</h2><p>当前答案：<b>' + esc(report.got) + ' / ' + esc(report.total) + '</b> 分；已填写复盘：' + esc(report.reflections) + ' / 2 项。</p><a class="btn sm" href="assets/training/index.html?mode=review#d3p">查看实训报告</a></section>' : '') +
      '<section class="training-guide"><h2>怎样练更有用</h2><ol><li>先看题目和数据，说出你的判断，再提交答案。</li><li>看解析时核对假设和计算口径。每关下方都有对应课时。</li><li>完成后写下自己的复盘，检查是否说清依据、动作和验证指标。</li></ol>' +
      '<p>所有商品、店铺、数据和界面均为教学模拟。题目中的费用、门槛和竞价区间是场景假设；实际运营请核对对应站点的最新规则。</p>' +
      '<p>实训进度、答案和复盘保存在本机，可在<a href="#/backup">数据与备份</a>中一起导出。得分反映本次答案。提供重选按钮的题目可以重试，其余按页面提示提交。</p></section></div>';
  };
})(window);
