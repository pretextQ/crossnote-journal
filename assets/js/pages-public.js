(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});
  var workflows = global.__AI_WORKFLOWS;
  var projectUrl = 'https://github.com/pretextQ/crossnote-journal';
  var profileUrl = 'https://github.com/pretextQ';

  function workflowCards(heading) {
    return '<div class="workflow-grid">' + workflows.map(function (work) {
      return '<a class="work-card ' + esc(work.tone) + '" href="#/ai/' + esc(work.id) + '">' +
        '<div class="work-card-meta"><span class="work-card-icon">' + icon(work.icon, 20) + '</span><span>' + esc(work.category) + '</span></div>' +
        '<' + heading + ' class="work-card-title">' + esc(work.title) + '</' + heading + '><p>' + esc(work.summary) + '</p>' +
        '<span class="work-card-link">看步骤与提示词 ' + icon('arrow', 16) + '</span></a>';
    }).join('') + '</div>';
  }

  P.home = function () {
    var featured = workflows[0];
    return '<div class="public-page">' +
      '<section class="public-hero" aria-labelledby="public-title">' +
        '<div class="public-hero-copy"><h1 id="public-title">把 AI 用在<span>跨境电商的具体工作里</span></h1>' +
          '<p>我是 PretextQ。我把选品、商品文案和售后里的具体任务拆成可复用的 AI 工作流，分享提示词、练习样例和人工复核方法。</p>' +
          '<div class="public-actions"><a class="btn primary" href="#/ai">看 AI 实操 ' + icon('arrow', 17) + '</a>' +
          '<a class="btn" href="#/portfolio">查看项目作品</a></div></div>' +
        '<a class="feature-work" href="#/ai/' + esc(featured.id) + '">' +
          '<span class="feature-label">' + icon('spark', 17) + ' ' + esc(featured.category) + '示例</span>' +
          '<h2>' + esc(featured.title) + '</h2>' +
          '<ol class="feature-flow"><li>整理输入</li><li>用 AI 起草</li><li>人工复核</li></ol>' +
          '<span class="feature-link">阅读完整示例 ' + icon('arrow', 17) + '</span></a>' +
      '</section>' +
      '<section class="public-section" aria-labelledby="home-workflows"><div class="public-section-head"><h2 id="home-workflows">AI 实操分享</h2>' +
        '<a class="public-text-link" href="#/ai">全部分享 ' + icon('arrow', 16) + '</a></div>' + workflowCards('h3') + '</section>' +
      '<section class="public-section" aria-labelledby="home-learning"><div class="public-section-head"><h2 id="home-learning">跨境电商课程与工具</h2>' +
        '<a class="public-text-link" href="#/progress">我的学习进度 ' + icon('chev', 14) + '</a></div>' +
        '<div class="learning-links">' +
          learningLink('/courses', 'book', '学习中心', '从订单链路开始，系统学习跨境电商。') +
          learningLink('/calc', 'calc', '基础计算', '算单件净利、盈亏平衡价和目标定价。') +
          learningLink('/sim', 'cart', '模拟订单', '练习从询盘到售后的六个决策。') +
        '</div></section>' +
    '</div>';
  };

  function learningLink(path, iconName, title, description) {
    return '<a class="learning-link" href="#' + path + '">' + icon(iconName, 21) +
      '<span><b>' + title + '</b><span>' + description + '</span></span>' + icon('chev', 15) + '</a>';
  }

  P.ai = function () {
    return '<div class="public-page"><header class="public-intro"><h1>AI 实操分享</h1>' +
      '<p>每篇围绕一个跨境电商任务，包含可复制的提示词、输出样例和人工复核清单。示例使用虚构商品或订单，方便你直接练习。</p></header>' +
      workflowCards('h2') + '</div>';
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
      '<header class="public-intro"><span class="tag ' + esc(work.tone) + '">' + esc(work.category) + '</span>' +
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
        '<a class="portfolio-image" href="#/lesson/m01l1"><img src="docs/images/lesson.jpg" width="1100" height="993" ' +
        'alt="课时阅读界面，包含三种跨境电商模式的对比表、课时目录和学习要点"></a>' +
      '</article></section></div>';
  };
})(window);