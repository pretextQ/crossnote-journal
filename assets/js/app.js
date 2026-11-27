(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var siteTitle = 'PretextQ · AI 与跨境电商';

  var NAV = [
    { path: '/', label: '首页', icon: 'home' },
    { path: '/ai', label: 'AI 实操分享', icon: 'spark' },
    { path: '/portfolio', label: '作品与关于', icon: 'note' },
    { path: '/courses', label: '学习中心', icon: 'grid', section: '课程与练习' },
    { path: '/glossary', label: '术语词典', icon: 'book' },
    { path: '/compare', label: '对比速查', icon: 'swap' },
    { path: '/practice', label: '练习与复习', icon: 'check' },
    { path: '/calc', label: '基础计算', icon: 'calc', section: '工具' },
    { path: '/sim', label: '模拟订单', icon: 'cart' },
    { path: '/progress', label: '我的学习进度', icon: 'check2', section: '我的记录' },
    { path: '/notes', label: '笔记与回顾', icon: 'note' },
    { path: '/backup', label: '数据与备份', icon: 'data' }
  ];

  var CRUMB = {
    '/': ['PretextQ', '首页'],
    '/ai': ['PretextQ', 'AI 实操分享'],
    '/portfolio': ['PretextQ', '作品与关于'],
    '/courses': ['课程与练习', '学习中心'],
    '/glossary': ['课程与练习', '术语词典'],
    '/compare': ['课程与练习', '对比速查'],
    '/practice': ['课程与练习', '练习与复习'],
    '/calc': ['工具', '基础计算'],
    '/sim': ['工具', '模拟订单'],
    '/progress': ['我的记录', '学习进度'],
    '/notes': ['我的记录', '笔记与回顾'],
    '/backup': ['我的记录', '数据与备份']
  };

  function buildShell() {
    var root = global.document.getElementById('app');
    root.innerHTML = [
      '<aside class="sidebar" id="sidebar">',
      '  <a class="brand" href="#/" aria-label="PretextQ 首页"><span class="brand-mark" aria-hidden="true">P</span><span><span class="brand-name">PretextQ</span><span class="brand-sub">AI 与跨境电商</span></span></a>',
      '  <nav class="nav" id="nav" aria-label="站点导航"></nav>',
      '  <div class="sidebar-foot">学习记录保存在本机</div>',
      '</aside>',
      '<div class="drawer-scrim"></div>',
      '<main class="main">',
      '  <header class="topbar">',
      '    <button class="icon-btn menu-btn" id="menu-btn" aria-label="菜单" aria-controls="sidebar" aria-expanded="false">' + icon('menu', 20) + '</button>',
      '    <div class="crumbs" id="crumbs"></div>',
      '    <button class="top-search" id="search-btn" aria-label="搜索站内内容"><span>' + icon('search', 14) + '</span><span>搜索 AI 工作流、课程或工具…</span><kbd>Ctrl</kbd><kbd>K</kbd></button>',
      '    <div class="top-stat" id="top-stat"></div>',
      '  </header>',
      '  <div class="view" id="view"></div>',
      '</main>'
    ].join('\n');
    renderNav();
  }

  function navPath(route) {
    if (route.pattern === '/lesson/:lid' || route.pattern === '/module/:mid') return '/courses';
    if (route.pattern === '/ai/:slug') return '/ai';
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
        '<span class="ico">' + icon(item.icon, 17) + '</span><span>' + item.label + '</span></a>';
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
    var c = CRUMB[key] || CRUMB['/'];
    var title = route.pattern === '/ai/:slug' ? CJ.pages.workTitle(route.params.slug) : c[1];
    var lessonMeta = route.pattern === '/lesson/:lid' ? findLessonMeta(route.params.lid) : null;
    if (lessonMeta) title = lessonMeta.lesson.title;
    global.document.title = key === '/' ? siteTitle : title + ' · PretextQ';
    global.document.getElementById('menu-btn').setAttribute('aria-expanded', 'false');
    var el = global.document.getElementById('crumbs');
    if (el) {
      if (lessonMeta) {
        el.innerHTML = '<b>' + esc(lessonMeta.module.title) + '</b><span>/</span><span>' + esc(lessonMeta.lesson.title) + '</span>';
      } else {
        el.innerHTML = '<b>' + esc(c[0]) + '</b><span>/</span><span>' + esc(c[1]) + '</span>';
      }
    }
    var stat = global.document.getElementById('top-stat');
    stat.hidden = key !== '/courses' && key !== '/progress';
    if (!stat.hidden) {
      var pct = store.overall().pct;
      stat.innerHTML = '<a class="ring sm" href="#/progress" aria-label="学习进度 ' + pct + '%"><span>' + pct + '%</span></a>';
    }
    renderNav();
  }

  function bindChrome() {
    var menu = global.document.getElementById('menu-btn');
    function closeDrawer() {
      global.document.body.classList.remove('drawer-open');
      menu.setAttribute('aria-expanded', 'false');
    }
    menu.addEventListener('click', function () {
      var open = global.document.body.classList.toggle('drawer-open');
      menu.setAttribute('aria-expanded', String(open));
    });
    global.document.querySelector('.drawer-scrim').addEventListener('click', closeDrawer);
    global.document.getElementById('sidebar').addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    global.document.getElementById('search-btn').addEventListener('click', CJ.pages.openSearch);
    global.document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); CJ.pages.openSearch(); }
      if (e.key === '/' && !/input|textarea|select/i.test((e.target.tagName || ''))) { e.preventDefault(); CJ.pages.openSearch(); }
    });
  }

  CJ.onRoute = function (route) { renderChrome(); };

  global.addEventListener('DOMContentLoaded', function () {
    store.load();
    buildShell();
    bindChrome();
    CJ.pages.registerAll();
    CJ.router.start(global.document.getElementById('view'));
    renderChrome();
  });
})(window);