(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  function bank() { return global.__QUIZ || []; }
  function mods() { return global.__MODULES || []; }
  function modName(id) { var m = mods().filter(function (x) { return x.id === id; })[0]; return m ? m.title : id; }

  var session = null;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  P.practice = function (params, query) {
    var mode = query.mode || '';
    if (mode === 'interview') return P.interview();
    var moduleId = query.module || '';
    if (mode === 'wrong') moduleId = '';
    else if (moduleId) mode = 'quiz';

    if (mode === 'quiz' || mode === 'wrong') {
      if (!session || session.mode !== mode || session.moduleId !== moduleId) {
        var wrong = mode === 'wrong';
        var list = wrong ? store.wrongList() : shuffle(bank().filter(function (q) {
          return !moduleId || q.moduleId === moduleId;
        })).slice(0, 10);
        if (!list.length) return '<div class="empty"><p>' + (wrong ? '没有待复习的错题。' : '这里还没有练习题。') +
          '</p><a class="btn" href="#/practice">返回练习</a></div>';
        session = { list: list, i: 0, picked: null, score: 0, done: false, mode: mode, moduleId: moduleId };
      }
      return quizHTML();
    }

    if (session && session.done) session = null;
    var stats = store.quizStats();
    var total = bank().length;
    var h = '<h1>练习与复习</h1>';
    h += '<p class="lead">先做题发现盲点，再回课程补。错题会自动进错题本，答对一次才算过关。</p>';
    h += '<a class="btn" href="#/practice?mode=interview">开始面试实练 ' + icon('arrow', 15) + '</a>';
    h += ' <a class="btn primary" href="#/training">进入岗位实训</a>';
    h += '<div class="cols-3" style="margin-top:22px">';
    h += '<div class="card" style="padding:18px"><div class="tag sage">题库</div><h3 style="margin:10px 0 6px">' + total + ' 道题</h3>' +
      '<p class="muted" style="font-size:12.5px;margin:0 0 14px">覆盖九个模块，每题都有解析。</p>' +
      '<a class="btn sm primary" href="#/practice?mode=quiz">开始随机练习</a></div>';
    h += '<div class="card" style="padding:18px"><div class="tag clay">错题本</div><h3 style="margin:10px 0 6px">' + stats.wrong + ' 道待复习</h3>' +
      '<p class="muted" style="font-size:12.5px;margin:0 0 14px">答错过的题会一直留在这里，直到答对。</p>';
    if (stats.wrong) h += '<a class="btn sm" href="#/practice?mode=wrong">去复习错题</a>';
    else h += '<span class="btn sm" style="opacity:.5;cursor:default">暂无错题</span>';
    h += '</div>';
    h += '<div class="card" style="padding:18px"><div class="tag blue">成绩</div><h3 style="margin:10px 0 6px">' + (stats.attempts ? stats.accuracy + '%' : '—') + '</h3>' +
      '<p class="muted" style="font-size:12.5px;margin:0">累计作答 ' + stats.attempts + ' 次，答对 ' + stats.correct + ' 次。</p></div>';
    h += '</div>';

    h += '<div class="section-head"><h2>按模块练习</h2><span class="hint">每题 4 个选项，选完立刻看解析</span></div>';
    h += '<div class="modules">';
    mods().forEach(function (m) {
      var n = bank().filter(function (q) { return q.moduleId === m.id; }).length;
      h += '<a class="mcard" href="#/practice?module=' + m.id + '" style="min-height:130px;padding-bottom:0">';
      h += '<div class="mcard-top"><span class="mcard-no">' + esc(m.no) + '</span><span class="tag">' + n + ' 题</span></div>';
      h += '<h3 style="font-size:14.5px">' + esc(m.title) + '</h3>';
      h += '<p class="desc" style="min-height:0;font-size:12px">' + esc(m.subtitle) + '</p>';
      h += '<div class="mcard-foot"><span>开始练习</span><span class="go">' + icon('arrow', 12) + '</span></div></a>';
    });
    h += '</div>';
    return h;
  };

  function quizHTML() {
    var s = session;
    if (s.done) {
      var acc = Math.round(s.score / s.list.length * 100);
      var h = '<div class="quiz-wrap"><div class="qcard" style="text-align:center;padding:36px">';
      h += '<h1 style="margin:14px 0">' + acc + '%</h1>';
      h += '<p class="muted">答对 ' + s.score + ' / ' + s.list.length + ' 题</p>';
      h += '<div class="row" style="justify-content:center;margin-top:20px;flex-wrap:wrap">';
      if (s.mode !== 'wrong' || store.quizStats().wrong) {
        h += '<button class="btn primary" id="quiz-restart">' + (s.mode === 'wrong' ? '继续复习错题' : '再来一组') + '</button>';
      }
      h += '<a class="btn" href="#/practice">返回练习</a>';
      if (s.moduleId) h += '<a class="btn ghost" href="#/module/' + s.moduleId + '">回模块复习</a>';
      h += '</div></div></div>';
      return h;
    }
    var q = s.list[s.i];
    var h = '<div class="quiz-wrap">';
    var label = s.mode === 'wrong' ? '错题复习' : (s.moduleId ? esc(modName(s.moduleId)) : '随机练习');
    h += '<div class="quiz-progress"><span>' + (s.i + 1) + ' / ' + s.list.length + '</span><span class="bar"><i style="width:' + Math.round(s.i / s.list.length * 100) + '%"></i></span><span>' + label + '</span></div>';
    h += '<div class="qcard">';
    h += '<div class="qmeta"><span class="tag">' + esc(modName(q.moduleId)) + '</span><span>·</span><span>单选</span></div>';
    h += '<div class="qtext">' + esc(q.q) + '</div>';
    h += '<div class="opts" id="opts">';
    (q.options || []).forEach(function (op, i) {
      h += '<button type="button" class="opt" data-i="' + i + '"><span class="k">' + String.fromCharCode(65 + i) + '</span><span>' + esc(op) + '</span></button>';
    });
    h += '</div>';
    h += '<div class="explain" id="explain" role="status"></div>';
    h += '<div class="row" style="justify-content:space-between;margin-top:18px">';
    h += '<span class="muted" style="font-size:11.5px">' + icon('spark', 12) + (s.mode === 'wrong' ? ' 答对后移出待复习列表' : ' 答错会自动进入错题本') + '</span>';
    h += '<button class="btn primary" id="next-btn" disabled>' + (s.i + 1 >= s.list.length ? '看结果' : '下一题') + ' →</button>';
    h += '</div></div></div>';
    return h;
  }

  P.bindPractice = function (root) {
    var restart = root.querySelector('#quiz-restart');
    if (restart) restart.addEventListener('click', function () {
      session = null;
      CJ.router.render();
    });
    var s = session;
    if (!s || s.done) return;
    var opts = ui.qsa('#opts .opt', root);
    if (!opts.length) return;
    var q = s.list[s.i];
    var explain = root.querySelector('#explain');
    var nextBtn = root.querySelector('#next-btn');

    function showAnswer() {
      var correct = s.picked === q.answer;
      opts[q.answer].classList.add('right');
      if (!correct) opts[s.picked].classList.add('wrong');
      opts.forEach(function (el) { el.setAttribute('aria-disabled', 'true'); });
      explain.innerHTML = '<b>' + (correct ? '答对了' : '正确答案：' + String.fromCharCode(65 + q.answer)) + '</b><br>' + esc(q.explain || '');
      explain.classList.add('on');
      nextBtn.disabled = false;
    }
    if (s.picked !== null) showAnswer();

    opts.forEach(function (el, i) {
      el.addEventListener('click', function () {
        if (s.picked !== null) return;
        s.picked = i;
        var correct = i === q.answer;
        if (correct) s.score += 1;
        store.recordAnswer(q, i, correct);
        showAnswer();
      });
    });

    nextBtn.addEventListener('click', function () {
      if (s.picked === null) return;
      s.picked = null;
      if (s.i + 1 >= s.list.length) s.done = true;
      else s.i += 1;
      CJ.router.render();
    });
  };

  /* ============ 笔记页 ============ */
  P.notes = function (params, query) {
    var st = store.state;
    var notes = st.notes.slice();
    var q = (query.q || '').trim().toLowerCase();
    if (q) notes = notes.filter(function (n) { return (n.text || '').toLowerCase().indexOf(q) >= 0; });
    var h = '<h1>笔记与回顾</h1>';
    h += '<p class="lead">在课时页随手记下的理解、疑问和待办，都汇总在这里。</p>';
    h += '<div class="gsearch" style="margin-top:20px"><input class="input" id="nq" placeholder="搜索笔记…" value="' + esc(query.q || '') + '">' +
      '<span class="muted" style="font-size:12px;margin-left:auto">共 ' + st.notes.length + ' 条</span></div>';
    if (!notes.length) {
      h += '<div class="empty"><div class="big">✎</div><p>' + (st.notes.length ? '没有匹配的笔记。' : '还没有笔记。去任意课时页点「写一条笔记」。') + '</p></div>';
    } else {
      notes.forEach(function (n) {
        var src = '';
        if (n.lessonId) {
          var f = findLessonById(n.lessonId);
          if (f) src = '<a class="src" href="#/lesson/' + n.lessonId + '">' + esc(f.module.no + ' · ' + f.lesson.title) + '</a>';
        }
        h += '<div class="note-item"><div class="nh"><div>' + (src || '<span class="muted" style="font-size:11px">随手记</span>') +
          '<div class="muted" style="font-size:11px">' + ui.fmtDateTime(n.createdAt) + '</div></div>' +
          '<button class="icon-btn" data-del="' + esc(n.id) + '">' + icon('trash', 14) + '</button></div>' +
          '<div class="txt">' + esc(n.text) + '</div></div>';
      });
    }
    return h;
  };

  function findLessonById(id) {
    var out = null;
    mods().forEach(function (m) { (m.lessons || []).forEach(function (l) { if (l.id === id) out = { module: m, lesson: l }; }); });
    return out;
  }

  P.bindNotes = function (root) {
    var input = root.querySelector('#nq');
    var t = null;
    if (input) input.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { CJ.router.go('/notes?q=' + encodeURIComponent(input.value)); }, 260);
    });
    root.addEventListener('click', function (e) {
      var d = e.target.closest('[data-del]');
      if (!d) return;
      store.removeNote(d.getAttribute('data-del'));
      ui.toast('已删除');
      CJ.router.render();
    });
  };
})(window);
