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

  function quizEntry(question) {
    var order = shuffle(question.options.map(function (_, index) { return index; }));
    return { question: question, order: order, answer: order.indexOf(question.answer) };
  }

  function currentWrongQuestions() {
    var current = new Map(bank().map(function (question) { return [store.qkey(question), question]; }));
    return store.wrongList().map(function (saved) { return current.get(saved.key) || saved; });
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
        var list = wrong ? currentWrongQuestions() : shuffle(bank().filter(function (q) {
          return !moduleId || q.moduleId === moduleId;
        })).slice(0, 10);
        if (!list.length) return '<div class="empty"><p>' + (wrong ? '没有待复习的错题。' : '这里还没有练习题。') +
          '</p><a class="btn" href="#/practice">返回练习</a></div>';
        session = { list: list.map(quizEntry), i: 0, picked: null, score: 0, done: false, mode: mode, moduleId: moduleId };
      }
      return quizHTML();
    }

    if (session && session.done) session = null;
    var stats = store.quizStats();
    var total = bank().length;
    var h = '<h1>练习与复习</h1>';
    h += '<p class="lead">先做题发现盲点，再回课程补。错题会自动进错题本，答对一次才算过关。</p>';
    h += '<div class="practice-start"><section><h2>随机练习</h2>' +
      '<p>从 ' + total + ' 道题中抽取一组，每题都有解析。</p>' +
      '<a class="btn primary" href="#/practice?mode=quiz">开始练习</a></section>' +
      '<section><h2>错题复习</h2><p>' + (stats.wrong ? stats.wrong + ' 道题等待复习，答对后移出错题本。' : '目前没有待复习错题。答错的题会自动保存在这里。') + '</p>' +
      (stats.wrong ? '<a class="btn" href="#/practice?mode=wrong">复习 ' + stats.wrong + ' 道错题</a>' : '<a class="text-link" href="#/courses">回课程查阅</a>') +
      '</section></div>';
    h += '<p class="practice-record">累计作答 ' + stats.attempts + ' 次 · 答对 ' + stats.correct + ' 次 · 正确率 ' +
      (stats.attempts ? stats.accuracy + '%' : '—') + '</p>';
    h += '<div class="section-head"><h2>按模块练习</h2><span class="hint">选完即可查看解析</span></div><ul class="practice-modules">';
    mods().forEach(function (m) {
      var n = bank().filter(function (q) { return q.moduleId === m.id; }).length;
      h += '<li><a class="practice-module" href="#/practice?module=' + m.id + '">' +
        '<span class="module-no">' + esc(m.no) + '</span><strong>' + esc(m.title) + '</strong><small>' + n + ' 题</small></a></li>';
    });
    h += '</ul><div class="practice-extra"><a class="text-link" href="#/review">我的面试复习</a>' +
      '<a class="text-link" href="#/practice?mode=interview">面试实练</a>' +
      '<a class="text-link" href="#/training">三天岗位实训</a></div>';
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
    var entry = s.list[s.i];
    var q = entry.question;
    var h = '<div class="quiz-wrap">';
    var label = s.mode === 'wrong' ? '错题复习' : (s.moduleId ? esc(modName(s.moduleId)) : '随机练习');
    h += '<div class="quiz-progress"><span>' + (s.i + 1) + ' / ' + s.list.length + '</span><span class="bar"><i style="width:' + Math.round(s.i / s.list.length * 100) + '%"></i></span><span>' + label + '</span></div>';
    h += '<div class="qcard">';
    h += '<div class="qmeta"><span class="tag">' + esc(modName(q.moduleId)) + '</span><span>·</span><span>单选</span></div>';
    h += '<div class="qtext">' + esc(q.prompt || q.q) + '</div>';
    h += '<div class="opts" id="opts">';
    entry.order.forEach(function (option, i) {
      h += '<button type="button" class="opt" data-i="' + i + '"><span class="k">' + String.fromCharCode(65 + i) + '</span><span>' + esc(q.options[option]) + '</span></button>';
    });
    h += '</div>';
    h += '<div class="explain" id="explain" role="status"></div>';
    h += '<div class="quiz-footer">';
    h += '<span class="muted">' + (s.mode === 'wrong' ? ' 答对后移出待复习列表' : ' 答错会自动进入错题本') + '</span>';
    h += '<button class="btn primary" id="next-btn" disabled>' + (s.i + 1 >= s.list.length ? '看结果' : '下一题') + '</button>';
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
    var entry = s.list[s.i];
    var explain = root.querySelector('#explain');
    var nextBtn = root.querySelector('#next-btn');

    function showAnswer() {
      var correct = s.picked === entry.answer;
      opts[entry.answer].classList.add('right');
      if (!correct) opts[s.picked].classList.add('wrong');
      opts.forEach(function (el) { el.setAttribute('aria-disabled', 'true'); });
      explain.innerHTML = '<b>' + (correct ? '答对了' : '正确答案：' + String.fromCharCode(65 + entry.answer)) + '</b><br>' + esc(entry.question.explain || '');
      explain.classList.add('on');
      nextBtn.disabled = false;
    }
    if (s.picked !== null) showAnswer();

    opts.forEach(function (el, i) {
      el.addEventListener('click', function () {
        if (s.picked !== null) return;
        s.picked = i;
        var correct = i === entry.answer;
        if (correct) s.score += 1;
        store.recordAnswer(entry.question, entry.order[i], correct);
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
    var h = '<h1>笔记与回顾</h1>';
    h += '<p class="lead">在课时页随手记下的理解、疑问和待办，都汇总在这里。</p>';
    h += '<div class="gsearch" style="margin-top:20px"><input class="input" id="nq" aria-label="搜索笔记" placeholder="搜索笔记…" value="' + esc(query.q || '') + '">' +
      '<span class="muted" id="notes-count" style="font-size:13px;margin-left:auto">共 ' + store.state.notes.length + ' 条</span></div>';
    return h + '<div id="notes-results">' + notesHTML(query.q) + '</div>';
  };

  function notesHTML(search) {
    var all = store.state.notes;
    var q = (search || '').trim().toLowerCase();
    var notes = q ? all.filter(function (n) { return n.text.toLowerCase().indexOf(q) >= 0; }) : all;
    if (!notes.length) {
      return '<div class="empty"><div class="big">✎</div><p>' + (all.length ? '没有匹配的笔记。' : '还没有笔记。去任意课时页点「写一条笔记」。') + '</p></div>';
    }
    return notes.map(function (n) {
      var f = n.lessonId && findLessonById(n.lessonId);
      var src = f ? '<a class="src" href="#/lesson/' + n.lessonId + '">' + esc(f.module.no + ' · ' + f.lesson.title) + '</a>' : '';
      return '<div class="note-item"><div class="nh"><div>' + (src || '<span class="muted" style="font-size:13px">随手记</span>') +
        '<div class="muted" style="font-size:13px">' + ui.fmtDateTime(n.createdAt) + '</div></div>' +
        '<button class="icon-btn" aria-label="删除笔记" data-del="' + esc(n.id) + '">' + icon('trash', 14) + '</button></div>' +
        '<div class="txt">' + esc(n.text) + '</div></div>';
    }).join('');
  }

  function findLessonById(id) {
    var out = null;
    mods().forEach(function (m) { (m.lessons || []).forEach(function (l) { if (l.id === id) out = { module: m, lesson: l }; }); });
    return out;
  }

  P.bindNotes = function (root, params, query) {
    var input = root.querySelector('#nq');
    var results = root.querySelector('#notes-results');
    var count = root.querySelector('#notes-count');
    input.addEventListener('input', function () {
      query.q = input.value;
      var hash = '#/notes' + (query.q ? '?q=' + encodeURIComponent(query.q) : '');
      global.history.replaceState(global.history.state, '', hash);
      results.innerHTML = notesHTML(query.q);
    });
    results.addEventListener('click', function (e) {
      var button = e.target.closest('[data-del]');
      if (!button) return;
      store.removeNote(button.getAttribute('data-del'));
      count.textContent = '共 ' + store.state.notes.length + ' 条';
      results.innerHTML = notesHTML(query.q);
      input.focus();
      ui.toast('已删除');
    });
  };
})(window);
