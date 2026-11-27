(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;

  var NAV = [
    { path: '/', label: '学习概览', icon: 'home' },
    { path: '/courses', label: '学习中心', icon: 'grid', badge: 'modules' },
    { path: '/glossary', label: '术语词典', icon: 'book' },
    { path: '/compare', label: '对比速查', icon: 'swap' },
    { path: '/practice', label: '练习与复习', icon: 'check' },
    { path: '/calc', label: '基础计算', icon: 'calc' },
    { path: '/sim', label: '模拟订单', icon: 'cart' },
    { path: '/notes', label: '笔记与回顾', icon: 'note' },
    { path: '/backup', label: '数据与备份', icon: 'data' }
  ];

  var CRUMB = {
    '/': ['Learning Studio', '学习概览'],
    '/courses': ['Learning Studio', '学习中心'],
    '/glossary': ['Reference', '术语词典'],
    '/compare': ['Reference', '对比速查'],
    '/practice': ['Practice', '练习与复习'],
    '/calc': ['Tools', '基础计算'],
    '/sim': ['Tools', '模拟订单'],
    '/notes': ['Journal', '笔记与回顾'],
    '/backup': ['Journal', '数据与备份']
  };

  function buildShell() {
    var root = global.document.getElementById('app');
    var st = store.state;
    root.innerHTML = [
      '<aside class="sidebar" id="sidebar">',
      '  <div class="brand"><div class="brand-mark">J</div><div><div class="brand-name">Jade</div><div class="brand-sub">Cross-border Journal</div></div></div>',
      '  <div class="who"><div class="who-avatar">J</div><div><div class="who-name">' + esc(st.profile.name) + '</div><div class="who-meta">' + esc(st.profile.goal) + '</div></div></div>',
      '  <nav class="nav" id="nav"><div class="nav-label">学习与练习</div></nav>',
      '  <div class="sidebar-foot"><span>静态部署 · 数据存本地</span><span id="foot-ver">v1</span></div>',
      '</aside>',
      '<div class="drawer-scrim"></div>',
      '<main class="main">',
      '  <header class="topbar">',
      '    <button class="icon-btn menu-btn" id="menu-btn" aria-label="菜单">' + icon('menu', 20) + '</button>',
      '    <div class="crumbs" id="crumbs"></div>',
      '    <button class="top-search" id="search-btn"><span>' + icon('search', 14) + '</span><span>搜索课程、术语或题目…</span><kbd>Ctrl</kbd><kbd>K</kbd></button>',
      '    <div class="top-stat" id="top-stat"></div>',
      '  </header>',
      '  <div class="view" id="view"></div>',
      '</main>'
    ].join('\n');
    renderNav();
  }

  function renderNav() {
    var nav = global.document.getElementById('nav');
    if (!nav) return;
    var cur = (CJ.router.current || {}).path || '/';
    var mods = global.__MODULES || [];
    var html = '<div class="nav-label">学习与练习</div>';
    NAV.forEach(function (item) {
      if (item.path === '/glossary') html += '<div class="nav-label">参考资料</div>';
      if (item.path === '/practice') html += '<div class="nav-label">练习</div>';
      if (item.path === '/calc') html += '<div class="nav-label">工具与记录</div>';
      var active = cur === item.path || (item.path !== '/' && cur.indexOf(item.path) === 0);
      var badge = '';
      if (item.badge === 'modules') badge = '<span class="badge">' + mods.length + '</span>';
      html += '<a class="nav-item' + (active ? ' active' : '') + '" href="#' + item.path + '" data-nav>' +
        '<span class="ico">' + icon(item.icon, 17) + '</span><span>' + item.label + '</span>' + badge + '</a>';
    });
    nav.innerHTML = html;
  }

  function renderChrome() {
    var cur = (CJ.router.current || {}).path || '/';
    var key = cur;
    if (key.indexOf('/lesson/') === 0 || key.indexOf('/module/') === 0) key = '/courses';
    var c = CRUMB[key] || ['Learning Studio', '学习中心'];
    var el = global.document.getElementById('crumbs');
    if (el) el.innerHTML = '<b>' + esc(c[0]) + '</b><span>/</span><span>' + esc(c[1]) + '</span>';
    var ov = store.overall();
    var stat = global.document.getElementById('top-stat');
    if (stat) stat.innerHTML = '<span class="ring sm" style="--p:' + ov.pct + '"><span>' + ov.pct + '%</span></span>';
    renderNav();
  }

  function bindChrome() {
    global.document.getElementById('menu-btn').addEventListener('click', function () {
      global.document.body.classList.toggle('drawer-open');
    });
    global.document.querySelector('.drawer-scrim').addEventListener('click', function () {
      global.document.body.classList.remove('drawer-open');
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
