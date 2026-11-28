(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});
  var workflows = global.__AI_WORKFLOWS;
  var projectUrl = 'https://github.com/pretextQ/crossnote-journal';
  var profileUrl = 'https://github.com/pretextQ';

  function workflowList(items, heading) {
    return '<ul class="workflow-list">' + items.map(function (work) {
      return '<li><a class="workflow-entry" href="#/ai/' + esc(work.id) + '">' +
        '<span class="entry-category">' + esc(work.category) + '</span>' +
        '<div><' + heading + '>' + esc(work.title) + '</' + heading + '><p>' + esc(work.summary) + '</p></div>' +
        icon('arrow', 17) + '</a></li>';
    }).join('') + '</ul>';
  }

  P.home = function () {
    var course = CJ.store.overall();
    return '<div class="public-page home-page">' +
      '<section class="home-hero" aria-labelledby="public-title">' +
        '<div class="home-hero-copy"><p class="home-byline">PretextQ 的运营笔记</p>' +
          '<h1 id="public-title">跨境电商<br>实务手册</h1>' +
          '<p class="home-summary">从一笔出口订单学选品、定价、广告和履约。我也分享用 AI 写文案、读评论、回邮件的方法。</p>' +
          '<div class="public-actions"><a class="btn primary" href="#/lesson/m01l1">从第一课开始 ' + icon('arrow', 16) + '</a>' +
          '<a class="public-text-link" href="#/courses">浏览课程目录</a></div>' +
          '<p class="home-course-count">' + course.modules + ' 个模块 <span aria-hidden="true">·</span> ' + course.total + ' 节课</p></div>' +
        '<figure class="home-photo">' +
          '<img src="assets/images/jakarta-port.webp" srcset="assets/images/jakarta-port-small.webp 720w, assets/images/jakarta-port.webp 1440w" ' +
            'sizes="(max-width: 680px) 92vw, (max-width: 1320px) 55vw, 696px" width="1440" height="900" fetchpriority="high" ' +
            'alt="一艘集装箱船停靠码头，岸桥跨在船身与堆场之间">' +
          '<figcaption><span>印度尼西亚 · 北雅加达港</span><a href="https://www.pexels.com/photo/aerial-photo-of-cargo-ship-near-intermodal-containers-2231744/">Tom Fisk / Pexels</a></figcaption>' +
        '</figure>' +
      '</section>' +
      '<div class="home-index">' +
        '<section aria-labelledby="home-workflows"><div class="public-section-head"><h2 id="home-workflows">AI 实操分享</h2>' +
          '<a class="public-text-link" href="#/ai">全部 ' + workflows.length + ' 篇 ' + icon('arrow', 15) + '</a></div>' +
          workflowList(workflows.slice(0, 3), 'h3') + '</section>' +
        '<section aria-labelledby="home-tools"><div class="public-section-head"><h2 id="home-tools">速查与工具</h2></div>' +
          '<ul class="resource-list">' +
            resourceLink('/glossary', '术语词典', '查广告、物流、结算等业务术语') +
            resourceLink('/compare', '对比速查', '并排看平台、物流和广告方案') +
            resourceLink('/calc', '利润与定价计算', '测算净利与盈亏平衡价') +
            resourceLink('/sim', '模拟订单', '练习从询盘到售后的六个决策') +
          '</ul></section>' +
      '</div>' +
    '</div>';
  };

  function resourceLink(path, title, description) {
    return '<li><a class="resource-entry" href="#' + path + '">' +
      '<span><b>' + title + '</b><span>' + description + '</span></span>' + icon('arrow', 16) + '</a></li>';
  }

  P.ai = function () {
    return '<div class="public-page workflow-page"><header class="public-intro"><h1>AI 实操分享</h1>' +
      '<p>每篇围绕一个跨境电商任务，包含可复制的提示词、输出样例和人工复核清单。示例使用虚构商品或订单，方便你直接练习。</p></header>' +
      workflowList(workflows, 'h2') + '</div>';
  };

  function findWorkflow(id) {
    return workflows.find(function (work) { return work.id === id; });
  }

  P.workTitle = function (id) {
    var work = findWorkflow(id);
    return work ? work.title : '找不到这篇分享';
  };

  function listHTML(items, type, className) {
    return '<' + type + ' class="' + className + '">' + items.map(function (item) {
      return '<li>' + esc(item) + '</li>';
    }).join('') + '</' + type + '>';
  }

  P.work = function (params) {
    var work = findWorkflow(params.slug);
    if (!work) return '<div class="empty"><h1>找不到这篇分享</h1><p><a class="btn" href="#/ai">返回 AI 实操分享</a></p></div>';
    return '<article class="public-page work-article">' +
      '<a class="public-text-link work-back" href="#/ai">← 全部 AI 实操</a>' +
      '<header class="public-intro"><p class="entry-category">' + esc(work.category) + '</p>' +
      '<h1>' + esc(work.title) + '</h1><p>' + esc(work.scenario) + '</p></header>' +
      '<section class="work-section"><h2>准备输入</h2><p>' + esc(work.input) + '</p></section>' +
      '<section class="work-section"><h2>操作步骤</h2>' + listHTML(work.steps, 'ol', 'work-checks') + '</section>' +
      '<section class="work-section"><div class="public-section-head"><h2>可复制的提示词</h2>' +
      '<button class="btn sm" id="copy-work-prompt" type="button">复制提示词</button></div>' +
      '<pre class="work-block" id="work-prompt" tabindex="0">' + esc(work.prompt) + '</pre>' +
      '<div class="work-copy-status" id="work-copy-status" role="status"></div></section>' +
      '<section class="work-section"><h2>输出示例</h2><pre class="work-block work-output">' + esc(work.example) + '</pre></section>' +
      '<section class="work-section"><h2>发出前怎么复核</h2>' + listHTML(work.checks, 'ul', 'work-checks') + '</section>' +
      '<footer class="work-related"><span>相关课程</span><a class="public-text-link" href="#/lesson/' + esc(work.lesson.id) + '">' +
      esc(work.lesson.title) + icon('arrow', 16) + '</a></footer></article>';
  };

  P.bindWork = function (root) {
    var button = root.querySelector('#copy-work-prompt');
    if (!button) return;
    var prompt = root.querySelector('#work-prompt');
    var status = root.querySelector('#work-copy-status');

    function selectPrompt() {
      prompt.focus();
      var range = global.document.createRange();
      range.selectNodeContents(prompt);
      var selection = global.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已选中提示词，请使用设备上的复制命令。';
    }

    button.addEventListener('click', function () {
      if (!global.navigator.clipboard || !global.navigator.clipboard.writeText) {
        selectPrompt();
        return;
      }
      global.navigator.clipboard.writeText(prompt.textContent).then(function () {
        status.textContent = '已复制提示词。';
      }, selectPrompt);
    });
  };

  P.portfolio = function () {
    return '<div class="public-page"><header class="public-intro portfolio-intro"><h1>关于 PretextQ 与项目作品</h1>' +
      '<p>我关注跨境电商运营，以及 AI 在选品调研、英文商品内容和售后沟通中的实际用法。我把业务问题写成可以复用的流程，也把能练习的部分做成网站工具。</p>' +
      '<p class="portfolio-availability">欢迎交流跨境电商运营与 AI 应用相关岗位。</p>' +
      '<div class="public-actions"><a class="btn primary" href="' + profileUrl + '">查看 GitHub 主页 ' + icon('arrow', 16) + '</a>' +
      '<a class="btn" href="#/ai">看 AI 工作流</a></div></header>' +
      '<section class="public-section" aria-labelledby="portfolio-work"><div class="public-section-head"><h2 id="portfolio-work">项目作品</h2></div>' +
      '<article class="portfolio-project"><div class="portfolio-project-copy"><h3>PretextQ · AI 与跨境电商</h3>' +
        '<p>将分散的跨境电商知识做成一个可检索、可练习的公开站点，让读者从订单场景进入课程，也能直接上手验证一个经营决策。</p>' +
        '<ul><li><b>内容组织</b> · 9 个模块、54 节课、89 道练习题，约七万字正文，配合 119 条分层术语（首层为面试必备 43 词）与 11 组对比表。</li>' +
        '<li><b>交互工具</b> · 实时测算单件净利，或模拟一笔订单的询盘、报价、收款、发货、售后和复盘。</li>' +
        '<li><b>项目交付</b> · GitHub Pages 发布，内容校验随部署运行，学习记录存于本地浏览器并支持备份。</li></ul>' +
        '<div class="public-actions"><a class="btn primary" href="#/lesson/m01l1">体验一节课 ' + icon('arrow', 16) + '</a>' +
        '<a class="btn" href="' + projectUrl + '">查看项目源码</a></div></div>' +
        '<a class="portfolio-image" aria-label="体验课时阅读" href="#/lesson/m01l1"><img src="docs/images/lesson.jpg" width="1200" height="900" ' +
        'alt="课时阅读界面，包含三种跨境电商模式的对比表、课时目录和学习要点"></a>' +
      '</article></section></div>';
  };
})(window);
