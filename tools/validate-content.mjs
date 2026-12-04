#!/usr/bin/env node
/* 静态内容校验：node tools/validate-content.mjs [--module m03] */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');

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
const PUBLISHED_COUNTS = { lessons: 54, questions: 89, glossary: 119, comparisons: 11 };
const NUMBER_WORD = '[零一二两三四五六七八九十]+';
const VISUAL_COUNT = new RegExp('(\\d+|' + NUMBER_WORD + ')(条|项|个|步|类|种)');
const PERCENTAGE = new RegExp('(\\d+(?:\\.\\d+)?)\\s*[%％]|百分之(\\d+(?:\\.\\d+)?|' + NUMBER_WORD + ')|([一二两三四五六七八九十半])成([一二两三四五六七八九])?', 'g');

function numberValue(value) {
  if (/^\d/.test(value)) return Number(value);
  const digit = (ch) => '零一二三四五六七八九'.indexOf(ch === '两' ? '二' : ch);
  const [tens, ones] = value.split('十');
  return ones === undefined ? digit(tens) : (tens ? digit(tens) : 1) * 10 + (ones ? digit(ones) : 0);
}

function checkStatedCount(section, next, tag, scope) {
  if (!next || !['h', 'p'].includes(section.type)) return;
  // 只比对明确列出的条目或步骤。类别标题可以包含拆分示例。
  const labels = section.type === 'h' ? section.text : section.text?.match(/(?:以下|下表|分为|分成)[^。！？：:]{1,18}[:：]/u)?.[0];
  const match = labels?.match(VISUAL_COUNT);
  if (!match) return;
  const [, number, unit] = match;
  if (['种', '类'].includes(unit) && /(?:前.+项|补充|另列|细分)/u.test(next.caption || '')) return;
  const items = unit === '步' ? next.type === 'steps' && next.items :
    next.type === 'list' ? next.items : next.type === 'table' && next.rows;
  if (Array.isArray(items) && numberValue(number) !== items.length) {
    warn(tag + ' 声明 ' + number + unit + '，相邻区块有 ' + items.length + ' 项：' + labels, scope);
  }
}

function checkTextSemantics(text, tag, scope) {
  const seen = new Set();
  for (const clause of text.split(/[。！？；，]/)) {
    const key = clause.trim();
    if (key.length >= 15 && seen.has(key)) {
      warn(tag + ' 段中有重复句段：' + key, scope);
      break;
    }
    if (key.length >= 15) seen.add(key);
  }
  for (const sentence of text.split(/[。！？；]/)) {
    // 只核对声明分完同一基数的段落，排除各自独立的比例和区间。
    if (!/(剩下|余下|其余)/u.test(sentence) || /(?:至|到|[-—–])\s*\d/u.test(sentence)) continue;
    const shares = Array.from(sentence.matchAll(PERCENTAGE), percentageValue);
    if (shares.length >= 2) checkShareTotal(shares, tag, scope);
  }
}

function percentageValue([, symbol, word, tenths, remainder]) {
  if (symbol !== undefined) return Number(symbol);
  if (word !== undefined) return numberValue(word);
  return tenths === '半' ? 5 : numberValue(tenths) * 10 + (remainder ? numberValue(remainder) : 0);
}

function checkShareTotal(shares, tag, scope) {
  const total = shares.reduce((sum, share) => sum + share, 0);
  if (total > 100.000001) warn(tag + ' 同一分配的比例合计 ' + Number(total.toFixed(2)) + '%', scope);
}

function checkShareTable(section, tag, scope) {
  if (!Array.isArray(section.head) || !Array.isArray(section.rows)) return;
  section.head.forEach((column, index) => {
    if (!/占比|份额/.test(column)) return;
    const values = section.rows
      .filter((row) => Array.isArray(row) && !/^(合计|总计|小计)/.test(row[0]))
      .map((row) => String(row[index] ?? '').trim());
    if (values.length < 2) return;
    const matches = values.map((value) => Array.from(value.matchAll(PERCENTAGE)));
    if (matches.every((parts, i) => parts.length === 1 && parts[0][0] === values[i])) {
      checkShareTotal(matches.map(([part]) => percentageValue(part)), tag, scope);
    }
  });
}

function checkQuizBalance(questions) {
  const usable = questions.filter((q) => Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 &&
    Array.isArray(q.options) && q.options.length === 4 && q.options.every((option) => typeof option === 'string'));
  if (usable.length < 20) return;
  const positions = [0, 0, 0, 0];
  let uniquelyLongest = 0;
  for (const q of usable) {
    positions[q.answer]++;
    const length = q.options[q.answer].length;
    if (q.options.every((option, index) => index === q.answer || option.length < length)) uniquelyLongest++;
  }
  const expected = usable.length / 4;
  const chiSquare = positions.reduce((sum, count) => sum + (count - expected) ** 2 / expected, 0);
  if (chiSquare > 7.815) warn('[quiz] 正确选项位置分布偏斜（A/B/C/D：' + positions.join('/') + '）');
  if (uniquelyLongest / usable.length > 0.6) warn('[quiz] ' + uniquelyLongest + '/' + usable.length + ' 道题的正确选项是唯一最长项');
}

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

const mods = ctx.window.__MODULES || [];
const quiz = ctx.window.__QUIZ || [];
const gloss = ctx.window.__GLOSSARY || [];
const cmp = ctx.window.__COMPARE || [];

if (mi >= 0 && !MODULE_IDS.includes(ONLY)) err('--module 需要有效模块编号，例如 m03');
if (mods.length !== MODULE_IDS.length) err('模块数量应为 ' + MODULE_IDS.length + '，实际 ' + mods.length);
const totals = [
  ['课时', PUBLISHED_COUNTS.lessons, mods.reduce((sum, m) => sum + (m.lessons || []).length, 0)],
  ['题目', PUBLISHED_COUNTS.questions, quiz.length],
  ['术语', PUBLISHED_COUNTS.glossary, gloss.length],
  ['对比组', PUBLISHED_COUNTS.comparisons, cmp.length]
];
for (const [label, expected, actual] of totals) {
  if (expected !== actual) err(label + '总量应为 ' + expected + '，实际 ' + actual);
}
let totalChars = 0;
let totalLessons = 0;
let totalQuestions = 0;

const STR = (v) => typeof v === 'string' && v.trim().length > 0;

// 在筛选模块前登记所有内容，跨模块重复作为全站问题报告。
const moduleIds = new Set();
const moduleTitles = new Map();
const lessonIds = new Map();
const lessonTitles = new Map();
const questionTitles = new Map();
const questionKeys = new Map();

function requireUnique(seen, value, moduleId, label) {
  if (!STR(value)) return;
  if (seen.has(value)) {
    const other = seen.get(value);
    err(label + '重复：' + value + '（' + other + ' / ' + moduleId + '）', other === moduleId ? moduleId : null);
  } else {
    seen.set(value, moduleId);
  }
}

for (const m of mods) {
  if (moduleIds.has(m.id)) err('模块 id 重复：' + m.id);
  moduleIds.add(m.id);
  requireUnique(moduleTitles, m.title, m.id, '模块标题');
  for (const l of (m.lessons || [])) {
    requireUnique(lessonIds, l.id, m.id, '课时 id');
    requireUnique(lessonTitles, l.title, m.id, '课时标题');
  }
}
for (const q of quiz) {
  requireUnique(questionTitles, q.prompt || q.q, q.moduleId, '题干');
  if (STR(q.q)) {
    // 与浏览器错题记录使用同一稳定键。
    const key = q.moduleId + '|' + q.q.slice(0, 24);
    if (questionKeys.has(key) && questionKeys.get(key) !== q.q) {
      err('[quiz ' + q.moduleId + '] 题干前 24 字在模块内重复，错题记录无法区分：' + key, q.moduleId);
    }
    questionKeys.set(key, q.q);
  }
}
checkQuizBalance(quiz);

for (const m of mods) {
  if (ONLY && m.id !== ONLY) continue;
  const tag = '[' + (m.id || '?') + ']';
  if (!STR(m.id)) err(tag + ' 缺少 id');
  for (const k of ['no', 'title', 'level', 'subtitle', 'intro']) {
    if (!STR(m[k])) err(tag + ' 缺少字段 ' + k);
  }
  if (!/^\d{2}$/.test(m.no || '')) err(tag + ' no 必须是两位字符串');
  if (!['入门', '进阶', '实战'].includes(m.level)) err(tag + ' level 非法：' + m.level);
  if (!Array.isArray(m.outcomes) || m.outcomes.length !== 3) err(tag + ' outcomes 必须 3 条');
  if (STR(m.title) && (m.title.length < 4 || m.title.length > 10)) {
    warn(tag + ' 模块标题建议为 4–10 个字符：' + m.title, m.id);
  }
  if (m.intro && (m.intro.length < 60 || m.intro.length > 220)) warn(tag + ' intro 长度 ' + m.intro.length + '，建议 100-200 字', m.id);
  if (!Array.isArray(m.lessons) || m.lessons.length < MIN_LESSONS || m.lessons.length > MAX_LESSONS) {
    err(tag + ' 课时数应为 ' + MIN_LESSONS + '-' + MAX_LESSONS + '，实际 ' + (m.lessons || []).length, m.id);
  }
  const sumMin = (m.lessons || []).reduce((a, l) => a + (l.minutes || 0), 0);
  if (m.minutes && sumMin && Math.abs(m.minutes - sumMin) > 25) warn(tag + ' 模块时长 ' + m.minutes + ' 与课时合计 ' + sumMin + ' 相差较大', m.id);

  (m.lessons || []).forEach((l, li) => {
    const lt = tag + (l.id || '?');
    if (!STR(l.id)) err(lt + ' 缺少课时 id', m.id);
    if (!String(l.id || '').startsWith(m.id + 'l')) err(lt + ' 课时 id 应为 ' + m.id + 'l<n>', m.id);
    const seq = String(l.id || '').slice((m.id + 'l').length);
    if (!/^\d$/.test(seq)) warn(lt + ' 课时序号建议为一位数字', m.id);
    if (l.id !== m.id + 'l' + (li + 1)) warn(lt + ' 课时顺序与 id 序号不一致，建议按 l1..l' + (li + 1) + ' 排列', m.id);
    if (!STR(l.title)) err(lt + ' 缺少 title', m.id);
    if (!STR(l.summary)) err(lt + ' 缺少 summary', m.id);
    if (!Array.isArray(l.keyPoints) || l.keyPoints.length < 3) err(lt + ' keyPoints 至少 3 条', m.id);
    if (!Number.isFinite(l.minutes) || l.minutes < 10 || l.minutes > 20) warn(lt + ' 课时约时长 ' + l.minutes + ' 分钟，建议 10–20', m.id);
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
          if (s.type === 'h' && !/^[\u4e00-\u9fa5A-Za-z0-9+（）()：:·—\-]{2,12}$/.test(s.text)) warn(lt + ' 第 ' + (i + 1) + ' 个小标题格式异常：' + s.text, m.id);
        }
      }
      if (s.type === 'list') {
        if (!Array.isArray(s.items) || s.items.length < 3) err(lt + ' 第 ' + (i + 1) + ' 个 list 条目至少 3 条', m.id);
        if ((s.items || []).length > 6) warn(lt + ' 第 ' + (i + 1) + ' 个 list 条目超过 6 条，建议拆分', m.id);
        (s.items || []).forEach((it) => { if (typeof it !== 'string') err(lt + ' list 条目必须是字符串', m.id); else totalChars += it.length; });
      }
      if (s.type === 'table') {
        checkShareTable(s, lt, m.id);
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
        if ((s.items || []).length > 5) warn(lt + ' 第 ' + (i + 1) + ' 个 steps 超过 5 步', m.id);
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
      checkStatedCount(s, secs[i + 1], lt, m.id);
      if (typeof s.text === 'string') checkTextSemantics(s.text, lt, m.id);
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
for (const q of quiz) {
  const tag = '[quiz ' + (q.moduleId || '?') + ']';
  if (ONLY && q.moduleId !== ONLY) continue;
  if (!STR(q.q)) err(tag + ' 缺少题干', q.moduleId);
  if (q.prompt !== undefined && !STR(q.prompt)) err(tag + ' prompt 必须是非空字符串', q.moduleId);
  totalQuestions++;
  if (!Array.isArray(q.options) || q.options.length !== 4 || !q.options.every(STR)) {
    err(tag + ' options 必须是 4 个非空字符串', q.moduleId);
  }
  if (new Set(q.options || []).size !== (q.options || []).length) err(tag + ' options 存在重复项', q.moduleId);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) err(tag + ' answer 必须是 0-3', q.moduleId);
  if (!STR(q.explain)) err(tag + ' 缺少 explain', q.moduleId);
  else if (q.explain.length < 30) warn(tag + ' explain 过短，建议写清为什么', q.moduleId);
  if (!MODULE_IDS.includes(q.moduleId)) err(tag + ' moduleId 不存在', q.moduleId);
  if (q.lessonId && lessonIds.get(q.lessonId) !== q.moduleId) err(tag + ' lessonId 不在对应模块内：' + q.lessonId, q.moduleId);
}
for (const id of MODULE_IDS) {
  const n = quiz.filter((q) => q.moduleId === id).length;
  if (n === 0) err('[' + id + '] 没有题目', id);
  else if (n < 8 || n > 10) warn('[' + id + '] 有 ' + n + ' 道题，建议 8–10 道', id);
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
if (lv1 !== 43) err('[glossary] 面试必备层应为 43 条，实际 ' + lv1 + ' 条');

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

const inScope = (x) => !ONLY || !x.scope || x.scope === ONLY;
const shownErrors = errors.filter(inScope);
const shownWarns = warns.filter(inScope);

console.log('模块：' + mods.length + '　课时：' + totalLessons + '　题目：' + totalQuestions + '　术语：' + gloss.length + '　对比组：' + cmp.length);
console.log('正文字数（不含标点统计误差）：约 ' + Math.round(totalChars / 1000) + 'k 字符');
if (ONLY) console.log('过滤模式：报告 ' + ONLY + ' 及全站级问题');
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
