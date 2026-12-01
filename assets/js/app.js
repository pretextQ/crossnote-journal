(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var siteTitle = 'PretextQ · 跨境电商实务手册';

  var NAV = [
    { path: '/', label: '首页' },
    { path: '/review', label: '我的面试复习' },
    { path: '/courses', label: '学习中心', section: '课程与练习' },
    { path: '/glossary', label: '术语词典' },
    { path: '/compare', label: '对比速查' },
    { path: '/practice', label: '练习与复习' },
    { path: '/training', label: '岗位实训' },
    { path: '/projects/olist', label: '数据分析案例', title: 'Olist 履约与差评分析' },
    { path: '/calc', label: '利润与定价计算', section: '工具' },
    { path: '/sim', label: '模拟订单' },
    { path: '/progress', label: '我的学习进度', section: '我的记录' },
    { path: '/notes', label: '笔记与回顾' },
    { path: '/backup', label: '数据与备份' }
  ];

  function buildShell() {
    var root = global.document.getElementById('app');
    root.innerHTML = [
      '<a class="skip-link" href="#main">跳到正文</a>',
      '<header class="masthead" id="masthead">',
      '  <div class="masthead-inner">',
      '    <a class="brand" href="#/" aria-label="PretextQ · 跨境电商实务手册首页"><span>PretextQ</span><span class="brand-caption">跨境电商实务手册</span></a>',
      '    <div class="masthead-actions">',
      '      <button class="top-search" id="search-btn" type="button" aria-label="搜索站内内容">' + icon('search', 17) + '<span>搜索</span><kbd>Ctrl K</kbd></button>',
      '      <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="打开站点目录" aria-controls="sidebar" aria-expanded="false">' + icon('menu', 21) + '</button>',
      '    </div>',
      '  </div>',
      '</header>',
      '<div class="workspace">',
      '<aside class="sidebar" id="sidebar">',
      '  <div class="drawer-head"><strong id="drawer-title">站点目录</strong><button class="icon-btn" id="drawer-close" type="button" aria-label="关闭站点目录">' + icon('close', 20) + '</button></div>',
      '  <nav class="nav" id="nav" aria-label="站点导航"></nav>',
      '  <div class="sidebar-foot">学习记录保存在本机</div>',
      '</aside>',
      '<div class="drawer-scrim"></div>',
      '<main class="main" tabindex="-1" id="main">',
      '  <nav class="crumbs" id="crumbs" aria-label="当前位置"></nav>',
      '  <div class="view" id="view"></div>',
      '</main>',
      '</div>'
    ].join('\n');
  }

  function navPath(route) {
    if (route.pattern === '/lesson/:lid' || route.pattern === '/module/:mid') return '/courses';
    return route.path || '/';
  }

  function renderNav() {
    var nav = global.document.getElementById('nav');
    if (!nav) return;
    var route = CJ.router.current || {};
    var cur = navPath(route);
    var html = '';
    NAV.forEach(function (item) {
      if (item.section) html += '<div class="nav-label">' + item.section + '</div>';
      var active = cur === item.path;
      html += '<a class="nav-item' + (active ? ' active' : '') + '" href="#' + item.path + '"' +
        (active ? ' aria-current="' + (route.path === item.path ? 'page' : 'location') + '"' : '') + '>' +
        '<span>' + item.label + '</span></a>';
    });
    nav.innerHTML = html;
  }

  function findLessonMeta(lid) {
    var mods = global.__MODULES || [];
    for (var i = 0; i < mods.length; i++) {
      var ls = mods[i].lessons || [];
      for (var j = 0; j < ls.length; j++) {
        if (ls[j].id === lid) return { module: mods[i], lesson: ls[j] };
      }
    }
    return null;
  }

  function renderChrome() {
    var route = CJ.router.current || {};
    var key = navPath(route);
    var item = NAV.find(function (entry) { return entry.path === key; });
    var title = item ? (item.title || item.label) : '页面不存在';
    var lessonMeta = route.pattern === '/lesson/:lid' ? findLessonMeta(route.params.lid) : null;
    var moduleMeta = route.pattern === '/module/:mid'
      ? (global.__MODULES || []).find(function (m) { return m.id === route.params.mid; })
      : null;
    if (lessonMeta) title = lessonMeta.lesson.title;
    if (moduleMeta) title = moduleMeta.title;
    if (key === '/practice' && route.query.mode === 'interview') title = '跨境电商运营面试实练';
    if (key === '/review') {
      var review = (global.__REVIEW_SECTIONS || []).find(function (section) { return section.id === route.query.section; });
      if (review) title = review.title + ' · 我的面试复习';
    }
    global.document.title = key === '/' ? siteTitle : title + ' · PretextQ';
    var el = global.document.getElementById('crumbs');
    var separator = '<span aria-hidden="true">/</span>';
    if (lessonMeta || moduleMeta) {
      el.innerHTML = '<a href="#/courses">学习中心</a>' + separator +
        (lessonMeta ? '<a href="#/module/' + lessonMeta.module.id + '">' + esc(lessonMeta.module.title) + '</a>' + separator : '') +
        '<span aria-current="page">' + esc(title) + '</span>';
    } else {
      el.innerHTML = '';
    }
    renderNav();
  }

  function bindChrome() {
    var menu = global.document.getElementById('menu-btn');
    var close = global.document.getElementById('drawer-close');
    var masthead = global.document.getElementById('masthead');
    var main = global.document.getElementById('main');
    var sidebar = global.document.getElementById('sidebar');
    global.document.querySelector('.skip-link').addEventListener('click', function (e) {
      e.preventDefault();
      main.focus();
      main.scrollIntoView({ block: 'start' });
    });
    function setDrawer(open, focusTarget) {
      global.document.body.classList.toggle('drawer-open', open);
      menu.setAttribute('aria-expanded', String(open));
      masthead.inert = main.inert = open;
      if (open) {
        sidebar.setAttribute('role', 'dialog');
        sidebar.setAttribute('aria-modal', 'true');
        sidebar.setAttribute('aria-labelledby', 'drawer-title');
      } else {
        sidebar.removeAttribute('role');
        sidebar.removeAttribute('aria-modal');
        sidebar.removeAttribute('aria-labelledby');
      }
      if (focusTarget) focusTarget.focus();
    }
    CJ.onRoute = function () {
      var wasOpen = menu.getAttribute('aria-expanded') === 'true';
      renderChrome();
      setDrawer(false, wasOpen ? main : null);
    };
    menu.addEventListener('click', function () {
      setDrawer(true, close);
    });
    close.addEventListener('click', function () { setDrawer(false, menu); });
    global.document.querySelector('.drawer-scrim').addEventListener('click', function () { setDrawer(false, menu); });
    sidebar.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link && (link.hash === global.location.hash || (link.hash === '#/' && !global.location.hash))) {
        if (menu.getAttribute('aria-expanded') === 'true') setDrawer(false, main);
      }
    });
    global.addEventListener('resize', function () {
      if (menu.getAttribute('aria-expanded') === 'true' && !menu.getClientRects().length) setDrawer(false, main);
    });
    global.document.getElementById('search-btn').addEventListener('click', CJ.pages.openSearch);
    global.document.addEventListener('keydown', function (e) {
      if (menu.getAttribute('aria-expanded') === 'true') {
        if (e.key === 'Escape') setDrawer(false, menu);
        if (e.key === 'Tab') {
          var controls = sidebar.querySelectorAll('a[href], button');
          var first = controls[0], last = controls[controls.length - 1];
          if (e.shiftKey && global.document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && global.document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); CJ.pages.openSearch(); }
      if (e.key === '/' && !/input|textarea|select/i.test((e.target.tagName || ''))) { e.preventDefault(); CJ.pages.openSearch(); }
    });
  }

  global.addEventListener('DOMContentLoaded', function () {
    store.load();
    buildShell();
    bindChrome();
    CJ.pages.registerAll();
    CJ.router.start(global.document.getElementById('view'));
    global.document.getElementById('app').hidden = false;
    var startup = global.document.getElementById('startup');
    if (startup) startup.remove();
  });
})(window);
