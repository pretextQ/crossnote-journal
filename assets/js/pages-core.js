(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  function mods() { return global.__MODULES || []; }
  function findModule(id) { return mods().filter(function (m) { return m.id === id; })[0]; }
  function findLesson(lessonId) {
    var out = null;
    mods().forEach(function (m) {
      (m.lessons || []).forEach(function (l) { if (l.id === lessonId) out = { module: m, lesson: l }; });
    });
    return out;
  }
  function totalLessons() { var n = 0; mods().forEach(function (m) { n += (m.lessons || []).length; }); return n; }

  /* ================= 首页 / 概览 ================= */
  P.home = function () {
    var ov = store.overall();
    var qs = store.quizStats();
    var st = store.state;
    var next = store.nextLesson();
    var modules = mods();
    var doneToday = Object.keys(st.lessons).filter(function (k) {
      var d = new Date(st.lessons[k].at);
      var t = new Date();
      return d.toDateString() === t.toDateString();
    }).length;

    var html = '<section class="hero">';
    html += '<div class="hero-main"><div class="eyebrow">Your quiet learning space</div>';
    html += '<h1>跨境电商，<br>从看懂一笔订单开始。</h1>';
    html += '<p class="lead">九个模块，二十七个课时。不追热点、不承诺收益，只把跨境出口这门生意拆成能看懂、能算清、能动手的部分。</p>';
    html += '<div class="hero-actions">';
    if (next) {
      html += '<a class="btn primary" href="#/lesson/' + next.lesson.id + '">' + (ov.done ? '再读一课' : '继续学习') + ' ' + icon('arrow', 15) + '</a>';
    }
    html += '<a class="btn" href="#/courses">浏览全部模块</a>';
    html += '<a class="btn ghost" href="#/sim">试试模拟订单</a>';
    html += '</div>';
    if (next) html += '<p class="muted" style="margin-top:14px;font-size:12px">下一课：<b>' + esc(next.module.title) + '</b> · ' + esc(next.lesson.title) + '</p>';
    html += '</div>';

    html += '<aside class="hero-panel">';
    html += '<div class="kicker">学习进度</div>';
    html += '<div class="row" style="gap:16px"><div class="ring" style="--p:' + ov.pct + '"><span>' + ov.pct + '%</span></div>';
    html += '<div><div style="font-family:var(--serif);font-size:19px">' + ov.done + ' / ' + ov.total + ' 课时</div>' +
      '<div class="muted" style="font-size:11.5px">已完成课时</div></div></div>';
    html += '<div style="border-top:1px dashed var(--line);padding-top:12px;display:flex;flex-direction:column;gap:9px">';
    html += '<div class="stat-row"><span class="stat-lbl">连续学习</span><span class="stat-num">' + (st.meta.streak || 0) + '</span></div>';
    html += '<div class="stat-row"><span class="stat-lbl">今日完成</span><span class="stat-num">' + doneToday + '</span></div>';
    html += '<div class="stat-row"><span class="stat-lbl">答题正确率</span><span class="stat-num">' + (qs.attempts ? qs.accuracy + '%' : '—') + '</span></div>';
    html += '<div class="stat-row"><span class="stat-lbl">待复习错题</span><span class="stat-num">' + qs.wrong + '</span></div>';
    html += '</div></aside></section>';

    html += '<div class="section-head"><div><h2>从这里开始</h2><div class="hint">按 01 → 09 的顺序读，也可以直接挑一个模块</div></div>' +
      '<a class="btn sm" href="#/courses">全部 ' + modules.length + ' 个模块 →</a></div>';
    html += '<div class="modules">';
    modules.slice(0, 6).forEach(function (m) { html += cardHTML(m); });
    html += '</div>';

    html += '<div class="section-head"><div><h2>本周可以做的一件事</h2><div class="hint">不读也能做，做了再看更懂</div></div></div>';
    html += '<div class="cols-3">';
    html += '<a class="card" style="padding:18px" href="#/calc"><div class="tag sage">工具</div><h3 style="margin:10px 0 6px">算一遍你的真实毛利</h3><p class="muted" style="font-size:12.5px;margin:0">把售价、采购价、头程、佣金、配送费填进去，看看还剩多少。</p></a>';
    html += '<a class="card" style="padding:18px" href="#/glossary"><div class="tag blue">参考</div><h3 style="margin:10px 0 6px">先认识 60 个词</h3><p class="muted" style="font-size:12.5px;margin:0">ACOS、FBA、变体、清关…看不懂名词就没法谈生意。</p></a>';
    html += '<a class="card" style="padding:18px" href="#/sim"><div class="tag clay">演练</div><h3 style="margin:10px 0 6px">走一遍模拟订单</h3><p class="muted" style="font-size:12.5px;margin:0">从询盘到售后，六个节点做选择，看结果怎么变。</p></a>';
    html += '</div>';
    html += '<p class="muted" style="margin-top:30px;font-size:11.5px">本站为纯静态站点，所有学习记录只保存在你自己的浏览器本地。</p>';
    return html;
  };

  function cardHTML(m) {
    var s = store.moduleStats(m);
    var levelTag = m.level === '入门' ? 'sage' : (m.level === '进阶' ? 'blue' : 'clay');
    var h = '<a class="mcard' + (s.pct === 100 ? ' mcard-done' : '') + '" href="#/module/' + m.id + '">';
    h += '<div class="ribbon" style="width:' + s.pct + '%"></div>';
    h += '<div class="mcard-top"><span class="mcard-no">' + esc(m.no) + '</span><span class="tag ' + levelTag + '">' + esc(m.level) + '</span></div>';
    h += '<h3>' + esc(m.title) + '</h3>';
    h += '<p class="desc">' + esc(m.subtitle) + '</p>';
    h += '<div class="mcard-meta"><span>' + (m.lessons || []).length + ' 节课 · 约 ' + m.minutes + ' 分钟</span><span class="go">' + (s.done ? '继续' : '去学习') + ' ' + icon('arrow', 13) + '</span></div>';
    h += '<div class="mcard-foot"><div class="prog"><span>' + s.done + '/' + s.total + '</span><span class="bar"><i style="width:' + s.pct + '%"></i></span></div>' +
      '<span>' + (s.pct === 100 ? '已完成' : s.pct > 0 ? '进行中' : '未开始') + '</span></div>';
    h += '</a>';
    return h;
  }

  /* ================= 学习中心 ================= */
  P.courses = function (params, query) {
    var level = query.level || 'all';
    var list = mods();
    var levels = ['all', '入门', '进阶', '实战'];
    var ov = store.overall();
    var html = '<div class="eyebrow">Learning studio</div><h1 style="margin:8px 0 8px">学习中心</h1>';
    html += '<p class="lead">课程按「看懂 → 会做 → 算清」的顺序编排。每个模块三节课，每节课十五分钟，读完能马上落到自己的店铺上。</p>';
    html += '<div class="filters" style="margin-top:22px">';
    levels.forEach(function (lv) {
      var on = lv === level;
      html += '<a class="chip' + (on ? ' on' : '') + '" href="#/courses' + (lv === 'all' ? '' : '?level=' + encodeURIComponent(lv)) + '">' + (lv === 'all' ? '全部' : lv) + '</a>';
    });
    html += '<span class="muted" style="margin-left:auto;font-size:12px">' + ov.done + '/' + ov.total + ' 课时已完成</span>';
    html += '</div>';
    var shown = list.filter(function (m) { return level === 'all' || m.level === level; });
    html += '<div class="modules">';
    shown.forEach(function (m) { html += cardHTML(m); });
    html += '</div>';
    if (!shown.length) html += '<div class="empty"><div class="big">·</div><p>这个难度还没有模块。</p></div>';
    return html;
  };

  /* ================= 模块详情 ================= */
  P.module = function (params) {
    var m = findModule(params.mid);
    if (!m) return '<div class="empty"><div class="big">·</div><p>找不到这个模块。</p></div>';
    var s = store.moduleStats(m);
    var idx = mods().indexOf(m);
    var prev = mods()[idx - 1], nextM = mods()[idx + 1];
    var html = '<div class="eyebrow">Module ' + esc(m.no) + (m.en ? ' · ' + esc(m.en) : '') + '</div>';
    html += '<h1 style="margin:9px 0 10px">' + esc(m.title) + '</h1>';
    html += '<p class="lead">' + esc(m.intro) + '</p>';
    html += '<div class="row wrap" style="margin:16px 0 4px"><span class="tag sage">' + esc(m.level) + '</span>' +
      '<span class="tag">' + (m.lessons || []).length + ' 节课</span><span class="tag">约 ' + m.minutes + ' 分钟</span>' +
      '<span class="tag">进度 ' + s.done + '/' + s.total + '</span></div>';
    html += '<div class="bar" style="margin:14px 0 26px;max-width:320px"><i style="width:' + s.pct + '%"></i></div>';

    html += '<div class="cols-2" style="align-items:start">';
    html += '<div><h2 style="font-size:16px;margin-bottom:10px">学完你能</h2><ul class="kp" style="font-size:13px">';
    (m.outcomes || []).forEach(function (o) { html += '<li>' + esc(o) + '</li>'; });
    html += '</ul></div>';
    html += '<div><h2 style="font-size:16px;margin-bottom:10px">课时</h2><div style="display:flex;flex-direction:column;gap:8px">';
    (m.lessons || []).forEach(function (l, i) {
      var done = store.isDone(l.id);
      html += '<a class="card" style="padding:12px 14px;display:flex;gap:12px;align-items:center" href="#/lesson/' + l.id + '">';
      html += '<span class="' + (done ? 'tag sage' : 'tag') + '" style="font-family:var(--mono)">' + (done ? '✓' : String(i + 1).padStart(2, '0')) + '</span>';
      html += '<span style="flex:1"><b style="font-size:13.5px;font-weight:600">' + esc(l.title) + '</b>';
      html += '<span class="muted" style="display:block;font-size:11.5px">' + l.minutes + ' 分钟 · ' + esc(l.summary) + '</span></span>';
      html += '<span class="muted">' + icon('chev', 14) + '</span></a>';
    });
    html += '</div></div></div>';

    html += '<div class="divider" style="margin:28px 0"></div>';
    html += '<div class="spread">';
    html += prev ? '<a class="btn sm" href="#/module/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>';
    html += nextM ? '<a class="btn sm" href="#/module/' + nextM.id + '">' + esc(nextM.title) + ' →</a>' : '<span></span>';
    html += '</div>';
    return html;
  };

  /* ================= 课时阅读 ================= */
  function sectionHTML(sec, idx) {
    switch (sec.type) {
      case 'p': return '<p>' + esc(sec.text) + '</p>';
      case 'h': return '<h3 id="sec-' + idx + '">' + esc(sec.text) + '</h3>';
      case 'list': {
        var tag = sec.ordered ? 'ol' : 'ul';
        var inner = (sec.items || []).map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('');
        return '<' + tag + '>' + inner + '</' + tag + '>';
      }
      case 'table': {
        var cap = sec.caption ? '<caption>' + esc(sec.caption) + '</caption>' : '';
        var head = '<thead><tr>' + (sec.head || []).map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead>';
        var body = '<tbody>' + (sec.rows || []).map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody>';
        return '<table>' + cap + head + body + '</table>';
      }
      case 'callout': {
        var tone = sec.tone || 'tip';
        var label = { tip: '提示', warn: '注意', note: '备注', quote: '记一句' }[tone] || '提示';
        return '<div class="callout ' + tone + '"><div class="ct">' + icon(tone === 'warn' ? 'close' : 'spark', 13) + esc(sec.title || label) + '</div>' + esc(sec.text) + '</div>';
      }
      case 'steps': {
        var items = (sec.items || []).map(function (it) {
          return '<li><b>' + esc(it.title) + '</b><span>' + esc(it.text) + '</span></li>';
        }).join('');
        return '<ol class="steps">' + items + '</ol>';
      }
      default: return '';
    }
  }

  P.lesson = function (params) {
    var found = findLesson(params.lid);
    if (!found) return '<div class="empty"><div class="big">·</div><p>找不到这一课。</p></div>';
    var m = found.module, l = found.lesson;
    var mids = (m.lessons || []).map(function (x) { return x.id; });
    var li = mids.indexOf(l.id);
    var prev = li > 0 ? (m.lessons || [])[li - 1] : null;
    var nextInModule = li < (m.lessons || []).length - 1 ? (m.lessons || [])[li + 1] : null;
    var nextModule = mods()[mods().indexOf(m) + 1];
    var done = store.isDone(l.id);
    var notes = store.notesOf(l.id);

    var body = (l.sections || []).map(sectionHTML).join('');

    var h = '<div class="reader"><article>';
    h += '<div class="lesson-head"><a class="eyebrow" href="#/module/' + m.id + '">Module ' + esc(m.no) + ' · ' + esc(m.title) + '</a>';
    h += '<h1>' + esc(l.title) + '</h1>';
    h += '<p class="muted" style="font-size:13px;margin:0">' + esc(l.summary) + ' · 约 ' + l.minutes + ' 分钟</p></div>';
    h += '<div class="lesson-body" id="lesson-body">' + body + '</div>';

    h += '<div class="lesson-foot">';
    h += '<div class="row wrap">';
    h += '<button class="btn ' + (done ? 'sage' : 'primary') + '" id="btn-done">' + icon('check2', 15) + (done ? '已完成，点击撤销' : '标记本课已学完') + '</button>';
    h += '<button class="btn ghost sm" id="btn-note">' + icon('note', 14) + '写一条笔记</button>';
    h += '</div>';
    h += '<div class="row">';
    if (prev) h += '<a class="btn sm ghost" href="#/lesson/' + prev.id + '">← 上一课</a>';
    if (nextInModule) h += '<a class="btn sm" href="#/lesson/' + nextInModule.id + '">下一课 →</a>';
    else if (nextModule) h += '<a class="btn sm" href="#/module/' + nextModule.id + '">进入模块 ' + esc(nextModule.no) + ' →</a>';
    h += '</div></div>';

    if (notes.length) {
      h += '<div style="margin-top:22px"><h3 style="font-size:14px;margin-bottom:10px">本课笔记</h3>';
      notes.forEach(function (n) {
        h += '<div class="note-item"><div class="nh"><span class="muted" style="font-size:11px">' + ui.relTime(n.createdAt) + '</span>' +
          '<button class="icon-btn" data-del-note="' + n.id + '" aria-label="删除">' + icon('trash', 14) + '</button></div>' +
          '<div class="txt">' + esc(n.text) + '</div></div>';
      });
      h += '</div>';
    }
    h += '</article>';

    h += '<aside class="rail">';
    h += '<div class="rail-card"><h4>本课要点</h4><ul class="kp">' + (l.keyPoints || []).map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>';
    var heads = (l.sections || []).map(function (s, i) { return s.type === 'h' ? { t: s.text, i: i } : null; }).filter(Boolean);
    if (heads.length) {
      h += '<div class="rail-card"><h4>目录</h4><ul class="toc" id="toc">' + heads.map(function (x, i) {
        return '<li data-goto="sec-' + x.i + '"><span class="n">' + String(i + 1).padStart(2, '0') + '</span><span>' + esc(x.t) + '</span></li>';
      }).join('') + '</ul></div>';
    }
    h += '<div class="rail-card" style="background:var(--sage-soft);border-color:rgba(111,129,83,.2)">';
    h += '<h4 style="color:#4b5a35">读完做一遍</h4><p style="font-size:12.5px;margin:0 0 10px;color:#4b5a35">用 5 道题确认自己真的看懂了。</p>';
    h += '<a class="btn sm sage" href="#/practice?module=' + m.id + '">去做题</a></div>';
    h += '</aside></div>';
    return h;
  };

  P.bindLesson = function (root) {
    var route = CJ.router.current;
    var found = findLesson(route.params.lid);
    if (!found) return;
    var lid = found.lesson.id;
    var btn = root.querySelector('#btn-done');
    if (btn) btn.addEventListener('click', function () {
      var nowDone = store.toggleDone(lid);
      ui.toast(nowDone ? '已标记完成 · 继续保持' : '已撤销完成标记');
      CJ.router.render();
    });
    var nb = root.querySelector('#btn-note');
    if (nb) nb.addEventListener('click', function () {
      var body = '<p class="muted" style="font-size:12.5px;margin:0 0 12px">笔记只存在本机浏览器，导出备份时才离开设备。</p>' +
        '<textarea class="input" id="note-text" placeholder="写下你的理解、疑问，或要落地的动作…"></textarea>' +
        '<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" id="note-save">保存笔记</button></div>';
      ui.modal({ eyebrow: 'Note', title: found.lesson.title, body: body, onMount: function (box) {
        box.querySelector('#note-save').addEventListener('click', function () {
          var t = box.querySelector('#note-text').value;
          if (!t.trim()) { ui.toast('笔记是空的'); return; }
          store.addNote(lid, t);
          ui.closeModal();
          ui.toast('笔记已保存');
          CJ.router.render();
        });
        box.querySelector('#note-text').focus();
      } });
    });
    root.addEventListener('click', function (e) {
      var del = e.target.closest('[data-del-note]');
      if (del) { store.removeNote(del.getAttribute('data-del-note')); ui.toast('已删除'); CJ.router.render(); }
    });
    ui.qsa('#toc li', root).forEach(function (li) {
      li.addEventListener('click', function () {
        var el = root.querySelector('#' + li.getAttribute('data-goto'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };
})(window);
