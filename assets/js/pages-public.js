(function (global) {
  'use strict';
  var CJ = global.CJ;
  var icon = CJ.ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  P.home = function () {
    var course = CJ.store.overall();
    var modules = global.__MODULES || [];
    return '<div class="home-page">' +
      '<section class="home-intro" aria-labelledby="home-title">' +
        '<h1 id="home-title">跨境电商实务手册</h1>' +
        '<p class="home-summary">从一笔出口订单学起。课程涵盖选品、上架、广告、定价、物流与售后。</p>' +
        '<div class="home-actions"><a class="btn primary" href="#/lesson/m01l1">读第一课 ' + icon('arrow', 16) + '</a>' +
        '<span class="home-course-count">' + course.modules + ' 个模块 <span aria-hidden="true">·</span> ' + course.total + ' 节课</span></div>' +
      '</section>' +
      '<div class="home-index">' +
        '<section aria-labelledby="home-courses"><div class="home-section-head"><h2 id="home-courses">课程目录</h2>' +
          '<a class="home-section-link" href="#/courses">查看完整目录 ' + icon('arrow', 15) + '</a></div>' +
          P.moduleList(modules.slice(0, 3)) + '</section>' +
        '<section aria-labelledby="home-tools"><div class="home-section-head"><h2 id="home-tools">速查与工具</h2></div>' +
          '<ul class="resource-list">' +
            resourceLink('/training', '三天岗位实训', '接手一款商品，练巡检、广告、定价和运营复盘') +
            resourceLink('/practice?mode=interview', '面试实练', '用样例数据练核算、广告复盘和口述答题') +
            resourceLink('/glossary', '术语词典', '查广告、物流、结算等业务术语') +
            resourceLink('/compare', '对比速查', '并排看平台、物流和广告方案') +
            resourceLink('/calc', '利润与定价计算', '测算净利与盈亏平衡价') +
            resourceLink('/sim', '模拟订单', '练习从询盘到售后的六个决策') +
          '</ul></section>' +
      '</div>' +
    '</div>';
  };

  function resourceLink(path, title, description) {
    return '<li><a class="resource-entry" href="#' + path + '">' +
      '<span><b>' + title + '</b><span>' + description + '</span></span>' + icon('arrow', 16) + '</a></li>';
  }
})(window);
