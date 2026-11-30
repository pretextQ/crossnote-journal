import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const bank = [
  { moduleId: 'm01', q: '第一题：如何选品？', options: ['正确', '错误'], answer: 0 },
  { moduleId: 'm01', q: '第二题：如何定价？', options: ['正确', '错误'], answer: 0 },
  { moduleId: 'm02', q: '另一模块：如何发货？', options: ['正确', '错误'], answer: 0 }
];

function practiceRuntime() {
  const storage = new Map();
  function button() {
    const events = {};
    return {
      classList: { add() {} }, setAttribute() {},
      addEventListener(type, callback) { events[type] = callback; },
      click() { if (!this.disabled) events.click?.(); }
    };
  }
  let options, controls, html;
  const view = {
    set innerHTML(value) {
      html = value;
      options = Array.from(value.matchAll(/<button[^>]+data-i="\d+"/g), () => button());
      controls = new Map();
      for (const id of ['explain', 'next-btn', 'quiz-restart']) {
        if (value.includes(`id="${id}"`)) controls.set(`#${id}`, button());
      }
      if (controls.has('#next-btn')) controls.get('#next-btn').disabled = true;
    },
    querySelectorAll(selector) { return selector === '#opts .opt' ? options : []; },
    querySelector(selector) { return controls.get(selector) ?? null; }
  };
  const context = vm.createContext({ __QUIZ: bank, location: { hash: '#/practice' }, document: {},
    scrollTo() {}, addEventListener() {},
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) }
  });
  context.window = context;
  for (const file of ['ui', 'store', 'router', 'pages-practice', 'routes']) {
    vm.runInContext(readFileSync(new URL(`../assets/js/${file}.js`, import.meta.url), 'utf8'), context, { filename: file });
  }
  const { router, pages, store } = context.CJ;
  pages.registerAll();
  router.start(view);
  return {
    store,
    open(hash) { context.location.hash = hash; router.render(); },
    get html() { return html; },
    answer(index) { options[index].click(); },
    next() { view.querySelector('#next-btn').click(); },
    restart() { view.querySelector('#quiz-restart').click(); },
    get explanation() { return view.querySelector('#explain').innerHTML; }
  };
}

test('module practice advances through both questions, shows the result and restarts in the same module', () => {
  const app = practiceRuntime();
  const route = '#/practice?module=m01';
  app.open(route);
  assert.match(app.html, /1 \/ 2/);
  app.answer(0);
  app.open(route);
  assert.match(app.explanation, /答对了/);
  assert.equal(app.store.quizStats().attempts, 1);
  app.next();
  assert.match(app.html, /2 \/ 2/);
  app.answer(0);
  app.next();
  assert.match(app.html, /答对 2 \/ 2 题/);
  app.restart();
  assert.match(app.html, /1 \/ 2/);
  assert.doesNotMatch(app.html, /另一模块/);
});

test('wrong-answer review keeps incorrect answers and clears correct answers', () => {
  const app = practiceRuntime();
  const route = '#/practice?mode=wrong';
  app.open(route);
  assert.match(app.html, /没有待复习的错题/);
  app.store.recordAnswer(bank[0], 1, false);
  app.store.recordAnswer(bank[1], 1, false);
  app.open(route);
  assert.match(app.html, /错题复习/);
  assert.match(app.html, /如何选品/);
  app.answer(0);
  app.next();
  assert.equal(app.store.quizStats().wrong, 1);
  assert.match(app.html, /如何定价/);
  app.answer(1);
  app.next();
  assert.match(app.html, /答对 1 \/ 2 题/);
  assert.equal(app.store.quizStats().wrong, 1);
  app.restart();
  assert.match(app.html, /如何定价/);
  app.answer(0);
  app.next();
  assert.match(app.html, /答对 1 \/ 1 题/);
  assert.equal(app.store.quizStats().wrong, 0);
  app.open('#/practice');
  app.open(route);
  assert.match(app.html, /没有待复习的错题/);
});
