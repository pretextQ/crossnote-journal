(function (global) {
  'use strict';
  var CJ = global.CJ;
  var icon = CJ.ui.icon, esc = CJ.ui.esc;
  var P = (CJ.pages = CJ.pages || {});

  P.home = function () {
    var course = CJ.store.overall();
    var action = P.courseAction(course);
    var secondary = action.href === '#/courses'
      ? '<a class="home-secondary" href="#/progress">查看学习进度</a>'
      : '<a class="home-secondary" href="#/courses">查看课程目录</a>';
    return '<div class="home-page">' +
      '<section class="home-intro" aria-labelledby="home-title">' +
        '<div><h1 id="home-title">跟着一笔订单，<br>学跨境电商<span>。</span></h1>' +
        '<p class="home-summary">' + course.total + ' 节课拆解跨境业务流程，配套练习、利润计算和订单模拟。</p>' +
        '<div class="home-actions"><a class="btn home-start" href="' + esc(action.href) + '">' + action.label + ' ' + icon('arrow', 18) + '</a>' +
        secondary + '</div></div>' +
        '<section class="home-order" aria-labelledby="home-order-title"><h2 id="home-order-title">一笔出口订单的流程</h2>' +
        '<ol class="home-order-steps">' +
          orderStep('01–02', '选品', '上架') + orderStep('03–04', '广告', '定价') + orderStep('05–06', '物流', '售后') +
        '</ol></section>' +
      '</section>' +
      '<section class="home-section" aria-labelledby="home-courses"><div class="home-section-head"><h2 id="home-courses">学习路线</h2>' +
        '<a class="home-section-link" href="#/courses">全部 ' + course.modules + ' 个模块 ' + icon('arrow', 16) + '</a></div>' +
        '<ul class="home-stages">' + P.courseStages.map(stageLink).join('') + '</ul></section>' +
      '<section class="home-section" aria-labelledby="home-tools"><div class="home-section-head"><h2 id="home-tools">实训、速查与工具</h2></div>' +
        '<ul class="resource-list">' +
          resourceLink('/training', '三天岗位实训', '接手一款商品，练巡检、广告、定价和运营复盘', 'cart') +
          resourceLink('/practice?mode=interview', '面试实练', '用样例数据练核算、广告复盘和口述答题', 'note') +
          resourceLink('/calc', '利润与定价计算', '测算净利与盈亏平衡价', 'calc') +
          resourceLink('/sim', '模拟订单', '练习从询盘到售后的六个决策', 'check2') +
          resourceLink('/glossary', '术语词典', '查广告、物流、结算等业务术语', 'book') +
          resourceLink('/compare', '对比速查', '并排看平台、物流和广告方案', 'swap') +
        '</ul></section>' +
    '</div>';
  };

  function orderStep(number, start, end) {
    return '<li><span class="home-order-number" aria-hidden="true">' + number + '</span><span>' +
      start + ' ' + icon('arrow', 16) + ' ' + end + '</span></li>';
  }

  function stageLink(stage) {
    return '<li><a class="home-stage" href="' + P.courseLevelHref(stage.level) + '">' +
      '<span class="home-stage-level">' + esc(stage.level) + '</span>' +
      '<strong>' + esc(stage.title) + '</strong><span class="home-stage-summary">' + esc(stage.summary) + '</span>' +
      '<span class="home-stage-link">查看课程 ' + icon('arrow', 16) + '</span></a></li>';
  }

  function resourceLink(path, title, description, symbol) {
    return '<li><a class="resource-entry" href="#' + path + '">' + icon(symbol, 19) +
      '<span><b>' + title + '</b><span>' + description + '</span></span>' + icon('arrow', 16) + '</a></li>';
  }
})(window);
