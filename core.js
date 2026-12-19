/* =====================================================================
   《家人们》—— 主程序
   2026-02-10（腊月二十三，小年）19:40，黎川县机械厂家属院 3 号楼 402。
   依赖：winkit.js + art.js + data/*.js + apps.js。index.html 最后调用 WK.start(GAME)
   内部文件，含全部答案。
   ===================================================================== */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const {$, sleep, RM} = WK.u;
const S = () => WK.S;
const art = (k, ...a) => { try { const A = JR.art || {}; return typeof A[k] === 'function' ? (A[k](...a) || '') : ''; } catch (e) { return ''; } };
const MIN = 60000;
let FAST = false;
const nap = ms => sleep(FAST ? Math.min(ms, 30) : RM ? Math.min(ms, 220) : ms);
const yuan = n => Number(n || 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const BAL0 = 12860.40;
const TX0 = [
  {t: '01-15 10:02', to: '江州市第十二中学 实习补贴', amt: 1800, bal: 12318.20},
  {t: '01-28 19:44', to: '冯桂兰 转入（路费）', amt: 500, bal: 12818.20},
  {t: '02-03 12:10', to: '拼好饭', amt: -17.90, bal: 12800.30},
  {t: '02-08 08:31', to: '火车票 江州—黎川', amt: -39.50, bal: 12760.80},
  {t: '02-09 16:20', to: '微言零钱提现', amt: 99.60, bal: 12860.40}
];

/* ---------------- 状态 ---------------- */
const st = () => {
  const v = S().vars, o = v.jr = v.jr || {};
  if (typeof o.bal !== 'number') o.bal = BAL0;
  o.tx = o.tx || []; o.q = o.q || []; o.burn = o.burn || {};
  return o;
};
const has = k => WK.has(k);
const ended = () => has('ending');
const mailOpen = () => !!S().f['@mailUnlock'];
const clockMs = hm => WK.parseDT('2026-02-' + hm).getTime();
const T2220 = clockMs('10 22:20'), T2230 = clockMs('10 22:30'), T2300 = clockMs('10 23:00'), T0030 = clockMs('11 00:30');
const nowMs = () => WK.now().getTime();

JR.bal = () => st().bal;
JR.txs = () => TX0.concat(st().tx);
JR.paid = id => has({kun: 'paidKun', chen: 'paidChen', liu: 'paidLiu'}[id] || '?');
JR.paidAny = () => has('paidKun') || has('paidChen') || has('paidLiu');
JR.t = () => WK.hm();
JR.after23 = () => nowMs() >= T2300;
JR.momHome = () => nowMs() >= T2220;
const KEY_EV = ['V1', 'V2', 'V4', 'V5', 'V6', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17', 'V18'];
JR.keyEvN = ids => [...new Set([].concat(ids || []))].filter(i => KEY_EV.includes(i)).length;
JR.payees = () => {
  const A = JR.imAccts || {}, out = [];
  for (const [id, f] of [['kun', 'kunAcct'], ['chen', 'chenAcct'], ['liu', 'liuAcct']]) {
    if (!has(f) || !A[id]) continue;
    const a = A[id];
    out.push({id, name: a.name, acct: a.acct, bank: a.bank, amt: id === 'liu' ? Math.max(0, st().bal) : a.amt});
  }
  return out;
};
const stamp = () => { const d = WK.now(), p = n => String(n).padStart(2, '0'); return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const pt = (id, title) => { try { if (!ended()) WK.plot.point(id, title); } catch (e) { console.error('[JR]', e); } };
JR.pay = id => {
  if (ended()) return false;
  const p = JR.payees().find(x => x.id === id); if (!p || JR.paid(id)) return false;
  const o = st(); const amt = Math.round(p.amt * 100) / 100;
  if (!(amt > 0) || amt > o.bal + 1e-6) return 'nomoney';
  pt('pay', '把钱转出去之前');
  o.bal = Math.round((o.bal - amt) * 100) / 100;
  o.tx.push({t: stamp(), to: p.name + '（' + p.bank + '）', amt: -amt, bal: o.bal});
  o['amt_' + id] = amt;
  WK.flag({kun: 'paidKun', chen: 'paidChen', liu: 'paidLiu'}[id]);
  after(6000, 'paid', id);
  WK.save(true);
  return true;
};
JR.loan = () => {
  if (ended() || has('loan')) return false;
  const o = st(); o.bal = Math.round((o.bal + 30000) * 100) / 100;
  o.tx.push({t: stamp(), to: '薪易花 放款', amt: 30000, bal: o.bal});
  WK.flag('loan'); WK.save(true);
  setTimeout(() => sub('三分钟到账。我实习四个月才挣七千二。'), 2500);
  return true;
};

/* 字幕：一件事只说一遍 */
const sub = t => { try { WK.sub(t); } catch (e) {} };
const subOnce = (id, cond, text, delay = 1200) => WK.when('sub_' + id, cond, () => setTimeout(() => { if (!ended()) sub(typeof text === 'function' ? text() : text); }, delay));

/* burned 的三个来源：妈去问了（mom）、回了豹哥（ping）、当面戳穿骗子露了后台（bust） */
const burnSync = () => { const b = st().burn; if (b.mom || b.ping || b.bust) { if (!has('burned')) WK.flag('burned'); } else if (has('burned')) { delete S().f.burned; WK.save(); } };
const burn = src => { st().burn[src] = 1; burnSync(); };

/* ---------------- 延时队列：按游玩毫秒触发，刷新后继续 ---------------- */
const after = (ms, k, d) => { st().q.push({at: (S().play || 0) + ms, k, d: d == null ? null : d}); WK.save(); };
const cancel = (k, d) => { const o = st(); o.q = o.q.filter(x => !(x.k === k && (d === undefined || x.d === d))); };
const queued = k => st().q.some(x => x.k === k);
const HAND = {};
const pumpQ = () => {
  if (!WK._started || !WK.deskReady() || ended()) return;
  const o = st(), now = S().play || 0, due = o.q.filter(x => x.at <= now);
  if (!due.length) return;
  o.q = o.q.filter(x => x.at > now);
  due.sort((a, b) => a.at - b.at);
  for (const x of due) { if (ended()) break; try { HAND[x.k] && HAND[x.k](x.d); } catch (e) { console.error('[JR]', e); } }
  WK.save();
};
setInterval(pumpQ, 1000);

/* ---------------- 聊天小工具 ---------------- */
const chats = () => (WK._R && WK._R.chats) || {};
const hasNode = (cid, nid) => { const sc = chats()[cid]; return !!(sc && sc.nodes && sc.nodes[nid]); };
const chatIdle = cid => { const c = WK.chatState(cid); return !c.out.length && !c.fin; };
const go = (cid, nid) => { if (!hasNode(cid, nid)) return false; WK.chatGo(cid, nid); return true; };
/* 等对方把手上的话说完再切到新节点 */
const goSoon = (cid, nid, ms = 1500) => after(ms, 'go', {c: cid, i: nid, n: 0});
HAND.go = d => { if (!d) return; if (!chatIdle(d.c) && (d.n || 0) < 80) return after(3000, 'go', {c: d.c, i: d.i, n: (d.n || 0) + 1}); go(d.c, d.i); };
const online = cid => { try { WK.setStatus(cid, 'online'); } catch (e) {} };
const addFriend = (flag, cid, name) => {
  if (has(flag)) return;
  WK.flag(flag); online(cid);
  try { WK.sfx.msg && WK.sfx.msg(); } catch (e) {}
  WK.balloon('微言 · 新的朋友', `<b>${name}</b> 通过手机号添加了你。`, 7000, () => WK.apps.chat && WK.apps.chat(cid));
};

/* ---------------- 今晚的时间线 ---------------- */
HAND.momHi = () => { const c = WK.chatState('mom'); if (c.node || c.out.length) return; go('mom', 'start'); };
HAND.dpHi = () => { const c = WK.chatState('dp'); if (c.node || c.out.length) return; go('dp', 'start'); };
/* 解开“凯的东西” → 一分钟后“哥”上线 */
WK.when('tl_bro', s => !!s.f.broDir, () => { after(60000, 'broFake'); after(5 * MIN, 'dpHi'); });
HAND.broFake = () => { if (has('broAsked')) return; online('bro'); go('bro', 'fake1'); };
/* “哥”开口要钱 → 阿坤来加好友 */
WK.when('tl_kun', s => !!s.f.broAsked, () => after(100000, 'kun'));
HAND.kun = () => { if (has('kunOn')) return; addFriend('kunOn', 'kun', '鼎盛国际-人事阿坤'); go('kun', 'start'); };
/* 阿坤之后 → 老陈（看了那个帖子会来得更快） */
WK.when('tl_chen', s => !!s.f.kunOn, () => after(4 * MIN, 'chen'));
WK.on('site', u => { if (/bbs\.lichuan\.cc\/t\/90815/.test(String(u)) && has('kunOn') && !has('chenOn') && !queued('chenFast')) after(25000, 'chenFast'); });
HAND.chen = HAND.chenFast = () => { if (has('chenOn')) return; addFriend('chenOn', 'chen', '回家行动-陈队'); go('chen', 'start'); };
/* 邮箱解开 → 刘警官 */
WK.when('tl_liu', () => mailOpen(), () => { after(2 * MIN, 'liu'); after(6 * MIN, 'realLate'); });
HAND.liu = () => { if (has('liuOn')) return; addFriend('liuOn', 'liu', '黎川反诈中心-刘警官'); go('liu', 'start'); };
/* 试出假哥 + 邮箱已开 → 真哥抢到键盘（没试出来的，邮箱开了 6 分钟后也会来） */
WK.when('tl_real', s => !!s.f.fakeBro && mailOpen() && !s.f.broCode, () => after(60000, 'real'));
/* “哥”还没开过口（先开了邮箱、后解的文件夹）也照排：HAND.real 自己会等到他开口以后 */
HAND.realLate = () => { if (!has('broCode') && !queued('real')) after(1000, 'real'); };
HAND.real = n => {
  if (has('broCode')) return;
  if (!has('broAsked')) return after(20000, 'real', 0);
  if (!chatIdle('bro') && (n || 0) < 60) return after(4000, 'real', (n || 0) + 1);
  online('bro'); go('bro', 'real1');
};
/* 真哥掉线三分钟后，那个号又上来了 */
WK.when('tl_fake2', s => !!s.f.broCode, () => after(3 * MIN, 'fake2'));
HAND.fake2 = () => {
  if (has('soldMates') || has('broExposed')) return;
  /* 只有真哥今晚确实说过话、把号挂下线了，才有“刚才是同事乱按的”这一出（回溯到 19:40 以后 broCode 还留着，但那段没重演） */
  try { if (WK.imStatus('bro') !== 'offline') return; } catch (e) {}
  online('bro'); if (!go('bro', 'fake2')) go('bro', 'fake1');
};
/* 门口那张照片：进后台五分钟后；或者拒绝/戳穿了要钱的人 40 秒后 */
WK.when('tl_door', s => !!s.f.crmIn && !s.f.doorDone, () => after(5 * MIN, 'door'));
WK.when('tl_door2', s => !s.f.doorDone && !!s.f.kunOn && !!(s.f.kunRefuse || s.f.broExposed), () => after(40000, 'door'));
HAND.door = n => {
  if (has('doorDone')) return;
  if (!has('kunOn')) { addFriend('kunOn', 'kun', '鼎盛国际-人事阿坤'); }
  if (!chatIdle('kun') && (n || 0) < 40) return after(4000, 'door', (n || 0) + 1);
  WK.flag('doorDone');
  try { WK.sfx.knock(3, {vol: 1}); } catch (e) {}
  /* 后面几拍也排进延时队列：演到一半刷新了，回来接着演 */
  after(3200, 'door2'); after(5200, 'door3'); after(16000, 'door4'); after(26000, 'door5');
};
const addV18 = () => { try { if (!WK.hasEv('V18')) WK.addEv('V18', '阿坤发来的门口照片', '微言 · 鼎盛国际-人事阿坤'); } catch (e) {} };
HAND.door2 = () => { try { WK.sfx.knock(4, {vol: 1.1}); } catch (e) {} sub(JR.momHome() ? '有人敲门。妈在里屋，我没让她出来。' : '有人敲门。妈十点才下班。'); };
HAND.door3 = () => { go('kun', 'door'); };
HAND.door4 = addV18;
HAND.door5 = () => { try { WK.sfx.steps && WK.sfx.steps(6, {dir: 'far'}); } catch (e) {} sub('脚步声下楼了。我没开门。'); };
/* 豹哥的站内信：看过客户页和日志三分钟后 */
WK.when('tl_ping', s => !!s.f.crmIn && !!(s.f.poolMom || s.f.poolMe) && !!s.f.logMom && !s.f.pingOn, () => after(3 * MIN, 'ping'));
HAND.ping = async () => {
  if (has('pingOn') || ended()) return;
  pt('ping', '站内信弹出来之前');
  WK.flag('pingOn');
  try { WK.sfx.ding && WK.sfx.ding(); WK.fx.flicker && WK.fx.flicker(500); } catch (e) {}
  const r = await WK.msg('ds-family.vip · 站内信', '<div class="jr-ping"><b>K102 豹哥</b>　' + WK.hm() + '<p>217 你人在工位，这个登录是谁？</p><small>来自：鼎盛家人工作台 · 当前在线设备 2</small></div>', 'warn', ['回他：等着警察上门吧', '不回']);
  if (ended()) return;
  if (r === 0) { burn('ping'); await nap(1500); sub('不该回的。他现在知道外面有人了。哥今晚不会好过。'); }
  else sub('不回。哥说了，别让任何人知道我进来过。');
};
/* 当面戳穿骗子 = 露了后台 */
WK.when('tl_bustK', s => !!s.f.im_kun_bust, () => { burn('bust'); setTimeout(() => sub('话说出口才反应过来：他们现在知道有人看过后台了。'), 4000); });
WK.when('tl_bustC', s => !!s.f.im_chen_bust, () => { burn('bust'); setTimeout(() => sub('骂完他就没影了。可他们知道有人看过后台了。'), 4000); });
/* 刘警官：拿派出所的话戳穿他（选项 liuBust2）不算；拿话术 S-03 戳穿、或者把后台的东西发给他，才算 */
WK.when('tl_bustL', s => !!s.f.im_liu_bust && !((s.vars.jr || {}).liuSoft), () => { burn('bust'); setTimeout(() => sub('他下线了。可他们知道有人看过后台了。'), 4000); });
/* 到账以后对方接话 */
HAND.paid = id => { if (!chatIdle(id)) return after(3000, 'paid', id); go(id, 'paid'); };
/* 网上举报提交 → 周航 */
WK.when('tl_zhou', s => !!s.f.rep0, () => after(75000, 'zhou'));
HAND.zhou = () => { if (has('zhouOn')) return; addFriend('zhouOn', 'zhou', '东关派出所 周航'); go('zhou', 'start'); };

/* 钟点：22:20 妈到家；22:30 预告；23:00 转账；00:30 今晚结束 */
const clockTick = () => {
  if (!WK._started || !WK.deskReady() || ended()) return;
  const n = nowMs();
  if (n >= T2220 && !has('t2220')) { WK.flag('t2220'); if (n < T2230) goSoon('mom', 'home', 500); }
  if (n >= T2230 && !has('t2230')) { WK.flag('t2230'); if (n < T2300) goSoon('mom', 'warn2230', 800); }
  if (n >= T2300 && !has('t2300')) {
    WK.flag('t2300');
    if (!has('momSafe')) { WK.flag('momLost'); setTimeout(() => sub('十一点了。'), 1500); }
    goSoon('mom', 'lost', 1200);
  }
  if (n >= T0030 && !has('t0030')) { WK.flag('t0030'); JR.final('late'); }
};
setInterval(clockTick, 1000);

/* 妈那个二选一：记下是不是“当面问了” */
WK.on('chatpick', e => {
  if (!e || !e.opt || ended()) return;
  const id = e.opt.id;
  if (e.id === 'mom' && (id === 'momAsk' || id === 'momHold')) { pt('mom', '告诉妈该怎么办之前'); if (id === 'momAsk') { st().burn.mom = 1; WK.flag('momAsked'); setTimeout(burnSync, 50); } }
  if (e.id === 'bro' && id === 'pick') pt('pick', '回“哥”那句话之前');
  if (e.id === 'bro' && id === 'sell') pt('sell', '把通讯录发出去之前');
  if (e.id === 'liu' && id === 'liuBust2') { st().liuSoft = 1; WK.save(); }
});
WK.on('chatsend', e => { if (e && e.id === 'bro' && (e.ids || []).includes('X1') && !ended()) pt('sell', '把通讯录发出去之前'); });
WK.when('tl_sold', s => !!s.f.soldMates, () => setTimeout(() => sub('三十一个人。发出去了。'), 5000));

/* ---------------- 心里话 ---------------- */
subOnce('dir', s => !!s.f.broDir, '开了。茶铺开张那天。');
subOnce('mail', () => mailOpen(), '进去了。小雪说得对，他密码万年不变。');
subOnce('pan', s => !!s.f.panIn, '将军。他还记得那只鹅。');
subOnce('crm', s => !!s.f.crmIn, '进来了。“鼎盛家人工作台”。');
subOnce('s07', s => !!s.f.sc07 && !!s.f.kunOn, '“钱到了当天就安排车送口岸。”阿坤一个字都没改。', 6000);
subOnce('s09', s => !!s.f.sc09 && !!s.f.chenOn, '“千万别报警。”批注写着：核心就这一条。', 6000);
subOnce('s03', s => !!s.f.sc03 && !!s.f.liuOn, '警号 037216，L-09。这个“警官”就坐在我哥楼上。', 6000);
subOnce('s01', s => !!s.f.sc01, '护膝。妈说老周天天提醒她戴护膝。', 6000);
subOnce('pme', s => !!s.f.poolMe, '“心软 怕事 别吓太狠”。这是我哥写的。', 5000);
subOnce('pmom', s => !!s.f.poolMom, '资源提供人：K217。本人亲属。', 5000);
subOnce('pdp', s => !!s.f.poolDp, '大鹏明早六点五十的车。', 5000);
subOnce('log', s => !!s.f.logMom, '他拖了七十一天。', 9000);
subOnce('svc', s => !!s.f.sawSvc && !!s.f.doorDone, '三百块。门口那个人是三百块雇来的。', 4000);
subOnce('rep', s => !!s.f.reported, '报上去了。');
subOnce('done', s => !!s.f.reported && !!s.f.momSafe && !!s.f.dpSaved, '今晚能办的都办了。跟周航说一声，或者关电脑睡觉。', 40000);
/* 试过开邮箱（小雪那边才出现“邮箱密码”的问法） */
setInterval(() => { try { if (WK._started && WK.deskReady() && WK.wins && WK.wins.mail && !has('triedMail')) WK.flag('triedMail'); } catch (e) {} }, 1500);

/* ---------------- 反诈手册：主程序管的几条 ---------------- */
/* 手册旗标（apps.js 里是拼出来的，这里列全，自检要认）：hb_H1 hb_H2 hb_H3 hb_H4 hb_H5 hb_H6 hb_H7 hb_H8 hb_H9 hb_H10 hb_H11 hb_H12 */
const hb = id => { try { JR.hb && JR.hb(id); } catch (e) {} };
WK.on('read', id => {
  id = String(id || '');
  if (/和梅姐的聊天记录/.test(id) || /haiwaizhipin\.top/.test(id)) hb('H1');
  if (/受案回执/.test(id) || /yuegou-fanli/.test(id) || /刷单任务截图/.test(id)) hb('H2');
  if (id === 'mail:m_xyh3' || /bbs\.lichuan\.cc\/t\/87940/.test(id)) hb('H8');
});

/* =====================================================================
   结局
   ===================================================================== */
const TIPS = {
  job: '高薪、包机票、不看学历——三样占齐了，别去。',
  police: '警察不会在聊天软件上办案，更不会让你转钱。想核实，打 96110。',
  abroad: '人在境外出了事：先报警，再打外交部领事保护热线 12308。',
  ransom: '“交了钱就放人。”——交了第一次，就有第二次。',
  old: '网上认识的人一说到“内部名额”“别跟孩子说”，就停。打 96110 问一句。',
  mates: '把别人的联系方式交出去，不是帮忙，是帮他们找下一个。',
  report: '家里人被骗去了，第一件事是报警，越早越好。别信“一报警就转移人”。',
  come: '“你来一趟，签个字就能领人。”——没有这种事。'
};
const ENDS = {
  tuanju: {title: '团聚', art: () => art('end_tuanju'), lines: () => [
    '二月十二号，勐腊。', '来接我的人很客气，帮我拎包，问我吃没吃早饭。', '车开了四十分钟。过河的时候，手机被收走了。',
    '我是在 B 栋五楼见到我哥的。他看了我一眼，把头低下去了。', '一年以后，又是小年。', '我坐在他旁边的工位上，给胖丁发：', '“在吗 有个兼职 包机票”',
    TIPS.come]},
  xiaoguan: {title: '销冠', art: () => art('end_xiaoguan'), lines: () => [
    '通讯录发过去的第三天，班群里开始有人问。', '“小禾你推荐的那个兼职靠谱吗”', '我没回。我不知道怎么回。',
    '介绍费没有抵违约金。阿坤说，那是两回事。', '三月的业绩榜，K217 排第一。备注：资源质量高。', '后来辅导员找我谈话。再后来，是警察。',
    TIPS.mates]},
  zhuanhu: {title: '养老专户', art: () => art('end_zhuanhu'), lines: () => [
    '十一点差两分，妈转了。十八万六。', '十一点零五，老周的头像灰了。她发过去的话前面，多了个红色感叹号。', '她在床边坐到后半夜。', '“他是不是嫌我转得慢了？”',
    has('logMom') ? '我没敢告诉她，那边打字的人是谁。' : '那时候我还不知道，那七十一天，在那边打字的人是谁。',
    '那笔钱是爸的。本来说好，给凯娶媳妇，给我读研。',
    TIPS.old]},
  anquan: {title: '安全账户', art: () => art('end_anquan'), lines: () => [
    '两个小时过了。没有退。', '第二天“刘警官”又来了：核查没通过，要做二次核查，建议我再贷一笔。', '我去了东关派出所。局里没有反诈中心刘建军。',
    '值班的民警给我倒了杯水。', '他说的那句话，我哥那张回执最底下就印着。',
    TIPS.police]},
  huijia: {title: '回家', art: () => art('end_huijia'), lines: () => [
    '那天晚上，妈没转钱。大鹏退了票。我一分钱没打。', '第二天早上八点半，我和妈去了东关派出所。笔录做了三个钟头。',
    '三月，新闻里说两国警方联合行动，勐萨清了几个园区。没提名字。', '四月十九号，周航打来电话：人回来了，在黎川县看守所。',
    '妈包了饺子，韭菜鸡蛋的，他从小爱吃这个馅。送不进去。', '周航说：他得为他做的事负责。但人是囫囵回来的。',
    '回家的路上，我的微言响了一声。', '新的好友申请：梅姐｜海外直聘（诚信第一）。']},
  tianliang: {title: '天亮以后', art: () => art('end_tianliang'), lines: () => {
    const L = ['案子报上去了。第二天早上，我和妈去了东关派出所。'];
    if (JR.paidAny()) L.push('打出去的钱，周航让我把转账记录都打印出来。他没说能追回来。');
    if (!has('dpSaved')) L.push('大鹏的电话，早上七点以后就打不通了。');
    if (has('burned')) L.push('后台当晚就登不上了。', '三月那次联合行动，回来的名单里没有他。有人说，二月中旬 B 栋转走过一批人。');
    if (!has('burned')) L.push('周航说，材料够立案。人什么时候能回来，他不敢说。');
    L.push('哥的头像一直是灰的。', '妈每天晚上，还是会看一眼手机。');
    L.push(TIPS.report);
    return L; }},
  wudidong: {title: '无底洞', art: () => art('end_wudidong'), lines: () => [
    '打完第一笔，那边说还差一笔。', has('paidChen') ? '说“人出不来全退”的那位，把我拉黑了。' : '我说没有了。他说，你没有，你妈有。',
    has('paidKun') ? '我把聊天记录往上翻。他说过：“我们正规公司不为难人。”' : '我把聊天记录往上翻。他说过：“人出不来全退。”', '钱没了。人没回来。警也没报。',
    TIPS.ransom]},
  shilian: {title: '已读不回', art: () => art('end_shilian'), lines: () => [
    '钱都在。我谁也没信。', '可我也什么都没做。', '二月十一号早上，哥的头像灰了，再也没亮过。',
    has('crmIn') ? '后台登不上了。最后一次看“人员流转”，多了一行：K217，已转让。' : '我给他发了很多条。没有一条显示已读。',
    '过年那天，妈多摆了一副碗筷。',
    '不上当只是第一步。人在里面，得有人替他报警；人在境外，还有领事保护热线 12308。']}
};
JR.ENDS = ENDS;
const pickEnd = () => {
  if (has('soldMates')) return 'xiaoguan';
  if (has('momLost')) return 'zhuanhu';
  if (has('paidLiu')) return 'anquan';
  if (has('reported')) return (has('momSafe') && has('dpSaved') && !JR.paidAny() && !has('burned')) ? 'huijia' : 'tianliang';
  if (JR.paidAny()) return 'wudidong';
  return 'shilian';
};
/* 逐人清算 */
const reckon = () => {
  const o = st(), L = ['二月十日，夜里。', ''];
  if (has('momLost')) L.push('妈：十八万六，转进了“养老专户”。');
  else if (has('momAsked')) L.push('妈：钱没动。她问了那一句“凯凯是你吗”。那边没回，再发就是红色感叹号。');
  else if (has('momSafe')) L.push('妈：钱没动。她跟老周说，银行限额，明天去柜台。');
  else L.push('妈：十一点前，她还是转了。十八万六。');
  const m = [];
  if (has('paidKun')) m.push('给阿坤 10,000，他说还差五万');
  if (has('paidChen')) m.push('给陈队 6,800，被拉黑');
  if (has('paidLiu')) m.push('进“安全账户” ' + yuan(o.amt_liu || 0));
  if (has('loan')) m.push('薪易花借了 30,000');
  L.push(m.length ? '我的钱：' + m.join('；') + '。' : '我的钱：一分没动。');
  L.push(has('dpSaved') ? '大鹏：票退了。' : '大鹏：六点五十的车，他上去了。');
  if (has('soldMates')) L.push('同学：三十一个人的名字和电话，在他们手里了。');
  if (has('dingWarned')) L.push('胖丁：没把收款码借出去。');
  L.push(has('reported') ? '报警：报了。东关派出所，周航。' : has('rep0') ? '报警：网上填了表，材料没交够。' : '报警：没有。');
  L.push(has('burned') ? '哥：有人看过后台的事漏了。他今晚进了水房。' : has('reported') ? '哥：还在 B 栋五楼。外面有人知道了。' : '哥：还在 B 栋五楼。没人知道。');
  return L;
};
const fixBack = () => {
  const b = $('.wk-en-back'); if (b && b.textContent !== '回到这之前') b.textContent = '回到这之前';
  const ov = $('.wk-ending'); if (!ov || ov.__jrScroll) return; ov.__jrScroll = 1; let user = false;
  ['wheel', 'touchmove', 'pointerdown'].forEach(e => ov.addEventListener(e, () => { user = true; }, {passive: true}));
  const iv = setInterval(() => { if (!ov.isConnected || user) return clearInterval(iv); const bb = ov.querySelector('.wk-en-b'); ov.scrollTo({top: ov.scrollHeight, behavior: 'smooth'}); if (bb && !bb.hidden) { clearInterval(iv); setTimeout(() => ov.scrollTo({top: ov.scrollHeight, behavior: 'smooth'}), 400); } }, 700);
};
/* 结局画面刷新后是框架自己重画的结局卡（不经过 runEnding）：盯着 body，卡一出来就把按钮上的字换掉 */
try { new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList && n.classList.contains('wk-ending')) fixBack(); }).observe(document.body, {childList: true}); } catch (e) {}
const beginEnd = (id, keepSnap) => { if (!keepSnap || !S().vars.__beforeEnd) WK.snapshot(); st().endId = id; WK.flag('ending'); WK.save(true); };
let endRunning = false;
const runEnding = async (id, pre) => {
  const E = ENDS[id]; if (!E || endRunning) return;
  endRunning = true;
  try {
    try { WK.fx.dark(0, 10); } catch (e) {}
    const lines = E.lines();
    if (pre && pre.length) await WK.story(pre, {btn: '点击任意处继续'});
    WK.ending({id, title: E.title, art: E.art(), lines, dark: true});
    try { S().ends[id].jr = {lines, pre: pre || []}; WK.save(true); } catch (e) {}
    setTimeout(fixBack, 60);
  } finally { endRunning = false; }
};
/* 结束今晚 */
let finalBusy = false;
JR.final = async how => {
  if (ended() || finalBusy) return;
  finalBusy = true;
  try {
    pt('final', '结束今晚之前');
    WK.snapshot();
    if (!has('momSafe') && !has('momLost')) WK.flag('momLost');      /* 没拦住：十一点她还是会转 */
    const pre = reckon(), id = pickEnd();
    beginEnd(id, true);
    await nap(how === 'zhou' ? 5000 : 1200);
    WK.closeAll(); try { WK.sfx.logoff && WK.sfx.logoff(); } catch (e) {}
    await nap(1200);
    runEnding(id, pre);
  } finally { finalBusy = false; }
};
/* 答应去接哥 */
JR.pick = async () => {
  if (ended()) return;
  const r = await WK.msg('微言', '<p>“哥”：票我让公司的人给你订，到勐腊有人接。</p><p>真的要去？</p>', 'q', ['我去', '再想想']);
  if (r !== 0 || ended()) return;
  beginEnd('tuanju');
  await nap(1500); WK.closeAll();
  runEnding('tuanju', ['二月十一日，早上。', '', '我跟妈说，我去把哥接回来。', '妈往我包里塞了六个煮鸡蛋，和哥那件厚外套。', '她说：到了给妈发个微信。']);
};
/* 刷新时正处在结局流程里：接着演 */
WK.on('desk', () => { const o = st(); if (ended() && o.endId && S().phase !== 'end') setTimeout(() => runEnding(o.endId, o.endId === 'tuanju' ? [] : reckon()), 800); });

/* 结局回放（C:\Windows\Media\后来 和蓝图的结局节点）：不改存档 */
JR.replay = async id => {
  const E = ENDS[id]; if (!E) return;
  const rec = (S().ends[id] || {}).jr;
  const lines = rec && rec.lines ? rec.lines : E.lines();
  if (rec && rec.pre && rec.pre.length) await WK.story(rec.pre, {btn: '点击任意处继续'});
  setTimeout(fixBack, 200);
  await WK.endCard({id, title: E.title, art: E.art(), lines, dark: true});
};
WK.defApp('jrreplay', arg => JR.replay(String(arg || '')));

/* 关机 = 结束今晚 */
const sysShutdown = WK.shutdown;
WK.shutdown = async function (skipAsk) {
  if (S().phase !== 'desk' || ended()) return sysShutdown.apply(this, arguments);
  /* 电源菜单里选的是“睡眠”“重启”：照常睡眠、重启，不算结束今晚 */
  const pc = WK._pwrChoice;
  if (!skipAsk && pc && pc.r && pc.r !== 'off' && Date.now() - pc.t < 30000) return sysShutdown.apply(this, arguments);
  WK._pwrChoice = null;
  const todo = [!has('momSafe') && !has('momLost') ? '妈那边还没说通。' : '', has('poolDp') && !has('dpSaved') ? '大鹏明早的车还没退。' : '', has('zhouOn') && !has('reported') ? '周航那边材料还没交够。' : ''].filter(Boolean).join('');
  const r = await WK.msg('关机', '<p>今晚就到这儿？</p><p style="color:#666">关了电脑，今晚没办完的事就这样了。' + todo + '</p>', 'q', ['关电脑，去睡', '再看看']);
  if (r === 0) JR.final('off');
};

/* =====================================================================
   开机与桌面
   ===================================================================== */
WK.on('desk', () => {
  if (ended()) return;
  try { const im = S().vars.__im; if (!im || !im.acc) WK.imLogin('he'); } catch (e) {}
  if (!WK.chatState('mom').node && !queued('momHi')) after(5000, 'momHi');
  if (has('doorDone') && !queued('door4')) addV18();      /* 门口那段演到一半被回溯清了队列：照片补进证据夹 */
  burnSync();
  try { WK.sfx.ambient && WK.sfx.ambient('start'); } catch (e) {}
});
Object.assign(WK.IC, {
  jrbank: '<svg viewBox="0 0 32 32"><rect x="3" y="4" width="26" height="24" rx="6" fill="#c8102e"/><path d="M16 8l9 5H7z" fill="#fff"/><path d="M9 15h2v7H9zm6 0h2v7h-2zm6 0h2v7h-2zM7 23h18v2H7z" fill="#fff"/></svg>'
});
const BIOS = ['Lenovo Tianyi 510 BIOS Rev 2.14', 'Copyright (C) 2019 Lenovo (Beijing) Ltd.', '', 'CPU : Intel(R) Pentium(R) Gold G5400 @ 3.70GHz', 'Memory Testing : 8388608K OK', '', 'SATA Port 1 : ST1000DM010 1TB', 'USB Device(s) : 1 Keyboard, 1 Mouse, 1 Storage (Kingston 32G)', '', 'Last shutdown : 2026-02-09 23:52  (unexpected)', 'Booting from Hard Disk ...'];
const INTRO = async () => {
  await WK.story(['二〇二六年二月十日，腊月二十三，小年。晚上七点四十。', '黎川县，机械厂家属院，3 号楼 402。', '', '我叫许小禾，大四，前天放寒假回的家。', '我哥许凯，三个月前说去广西做电商客服。月薪一万五，包吃包住。', '昨天夜里，他给我妈发了条语音，要三万块钱。', '说是违约金，交了才能回来过年。']);
  await WK.story(['妈上晚班去了，十点下班。', '走之前她说：你哥走之前老在那台电脑上弄东西，你给看看。', '', '客厅那台电脑是全家共用的。', '我哥的东西，都在上面。'], {btn: '开电脑'});
};
const P = JR.paths || {desktop: 'C:\\Users\\xujia\\Desktop', docs: 'C:\\Users\\xujia\\Documents'};
const GAME = window.GAME = {
  title: '家人们', saveKey: 'jiaren-save-v1',
  theme: 'modern',
  labels: {os: '视窗 11', pc: '此电脑', im: '微言', mail: '邮件', browser: '极光浏览器', ctrl: '设置'},
  clock: {start: '2026-02-10 19:40', speed: 1.3},
  paths: P, bin: JR.bin || [], evidence: true,
  homepage: 'http://www.souyixia.cn/',
  favorites: JR.favorites || [], history: JR.history || [],
  procs: [], startup: [],
  tray: [],
  start: {
    left: [{n: '极光浏览器', ic: 'ie', open: 'browser', sub: '上网'}, {n: '邮件', ic: 'mail', open: 'mail', sub: 'xukai1106@yunxin.cn'}, {n: '微言', ic: 'im', open: 'im', sub: '禾苗不是苗'},
      {n: '反诈手册', ic: WK.IC.jrhandbook ? 'jrhandbook' : 'notes', open: 'jrhandbook', sub: '社区发的'}, {n: '便笺', ic: WK.IC.jrnote ? 'jrnote' : 'notes', open: 'jrnote', sub: '妈贴的'}, {n: '笔记', ic: 'notes', open: 'notes', sub: '随手记'}],
    right: [{n: '文档', ic: 'docs', open: P.docs}, {n: '此电脑', ic: 'pc', open: '我的电脑'}, {n: '网上银行', ic: 'jrbank', open: 'http://ebank.lcrcb.cn/'}]
  },
  replay: () => Object.keys(ENDS).map(id => ({id, title: ENDS[id].title, play: () => JR.replay(id)})),
  boot: {bios: BIOS, biosLogo: 'Lenovo', logo: '视窗 11', edition: '家庭中文版', intro: INTRO, login: {users: [{id: 'xujia', name: '许家', pw: null}]}}
};
Object.defineProperty(GAME, 'wallpaper', {enumerable: true, configurable: true, get: () => art('wall') || 'linear-gradient(135deg,#27496d 0%,#3f7cac 55%,#95c8d8 100%)'});

/* =====================================================================
   回溯（剧情蓝图 → “回溯…”）
   ---- 状态分类（改旗标时这张表要跟着改）----
   【永久进度：任何回溯都不动】
     已打开的锁  broDir（凯的东西） @mailUnlock（邮箱） panIn（相册访问码） crmIn（后台登录）
     已知道的事  xueHint fakeBro broCode liuBusted sc01..sc11 poolMom poolMe poolDp logMom sawPunish sawFlow sawSvc sawMemo
                 sv_p1..3 sv_note（相册四项看过） doorDone（门口那一段只演一次，V18 留在证据夹里）
     手册/彩蛋   hb_* hbAll ja_* egg_* mineWin；只演一次的心里话 @sub_*
     （@tl_door / @tl_door2 不留：条件里带 !doorDone，演过了不会重演；进了后台还没演就回溯的，要能重新排上）
     变量        crm_inAt ja_hb
   【今晚状态：“回到今晚 19:40”全清；单项重置只清自己那一块】
     钱          S.vars.jr.bal / tx / amt_*，paidKun paidChen paidLiu loan，kunAcct chenAcct liuAcct kunRefuse，im_kun_* im_chen_* im_liu_*
     妈          momTold momSafe momAsked momLost，im_m_*，S.vars.im_m_ev crm_safeAt，t2220 t2230 t2300 t0030
     “哥”        broAsked broExposed soldMates，im_b_*
     其他人      dpSaved dingWarned，im_d_* im_x_*（小雪的话可以重说，xueHint 留着）
     报警        rep0 reported zhouOn，im_zhou_*，S.vars.im_zhou* sv_rep
     里面        pingOn memoReply burned（S.vars.jr.burn 三个来源；jr.liuSoft = 拿派出所的话戳穿刘警官，不算露后台），S.vars.crm_memo crm_memoAt
     好友        kunOn chenOn liuOn，时间线触发器 @tl_*，延时队列 S.vars.jr.q
   ===================================================================== */
const KEEP_FLAGS = ['broDir', 'panIn', 'crmIn', 'xueHint', 'fakeBro', 'broCode', 'liuBusted', /^sc\d+$/, 'poolMom', 'poolMe', 'poolDp', 'logMom', 'sawPunish', 'sawFlow', 'sawSvc', 'sawMemo',
  /^sv_p\d$/, 'sv_note', 'doorDone', /^hb_/, 'hbAll', /^ja_/, /^egg_/, 'mineWin', /^@sub_/];
const KEEP_STD = ['已经打开的锁，证据夹，读过的东西，笔记', '反诈手册，打出过的结局'];
const flagsLike = re => Object.keys(S().f).filter(k => re.test(k));
const TL = ['tl_bro', 'tl_kun', 'tl_chen', 'tl_liu', 'tl_real', 'tl_fake2', 'tl_door', 'tl_door2', 'tl_ping', 'tl_bustK', 'tl_bustC', 'tl_bustL', 'tl_zhou', 'tl_sold'];
const said = cid => { try { return ((WK.chatState(cid) || {}).msgs || []).filter(m => m.who === 'me').length; } catch (e) { return 0; } };
const resetMoney = api => {
  const o = st(); o.bal = BAL0; o.tx = []; delete o.amt_kun; delete o.amt_chen; delete o.amt_liu;
  api.clearFlags(['paidKun', 'paidChen', 'paidLiu', 'loan', 'kunAcct', 'chenAcct', 'liuAcct', 'kunRefuse'].concat(flagsLike(/^im_(kun|chen|liu)_/)));
  api.clearVars(['sv_rc', 'sv_loanT']);
  cancel('paid');
  delete o.burn.bust; delete o.liuSoft; api.rearm(['tl_bustK', 'tl_bustC', 'tl_bustL']); burnSync();
  for (const c of ['kun', 'chen', 'liu']) api.resetChat(c);
};
const rwNight = (WK, api) => {
  api.clearFlags(k => !api.keepsFlag(k) && !/^@(unlock|unz|mailUnlock)/.test(k));
  api.clearVars(k => k === 'jr' || /^im_/.test(k) || ['sv_rc', 'sv_rep', 'sv_loanT', 'crm_safeAt', 'crm_memo', 'crm_memoAt', 'sp_doorT'].includes(k));
  for (const c of ['mom', 'bro', 'dp', 'xue', 'ding', 'kun', 'chen', 'liu', 'zhou']) api.resetChat(c);
  api.rearm(TL);
  api.setClock('2026-02-10 19:40');
  api.dropPoints();
  api.toast('回到了晚上七点四十。妈刚去上晚班。');
};
WK.plot.rewind({
  points: true, max: 12,
  keep: {flags: KEEP_FLAGS, vars: ['crm_inAt', 'ja_hb']},
  intro: '只让今晚的状态回去。查到的东西、想明白的事、打出过的结局都留着。',
  unlocked: s => Object.keys(s.ends || {}).length > 0 || !!(s.set && s.set.plotAll) || !!s.f.crmIn,
  lockedText: '再往下查一查。等你弄明白今晚是怎么回事，这里可以回到之前的时刻重新选。',
  summary: s => { const o = (s.vars.jr || {}); return `余额 ${yuan(typeof o.bal === 'number' ? o.bal : BAL0)}${s.f.momSafe ? ' · 妈稳住了' : s.f.momLost ? ' · 妈已转账' : ''}${s.f.reported ? ' · 已报警' : ''}`; },
  pointConfirm: () => ({clear: ['那之后转的钱、说的话、做的决定', '那之后留下的存档点'], keep: KEEP_STD}),
  before: () => { const o = st(); delete S().f.ending; delete o.endId; },
  after: () => {
    burnSync();
    if (!WK.chatState('mom').node && !queued('momHi')) after(4000, 'momHi');
    /* 回到“站内信弹出来之前”那个存档点：触发器在那一刻已经用掉了，信得重新排上，不然等于白白躲掉这一问 */
    if (S().f['@tl_ping'] && !has('pingOn') && !queued('ping')) after(6000, 'ping');
    WK.save();
  },
  items: [
    {id: 'night', t: '回到今晚 19:40', d: '整个晚上从头来：钱、每个人的聊天、报没报警，连同时钟。',
     state: () => `${WK.hm()}，余额 ${yuan(st().bal)}`,
     confirm: {clear: ['转出去的钱、借的贷款', '今晚和每个人的聊天，今晚加上的好友', '报警和里面那几件事的状态', '时钟拨回 19:40；存档点清空'], keep: KEEP_STD.concat(['凯的文件夹、邮箱、相册、后台都不用再解一遍']), note: '“哥”一分钟后重新上线。'},
     run: rwNight},
    {id: 'money', t: '把钱收回来', d: '今晚转出去的、借来的，全部退回原样；阿坤、陈队、刘警官的聊天重来。',
     when: () => JR.paidAny() || has('loan'),
     state: () => `余额 ${yuan(st().bal)}`,
     confirm: {clear: ['今晚的转账和借款', '和阿坤、陈队、刘警官的聊天（他们会重新开口）'], keep: ['和妈、和“哥”、和别人的聊天', '报警的状态，时钟'].concat(KEEP_STD)},
     run: (WK, api) => { resetMoney(api); api.toast('钱回到了卡里。'); },
     after: () => { for (const [c, f] of [['kun', 'kunOn'], ['chen', 'chenOn'], ['liu', 'liuOn']]) if (has(f)) { online(c); goSoon(c, 'start', 3000); } }},
    {id: 'mom', t: '重新跟妈说', d: '今晚和妈说过的话清掉，回到她还没看到任何东西的时候。',
     when: () => has('momTold') || has('momLost') || has('momAsked') || said('mom') > 0,
     state: () => has('momLost') ? '她已经转了' : has('momAsked') ? '她当面问了老周' : has('momSafe') ? '她稳住了' : '她还不信',
     confirm: () => ({clear: ['今晚和妈的聊天，她看过的东西', has('momLost') ? '她转出去的那笔钱' : '', nowMs() >= T2220 ? '时钟拨回 22:00' : ''], keep: ['别人的聊天、钱、报警的状态'].concat(KEEP_STD)}),
     run: (WK, api) => {
       api.clearFlags(['momTold', 'momSafe', 'momAsked', 'momLost'].concat(flagsLike(/^im_m_/)));
       api.clearVars(['im_m_ev', 'crm_safeAt']);
       delete st().burn.mom; burnSync();
       if (nowMs() >= T2220) {
         api.clearFlags(['t2220', 't2230', 't2300', 't0030']);
         /* 钟拨回 22:00：排着的事（谁要来、谁要接话）跟着平移，不能清掉；只丢掉妈那几句钟点话 */
         const d = api.setClock('2026-02-10 22:00'), o = st();
         o.q = o.q.filter(x => !(x.k === 'go' && x.d && x.d.c === 'mom'));
         for (const x of o.q) x.at += d;
       }
       api.resetChat('mom');
       api.toast('妈还什么都不知道。');
     }},
    {id: 'bro', t: '重新面对“哥”', d: '和那个号说过的话清掉，他重新开口。',
     when: () => has('broAsked') && (has('soldMates') || has('broExposed') || said('bro') > 0),
     state: () => has('soldMates') ? '通讯录已经发给他了' : has('broExposed') ? '已经撕破脸了' : '他还在演',
     confirm: {clear: ['今晚和“哥”的聊天', '发给他的东西'], keep: ['你已经知道的事（他是谁、哥留下的话）', '别人的聊天、钱、时钟'].concat(KEEP_STD)},
     run: (WK, api) => { api.clearFlags(['soldMates', 'broExposed'].concat(flagsLike(/^im_b_/))); api.rearm(['tl_sold']); cancel('fake2'); api.resetChat('bro'); api.toast('那个号又发来了消息。'); },
     after: () => { online('bro'); goSoon('bro', 'fake1', 2500); }},
    {id: 'ping', t: '重新面对那条站内信', d: '回到豹哥还没问“这个登录是谁”的时候。',
     when: () => has('pingOn'),
     state: () => st().burn.ping ? '你回了他' : '你没回',
     confirm: {clear: ['那条站内信，和你回没回它'], keep: ['其它一切'].concat(KEEP_STD), note: '三分钟后它会再弹出来。'},
     run: (WK, api) => { api.clearFlags(['pingOn', 'crm_msg']); delete st().burn.ping; burnSync(); api.rearm(['tl_ping']); cancel('ping'); api.toast('站内信还没来。'); }}
  ]
});

/* ---------------- 测试钩子 ---------------- */
window.__JR = {
  st, HAND, after, cancel, pump: pumpQ, tick: clockTick, reckon, pickEnd, ENDS, KEEP_FLAGS,
  jump: ms => { S().play = (S().play || 0) + ms; pumpQ(); clockTick(); },
  fast: (on = true) => { FAST = !!on; },
  q: () => st().q.slice()
};
})();
