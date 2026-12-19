/* =====================================================================
   《家人们》 apps.js —— 小程序（类名前缀 ja-，样式在 apps.css）
   只依赖 WinKit（WK）。不依赖 art.js / core.js。

   一、程序（WK.defApp）
     jrhandbook  反诈手册。arg 可选：条目 id（'H3'），打开后定位到这一条
     jrnote      便笺（妈贴在电脑边上的字）
     图标：WK.IC.jrhandbook / WK.IC.jrnote
          文件节点 {t:'app', app:'jrhandbook'} 自动带图标；开始菜单 / 任务栏写 ic:'jrhandbook'

   二、接口
     JR.hb(id)      解锁一条（'H1'..'H12'，也收 'h1' 和数字 1..12）。
                    第一次：设旗标 hb_<id>、存档、右下角通知“反诈手册 / 新增一条：<标题>”
                    （点通知打开手册并定位）。返回 true。
                    重复调用、id 不认识：什么都不做，返回 false。
                    WK.start 之前调：先记着，启动后补上（当时返回 false）。结局画面（phase 'end'）里不弹通知。
                    同一刻解锁好几条时合并成一条通知；正有别的通知挂着时等它收了再弹（最多等 8 秒）。
     JR.hbList()    → [{id, title, on}]，12 项，顺序固定
     JR.hbOpen(id)  打开手册并定位（等于 WK.apps.jrhandbook(id)）

   三、旗标
     hb_H1 … hb_H12   条目已解锁
     hbAll            12 条集齐（最后一条解锁时设；别的文件直接 WK.flag('hb_H*') 凑齐的也会补上）
     私有数据：S.vars.ja_hb = {seen:{id:1}, at:{id:'HH:mm'}, cur:'H3'}（看过没有 / 几点记下的 / 上次停在哪条）
   ===================================================================== */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const WK = window.WK;
if (!WK) return;

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const svg = (inner, vb) => `<svg viewBox="${vb || '0 0 32 32'}" aria-hidden="true">${inner}</svg>`;

/* ---------------- 图标 ---------------- */
const ICON = {
  jrhandbook: svg('<path d="M16 2.6l10.6 3.5c.5.2.9.7.9 1.2v7.900c0 6.600-4.300 11.700-11 14.100a1.500 1.500 0 0 1-1 0C8.800 26.900 4.500 21.800 4.500 15.200V7.300c0-.5.4-1 .9-1.200z" fill="#1667c9"/><path d="M16 2.6l10.6 3.5c.5.2.9.7.9 1.2v7.900c0 6.600-4.300 11.700-11 14.100a1.500 1.500 0 0 1-.5.100z" fill="#0f52a8"/><path d="M10.300 15.800l4 4 7.600-8.200" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>'),
  jrnote: svg('<path d="M5 6.500A2.500 2.500 0 0 1 7.500 4h17A2.500 2.500 0 0 1 27 6.500V19l-8 9H7.500A2.500 2.500 0 0 1 5 25.500z" fill="#ffd95a"/><path d="M5 6.500A2.500 2.500 0 0 1 7.500 4h17A2.500 2.500 0 0 1 27 6.500V9H5z" fill="#f2bd27"/><path d="M27 19h-5.500a2.500 2.500 0 0 0-2.500 2.500V28z" fill="#e0a916"/><path d="M10 14h12M10 18.500h8" stroke="#8a6a0a" stroke-width="1.700" stroke-linecap="round"/>')
};
try { for (const k in ICON) { if (WK.IC && !WK.IC[k]) WK.IC[k] = ICON[k]; if (WK._APPIC && !WK._APPIC[k]) WK._APPIC[k] = k; } } catch (e) {}
const LOCK = svg('<rect x="3" y="7" width="10" height="7.500" rx="1.600" fill="currentColor"/><path d="M5.300 7V5.200a2.700 2.700 0 0 1 5.400 0V7" fill="none" stroke="currentColor" stroke-width="1.500"/>', '0 0 16 16');

/* =====================================================================
   反诈手册：12 条
   say  他们怎么说（原话；{q, n} 的 n 是括号里的说明）
   bad  哪里不对
   act  该怎么办
   tel  （只有 H12）电话卡片
   ===================================================================== */
const HB = [
  {id: 'H1', title: '高薪招聘',
    say: ['不出国，就在西双版纳口岸边上，手机都有信号的。', '机票食宿公司全包，干满三个月还报销来回路费。'],
    bad: ['不看学历、不要经验，月薪却开到一万五到三万。', '公司全称、地址、合同都拿不出来，只催你订票出发。', '说“不出国”，集合点却在边境；说“护照不用办”，那就是偷渡。'],
    act: ['高薪、包机票、不看学历，三样占齐了别去。', '走之前把公司全称、地址、对接人电话留给家里。说不清的不去。', '路上觉得不对，身份证和手机别交出去，就近进派出所或打 110。']},
  {id: 'H2', title: '刷单返利',
    say: ['动动手指点个关注，一单返 5 块，当场到账。', '这单要先垫 3000，做完连本带利一起返，就差最后一单了。'],
    bad: ['前几单真给钱，是为了让你放心垫大的。', '钱只是他们平台上的一个数。一提现就是“任务没做完”“操作失误，再做一单补救”。', '刷单本身就违法，没有哪个正规平台招人刷单。'],
    act: ['要你先垫钱的兼职，都别做。', '提不出钱就停手。别想着再做一单把前面的捞回来。', '任务截图、聊天记录、转账凭证留好，打 110。']},
  {id: 'H3', title: '冒充熟人与 AI 语音',
    say: [{q: '是我，我这边出了点事，急用三万，先别跟别人说。', n: '一条语音，声音很像'}, '这边不方便接电话，你先转，回头跟你细说。'],
    bad: ['声音像，不等于是本人。几十秒的录音就够合成一个人的声音。', '号是他的，不等于用号的人是他。', '只发文字和语音，不接电话，不开视频。'],
    act: ['提到钱，先打他原来的手机号，或者打视频。', '问一件只有自家人知道的事。答不上来就不是。', '家里人约一个暗号，要钱先对暗号。']},
  {id: 'H4', title: '“违约金”和赎金',
    say: ['钱到了当天就安排车送口岸，我们正规公司不为难人。', '财务刚核了一下，签证和食宿还没算进去。'],
    bad: ['第一笔报得不高，到账以后再一笔一笔往上加。', '按《劳动合同法》，员工提离职，公司一般没有权利收违约金。真有纠纷走仲裁、走法院，不会在聊天软件上找家属要。', '人在他们手里，放不放是他们说了算。打了钱，不等于放人。'],
    act: ['不转账。打了第一笔就有第二笔。', '对方发来的照片、视频、收款账号，连同聊天记录全部留着。', '报警：打 110，或者直接去派出所。人在境外的，再打 12308。']},
  {id: 'H5', title: '二次诈骗（救援、追损）',
    say: ['我们是民间志愿救援，已经从里面带出来四十多个人了。', '不收救援费，只收打点的成本，定金 6800，人出不来全退。'],
    bad: ['你没找过他，他却知道你家刚出了事。', '名目不一样：定金、打点费、手续费。都是先交钱。', '一定会叫你别报警。'],
    act: ['救人、追钱只有一条路：报警。警察办案不收费。', '网上自称能把被骗的钱追回来的“律师”“黑客”“网警”，一样别信，别交钱。', '已经交了定金的别再补。聊天记录和转账凭证一起交给警察。']},
  {id: 'H6', title: '冒充公检法',
    say: ['把钱转到核查专用的安全账户，核查完两小时原路退回。', '银行弹的风险提示不用管，那是银行系统跟我们没同步。'],
    bad: ['公检法没有“安全账户”。', '警察不会在聊天软件上办案，不会在网上发逮捕证、通缉令，更不会让你转钱。', '不让你告诉家里人，叫你别理银行的提醒。真办案用不着瞒着谁。'],
    act: ['挂掉。不加好友，不点他发的链接，不装他让装的软件，不开屏幕共享。', '自己拨 96110 核实，或者去最近的派出所当面问。号码自己查，不用他给的。', '银行弹出风险提示就停手。那是最后一道拦你的。']},
  {id: 'H7', title: '银发杀猪盘',
    say: ['我也是一个人过，孩子都在外地，知道这个滋味。', '这个养老专户是内部名额，我用我的资格帮你留了一个。'],
    bad: ['天天问吃了没、腿还疼不疼，一两个月不提钱。这是在“养”。', '没见过面，也不肯视频，最后一定落到钱上：内部名额、专户、稳赚的项目。', '催时间（“今晚就截止”），又不让你跟孩子商量。'],
    act: ['没见过面的人，一提钱就停。', '大额的钱白天去银行柜台办，不在夜里转，不在手机上转。转之前跟家里人说一声。', '家里老人有了聊得来的网友，别上来就骂。先问清转没转过钱，再陪着去银行、去派出所问。']},
  {id: 'H8', title: '网贷',
    say: ['凭身份证 3 分钟到账。', '手头不够？先贷一笔周转一下，很快就回来了。'],
    bad: ['利息写在最底下的小灰字里。“日息万五”听着少，算成年化是 18% 上下。', '还不上就借新的还旧的，窟窿越滚越大。', '叫你贷款去转账、“刷流水”“解冻”的，是诈骗。放款之前要你先交钱的，也是。'],
    act: ['借之前只看两个数：年化利率，一共要还多少。', '还不上了早点跟家里说。瞒着，就只剩借新还旧一条路。', '催收骚扰家里人、辱骂威胁的，录音、截图，可以报警。']},
  {id: 'H9', title: '你的信息是谁卖的',
    say: ['你的姓名、身份证号、家庭住址我这儿都有，你核对一下。', '不是内部的人，我能知道得这么清楚吗？'],
    bad: ['说得准，不等于是真的。这些信息买得到。', '来路很多：快递面单、简历、报名表、扫码领的小礼品，也可能是认识你的人在别处交出去的。', '报得出你家门牌号、家里几口人，是拿来吓你的。'],
    act: ['对方知道得再多，也要自己另找电话核实，不用他给的号码。', '快递单、车票撕了再扔。不明链接和问卷里不填身份证号、家人电话。', '有人上门、拍照、守在楼下：锁好门，别开，打 110。']},
  {id: 'H10', title: '出借银行卡和收款码（帮信）',
    say: ['收款码借我们用一天，给你 200，啥也不用干。', '就是帮忙走个流水，不犯法的。'],
    bad: ['进你码里的钱，是别人被骗的钱。', '出租、出借、出售银行卡、电话卡、收款码是违法的。情节严重的，按帮助信息网络犯罪活动罪（“帮信罪”）追究刑事责任。', '够不上判刑也有惩戒：银行卡的网上转账、手机支付会被限制，几年内开不了新户，还会记进信用记录。'],
    act: ['银行卡、电话卡、收款码、支付账号，不租，不借，不卖。', '“兼职”只要用到你的码或者你的卡，直接拒绝。', '已经借出去的：马上挂失、改密码，然后去派出所说清楚。越早越好。']},
  {id: 'H11', title: '“朋友介绍”与人头',
    say: ['这边真挺好的，你也来，我跟上面说好了。', '凑不出钱就介绍几个同学，介绍费能抵。'],
    bad: ['熟人开的口，不等于是他自己的意思。可能是被逼着发的，号也可能不在他手里。', '在里面，人是按“人头”算钱的：拉来一个，抵一笔债。', '你交出去的每一个名字，都会有人照着打电话。'],
    act: ['熟人叫你出去挣大钱，先打视频，再问问他家里人知不知道。', '通讯录、同学录、亲戚电话，谁要都不给。', '身边有人订了票要走，劝不住就告诉他家里，再报警。派出所会管。']},
  {id: 'H12', title: '怎么求助（96110 / 12308 / 去派出所）',
    say: ['千万别报警，一报警就坏事。', '这事要保密，先别跟家里人说。'],
    bad: ['不让报警、不让跟家里人商量的，先停一停，找人问清楚再说。', '真警察不怕你核实。'],
    tel: [
      {n: '96110', t: '反诈专线', d: '拿不准是不是骗，打过去问。有人自称警察，挂掉以后自己回拨 96110 核实。96110 打来的电话要接。'},
      {n: '110', t: '报警', d: '钱已经转出去了，马上打，越早越有可能拦下来。也可以直接去最近的派出所。'},
      {n: '12308', t: '外交部领事保护热线', d: '人在境外遇险时打。24 小时有人接。', x: '在境外拨', xn: '+86-10-12308'}
    ],
    act: ['聊天记录别删。对方先别拉黑，截完图再说。', '留好转账凭证、对方的收款账号、发来的链接和照片。', '去派出所带上身份证和这些东西。报案不收费。', '别再转钱。']}
];
const N = HB.length;
const find = id => {
  if (id == null || id === '') return null;
  let k = String(id).trim().toUpperCase();
  if (/^\d+$/.test(k)) k = 'H' + (+k);
  return HB.find(e => e.id === k) || null;
};
const isOn = id => { try { return !!WK.has('hb_' + id); } catch (e) { return false; } };
const count = () => HB.reduce((n, e) => n + (isOn(e.id) ? 1 : 0), 0);
/* 私有数据。读的时候不落盘，写的时候才建 */
const store = make => {
  const S = WK.S; if (!S) return {seen: {}, at: {}};
  S.vars = S.vars || {};
  let d = S.vars.ja_hb;
  if (!d || typeof d !== 'object') { d = {seen: {}, at: {}}; if (make) S.vars.ja_hb = d; }
  d.seen = d.seen || {}; d.at = d.at || {};
  return d;
};
const saveSoon = () => { try { WK.save && WK.save(); } catch (e) {} };
const checkAll = () => { try { if (WK._started && count() === N && !WK.has('hbAll')) WK.flag('hbAll'); } catch (e) {} };

/* ---------------- 通知 ---------------- */
let fresh = [], popT = 0, waited = 0;
const pop = () => {
  popT = 0;
  if (!fresh.length) return;
  try { if (WK.S && WK.S.phase === 'end') { fresh = []; return; } } catch (e) {}
  /* 别的通知正挂着（来消息、好友申请）：等它收了再弹，不抢 */
  const b = document.querySelector('.wk-balloon');
  if (b && b.classList.contains('show') && !b.querySelector('.ja-bl') && waited < 8000) { waited += 600; popT = setTimeout(pop, 600); return; }
  const list = fresh; fresh = []; waited = 0;
  const first = list[0].id;
  const html = list.length === 1
    ? `<span class="ja-bl">新增一条：<b>${esc(list[0].title)}</b></span>`
    : `<span class="ja-bl">新增 ${list.length} 条：<b>${list.slice(0, 3).map(e => esc(e.title)).join('、')}</b>${list.length > 3 ? ' 等' : ''}</span>`;
  try { WK.balloon('反诈手册', html, 7000, () => JR.hbOpen(first), 'info'); } catch (e) {}
};

JR.hb = id => {
  const e = find(id);
  if (!e) { try { console.warn('[JR.hb] 不认识的条目：', id); } catch (x) {} return false; }
  if (!WK._started || !WK.S) { pend.push(e.id); return false; }
  if (isOn(e.id)) return false;
  WK.flag('hb_' + e.id);
  try { store(true).at[e.id] = WK.hm(); } catch (x) {}
  checkAll();
  saveSoon();
  fresh.push(e); waited = 0;
  if (!popT) popT = setTimeout(pop, 60);
  sync();
  return true;
};
JR.hbList = () => HB.map(e => ({id: e.id, title: e.title, on: isOn(e.id)}));
JR.hbOpen = id => WK.apps.jrhandbook(id);
/* WK.start 之前就调了的，等启动以后补上 */
const pend = [];
WK.on('start', () => { const p = pend.splice(0); for (const id of p) JR.hb(id); checkAll(); });

/* ---------------- 窗口 ---------------- */
const SEC = [['say', '他们怎么说'], ['bad', '哪里不对'], ['act', '该怎么办']];
const pageHTML = e => {
  const no = HB.indexOf(e) + 1, at = store().at[e.id];
  const say = e.say.map(q => typeof q === 'string'
    ? `<p class="ja-q">“${esc(q)}”</p>`
    : `<p class="ja-q">“${esc(q.q)}”<small>${esc(q.n)}</small></p>`).join('');
  const li = a => '<ul>' + a.map(t => `<li>${esc(t)}</li>`).join('') + '</ul>';
  const tel = e.tel ? '<div class="ja-tels">' + e.tel.map(t => `<div class="ja-tel"><b>${esc(t.n)}</b><i>${esc(t.t)}</i><span>${esc(t.d)}</span>${t.x ? `<em>${esc(t.x)}<u>${esc(t.xn)}</u></em>` : ''}</div>`).join('') + '</div>' : '';
  return `<article class="ja-hb-art">
    <header class="ja-hb-h"><span class="ja-hb-no">第 ${no} 条${at ? ' · ' + esc(at) + ' 记下' : ''}</span><h2>${esc(e.title)}</h2></header>
    <section class="ja-sec ja-say"><h3>${SEC[0][1]}</h3>${say}</section>
    <section class="ja-sec ja-bad"><h3>${SEC[1][1]}</h3>${li(e.bad)}</section>
    <section class="ja-sec ja-act"><h3>${SEC[2][1]}</h3>${tel}${li(e.act)}</section>
  </article>`;
};
const lockedHTML = e => `<div class="ja-hb-none"><i class="ja-hb-biglock">${LOCK}</i><b>第 ${HB.indexOf(e) + 1} 条还空着</b><span>碰上了，会自己记进来。</span></div>`;
const emptyHTML = () => `<div class="ja-hb-none"><i class="ja-hb-biglock">${LOCK}</i><b>手册还是空的</b><span>遇到一种套路，这里就多一条。</span></div>`;

const sig = () => HB.map(e => (isOn(e.id) ? (store().seen[e.id] ? '2' : '1') : '0')).join('');
const sync = () => { const w = WK.wins && WK.wins.jrhandbook; if (w && w._ja) w._ja.sync(); };
try { WK.onChange && WK.onChange(() => { checkAll(); sync(); }); } catch (e) {}

WK.defApp('jrhandbook', arg => {
  const had = !!(WK.wins && WK.wins.jrhandbook);
  const w = WK.win('jrhandbook', {title: '反诈手册', icon: 'jrhandbook', w: 800, h: 590, cls: 'ja-w ja-w-hb', minW: 420, minH: 320});
  const want = find(arg);
  if (had && w._ja) { if (want) w._ja.go(want.id); return w; }

  w.body.innerHTML = `<div class="ja-hb">
    <div class="ja-hb-main">
      <div class="ja-hb-side"><div class="ja-hb-top"><span class="ja-hb-cnt" role="status"></span><span class="ja-hb-bar" aria-hidden="true">${HB.map(() => '<i></i>').join('')}</span></div><nav class="ja-hb-list" aria-label="手册条目"></nav></div>
      <div class="ja-hb-page" tabindex="0"></div>
    </div>
    <div class="ja-hb-foot">拿不准就先别转钱。打 <b>96110</b> 问一句。</div>
  </div>`;
  const $ = s => w.body.querySelector(s);
  const listEl = $('.ja-hb-list'), pageEl = $('.ja-hb-page'), cntEl = $('.ja-hb-cnt'), barEl = $('.ja-hb-bar');
  let cur = null, last = '', shown = '';

  const drawList = () => {
    const d = store();
    listEl.innerHTML = HB.map((e, i) => {
      const on = isOn(e.id), nw = on && !d.seen[e.id];
      return `<button class="ja-hb-it${on ? '' : ' off'}${cur === e.id ? ' sel' : ''}${nw ? ' new' : ''}" data-id="${e.id}"${cur === e.id ? ' aria-current="true"' : ''} aria-label="第 ${i + 1} 条：${on ? esc(e.title) + (nw ? '（新）' : '') : '还没有'}">` +
        `<span class="ja-hb-n">${i + 1 < 10 ? '0' : ''}${i + 1}</span>` +
        (on ? `<span class="ja-hb-t">${esc(e.title)}</span>${nw ? '<span class="ja-hb-dot"></span>' : ''}` : `<span class="ja-hb-t">？？？</span><i class="ja-hb-lk">${LOCK}</i>`) +
        '</button>';
    }).join('');
    const n = count();
    cntEl.innerHTML = `已收集 <b>${n}</b> / ${N}`;
    barEl.classList.toggle('full', n === N);
    [...barEl.children].forEach((x, i) => x.classList.toggle('on', isOn(HB[i].id)));
  };
  const keyOf = () => { const e = find(cur); return (e ? e.id : '') + ':' + (e && isOn(e.id) ? 1 : 0); };
  /* byUser：点的、键盘选的、刚打开的，算看过；后台自己刷新出来的，要窗口正在前台才算 */
  const drawPage = byUser => {
    const e = find(cur), key = keyOf();
    if (key !== shown) {
      shown = key;
      pageEl.innerHTML = !e ? emptyHTML() : isOn(e.id) ? pageHTML(e) : lockedHTML(e);
      pageEl.scrollTop = 0;
    }
    if (e && isOn(e.id) && (byUser || (w.el.classList.contains('wk-act') && !w.min))) {
      const d = store(true);
      let ch = false;
      if (!d.seen[e.id]) { d.seen[e.id] = 1; ch = true; }
      if (d.cur !== e.id) { d.cur = e.id; ch = true; }
      if (ch) saveSoon();
    }
  };
  const draw = byUser => { drawPage(byUser); drawList(); last = sig(); };
  const go = (id, focus) => {
    cur = id; draw(true);
    const b = listEl.querySelector('.sel');
    if (b) { try { b.scrollIntoView({block: 'nearest', inline: 'nearest'}); } catch (e) {} if (focus) { try { b.focus({preventScroll: true}); } catch (e) {} } }
  };
  /* 打开时停在哪：指定的 → 第一条没看过的 → 上次看的 → 第一条有的 → 空 */
  const pick = () => {
    const d = store();
    const e = HB.find(x => isOn(x.id) && !d.seen[x.id]) || (d.cur && isOn(d.cur) ? find(d.cur) : null) || HB.find(x => isOn(x.id));
    return e ? e.id : null;
  };

  listEl.addEventListener('click', ev => { const b = ev.target.closest('.ja-hb-it'); if (b) go(b.dataset.id); });
  listEl.addEventListener('keydown', ev => {
    const k = ev.key, i = HB.findIndex(e => e.id === cur);
    let j = -1;
    if (k === 'ArrowDown' || k === 'ArrowRight') j = Math.min(N - 1, i + 1);
    else if (k === 'ArrowUp' || k === 'ArrowLeft') j = Math.max(0, i - 1);
    else if (k === 'Home') j = 0;
    else if (k === 'End') j = N - 1;
    if (j < 0) return;
    ev.preventDefault(); go(HB[j].id, true);
  });

  w._ja = {
    go,
    sync: () => {
      if (sig() === last && keyOf() === shown) return;
      if (!cur) cur = pick();
      draw(false);
    }
  };
  go(want ? want.id : pick());
  return w;
});

/* =====================================================================
   便笺：妈贴在电脑边上的字
   ===================================================================== */
const NOTES = [
  '关电脑：点底下四个方块\n再点那个圆圈带一竖的\n别直接拔插头！你哥说的',
  'WiFi 密码  八个 8',
  '禾苗：冰箱有饺子 自己下\n白菜猪肉的 水开了点三回凉水\n妈十点下班'
];
WK.defApp('jrnote', () => {
  const had = !!(WK.wins && WK.wins.jrnote);
  const o = {title: '便笺', icon: 'jrnote', w: 292, h: 'auto', cls: 'ja-w ja-w-note', resize: false, max: false};
  if (!had) {
    try {
      const L = document.querySelector('.wk-desk');
      const lw = (L && L.clientWidth) || innerWidth;
      if (lw >= 760) { o.x = lw - o.w - 28; o.y = 26; }
    } catch (e) {}
  }
  const w = WK.win('jrnote', o);
  if (had) return w;
  w.body.innerHTML = '<div class="ja-note">' + NOTES.map(t => `<p>${esc(t)}</p>`).join('') + '</div>';
  return w;
});

/* 别名：“运行”、地址栏、WK.launch 里敲得到 */
for (const [a, t] of [['反诈手册', 'jrhandbook'], ['便笺', 'jrnote'], ['stikynot', 'jrnote']]) { if (!WK.apps[a]) WK.defApp(a, arg => WK.apps[t](arg)); }
})();
