(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});
  var courseStages = P.courseStages = [
    { level: '入门', title: '认识订单与平台', summary: '看懂跨境模式、开店门槛和日常运营。' },
    { level: '进阶', title: '选品、上架与运营', summary: '从市场调研走到商品页、广告和物流。' },
    { level: '实战', title: '定价、合规与售后', summary: '算清成本利润，处理结算、合规和售后。' }
  ];

  P.courseLevelHref = function (level) { return '#/courses' + (level === 'all' ? '' : '?level=' + encodeURIComponent(level)); };

  P.courseAction = function (overall) {
    var next = store.nextLesson();
    if (next) return { href: '#/lesson/' + next.lesson.id, label: overall.done ? '继续学习' : '开始第一课' };
    var first = mods().find(function (m) { return m.lessons && m.lessons.length; });
    if (first) return { href: '#/lesson/' + first.lessons[0].id, label: '从第一课复习' };
    return { href: '#/courses', label: '浏览课程' };
  };

  function mods() { return global.__MODULES || []; }
  function findModule(id) { return mods().filter(function (m) { return m.id === id; })[0]; }
  function findLesson(lessonId) {
    var out = null;
    mods().forEach(function (m) {
      (m.lessons || []).forEach(function (l) { if (l.id === lessonId) out = { module: m, lesson: l }; });
    });
    return out;
  }

  /* ================= 学习进度 ================= */
  P.progress = function () {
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
    html += '<div class="hero-main"><h1>我的学习进度</h1>';
    html += '<p class="lead">查看此浏览器里的课时完成情况和练习成绩，接着上次的进度继续学。</p>';
    html += '<div class="hero-actions">';
    if (next) {
      html += '<a class="btn primary" href="#/lesson/' + next.lesson.id + '">' + (ov.done ? '再读一课' : '继续学习') + ' ' + icon('arrow', 15) + '</a>';
    }
    html += '<a class="btn" href="#/courses">浏览全部模块</a>';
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

    html += '<div class="section-head"><div><h2>课程进度</h2></div>' +
      '<a class="btn sm" href="#/courses">全部 ' + modules.length + ' 个模块 →</a></div>';
    html += moduleList(modules, true);
    var training = global.__TRAINING.summary(st.training);
    html += '<div class="training-report card"><h2>岗位实训</h2><p>' + (training.started ? '已浏览 ' + training.visited + ' / ' + training.total + ' 个环节 · 上次停在 ' + esc(training.label) : '把课程中的知识带进三天模拟工作。') + '</p><a class="btn sm" href="#/training">' + (training.started ? '继续实训' : '了解实训') + '</a></div>';

    html += '<p class="muted" style="margin-top:30px;font-size:11.5px">本站为纯静态站点，所有学习记录只保存在你自己的浏览器本地。</p>';
    return html;
  };

  function moduleList(modules, showLevel) {
    return '<ul class="modules">' + modules.map(function (m) {
      var s = store.moduleStats(m);
      var complete = s.pct === 100;
      var progress = '<span class="module-status' + (complete ? ' module-complete' : '') + '">' +
        (complete ? icon('check', 13) + ' 已完成' : '已完成 ' + s.done + ' / ' + s.total) + '</span>';
      return '<li><a class="module-entry" href="#/module/' + m.id + '">' +
        '<span class="module-no" aria-label="模块 ' + esc(m.no) + '">' + esc(m.no) + '</span>' +
        '<span class="module-copy"><strong>' + esc(m.title) + '</strong><span>' + esc(m.subtitle) + '</span></span>' +
        '<span class="module-meta"><span>' + (showLevel ? esc(m.level) + ' · ' : '') + s.total + ' 节课 · 约 ' + m.minutes + ' 分钟</span>' + progress + '</span>' +
        icon('arrow', 16) + '</a></li>';
    }).join('') + '</ul>';
  }

  function courseGroup(label, modules) {
    return '<section class="course-group"><h2>' + esc(label) + ' <span>' + modules.length + ' 个模块</span></h2>' +
      moduleList(modules, false) + '</section>';
  }

  /* ================= 学习中心 ================= */
  P.courses = function (params, query) {
    var level = query.level || 'all';
    var list = mods();
    var levels = courseStages.map(function (stage) { return stage.level; });
    var ov = store.overall();
    var action = P.courseAction(ov);
    var html = '<header class="course-intro"><div class="course-intro-copy"><h1>学习中心</h1>' +
      '<p class="lead">从跨境基础学起，按阶段掌握选品、上架、广告、定价和履约。也可以直接选你需要的模块。</p></div>' +
      '<div class="course-resume"><a class="course-progress" href="#/progress"><span>我的学习进度</span>' +
      '<strong>' + ov.done + ' / ' + ov.total + ' 课时' + icon('arrow', 14) + '</strong></a>' +
      '<progress class="course-meter" aria-label="已完成课时" value="' + ov.done + '" max="' + (ov.total || 1) + '"></progress>' +
      (ov.total ? '<a class="btn primary" href="' + esc(action.href) + '">' + action.label + ' ' + icon('arrow', 16) + '</a>' : '') + '</div></header>';
    html += '<nav class="filters course-filters" aria-label="按课程阶段筛选">';
    ['all'].concat(levels).forEach(function (lv) {
      var on = lv === level;
      html += '<a class="chip' + (on ? ' on' : '') + '"' + (on ? ' aria-current="true"' : '') + ' href="' +
        P.courseLevelHref(lv) + '">' + (lv === 'all' ? '全部' : lv) + '</a>';
    });
    html += '</nav>';
    var groups = '';
    (level === 'all' ? levels : [level]).forEach(function (stage) {
      var modules = list.filter(function (m) { return m.level === stage; });
      if (modules.length) groups += courseGroup(stage, modules);
    });
    if (level === 'all') {
      var other = list.filter(function (m) { return levels.indexOf(m.level) === -1; });
      if (other.length) groups += courseGroup('其他模块', other);
    }
    return html + (groups || '<div class="empty"><p>这个难度还没有模块。</p><a class="btn" href="#/courses">查看全部课程</a></div>');
  };

  /* ================= 模块详情 ================= */
  P.module = function (params) {
    var m = findModule(params.mid);
    if (!m) return '<div class="empty"><div class="big">·</div><p>找不到这个模块。</p></div>';
    var s = store.moduleStats(m);
    var idx = mods().indexOf(m);
    var prev = mods()[idx - 1], nextM = mods()[idx + 1];
    var html = '<header class="module-header"><h1>' + esc(m.title) + '</h1>';
    html += '<p class="lead">' + esc(m.intro) + '</p>';
    html += '<div class="module-facts"><span class="tag sage">模块 ' + esc(m.no) + ' · ' + esc(m.level) + '</span>' +
      '<span>' + s.total + ' 节课 · 约 ' + m.minutes + ' 分钟</span>' +
      '<span>已完成 ' + s.done + ' / ' + s.total + '</span></div>';
    html += '<progress class="course-meter" aria-label="已完成本模块课时" value="' + s.done + '" max="' + (s.total || 1) + '"></progress></header>';

    html += '<div class="module-outline">';
    html += '<div><h2>学完你能</h2><ul class="kp">';
    (m.outcomes || []).forEach(function (o) { html += '<li>' + esc(o) + '</li>'; });
    html += '</ul></div>';
    html += '<div><h2>课时</h2><ol class="module-lessons">';
    (m.lessons || []).forEach(function (l, i) {
      var done = store.isDone(l.id);
      html += '<li><a class="lesson-entry" href="#/lesson/' + l.id + '">';
      html += '<span class="module-no"' + (done ? ' aria-label="已完成"' : '') + '>' + (done ? '✓' : String(i + 1).padStart(2, '0')) + '</span>';
      html += '<span class="module-copy"><strong>' + esc(l.title) + '</strong>';
      html += '<span>' + l.minutes + ' 分钟 · ' + esc(l.summary) + '</span></span>';
      html += icon('arrow', 16) + '</a></li>';
    });
    html += '</ol></div></div>';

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
      case 'h': return '<h2 id="sec-' + idx + '">' + esc(sec.text) + '</h2>';
      case 'list': {
        var tag = sec.ordered ? 'ol' : 'ul';
        var inner = (sec.items || []).map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('');
        return '<' + tag + '>' + inner + '</' + tag + '>';
      }
      case 'table': {
        var cap = sec.caption ? '<caption>' + esc(sec.caption) + '</caption>' : '';
        var head = '<thead><tr>' + (sec.head || []).map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead>';
        var body = '<tbody>' + (sec.rows || []).map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody>';
        return '<div class="lesson-table" tabindex="0" role="region" aria-label="' + esc(sec.caption || '课程表格') + '">' +
          '<table>' + cap + head + body + '</table></div>';
      }
      case 'callout': {
        var tone = sec.tone || 'tip';
        var label = { tip: '提示', warn: '注意', note: '备注', quote: '记一句' }[tone] || '提示';
        return '<div class="callout ' + tone + '"><div class="ct">' + esc(sec.title || label) + '</div>' + esc(sec.text) + '</div>';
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

  function lessonToc(sections) {
    var headings = sections.map(function (s, i) { return s.type === 'h' ? { title: s.text, index: i } : null; }).filter(Boolean);
    if (!headings.length) return '';
    return '<ul class="toc">' + headings.map(function (heading) {
      return '<li><button type="button" data-goto="sec-' + heading.index + '">' + esc(heading.title) + '</button></li>';
    }).join('') + '</ul>';
  }

  function lessonDoneLabel(done) {
    return icon('check2', 15) + (done ? '已完成，点击撤销' : '标记本课已学完');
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
    var toc = lessonToc(l.sections || []);
    var h = '<div class="reader"><article>';
    h += '<header class="lesson-head"><h1>' + esc(l.title) + '</h1>';
    h += '<div class="lesson-meta"><span>模块 ' + esc(m.no) + ' · 第 ' + (li + 1) + ' 课</span><span>约 ' + l.minutes + ' 分钟</span>' +
      '<span class="lesson-meta-done"' + (done ? '' : ' hidden') + '>' + icon('check', 13) + ' 已学完</span></div>';
    h += '<p>' + esc(l.summary) + '</p></header>';
    if (toc) h += '<details class="lesson-mobile-toc"><summary>本课目录</summary>' + toc + '</details>';
    h += '<div class="lesson-body" id="lesson-body">' + body + '</div>';

    h += '<div class="lesson-foot">';
    h += '<div class="row wrap">';
    h += '<button class="btn ' + (done ? 'sage' : 'primary') + '" id="btn-done" type="button">' + lessonDoneLabel(done) + '</button>';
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
          '<button class="icon-btn" data-del-note="' + esc(n.id) + '" aria-label="删除">' + icon('trash', 14) + '</button></div>' +
          '<div class="txt">' + esc(n.text) + '</div></div>';
      });
      h += '</div>';
    }
    h += '</article>';

    h += '<aside class="rail">';
    if (toc) h += '<nav class="rail-card rail-toc" aria-label="本课目录"><h2>本课目录</h2>' + toc + '</nav>';
    h += '<div class="rail-card"><h2>本课要点</h2><ul class="kp">' + (l.keyPoints || []).map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="rail-card">';
    var qCount = (global.__QUIZ || []).filter(function (q) { return q.moduleId === m.id; }).length;
    h += '<h2>模块练习</h2><a class="btn sm" href="#/practice?module=' + m.id + '">做 ' + qCount + ' 道练习题 ' + icon('arrow', 14) + '</a></div>';
    h += '</aside></div>';
    return h;
  };

  P.bindLesson = function (root) {
    var route = CJ.router.current;
    var found = findLesson(route.params.lid);
    if (!found) return;
    var lid = found.lesson.id;
    var btn = root.querySelector('#btn-done');
    var status = root.querySelector('.lesson-meta-done');
    if (btn) btn.addEventListener('click', function () {
      var nowDone = store.toggleDone(lid);
      btn.classList.toggle('sage', nowDone);
      btn.classList.toggle('primary', !nowDone);
      btn.innerHTML = lessonDoneLabel(nowDone);
      if (status) status.hidden = !nowDone;
      ui.toast(nowDone ? '已标记完成 · 继续保持' : '已撤销完成标记');
    });
    var nb = root.querySelector('#btn-note');
    if (nb) nb.addEventListener('click', function () {
      var body = '<p class="muted" style="font-size:12.5px;margin:0 0 12px">笔记只存在本机浏览器，导出备份时才离开设备。</p>' +
        '<textarea class="input" id="note-text" placeholder="写下你的理解、疑问，或要落地的动作…"></textarea>' +
        '<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" id="note-save">保存笔记</button></div>';
      ui.modal({ eyebrow: '课时笔记', title: found.lesson.title, body: body, onMount: function (box) {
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
    ui.qsa('[data-del-note]', root).forEach(function (button) {
      button.addEventListener('click', function () {
        store.removeNote(button.getAttribute('data-del-note'));
        ui.toast('已删除');
        CJ.router.render();
      });
    });
    ui.qsa('[data-goto]', root).forEach(function (button) {
      button.addEventListener('click', function () {
        var heading = root.querySelector('#' + button.getAttribute('data-goto'));
        var details = button.closest('details');
        if (details) details.open = false;
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
          heading.scrollIntoView({ block: 'start' });
        }
      });
    });
  };
})(window);
