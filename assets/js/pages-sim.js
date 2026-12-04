(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc, icon = ui.icon;
  var P = (CJ.pages = CJ.pages || {});

  var SIM = {
    start: {
      title: '第 1 步 · 收到询盘',
      text: '一位美国买家在站内信里问：这个型号支持 110V 吗？能不能 7 天内到货？能便宜点吗？产品页写着 110V，但库存只有 40 件，补货要走海运。',
      options: [
        { label: '先如实回答参数与时效，再谈价格', note: '把不确定的部分说清楚', eff: { score: 15, cash: 0, trust: 10, log: '如实沟通，建立信任' } },
        { label: '承诺 7 天到货，先把单拿下来', note: '海运根本做不到', eff: { score: -10, cash: 0, trust: -15, log: '承诺了做不到的时效' } },
        { label: '只回复「可以，请下单」', note: '信息不全', eff: { score: 0, cash: 0, trust: 0, log: '回复过于敷衍' } }
      ]
    },
    quote: {
      title: '第 2 步 · 报价',
      text: '买家确认要 10 件，问总价。你的落地成本约 8 美元一件，同类竞品卖 29.9 美元。',
      options: [
        { label: '按 29.9 美元报价，附上运费与税费说明', note: '与市场一致，条款清晰', eff: { score: 15, cash: 30, trust: 5, log: '报价合理，条款清楚' } },
        { label: '直接打七折抢单', note: '利润被吃掉', eff: { score: -5, cash: 12, trust: 0, log: '低价抢单，毛利被压缩' } },
        { label: '报 39.9 美元，不做任何说明', note: '没有价值支撑', eff: { score: -8, cash: 0, trust: -10, log: '高价无支撑，客户流失' } }
      ]
    },
    pay: {
      title: '第 3 步 · 收款',
      text: '买家准备付款。你还没配置平台放款账户，买家提出线下转账给你，便宜 5%。',
      options: [
        { label: '坚持走平台收款，拒绝线下交易', note: '平台保护买卖双方', eff: { score: 15, cash: 30, trust: 8, log: '走平台收款，规避风险' } },
        { label: '接受线下转账，省手续费', note: '无平台保护，可能被骗', eff: { score: -20, cash: 0, trust: -10, log: '脱离平台交易，风险极高' } },
        { label: '让买家用合规的第三方收款链接', note: '要看账户与合规', eff: { score: 5, cash: 28, trust: 2, log: '使用合规第三方收款' } }
      ]
    },
    ship: {
      title: '第 4 步 · 发货',
      text: '库存 40 件，买家要 10 件并要求 7 天内送达。你的货还在国内仓。',
      options: [
        { label: '如实说明需要 12 至 18 天，建议走空运加急', note: '时效与成本都摊开', eff: { score: 12, cash: -8, trust: 10, log: '如实告知时效，给出加急方案' } },
        { label: '标记已发货，实际等海运', note: '虚假发货', eff: { score: -25, cash: 0, trust: -25, log: '虚假发货，触发平台处罚' } },
        { label: '取消订单，让买家去别家买', note: '过于保守', eff: { score: -6, cash: 0, trust: -5, log: '直接放弃订单' } }
      ]
    },
    after: {
      title: '第 5 步 · 售后',
      text: '货到后买家说外壳有轻微划痕，要求部分退款三成，否则留差评。',
      options: [
        { label: '先要照片，确认属实后按比例补偿', note: '有据可依', eff: { score: 12, cash: -6, trust: 12, log: '按证据处理售后，客户满意' } },
        { label: '直接全额退款，息事宁人', note: '成本失控', eff: { score: -4, cash: -30, trust: 4, log: '过度补偿，利润归零' } },
        { label: '拒绝一切补偿，让对方去投诉', note: '激化矛盾', eff: { score: -15, cash: 0, trust: -18, log: '拒绝沟通，可能招致差评' } }
      ]
    },
    review: {
      title: '第 6 步 · 复盘',
      text: '订单结束。你现在最该做的一件事是？',
      options: [
        { label: '把这单的真实成本填进核算表，更新定价', note: '让下一单更准', eff: { score: 15, cash: 0, trust: 0, log: '复盘成本，形成定价依据' } },
        { label: '赶紧去接下一单，别浪费时间', note: '重复同样的错误', eff: { score: -5, cash: 0, trust: 0, log: '没有复盘，问题会重复' } },
        { label: '把这单经验写成一条笔记', note: '沉淀下来', eff: { score: 10, cash: 0, trust: 0, log: '沉淀经验为笔记' } }
      ]
    }
  };
  var SIM_ORDER = ['start', 'quote', 'pay', 'ship', 'after', 'review'];

  function simState() {
    var s = store.state.sim;
    if (!s || typeof s.step !== 'number') s = { step: 0, score: 50, cash: 0, trust: 50, log: [], done: false };
    return s;
  }

  P.sim = function () {
    var s = simState();
    var key = SIM_ORDER[s.step];
    var h = '<h1>模拟订单</h1>';
    h += '<p class="lead">一笔十件的跨境订单，六个节点要你做决定。后果会累积到评分与信任度上，没有标准答案，只有代价。</p>';
    h += '<div class="sim" style="margin-top:22px">';
    h += '<div class="sim-stage">';
    if (s.done) {
      var grade = s.score >= 85 ? 'A' : s.score >= 70 ? 'B' : s.score >= 55 ? 'C' : 'D';
      h += '<h1 style="margin:12px 0">最终评分 ' + grade + '</h1>';
      h += '<p class="lead">总分 ' + s.score + ' / 100　累计现金 ' + (s.cash >= 0 ? '+' : '') + s.cash + ' 美元　客户信任 ' + s.trust + ' / 100</p>';
      h += '<div class="callout"><div class="ct">' + '复盘</div>' + verdict(s) + '</div>';
      h += '<div class="row" style="margin-top:18px;flex-wrap:wrap">';
      h += '<button class="btn primary" id="sim-reset">再走一遍</button>';
      h += '<a class="btn" href="#/calc">去算真实成本</a>';
      h += '<a class="btn ghost" href="#/courses">回课程补基础</a>';
      h += '</div>';
    } else {
      var step = SIM[key];
      h += '<div class="qmeta"><span class="tag sage">' + (s.step + 1) + ' / 6</span><span>·</span><span>现金 ' + (s.cash >= 0 ? '+' : '') + s.cash + ' 美元</span><span>·</span><span>信任 ' + s.trust + '</span></div>';
      h += '<h2 style="margin:10px 0 10px">' + esc(step.title) + '</h2>';
      h += '<p style="font-size:14px;line-height:1.85;color:var(--ink-2)">' + esc(step.text) + '</p>';
      h += '<div class="choice">';
      step.options.forEach(function (o, i) {
        h += '<button data-sim="' + i + '"><b>' + esc(o.label) + '</b><span>' + esc(o.note) + '</span></button>';
      });
      h += '</div>';
    }
    h += '</div>';
    h += '<aside class="sim-side">';
    h += '<div class="card" style="padding:15px"><h4 style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);margin-bottom:10px">当前状态</h4>';
    h += '<div class="kv"><span>评分</span><b>' + s.score + '</b></div>';
    h += '<div class="kv"><span>现金</span><b>' + (s.cash >= 0 ? '+' : '') + s.cash + ' USD</b></div>';
    h += '<div class="kv"><span>信任</span><b>' + s.trust + '</b></div>';
    h += '<div class="bar" style="margin-top:10px"><i style="width:' + Math.round(s.step / 6 * 100) + '%"></i></div>';
    h += '</div>';
    h += '<div class="card" style="padding:15px"><h4 style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);margin-bottom:10px">操作记录</h4>';
    if (!s.log.length) h += '<p class="muted" style="font-size:13px;margin:0">还没有选择。</p>';
    else {
      h += '<ul class="sim-log">';
      s.log.slice().reverse().forEach(function (x) { h += '<li class="' + (x.bad ? 'bad' : '') + '">' + esc(x.text) + '</li>'; });
      h += '</ul>';
    }
    h += '</div></aside></div>';
    return h;
  };

  function verdict(s) {
    if (s.score >= 85) return '这一单你做对了大部分：如实沟通、走平台、按证据处理售后，还把成本沉淀成了定价依据。真实生意里，稳定重复这套动作比一次爆发更值钱。';
    if (s.score >= 70) return '整体可控，但有个别环节在赌运气。把「承诺之前先确认」变成习惯：时效、库存、认证，凡是做不到的就不要答应。';
    if (s.score >= 55) return '你在用短期的成交换长期的麻烦。脱离平台交易、虚假发货、无条件补偿，都会在账号绩效或现金流上找回来。';
    return '这一单风险很高。回到课程重新看「流量与广告」「结算与合规」「客服与售后」三个模块，先把底线动作做对，再谈增长。';
  }

  P.bindSim = function (root) {
    var renderedStep = simState().step;
    ui.qsa('[data-sim]', root).forEach(function (button, index) {
      button.addEventListener('click', function () {
        var s = simState();
        if (s.done || s.step !== renderedStep) {
          CJ.router.render();
          return;
        }
        var step = SIM[SIM_ORDER[renderedStep]];
        var opt = step.options[index];
        s.score = Math.max(0, Math.min(100, s.score + opt.eff.score));
        s.cash += opt.eff.cash;
        s.trust = Math.max(0, Math.min(100, s.trust + opt.eff.trust));
        s.log.push({ text: step.title.replace(/^第 \d+ 步 · /, '') + '：' + opt.label, bad: opt.eff.score < 0 });
        s.step += 1;
        if (s.step >= SIM_ORDER.length) { s.done = true; s.score = Math.round(s.score * 0.75 + s.trust * 0.25); }
        store.saveSim(s);
        CJ.router.render();
      }, { once: true });
    });
    var reset = root.querySelector('#sim-reset');
    if (reset) reset.addEventListener('click', function () {
      store.saveSim({ step: 0, score: 50, cash: 0, trust: 50, log: [], done: false });
      ui.toast('已重置，重新开始');
      CJ.router.render();
    });
  };
})(window);
