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
  var STAGES = [
    { n: 1, key: '核心', title: '面试必备 43 词', en: 'CORE 43',
      desc: '面试官真正会问的那批词：指标、广告、Listing、成本与库存。这一层能张嘴就来，专业面基本就稳了。' },
    { n: 2, key: '基础', title: '入门还要补的名词', en: 'FOUNDATION',
      desc: '把生意认全：谁在付钱、货怎么走、钱怎么分。这一层是理解整条链路的地基。' },
    { n: 3, key: '进阶', title: '开始自己做判断', en: 'JUDGEMENT',
      desc: '开始做决策：选品、定价、投放、库存与合规，每个词背后都是一笔账或一条红线。' },
    { n: 4, key: '实战', title: '守住不出事', en: 'DEFENCE',
      desc: '把风险管住：账号绩效、侵权、认证、纠纷与资金安全，这些词平时用不上，出事时最贵。' }
  ];
  var TAG_ORDER = ['商品', '平台', '选品', '广告', '物流', '结算', '合规', '客服'];

  function stageOf(n) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].n === n) return STAGES[i];
    return STAGES[0];
  }
  function groupByTag(list) {
    var out = {};
    list.forEach(function (g) {
      var t = g.tag || '其他';
      (out[t] = out[t] || []).push(g);
    });
    return out;
  }
  function orderedTags(map) {
    var keys = Object.keys(map);
    keys.sort(function (a, b) {
      var ia = TAG_ORDER.indexOf(a), ib = TAG_ORDER.indexOf(b);
      if (ia < 0) ia = 99;
      if (ib < 0) ib = 99;
      return ia - ib || a.localeCompare(b, 'zh');
    });
    return keys;
  }
  function itemHTML(g, showStage) {
    return '<div class="gitem">' +
      '<div class="spread"><span class="term">' + esc(g.term) + '</span>' +
      '<span class="tag">' + esc(showStage ? stageOf(g.level || 1).key : (g.tag || '')) + '</span></div>' +
      (g.en ? '<div class="en">' + esc(g.en) + '</div>' : '') +
      '<div class="def">' + esc(g.def) + '</div></div>';
  }

  P.glossary = function (params, query) {
    var all = glossary();
    var stage = parseInt(query.stage, 10) || 1;
    var activeTag = query.tag || '全部';
    var q = (query.q || '').trim();
    var counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    all.forEach(function (g) { counts[g.level || 1] = (counts[g.level || 1] || 0) + 1; });

    var html = '<div class="eyebrow">Reference</div><h1 style="margin:8px 0 8px">术语词典</h1>';
    html += '<p class="lead">第一层是面试必备的 43 个核心词，先把这层啃透；其余按「入门 → 进阶 → 实战」排在下三层，需要时再往下翻。共 ' + all.length + ' 个词。</p>';

    html += '<div class="gstage">';
    STAGES.forEach(function (s) {
      var on = s.n === stage && !q;
      html += '<a class="gstage-card' + (on ? ' on' : '') + '" href="#/glossary?stage=' + s.n + '">' +
        '<div class="gstage-top"><span class="gstage-num">0' + s.n + '</span><span class="gstage-title">' + esc(s.title) + '</span></div>' +
        '<div class="gstage-meta">' + s.key + '　' + counts[s.n] + ' 个词</div>' +
        '<div class="gstage-bar"><i style="width:' + Math.round(counts[s.n] / all.length * 100) + '%"></i></div>' +
        '<p class="gstage-desc">' + esc(s.desc) + '</p></a>';
    });
    html += '</div>';

    var scoped = all.filter(function (g) { return (g.level || 1) === stage; });
    var tagPool = q ? all : scoped;
    var tagKeys = Array.from(new Set(tagPool.map(function (g) { return g.tag; }).filter(Boolean)));
    tagKeys.sort(function (a, b) {
      var ia = TAG_ORDER.indexOf(a), ib = TAG_ORDER.indexOf(b);
      if (ia < 0) ia = 99;
      if (ib < 0) ib = 99;
      return ia - ib;
    });
    var tags = ['全部'].concat(tagKeys);

    html += '<div class="gsearch" style="margin-top:18px">';
    html += '<input class="input" id="gq" placeholder="搜索术语、英文或释义，四层一起找…" value="' + esc(q) + '">';
    html += '<div class="row wrap">';
    tags.forEach(function (t) {
      var href = '#/glossary?stage=' + stage + (t === '全部' ? '' : '&tag=' + encodeURIComponent(t));
      html += '<a class="chip' + (t === activeTag ? ' on' : '') + '" href="' + href + '">' + esc(t) + '</a>';
    });
    html += '</div></div>';

    html += '<div id="glist"></div>';
    html += '<div class="empty" id="gempty" style="display:none"><div class="big">·</div><p>没有匹配的词条。</p></div>';

    // 上下层导航
    var prev = stage > 1 ? STAGES[stage - 2] : null;
    var next = stage < STAGES.length ? STAGES[stage] : null;
    if (!q) {
      html += '<div class="gnav">';
      html += prev ? '<a class="btn sm" href="#/glossary?stage=' + prev.n + '">← 第' + prev.n + '层 · ' + esc(prev.title) + '</a>' : '<span></span>';
      html += next ? '<a class="btn sm primary" href="#/glossary?stage=' + next.n + '">第' + next.n + '层 · ' + esc(next.title) + ' →</a>' : '<span></span>';
      html += '</div>';
    }
    return html;
  };

  P.bindGlossary = function (root) {
    var route = CJ.router.current;
    var stage = parseInt(route.query.stage, 10) || 1;
    var activeTag = route.query.tag || '全部';
    var listEl = root.querySelector('#glist');
    var emptyEl = root.querySelector('#gempty');
    var input = root.querySelector('#gq');
    var all = glossary();

    function matchQuery(g, q) {
      return !q ||
        (g.term || '').toLowerCase().indexOf(q) >= 0 ||
        (g.en || '').toLowerCase().indexOf(q) >= 0 ||
        (g.def || '').toLowerCase().indexOf(q) >= 0;
    }

    function paint() {
      var q = (input.value || '').trim().toLowerCase();
      var pieces = [];
      var shown = 0;

      if (q) {
        // 搜索：跨四层，按层分组
        var hit = all.filter(function (g) { return matchQuery(g, q); });
        if (activeTag !== '全部') hit = hit.filter(function (g) { return g.tag === activeTag; });
        shown = hit.length;
        if (hit.length) {
          pieces.push('<p class="gsec-note">匹配 ' + hit.length + ' 条，按层级排列。</p>');
          STAGES.forEach(function (s) {
            var inStage = hit.filter(function (g) { return (g.level || 1) === s.n; });
            if (!inStage.length) return;
            pieces.push('<section class="gsec"><div class="gsec-head"><h2>第' + s.n + '层 · ' + esc(s.title) + '</h2>' +
              '<span class="gsec-meta">' + s.key + '　' + inStage.length + ' 条</span></div>' +
              '<div class="glist">' + inStage.map(function (g) { return itemHTML(g, true); }).join('') + '</div></section>');
          });
        }
      } else {
        var scoped = all.filter(function (g) { return (g.level || 1) === stage; });
        if (activeTag !== '全部') scoped = scoped.filter(function (g) { return g.tag === activeTag; });
        shown = scoped.length;
        var s = stageOf(stage);
        pieces.push('<section class="gsec"><div class="gsec-head"><h2>第' + s.n + '层 · ' + esc(s.title) + '</h2>' +
          '<span class="gsec-meta">' + s.en + '　' + scoped.length + ' 个词</span></div>' +
          (activeTag === '全部' ? '<p class="gsec-note">' + esc(s.desc) + '</p>' : '') +
          '</section>');
        var map = groupByTag(scoped);
        var keys = orderedTags(map);
        if (!keys.length) {
          pieces.push('');
        } else {
          keys.forEach(function (t) {
            pieces.push('<div class="gsub" style="margin-top:16px">' +
              '<div class="gsub-head" style="display:flex;align-items:baseline;gap:8px;margin-bottom:8px">' +
              '<span style="font-family:var(--serif);font-size:14px;font-weight:600">' + esc(t) + '</span>' +
              '<span style="font-size:11px;color:var(--ink-3);letter-spacing:.04em">' + map[t].length + ' 个</span></div>' +
              '<div class="glist">' + map[t].map(function (g) { return itemHTML(g, false); }).join('') + '</div></div>');
          });
        }
      }

      listEl.innerHTML = pieces.join('');
      emptyEl.style.display = shown ? 'none' : 'block';
    }
    var navEl = root.querySelector('.gnav');
    function syncNav() {
      if (!navEl) return;
      navEl.style.display = (input.value || '').trim() ? 'none' : '';
    }
    var rawPaint = paint;
    paint = function () { rawPaint(); syncNav(); };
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