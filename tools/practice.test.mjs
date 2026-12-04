import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bank = [
  { moduleId: 'm01', q: '第一题：如何选品？', prompt: '新题干：如何选品？', options: ['正确', '错误'], answer: 0 },
  { moduleId: 'm01', q: '第二题：如何定价？', options: ['正确', '错误'], answer: 0 },
  { moduleId: 'm02', q: '另一模块：如何发货？', options: ['正确', '错误'], answer: 0 }
];

function runtime() {
  const storage = new Map();
  const location = { hash: '#/practice' };
  const math = Object.create(Math);
  math.random = () => 0;
  function element() {
    const events = {};
    return {
      classList: { add() {} }, setAttribute() {},
      addEventListener(type, callback) { events[type] = callback; },
      emit(type, event) { events[type]?.(event); },
      click() { if (!this.disabled) this.emit('click'); },
      focus() { this.focused = true; }
    };
  }
  let options, simButtons, controls, html;
  const view = {
    set innerHTML(value) {
      html = value;
      options = Array.from(value.matchAll(/data-i="\d+"><span[^>]*>[^<]*<\/span><span>([^<]*)/g),
        ([, text]) => Object.assign(element(), { text }));
      simButtons = Array.from(value.matchAll(/<button data-sim="\d+"/g), () => element());
      controls = new Map();
      for (const id of ['explain', 'next-btn', 'quiz-restart', 'sim-reset', 'nq', 'notes-results', 'notes-count']) {
        if (value.includes('id="' + id + '"')) controls.set('#' + id, element());
      }
      if (controls.has('#next-btn')) controls.get('#next-btn').disabled = true;
    },
    querySelectorAll(selector) {
      if (selector === '#opts .opt') return options;
      if (selector === '[data-sim]') return simButtons;
      return [];
    },
    querySelector(selector) { return controls.get(selector) ?? null; }
  };
  const context = vm.createContext({ __QUIZ: bank, location, document: {}, Math: math,
    history: { replaceState(_state, _title, hash) { location.hash = hash; } },
    scrollTo() {}, addEventListener() {},
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) }
  });
  context.window = context;
  for (const file of ['ui', 'store', 'router', 'pages-practice', 'pages-sim', 'routes']) {
    const script = readFileSync(new URL('../assets/js/' + file + '.js', import.meta.url), 'utf8');
    vm.runInContext(script, context, { filename: file });
  }
  const { router, pages, store, ui } = context.CJ;
  ui.toast = () => {};
  pages.registerAll();
  router.start(view);
  return {
    store,
    open(hash) { location.hash = hash; router.render(); },
    get html() { return html; },
    get hash() { return location.hash; },
    get explanation() { return view.querySelector('#explain').innerHTML; },
    optionTexts() { return options.map((option) => option.text); },
    answer(text) { options.find((option) => option.text === text).click(); },
    chooseSim(index) { simButtons[index].click(); },
    control(id) { return view.querySelector('#' + id); },
    next() { view.querySelector('#next-btn').click(); },
    restart() { view.querySelector('#quiz-restart').click(); }
  };
}

test('module practice advances through both questions, shows the result and restarts in the same module', () => {
  const app = runtime();
  const route = '#/practice?module=m01';
  app.open(route);
  assert.match(app.html, /1 \/ 2/);
  assert.deepEqual(app.optionTexts(), ['错误', '正确']);
  app.answer('正确');
  app.open(route);
  assert.deepEqual(app.optionTexts(), ['错误', '正确']);
  assert.match(app.explanation, /答对了/);
  assert.equal(app.store.quizStats().attempts, 1);
  app.next();
  assert.match(app.html, /2 \/ 2/);
  app.answer('正确');
  app.next();
  assert.match(app.html, /答对 2 \/ 2 题/);
  app.restart();
  assert.match(app.html, /1 \/ 2/);
  assert.doesNotMatch(app.html, /另一模块/);
});

test('wrong-answer review keeps incorrect answers and clears correct answers', () => {
  const app = runtime();
  const route = '#/practice?mode=wrong';
  app.open(route);
  assert.match(app.html, /没有待复习的错题/);
  app.store.recordAnswer(bank[0], 1, false);
  app.store.recordAnswer(bank[1], 1, false);
  app.open(route);
  assert.match(app.html, /错题复习/);
  assert.match(app.html, /新题干：如何选品/);
  app.answer('正确');
  app.next();
  assert.equal(app.store.quizStats().wrong, 1);
  assert.match(app.html, /如何定价/);
  app.answer('错误');
  app.next();
  assert.match(app.html, /答对 1 \/ 2 题/);
  assert.equal(app.store.quizStats().wrong, 1);
  app.restart();
  assert.match(app.html, /如何定价/);
  app.answer('正确');
  app.next();
  assert.match(app.html, /答对 1 \/ 1 题/);
  assert.equal(app.store.quizStats().wrong, 0);
  app.open('#/practice');
  app.open(route);
  assert.match(app.html, /没有待复习的错题/);
});

test('wrong-answer review uses refreshed question options and preserves an unmatched saved question', () => {
  const app = runtime();
  const current = bank[0];
  const old = { ...current, options: ['旧正确答案', '旧干扰项'] };
  const archived = { ...old, q: '旧版已移除的题目' };
  app.store.recordAnswer(old, 1, false);
  app.store.recordAnswer(archived, 1, false);
  app.open('#/practice?mode=wrong');
  assert.match(app.html, /新题干：如何选品/);
  assert.deepEqual(app.optionTexts(), ['错误', '正确']);
  app.answer('错误');
  assert.match(app.explanation, /正确答案：B/);
  assert.deepEqual(Array.from(app.store.wrongList()[0].options), current.options);
  app.next();
  assert.deepEqual(app.optionTexts(), ['旧干扰项', '旧正确答案']);
  app.answer('旧正确答案');
  assert.equal(app.store.quizStats().wrong, 1);
});

test('one simulation choice advances one step across rerenders and reset', () => {
  const app = runtime();
  app.open('#/sim');
  for (const title of ['收到询盘', '报价', '收款', '发货', '售后', '复盘']) {
    assert.match(app.html, new RegExp('步 · ' + title));
    app.chooseSim(0);
    assert.equal(app.store.state.sim.step, app.store.state.sim.log.length);
  }
  assert.equal(app.store.state.sim.step, 6);
  assert.match(app.html, /最终评分 A/);
  app.control('sim-reset').click();
  assert.equal(app.store.state.sim.step, 0);
  assert.match(app.html, /收到询盘/);
  app.chooseSim(0);
  assert.equal(app.store.state.sim.step, 1);
});

test('note search keeps its input while filtering, updating the URL and deleting a result', () => {
  const app = runtime();
  const match = { id: 'stock-note', text: '补货天数', createdAt: 1 };
  app.store.importJSON(JSON.stringify({ notes: [match, { id: 'ads-note', text: '广告复盘', createdAt: 2 }] }));
  app.open('#/notes');
  const input = app.control('nq');
  input.value = '补货';
  input.emit('input');
  assert.equal(app.control('nq'), input);
  assert.equal(app.hash, '#/notes?q=' + encodeURIComponent('补货'));
  assert.match(app.control('notes-results').innerHTML, /补货天数/);
  assert.doesNotMatch(app.control('notes-results').innerHTML, /广告复盘/);
  app.control('notes-results').emit('click', { target: { closest: () => ({ getAttribute: () => match.id }) } });
  assert.match(app.control('notes-results').innerHTML, /没有匹配的笔记/);
  assert.equal(app.control('notes-count').textContent, '共 1 条');
  assert.equal(input.focused, true);
});
