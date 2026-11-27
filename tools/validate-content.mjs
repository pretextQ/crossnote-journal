#!/usr/bin/env node
/* 静态内容校验：node tools/validate-content.mjs [--module m03] */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'assets', 'js', 'data');

const args = process.argv.slice(2);
const mi = args.indexOf('--module');
const ONLY = mi >= 0 ? args[mi + 1] : null;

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
function err(msg, scope) { errors.push({ msg, scope: scope || null }); }
function warn(msg, scope) { warns.push({ msg, scope: scope || null }); }

const MODULE_IDS = Array.from({ length: 9 }, (_, i) => 'm' + String(i + 1).padStart(2, '0'));
const SECTION_TYPES = new Set(['p', 'h', 'list', 'table', 'callout', 'steps']);
const MIN_LESSONS = 5;
const MAX_LESSONS = 6;
const MAX_CHARS_PER_SECTION = 420;

for (const id of MODULE_IDS) {
  const rel = 'assets/js/data/modules/' + id + '.js';
  if (!load(rel)) err('缺少模块文件：' + rel);
}
for (let i = 1; i <= 9; i++) {
  const rel = 'assets/js/data/quiz/q' + String(i).padStart(2, '0') + '.js';
  if (!load(rel)) err('缺少题库文件：' + rel);
}
load('assets/js/data/glossary.js');
load('assets/js/data/compare.js');
if (!load('assets/js/data/ai-workflows.js')) err('缺少 AI 实操分享文件');

const mods = ctx.window.__MODULES || [];
const quiz = ctx.window.__QUIZ || [];
const gloss = ctx.window.__GLOSSARY || [];
const cmp = ctx.window.__COMPARE || [];
const workflows = ctx.window.__AI_WORKFLOWS;

if (!ONLY && mods.length !== 9) err('模块数量应为 9，实际 ' + mods.length);
if (gloss.length < 80) warn('术语只有 ' + gloss.length + ' 条');
if (cmp.length < 6) warn('对比表只有 ' + cmp.length + ' 组');

const seenIds = new Set();
const seenLesson = new Set();
const seenLessonTitle = new Set();
const seenModuleTitle = new Set();
let totalChars = 0;
let totalLessons = 0;
let totalQuestions = 0;

const STR = (v) => typeof v === 'string' && v.trim().length > 0;

// 全局课时登记表：--module 过滤时仍用它校验跨模块引用
const ALL_LESSON_IDS = new Set();
const ALL_LESSON_TITLES = new Map();
for (const m of mods) {
  for (const l of (m.lessons || [])) {
    ALL_LESSON_IDS.add(l.id);
    ALL_LESSON_TITLES.set(l.id, l.title);
  }
}
const HAS_CJK = /[\u4e00-\u9fa5]/;

for (const m of mods) {
  if (ONLY && m.id !== ONLY) continue;
  const tag = '[' + (m.id || '?') + ']';
  if (!STR(m.id)) err(tag + ' 缺少 id');
  if (seenIds.has(m.id)) err(tag + ' id 重复');
  seenIds.add(m.id);
  for (const k of ['no', 'title', 'level', 'subtitle', 'intro']) {
    if (!STR(m[k])) err(tag + ' 缺少字段 ' + k);
  }
  if (!/^\d{2}$/.test(m.no || '')) err(tag + ' no 必须是两位字符串');
  if (!['入门', '进阶', '实战'].includes(m.level)) err(tag + ' level 非法：' + m.level);
  if (!Array.isArray(m.outcomes) || m.outcomes.length !== 3) err(tag + ' outcomes 必须 3 条');
  if (seenModuleTitle.has(m.title)) err(tag + ' 模块标题重复：' + m.title);
  seenModuleTitle.add(m.title);
  if (m.intro && (m.intro.length < 60 || m.intro.length > 220)) warn(tag + ' intro 长度 ' + m.intro.length + '，建议 100-200 字', m.id);
  if (!Array.isArray(m.lessons) || m.lessons.length < MIN_LESSONS || m.lessons.length > MAX_LESSONS) {
    err(tag + ' 课时数应为 ' + MIN_LESSONS + '-' + MAX_LESSONS + '，实际 ' + (m.lessons || []).length, m.id);
  }
  const sumMin = (m.lessons || []).reduce((a, l) => a + (l.minutes || 0), 0);
  if (m.minutes && sumMin && Math.abs(m.minutes - sumMin) > 25) warn(tag + ' 模块时长 ' + m.minutes + ' 与课时合计 ' + sumMin + ' 相差较大', m.id);

  (m.lessons || []).forEach((l, li) => {
    const lt = tag + (l.id || '?');
    if (!STR(l.id)) err(lt + ' 缺少课时 id', m.id);
    if (seenLesson.has(l.id)) err(lt + ' 课时 id 重复', m.id);
    seenLesson.add(l.id);
    if (!String(l.id || '').startsWith(m.id + 'l')) err(lt + ' 课时 id 应为 ' + m.id + 'l<n>', m.id);
    const seq = String(l.id || '').slice((m.id + 'l').length);
    if (!/^\d$/.test(seq)) warn(lt + ' 课时序号建议为一位数字', m.id);
    if (l.id !== m.id + 'l' + (li + 1)) warn(lt + ' 课时顺序与 id 序号不一致，建议按 l1..l' + (li + 1) + ' 排列', m.id);
    if (!STR(l.title)) err(lt + ' 缺少 title', m.id);
    else if (seenLessonTitle.has(l.title)) err(lt + ' 课时标题重复：' + l.title, m.id);
    else seenLessonTitle.add(l.title);
    if (!STR(l.summary)) err(lt + ' 缺少 summary', m.id);
    if (!Array.isArray(l.keyPoints) || l.keyPoints.length < 3) err(lt + ' keyPoints 至少 3 条', m.id);
    if (l.minutes && (l.minutes < 8 || l.minutes > 25)) warn(lt + ' 课时约时长 ' + l.minutes + ' 分钟，建议 10-20', m.id);
    const secs = l.sections || [];
    if (secs.length < 4 || secs.length > 8) err(lt + ' sections 应为 4-8 个，实际 ' + secs.length, m.id);
    totalLessons++;

    const counts = {};
    secs.forEach((s, i) => {
      counts[s.type] = (counts[s.type] || 0) + 1;
      if (!SECTION_TYPES.has(s.type)) { err(lt + ' 第 ' + (i + 1) + ' 个区块类型非法：' + s.type, m.id); return; }
      if (s.type === 'p' || s.type === 'h') {
        if (!STR(s.text)) err(lt + ' 第 ' + (i + 1) + ' 个 ' + s.type + ' 缺少 text', m.id);
        else {
          totalChars += s.text.length;
          if (s.text.length > MAX_CHARS_PER_SECTION) warn(lt + ' 第 ' + (i + 1) + ' 个 ' + s.type + ' 过长（' + s.text.length + ' 字），建议拆段', m.id);
          if (s.type === 'h' && !/^[\u4e00-\u9fa5A-Za-z0-9+（）()：:·—\-]{2,20}$/.test(s.text)) warn(lt + ' 第 ' + (i + 1) + ' 个小标题格式异常：' + s.text, m.id);
        }
      }
      if (s.type === 'list') {
        if (!Array.isArray(s.items) || s.items.length < 3) err(lt + ' 第 ' + (i + 1) + ' 个 list 条目至少 3 条', m.id);
        if ((s.items || []).length > 6) warn(lt + ' 第 ' + (i + 1) + ' 个 list 条目超过 6 条，建议拆分', m.id);
        (s.items || []).forEach((it) => { if (typeof it !== 'string') err(lt + ' list 条目必须是字符串', m.id); else totalChars += it.length; });
      }
      if (s.type === 'table') {
        if (!Array.isArray(s.head) || s.head.length < 3) err(lt + ' 第 ' + (i + 1) + ' 个 table 表头至少 3 列', m.id);
        if ((s.head || []).length > 6) warn(lt + ' 第 ' + (i + 1) + ' 个 table 超过 6 列', m.id);
        if (!Array.isArray(s.rows) || s.rows.length < 3) err(lt + ' 第 ' + (i + 1) + ' 个 table 至少 3 行', m.id);
        (s.rows || []).forEach((r, ri) => {
          if (!Array.isArray(r)) { err(lt + ' table 第 ' + (ri + 1) + ' 行不是数组', m.id); return; }
          if (r.length !== (s.head || []).length) err(lt + ' 第 ' + (i + 1) + ' 个 table 第 ' + (ri + 1) + ' 行列数 ' + r.length + ' ≠ 表头 ' + (s.head || []).length, m.id);
          r.forEach((c) => { if (typeof c !== 'string') err(lt + ' table 单元格必须是字符串', m.id); else totalChars += c.length; });
        });
      }
      if (s.type === 'callout') {
        if (!['tip', 'warn', 'note', 'quote'].includes(s.tone)) err(lt + ' 第 ' + (i + 1) + ' 个 callout tone 非法：' + s.tone, m.id);
        if (!STR(s.text)) err(lt + ' 第 ' + (i + 1) + ' 个 callout 缺少 text', m.id);
        else totalChars += s.text.length;
        if (!STR(s.title)) warn(lt + ' 第 ' + (i + 1) + ' 个 callout 缺少 title', m.id);
      }
      if (s.type === 'steps') {
        if (!Array.isArray(s.items) || s.items.length < 3) err(lt + ' 第 ' + (i + 1) + ' 个 steps 至少 3 步', m.id);
        (s.items || []).forEach((it) => {
          if (!it || !STR(it.title) || !STR(it.text)) err(lt + ' steps 条目需要 title 与 text', m.id);
          else totalChars += it.title.length + it.text.length;
        });
      }
      const blob = JSON.stringify(s);
      if (/\*\*|^#{1,6}\s|\]\s*\(/m.test(blob)) warn(lt + ' 第 ' + (i + 1) + ' 个区块疑似包含 Markdown 标记', m.id);
      if (/<[a-zA-Z/][^>]*>/.test(blob)) warn(lt + ' 第 ' + (i + 1) + ' 个区块疑似包含 HTML 标签', m.id);
      if (/https?:\/\//.test(blob)) warn(lt + ' 第 ' + (i + 1) + ' 个区块包含外链', m.id);
      // 中英文之间不加空格（仅中文紧邻英文字母的场景）
      const strings = [];
      if (typeof s.text === 'string') strings.push(s.text);
      if (typeof s.title === 'string') strings.push(s.title);
      (s.items || []).forEach((it) => { if (typeof it === 'string') strings.push(it); else if (it && it.title) { strings.push(it.title); strings.push(it.text); } });
      (s.rows || []).forEach((r) => (r || []).forEach((c) => typeof c === 'string' && strings.push(c)));
      for (const t of strings) {
        if (/[\u4e00-\u9fa5] [A-Za-z]|[A-Za-z] [\u4e00-\u9fa5]/.test(t)) { warn(lt + ' 第 ' + (i + 1) + ' 个区块中英文之间疑似有空格：' + t.slice(0, 30), m.id); break; }
      }
    });
    let lessonChars = 0;
    secs.forEach((s) => {
      if (s.type === 'p' || s.type === 'h') lessonChars += (s.text || '').length;
      if (s.type === 'list') (s.items || []).forEach((it) => { if (typeof it === 'string') lessonChars += it.length; });
      if (s.type === 'table') (s.rows || []).forEach((r) => (r || []).forEach((c) => { if (typeof c === 'string') lessonChars += c.length; }));
      if (s.type === 'callout') lessonChars += (s.text || '').length;
      if (s.type === 'steps') (s.items || []).forEach((it) => { lessonChars += ((it && it.title) || '').length + ((it && it.text) || '').length; });
    });
    if (lessonChars < 1000) err(lt + ' 正文净字数 ' + lessonChars + '，低于下限 1000', m.id);
    else if (lessonChars < 1200) warn(lt + ' 正文净字数 ' + lessonChars + '，建议补到 1200 以上', m.id);
    if (lessonChars > 2600) warn(lt + ' 正文净字数 ' + lessonChars + '，偏长，注意单课阅读负担', m.id);

    if (!counts.table && !counts.steps) err(lt + ' 至少需要一个 table 或 steps', m.id);
    if (!counts.h) warn(lt + ' 没有小标题', m.id);
    if (!counts.table) warn(lt + ' 没有表格，建议至少一张表', m.id);
    if (!counts.callout) warn(lt + ' 没有 callout，建议给一个提示框', m.id);
    if (!counts.p) warn(lt + ' 没有正文段落', m.id);
  });
}

// 题库
const qSeen = new Set();
for (const q of quiz) {
  const tag = '[quiz ' + (q.moduleId || '?') + ']';
  if (ONLY && q.moduleId !== ONLY) continue;
  if (!STR(q.q)) err(tag + ' 缺少题干', q.moduleId);
  if (qSeen.has(q.q)) err(tag + ' 题干重复：' + q.q.slice(0, 20), q.moduleId);
  qSeen.add(q.q);
  totalQuestions++;
  if (!Array.isArray(q.options) || q.options.length !== 4) err(tag + ' options 必须 4 个', q.moduleId);
  if (new Set(q.options || []).size !== (q.options || []).length) err(tag + ' options 存在重复项', q.moduleId);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) err(tag + ' answer 必须是 0-3', q.moduleId);
  if (!STR(q.explain)) err(tag + ' 缺少 explain', q.moduleId);
  else if (q.explain.length < 30) warn(tag + ' explain 过短，建议写清为什么', q.moduleId);
  if (!MODULE_IDS.includes(q.moduleId)) err(tag + ' moduleId 不存在', q.moduleId);
  if (q.lessonId && !ALL_LESSON_IDS.has(q.lessonId)) err(tag + ' lessonId 不存在：' + q.lessonId, q.moduleId);
}
for (const id of MODULE_IDS) {
  const n = quiz.filter((q) => q.moduleId === id).length;
  if (n === 0) err('[' + id + '] 没有题目', id);
  else if (n < 8) warn('[' + id + '] 只有 ' + n + ' 道题，建议 8 道以上', id);
}

// 术语
const termSeen = new Set();
for (const g of gloss) {
  if (!STR(g.term) || !STR(g.def)) err('[glossary] 词条不完整：' + (g.term || '(空)'));
  if (termSeen.has(g.term)) err('[glossary] 词条重复：' + g.term);
  termSeen.add(g.term);
  if (g.def && g.def.length < 30) warn('[glossary] 释义过短：' + g.term);
  if (!['商品', '平台', '广告', '物流', '结算', '选品', '合规', '客服'].includes(g.tag)) warn('[glossary] tag 未在建议清单内：' + g.term + ' -> ' + g.tag);
  if (![1, 2, 3, 4].includes(g.level)) err('[glossary] level 必须为 1/2/3/4：' + g.term);
  if (g.level === 1 && !/^[\s\S]{30,}$/.test(g.def || '')) warn('[glossary] 面试必备词释义过短：' + g.term);
}

// 对比表
const lv1 = gloss.filter((g) => g.level === 1).length;
if (lv1 !== 43) warn('[glossary] 面试必备层应为 43 条，实际 ' + lv1 + ' 条');

const cmpSeen = new Set();
for (const g of cmp) {
  if (!STR(g.id) || !STR(g.title)) err('[compare] 缺少 id 或 title');
  if (cmpSeen.has(g.id)) err('[compare] id 重复：' + g.id);
  cmpSeen.add(g.id);
  if (!Array.isArray(g.head) || g.head.length < 3) err('[compare ' + g.id + '] 表头异常');
  if (!STR(g.desc)) warn('[compare ' + g.id + '] 缺少 desc');
  (g.rows || []).forEach((r, i) => {
    if (!Array.isArray(r) || r.length !== g.head.length) err('[compare ' + g.id + '] 第 ' + (i + 1) + ' 行列数不对齐');
  });
}

// AI 实操分享
const workflowIds = new Set();
if (!Array.isArray(workflows) || workflows.length === 0) err('至少需要一篇 AI 实操分享');
for (const work of Array.isArray(workflows) ? workflows : []) {
  if (!work || typeof work !== 'object') { err('[ai] 分享必须是对象'); continue; }
  const tag = '[ai ' + (work.id || '?') + ']';
  if (!STR(work.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(work.id)) err(tag + ' id 应为小写字母、数字及连字符');
  if (workflowIds.has(work.id)) err(tag + ' id 重复');
  workflowIds.add(work.id);
  for (const key of ['title', 'category', 'icon', 'summary', 'scenario', 'input', 'prompt', 'example']) {
    if (!STR(work[key])) err(tag + ' 缺少字段 ' + key);
  }
  if (!['sage', 'blue', 'clay'].includes(work.tone)) err(tag + ' tone 非法');
  for (const key of ['steps', 'checks']) {
    if (!Array.isArray(work[key]) || !work[key].length || !work[key].every(STR)) err(tag + ' ' + key + ' 应为非空文本列表');
  }
  if (!work.lesson || !ALL_LESSON_IDS.has(work.lesson.id) || !STR(work.lesson.title)) err(tag + ' 相关课程缺失或不存在');
  else {
    const actual = ALL_LESSON_TITLES.get(work.lesson.id);
    if (actual && actual !== work.lesson.title) err(tag + ' 相关课时标题与 ' + work.lesson.id + ' 不一致：' + work.lesson.title + ' ≠ ' + actual);
  }
}

const inScope = (x) => !ONLY || !x.scope || x.scope === ONLY;
const shownErrors = errors.filter(inScope);
const shownWarns = warns.filter(inScope);

console.log('模块：' + mods.length + '　课时：' + totalLessons + '　题目：' + totalQuestions + '　术语：' + gloss.length + '　对比组：' + cmp.length + '　AI 实操：' + workflowIds.size);
console.log('正文字数（不含标点统计误差）：约 ' + Math.round(totalChars / 1000) + 'k 字符');
if (ONLY) console.log('过滤模式：仅报告 ' + ONLY + ' 的问题');
if (shownWarns.length) {
  console.log('\n警告 ' + shownWarns.length + ' 条：');
  shownWarns.slice(0, 60).forEach((w) => console.log('  ! ' + w.msg));
  if (shownWarns.length > 60) console.log('  … 其余 ' + (shownWarns.length - 60) + ' 条省略');
}
if (shownErrors.length) {
  console.log('\n错误 ' + shownErrors.length + ' 条：');
  shownErrors.slice(0, 60).forEach((e) => console.log('  × ' + e.msg));
  if (shownErrors.length > 60) console.log('  … 其余 ' + (shownErrors.length - 60) + ' 条省略');
  process.exit(1);
}
console.log('\n✓ 校验通过');