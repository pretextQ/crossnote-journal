(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  P.backup = function () {
    var st = store.state;
    var ov = store.overall();
    var qs = store.quizStats();
    var h = '<h1>数据与备份</h1>';
    h += '<p class="lead">进度、笔记、答题、实训与面试复习记录保存在此浏览器中。换设备或清缓存前，请先导出备份。</p>';
    h += '<div class="cols-2" style="margin-top:22px;align-items:start">';
    h += '<div class="card" style="padding:20px"><h3 style="font-size:14px;margin-bottom:12px">当前数据</h3><div class="kv-list">';
    h += '<div><span>已完成课时</span><span>' + ov.done + ' / ' + ov.total + '</span></div>';
    h += '<div><span>笔记</span><span>' + st.notes.length + ' 条</span></div>';
    var reviewTotal = (global.__REVIEW_SECTIONS || []).length;
    var reviewDone = (global.__REVIEW_SECTIONS || []).filter(function (section) { return st.review.done[section.id]; }).length;
    h += '<div><span>面试复习</span><span>已复习 ' + reviewDone + ' / ' + reviewTotal + ' 节（含个人回答）</span></div>';
    var training = global.__TRAINING.summary(st.training);
    h += '<div><span>岗位实训</span><span>' + (training.started ? '已浏览 ' + training.visited + ' / ' + training.total + ' 个环节（含答案与复盘）' : '尚未开始') + '</span></div>';
    h += '<div><span>累计答题</span><span>' + qs.attempts + ' 次（正确率 ' + (qs.attempts ? qs.accuracy + '%' : '—') + '）</span></div>';
    h += '<div><span>待复习错题</span><span>' + qs.wrong + ' 道</span></div>';
    h += '<div><span>连续学习</span><span>' + (st.meta.streak || 0) + ' 天</span></div>';
    h += '<div><span>首次使用</span><span>' + ui.fmtDate(st.meta.createdAt) + '</span></div>';
    h += '</div>';
    h += '<div class="row" style="margin-top:16px;flex-wrap:wrap">';
    h += '<button class="btn primary sm" id="btn-export">' + icon('down', 14) + '导出 JSON</button>';
    h += '<button class="btn sm" id="btn-copy">复制到剪贴板</button>';
    h += '</div></div>';
    h += '<div class="card" style="padding:20px"><h3 style="font-size:14px;margin-bottom:12px">导入与重置</h3>';
    h += '<button type="button" class="dropzone" id="drop">把导出的 .json 文件拖到这里，或点击选择</button>';
    h += '<input type="file" id="file" accept="application/json,.json" style="display:none">';
    h += '<div class="divider"></div>';
    h += '<p class="muted" style="font-size:13px">导入会覆盖当前全部记录，建议先导出一份做备份。</p>';
    h += '<button class="btn sm" id="btn-reset" style="border-color:var(--bad);color:var(--bad)">' + icon('trash', 14) + '清空所有数据</button>';
    h += '</div></div>';
    h += '<div class="callout warn" style="margin-top:24px"><div class="ct">' + '提醒</div>' +
      '无痕模式或浏览器清理站点数据都会让记录消失。备份包含个人回答与复盘，请妥善保存导出的 JSON。</div>';
    return h;
  };

  P.bindBackup = function (root) {
    var exp = root.querySelector('#btn-export');
    var copy = root.querySelector('#btn-copy');
    var drop = root.querySelector('#drop');
    var file = root.querySelector('#file');
    var reset = root.querySelector('#btn-reset');

    if (exp) exp.addEventListener('click', function () {
      var blob = new Blob([store.exportJSON()], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = global.document.createElement('a');
      a.href = url;
      a.download = 'crossborder-journal-' + store.today() + '.json';
      global.document.body.appendChild(a);
      a.click();
      global.document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      ui.toast('已导出');
    });

    if (copy) copy.addEventListener('click', function () {
      var text = store.exportJSON();
      if (global.navigator.clipboard && global.navigator.clipboard.writeText) {
        global.navigator.clipboard.writeText(text).then(function () { ui.toast('已复制到剪贴板'); }, function () { ui.toast('复制失败，请用导出'); });
      } else { ui.toast('当前浏览器不支持剪贴板'); }
    });

    function doImport(f) {
      var reader = new FileReader();
      reader.onload = function () {
        try {
          store.importJSON(String(reader.result));
          ui.toast('导入成功');
          CJ.router.render();
        } catch (err) { ui.toast('导入失败：' + err.message); }
      };
      reader.readAsText(f, 'utf-8');
    }
    if (drop) {
      drop.addEventListener('click', function () { file.click(); });
      drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
      drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
      drop.addEventListener('drop', function (e) {
        e.preventDefault(); drop.classList.remove('over');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) doImport(e.dataTransfer.files[0]);
      });
    }
    if (file) file.addEventListener('change', function () { if (file.files[0]) doImport(file.files[0]); });

    if (reset) reset.addEventListener('click', function () {
      var body = '<p style="font-size:13.5px">这会清空进度、笔记、答题、模拟订单、岗位实训与面试复习记录（含个人回答），且无法撤销。确定吗？</p>' +
        '<div class="row" style="justify-content:flex-end;margin-top:18px;gap:8px">' +
        '<button class="btn sm" data-close>取消</button><button class="btn sm" id="do-reset" style="background:var(--bad);border-color:var(--bad);color:#fff">确认清空</button></div>';
      ui.modal({ title: '清空所有数据', body: body, onMount: function (box) {
        box.querySelector('#do-reset').addEventListener('click', function () {
          store.reset();
          ui.closeModal();
          ui.toast('已清空');
          CJ.router.render();
        });
      } });
    });
  };
})(window);
