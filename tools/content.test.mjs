import test from 'node:test';
import assert from 'node:assert/strict';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');

function fixture(t) {
  const parent = path.resolve(tmpdir());
  const directory = mkdtempSync(path.join(parent, 'crossnote-content-'));
  t.after(() => {
    if (path.dirname(directory) === parent) rmSync(directory, { recursive: true, force: true });
  });
  mkdirSync(path.join(directory, 'tools'));
  cpSync(path.join(root, 'tools', 'validate-content.mjs'), path.join(directory, 'tools', 'validate-content.mjs'));
  cpSync(path.join(root, 'assets', 'js', 'data'), path.join(directory, 'assets', 'js', 'data'), { recursive: true });
  return {
    append(relative, script) {
      appendFileSync(path.join(directory, 'assets', 'js', 'data', relative), '\n;' + script + '\n');
    },
    validate(...args) {
      return spawnSync(process.execPath, ['tools/validate-content.mjs', ...args], { cwd: directory, encoding: 'utf8' });
    }
  };
}

test('module validation reports cross-module duplicates and keeps other modules’ local warnings scoped', (t) => {
  const state = fixture(t);
  state.append('modules/m05.js', "window.__MODULES.at(-1).lessons[0].title = window.__MODULES.find(m => m.id === 'm03').lessons[0].title; window.__MODULES.at(-1).lessons[0].minutes = 22;");
  state.append('quiz/q05.js', "window.__QUIZ.find(q => q.moduleId === 'm05').q = window.__QUIZ[0].q;");
  const selected = state.validate('--module', 'm03');
  assert.equal(selected.status, 1);
  assert.match(selected.stdout, /课时标题重复/);
  assert.match(selected.stdout, /题干重复/);
  assert.doesNotMatch(selected.stdout, /22 分钟/);
  assert.match(state.validate().stdout, /22 分钟/);
});

test('the validator enforces published content totals and rejects non-text options', (t) => {
  const state = fixture(t);
  state.append('modules/m01.js', 'window.__MODULES[0].lessons.pop();');
  state.append('quiz/q01.js', "window.__QUIZ.splice(window.__QUIZ.findIndex(q => q.lessonId === 'm01l6'), 1); window.__QUIZ[0].options[0] = {};");
  state.append('glossary.js', 'window.__GLOSSARY.pop();');
  state.append('compare.js', 'window.__COMPARE.pop();');
  const result = state.validate();
  assert.equal(result.status, 1);
  for (const [name, total] of [['课时', 54], ['题目', 89], ['术语', 119], ['对比组', 11]]) {
    assert.match(result.stdout, new RegExp(name + '总量应为 ' + total));
  }
  assert.match(result.stdout, /options 必须是 4 个非空字符串/);
});

test('semantic warnings flag listed counts, allocations and repeated clauses while leaving ranges alone', (t) => {
  const state = fixture(t);
  state.append('modules/m01.js', [
    "const firstLesson = window.__MODULES[0].lessons[0];",
    "const heading = firstLesson.sections.findIndex(s => s.type === 'h');",
    "firstLesson.sections.splice(heading, 2, { type: 'h', text: '三种验证方法' }, { type: 'list', items: ['测试联系记录', '核对课程要点', '检查收件时间', '梳理费用明细'] });",
    "firstLesson.sections.find(s => s.type === 'p').text += '把这些库存事件和处理动作固化成一套流程，再留给同事查阅。把这些库存事件和处理动作固化成一套流程，交接会更轻松。运营占四成，库存占三成，推广占两成，剩下两成留给复盘。';",
    "firstLesson.sections.find(s => s.type === 'table').head[1] = '预算占比';",
    "firstLesson.sections.find(s => s.type === 'table').rows.forEach((row, index) => { row[1] = index ? '40%' : '70%'; });",
    "const otherTable = window.__MODULES[0].lessons[1].sections.find(s => s.type === 'table');",
    "otherTable.head[1] = '费用占比';",
    "otherTable.rows.forEach(row => { row[1] = '30%–90%'; });"
  ].join('\n'));
  const result = state.validate();
  assert.match(result.stdout, /声明 三种，相邻区块有 4 项/);
  assert.match(result.stdout, /段中有重复句段/);
  assert.match(result.stdout, /同一分配的比例合计 110%/);
  assert.match(result.stdout, /\[m01\]m01l1 同一分配的比例合计 (?:1[5-9]\d|[2-9]\d\d)%/);
  assert.doesNotMatch(result.stdout, /\[m01\]m01l2 同一分配的比例合计/);
});
