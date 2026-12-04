(function (global) {
  'use strict';
  var CJ = global.CJ;
  var ui = CJ.ui, store = CJ.store;
  var esc = ui.esc;
  var P = (CJ.pages = CJ.pages || {});

  var CALC_DEFAULT = { price: 29.9, cost: 55, fx: 7.2, freight: 12, commission: 15, fba: 4.5, ads: 12, returns: 5, other: 8, target: 25 };

  P.calc = function () {
    var saved = (store.state.calc && store.state.calc.inputs) || CALC_DEFAULT;
    var v = Object.assign({}, CALC_DEFAULT, saved);
    var h = '<h1>利润与定价计算</h1>';
    h += '<p class="lead">把一笔单的账拆开算。输入即时计算，结果只在本机，不上传。售价用美元，采购与头程用人民币。</p>';
    h += '<button class="btn calc-result-link" id="calc-result-link" type="button">查看计算结果</button>';
    h += '<div class="calc">';
    h += '<div class="calc-fields"><fieldset><legend>售价与采购</legend>';
    h += field('price', '售价（USD）', v.price, '买家实际支付金额');
    h += field('cost', '采购单价（CNY）', v.cost, '含国内运费与包装');
    h += field('fx', '汇率（CNY / USD）', v.fx, '按当期结汇价填');
    h += field('freight', '头程分摊（CNY / 件）', v.freight, '海运或空运按件摊销');
    h += '</fieldset><fieldset><legend>平台与运营费用</legend>';
    h += field('commission', '平台佣金（%）', v.commission, '15% 为样例。实际请按站点、收费类目和价格档位查平台费率表');
    h += field('fba', '配送费（USD / 件）', v.fba, 'FBA 或海外仓发货费');
    h += field('ads', '广告占商品总销售额（%）', v.ads, '同一商品、同一期间的广告花费 ÷ 商品总销售额');
    h += field('returns', '退货率（%）', v.returns, '样例假设每件退货的净损失为售价的 50%');
    h += field('other', '其他费用（CNY / 件）', v.other, '仓储、包装、软件分摊');
    h += '</fieldset><fieldset><legend>定价目标</legend>';
    h += field('target', '目标净利率（%）', v.target, '用来反推该卖多少钱');
    h += '</fieldset>';
    h += '<button class="btn sm ghost" id="calc-reset" style="margin-top:6px">恢复默认值</button>';
    h += '</div>';
    h += '<div class="result" id="calc-out" tabindex="-1" aria-label="利润计算结果"></div>';
    h += '</div>';
    h += '<div class="callout note" style="margin-top:24px"><div class="ct">算法说明</div>' +
      '净利 = 售价 − 佣金 − 配送费 − 广告费 − 退货损耗 − 落地成本。落地成本 = （采购 + 头程 + 其他）÷ 汇率。' +
      '每售出一件的预计退货损耗 = 售价 × 退货率 × 50%。例如退货率为 5%，此处会按售价的 2.5% 计提。保本价与目标价都向上取整到美分。</div>';
    return h;
  };

  function field(id, label, val, hint) {
    return '<div class="field"><label for="c-' + id + '">' + esc(label) + '</label>' +
      '<input class="input" id="c-' + id + '" data-calc="' + id + '" type="number" step="0.01" value="' + esc(val) + '">' +
      (hint ? '<div class="hint">' + esc(hint) + '</div>' : '') + '</div>';
  }

  P.bindCalc = function (root) {
    var inputs = ui.qsa('[data-calc]', root);
    var out = root.querySelector('#calc-out');
    var reset = root.querySelector('#calc-reset');
    root.querySelector('#calc-result-link').addEventListener('click', function () {
      out.focus({ preventScroll: true });
      out.scrollIntoView({ block: 'start' });
    });

    function read() {
      var o = {};
      inputs.forEach(function (el) { o[el.getAttribute('data-calc')] = parseFloat(el.value) || 0; });
      return o;
    }
    function money(n) { return '$' + n.toFixed(2); }
    function minimumMoney(n) {
      var cents = Number((n * 100).toFixed(8));
      return money(Math.ceil(cents) / 100);
    }
    function paint() {
      var v = read();
      var fx = v.fx > 0 ? v.fx : 7.2;
      var landed = (v.cost + v.freight + v.other) / fx;
      var commission = v.price * v.commission / 100;
      var ads = v.price * v.ads / 100;
      var returnLoss = v.price * v.returns / 100 * 0.5;
      var net = v.price - commission - v.fba - ads - returnLoss - landed;
      var margin = v.price > 0 ? net / v.price * 100 : 0;
      var varRate = (v.commission + v.ads + v.returns * 0.5) / 100;
      var fixed = landed + v.fba;
      var suggest = (1 - v.target / 100 - varRate) > 0 ? fixed / (1 - v.target / 100 - varRate) : NaN;
      var bep = (1 - varRate) > 0 ? fixed / (1 - varRate) : NaN;
      var health = margin >= v.target ? ['sage', '达到目标'] : margin > 0 ? ['clay', '低于目标'] : ['clay', '亏损'];

      out.innerHTML = [
        '<div class="result-heading">',
        '  <h3>这笔单的账</h3>',
        '  <span class="tag ' + health[0] + '">' + health[1] + '</span>',
        '</div>',
        '<div class="result-row"><span>售价</span><b>' + money(v.price) + '</b></div>',
        '<div class="result-row"><span>平台佣金</span><span>−' + money(commission) + '</span></div>',
        '<div class="result-row"><span>配送费</span><span>−' + money(v.fba) + '</span></div>',
        '<div class="result-row"><span>广告费</span><span>−' + money(ads) + '</span></div>',
        '<div class="result-row"><span>退货与损耗</span><span>−' + money(returnLoss) + '</span></div>',
        '<div class="result-row"><span>落地成本</span><span>−' + money(landed) + '</span></div>',
        '<div class="result-row total"><span>单件净利</span><b>' + money(net) + '</b></div>',
        '<div class="result-row" style="border:0"><span>净利率</span><b style="color:' + (margin >= v.target ? 'var(--ok)' : 'var(--clay)') + '">' + margin.toFixed(1) + '%</b></div>',
        '<div class="result-targets">',
        '  <div class="result-row" style="border:0"><span>盈亏平衡售价</span><span>' + (isNaN(bep) ? '—' : minimumMoney(bep)) + '</span></div>',
        '  <div class="result-row" style="border:0"><span>目标 ' + v.target + '% 净利应定价</span><span>' + (isNaN(suggest) ? '无法达到' : minimumMoney(suggest)) + '</span></div>',
        '</div>',
        margin < 0 ? '<div class="warnline">当前是亏损单。先看佣金费率与广告占比是否过高，再考虑改成本结构，不要只靠涨价。</div>' : '',
        '<button class="btn ghost sm calc-edit" id="calc-edit" type="button">返回输入</button>'
      ].join('');
      out.querySelector('#calc-edit').addEventListener('click', function () {
        inputs[0].focus({ preventScroll: true });
        inputs[0].scrollIntoView({ block: 'center' });
      });

      store.state.calc = store.state.calc || {};
      store.state.calc.inputs = v;
      store.save();
    }
    inputs.forEach(function (el) { el.addEventListener('input', paint); });
    if (reset) reset.addEventListener('click', function () {
      inputs.forEach(function (el) { el.value = CALC_DEFAULT[el.getAttribute('data-calc')]; });
      paint();
      ui.toast('已恢复默认值');
    });
    paint();
  };
})(window);
