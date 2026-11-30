(function (global) {
  'use strict';
  var CJ = global.CJ;
  var icon = CJ.ui.icon, esc = CJ.ui.esc;
  var P = (CJ.pages = CJ.pages || {});

  P.home = function () {
    var course = CJ.store.overall();
    var action = P.courseAction(course);
    var modules = global.__MODULES || [];
    return '<div class="home-page">' +
      '<section class="home-intro" aria-labelledby="home-title">' +
        '<header><h1 id="home-title"><span>跨境电商</span><wbr><span>实务手册</span></h1>' +
        '<p class="home-summary">从开店、选品，到投广告、算利润和发货。共 ' + course.modules + ' 个模块、' + course.total + ' 节课。</p>' +
        '<a class="btn primary home-start" href="' + esc(action.href) + '">' + action.label + ' ' + icon('arrow', 16) + '</a></header>' +
        lessonExcerpt(modules) +
      '</section>' +
      '<div class="home-index">' +
        '<section aria-labelledby="home-courses"><div class="home-section-head"><h2 id="home-courses">课程索引</h2>' +
          '<a class="home-text-link" href="#/courses">完整目录 ' + icon('arrow', 15) + '</a></div>' +
          '<div class="home-contents">' + P.courseLevels.map(function (level) {
            return stageIndex(level, modules.filter(function (m) { return m.level === level; }));
          }).join('') + '</div></section>' +
        '<section class="home-tools" aria-labelledby="home-tools"><div class="home-section-head"><h2 id="home-tools">练习与工具</h2></div>' +
          '<a class="resource-entry home-training" href="#/training"><strong>三天岗位实训</strong>' + icon('arrow', 16) +
          '<span>接手一款车载充电器，巡检商品页、看广告报表、定价格。</span></a>' +
          '<ul class="resource-list">' +
            resourceLink('/practice?mode=interview', '面试实练') +
            resourceLink('/calc', '利润与定价计算') +
            resourceLink('/sim', '模拟订单') +
            resourceLink('/glossary', '术语词典') +
            resourceLink('/compare', '对比速查') +
          '</ul></section>' +
      '</div>' +
    '</div>';
  };

  function lessonExcerpt(modules) {
    var firstModule = modules.find(function (m) { return m.id === 'm01'; });
    var lesson = firstModule && (firstModule.lessons || []).find(function (l) { return l.id === 'm01l1'; });
    if (!lesson) return '';
    var comparison = (lesson.sections || []).find(function (s) {
      return s.type === 'table' && s.rows && s.rows.some(function (row) { return row[0] === '买家从哪来'; });
    });
    if (!comparison) return '';
    var sources = comparison.rows.find(function (row) { return row[0] === '买家从哪来'; });
    return '<aside class="home-excerpt" aria-labelledby="home-excerpt-title">' +
      '<h2 id="home-excerpt-title">卖同一只杯子，买家从哪来？</h2>' +
      '<table aria-labelledby="home-excerpt-title"><tbody>' + comparison.head.slice(1).map(function (channel, index) {
        return '<tr><th scope="row">' + esc(channel) + '</th><td>' + esc(sources[index + 1]) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<a class="home-text-link" href="#/lesson/' + esc(lesson.id) + '">第一课节选 · 读全文 ' + icon('arrow', 15) + '</a></aside>';
  }

  function stageIndex(level, modules) {
    if (!modules.length) return '';
    return '<section class="home-stage"><h3><a class="home-text-link" href="' + P.courseLevelHref(level) + '">' +
      esc(level) + '</a></h3><ul>' + modules.map(function (module) {
        return '<li><a href="#/module/' + esc(module.id) + '"><span class="home-module-number">' + esc(module.no) +
          '</span><span>' + esc(module.title) + '</span></a></li>';
      }).join('') + '</ul></section>';
  }

  function resourceLink(path, title) {
    return '<li><a class="resource-entry" href="#' + path + '">' + title + '</a></li>';
  }
})(window);
