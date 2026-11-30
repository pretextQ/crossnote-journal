(function (global) {
  'use strict';
  global.__TRAINING = {
    days: [
      { id: 'd1', title: '维护在售商品', summary: '巡检链接、诊断广告、调整预算，写出有依据的复盘。', start: 'intro' },
      { id: 'd2', title: '准备一个新品', summary: '调研价格带、测算利润、整理词表，完成标题与变体练习。', start: 'd2r' },
      { id: 'd3', title: '复盘与面试', summary: '定位业务问题、选对报表，用自己的话说明判断与验证方法。', start: 'd3d' }
    ],
    steps: [
      ['intro', '入职', 'd1', 'm01l2'], ['l1', '链接巡检', 'd1', 'm04l4'],
      ['l2', '广告后台', 'd1', 'm05l2'], ['l3', '调整预算', 'd1', 'm05l3'],
      ['l4', '竞品观察', 'd1', 'm03l2'], ['l5', '活动提报', 'd1', 'm06l4'],
      ['l6', '关键词复盘', 'd1', 'm05l5'], ['attr', '归因分析', 'd1', 'm05l2'],
      ['outro', '第一天回顾', 'd1', 'm05l2'], ['d2r', '市场调研', 'd2', 'm03l1'],
      ['d2p', '新品定价', 'd2', 'm06l2'], ['d2c', '竞品拆解', 'd2', 'm03l2'],
      ['d2w', '整理词表', 'd2', 'm04l1'], ['d2l', '编写 Listing', 'd2', 'm04l2'],
      ['d2v', '变体管理', 'd2', 'm04l5'], ['d2o', '第二天回顾', 'd2', 'm04l6'],
      ['d3d', '业务诊断', 'd3', 'm05l2'], ['d3t', '广告类型与竞价', 'd3', 'm05l1'],
      ['d3r', '选择报表', 'd3', 'm02l3'], ['d3i', '面试模拟', 'd3', 'm05l5'],
      ['d3p', '实训报告', 'd3', 'm06l2']
    ],
    summary: function (state) {
      var s = state && state.v === 2 ? state : null;
      var index = s && Number.isInteger(s.step) ? Math.max(0, Math.min(s.step, this.steps.length - 1)) : 0;
      var visited = s && Array.isArray(s.visited) ? s.visited.filter(function (id, i, all) {
        return all.indexOf(id) === i && global.__TRAINING.steps.some(function (step) { return step[0] === id; });
      }) : [];
      return { started: !!s, label: this.steps[index][1], visited: visited.length, total: this.steps.length,
        read: s && Array.isArray(s.learned) ? s.learned.length : 0,
        report: s && s.report ? s.report : null };
    }
  };
})(window);
