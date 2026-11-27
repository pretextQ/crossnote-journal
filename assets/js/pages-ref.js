(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  function glossary() { return global.__GLOSSARY || []; }
  function compare() { return global.__COMPARE || []; }
  function quizBank() { return global.__QUIZ || []; }

  /* ============ 术语词典 ============ */
  P.glossary = function (params, query) {
    var all = glossary();
    var tags = ['全部'].concat(Array.from(new Set(all.map(function (g) { return g.tag; }).filter(Boolean))));
    var activeTag = query.tag || '全部';
    var q = (query.q || '').trim();
    var html = '<div class="eyebrow">Reference</div><h1 style="margin:8px 0 8px">术语词典</h1>';
    html += '<p class="lead">跨境电商绕不开的 ' + all.length + ' 个词。看不懂名词就谈不了生意，先把这张表过一遍。</p>';
    html += '<div class="gsearch" style="margin-top:20px">';
    html += '<input class="input" id="gq" placeholder="搜索术语、英文或释义…" value="' + esc(q) + '">';
    html += '<div class="row wrap">';
    tags.forEach(function (t) {
      html += '<a class="chip' + (t === activeTag ? ' on' : '') + '" href="#/glossary?tag=' + encodeURIComponent(t) + '">' + esc(t) + '</a>';
    });
    html += '</div></div>';
    html += '<div id="glist" class="glist"></div>';
    html += '<div class="empty" id="gempty" style="display:none"><div class="big">·</div><p>没有匹配的词条。</p></div>';
    return html;
  };

  P.bindGlossary = function (root) {
    var route = CJ.router.current;
    var activeTag = route.query.tag || '全部';
    var listEl = root.querySelector('#glist');
    var emptyEl = root.querySelector('#gempty');
    var input = root.querySelector('#gq');
    var all = glossary();

    function paint() {
      var q = (input.value || '').trim().toLowerCase();
      var rows = all.filter(function (g) {
        var okTag = activeTag === '全部' || g.tag === activeTag;
        var okQ = !q || (g.term || '').toLowerCase().indexOf(q) >= 0 || (g.en || '').toLowerCase().indexOf(q) >= 0 || (g.def || '').toLowerCase().indexOf(q) >= 0;
        return okTag && okQ;
      });
      listEl.innerHTML = rows.map(function (g) {
        return '<div class="gitem"><div class="spread"><span class="term">' + esc(g.term) + '</span>' +
          (g.tag ? '<span class="tag">' + esc(g.tag) + '</span>' : '') + '</div>' +
          (g.en ? '<div class="en">' + esc(g.en) + '</div>' : '') +
          '<div class="def">' + esc(g.def) + '</div></div>';
      }).join('');
      emptyEl.style.display = rows.length ? 'none' : 'block';
    }
    paint();
    input.addEventListener('input', paint);
  };

  /* ============ 对比速查 ============ */
  P.compare = function (params, query) {
    var groups = compare();
    var active = query.id || (groups[0] && groups[0].id);
    var html = '<div class="eyebrow">Reference</div><h1 style="margin:8px 0 8px">对比速查</h1>';
    html += '<p class="lead">几组高频的对比表：平台怎么选、物流怎么配、广告怎么投、怎么定价、怎么收钱。表格会随市场变化，数字以官方最新为准。</p>';
    html += '<div class="ctabs" style="margin-top:22px">';
    groups.forEach(function (g) {
      html += '<a class="ctab' + (g.id === active ? ' on' : '') + '" href="#/compare?id=' + encodeURIComponent(g.id) + '">' + esc(g.title) + '</a>';
    });
    html += '</div>';
    var g = groups.filter(function (x) { return x.id === active; })[0] || groups[0];
    if (!g) return html + '<div class="empty"><div class="big">·</div><p>还没有对比数据。</p></div>';
    html += '<p class="muted" style="font-size:12.5px;margin-bottom:12px">' + esc(g.desc) + '</p>';
    html += '<div style="overflow:auto"><table class="ctable"><thead><tr>' + g.head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    g.rows.forEach(function (r) {
      html += '<tr>' + r.map(function (c, i) { return i === 0 ? '<td><b>' + esc(c) + '</b></td>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
    });
    html += '</tbody></table></div>';
    return html;
  };

  /* ============ 全局搜索 ============ */
  P.openSearch = function () {
    var body = '<input class="search-box" id="q" aria-label="搜索站内内容" placeholder="搜 AI 工作流、课程、术语或工具…" autocomplete="off">' +
      '<div id="results" style="margin-top:12px;max-height:52vh;overflow:auto"></div>';
    var box = ui.modal({ eyebrow: 'Search', title: '搜索', body: body });
    var input = box.querySelector('#q');
    var resultsEl = box.querySelector('#results');
    input.focus();

    var idx = buildIndex();
    function paint() {
      var q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = '<p class="muted" style="font-size:12px">试试「提示词」「选品」「ACOS」「毛利」…　按 Esc 关闭</p>';
        return;
      }
      var hits = idx.filter(function (it) { return (it.text || '').toLowerCase().indexOf(q) >= 0; }).slice(0, 30);
      if (!hits.length) { resultsEl.innerHTML = '<p class="muted" style="font-size:12.5px">没有找到，换个词试试。</p>'; return; }
      resultsEl.innerHTML = hits.map(function (it, i) {
        return '<a class="sr" href="' + it.href + '" data-sr><span class="t">' + esc(it.title) + '</span><span class="d">' + esc(it.kind) + ' · ' + esc(it.desc || '') + '</span></a>';
      }).join('');
      ui.qsa('[data-sr]', resultsEl).forEach(function (a) { a.addEventListener('click', function () { ui.closeModal(); }); });
    }
    paint();
    input.addEventListener('input', paint);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var first = resultsEl.querySelector('[data-sr]'); if (first) { global.location.hash = first.getAttribute('href'); ui.closeModal(); } }
    });
  };

  function buildIndex() {
    var out = [];
    (global.__AI_WORKFLOWS || []).forEach(function (work) {
      out.push({ title: work.title, kind: 'AI 实操', desc: work.summary, href: '#/ai/' + work.id,
        text: [work.title, work.category, work.summary, work.scenario, work.input, work.prompt, work.example, 'AI 工作流 提示词'].join(' ') });
    });
    out.push({ title: '关于 PretextQ 与项目作品', kind: '作品', desc: '跨境电商网站、项目源码与求职方向', href: '#/portfolio',
      text: 'PretextQ 作品 项目 作品集 求职 招聘 GitHub 关于' });
    (global.__MODULES || []).forEach(function (m) {
      out.push({ title: m.title, kind: '模块', desc: m.subtitle, href: '#/module/' + m.id, text: [m.title, m.subtitle, m.intro, (m.outcomes || []).join(' ')].join(' ') });
      (m.lessons || []).forEach(function (l) {
        var bodyText = (l.sections || []).map(function (s) {
          return [s.text, (s.items || []).map(function (x) { return typeof x === 'string' ? x : (x.title + ' ' + x.text); }).join(' '), (s.rows || []).map(function (r) { return r.join(' '); }).join(' ')].join(' ');
        }).join(' ');
        out.push({ title: l.title, kind: '课时', desc: l.summary, href: '#/lesson/' + l.id, text: [l.title, l.summary, (l.keyPoints || []).join(' '), bodyText].join(' ') });
      });
    });
    glossary().forEach(function (g) {
      out.push({ title: g.term, kind: '术语', desc: g.def, href: '#/glossary?q=' + encodeURIComponent(g.term), text: [g.term, g.en, g.def].join(' ') });
    });
    quizBank().forEach(function (q, i) {
      out.push({ title: q.q.slice(0, 40) + '…', kind: '题目', desc: q.explain || '', href: '#/practice?module=' + (q.moduleId || ''), text: [q.q, (q.options || []).join(' '), q.explain || ''].join(' ') });
    });
    [['/calc', '基础计算器', '净利率与定价测算'], ['/sim', '模拟订单', '六步走完一笔跨境订单'], ['/practice', '练习与复习', '刷题与错题本'], ['/progress', '我的学习进度', '本机课时完成情况'], ['/notes', '笔记与回顾', '我的笔记'], ['/backup', '数据与备份', '导出与导入']].forEach(function (x) {
      out.push({ title: x[1], kind: '工具', desc: x[2], href: '#' + x[0], text: x.join(' ') });
    });
    return out;
  }
})(window);