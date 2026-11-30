(function (global) {
  'use strict';
  var doc = global.document;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function h(html) {
    var t = doc.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function qs(sel, root) { return (root || doc).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function on(root, sel, ev, fn) {
    root.addEventListener(ev, function (e) {
      var t = e.target.closest(sel);
      if (t && root.contains(t)) fn(e, t);
    });
  }

  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.4"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19V4.5"/>',
    swap: '<path d="M4 8h13l-3.5-3.5"/><path d="M20 16H7l3.5 3.5"/>',
    check: '<path d="M4 12.5 9 17.5 20 6.5"/>',
    calc: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h.5M8 16h2M12 16h2M16 16h.5"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.6l2.6 12h11.2l2.1-8H6"/>',
    note: '<path d="M4 3.5h11L20 8v12.5H4z"/><path d="M14.5 3.5V8H20"/><path d="M8 12.5h8M8 16.5h5"/>',
    data: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    arrow: '<path d="M5 12h13"/><path d="m13 6.5 5.5 5.5-5.5 5.5"/>',
    chev: '<path d="m9 5 7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    spark: '<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.9L12 18.4l-1.8-5.7L4.5 10.8 10.2 9z"/>',
    check2: '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.7 2.7L16 9.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 13.5h9L17.5 7"/>',
    down: '<path d="M12 4v12"/><path d="m6.5 10.5 5.5 5.5 5.5-5.5"/><path d="M4.5 20h15"/>',
    up: '<path d="M12 20V8"/><path d="m6.5 13.5 5.5-5.5 5.5 5.5"/><path d="M4.5 4h15"/>'
  };
  function icon(name, size) {
    var p = ICONS[name] || '';
    var s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  /* toasts */
  var toastBox = null;
  function toast(msg, ms) {
    if (!toastBox) { toastBox = doc.createElement('div'); toastBox.className = 'toasts'; doc.body.appendChild(toastBox); }
    var t = doc.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    toastBox.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transform = 'translateY(6px)'; t.style.transition = 'all .2s'; }, (ms || 2000) - 200);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, ms || 2000);
  }

  /* modal */
  var openModal = null;
  var modalTrigger = null;
  var modalBackground = [];
  function modal(opts) {
    closeModal();
    modalTrigger = doc.activeElement;
    var mask = h('<div class="modal-mask"></div>');
    var box = h('<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(opts.title || '对话框') + '"></div>');
    box.innerHTML = '<div class="modal-head"><div><div class="eyebrow">' + esc(opts.eyebrow || '') + '</div><h2>' + esc(opts.title || '') + '</h2></div>' +
      '<button class="icon-btn" data-close aria-label="关闭">' + icon('close') + '</button></div>' + (opts.body || '');
    mask.appendChild(box);
    doc.body.appendChild(mask);
    modalBackground = Array.from(doc.body.children).filter(function (el) { return el !== mask && !el.inert; });
    modalBackground.forEach(function (el) { el.inert = true; });
    openModal = mask;
    mask.addEventListener('click', function (e) {
      if (e.target === mask || e.target.closest('[data-close]')) closeModal();
    });
    doc.addEventListener('keydown', escClose);
    box.querySelector('[data-close]').focus();
    if (opts.onMount) opts.onMount(box);
    return box;
  }
  function escClose(e) {
    if (e.key === 'Escape') closeModal();
    if (e.key !== 'Tab' || !openModal) return;
    var controls = Array.from(openModal.querySelectorAll('a[href], button, input, textarea, select')).filter(function (el) {
      return !el.disabled && el.getClientRects().length;
    });
    var first = controls[0], last = controls[controls.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function closeModal() {
    if (openModal && openModal.parentNode) openModal.parentNode.removeChild(openModal);
    openModal = null;
    modalBackground.forEach(function (el) { el.inert = false; });
    modalBackground = [];
    if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus();
    modalTrigger = null;
    doc.removeEventListener('keydown', escClose);
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmtDateTime(ts) {
    var d = new Date(ts);
    return fmtDate(ts) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function relTime(ts) {
    var s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return '刚刚';
    if (s < 3600) return Math.floor(s / 60) + ' 分钟前';
    if (s < 86400) return Math.floor(s / 3600) + ' 小时前';
    if (s < 86400 * 30) return Math.floor(s / 86400) + ' 天前';
    return fmtDate(ts);
  }

  global.CJ = global.CJ || {};
  global.CJ.ui = { esc: esc, h: h, qs: qs, qsa: qsa, on: on, icon: icon, toast: toast, modal: modal, closeModal: closeModal,
    fmtDate: fmtDate, fmtDateTime: fmtDateTime, relTime: relTime };
})(window);
