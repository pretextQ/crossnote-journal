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
        '<div class="home-actions"><a class="btn primary" href="#/review">开始面试复习</a>' +
          '<a class="text-link" href="' + esc(action.href) + '">' + action.label + '</a>' +
          '<a class="text-link" href="#/progress">' + (course.done ? '已完成 ' + course.done + ' / ' + course.total + ' 课时' : '查看学习记录') + '</a></div>' +
        (course.done && next ? '<p class="home-next">下次阅读 · ' + esc(next.lesson.title) + '</p>' : '') +
      '</header>' +
      '<section class="home-index" aria-labelledby="home-courses">' +
        '<div class="home-section-head"><div><h2 id="home-courses">课程目录</h2>' +
          '<p>' + course.modules + ' 个模块 · ' + course.total + ' 节课</p></div><a class="text-link" href="#/courses">查看学习中心</a></div>' +
        P.courseStages.map(function (stage) {
          var list = modules.filter(function (m) { return m.level === stage.level; });
          return '<section class="home-chapter"><h3>' + esc(stage.level) + '<span>' + esc(stage.title) + '</span></h3>' +
            '<ul>' + list.map(function (m) {
              return '<li><a href="#/module/' + m.id + '"><span class="home-module-name">' + esc(m.title) +
                '</span><span class="home-module-meta">' + m.lessons.length + ' 课</span></a></li>';
            }).join('') + '</ul></section>';
        }).join('') + '</section>' +
      '<section class="home-resources" aria-labelledby="home-tools"><h2 id="home-tools">练习与工具</h2>' +
        '<div class="home-resource-groups">' +
          '<section><h3>情境练习</h3><ul class="resource-list">' +
            resourceLink('/review', '我的面试复习', '按工作经历复习 Listing、Excel、广告、库存与英文售后。') +
            resourceLink('/training', '三天岗位实训', '接手一款商品，练巡检、广告、定价和复盘。') +
            resourceLink('/practice?mode=interview', '面试实练', '成本核算、运营判断与口述答题。') +
            resourceLink('/sim', '模拟订单', '走过从询盘到售后的六个决策。') +
          '</ul></section>' +
          '<section><h3>查阅与核算</h3><ul class="resource-list">' +
            resourceLink('/glossary', '术语词典', '查广告、物流、结算等业务术语。') +
            resourceLink('/compare', '对比速查', '并排看平台、物流和广告方案。') +
            resourceLink('/calc', '利润与定价计算', '算清单件净利与盈亏平衡价。') +
            resourceLink('/projects/olist', 'Olist 履约与差评分析', '数据分析案例 · 用公开订单数据定位履约风险和改进优先级。') +
          '</ul></section>' +
        '</div></section></div>';
  };

  function resourceLink(path, title, description) {
    return '<li><a class="resource-entry" href="#' + path + '"><strong>' + title + '</strong><span>' + description + '</span></a></li>';
  }
})(window);
