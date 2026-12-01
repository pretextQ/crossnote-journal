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
    r.add('/progress', page(P.progress));
    r.add('/courses', page(P.courses));
    r.add('/module/:mid', page(P.module));
    r.add('/lesson/:lid', page(P.lesson, P.bindLesson));
    r.add('/glossary', page(P.glossary, P.bindGlossary));
    r.add('/compare', page(P.compare));
    r.add('/practice', page(P.practice, P.bindPractice));
    r.add('/review', page(P.review, P.bindReview));
    r.add('/training', page(P.training));
    r.add('/projects/olist', page(P.olist, P.bindOlist));
    r.add('/calc', page(P.calc, P.bindCalc));
    r.add('/sim', page(P.sim, P.bindSim));
    r.add('/notes', page(P.notes, P.bindNotes));
    r.add('/backup', page(P.backup, P.bindBackup));
  };
})(window);
