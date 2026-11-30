(function (global) {
  'use strict';
  var KEY = 'crossborder.cj.v1';
  var DEFAULT = {
    version: 1,
    profile: { name: 'PretextQ', goal: '把跨境电商从零学明白' },
    lessons: {},        // lessonId -> { done: true, at: ts }
    notes: [],          // { id, lessonId, text, createdAt, updatedAt }
    quiz: { attempts: 0, correct: 0, wrong: {} , history: [] },  // wrong: qkey -> {count, lastAt}
    sim: { score: 0, finished: false, steps: [], log: [] },
    training: null,     // 三天岗位实训的进度、答案与复盘
    settings: { showEn: true, dailyGoal: 1 },
    meta: { createdAt: 0, lastVisit: 0, visits: 0, streak: 0, lastDay: '' }
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function deepMerge(base, patch) {
    if (!patch || typeof patch !== 'object') return base;
    Object.keys(patch).forEach(function (k) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
      var v = patch[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        deepMerge(base[k], v);
      } else { base[k] = v; }
    });
    return base;
  }

  var state = clone(DEFAULT);
  var listeners = [];

  function read() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return obj && typeof obj === 'object' ? obj : null;
    } catch (e) { return null; }
  }

  function load() {
    var saved = read();
    state = clone(DEFAULT);
    if (saved) deepMerge(state, saved);
    if (!state.meta.createdAt) state.meta.createdAt = Date.now();
    // streak
    var t = today();
    if (state.meta.lastDay !== t) {
      var y = new Date(Date.now() - 86400000);
      var ymd = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      state.meta.streak = state.meta.lastDay === ymd ? (state.meta.streak || 0) + 1 : 1;
      state.meta.lastDay = t;
    }
    state.meta.lastVisit = Date.now();
    state.meta.visits = (state.meta.visits || 0) + 1;
    save();
    return state;
  }

  function save() {
    try { global.localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { /* 隐私模式下静默失败，站点仍可浏览 */ }
    listeners.forEach(function (fn) { try { fn(state); } catch (e) {} });
  }

  function subscribe(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }

  /* ---------- progress ---------- */
  function isDone(lessonId) { return !!(state.lessons[lessonId] && state.lessons[lessonId].done); }
  function markDone(lessonId) {
    if (!lessonId) return;
    state.lessons[lessonId] = { done: true, at: Date.now() };
    save();
  }
  function toggleDone(lessonId) {
    if (isDone(lessonId)) { delete state.lessons[lessonId]; }
    else { state.lessons[lessonId] = { done: true, at: Date.now() }; }
    save();
    return isDone(lessonId);
  }
  function moduleStats(mod) {
    var total = (mod.lessons || []).length;
    var done = (mod.lessons || []).filter(function (l) { return isDone(l.id); }).length;
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function overall() {
    var mods = global.__MODULES || [];
    var total = 0, done = 0;
    mods.forEach(function (m) { var s = moduleStats(m); total += s.total; done += s.done; });
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0, modules: mods.length };
  }
  function nextLesson() {
    var mods = global.__MODULES || [];
    for (var i = 0; i < mods.length; i++) {
      var ls = mods[i].lessons || [];
      for (var j = 0; j < ls.length; j++) { if (!isDone(ls[j].id)) return { module: mods[i], lesson: ls[j] }; }
    }
    return null;
  }

  /* ---------- notes ---------- */
  function addNote(lessonId, text) {
    text = (text || '').trim();
    if (!text) return null;
    var n = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), lessonId: lessonId || '', text: text, createdAt: Date.now(), updatedAt: Date.now() };
    state.notes.unshift(n);
    save();
    return n;
  }
  function updateNote(id, text) {
    state.notes.forEach(function (n) { if (n.id === id) { n.text = text; n.updatedAt = Date.now(); } });
    save();
  }
  function removeNote(id) {
    state.notes = state.notes.filter(function (n) { return n.id !== id; });
    save();
  }
  function notesOf(lessonId) { return state.notes.filter(function (n) { return n.lessonId === lessonId; }); }

  /* ---------- quiz ---------- */
  function qkey(q) { return (q.moduleId || '') + '|' + (q.q || '').slice(0, 24); }
  function recordAnswer(q, chosen, correct) {
    state.quiz.attempts += 1;
    if (correct) state.quiz.correct += 1;
    var k = qkey(q);
    if (correct) {
      if (state.quiz.wrong[k]) state.quiz.wrong[k].cleared = true;
    } else {
      var rec = state.quiz.wrong[k] || { count: 0, q: q.q, moduleId: q.moduleId, lessonId: q.lessonId, options: q.options, answer: q.answer, explain: q.explain, cleared: false };
      rec.count += 1; rec.lastAt = Date.now(); rec.cleared = false;
      rec.q = q.q; rec.options = q.options; rec.answer = q.answer; rec.explain = q.explain;
      state.quiz.wrong[k] = rec;
    }
    state.quiz.history.unshift({ at: Date.now(), correct: !!correct, moduleId: q.moduleId });
    state.quiz.history = state.quiz.history.slice(0, 200);
    save();
  }
  function wrongList() {
    return Object.keys(state.quiz.wrong).map(function (k) { return Object.assign({ key: k }, state.quiz.wrong[k]); })
      .filter(function (w) { return !w.cleared; });
  }
  function clearWrong(k) { if (state.quiz.wrong[k]) { state.quiz.wrong[k].cleared = true; save(); } }
  function quizStats() {
    var a = state.quiz.attempts || 0, c = state.quiz.correct || 0;
    return { attempts: a, correct: c, accuracy: a ? Math.round(c / a * 100) : 0, wrong: wrongList().length };
  }

  /* ---------- sim ---------- */
  function saveSim(data) { state.sim = data; save(); }

  function saveTraining(data) {
    // 课程可能在另一个标签页里更新；保存实训时先读回最新记录。
    var saved = read();
    if (saved) state = deepMerge(clone(DEFAULT), saved);
    state.training = data;
    save();
  }

  global.addEventListener('storage', function (event) {
    if (event.key === KEY) state = deepMerge(clone(DEFAULT), read());
  });

  /* ---------- backup ---------- */
  function exportJSON() {
    return JSON.stringify({ app: 'crossborder-journal', exportedAt: new Date().toISOString(), state: state }, null, 2);
  }
  function importJSON(text) {
    var obj = JSON.parse(text);
    var payload = obj && obj.state ? obj.state : obj;
    if (!payload || typeof payload !== 'object') throw new Error('文件格式不正确');
    state = clone(DEFAULT);
    deepMerge(state, payload);
    save();
    return true;
  }
  function reset() { state = clone(DEFAULT); state.meta.createdAt = Date.now(); save(); }

  global.CJ = global.CJ || {};
  global.CJ.store = {
    get state() { return state; },
    load: load, save: save, subscribe: subscribe,
    isDone: isDone, markDone: markDone, toggleDone: toggleDone,
    moduleStats: moduleStats, overall: overall, nextLesson: nextLesson,
    addNote: addNote, updateNote: updateNote, removeNote: removeNote, notesOf: notesOf,
    recordAnswer: recordAnswer, wrongList: wrongList, clearWrong: clearWrong, quizStats: quizStats, qkey: qkey,
    saveSim: saveSim, saveTraining: saveTraining,
    exportJSON: exportJSON, importJSON: importJSON, reset: reset,
    today: today
  };
})(window);
