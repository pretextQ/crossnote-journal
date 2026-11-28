(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var siteTitle = 'PretextQ · AI 与跨境电商';

  var NAV = [
    { path: '/', label: '首页', icon: 'home' },
    { path: '/ai', label: 'AI 实操分享', icon: 'book' },
    { path: '/portfolio', label: '作品与关于', icon: 'note' },
    { path: '/courses', label: '学习中心', icon: 'grid', section: '课程与练习' },
    { path: '/glossary', label: '术语词典', icon: 'book' },
    { path: '/compare', label: '对比速查', icon: 'swap' },
    { path: '/practice', label: '练习与复习', icon: 'check' },
    { path: '/calc', label: '利润与定价计算', icon: 'calc', section: '工具' },
    { path: '/sim', label: '模拟订单', icon: 'cart' },
    { path: '/progress', label: '我的学习进度', icon: 'check2', section: '我的记录' },
    { path: '/notes', label: '笔记与回顾', icon: 'note' },
    { path: '/backup', label: '数据与备份', icon: 'data' }
  ];

  var primaryPaths = ['/', '/courses', '/ai', '/portfolio'];
  var publicPaths = ['/', '/ai', '/portfolio'];

  function buildShell() {
    var root = global.document.getElementById('app');
    root.innerHTML = [
      '<header class="masthead" id="masthead">',
      '  <div class="masthead-inner">',
      '    <a class="brand" href="#/" aria-label="PretextQ 首页"><span class="brand-mark" aria-hidden="true">P</span><span class="brand-name">PretextQ</span></a>',
      '    <nav class="primary-nav" id="primary-nav" aria-label="主要导航"></nav>',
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

    global.document.getElementById('primary-nav').innerHTML = primaryPaths.map(function (path) {
      var item = NAV.find(function (entry) { return entry.path === path; });
      var active = cur === path;
      return '<a href="#' + path + '"' +
        (active ? ' class="active" aria-current="' + (route.path === path ? 'page' : 'location') + '"' : '') +
        '>' + item.label + '</a>';
    }).join('');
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
    var title = item ? item.label : '页面不存在';
    if (route.pattern === '/ai/:slug') title = CJ.pages.workTitle(route.params.slug);
    var lessonMeta = route.pattern === '/lesson/:lid' ? findLessonMeta(route.params.lid) : null;
    var moduleMeta = route.pattern === '/module/:mid'
      ? (global.__MODULES || []).find(function (m) { return m.id === route.params.mid; })
      : null;
    if (lessonMeta) title = lessonMeta.lesson.title;
    if (moduleMeta) title = moduleMeta.title;
    global.document.title = key === '/' ? siteTitle : title + ' · PretextQ';
    global.document.getElementById('app').classList.toggle('is-public', publicPaths.indexOf(key) !== -1);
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
  });
})(window);
