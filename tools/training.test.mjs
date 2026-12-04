import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const read = file => readFileSync(path.join(root, file), 'utf8');
function runtime(storage = new Map(), search = '', hash = '') {
  const nodes = new Map();
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '', style: {}, dataset: {},
      classList: { add() {}, remove() {}, contains() { return false; } },
      setAttribute() {}, getAttribute() { return null; }, querySelector() { return null; },
      querySelectorAll() { return []; }, appendChild() {}, remove() {}, focus() {} });
    return nodes.get(id);
  }
  const context = vm.createContext({ console, URLSearchParams, Date, Number, setTimeout() {},
    location: { search, hash }, scrollY: 0, scrollTo() {}, addEventListener() {},
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    document: { getElementById: node, querySelector() { return null; }, querySelectorAll() { return []; },
      addEventListener() {}, createElement: () => node('new'), body: node('body') }
  });
  context.window = context;
  for (const file of ['assets/js/store.js', 'assets/js/data/training.js', 'assets/training/training.js']) {
    vm.runInContext(read(file), context, { filename: file });
  }
  return { context, storage, nodes };
}

test('all 21 training screens render, and every course link exists', () => {
  const { context: c } = runtime();
  assert.equal(c.STEPS.length, 21);
  for (const step of c.STEPS) {
    assert.equal(typeof step.render(), 'string', step.id);
    const meta = c.__TRAINING.steps.find(row => row[0] === step.id);
    assert.ok(meta, step.id);
    assert.match(read('assets/js/data/modules/' + meta[3].slice(0, 3) + '.js'), new RegExp("id: ['\"]" + meta[3] + "['\"]"));
  }
});

test('displayed costs reconcile with contribution and recommendation follows the model', () => {
  const { context: c } = runtime();
  assert.equal(c.D2_COSTS.purchase + c.D2_COSTS.freight + c.D2_COSTS.fulfillment, 8.25);
  assert.ok(Math.abs(c.d2Calc(19.99).unit - 5.9429) < 0.000001);
  const best = c.d2BestPrice();
  assert.equal(best.price, 16.49);
  for (let cents = 1199; cents <= 2199; cents += 50) assert.ok(c.d2Calc(cents / 100).total <= best.total);
  c.APP.d2p.price = best.price;
  c.APP.d2p.submitted = true;
  assert.match(c.renderD2Price(), /定得不错/);
  c.APP.d2p.price = 21.99;
  assert.match(c.renderD2Price(), /最高点约为 \$16.49/);
});

test('keyword action labels keep separate colors before submission', () => {
  const { context: c } = runtime();
  Object.assign(c.APP.l6, { view: 'keywords', cid: 'c1', gid: 'g1' });
  const keyword = c.KW_GID.indexOf('g1');
  for (const [label, style] of [['提高竞价', 'up'], ['降低竞价', 'down'], ['否定', 'neg']]) {
    c.APP.l6.labels[keyword] = label;
    const html = c.renderL6();
    assert.match(html, new RegExp('class="tagbtn ' + style + '"[^>]*>' + label));
  }
});

test('training chart labels track the simulated data', () => {
  const { context: c } = runtime();
  const pricing = c.renderD2Price();
  assert.match(pricing, /id="pr-marker" x1="40\.00"/);
  assert.match(pricing, /left:40\.00%">\$15\.99/);
  assert.match(pricing, /left:80\.00%">\$19\.99/);
  assert.match(c.renderD2Comp(), /第 40 至 60 天：#697 至 #757/);
  assert.match(c.D2_Q1.opts[0].fb, /第 39 天再次改善/);
});

test('title initial check matches complete risk terms', () => {
  const { context: c } = runtime();
  const passes = title => c.d2CheckTitle(title).find(check => check.k === 'safe').ok;
  assert.ok(passes('VOLTPEAK Car Charger with Warranty Guaranteed'));
  assert.ok(!passes('VOLTPEAK Car Charger – Best in Class'));
  assert.ok(!passes('VOLTPEAK Car Charger (#1)'));
});

test('reading and jumping do not award assessment points', () => {
  const { context: c } = runtime(new Map(), '?mode=review', '#d3p');
  assert.equal(c.trainingReport().got, 0);
  assert.equal(c.__TRAINING.summary(c.APP.snapshot()).visited, 1);
  c.APP.learn('ACOS');
  assert.equal(c.APP.learned.length, 1);
  assert.equal(c.trainingReport().got, 0);
  assert.equal(c.d2CheckTitle('').filter(row => row.ok).length, 0);
});

test('title drafts, sliders, term reading and reflections survive reloading and review jumps', () => {
  const initial = runtime();
  const c = initial.context;
  c.APP.d2l.typing('VOLTPEAK 65W USB-C Car Charger, Fast Charging for iPhone');
  c.APP.d2p.setPrice('16.49');
  c.APP.learn('CPC');
  c.APP.reflect('diagnosis', '先检查归因窗口，再比较搜索词和广告位。');
  const restored = runtime(initial.storage, '?mode=review', '#d2p').context;
  assert.equal(restored.APP.d2p.price, 16.49);
  assert.match(restored.APP.d2l.title, /^VOLTPEAK/);
  assert.ok(restored.APP.learned.includes('CPC'));
  assert.match(restored.APP.reflections.diagnosis, /归因窗口/);
  assert.equal(restored.STEPS[restored.APP.step].id, 'd2p');
  assert.equal(restored.APP.maxStep, 0, 'review jump must not pretend sequential completion');
});

test('review navigation and repeated reloads preserve the sequential unlock point', () => {
  const initial = runtime();
  initial.context.APP.go();
  const review = runtime(initial.storage, '?mode=review', '#d2r').context;
  review.APP.go();
  review.APP.jumpTerm('ACOS');
  review.APP.goTo(review.STEPS.length - 1);
  assert.equal(review.APP.maxStep, 1);

  const restored = runtime(initial.storage, '?mode=review', '#d3p').context;
  assert.equal(restored.STEPS[restored.APP.step].id, 'd3p');
  assert.equal(restored.APP.maxStep, 1);
  restored.APP.setViewMode('teach');
  assert.equal(restored.APP.step, 1);
  assert.equal(restored.APP.allUnlocked(), false);
  restored.APP.go();
  assert.equal(restored.APP.maxStep, 2);
});

test('backup round trip includes training; training saves and resets preserve course notes', () => {
  const { context: c } = runtime();
  c.CJ.store.markDone('m01l1');
  c.CJ.store.addNote('m01l1', '课程笔记');
  c.APP.reflect('experiment', '调整一个变量，观察完整周期内的贡献与成交。');
  const backup = c.CJ.store.exportJSON();
  c.CJ.store.reset();
  c.CJ.store.importJSON(backup);
  assert.equal(c.CJ.store.isDone('m01l1'), true);
  assert.equal(c.CJ.store.state.notes.length, 1);
  assert.match(c.CJ.store.state.training.reflections.experiment, /一个变量/);
  c.APP.reset();
  assert.equal(c.CJ.store.isDone('m01l1'), true);
  assert.equal(c.CJ.store.state.notes.length, 1);
  assert.equal(c.CJ.store.state.training.reflections.experiment, '');
});

test('saving training merges notes written by another tab', () => {
  const a = runtime();
  const b = runtime(a.storage);
  b.context.CJ.store.addNote('m01l2', '另一标签页的新笔记');
  a.context.APP.reflect('diagnosis', '有依据的判断');
  assert.equal(a.context.CJ.store.state.notes[0].text, '另一标签页的新笔记');
});

test('invalid backup data and failed storage writes preserve the current records', () => {
  const { context: c, storage } = runtime();
  const store = c.CJ.store;
  store.addNote('m01l1', '原有笔记');
  const before = JSON.parse(store.exportJSON()).state;
  const saved = storage.get('crossborder.cj.v1');

  for (const input of [[], {}, { app: 'other', state: before }, { notes: null }, { notes: [null] },
    { meta: null }, { quiz: { wrong: { q: { options: null } } } }, { sim: { step: 9 } },
    { training: { v: 2, step: 2, l2: { quiz: 1 } } }]) {
    assert.throws(() => store.importJSON(JSON.stringify(input)));
    assert.deepEqual(JSON.parse(store.exportJSON()).state, before);
    assert.equal(storage.get('crossborder.cj.v1'), saved);
  }

  c.localStorage.setItem = () => { throw new Error('quota exceeded'); };
  assert.throws(() => store.importJSON(JSON.stringify({ notes: [] })), /写入失败/);
  assert.deepEqual(JSON.parse(store.exportJSON()).state, before);
  assert.equal(storage.get('crossborder.cj.v1'), saved);
});

test('a legacy unwrapped backup can still restore notes, wrong answers and an in-progress simulation', () => {
  const { context: c, storage } = runtime();
  const store = c.CJ.store;
  store.addNote('m01l1', '旧备份笔记');
  store.recordAnswer({ moduleId: 'm01', q: '题目', options: ['甲', '乙'], answer: 0 }, 1, false);
  store.saveSim({ step: 1, score: 60, cash: 0, trust: 55, done: false, log: [{ text: '第一个选择', bad: false }] });
  const legacy = JSON.parse(store.exportJSON()).state;
  delete legacy.training;
  store.reset();
  store.importJSON(JSON.stringify(legacy));
  const restored = runtime(storage).context.CJ.store;
  assert.equal(restored.state.notes[0].text, '旧备份笔记');
  assert.equal(restored.wrongList()[0].q, '题目');
  assert.equal(restored.state.sim.step, 1);
});

test('reflection text is escaped in reports and blank work earns no reflection completion', () => {
  const { context: c } = runtime();
  c.APP.reflect('diagnosis', '<img src=x onerror=alert(1)>');
  c.APP.reflect('experiment', '   ');
  const html = c.reflectionFields();
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('&lt;img'));
  assert.equal(c.trainingReport().reflections, 1);
});

test('writing the title last enables submission, clearing it disables submission', () => {
  const { context: c, nodes } = runtime();
  c.D2_BULLETS.forEach((item, i) => { c.APP.d2l.slots[i] = item.ans; });
  c.APP.d2l.typing('VOLTPEAK 65W Car Charger');
  assert.equal(nodes.get('listing-submit').disabled, false);
  c.APP.d2l.typing('');
  assert.equal(nodes.get('listing-submit').disabled, true);
});

test('submitted practice branches remain renderable', () => {
  const { context: c } = runtime();
  c.APP.l1.found = ['buybox', 'image2', 'review']; c.APP.l1.phase = 'priority';
  c.APP.l2.marks = ['c1', 'c4']; c.APP.l2.stage = 'result';
  c.APP.l3.submitted = true; c.APP.l3.bidDone = true;
  c.APP.l4.p1 = 'b'; c.APP.l4.p2 = 'a';
  c.APP.l5.picked = 'd3'; c.APP.l5.locked = true;
  c.APP.l6.submitted = true; c.APP.l6.bidApplied = true;
  c.APP.d2w.submitted = true; c.APP.d2l.submitted = true; c.APP.d2v.submitted = true;
  c.APP.d3type.submitted = true;
  for (const step of c.STEPS) assert.equal(typeof step.render(), 'string', step.id);
});
