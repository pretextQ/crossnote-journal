(function (global) {
  'use strict';
  var routes = [];
  var current = null;
  var viewEl = null;

  function add(pattern, handler, meta) {
    // pattern: '/m/:mid' -> regex
    var keys = [];
    var re = new RegExp('^' + pattern.replace(/\/:([A-Za-z0-9_]+)/g, function (_, k) { keys.push(k); return '/([^/]+)'; }) + '$');
    routes.push({ re: re, keys: keys, handler: handler, meta: meta || {}, pattern: pattern });
  }

  function parse(hash) {
    var raw = (hash || '').replace(/^#/, '');
    if (!raw || raw === '/') raw = '/';
    var qi = raw.indexOf('?');
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var query = {};
    if (qi >= 0) {
      raw.slice(qi + 1).split('&').forEach(function (kv) {
        if (!kv) return;
        var p = kv.split('=');
        query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
    }
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
    return { path: path, query: query };
  }

  function resolve(path) {
    for (var i = 0; i < routes.length; i++) {
      var m = path.match(routes[i].re);
      if (m) {
        var params = {};
        routes[i].keys.forEach(function (k, idx) { params[k] = decodeURIComponent(m[idx + 1]); });
        return { route: routes[i], params: params };
      }
    }
    return null;
  }

  function render() {
    var loc = parse(global.location.hash);
    var found = resolve(loc.path);
    if (!viewEl) viewEl = global.document.getElementById('view');
    if (!found) {
      current = { path: loc.path, query: loc.query, params: {}, meta: {}, pattern: null };
      viewEl.innerHTML = '<div class="empty"><h1>页面不存在</h1><p><a class="btn" href="#/">返回首页</a> <a class="btn" href="#/courses">浏览课程</a></p></div>';
    } else {
      current = { path: loc.path, query: loc.query, params: found.params, meta: found.route.meta, pattern: found.route.pattern };
      viewEl.innerHTML = '';
      var out = found.route.handler(found.params, loc.query);
      if (typeof out === 'string') viewEl.innerHTML = out;
      else if (out && out.nodeType === 1) viewEl.appendChild(out);
      else if (out && typeof out === 'object' && typeof out.html === 'string') {
        viewEl.innerHTML = out.html;
        if (typeof out.bind === 'function') out.bind(viewEl);
      }
    }
    global.scrollTo(0, 0);
    if (global.CJ && global.CJ.onRoute) global.CJ.onRoute(current);
  }

  function go(path) {
    if (('#' + path) === global.location.hash) render();
    else global.location.hash = path;
  }

  function start(el) {
    viewEl = el || global.document.getElementById('view');
    global.addEventListener('hashchange', render);
    render();
  }

  global.CJ = global.CJ || {};
  global.CJ.router = { add: add, start: start, go: go, render: render, get current() { return current; }, parse: parse };
})(window);
