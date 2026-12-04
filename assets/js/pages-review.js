(function (global) {
  'use strict';
  var CJ = global.CJ;
  var P = (CJ.pages = CJ.pages || {});
  var esc = CJ.ui.esc;
  var store = CJ.store;
  var codeLanguages = { text: '文本', sql: 'SQL', python: 'Python' };

  function sections() { return global.__REVIEW_SECTIONS || []; }
  function savedReview() { return store.state.review || { done: {}, notes: {} }; }
  function savedAnswer(id) {
    var note = (savedReview().notes || {})[id];
    return note && note.trim() ? note : undefined;
  }
  function sectionHref(id) { return '#/review?section=' + encodeURIComponent(id); }
  function doneCount() {
    var done = savedReview().done || {};
    return sections().filter(function (section) { return done[section.id]; }).length;
  }

  function navigation(currentId) {
    var done = savedReview().done || {};
    return '<ul class="review-nav-list">' + sections().map(function (section) {
      return '<li><a href="' + sectionHref(section.id) + '" data-review-link="' + esc(section.id) + '"' +
        (section.id === currentId ? ' aria-current="page"' : '') + '><span>' + esc(section.title) + '</span>' +
        '<span class="review-check" aria-label="已复习"' + (done[section.id] ? '' : ' hidden') + '>✓</span></a></li>';
    }).join('') + '</ul>';
  }

  function contentBlock(block, index) {
    if (block.type === 'code') {
      var label = (codeLanguages[block.language] || block.language || '文本') + '示例';
      return '<div class="review-code"><p>' + esc(label) + '</p>' +
        '<pre tabindex="0" aria-label="' + esc(label) + '"><code>' +
        esc(block.text) + '</code></pre></div>';
    }
    return P.sectionHTML(block, index);
  }

  function recitationHTML(drafts) {
    if (!drafts.length) return '';
    return '<section class="review-recite" aria-labelledby="review-recite-title"><h3 id="review-recite-title">背诵稿</h3>' +
      drafts.map(function (draft) {
        var lang = draft.lang === 'en' ? ' lang="en"' : '';
        return '<div class="review-recite-draft"><h4>' + esc(draft.title) + '</h4><div' + lang + '>' +
          draft.text.split('\n\n').map(function (paragraph) { return '<p>' + esc(paragraph) + '</p>'; }).join('') +
          '</div></div>';
      }).join('') + '</section>';
  }

  function recitationText(drafts) {
    return drafts.map(function (draft) { return draft.title + '\n' + draft.text; }).join('\n\n');
  }

  P.review = function (params, query) {
    query = query || {};
    var list = sections();
    if (!list.length) return '<div class="empty"><h1>面试复习内容暂未加载</h1><p>请刷新页面后重试。</p></div>';
    var selected = list.find(function (section) { return section.id === query.section; });
    var missing = !!query.section && !selected;
    selected = selected || list[0];
    var index = list.indexOf(selected);
    var state = savedReview();
    var done = !!(state.done || {})[selected.id];
    var savedNote = savedAnswer(selected.id);
    var count = doneCount();
    var nav = navigation(selected.id);
    var drafts = selected.recitation || [];
    var draft = recitationText(drafts);
    var note = savedNote === undefined ? draft : savedNote;
    var containsDraft = draft && note.indexOf(draft) >= 0;
    var sources = (selected.sources || []).filter(function (source) { return /^https:\/\/[^\s]+$/.test(source.url); });

    var html = '<div class="review-page" data-review-section="' + esc(selected.id) + '">' +
      '<header class="review-header"><h1>我的面试复习</h1>' +
      '<p class="lead">复习亚马逊运营的日常操作、数据核算和岗位职责。</p>' +
      '<div class="review-progress"><span id="review-progress-text">已复习 ' + count + ' / ' + list.length + ' 节</span>' +
      '<progress id="review-progress" aria-label="面试复习进度" value="' + count + '" max="' + list.length + '"></progress></div></header>' +
      '<div class="review-layout"><nav class="review-nav" aria-label="面试复习目录"><h2>复习目录</h2>' + nav + '</nav>' +
      '<div class="review-reading"><details class="review-mobile-nav"><summary>复习目录 · ' + esc(selected.title) + '</summary>' +
      '<nav aria-label="面试复习目录">' + nav + '</nav></details>' +
      (missing ? '<p class="review-fallback" role="status">未找到指定章节，已打开复习安排。</p>' : '') +
      '<article aria-labelledby="review-section-title"><header class="review-section-header"><h2 id="review-section-title">' + esc(selected.title) + '</h2>' +
      '<p>' + esc(selected.summary) + '</p></header>' + recitationHTML(drafts) +
      '<div class="lesson-body review-body">' + (selected.sections || []).map(contentBlock).join('') + '</div>';

    if (selected.id === 'profit') {
      html += '<p class="lesson-practice"><a class="text-link" href="#/practice?mode=interview">查看理线夹综合题的完整搜索词样表</a></p>';
    }

    if (selected.id === 'technical') {
      html += '<p class="lesson-practice"><a class="text-link" href="#/projects/olist">数据分析案例 · Olist 履约与差评分析</a></p>';
    }

    if ((selected.questions || []).length) {
      html += '<section class="review-questions" aria-labelledby="review-questions-title"><h2 id="review-questions-title">口述练习</h2>' +
        '<p>先说出自己的判断，再展开参考答法。</p>' + (selected.questions || []).map(function (question) {
          return '<details class="review-question"><summary>' + esc(question.q) + '</summary><p>' + esc(question.answer) + '</p></details>';
        }).join('') + '</section>';
    }

    if (sources.length) {
      html += '<section class="review-sources" aria-labelledby="review-sources-title"><h2 id="review-sources-title">查阅依据</h2><ul>' +
        sources.map(function (source) { return '<li><a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.title) + '</a></li>'; }).join('') +
        '</ul></section>';
    }

    html += '<section class="review-notes" aria-labelledby="review-notes-title"><h2 id="review-notes-title">写下我的回答</h2>' +
      '<p id="review-note-help">可以直接读稿，也可以改成自己的说法。点「保存回答」后，内容会留在当前浏览器并包含在数据备份中。</p>' +
      ((selected.prompts || []).length ? '<ul class="review-prompts">' + selected.prompts.map(function (prompt) { return '<li>' + esc(prompt) + '</li>'; }).join('') + '</ul>' : '') +
      '<form id="review-note-form"><div class="review-note-label-row"><label class="review-note-label" for="review-note">我的经历与口述稿</label>' +
      (draft ? '<button class="btn sm" type="button" id="review-use-draft" aria-controls="review-note"' +
        (containsDraft ? ' disabled' : '') + '>' +
        (containsDraft ? '已填入背诵稿' : note.trim() ? '追加背诵稿' : '填入背诵稿') + '</button>' : '') + '</div>' +
      '<textarea class="input" id="review-note" rows="9" aria-describedby="review-note-help review-note-status" placeholder="写一段你能开口讲的回答">' + esc(note) + '</textarea>' +
      '<div class="review-note-actions"><button class="btn primary" type="submit">保存回答</button>' +
      '<p id="review-note-status" role="status" aria-live="polite">' +
        (savedNote !== undefined ? '已载入本机保存的回答。' : draft ? '已填入本节背诵稿。' : '填写后点击保存，再切换章节。') +
      '</p></div></form></section>' +
      '<div class="review-complete"><button class="btn" type="button" id="review-done" aria-pressed="' + done + '">' +
      (done ? '已复习，点击撤销' : '标记本节已复习') + '</button><p id="review-done-status" role="status" aria-live="polite">按自己的复习情况标记进度。</p></div>' +
      '</article><nav class="review-pager" aria-label="复习章节翻页">' +
      (index > 0 ? '<a href="' + sectionHref(list[index - 1].id) + '"><span>上一节</span><strong>' + esc(list[index - 1].title) + '</strong></a>' : '<span></span>') +
      (index + 1 < list.length ? '<a href="' + sectionHref(list[index + 1].id) + '"><span>下一节</span><strong>' + esc(list[index + 1].title) + '</strong></a>' : '<a href="#/practice?mode=interview"><span>继续练习</span><strong>面试实练综合题</strong></a>') +
      '</nav></div></div></div>';
    return html;
  };

  P.bindReview = function (root) {
    var page = root.querySelector('[data-review-section]');
    if (!page) return;
    var id = page.getAttribute('data-review-section');
    var input = root.querySelector('#review-note');
    var noteStatus = root.querySelector('#review-note-status');
    var doneStatus = root.querySelector('#review-done-status');
    var doneButton = root.querySelector('#review-done');
    var savedText = savedAnswer(id);
    var draftButton = root.querySelector('#review-use-draft');
    var section = sections().find(function (item) { return item.id === id; });
    var draft = recitationText(section.recitation || []);

    function refreshDraftButton() {
      if (!draftButton) return;
      var containsDraft = input.value.indexOf(draft) >= 0;
      draftButton.disabled = containsDraft;
      draftButton.textContent = containsDraft ? '已填入背诵稿' : input.value.trim() ? '追加背诵稿' : '填入背诵稿';
    }

    input.addEventListener('input', function () {
      refreshDraftButton();
      if (input.value === savedText) noteStatus.textContent = '内容与上次保存一致。';
      else if (savedText === undefined && input.value === draft) noteStatus.textContent = '已填入本节背诵稿。';
      else noteStatus.textContent = '有未保存的修改，请保存后切换章节。';
      noteStatus.classList.remove('review-save-error');
    });
    if (draftButton) draftButton.addEventListener('click', function () {
      var position = input.value.indexOf(draft);
      noteStatus.classList.remove('review-save-error');
      if (position === -1) {
        var prefix = input.value.trim() ? input.value + '\n\n' : '';
        position = prefix.length;
        input.value = prefix + draft;
        noteStatus.textContent = '已加入背诵稿。可继续修改，点击保存后会留在当前浏览器。';
      } else {
        noteStatus.textContent = '这份背诵稿已在回答中。';
      }
      refreshDraftButton();
      input.focus();
      input.setSelectionRange(position, position);
    });
    root.querySelector('#review-note-form').addEventListener('submit', function (event) {
      event.preventDefault();
      var success = store.saveReviewSection(id, { note: input.value });
      noteStatus.classList.toggle('review-save-error', !success);
      if (!success) {
        noteStatus.textContent = '浏览器保存失败，请保留或复制当前内容后重试。';
        return;
      }
      savedText = savedAnswer(id);
      if (savedText === undefined && draft) {
        input.value = draft;
        refreshDraftButton();
        noteStatus.textContent = '本机回答已清空，已显示本节背诵稿。';
        return;
      }
      noteStatus.textContent = '回答已保存在当前浏览器。';
    });
    doneButton.addEventListener('click', function () {
      var done = !(savedReview().done || {})[id];
      if (!store.saveReviewSection(id, { done: done })) {
        doneStatus.textContent = '进度保存失败，请重试。';
        doneStatus.classList.add('review-save-error');
        return;
      }
      doneStatus.classList.remove('review-save-error');
      doneStatus.textContent = done ? '本节已标记为复习完成。' : '已撤销本节的复习标记。';
      doneButton.setAttribute('aria-pressed', String(done));
      doneButton.textContent = done ? '已复习，点击撤销' : '标记本节已复习';
      var count = doneCount();
      root.querySelector('#review-progress-text').textContent = '已复习 ' + count + ' / ' + sections().length + ' 节';
      root.querySelector('#review-progress').value = count;
      root.querySelectorAll('[data-review-link]').forEach(function (link) {
        var sectionId = link.getAttribute('data-review-link');
        link.querySelector('.review-check').hidden = !(savedReview().done || {})[sectionId];
      });
    });
  };
})(window);
