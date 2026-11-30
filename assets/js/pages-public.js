(function (global) {
  'use strict';
  var CJ = global.CJ;
  var esc = CJ.ui.esc;
  var P = (CJ.pages = CJ.pages || {});

  P.home = function () {
    var course = CJ.store.overall();
    var action = P.courseAction(course);
    var modules = global.__MODULES || [];
    var next = CJ.store.nextLesson();
    return '<div class="home-page">' +
      '<header class="home-intro"><p class="home-edition">课程 · 实训 · 业务参考</p>' +
        '<h1>跨境电商实务手册</h1>' +
        '<p class="home-summary">从一笔出口订单学起，了解选品、上架、广告、定价、物流与售后。</p>' +
        '<div class="home-actions"><a class="btn primary" href="' + esc(action.href) + '">' + action.label + '</a>' +
          '<span>' + course.modules + ' 个模块 · ' + course.total + ' 节课</span></div>' +
      '</header>' +
      '<div class="home-index"><section aria-labelledby="home-courses">' +
        '<div class="home-section-head"><h2 id="home-courses">课程目录</h2><a class="text-link" href="#/courses">查看学习中心</a></div>' +
        P.courseStages.map(function (stage) {
          var list = modules.filter(function (m) { return m.level === stage.level; });
          return '<section class="home-chapter"><h3>' + esc(stage.level) + '<span>' + esc(stage.title) + '</span></h3>' +
            '<ul>' + list.map(function (m) {
              return '<li><a href="#/module/' + m.id + '"><span class="home-module-name">' + esc(m.title) +
                '</span><span class="home-module-meta">' + m.lessons.length + ' 课</span></a></li>';
            }).join('') + '</ul></section>';
        }).join('') + '</section>' +
        '<aside class="home-aside" aria-label="学习工具">' +
          '<section><h2>在情境中练习</h2><ul class="resource-list">' +
            resourceLink('/training', '三天岗位实训', '接手一款商品，练巡检、广告、定价和复盘。') +
            resourceLink('/practice?mode=interview', '面试实练', '成本核算、运营判断与口述答题。') +
            resourceLink('/sim', '模拟订单', '走过从询盘到售后的六个决策。') +
          '</ul></section>' +
          '<section><h2>查阅与核算</h2><ul class="resource-list">' +
            resourceLink('/glossary', '术语词典', '查广告、物流、结算等业务术语。') +
            resourceLink('/compare', '对比速查', '并排看平台、物流和广告方案。') +
            resourceLink('/calc', '利润与定价计算', '算清单件净利与盈亏平衡价。') +
          '</ul></section>' +
          '<section class="home-record"><h2>我的学习</h2><p>已完成 ' + course.done + ' / ' + course.total + ' 课时</p>' +
            (course.done && next ? '<p class="home-next">下次阅读 · ' + esc(next.lesson.title) + '</p>' : '') +
            '<a class="text-link" href="#/progress">查看学习记录</a></section>' +
        '</aside></div></div>';
  };

  function resourceLink(path, title, description) {
    return '<li><a class="resource-entry" href="#' + path + '"><strong>' + title + '</strong><span>' + description + '</span></a></li>';
  }
})(window);
