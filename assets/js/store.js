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
    review: { done: {}, notes: {} },
    settings: { showEn: true, dailyGoal: 1 },
    meta: { createdAt: 0, lastVisit: 0, visits: 0, streak: 0, lastDay: '' }
  };

  function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function isString(value) { return typeof value === 'string'; }
  function isBoolean(value) { return typeof value === 'boolean'; }
  function isCount(value) { return Number.isSafeInteger(value) && value >= 0; }
  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function safeKey(key) { return key !== '__proto__' && key !== 'constructor' && key !== 'prototype'; }
  function nullable(check) { return function (value) { return value === null || check(value); }; }
  function arrayOf(check) { return function (value) { return Array.isArray(value) && value.every(check); }; }
  function mapOf(check) {
    return function (value) {
      return isRecord(value) && Object.keys(value).every(function (key) { return safeKey(key) && check(value[key], key); });
    };
  }
  // 旧备份可以缺少后续版本新增的字段；已有字段必须符合类型。
  function fields(checks) {
    var keys = Object.keys(checks);
    return function (value) {
      return isRecord(value) && keys.every(function (key) {
        return !has(value, key) || checks[key](value[key]);
      });
    };
  }

  var textList = arrayOf(isString);
  var choice = nullable(isString);
  var answers = mapOf(choice);
  var placements = fields({ top: Number.isFinite, prod: Number.isFinite, rest: Number.isFinite });
  var validTraining = fields({
    maxStep: isCount, reviewing: isBoolean, freeMode: isBoolean, unlockedAll: isBoolean,
    viewMode: function (value) { return ['teach', 'real', 'review'].indexOf(value) >= 0; },
    mode: isString, visited: textList, learned: textList,
    reflections: fields({ diagnosis: isString, experiment: isString }),
    report: nullable(fields({ got: isCount, total: isCount, reflections: isCount })),
    stats: fields({ keywords: isCount }),
    l1: fields({ found: textList, fb: choice, phase: isString, picked: choice, color: isString, pattern: isString }),
    l2: fields({ marks: textList, stage: isString, quiz: choice }),
    l3: fields({ chosen: textList, submitted: isBoolean, bids: placements, bidDone: isBoolean }),
    l4: fields({ p1: choice, p2: choice }),
    l5: fields({ picked: choice, locked: isBoolean }),
    l6: fields({ labels: answers, submitted: isBoolean, view: isString, cid: choice, gid: choice,
      panel: isBoolean, bids: placements, bidInit: isBoolean, bidApplied: isBoolean }),
    d2r: fields({ band: choice, diff: choice }),
    d2p: fields({ price: Number.isFinite, submitted: isBoolean }),
    d2c: fields({ q1: choice, q2: choice }),
    d2w: fields({ labels: answers, submitted: isBoolean }),
    d2l: fields({ title: isString, slots: answers, sel: nullable(isCount), submitted: isBoolean }),
    d2v: fields({ roles: answers, submitted: isBoolean }),
    attr: fields({ step: isCount, picks: answers }),
    d3diag: fields({ picks: answers }),
    d3type: fields({ types: answers, bids: answers, submitted: isBoolean }),
    d3rep: fields({ picks: answers }),
    d3ask: fields({ i: isCount, picks: answers })
  });
  var validSimulation = fields({ step: isCount, score: Number.isFinite, cash: Number.isFinite,
    trust: Number.isFinite, done: isBoolean, log: arrayOf(fields({ text: isString, bad: isBoolean })) });
  var noteFields = fields({ lessonId: isString, createdAt: isCount, updatedAt: isCount });
  var wrongAnswerFields = fields({ count: isCount, lastAt: isCount, cleared: isBoolean, explain: isString, lessonId: isString });
  var backupFields = {
    version: function (value) { return value === DEFAULT.version; },
    profile: fields({ name: isString, goal: isString }),
    lessons: mapOf(fields({ done: isBoolean, at: isCount })),
    notes: arrayOf(function (note) {
      return noteFields(note) && isString(note.id) && isString(note.text);
    }),
    quiz: fields({
      attempts: isCount, correct: isCount,
      history: arrayOf(fields({ at: isCount, correct: isBoolean, moduleId: isString })),
      wrong: mapOf(function (question, key) {
        return wrongAnswerFields(question) && isString(question.q) && isString(question.moduleId) &&
          textList(question.options) && isCount(question.answer) && question.answer < question.options.length && key === qkey(question);
      })
    }),
    sim: function (value) {
      if (!validSimulation(value)) return false;
      if (!has(value, 'step')) return true; // 默认及旧版未开始的模拟订单
      return value.step <= 6 && typeof value.done === 'boolean' && value.done === (value.step === 6) &&
        Number.isFinite(value.score) && Number.isFinite(value.cash) && Number.isFinite(value.trust) && Array.isArray(value.log);
    },
    training: nullable(function (value) { return validTraining(value) && value.v === 2 && isCount(value.step); }),
    review: fields({ done: mapOf(isBoolean), notes: mapOf(isString) }),
    settings: fields({ showEn: isBoolean, dailyGoal: isCount }),
    meta: fields({ createdAt: isCount, lastVisit: isCount, visits: isCount, streak: isCount, lastDay: isString }),
    calc: fields({ inputs: mapOf(Number.isFinite) })
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function deepMerge(base, patch) {
    if (!patch || typeof patch !== 'object') return base;
    Object.keys(patch).forEach(function (k) {
      if (!safeKey(k)) return;
      var v = patch[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        deepMerge(base[k], v);
      } else { base[k] = v; }
    });
    return base;
  }

  function restoreState(payload, strict) {
    var restored = clone(DEFAULT);
    var keys = isRecord(payload) ? Object.keys(payload).filter(function (key) { return has(backupFields, key); }) : [];
    if (strict && !keys.length) throw new Error('文件格式不正确');
    var valid = {};
    keys.forEach(function (key) {
      if (backupFields[key](payload[key])) valid[key] = payload[key];
      else if (strict) throw new Error('备份字段格式不正确：' + key);
    });
    return deepMerge(restored, valid);
  }

  var state = clone(DEFAULT);
  var listeners = [];

  function read() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return null;
      return restoreState(JSON.parse(raw), false);
    } catch (e) { return null; }
  }

  function load() {
    state = read() || clone(DEFAULT);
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
    notify();
  }

  function notify() {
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
      rec.count = (rec.count || 0) + 1; rec.lastAt = Date.now(); rec.cleared = false;
      rec.q = q.q; rec.options = q.options; rec.answer = q.answer; rec.explain = q.explain;
      state.quiz.wrong[k] = rec;
    }
    state.quiz.history.unshift({ at: Date.now(), correct: !!correct, moduleId: q.moduleId });
    state.quiz.history = state.quiz.history.slice(0, 200);
    save();
  }
  function wrongList() {
    return Object.keys(state.quiz.wrong).map(function (k) { return Object.assign({}, state.quiz.wrong[k], { key: k }); })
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
    if (saved) state = saved;
    state.training = data;
    save();
  }

  global.addEventListener('storage', function (event) {
    if (event.key === KEY) state = read() || clone(DEFAULT);
  });

  function saveReviewSection(id, patch) {
    if (!isString(id) || !/^[a-z][a-z0-9-]*$/.test(id) || !safeKey(id) || !isRecord(patch)) return false;
    if (has(patch, 'done') && !isBoolean(patch.done)) return false;
    if (has(patch, 'note') && !isString(patch.note)) return false;
    // 先合并最新持久化记录，写入成功后再更新当前页面的状态。
    var candidate = clone(read() || state);
    if (has(patch, 'done')) candidate.review.done[id] = patch.done;
    if (has(patch, 'note')) candidate.review.notes[id] = patch.note;
    try { global.localStorage.setItem(KEY, JSON.stringify(candidate)); }
    catch (e) { return false; }
    state = candidate;
    notify();
    return true;
  }

  /* ---------- backup ---------- */
  function exportJSON() {
    return JSON.stringify({ app: 'crossborder-journal', exportedAt: new Date().toISOString(), state: state }, null, 2);
  }
  function importJSON(text) {
    var obj = JSON.parse(text);
    if (isRecord(obj) && has(obj, 'app') && obj.app !== 'crossborder-journal') throw new Error('这不是跨境电商手册的备份');
    var candidate = restoreState(isRecord(obj) && has(obj, 'state') ? obj.state : obj, true);
    try { global.localStorage.setItem(KEY, JSON.stringify(candidate)); }
    catch (e) { throw new Error('浏览器存储写入失败'); }
    state = candidate;
    notify();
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
    saveReviewSection: saveReviewSection,
    exportJSON: exportJSON, importJSON: importJSON, reset: reset,
    today: today
  };
})(window);
