(function (global) {
  'use strict';
  var CJ = global.CJ;
  var P = CJ.pages;

  function page(render, bind) {
    return function (params, query) {
      return { html: render(params, query), bind: function (root) { if (bind) bind(root, params, query); } };
    };
  }

  P.registerAll = function () {
    var r = CJ.router;
    r.add('/', page(P.home));
    r.add('/ai', page(P.ai));
    r.add('/ai/:slug', page(P.work, P.bindWork));
    r.add('/portfolio', page(P.portfolio));
    r.add('/progress', page(P.progress));
    r.add('/courses', page(P.courses));
    r.add('/module/:mid', page(P.module));
    r.add('/lesson/:lid', page(P.lesson, P.bindLesson));
    r.add('/glossary', page(P.glossary, P.bindGlossary));
    r.add('/compare', page(P.compare));
    r.add('/practice', page(P.practice, P.bindPractice));
    r.add('/calc', page(P.calc, P.bindCalc));
    r.add('/sim', page(P.sim, P.bindSim));
    r.add('/notes', page(P.notes, P.bindNotes));
    r.add('/backup', page(P.backup, P.bindBackup));
  };
})(window);
