/* 《家人们》— 园区业务后台“鼎盛家人工作台” ds-family.vip（揭晓场）
 * 样式见 crm.css（类名前缀 crm-）。
 * 登录：工号 K217（不分大小写）/ 密码 4190（另放行 41903002、419030、14092003、140903、1409）→ 旗标 crmIn。未登录访问任何页都显示登录页。
 * 路径：/ /home /rank /script /script/s01 s03 s05 s06 s07 s09 s11 /pool /pool/fgl xxh zp o1 o2 /log/fgl /punish /flow /svc /msg /memo
 * 旗标（打开页面时设）：sc01 sc03(+liuBusted) sc05 sc06 sc07 sc09 sc11 poolMom poolMe poolDp logMom sawPunish sawFlow sawSvc sawMemo；表单 memo → memoReply
 * 证据：V7 /script/s01　V8 /script/s03　V9 /script/s07　V10 /script/s09　V11 /pool/fgl　V12 /pool/xxh　V13 /pool/zp　V14 /log/fgl　V15 /punish　V16 /flow　V17 /svc
 * 读的旗标（动态内容）：momSafe burned momLost doorDone pingOn liuOn paidLiu
 * 私有：S.vars.crm_inAt（登录时刻）、crm_safeAt、crm_memo / crm_memoAt；旗标 crm_msg（看过站内信）
 */
(function () {
  'use strict';
  const JR = window.JR = window.JR || {};
  const HOST = 'ds-family.vip', SITE = '鼎盛家人工作台';
  const U = p => 'http://' + HOST + p;

  /* ---------- 小工具 ---------- */
  const W = () => window.WK;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  const n3 = n => Math.round(n).toLocaleString('en-US');
  const has = k => { try { return !!W().has(k); } catch (e) { return false; } };
  const setF = k => { try { return !!W().flag(k); } catch (e) { return false; } };
  const hasEv = id => { try { return !!W().hasEv(id); } catch (e) { return false; } };
  const hb = id => { try { JR.hb && JR.hb(id); } catch (e) {} };
  const hm = () => {
    try { if (JR.t) { const s = String(JR.t()); if (/^\d\d:\d\d$/.test(s)) return s; } } catch (e) {}
    try { const d = W().now(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); } catch (e) { return '21:30'; }
  };
  const stamp = key => {
    try {
      const S = W().S; S.vars = S.vars || {};
      if (!S.vars[key]) { S.vars[key] = hm(); W().save && W().save(); }
      return S.vars[key];
    } catch (e) { return hm(); }
  };
  const addMin = (t, n) => {
    const m = /^(\d\d):(\d\d)$/.exec(t); if (!m) return t;
    let x = (+m[1] * 60 + +m[2] + n) % 1440; if (x < 0) x += 1440;
    return pad(Math.floor(x / 60)) + ':' + pad(x % 60);
  };
  const day = t => (t < '06:00' ? '02-11 ' : '02-10 ') + t;      /* 今晚的时刻 → 带日期 */
  const after23 = () => {
    try { if (JR.after23) return !!JR.after23(); } catch (e) {}
    const t = hm(); return t >= '23:00' || t < '06:00';
  };
  const momSt = () => has('momLost') ? 'lost' : has('momSafe') ? 'safe' : 'plan';

  /* ---------- 页面零件 ---------- */
  const tag = (t, c) => '<span class="crm-tag' + (c ? ' crm-tag-' + c : '') + '">' + t + '</span>';
  const a = (p, t, cls) => '<a data-u="' + U(p) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</a>';
  const card = (title, body, o) => '<section class="crm-card' + (o && o.cls ? ' ' + o.cls : '') + '">' +
    (title ? '<h3 class="crm-card-h"><span>' + title + '</span>' + (o && o.more ? '<em>' + o.more + '</em>' : '') + '</h3>' : '') + body + '</section>';
  const kv = pairs => '<dl class="crm-kv">' + pairs.filter(Boolean).map(p => '<div' + (p[2] ? ' class="' + p[2] + '"' : '') + '><dt>' + p[0] + '</dt><dd>' + p[1] + '</dd></div>').join('') + '</dl>';
  const tbl = (heads, rows, cls) => '<div class="crm-scroll"><table class="crm-table' + (cls ? ' ' + cls : '') + '"><thead><tr>' +
    heads.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(r => { const c = r && r.cls ? ' class="' + r.cls + '"' : ''; const cells = r && r.cells ? r.cells : r; return '<tr' + c + '>' + cells.map(x => '<td>' + x + '</td>').join('') + '</tr>'; }).join('') +
    '</tbody></table></div>';
  const bar = (pct, c) => '<span class="crm-bar' + (c ? ' crm-bar-' + c : '') + '"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></span>';
  const memo = (who, when, text, cls) => '<div class="crm-memo' + (cls ? ' ' + cls : '') + '"><b>' + who + '</b>' + (when ? '<time>' + when + '</time>' : '') + '<p>' + text + '</p></div>';
  const k217 = (when, text) => memo('K217 备注', when, text);
  const boss = (who, when, text) => memo(who + ' 批注', when, text, 'crm-memo-red');

  /* 证据标题：和接口文档的证据表一致 */
  const EV = {
    V7: '话术 S-01 银发精聊', V8: '话术 S-03 公检法', V9: '话术 S-07 家属沟通', V10: '话术 S-09 二次开发·救援',
    V11: '客户档案·冯桂兰', V12: '客户档案·许小禾', V13: '人头登记·赵鹏', V14: '“老周”聊天日志与批注',
    V15: '惩罚公示', V16: '人员流转公告', V17: '增值服务订单（上门拍照）'
  };
  const evBtn = id => '<button type="button" class="crm-evbtn" title="把这一页存进证据夹" data-ev="' + id + '" data-evt="' + esc(EV[id]) + '"' + (hasEv(id) ? ' disabled' : '') + '><span>存证</span></button>';
  const head = o => '<header class="crm-ph"><div class="crm-crumb">' + (o.crumb || []).join('<i>/</i>') + '</div>' +
    '<div class="crm-ph-row"><h1>' + o.title + '</h1>' + (o.ev ? evBtn(o.ev) : '') + '</div>' +
    (o.sub ? '<p class="crm-sub">' + o.sub + '</p>' : '') + '</header>';

  /* ---------- 外壳 ---------- */
  const NAV = [
    ['工作台', [['home', '/home', '首页'], ['rank', '/rank', '业绩榜']]],
    ['业务', [['script', '/script', '话术库'], ['pool', '/pool', '我的客户'], ['log', '/log/fgl', '聊天日志']]],
    ['园区', [['punish', '/punish', '惩罚公示'], ['flow', '/flow', '人员流转'], ['svc', '/svc', '增值服务']]],
    ['个人', [['msg', '/msg', '站内信'], ['memo', '/memo', '备忘']]]
  ];
  const unread = () => has('pingOn') && !has('crm_msg') ? 1 : 0;
  const shell = (key, body) => {
    const n = unread();
    return '<div class="crm-app"><header class="crm-top">' +
      '<a class="crm-logo" data-u="' + U('/home') + '"><i>鼎</i><b>' + SITE + '</b></a>' +
      '<span class="crm-top-mid">腊月冲刺月 · 春节不打烊 · 距月底结算 6 天</span>' +
      '<span class="crm-top-r">' + a('/msg', '站内信' + (n ? '<em>' + n + '</em>' : ''), 'crm-bell') +
      '<span class="crm-me"><i>凯</i>K217 阿凯 · 飞鹰战队</span>' +
      '<span class="crm-out" title="上班时间（10:00—次日 02:00）不能退出">退出</span></span></header>' +
      '<div class="crm-body"><nav class="crm-side">' +
      NAV.map(g => '<div class="crm-nav-g"><h4>' + g[0] + '</h4>' + g[1].map(i =>
        '<a data-u="' + U(i[1]) + '"' + (i[0] === key ? ' class="on"' : '') + '>' + i[2] + (i[0] === 'msg' && n ? '<em>' + n + '</em>' : '') + '</a>').join('') + '</div>').join('') +
      '<p class="crm-side-foot">进了鼎盛门<br>就是一家人</p></nav>' +
      '<main class="crm-main">' + body + '<footer class="crm-foot">鼎盛国际 · 家人工作台 v3.8.2 · 内部系统，禁止截图外传</footer></main></div></div>';
  };

  /* ---------- 登录 ---------- */
  const loginHtml = err => '<div class="crm-login"><div class="crm-login-box">' +
    '<div class="crm-login-l"><div class="crm-login-logo"><i>鼎</i><b>鼎盛国际</b></div>' +
    '<h2>进了鼎盛门，<br>就是一家人</h2><p>腊月冲刺月 · 春节不打烊</p>' +
    '<ul><li>今日在岗 1,264 人</li><li>本月新到园家人 23 人</li><li>安全生产 0 事故</li></ul></div>' +
    '<div class="crm-login-r"><h1>' + SITE + '</h1><p class="crm-login-sub">家人们，上班先打卡。</p>' +
    '<form data-f="login" class="crm-login-f" autocomplete="off">' +
    '<label>工号<input name="u" maxlength="12" spellcheck="false" autocomplete="off" placeholder="如 K102"></label>' +
    '<label>密码<input name="p" type="password" maxlength="16" autocomplete="off" placeholder="密码"></label>' +
    (err ? '<div class="crm-login-err" role="alert">' + err + '</div>' : '') +
    '<button type="submit">登 录</button></form>' +
    '<p class="crm-login-tip">忘了密码找组长。连续输错 5 次自动报组长。<br>本系统只让园区内网设备用，外面登录的会提醒组长。</p></div></div></div>';
  const loginPage = msg => ({html: loginHtml(msg || ''), title: '登录 - ' + SITE, ev: undefined});

  /* 页面包装：没登录 → 登录页；登录了 → 设旗标、套外壳 */
  const P = o => (q, WK) => {
    if (!has('crmIn')) return loginPage(o.root ? '' : '登录已失效，请重新登录。');
    stamp('crm_inAt');
    (o.flags || []).forEach(setF);
    if (o.enter) { try { o.enter(); } catch (e) {} }
    return {html: shell(o.nav, o.body(q)), title: o.title + ' - ' + SITE, ev: o.ev ? {id: o.ev, title: EV[o.ev]} : undefined};
  };

  /* ---------- 业绩 ---------- */
  const TARGET = 300000;
  const team = () => {
    const st = momSt(), late = st !== 'lost' && after23();
    const rows = [
      {id: 'K102', nm: '豹哥', got: 412000 + (st === 'lost' ? 186000 : 0), exp: 0, role: '队长'},
      {id: 'K217', nm: '阿凯', got: 0, exp: (st === 'lost' || late) ? 0 : 186000, me: 1,
        note: st === 'lost' ? '02-10 那单组长代收，记 K102' : late ? '02-10 23:00 那单没到账' : '1 单 · 02-10 23:00'},
      {id: 'K188', nm: '阿杰', got: 171300, exp: 0},
      {id: 'K231', nm: '眼镜', got: 96000, exp: 0},
      {id: 'K240', nm: '小东', got: 64500, exp: 0},
      {id: 'K225', nm: '阿贵', got: 41000, exp: 0},
      {id: 'K203', nm: '老莫', got: 8200, exp: 0, note: '连续 3 个月不达标'}
    ];
    rows.sort((x, y) => (y.got + y.exp) - (x.got + x.exp));
    rows.forEach((r, i) => { r.no = i + 1; });
    return rows;
  };
  const teamSum = () => team().reduce((s, r) => s + r.got, 0);
  const rankRows = list => list.map(r => ({cls: r.me ? 'crm-me-row' : '', cells: [
    '<b class="crm-no crm-no-' + r.no + '">' + r.no + '</b>',
    r.id + ' ' + r.nm + (r.role ? ' ' + tag(r.role, 'blue') : '') + (r.me ? ' ' + tag('我', 'blue') : ''),
    '<span class="crm-num">' + n3(r.got) + '</span>',
    r.exp ? '<span class="crm-num">' + n3(r.exp) + '</span>' : '<span class="crm-dim">—</span>',
    '<span class="crm-nw">' + bar(r.got / TARGET * 100, r.got >= TARGET ? 'ok' : r.got < 30000 ? 'bad' : '') + '<span class="crm-pct">' + Math.min(999, Math.round(r.got / TARGET * 100)) + '%</span></span>',
    (r.got >= TARGET ? tag('达标', 'ok') : tag('未达标', r.got < 30000 ? 'bad' : 'warn')) + (r.note ? ' <span class="crm-dim">' + r.note + '</span>' : '')
  ]}));
  const RANK_HEAD = ['排名', '工号 / 花名', '腊月已到账', '今晚预计', '完成率（目标 30 万）', '状态'];

  /* ---------- 首页 ---------- */
  const homeBody = () => {
    const list = team(), me = list.find(r => r.me), st = momSt();
    const all = 2950000 + 706000 + 431000 + teamSum(), pct = Math.round(all / 8000) / 10;
    const inAt = stamp('crm_inAt');
    const todo = [
      st === 'lost' ? ['02-10 23:00', '冯桂兰 收割', tag('已完成', 'ok') + ' <span class="crm-dim">组长代收</span>']
        : ['02-10 23:00', '冯桂兰 收割（组长接管，本人旁听）', after23() ? tag('逾期', 'bad') : tag('今晚', 'bad')],
      ['02-11 06:50', '赵鹏 出发（保持联系，别让他退票）', tag('人头', 'warn')],
      ['02-11 12:00', '月度达标复核（不达标见人员流转）', tag('待定', 'grey')]
    ];
    return '<div class="crm-banner"><b>置顶公告</b><h2>腊月冲刺月！春节不打烊！</h2>' +
      '<p>1 月 19 日—2 月 16 日全员无休。除夕、初一到账的业绩按 1.5 倍算。全园月目标 800 万，达标战队初二聚餐。</p>' +
      '<div class="crm-banner-bar">' + bar(pct, 'white') + '<span>全园进度 ' + pct + '%（' + n3(all) + ' / 8,000,000）</span></div></div>' +
      '<div class="crm-grid4">' +
      '<div class="crm-stat"><span>我的腊月已到账</span><b class="crm-bad">' + n3(me.got) + '</b><em>目标 300,000 · 未达标</em></div>' +
      '<div class="crm-stat"><span>今晚预计</span><b>' + (me.exp ? n3(me.exp) : '0') + '</b><em>' + me.note + '</em></div>' +
      '<div class="crm-stat"><span>战队排名</span><b>第 ' + me.no + '</b><em>飞鹰战队 7 人 · ' + a('/rank', '看榜') + '</em></div>' +
      '<div class="crm-stat"><span>我的赔付余额</span><b>286,000</b><em>人头到园后抵 80,000</em></div></div>' +
      '<div class="crm-cols"><div>' +
      card('今日早会口号 <span class="crm-dim">02-10 小年</span>', '<blockquote class="crm-slogan">“别人回家我回款，多开一单早团圆！”</blockquote>' +
        '<p class="crm-dim">领读：K102 豹哥｜全员三遍｜声音小的留下加练</p>') +
      card('我的待办', tbl(['时间', '事项', ''], todo, 'crm-table-plain')) +
      card('飞鹰战队业绩榜', tbl(['排名', '工号 / 花名', '已到账', '今晚预计'], list.slice(0, 3).map(r => ({cls: r.me ? 'crm-me-row' : '', cells: [
        '<b class="crm-no crm-no-' + r.no + '">' + r.no + '</b>', r.id + ' ' + r.nm + (r.me ? ' ' + tag('我', 'blue') : ''),
        '<span class="crm-num">' + n3(r.got) + '</span>', r.exp ? '<span class="crm-num">' + n3(r.exp) + '</span>' : '<span class="crm-dim">—</span>']})), 'crm-table-plain'),
        {more: a('/rank', '完整榜单')}) +
      '</div><div>' +
      card('账号安全', '<p class="crm-dev-n">当前在线设备：<b>2</b></p><ul class="crm-dev">' +
        '<li><b>B5-217 工位机</b><span>内网 · 今天 10:02 登录</span></li>' +
        '<li class="crm-dev-x"><b>未知设备</b><span>外网 · 今天 ' + inAt + ' 登录</span>' + tag('异地', 'bad') + (has('pingOn') ? ' ' + tag('已提醒组长', 'bad') : '') + '</li></ul>' +
        '<p class="crm-dim">外面登录的，系统过几分钟自动提醒组长。</p>') +
      card('冲刺月团建抽奖 <span class="crm-dim">除夕夜</span>', '<ul class="crm-prize">' +
        '<li><b>一等奖</b>回家机票 1 张<span>1 名</span></li>' +
        '<li><b>二等奖</b>用手机 30 分钟，可以视频<span>3 名</span></li>' +
        '<li><b>三等奖</b>加鸡腿<span>若干</span></li></ul>' +
        '<p class="crm-dim">本月达标的家人才能抽。没达标的负责搬桌子。</p>') +
      card('常用', '<p class="crm-quick">' + a('/pool', '我的客户') + a('/script', '话术库') + a('/log/fgl', '聊天日志') + a('/memo', '备忘') + '</p>') +
      '</div></div>';
  };

  /* ---------- 业绩榜 ---------- */
  const rankBody = () => {
    const fy = teamSum();
    const teams = [
      ['天平战队', 'B 栋 6 楼', '公检法', 2950000],
      ['飞鹰战队', 'B 栋 5 楼', '银发精聊', fy],
      ['猎狐战队', 'B 栋 4 楼', '刷单返利', 706000],
      ['综合部', 'B 栋 5 楼西', '家属组 / 二次开发组', 431000]
    ].sort((x, y) => y[3] - x[3]);
    return head({crumb: ['工作台', '业绩榜'], title: '飞鹰战队业绩榜', sub: '腊月冲刺月（01-19 — 02-16）。排名按“已到账 + 今晚预计”。月底最后两名见' + a('/flow', '人员流转') + '。'}) +
      card('个人', tbl(RANK_HEAD, rankRows(team()))) +
      card('各战队', tbl(['战队', '位置', '业务', '腊月已到账'], teams.map(t => ({cls: t[0] === '飞鹰战队' ? 'crm-me-row' : '', cells: [t[0], t[1], t[2], '<span class="crm-num">' + n3(t[3]) + '</span>']})))) +
      '<p class="crm-dim crm-p">招聘线（人事部）不算钱，算人：本月到园 23 人。</p>';
  };

  /* ---------- 话术库 ---------- */
  /* 下面五组是全片共用的原句，一个字都不能改 */
  const LN = {
    s01: ['桂兰，今天膝盖还疼不疼？降温了，护膝戴上。', '我也是一个人过，孩子都在外地，知道这个滋味。', '这个养老专户是内部名额，我用我的资格帮你留了一个。', '别跟孩子说，孩子不懂，回头又说你乱花钱。', '今晚十一点系统关闭，过了就没名额了。'],
    s03: ['你好，这里是黎川县公安局反诈中心，我姓刘，警号 037216。', '你哥哥涉嫌一起跨境电信诈骗案，你名下的银行卡跟他有资金往来，现在要对你的账户做资金核查。', '这个案子是保密的，不要跟家里人说，包括你母亲。', '银行弹的风险提示不用管，那是银行系统跟我们没同步。', '把钱转到核查专用的安全账户，核查完两小时原路退回。'],
    s06: ['不出国，就在西双版纳口岸边上，手机都有信号的。', '机票食宿公司全包，干满三个月还报销来回路费。', '身份证带上，到了统一办工牌。'],
    s07: ['家属你好，我是他公司人事。他签了合同的，现在提离职，按合同要付违约金。', '钱到了当天就安排车送口岸，我们正规公司不为难人。', '财务刚核了一下，签证和食宿还没算进去。', '不放心可以视频，让他跟你说两句。'],
    s09: ['我们是民间志愿救援，已经从里面带出来四十多个人了。', '不收救援费，只收打点的成本，定金 6800，人出不来全退。', '这事千万别报警，一报警里面就转移人，前功尽弃。']
  };
  const SC = [
    {k: 's01', no: 'S-01', name: '银发精聊', line: '飞鹰战队 · B5', used: 41, flag: 'sc01', ev: 'V7', hb: ['H7'],
      who: '50 岁以上，一个人住或者丧偶，孩子不在身边，手里有定期、退休金、赔偿款的。',
      extra: () => card('在用人设', kv([['姓名', '周德明（老周）'], ['年龄', '58'], ['身份', '退休中学老师，丧偶，孩子在外地'], ['头像', '网图，穿夹克站在公园里']])),
      steps: [['加', '进中老年群，早晚在群里问好，过几天再私聊。'], ['养', '每天两次，只聊身体、天气、吃饭、孩子。不提钱。'], ['引', '提一句自己有个“养老专户”，收益稳。她不问就不多说。'], ['杀', '等她有一笔钱到期：给名额，给期限，不让她跟孩子商量。到账就删。']],
      lines: LN.s01,
      notes: [['K102 豹哥', '养最多 30 天。养久了不是她离不开你，是你下不去手。'], ['K102 豹哥', '第 4 句最要紧。她一去问孩子，这单就黄。'], ['K102 豹哥', '到账就删，别回头看。']]},
    {k: 's03', no: 'S-03', name: '公检法', line: '天平战队 · B6', used: 126, flag: 'sc03', ev: 'V8', hb: ['H6'],
      who: '家里有人在外面“出了事”的（在园人员的亲属优先）；年轻、一个人在家、怕事的。',
      steps: [['报', '报单位、姓名、警号，口气要硬。'], ['吓', '说她亲属涉案，她的卡有牵连，要做“资金核查”。'], ['封', '要求保密，不许告诉家里人，全程不许断联系。'], ['稳', '银行弹提醒，就说是系统没同步。'], ['转', '让她把余额全转进“安全账户”。余额少的，带她去网贷“验证额度”，借出来一起转。']],
      lines: LN.s03,
      extra: () => card('在用身份（本月）', tbl(['对外身份', '警号', '操作人', '在跟客户'], [
        {cls: 'crm-hot-row', cells: ['黎川县公安局反诈中心 刘建军', '037216', 'L-09', a('/pool/xxh', '许小禾') + ' <span class="crm-dim">K217 亲属资源</span>']},
        ['江州市公安局经侦支队 王海涛', '041553', 'L-03', '<span class="crm-dim">11 人</span>']
      ]) + '<p class="crm-dim crm-p">警官证照片找增值服务做，100 一张。</p>'),
      notes: [['L-01 天平队长', '警号随便编，没人查。真打 96110 去核实的，本来也不是咱的客户。'], ['L-01 天平队长', '她说要问她妈，马上上第 3 句。'], ['L-01 天平队长', '真警察不在聊天软件上办案，更不叫人转钱。这个她不知道就行。']]},
    {k: 's05', no: 'S-05', name: '刷单返利', line: '猎狐战队 · B4', used: 310, flag: 'sc05', hb: ['H2'],
      who: '缺钱、时间零碎的：骑手、宝妈、学生、刚失业的。',
      steps: [['拉', '拉进“返利群”，发点赞、关注的小任务。'], ['返', '前几单真返，几块到几十块，让他提现成功一次。'], ['垫', '换“垫付单”：先垫钱下单，说返本金加佣金。一单比一单大。'], ['套', '说是“联单”，没做完本金取不出来，只能接着垫。'], ['冻', '提现时说账户冻结，交“解冻金”才能取。交了再说还差一笔。']],
      lines: ['点个关注一单三块五，做完秒返，不收任何费用。', '钱到了吧？我们是正规平台，返利都有记录。', '这是联单，三单做完本金佣金一起返。', '你操作超时，账户被冻结了，交解冻金马上解冻。'],
      extra: () => card('成单记录 <span class="crm-dim">悦购返利 · 2025-08 节选</span>', tbl(['时间', '地区', '客户', '到账', '用时', '后续'], [
        ['2025-08', '黎川', '外卖骑手 · 男 · 26', '<span class="crm-num">46,000</span> <span class="crm-dim">解冻金没交</span>', '4 天', '已踢群 · 名单转招聘线'],
        ['2025-08', '江州', '宝妈 · 女 · 31', '<span class="crm-num">12,800</span>', '2 天', '已踢群'],
        ['2025-08', '黎川', '大二学生 · 女 · 20', '<span class="crm-num">3,400</span>', '1 天', '已踢群 · 名单转公检法']
      ])),
      notes: [['H-01 猎狐队长', '前面返出去的是成本，一个人别超 50 块。'], ['H-01 猎狐队长', '骑手最好做，白天跑单，晚上想翻本。'], ['H-01 猎狐队长', '榨干的名单别扔，转招聘线。欠了债的才肯出来。']]},
    {k: 's06', no: 'S-06', name: '招聘 / 人头', line: '人事部', used: 58, flag: 'sc06', hb: ['H1', 'H11'],
      who: '欠债的、失业的、被欠薪的、刚被骗过想翻本的。18–35 岁。熟人介绍的优先。',
      steps: [['发', '同城群、招聘网发广告：高薪、包机票食宿、不看学历。'], ['哄', '他怕出国，就说不出国。'], ['接', '订好票，一路有人接。到了以后手机、证件统一保管。'], ['签', '到园签合同，机票、培训、食宿都记成欠款。想走，先赔。'], ['推', '内推：在园的人用自己的微言号叫熟人来，上面三句照发。']],
      lines: LN.s06,
      extra: () => card('人头规则', '<ul class="crm-rule"><li>人头一名抵赔付 <b>80,000</b>。</li><li>人头到园当天：推荐人休息半天、加鸡腿。</li><li>人头订了票又没来的：推荐人补一名。</li></ul>'),
      notes: [['人事部', '熟人叫来的不看合同。他信的不是公司，是叫他来的那个人。'], ['人事部', '他问“你还能坑我”，就回“我坑谁也不坑你”。']]},
    {k: 's07', no: 'S-07', name: '家属沟通', line: '综合部 · 家属组', used: 73, flag: 'sc07', ev: 'V9', hb: ['H4'],
      who: '在园人员的家属。资料来自员工自己提交的亲属资源。',
      steps: [['加', '用“公司人事”的身份加家属。'], ['报', '说人要离职，按合同得付违约金。先报一个她凑得出来的数。'], ['催', '说钱到当天就送口岸。'], ['加', '到账以后再加：签证、食宿、培训费。']],
      lines: LN.s07,
      notes: [['K102 豹哥', '首笔报低，到账后分两三次加。'], ['K102 豹哥', '家属犹豫就发“安全视频”：十秒，人对着镜头点头。'], ['K102 豹哥', '钱到了人也不放。放了谁干活。']]},
    {k: 's09', no: 'S-09', name: '二次开发 · 救援', line: '综合部 · 二次开发组', used: 39, flag: 'sc09', ev: 'V10', hb: ['H5'],
      who: '已经知道人被困的家属；付过一次钱的；在网上发过求助帖的。',
      steps: [['加', '用“民间救援队”的名义加上，先报战绩。'], ['收', '说不收救援费，只收“打点定金”。'], ['封', '反复叮嘱别报警。'], ['黑', '定金到账就拉黑。还肯给的，换个“追损律师”的号再来一轮。']],
      lines: LN.s09,
      notes: [['二次开发组', '名单来源＝本园区在册人员家属。'], ['二次开发组', '核心就一条：别让他报警。'], ['二次开发组', '人就在咱楼里，救个屁。']]},
    {k: 's11', no: 'S-11', name: 'AI 语音包', line: '全园通用', used: 204, flag: 'sc11', hb: ['H3'],
      who: '家属、熟人。配合 S-07 家属沟通用。',
      steps: [['采', '采样 30 秒即可。入园录“入职声明”、年前录“新春祝福”的时候统一采。'], ['出', '打字，出来就是本人的声音。'], ['发', '用本人的微言号发给家属。只发语音，不接电话，不开视频。']],
      lines: ['这边不让打电话，只能发语音。', '信号不好，视频开不了。', '我感冒了，嗓子有点哑。'],
      extra: () => card('采样记录', tbl(['工号', '采样日期', '时长', '录的什么', '状态'], [
        ['K203', '2025-12-20', '41 秒', '入职声明（补录）', tag('可用', 'ok')],
        {cls: 'crm-hot-row', cells: ['K217', '2026-02-08', '32 秒', '新春祝福', tag('可用', 'ok')]},
        ['K231', '2026-02-08', '30 秒', '新春祝福', tag('可用', 'ok')]
      ])) + card('使用记录', tbl(['时间', '声音', '使用人', '发给谁', '内容'], [
        {cls: 'crm-hot-row', cells: ['02-09 23:41', 'K217', 'K102', '冯桂兰（母）', '索要违约金 3 万']},
        ['02-07 21:15', 'K203', '家属组', '莫**（妻）', '报平安，要生活费']
      ])),
      notes: [['K102 豹哥', '只发语音。她要视频就说信号不好。'], ['K102 豹哥', '她问小时候的事、家里的事，别接。接了就露。'], ['K102 豹哥', '声音像就行。当妈的一听见哭腔就不细听了。']]}
  ];
  const scriptList = () => {
    const done = SC.filter(s => has(s.flag)).length;
    return head({crumb: ['业务', '话术库'], title: '话术库', sub: '话术是公司资产，不许外传，不许截图。新人一周内背完，组长抽查。'}) +
      card('全部话术 <span class="crm-dim">已学 ' + done + ' / ' + SC.length + '</span>', tbl(['编号', '名称', '使用部门', '本月使用', '学习'], SC.map(s => [
        '<span class="crm-code">' + s.no + '</span>', a('/script/' + s.k, s.name), s.line, s.used + ' 次', has(s.flag) ? tag('已学', 'ok') : tag('未学', 'grey')])));
  };
  const scriptBody = s => {
    const nums = '①②③④⑤⑥';
    return head({crumb: ['业务', a('/script', '话术库'), s.no], title: s.no + ' ' + s.name, ev: s.ev, sub: s.line + ' · 本月使用 ' + s.used + ' 次'}) +
      '<div class="crm-cols crm-cols-wide"><div>' +
      card('适用对象', '<p class="crm-p0">' + s.who + '</p>') +
      card('流程（' + '零一二三四五六'[s.steps.length] + '步）', '<ol class="crm-steps">' + s.steps.map(x => '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') + '</ol>') +
      (s.lines ? card((s.k === 's11' ? '家属回拨、要视频时打字回' : '关键话术') + ' <span class="crm-dim">照着说，别自己发挥</span>', '<ol class="crm-lines">' + s.lines.map((x, i) => '<li><i>' + nums[i] + '</i><q>' + x + '</q></li>').join('') + '</ol>') : '') +
      '</div><div>' + (s.extra ? s.extra() : '') +
      card('组长批注', s.notes.map(n => boss(n[0], '', n[1])).join('')) +
      '</div></div>';
  };

  /* ---------- 我的客户 ---------- */
  const fglStage = () => {
    const st = momSt();
    if (st === 'lost') return tag('已收割', 'bad') + ' <span class="crm-dim">02-10 23:00 · 186,000 · 客户已删除</span>';
    return tag('养', 'warn') + '（第 71 天）';
  };
  const poolList = () => {
    const st = momSt();
    return head({crumb: ['业务', '我的客户'], title: '我的客户', sub: '5 人。客户资料只许本人和组长看。'}) +
      card('', tbl(['客户', '类型', '阶段', '预估金额', '下一步', '资源来源'], [
        {cls: 'crm-hot-row', cells: [a('/pool/fgl', '冯桂兰') + ' <span class="crm-dim">女 54</span>', '银发', fglStage(), '<span class="crm-num">186,000</span>',
          st === 'lost' ? '<span class="crm-dim">归档</span>' : '<b class="crm-bad">收割 02-10 23:00</b>', 'K217（本人亲属）']},
        {cls: 'crm-hot-row', cells: [a('/pool/xxh', '许小禾') + ' <span class="crm-dim">女 22</span>', '公检法', tag('已转出', 'blue'), '<span class="crm-num">12,000+</span>', '6 楼天平战队 L-09 跟进', 'K217（本人亲属）']},
        {cls: 'crm-hot-row', cells: [a('/pool/zp', '赵鹏') + ' <span class="crm-dim">男 27</span>', tag('人头', 'bad'), '已订票', '<span class="crm-dim">抵 80,000</span>', '02-11 06:50 出发', 'K217（发小）']},
        [a('/pool/o1', '葛玉梅') + ' <span class="crm-dim">女 63</span>', '银发', tag('已收割', 'grey'), '<span class="crm-num">38,000</span>', '<span class="crm-dim">归档</span>', '中老年群'],
        [a('/pool/o2', '汤素芬') + ' <span class="crm-dim">女 57</span>', '银发', tag('养', 'warn') + '（第 12 天）', '<span class="crm-num">21,000</span>', '接着养', '中老年群']
      ]));
  };
  const poolFgl = () => {
    const st = momSt(), late = st !== 'lost' && after23();
    return head({crumb: ['业务', a('/pool', '我的客户'), '冯桂兰'], title: '冯桂兰', ev: 'V11', sub: '客户编号 C-25112833 · 银发线'}) +
      '<div class="crm-cols crm-cols-wide"><div>' +
      card('基本情况', kv([
        ['性别 / 年龄', '女 · 54'], ['婚姻', '丧偶（丈夫 2021 年工伤去世）'], ['住址', '黎川县东关街道机械厂家属院'],
        ['工作', '惠万家超市理货员，晚班多，22:00 下班'], ['存款', '<b>约 18.6 万</b>，黎川农商行定期，<b>2026-02-09 到期</b>'],
        ['子女', '一子（在园，K217）；一女（见客户 ' + a('/pool/xxh', '许小禾') + '）']
      ])) +
      card('跟进', kv([
        ['资源提供人', '<b>K217（本人亲属）</b> <span class="crm-dim">2025-11-28 提交</span>', 'crm-kv-hot'],
        ['在用人设', '周德明（老周）· 话术 ' + a('/script/s01', 'S-01 银发精聊')],
        ['操作人', 'K217（本人申请跟进）'],
        ['当前负责人', '<b>K102 豹哥（02-09 接管）</b>'],
        ['阶段', fglStage(), 'crm-kv-hot'],
        ['计划收割日', st === 'lost' ? '02-10 23:00 ' + tag('已到账', 'bad') : '<b class="crm-bad">02-10 23:00</b>' + (late ? ' ' + tag('没到账', 'warn') : ''), 'crm-kv-hot'],
        ['计划金额', '186,000（全部）· 名目：养老专户'],
        ['聊天日志', a('/log/fgl', '老周 × 冯桂兰，共 71 天')]
      ])) +
      '</div><div>' +
      card('切入点', '<p class="crm-chips">' + ['膝盖不好', '一个人吃饭', '想儿子', '怕孩子说她乱花钱', '手机用不熟'].map(x => tag(x, 'blue')).join('') + '</p>') +
      card('资源提交原文 <span class="crm-dim">K217 · 2025-11-28</span>', '<div class="crm-raw">我妈 冯桂兰 54 在超市理货<br>我爸 21 年工伤走的 赔的钱她存了定期 十八万六 农商行 26 年 2 月 9 号到期<br>她说这钱留着给我娶媳妇 给我妹读研<br>平时一个人在家 我妹在外地上学</div>') +
      card('批注', boss('K102 豹哥', '02-09', '到期日是他自己填的。到期了他不杀，我替他杀。') +
        (has('burned') ? boss('K102 豹哥', '02-10', '这单漏了。谁漏的查出来。') : '')) +
      '</div></div>';
  };
  const poolXxh = () => {
    const liu = has('paidLiu') ? tag('已到账', 'bad') : has('liuOn') ? tag('已接触', 'warn') : tag('待接触', 'grey');
    return head({crumb: ['业务', a('/pool', '我的客户'), '许小禾'], title: '许小禾', ev: 'V12', sub: '客户编号 C-25112834 · 已转出'}) +
      '<div class="crm-cols crm-cols-wide"><div>' +
      card('基本情况', kv([
        ['性别 / 年龄', '女 · 22（2003-09-14）'],
        ['身份证住址', '<b>黎川县东关街道机械厂家属院 3 号楼 2 单元 402</b>', 'crm-kv-hot'],
        ['学校', '江州师范学院 汉语言文学 大四 · 02-08 放寒假，已回家'],
        ['手机', '尾号 6620'], ['微言', '禾苗不是苗'],
        ['余额估计', '一万出头（实习工资）'], ['可贷', '学生，没贷过款。网贷大概能下 30,000']
      ])) +
      card('跟进', kv([
        ['资源提供人', '<b>K217（本人亲属）</b> <span class="crm-dim">2025-11-28 提交</span>', 'crm-kv-hot'],
        ['流转', '<b>已转 6 楼天平战队 L-09 跟进</b> ' + liu, 'crm-kv-hot'],
        ['推荐话术', a('/script/s03', 'S-03 公检法')],
        ['同时在跟', '家属组（' + a('/script/s07', 'S-07') + '，人事阿坤）<br>二次开发组（' + a('/script/s09', 'S-09') + '，回家行动陈队）'],
        ['关联订单', a('/svc', '增值服务 · 上门拍照') + ' <span class="crm-dim">K102 下单</span>']
      ])) +
      '</div><div>' +
      card('备注', k217("2025-11-28", "心软 怕事 别吓太狠") + boss('L-09', '02-10', '怕事的最好办。') +
        boss('K102 豹哥', '02-10', '钱不多，三条线一起上，谁先拿到算谁的。')) +
      '</div></div>';
  };
  const poolZp = () => head({crumb: ['业务', a('/pool', '我的客户'), '赵鹏'], title: '赵鹏', ev: 'V13', sub: '登记编号 R-26011502 · 人头登记'}) +
    '<div class="crm-cols crm-cols-wide"><div>' +
    card('登记信息', kv([
      ['类型', tag('人头', 'bad'), 'crm-kv-hot'],
      ['性别 / 年龄', '男 · 27'], ['现状', '黎川县顺达汽修学徒，老板欠薪三个月'],
      ['推荐人', '<b>K217</b>（关系：发小）<span class="crm-dim"> 2026-01-15 登记</span>', 'crm-kv-hot'],
      ['话术', a('/script/s06', 'S-06 招聘 / 人头') + '（用 K217 本人微言号发）'],
      ['车票', '<b>已订票 02-11 06:50 黎川站 K1235 次 → 昆明</b>', 'crm-kv-hot'],
      ['到园后', '<b>人头费抵扣 80,000</b>，记 K217 赔付账（286,000 → 206,000）', 'crm-kv-hot'],
      ['预分配', '飞鹰战队 · 工号 K238 · 宿舍 C 栋 3 层']
    ])) +
    card('进度', '<ol class="crm-prog"><li class="ok">联系</li><li class="ok">答应</li><li class="ok">订票</li><li class="now">出发<em>02-11 06:50</em></li><li>到园</li></ol>') +
    '</div><div>' +
    card('备注', k217('2026-01-15', '发小 老实 他说你叫我我就来 别的没问') +
      boss('K102 豹哥', '01-16', '到了先收手机。别让 217 去接。') +
      boss('人事部', '02-09', '票是他自己买的，车开之前每天问一句，别让他退。')) +
    '</div></div>';
  const OTHERS = {
    o1: {name: '葛玉梅', sub: '客户编号 C-25111418 · 银发线 · 已归档',
      kv: [['性别 / 年龄', '女 · 63'], ['情况', '退休纺织工，一个人住，儿子在外省'], ['操作人', 'K217（人设：周德明）'], ['阶段', tag('已收割', 'grey') + ' 2026-01-08'], ['到账', '<span class="crm-num">38,000</span>']],
      notes: () => k217('01-08', '转了 38000 说是留着做手术的钱') + k217('01-08', '转完问我 周老师你啥时候来看我') + k217('01-08', '已删') + boss('K102 豹哥', '01-09', '这不是会杀吗。')},
    o2: {name: '汤素芬', sub: '客户编号 C-26013006 · 银发线',
      kv: [['性别 / 年龄', '女 · 57'], ['情况', '丧偶，厂食堂帮厨，女儿嫁在外省'], ['操作人', 'K217（人设：周德明）'], ['阶段', tag('养', 'warn') + '（第 12 天）'], ['预估', '<span class="crm-num">21,000</span>（退休金卡）']],
      notes: () => k217('02-04', '每天晚上八点准时找我说话') + k217('02-08', '昨天问我 你不会是骗子吧 我说不是 她说那就好')}
  };
  const poolOther = id => { const o = OTHERS[id]; return head({crumb: ['业务', a('/pool', '我的客户'), o.name], title: o.name, sub: o.sub}) +
    '<div class="crm-cols crm-cols-wide"><div>' + card('基本情况', kv(o.kv)) + '</div><div>' + card('备注', o.notes()) + '</div></div>'; };

  /* ---------- 聊天日志：老周 × 冯桂兰 ---------- */
  const logBody = () => {
    const Z = (t, x, n) => '<li class="crm-lg crm-lg-z"><time>' + t + '</time><b>老周</b><p>' + x + (n ? '<i class="crm-lg-s">S-01 话术' + '①②③④⑤'[n - 1] + '</i>' : '') + '</p></li>';
    const F = (t, x) => '<li class="crm-lg crm-lg-f"><time>' + t + '</time><b>客户</b><p>' + x + '</p></li>';
    const N = (t, x) => '<li class="crm-lg-n">' + k217(t, x) + '</li>';
    const R = (t, x) => '<li class="crm-lg-n">' + boss('K102 豹哥', t, x) + '</li>';
    const SYS = x => '<li class="crm-lg-sys"><span>' + x + '</span></li>';
    const z = LN.s01;
    let h = [
      Z('12-01 22:26', '冯大姐你好，我是群里的周德明。看你说刚下晚班，这么晚。'),
      F('12-01 22:31', '周老师好 我们超市晚班十点下 骑车到家二十分钟哈'),
      N('12-01', '已加上 刚认识 警惕性高 先养'),
      F('12-02 22:35', '今天搬了一下午货 腿都直不起来了'),
      Z('12-02 22:36', '你那膝盖是老毛病了 别硬搬 喊同事搭把手'),
      F('12-02 22:38', '你咋知道我西盖是老毛病啊'),
      Z('12-02 22:41', '你在群里说过。'),
      F('12-02 22:42', '我说过吗 这记性'),
      Z('12-02 22:43', '买个护膝 带绒的'),
      N('12-02', '客户多疑 暂不宜收割'),
      F('12-03 22:40', '到家了 一个人懒得做 下了把挂面'),
      Z('12-03 22:41', z[1], 2),
      Z('12-03 22:42', '面里卧个鸡蛋'),
      F('12-28 15:10', '今天休息 包了饺子 韭菜鸡蛋的 我儿子最爱吃这个 包多了 冻了两袋等他过年回来吃'),
      Z('12-28 15:16', '冻着吧，放得住。'),
      N('12-28', '客户说儿子过年回 家里有人不好办 建议延后'),
      Z('01-05 07:30', z[0], 1),
      F('01-05 07:52', '戴了戴了 闺女帮着拼的单 三十九块九 你比我儿子还操心啊'),
      N('01-05', '天冷 客户腿疼 心情不好 暂不宜收割'),
      R('01-08', '一个月了还不引？今天把话带到。'),
      Z('01-08 21:10', '现在银行利息低，存着不划算。我的退休金都放在一个养老专户里。'),
      N('01-08', '已引 客户没接话 暂不宜收割'),
      F('01-12 22:44', '周老师我问你个事 我那笔订期下个月九号到期 你上回说存着不划算 那我是取出来还是接着存啊'),
      Z('01-12 22:47', '接着存 存银行最稳 别的谁说都别信'),
      F('01-12 22:48', '你上回不是这么说的啊'),
      Z('01-12 22:50', '我后来想了想 还是银行稳'),
      R('01-13', '谁让你劝她存银行的？'),
      N('01-13', '客户保守 先顺着她说 取得信任 暂不宜收割'),
      F('01-21 22:39', '我儿子好些天没回我信了 说在广西做客服 忙 忙也不知道打个电话'),
      Z('01-21 22:43', '他肯定想你。'),
      N('01-21', '客户想儿子 情绪不稳 暂不宜收割'),
      F('01-26 21:02', '今天腊八 熬了粥 给你也盛一碗哈哈'),
      Z('01-26 21:05', '少放糖'),
      F('01-26 21:07', '你咋跟我儿子一个口气 他也不让我多放糖'),
      N('01-26', '客户拿我比她儿子 有戒心 建议延后'),
      N('02-02', '快过年了 客户要办年货 手头紧 暂不宜收割'),
      N('02-06', '她说这钱要给闺女读研 动不了 建议年后再看'),
      N('02-08', '年前银行人多 排不上号 暂不宜收割'),
      R('02-09 17:50', '养了 71 天？你当养妈呢？小年夜必须杀，杀不下来你进水房'),
      SYS('【系统】02-09 18:02　操作人变更：K217 → K102（组长接管）。K217 对本会话只能看，不能发。'),
      Z('02-09 19:20', z[2], 3),
      Z('02-09 19:21', '钱放进去，年后翻一倍。名额只留到明天晚上十一点。你那笔定期不是今天到期吗，正好。'),
      F('02-09 19:40', '周老师你今天话咋这么多 这么大的事我得问问我闺女'),
      Z('02-09 19:41', z[3], 4),
      F('02-09 19:43', '那倒也是'),
      F('02-09 23:52', '周老师睡了没 我儿子刚来语音 说要交三万为约金 我心慌'),
      Z('02-09 23:53', '这种事得赶紧办。钱进了专户，三万五万都不是事。'),
      Z('02-10 08:05', z[4], 5),
      F('02-10 13:40', '我今天晚班 十点下 到家再弄来得及不'),
      Z('02-10 13:41', '来得及。到家别的先别干，先办这个。'),
      SYS('【系统】计划收割：02-10 23:00　金额 186,000　名目：养老专户'),
      R('02-10 13:45', '今晚 23:00。217 坐我边上看着。')
    ];
    /* 结尾随今晚的事变 */
    const lost = has('momLost'), burned = has('burned'), safe = has('momSafe');
    if (lost) {
      h = h.concat([
        F('02-10 22:57', '周老师 我转过去了 你看看到了没'),
        F('02-10 23:01', '周老师'),
        SYS('【系统】02-10 23:00　到账 186,000.00　阶段：已收割　客户已删除'),
        R('02-10 23:03', '看见没 217。五分钟的事，你磨了 71 天。' + (burned ? '你的事另算。' : ''))
      ]);
    } else if (burned) {
      const asked = WK.has('momAsked'); if (asked) h.push(F('02-10 今晚', '凯凯是你吗'));
      h.push(SYS('【系统】该账号已由 K102 接管'));
      h.push(R('02-10 今晚', WK.has('momAsked') ? '单子黄了。217 今晚水房。' : '外头有人进了后台。217 今晚水房。'));
    } else if (safe) {
      const t0 = stamp('crm_safeAt'), T = n => day(addMin(t0, n));
      h = h.concat([
        F(T(0), '周老师 我问了 银行说有现额 今晚转不了 我明天去贵台办哈'),
        Z(T(1), '怎么会限额？你再试试。'),
        F(T(2), '试不了 明天一早我就去'),
        F(T(4), '不说这个了 今天小年 你吃上饺子了没'),
        F(T(5), '我冻的那两袋还在 等人回来吃'),
        F(T(6), '天冷 多穿点啊'),
        Z(T(7), '明天几点去柜台？'),
        R(T(9), '明早盯着她去柜台。')
      ]);
    }
    return head({crumb: ['业务', '聊天日志', '冯桂兰'], title: '老周 × 冯桂兰', ev: 'V14',
      sub: '人设：周德明　操作人：K217 → K102（02-09 接管）　共 71 天　质检抽样，不是全部'}) +
      '<div class="crm-loghead">' + tag('老周', 'blue') + '<span>我方（人设号）</span>' + tag('客户', 'grey') + '<span>冯桂兰</span>' +
      '<span class="crm-lh-n">黄底：操作人备注（共 17 条，下面抽了 11 条）</span><span class="crm-lh-r">红底：组长批注</span>' + a('/pool/fgl', '客户档案') + '</div>' +
      '<ol class="crm-log">' + h.join('') + '</ol>';
  };

  /* ---------- 惩罚公示 ---------- */
  const punishBody = () => {
    const J = t => tag(t, t === '罚' ? 'bad' : t === '奖' ? 'ok' : t === '免' ? 'blue' : 'warn');
    const rows = [
      ['2025-11-20', 'K217', '周业绩不达标', J('罚'), '深蹲 500 个'],
      ['2025-11-28', 'K203', '上厕所超时 4 分钟', J('罚'), '罚款 500'],
      ['2025-11-28', 'K217', '提交亲属资源 3 条', J('免'), '抵当月业绩，免罚'],
      ['2025-12-05', 'K217', '私自用工作机联系家里', J('罚'), '禁闭 3 天、电击；个人微言号交组长保管'],
      ['2025-12-19', 'K231', '跟客户说“别转了”', J('罚'), '水房 2 天'],
      ['2026-01-04', 'K188', '月业绩第一', J('奖'), '用手机 30 分钟、外卖一份'],
      ['2026-01-15', 'K217', '推荐人头 1 名', J('奖'), '奖励休息半天、加鸡腿'],
      ['2026-01-22', 'K240', '早会喊口号声音小', J('罚'), '罚站 2 小时'],
      ['2026-02-02', 'K203', '连续 3 个月不达标', J('记'), '进转让名单'],
      ['2026-02-09', 'K217', '客户养了 71 天不收割', J('记'), '客户交组长；怎么罚看 02-10 结果']
    ].map(r => r[1] === 'K217' ? {cls: 'crm-me-row', cells: r} : r);
    if (has('burned')) rows.push({cls: 'crm-me-row', cells: ['2026-02-10', 'K217', '账号外泄', J('罚'), '水房']});
    return head({crumb: ['园区', '惩罚公示'], title: '奖惩公示', ev: 'V15', sub: '飞鹰战队 · B 栋 5 楼。公示是为了帮家人们一起进步。'}) +
      card('', tbl(['日期', '工号', '事由', '', '处理'], rows)) +
      '<p class="crm-dim crm-p">对处理有意见的，找组长当面说。</p>';
  };

  /* ---------- 人员流转 ---------- */
  const flowBody = () => head({crumb: ['园区', '人员流转'], title: '人员流转公告', ev: 'V16', sub: '为优化人力配置，现将近期人员流转情况公示如下。'}) +
    card('已办结', tbl(['日期', '工号', '原部门', '原因', '处理结果', '备注'], [
      ['2025-12-28', 'K176', '飞鹰战队', '连续 3 个月不达标', tag('已转让', 'bad'), '床位已清'],
      ['2026-01-09', 'K209', '飞鹰战队', '不达标；家属没打钱', tag('已转让', 'bad'), '个人物品不随转'],
      ['2026-01-30', 'K195', '飞鹰战队', '不达标', tag('已转让', 'bad'), '家属已打 2 笔，第 3 笔没到']
    ])) +
    card('预告', tbl(['日期', '工号', '部门', '说明', '状态'], [
      {cls: 'crm-me-row', cells: ['2026-02-11', 'K217', '飞鹰战队', '02-11 人头到园后若仍不达标，与 K203 一并转让。', tag('待定', 'warn')]},
      ['2026-02-11', 'K203', '飞鹰战队', '连续 3 个月不达标，转让。', tag('已定', 'bad')]
    ])) +
    card('本周到园', tbl(['预计到园', '姓名', '推荐人', '分到'], [
      ['02-11', a('/pool/zp', '赵*'), 'K217', '飞鹰战队 K238'],
      ['02-12', '韦*', '人事部', '猎狐战队'],
      ['02-13', '陈*、陈*（兄弟）', 'K188', '天平战队']
    ])) +
    '<p class="crm-dim crm-p">转让后原工号注销，赔付账随人走。</p>';

  /* ---------- 增值服务 ---------- */
  const svcBody = () => {
    const done = has('doorDone'), t0 = addMin(stamp('crm_inAt'), -9);
    return head({crumb: ['园区', '增值服务'], title: '增值服务', ev: 'V17', sub: '需要国内配合的，在这儿下单。费用从个人业绩里扣。'}) +
      card('今晚的订单', '<div class="crm-order' + (done ? ' crm-order-done' : '') + '"><div class="crm-order-h"><b>上门拍照 · 黎川东关 · 机械厂家属院 3-2-402</b>' +
        (done ? tag('已完成', 'ok') : tag('已接单', 'warn')) + '</div>' +
        kv([
          ['订单号', 'ZZ260210-017'], ['下单人', '<b>K102</b>'], ['下单时间', '02-10 ' + t0],
          ['关联客户', a('/pool/xxh', '许小禾') + '（K217 亲属资源）'],
          ['要求', '拍门牌，拍到屋里亮着灯。敲门，不说话。'],
          ['费用', '300 + 敲门 100，记 K217 账上'],
          ['进度', done ? '<b>已完成</b> · 回图 2 张（门牌、楼道）· 已敲门 · 图已转家属组' : '<b>已接单</b> · 同城跑腿在路上']
        ]) + '</div>') +
      card('价目表', tbl(['项目', '说明', '价格'], [
        ['<b>上门拍照</b>', '拍门牌、楼道、亮灯的窗户。国内县城都能接，2 小时内出图。', '300 元/次'],
        ['上门敲门', '敲三下就走，不说话。跟拍照一起下。', '加 100 元'],
        ['安全视频', '十秒，本人对着镜头点头。', '找组长排号'],
        ['AI 语音', '见话术 ' + a('/script/s11', 'S-11') + '。', '50 元/条'],
        ['证件图片', '警官证、工作证、营业执照。只出图片。', '100 元/张'],
        ['短信群发', '发给客户通讯录里的人。', '200 元/次']
      ])) +
      card('近期订单', tbl(['时间', '项目', '下单人', '对象', '状态'], [
        ['02-09 23:41', 'AI 语音', 'K102', '冯桂兰', tag('已完成', 'ok')],
        ['02-07 16:20', '上门拍照', '家属组', '莫**家', tag('已完成', 'ok')],
        ['02-05 10:02', '证件图片 ×1', 'L-09', '警官证（刘建军）', tag('已完成', 'ok')]
      ]));
  };

  /* ---------- 站内信 ---------- */
  const msgBody = () => {
    const ping = has('pingOn');
    const item = (from, when, title, body, cls) => '<li class="crm-mail' + (cls ? ' ' + cls : '') + '"><div class="crm-mail-h"><b>' + from + '</b><time>' + when + '</time></div>' +
      (title ? '<h4>' + title + '</h4>' : '') + '<p>' + body + '</p></li>';
    return head({crumb: ['个人', '站内信'], title: '站内信', sub: ping ? '4 条' : '3 条'}) +
      '<ul class="crm-mails">' +
      (ping ? item('K102 豹哥 ' + tag('单发', 'bad'), '刚刚', '', '217 你人在工位，这个登录是谁？', 'crm-mail-hot') : '') +
      item('行政部 ' + tag('群发', 'grey'), '02-10 09:00', '小年夜加餐', '今晚加餐，每人饺子 6 个。本月达标的家人 12 个。吃完回工位，不耽误晚上的单子。') +
      item('安保部 ' + tag('群发', 'grey'), '02-08 18:30', '春节期间加岗', '春节期间大门和河边都加了岗。家人们下班直接回宿舍，别靠近铁丝网。') +
      item('人事部 ' + tag('群发', 'grey'), '02-07 10:00', '全员录新春祝福', '2 月 8 日 B 栋 5 楼全员录“新春祝福”，每人对着手机念 30 秒，年会视频用。不许请假。') +
      '</ul>';
  };

  /* ---------- 备忘 ---------- */
  const MEMO = ['禾苗', '能看到这儿 说明照片你看懂了', '别打钱 谁要都别打 打了也不放人',
    '老周是我 一直是我在跟妈聊 今天号让豹哥收走了', '他明晚十一点前要让妈把定期转走 你拦住',
    '别让妈当面问老周是不是我 豹哥盯着日志', '让她就说银行限额 明天去柜台',
    '大鹏 11 号早上的车 拦住他 给他看他那一页', '我对不起他',
    '报警 找周航 东关派出所的 去年我报案是他接的 回执在我文件夹里',
    '我在 B 栋 5 楼 宿舍 C 栋 3 层靠河那面',
    '别回任何人说你进来过 站内信谁发的都别回', '你恨我也行'];
  const memoBody = tip => {
    let saved = '', at = '';
    try { saved = String(W().S.vars.crm_memo || ''); at = String(W().S.vars.crm_memoAt || ''); } catch (e) {}
    return head({crumb: ['个人', '备忘'], title: '备忘', sub: '只有本工号看得到。'}) +
      '<div class="crm-cols crm-cols-wide"><div>' +
      card('02-09 18:26 <span class="crm-dim">未命名</span>', '<div class="crm-note">' + MEMO.map(x => '<p>' + x + '</p>').join('') + '</div>') +
      '</div><div>' +
      (has('memoReply') && saved ? card('02-10 ' + esc(at) + ' <span class="crm-dim">未命名</span> ' + tag('已保存', 'ok'), '<div class="crm-note crm-note-me"><p>' + esc(saved).replace(/\n+/g, '</p><p>') + '</p></div>') : '') +
      card(has('memoReply') ? '改一下' : '新建备忘', '<form data-f="memo" class="crm-memo-f"><textarea name="text" rows="4" maxlength="200" placeholder="写在这儿"></textarea>' +
        (tip ? '<div class="crm-form-tip">' + tip + '</div>' : '') +
        '<button type="submit" class="crm-btn">保存</button></form>') +
      '</div></div>';
  };

  /* ---------- 注册 ---------- */
  const pages = {
    '/': P({root: 1, nav: 'home', title: '首页', body: homeBody}),
    '/home': P({nav: 'home', title: '首页', body: homeBody}),
    '/rank': P({nav: 'rank', title: '业绩榜', body: rankBody}),
    '/script': P({nav: 'script', title: '话术库', body: scriptList}),
    '/pool': P({nav: 'pool', title: '我的客户', body: poolList}),
    '/pool/fgl': P({nav: 'pool', title: '冯桂兰', flags: ['poolMom'], ev: 'V11', body: poolFgl, enter: () => hb('H9')}),
    '/pool/xxh': P({nav: 'pool', title: '许小禾', flags: ['poolMe'], ev: 'V12', body: poolXxh, enter: () => hb('H9')}),
    '/pool/zp': P({nav: 'pool', title: '赵鹏', flags: ['poolDp'], ev: 'V13', body: poolZp, enter: () => hb('H11')}),
    '/pool/o1': P({nav: 'pool', title: '葛玉梅', body: () => poolOther('o1')}),
    '/pool/o2': P({nav: 'pool', title: '汤素芬', body: () => poolOther('o2')}),
    '/log/fgl': P({nav: 'log', title: '聊天日志 冯桂兰', flags: ['logMom'], ev: 'V14', body: logBody, enter: () => hb('H7')}),
    '/punish': P({nav: 'punish', title: '惩罚公示', flags: ['sawPunish'], ev: 'V15', body: punishBody}),
    '/flow': P({nav: 'flow', title: '人员流转', flags: ['sawFlow'], ev: 'V16', body: flowBody}),
    '/svc': P({nav: 'svc', title: '增值服务', flags: ['sawSvc'], ev: 'V17', body: svcBody}),
    '/msg': P({nav: 'msg', title: '站内信', body: msgBody, enter: () => { if (has('pingOn')) setF('crm_msg'); }}),
    '/memo': P({nav: 'memo', title: '备忘', flags: ['sawMemo'], body: () => memoBody('')}),
    '404': P({nav: '', title: '没有这个页面', body: () => head({crumb: ['工作台'], title: '没有这个页面'}) + card('', '<p class="crm-p0">页面不存在，或者你的工号没权限。' + a('/home', '回首页') + '</p>')})
  };
  SC.forEach(s => {
    pages['/script/' + s.k] = P({nav: 'script', title: s.no + ' ' + s.name, flags: [s.flag].concat(s.k === 's03' ? ['liuBusted'] : []), ev: s.ev,
      body: () => scriptBody(s), enter: () => (s.hb || []).forEach(hb)});
  });

  W().defSite(HOST, {
    title: SITE,
    pages: pages,
    forms: {
      login: (f, WK) => {
        const u = String(f.u || '').replace(/\s+/g, '').toUpperCase(), p = String(f.p || '').replace(/[^0-9]/g, '');
        /* 本意是月日 0914 倒过来 = 4190；“倒过来”有好几种理解，合理的倒法都放行 */
        if (u === 'K217' && ['4190', '41903002', '419030', '14092003', '140903', '1409'].indexOf(p) >= 0) {
          setF('crmIn');
          try { const S = WK.S; S.vars = S.vars || {}; S.vars.crm_inAt = hm(); WK.save && WK.save(); } catch (e) {}
          return U('/home');
        }
        if (!u || !p) return loginHtml('工号和密码都要填。');
        return loginHtml('工号或密码不对。连续输错 5 次自动报组长。');
      },
      memo: (f, WK) => {
        if (!has('crmIn')) return loginHtml('登录已失效，请重新登录。');
        const text = String(f.text || '').replace(/\r/g, '').trim().slice(0, 200);
        if (!text) return shell('memo', memoBody('一个字没写，没法保存。'));
        try { const S = WK.S; S.vars = S.vars || {}; S.vars.crm_memo = text; S.vars.crm_memoAt = hm(); } catch (e) {}
        setF('memoReply');
        try { WK.save && WK.save(); } catch (e) {}
        return shell('memo', memoBody(''));
      }
    }
  });
})();
