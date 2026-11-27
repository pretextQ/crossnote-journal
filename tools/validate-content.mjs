#!/usr/bin/env node
/* 静态内容校验：node tools/validate-content.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'assets', 'js', 'data');

const ctx = { window: {} };
vm.createContext(ctx);

function load(rel) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) return false;
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: rel });
  return true;
}

const errors = [];
const warns = [];
function err(msg) { errors.push(msg); }
function warn(msg) { warns.push(msg); }

const MODULE_IDS = Array.from({ length: 9 }, (_, i) => 'm' + String(i + 1).padStart(2, '0'));
const SECTION_TYPES = new Set(['p', 'h', 'list', 'table', 'callout', 'steps']);

for (const id of MODULE_IDS) {
  const rel = `assets/js/data/modules/${id}.js`;
  if (!load(rel)) err(`缺少模块文件：${rel}`);
}
for (let i = 1; i <= 9; i++) {
  const rel = `assets/js/data/quiz/q${String(i).padStart(2, '0')}.js`;
  if (!load(rel)) err(`缺少题库文件：${rel}`);
}
load('assets/js/data/glossary.js');
load('assets/js/data/compare.js');
if (!load('assets/js/data/ai-workflows.js')) err('缺少 AI 实操分享文件');

const mods = ctx.window.__MODULES || [];
const quiz = ctx.window.__QUIZ || [];
const gloss = ctx.window.__GLOSSARY || [];
const cmp = ctx.window.__COMPARE || [];
const workflows = ctx.window.__AI_WORKFLOWS;

if (mods.length !== 9) err(`模块数量应为 9，实际 ${mods.length}`);
if (gloss.length < 40) warn(`术语只有 ${gloss.length} 条`);
if (cmp.length < 4) warn(`对比表只有 ${cmp.length} 组`);

const seenIds = new Set();
const seenLesson = new Set();
let totalChars = 0;
let totalLessons = 0;

const STR = (v) => typeof v === 'string' && v.trim().length > 0;

for (const m of mods) {
  const tag = `[${m.id || '?'}]`;
  if (!STR(m.id)) err(`${tag} 缺少 id`);
  if (seenIds.has(m.id)) err(`${tag} id 重复`);
  seenIds.add(m.id);
  for (const k of ['no', 'title', 'level', 'subtitle', 'intro']) {
    if (!STR(m[k])) err(`${tag} 缺少字段 ${k}`);
  }
  if (!/^\d{2}$/.test(m.no || '')) err(`${tag} no 必须是两位字符串`);
  if (!['入门', '进阶', '实战'].includes(m.level)) err(`${tag} level 非法：${m.level}`);
  if (!Array.isArray(m.outcomes) || m.outcomes.length !== 3) err(`${tag} outcomes 必须 3 条`);
  if (!Array.isArray(m.lessons) || m.lessons.length !== 3) err(`${tag} 课时数必须为 3，实际 ${(m.lessons || []).length}`);
  const sumMin = (m.lessons || []).reduce((a, l) => a + (l.minutes || 0), 0);
  if (m.minutes && sumMin && Math.abs(m.minutes - sumMin) > 25) warn(`${tag} 模块时长 ${m.minutes} 与课时合计 ${sumMin} 相差较大`);

  for (const l of m.lessons || []) {
    const lt = `${tag}${l.id || '?'}`;
    if (!STR(l.id)) err(`${lt} 缺少课时 id`);
    if (seenLesson.has(l.id)) err(`${lt} 课时 id 重复`);
    seenLesson.add(l.id);
    if (!String(l.id || '').startsWith(m.id + 'l')) err(`${lt} 课时 id 应为 ${m.id}l<n>`);
    if (!STR(l.title)) err(`${lt} 缺少 title`);
    if (!STR(l.summary)) err(`${lt} 缺少 summary`);
    if (!Array.isArray(l.keyPoints) || l.keyPoints.length < 3) err(`${lt} keyPoints 至少 3 条`);
    const secs = l.sections || [];
    if (secs.length < 4 || secs.length > 8) err(`${lt} sections 应为 4-8 个，实际 ${secs.length}`);
    totalLessons++;

    const counts = {};
    secs.forEach((s, i) => {
      counts[s.type] = (counts[s.type] || 0) + 1;
      if (!SECTION_TYPES.has(s.type)) { err(`${lt} 第 ${i + 1} 个区块类型非法：${s.type}`); return; }
      if (s.type === 'p' || s.type === 'h') {
        if (!STR(s.text)) err(`${lt} 第 ${i + 1} 个 ${s.type} 缺少 text`);
        else totalChars += s.text.length;
      }
      if (s.type === 'list') {
        if (!Array.isArray(s.items) || s.items.length < 2) err(`${lt} 第 ${i + 1} 个 list 条目过少`);
        (s.items || []).forEach((it) => { if (typeof it !== 'string') err(`${lt} list 条目必须是字符串`); else totalChars += it.length; });
      }
      if (s.type === 'table') {
        if (!Array.isArray(s.head) || s.head.length < 2) err(`${lt} 第 ${i + 1} 个 table 表头异常`);
        (s.rows || []).forEach((r, ri) => {
          if (!Array.isArray(r)) { err(`${lt} table 第 ${ri + 1} 行不是数组`); return; }
          if (r.length !== (s.head || []).length) err(`${lt} 第 ${i + 1} 个 table 第 ${ri + 1} 行列数 ${r.length} ≠ 表头 ${(s.head || []).length}`);
          r.forEach((c) => { if (typeof c !== 'string') err(`${lt} table 单元格必须是字符串`); else totalChars += c.length; });
        });
      }
      if (s.type === 'callout') {
        if (!['tip', 'warn', 'note', 'quote'].includes(s.tone)) err(`${lt} 第 ${i + 1} 个 callout tone 非法：${s.tone}`);
        if (!STR(s.text)) err(`${lt} 第 ${i + 1} 个 callout 缺少 text`);
        else totalChars += s.text.length;
      }
      if (s.type === 'steps') {
        if (!Array.isArray(s.items) || s.items.length < 2) err(`${lt} 第 ${i + 1} 个 steps 条目过少`);
        (s.items || []).forEach((it) => {
          if (!it || !STR(it.title) || !STR(it.text)) err(`${lt} steps 条目需要 title 与 text`);
          else totalChars += it.title.length + it.text.length;
        });
      }
      // 规范检查：不要 Markdown / HTML / 外链
      const blob = JSON.stringify(s);
      if (/\*\*|^#{1,6}\s|\]\s*\(/m.test(blob)) warn(`${lt} 第 ${i + 1} 个区块疑似包含 Markdown 标记`);
      if (/<[a-zA-Z/][^>]*>/.test(blob)) warn(`${lt} 第 ${i + 1} 个区块疑似包含 HTML 标签`);
      if (/https?:\/\//.test(blob)) warn(`${lt} 第 ${i + 1} 个区块包含外链`);
    });
    if (!counts.table && !counts.steps) err(`${lt} 至少需要一个 table 或 steps`);
    if (!counts.h) warn(`${lt} 没有小标题`);
  }
}

// 题库
const qSeen = new Set();
for (const q of quiz) {
  const tag = `[quiz ${q.moduleId || '?'}]`;
  if (!STR(q.q)) err(`${tag} 缺少题干`);
  if (qSeen.has(q.q)) err(`${tag} 题干重复：${q.q.slice(0, 20)}`);
  qSeen.add(q.q);
  if (!Array.isArray(q.options) || q.options.length !== 4) err(`${tag} options 必须 4 个`);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) err(`${tag} answer 必须是 0-3`);
  if (!STR(q.explain)) err(`${tag} 缺少 explain`);
  if (!seenIds.has(q.moduleId)) err(`${tag} moduleId 不存在`);
}
for (const id of MODULE_IDS) {
  const n = quiz.filter((q) => q.moduleId === id).length;
  if (n === 0) err(`[${id}] 没有题目`);
  else if (n < 4) warn(`[${id}] 只有 ${n} 道题`);
}

// 术语
const termSeen = new Set();
for (const g of gloss) {
  if (!STR(g.term) || !STR(g.def)) err(`[glossary] 词条不完整：${g.term || '(空)'}`);
  if (termSeen.has(g.term)) err(`[glossary] 词条重复：${g.term}`);
  termSeen.add(g.term);
}

// 对比表
for (const g of cmp) {
  if (!STR(g.id) || !STR(g.title)) err('[compare] 缺少 id 或 title');
  if (!Array.isArray(g.head) || g.head.length < 3) err(`[compare ${g.id}] 表头异常`);
  (g.rows || []).forEach((r, i) => {
    if (!Array.isArray(r) || r.length !== g.head.length) err(`[compare ${g.id}] 第 ${i + 1} 行列数不对齐`);
  });
}

// AI 实操分享
const workflowIds = new Set();
if (!Array.isArray(workflows) || workflows.length === 0) err('至少需要一篇 AI 实操分享');
for (const work of Array.isArray(workflows) ? workflows : []) {
  if (!work || typeof work !== 'object') { err('[ai] 分享必须是对象'); continue; }
  const tag = `[ai ${work.id || '?'}]`;
  if (!STR(work.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(work.id)) err(`${tag} id 应为小写字母、数字及连字符`);
  if (workflowIds.has(work.id)) err(`${tag} id 重复`);
  workflowIds.add(work.id);
  for (const key of ['title', 'category', 'icon', 'summary', 'scenario', 'input', 'prompt', 'example']) {
    if (!STR(work[key])) err(`${tag} 缺少字段 ${key}`);
  }
  if (!['sage', 'blue', 'clay'].includes(work.tone)) err(`${tag} tone 非法`);
  for (const key of ['steps', 'checks']) {
    if (!Array.isArray(work[key]) || !work[key].length || !work[key].every(STR)) err(`${tag} ${key} 应为非空文本列表`);
  }
  if (!work.lesson || !seenLesson.has(work.lesson.id) || !STR(work.lesson.title)) err(`${tag} 相关课程缺失或不存在`);
}

console.log('模块：' + mods.length + '　课时：' + totalLessons + '　题目：' + quiz.length + '　术语：' + gloss.length + '　对比组：' + cmp.length + '　AI 实操：' + workflowIds.size);
console.log('正文字数（不含标点统计误差）：约 ' + Math.round(totalChars / 1000) + 'k 字符');
if (warns.length) {
  console.log('\n警告 ' + warns.length + ' 条：');
  warns.slice(0, 40).forEach((w) => console.log('  ! ' + w));
  if (warns.length > 40) console.log('  … 其余 ' + (warns.length - 40) + ' 条省略');
}
if (errors.length) {
  console.log('\n错误 ' + errors.length + ' 条：');
  errors.slice(0, 60).forEach((e) => console.log('  × ' + e));
  if (errors.length > 60) console.log('  … 其余 ' + (errors.length - 60) + ' 条省略');
  process.exit(1);
}
console.log('\n✓ 校验通过');
