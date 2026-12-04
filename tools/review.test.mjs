import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

function runtime(storage = new Map()) {
  const context = vm.createContext({
    document: {}, addEventListener() {},
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    }
  });
  context.window = context;
  for (const file of ['assets/js/ui.js', 'assets/js/store.js', 'assets/js/pages-core.js',
    'assets/js/data/review-a.js', 'assets/js/data/review-b.js', 'assets/js/pages-review.js']) {
    vm.runInContext(read(file), context, { filename: file });
  }
  return { context, storage, store: context.CJ.store };
}

test('all review chapters render with complete tables, unique IDs and no contact details', () => {
  const { context } = runtime();
  const sections = context.__REVIEW_SECTIONS;
  assert.equal(sections.length, 12);
  assert.equal(new Set(sections.map(section => section.id)).size, 12);
  const questions = sections.flatMap(section => section.questions.map(question =>
    question.q.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
  ));
  assert.equal(new Set(questions).size, questions.length);
  for (const section of sections) {
    assert.ok(section.sections.length > 0, section.id);
    for (const block of section.sections) {
      if (block.type === 'table') {
        for (const row of block.rows) assert.equal(row.length, block.head.length, section.id);
      }
    }
    const html = context.CJ.pages.review({}, { section: section.id });
    assert.ok(html.includes(section.title), section.id);
    assert.doesNotMatch(html, /undefined|\[object Object\]/);
  }
  assert.doesNotMatch(JSON.stringify(sections), /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\b1[3-9]\d{9}\b/i);
});

test('example links keep the two search term samples distinct', () => {
  const { context } = runtime();
  const excel = context.CJ.pages.review({}, { section: 'excel' });
  const profit = context.CJ.pages.review({}, { section: 'profit' });
  assert.match(excel, /浴室五金 Excel 样表/);
  assert.match(excel, /243 美元/);
  assert.match(profit, /理线夹面试综合题的同一周数据/);
  assert.match(profit, /归因销售额 120 ＋ 96/);
  assert.match(profit, /href="#\/practice\?mode=interview"/);
  assert.match(profit, /aria-label="文本示例"/);
});

test('review notes and completion survive reload, backup, import and reset', () => {
  const app = runtime();
  assert.equal(app.store.saveReviewSection('excel', { done: true, note: '我的真实报表案例' }), true);
  const restored = runtime(app.storage);
  restored.store.load();
  assert.equal(restored.store.state.review.notes.excel, '我的真实报表案例');
  assert.equal(restored.store.state.review.done.excel, true);
  const backup = restored.store.exportJSON();
  restored.store.reset();
  assert.equal(Object.keys(restored.store.state.review.notes).length, 0);
  restored.store.importJSON(backup);
  assert.equal(restored.store.state.review.notes.excel, '我的真实报表案例');
  assert.equal(restored.store.state.review.done.excel, true);
  assert.equal(restored.store.overall().done, 0, 'review progress does not count as course completion');
});

test('legacy backups default review records and malformed review imports keep existing records', () => {
  const { store } = runtime();
  store.importJSON(JSON.stringify({ notes: [] }));
  assert.equal(Object.keys(store.state.review.notes).length, 0);
  store.saveReviewSection('resume', { note: '已保存的回答' });
  const before = store.exportJSON();
  for (const review of [null, { done: { resume: 'yes' } }, { notes: { resume: 123 } },
    JSON.parse('{"notes":{"__proto__":"unsafe"}}')]) {
    assert.throws(() => store.importJSON(JSON.stringify({ review })));
    assert.deepEqual(JSON.parse(store.exportJSON()).state, JSON.parse(before).state);
  }
});

test('review saves preserve newer course notes and other review sections from another tab', () => {
  const a = runtime();
  const b = runtime(a.storage);
  b.store.addNote('m01l1', '另一标签页课程笔记');
  b.store.saveReviewSection('listing', { note: '另一节回答' });
  a.store.saveReviewSection('excel', { note: '当前回答' });
  assert.equal(a.store.state.notes[0].text, '另一标签页课程笔记');
  assert.equal(a.store.state.review.notes.listing, '另一节回答');
  assert.equal(a.store.state.review.notes.excel, '当前回答');
});

test('failed review storage writes and invalid updates preserve the previous state', () => {
  const { store, context, storage } = runtime();
  store.saveReviewSection('resume', { note: '原回答' });
  const before = JSON.parse(store.exportJSON()).state;
  const saved = storage.get('crossborder.cj.v1');
  context.localStorage.setItem = () => { throw new Error('quota exceeded'); };
  assert.equal(store.saveReviewSection('resume', { note: '无法保存' }), false);
  assert.equal(store.saveReviewSection('__proto__', { done: true }), false);
  assert.equal(store.saveReviewSection('resume', { done: 'yes' }), false);
  assert.deepEqual(JSON.parse(store.exportJSON()).state, before);
  assert.equal(storage.get('crossborder.cj.v1'), saved);
});

test('saved answer HTML is escaped when the chapter renders', () => {
  const { store, context } = runtime();
  store.saveReviewSection('resume', { note: '</textarea><img src=x onerror=alert(1)>' });
  const html = context.CJ.pages.review({}, { section: 'resume' });
  assert.doesNotMatch(html, /<img src=x/);
  assert.match(html, /&lt;\/textarea&gt;/);
});
