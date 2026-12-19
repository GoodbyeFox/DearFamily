/* =====================================================================
 *  《家人们》 data/im-home.js —— 微言实时对话：mom / bro / xue / dp / ding
 *  只调 WK.defChat，不调 WK.defIM（联系人和历史记录在 im-logs.js）。
 *
 *  core 要 chatGo 的入口节点：
 *    mom : start（auto）、home（22:20 到家）、warn2230（22:30）、lost（23:00）
 *          后三个开头只说一句中性的话，再按当时的旗标自己分流，什么状态下叫都行。
 *    bro : fake1（假哥开口）、real1（真哥四句藏头，说完自己下线）
 *          fake2（可选：real1 之后假哥再上线接着催，回到同一排选项）
 *    xue : start（auto，空开场：小禾先开口）
 *    dp  : start（auto）
 *    ding: start（auto）
 *
 *  本文件设置的旗标：
 *    xueHint broAsked fakeBro broExposed broCode soldMates
 *    momTold momSafe burned dpSaved dingWarned
 *    私有（只管选项显隐，别的文件不要依赖）：im_m_* im_b_* im_x_* im_d_* im_g_*
 *    变量：S.vars.im_m_ev（妈收到过 V7 / V11 / V14 里的哪几件）
 *
 *  读别处的旗标：broDir crmIn logMom poolMom momLost rep0 reported zhouOn panIn
 *  调主程序：JR.pick()（“我去接你”）、JR.hb('H3'|'H7'|'H10'|'H11')、JR.momHome()
 *  字幕：fakeBro / broCode 两处各一句（WK.sub）；主程序要自己出就设 JR.noImSub = true。
 *  文件末尾挂了一个 WK.onChange：别处的旗标 / 证据变了，把这五个聊天窗里那排选项刷新一下
 *  （框架只在聊天自己有动静时才重画选项）。
 *
 *  选项上的 id（chatpick 事件的 opt.id）：momAsk momHold pick sell
 *
 *  揭晓纪律：crmIn 之前没有人直说真相。妈那边“老周是骗子”只是小禾自己的话，
 *  妈不认；要让她认，只有发 V14，或者 V7 + V11。
 * ===================================================================== */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const WK = window.WK;

/* ---------------- 小工具 ---------------- */
const F = () => (WK.S && WK.S.f) || {};
const fn = (k, ...a) => { try { return typeof JR[k] === 'function' ? JR[k](...a) : undefined; } catch (e) { return undefined; } };
const hb = id => { fn('hb', id); };
const sub = t => { try { if (!JR.noImSub && WK.sub) WK.sub(t); } catch (e) {} };
const busy = cid => { try { const c = WK.chatState(cid); return !!(c.out.length || c.fin); } catch (e) { return false; } };
const online = cid => { try { return WK.imStatus(cid) !== 'offline'; } catch (e) { return true; } };
/* 对方正说着话就等他说完再接（最多等一分多钟）；这期间聊天被回溯清掉就算了 */
const later = (cid, nid, n, len) => {
  const c = WK.chatState(cid);
  if (len == null) len = c.msgs.length;
  if (c.msgs.length < len) return;
  if (busy(cid) && (n || 0) < 60) { setTimeout(() => later(cid, nid, (n || 0) + 1, len), 1200); return; }
  WK.chatGo(cid, nid);
};
/* 选项简写：o('我说的话', '去哪个节点', S => 条件, 其它字段) */
const o = (t, go, when, x) => Object.assign({t, go}, when ? {when} : {}, x || {});

/* =====================================================================
 *  妈（平安是福）
 *  语音转文字：没有句号，空格断句，偶尔同音错字（为约金 / 订期 / 现额 / 贵台）。
 *  带全角标点的整句，是她把老周的原话转发过来的（S-01 原句，一字不改）。
 * ===================================================================== */
const MOM = {};
const HUB = [];                                   /* 大厅：所有节点说完都回到这排选项，显隐全看旗标 */

const mLost = S => !!S.f.momLost;
const mTold = S => !!S.f.momTold;
/* 证据发过去了，她正看着（还没走到二选一）；二选一还没选 */
const mTelling = S => mTold(S) && !mLost(S) && !S.f.im_m_t4;
const mChoice = S => mTold(S) && !mLost(S) && !!S.f.im_m_t4 && !S.f.im_m_chose;
/* 平常：没丢钱、没看过证据 */
const mPlain = S => !mLost(S) && !mTold(S);
const readZhouTxt = S => { try { return Object.keys(S.read || {}).some(k => k.indexOf('老周说的') >= 0); } catch (e) { return false; } };
const fundKnown = S => !!(S.f.im_m_fund || S.f.im_m_warn);

MOM.start = {
  say: [
    '禾苗 妈这会儿能看手机 跟你说个事啊',
    '昨晚上凯凯发语音了 说要交三万块为约金 公司才放他回来',
    '声音是他 妈听了好几遍',
    '妈打回去没人接',
    '你用家里电脑看看 他走之前都弄了些啥',
    '桌面上有个他的文件夹 锁着的 妈打不开',
    '老周也说这种事得赶紧办',
    '妈十点下班 饺子在冰箱里 你自己下啊'
  ],
  opts: HUB
};

/* ---- 家常 ---- */
MOM.m_voice = {
  say: ['就十来秒', '他说 妈 我这边要交三万为约金 交了就能回家过年', '还说别报警 报了警公司就不放人了', '说完就断了', '他平常发语音都先哈哈两声 这回没有', '妈想转给你听 语音转不了'],
  set: 'im_m_voice', opts: HUB
};
MOM.m_zhou = {
  say: ['周老师啊 妈跟你提过的', '交友群里认识的 退休的中学老师', '人家懂得多 妈有啥不明白的就问问他', '你别多想啊 就是说说话'],
  set: 'im_m_zhou', opts: HUB
};
MOM.m_knee = {
  say: ['咋想起问这个了', '疼 西盖一降温就疼', '护膝戴着呢 就你给妈拼单的那个 三十九块九', '老周让买的', '你跟你哥就没问过'],
  set: 'im_m_knee', opts: HUB
};
MOM.m_pin = {
  say: ['妈哪知道', '他的东西从来不让妈碰', '他那点记性 也就记得住开店那几天的事'],
  set: 'im_m_pin', opts: HUB
};
MOM.m_bye = {say: ['去吧', '别熬太晚啊'], opts: HUB};
MOM.m_fb = {say: ['妈没看明白', '你慢点说'], opts: HUB};

/* ---- 没凭没据地劝 ---- */
MOM.m_no30 = {
  say: ['妈也没打呢', '手里没那么些现钱', '可他是你哥啊', '真让人扣着 妈能不管吗'],
  set: 'im_m_no30', opts: HUB
};
MOM.m_police = {
  say: ['可不敢', '凯凯说了 一报警那边就不放人了', '再说人在广西 咱这儿派出所管得了那么远吗', '先把人弄回来再说'],
  set: 'im_m_police', opts: HUB
};
MOM.m_police2 = {
  say: ['去派出所干啥', '不是说了不能报警吗', '禾苗 你是不是已经报了', '你哥要是因为这个回不来 妈可咋办'],
  set: 'im_m_pol2', opts: HUB
};
MOM.m_fakebro = {
  say: ['奶奶家哪养过狗', '就一只大鹅 撵得你哥满院子跑', '他是不是急糊涂了', '语音明明是他的声音啊', '禾苗你别吓妈'],
  set: 'im_m_fkb', opts: HUB
};
MOM.m_trust = {
  say: ['有啥不靠谱的', '认识两个多月了 没跟妈借过一分钱', '天天就问吃了没 腿疼不疼', '你自己看 妈转给你', '桂兰，今天膝盖还疼不疼？降温了，护膝戴上。', '人家也不容易', '我也是一个人过，孩子都在外地，知道这个滋味。'],
  set: 'im_m_trust', opts: HUB
};
MOM.m_fund = {
  say: ['你咋知道的', '你翻妈东西了', '不是给他转', '是存到妈自己名下的养老专户', '这个养老专户是内部名额，我用我的资格帮你留了一个。', '年后能翻一番 你读研 你哥娶媳妇 都够了', '老周说钱进了专户 凯凯那三万也不是事了', '本来想办好了再跟你们说的'],
  set: 'im_m_fund', opts: HUB
};
MOM.m_liar = {
  say: ['你这孩子说啥呢', '人家认识妈两个多月 没借过一分钱', '他早说了你们得这么说', '别跟孩子说，孩子不懂，回头又说你乱花钱。', '你看 一个字没说错', '你们就是看不得我有个说话的人'],
  delay: [null, null, null, null, 2600, 3200],
  set: 'im_m_liar', opts: HUB
};
MOM.m_liar2 = {say: ['又来了', '你有凭据就拿出来', '没有就别说了'], opts: HUB};
MOM.m_dad = {
  say: ['妈知道是你爸的钱', '五年了妈一分没动过', '放银行一年才几个利息', '妈不是乱花 妈是想让它多生点'],
  set: 'im_m_dad', opts: HUB
};
MOM.m_stall = {
  say: ['等不了啊', '今晚十一点系统关闭，过了就没名额了。', '妈都答应人家了', '你有啥就现在发 妈看'],
  set: 'im_m_stall', opts: HUB
};
MOM.m_stall2 = {say: ['你到底要给妈看啥', '发过来啊'], opts: HUB};
MOM.m_isbro = {
  say: ['你说啥胡话', '你哥在广西上班 老周在省城 都退休了', '你哥连妈哪天生日都记不住', '他能天天问妈吃了没', '有凭据你发来 妈看'],
  set: 'im_m_isbro', opts: HUB
};

/* ---- 22:20 到家 ---- */
MOM.home = {
  say: ['妈回来了', '看你屋里亮着灯 没叫你', '捎了包糖瓜 搁桌上了', '妈腿疼 先躺下了 有事发微信啊'],
  set: 'im_m_home', opts: HUB
};

/* ---- 22:30 ---- */
MOM.warn2230 = {
  say: ['禾苗', '睡了没'],
  run: () => {
    const S = WK.S;
    if (mLost(S)) return;
    if (mChoice(S)) return WK.chatGo('mom', 'm_choice');
    if (mTelling(S)) return WK.chatGo('mom', 'w_wait');
    if (S.f.im_m_ask) return WK.chatGo('mom', 'w_ask');
    if (S.f.im_m_hold) return WK.chatGo('mom', 'w_hold');
    if (S.f.momSafe) return WK.chatGo('mom', 'w_safe');
    WK.chatGo('mom', 'w_warn');
  },
  opts: HUB
};
MOM.w_warn = {
  say: ['妈问你个事', '网银转大额的 是不是还得要验证码', '妈头一回弄 怕按错了', '老周说十一点前得办完'],
  set: 'im_m_warn', opts: HUB
};
MOM.w_who = {
  say: ['不是转给谁', '是存到妈自己名下的养老专户 老周帮着留的名额', '这个养老专户是内部名额，我用我的资格帮你留了一个。', '订期昨天到期了 十八万六 放着也是放着', '年后能翻一番', '老周说钱进了专户 凯凯那三万也不是事了', '本来想办好了再跟你说的'],
  set: 'im_m_fund', opts: HUB
};
MOM.w_wait = {say: ['刚才那个 妈还没看完'], opts: HUB};
MOM.w_hold = {say: ['他又来问了', '问妈明天几点去贵台', '妈说一开门就去', '别的妈没回'], opts: HUB};
MOM.w_ask = {say: ['没事', '妈就看看你睡了没', '那个号还是红感叹号'], opts: HUB};
MOM.w_safe = {say: ['没事', '钱妈没动 你放心'], opts: HUB};

/* ---- 看了证据 ---- */
const T2 = [o('是哥。K217 是哥的工号', 'm_told3'), o('是凯凯。跟你聊了七十一天的是凯凯', 'm_told3')];
MOM.m_told = {                                    /* V14：老周的聊天日志 */
  say: ['……', '这是妈跟老周说的话', '一句不差', '咋跑到这上头了', '旁边这行小字 暂不宜收割', '收割 割谁啊'],
  delay: [6000, 3000, 2200, 3000, 4200, 3200],
  opts: [o('割你。这是他们的后台 老周是里头的一个号', 'm_told2'), o('妈 你看最底下 组长批注那行', 'm_told2')]
};
MOM.m_told_b = {                                  /* V7 + V11：话术 + 她自己的客户档案 */
  say: ['……', '这张上头的话 老周都跟妈说过', '护膝那句 一个字不差', '这张是妈的名字', '订期十八万六 二月九号到期', '计划收割 二月十号二十三点', '那不就是今晚', '资源提供人 K217', '这个 K217 是谁'],
  delay: [6000, 3200, 2600, 3600, 3000, 4200, 2600, 4000, 2600],
  opts: T2
};
MOM.m_told2 = {
  say: ['你当养妈呢', '……', '操作人 K217', '这是谁'],
  delay: [4200, 5000, 3000, 2200],
  opts: T2
};
MOM.m_told_r = {say: ['妈还在看', '这个 K217 是谁'], opts: T2};
MOM.m_told3 = {
  say: ['……', '妈膝盖是老毛病 妈没说 他就知道', '熬粥让妈少放糖', '凯凯也不让妈多放糖', '那今晚催妈转钱的 也是他'],
  delay: [8000, 3600, 3200, 3600, 4500],
  opts: [o('不是。号昨天让他们队长收走了', 'm_told4'), o('他拖了七十一天没让你转。昨天号让人收了', 'm_told4')]
};
MOM.m_told4 = {
  say: ['怪不得', '昨天起他话那么多 光说钱', '钱妈不转了', '禾苗', '妈想问问他 是不是凯凯'],
  delay: [3000, 3600, 3200, 3600, 3800],
  set: 'im_m_t4', opts: HUB
};
MOM.m_choice = {say: ['你说 妈咋办', '妈想问问他 是不是凯凯'], set: 'im_m_t4', opts: HUB};

/* 现在就问他是不是凯凯（burned 在选项上，一点就算） */
MOM.m_ask = {
  say: ['妈问了', '就五个字 凯凯是你吗', '他没回', '再发就是红感叹号了', '禾苗 妈是不是不该问'],
  delay: [5000, 3000, 9000, 4500, 4500],
  opts: [o('不怪你', 'm_ask2'), o('那个号别再发了', 'm_ask2')]
};
MOM.m_ask2 = {say: ['嗯', '妈不发了'], opts: HUB};
/* 别拆穿，就说银行限额明天去柜台 */
MOM.m_hold = {
  say: ['行 妈听你的', '妈跟他说了 手机上现额 转不出去 明天去贵台', '他说帮妈申请延到明天上午', '禾苗', '那我……再跟他说会儿话行吗', '就说会儿话'],
  delay: [2200, 6000, 7000, 3600, 3600, 2600],
  opts: [o('那边现在不一定是哥', 'm_hold2'), o('行。别提钱 别提我', 'm_hold3')]
};
MOM.m_hold2 = {say: ['妈知道', '万一他看得见呢'], delay: [2200, 3600], opts: HUB};
MOM.m_hold3 = {say: ['嗯', '妈就问问他吃了没'], delay: [1800, 3600], opts: HUB};

MOM.s_no30 = {say: ['不打', '妈谁也不打了', '你说咋办 妈就咋办'], set: 'im_m_s30', opts: HUB};
MOM.s_police = {say: ['去', '妈明天上午去 下午才上班', '身份证 手机 妈都带上'], set: 'im_m_spol', opts: HUB};

/* ---- 23:00 ---- */
MOM.lost = {
  say: ['禾苗'],
  run: () => WK.chatGo('mom', WK.S.f.momSafe && !WK.S.f.momLost ? 'l_safe' : 'l_lost'),
  opts: HUB
};
MOM.l_safe = {say: ['十一点了', '妈没转', '你早点睡'], opts: HUB};
MOM.l_lost = {
  say: ['妈跟你说个事 你别急啊', '妈刚才往一个养老专户里存了笔钱', '订期那十八万六', '老周帮着办的 说回执明天发'],
  delay: [2600, 3600, 3000, 3600],
  set: 'im_m_fund', opts: HUB
};
MOM.l_who = {say: ['一个公司的户头', '老周说是代管的 都这么走'], set: 'im_m_lwho', opts: HUB};
MOM.l_red = {
  say: ['发了', '咋有个红感叹号', '说妈还不是他好友', '是不是网不好', '禾苗'],
  delay: [5000, 3600, 3600, 4200, 5000],
  set: 'im_m_lred', opts: HUB
};
MOM.l_96110 = {
  say: ['打了', '那头让妈马上再打 110 报案 妈也打了', '问了转账时间 对方户名 说帮着拦', '让把转账记录截下来 明天一早带身份证去派出所', '没说能不能追回来'],
  delay: [9000, 3200, 3200, 4200, 3600],
  set: 'im_m_l96', opts: HUB
};
MOM.l_sleep = {say: ['睡不着', '你睡吧'], opts: HUB};
MOM.l_ev = {say: ['妈这会儿看不进去', '等回执来了再说'], opts: HUB};
/* 钱转了以后才看到证据 */
const LT = [o('是哥。K217 是哥的工号', 'l_told2')];
MOM.l_told = {
  say: ['……', '这上头是妈跟老周的事', '后头这个 K217', '这是谁'],
  delay: [6000, 3600, 3200, 2200],
  opts: LT
};
MOM.l_told_r = {say: ['妈在看', '这个 K217 是谁'], opts: LT};
MOM.l_told2 = {
  say: ['……', '那妈的钱 是凯凯拿走的'],
  delay: [8000, 4200],
  opts: [o('不是他。他拖了七十一天没让你转 昨天号让人收走了', 'l_told3')]
};
MOM.l_told3 = {
  say: ['七十一天', '让妈少放糖的 是凯凯', '钱的事 妈明天去派出所说', '凯凯还在里头呢'],
  delay: [4200, 3600, 4200, 4200],
  set: 'im_m_ltold', opts: HUB
};

/* ---- 发文件给她 ---- */
MOM.f_half7 = {
  say: ['这上头的话 老周是说过', '护膝那句都一样', '兴许是人家从哪学的客气话', '光凭这个妈不信', '你再拿点实在的'],
  opts: HUB
};
MOM.f_half11 = {
  say: ['这上头咋有妈的名字', '订期多少钱 哪天到期 都写着', '这是哪来的', '是不是银行把妈的信息卖了 你二姨转发过这种', '这跟老周有啥关系', '你再拿点实在的'],
  opts: HUB
};
MOM.f_half_again = {say: ['这个妈看过了', '还有别的没'], opts: HUB};
MOM.f_bro = {
  say: ['凯凯就待在这种地方啊', '不是说在广西吗', '禾苗 妈心里慌', '实在不行那三万妈想法子凑'],
  delay: [4200, 3000, 3600, 4200],
  opts: HUB
};
MOM.f_door = {say: ['这不是咱家门口吗', '谁拍的', '门反锁上 谁敲都别开'], opts: HUB};
MOM.f_other = {say: ['这些妈看不明白', '你捡要紧的说'], opts: HUB};
MOM.f_other2 = {say: ['这些妈看不明白', '这跟老周挨得上吗', '你捡要紧的发'], opts: HUB};
MOM.f_again = {say: ['妈看见了', '不用再发了'], opts: HUB};

const BRO_EV = ['V1', 'V2', 'V4', 'V5', 'V6', 'V15', 'V16'];
const momFiles = ids => {
  try {
    ids = [].concat(ids || []);
    if (!online('mom')) return;
    const S = WK.S, f = S.f;
    const got = S.vars.im_m_ev = S.vars.im_m_ev || {};
    const before = Object.assign({}, got);
    for (const i of ids) if (i === 'V7' || i === 'V11' || i === 'V14') got[i] = 1;
    const full = !!(got.V14 || (got.V7 && got.V11));
    let node;
    if (f.momTold) node = 'f_again';
    else if (full) {
      /* 先立旗标再说话：卡着 23:00 发过来也算数 */
      const lost = !!f.momLost;
      WK.flag('momTold'); if (!lost) WK.flag('momSafe');
      hb('H7');
      node = lost ? 'l_told' : got.V14 ? 'm_told' : 'm_told_b';
    }
    else if (f.momLost) node = 'l_ev';
    else if (ids.includes('V7') || ids.includes('V11')) { const k = ids.includes('V7') ? 'V7' : 'V11'; node = before[k] ? 'f_half_again' : k === 'V7' ? 'f_half7' : 'f_half11'; }
    else if (ids.includes('V18')) node = 'f_door';
    else if (ids.some(i => BRO_EV.includes(i))) node = 'f_bro';
    else node = (fundKnown(S) || f.im_m_liar || f.im_m_trust) ? 'f_other2' : 'f_other';
    WK.save && WK.save();
    later('mom', node);
  } catch (e) {}
};

/* ---- 大厅选项 ---- */
HUB.push(
  /* 证据发过去以后被别的话打断了：接着说 */
  o('妈 刚才发你的 看完了没', 'm_told_r', mTelling),
  /* 二选一（文字固定） */
  o('现在就问他是不是凯凯', 'm_ask', mChoice, {id: 'momAsk', set: ['burned', 'im_m_chose', 'im_m_ask']}),
  o('别拆穿，就说银行限额明天去柜台', 'm_hold', mChoice, {id: 'momHold', set: ['im_m_chose', 'im_m_hold']}),
  /* 22:30 她问转账的事 */
  o('转啥大额的 转给谁', 'w_who', S => mPlain(S) && !!S.f.im_m_warn && !S.f.im_m_fund),
  /* 劝 */
  o('十一点前你先别转 等我', 'm_stall', S => mPlain(S) && fundKnown(S) && !S.f.im_m_stall),
  o('妈 你先别转 等我', 'm_stall2', S => mPlain(S) && fundKnown(S) && !!S.f.im_m_stall),
  o('妈 老周是骗子', 'm_liar', S => mPlain(S) && (fundKnown(S) || !!S.f.crmIn) && !S.f.im_m_liar),
  o('妈 老周真是骗子', 'm_liar2', S => mPlain(S) && !!S.f.im_m_liar),
  o('妈 老周就是我哥', 'm_isbro', S => mPlain(S) && !!(S.f.logMom || S.f.poolMom) && !S.f.im_m_isbro),
  o('你是不是要给老周转钱', 'm_fund', S => mPlain(S) && !fundKnown(S) && (!!S.f.crmIn || readZhouTxt(S))),
  o('那是爸的钱', 'm_dad', S => mPlain(S) && !!S.f.im_m_fund && !S.f.im_m_dad),
  o('妈 我问哥奶奶家的狗叫啥 他说大黄', 'm_fakebro', S => mPlain(S) && !!S.f.fakeBro && !S.f.im_m_fkb),
  o('这个老周靠谱吗', 'm_trust', S => mPlain(S) && !!S.f.im_m_zhou && !S.f.im_m_trust),
  o('妈 那三万先别打', 'm_no30', S => mPlain(S) && !S.f.im_m_no30),
  o('要不报警吧', 'm_police', S => mPlain(S) && !!(S.f.im_m_voice || S.f.im_m_no30) && !S.f.im_m_police && !S.f.rep0),
  o('妈 明早跟我去趟东关派出所', 'm_police2', S => mPlain(S) && !!(S.f.reported || S.f.zhouOn) && !S.f.im_m_pol2),
  /* 家常 */
  o('语音里他咋说的', 'm_voice', S => mPlain(S) && !S.f.im_m_voice),
  o('老周是谁', 'm_zhou', S => mPlain(S) && !S.f.im_m_zhou),
  o('妈 你膝盖还疼不', 'm_knee', S => mPlain(S) && !!S.f.im_m_zhou && !S.f.im_m_knee),
  o('文件夹密码你知道不', 'm_pin', S => mPlain(S) && !S.f.broDir && !S.f.im_m_pin),
  /* 看过证据、选过以后 */
  o('妈 那三万也别打了', 's_no30', S => mTold(S) && !mLost(S) && !!S.f.im_m_chose && !S.f.im_m_s30),
  o('妈 明早跟我去趟东关派出所', 's_police', S => (mLost(S) || (mTold(S) && !!S.f.im_m_chose)) && !!(S.f.reported || S.f.zhouOn) && !S.f.im_m_spol),
  /* 钱转走以后 */
  o('妈 刚才发你的 看完了没', 'l_told_r', S => mLost(S) && mTold(S) && !S.f.im_m_ltold),
  o('转到谁的户头上了', 'l_who', S => mLost(S) && !mTold(S) && !S.f.im_m_lwho),
  o('妈 你给老周发条消息试试', 'l_red', S => mLost(S) && !S.f.im_m_lred),
  o('妈 现在打 96110 转账记录先截下来', 'l_96110', S => mLost(S) && (!!S.f.im_m_lred || mTold(S)) && !S.f.im_m_l96),
  o('妈 你先睡', 'l_sleep', mLost),
  o('我先去忙了', 'm_bye', S => !mLost(S) && !mTelling(S) && !mChoice(S))
);

/* ---- 自己打字 ---- */
const momText = text => {
  if (busy('mom')) return false;
  const S = WK.S, f = S.f;
  if (!mPlain(S)) return false;                   /* 看过证据 / 钱已转：只走选项（开了智能回复就让她自己说） */
  if (/骗|杀猪|假的|别信/.test(text)) return f.im_m_liar ? 'm_liar2' : 'm_liar';
  if (/别转|不要转|不能转|先别转|别存/.test(text)) return fundKnown(S) ? (f.im_m_stall ? 'm_stall2' : 'm_stall') : (f.im_m_no30 ? false : 'm_no30');
  if (/别打|不要打|别给钱/.test(text) && !f.im_m_no30) return 'm_no30';
  if (/报警|派出所|110/.test(text) && !f.im_m_police) return 'm_police';
  if (/膝盖|腿疼|护膝/.test(text) && !f.im_m_knee) return 'm_knee';
  if (/老周|周老师/.test(text) && !f.im_m_zhou) return 'm_zhou';
  if (/语音/.test(text) && !f.im_m_voice) return 'm_voice';
  if (/密码|文件夹/.test(text) && !f.broDir && !f.im_m_pin) return 'm_pin';
  return false;
};

const momSystem = () => {
  const S = WK.S, f = F();
  const L = [
    '你扮演冯桂兰，54 岁，黎川县惠万家超市理货员，丧偶，住东关街道机械厂家属院。儿子许凯（你叫他“凯凯”）27 岁，三个月前说去广西做客服；女儿许小禾（你叫她“禾苗”）大四，寒假在家。现在跟你聊天的是禾苗。今天是 2026 年 2 月 10 日，腊月二十三，小年。',
    '说话方式：你打字慢，都是按着说话让手机转成字。所以没有句号，几乎没有标点，用空格断句；每条很短；偶尔有同音错字（违约金成了“为约金”，定期成了“订期”，柜台成了“贵台”）；句尾常带“啊”“哈”。只说具体的小事，不讲道理，不抒情，不用书面词。自称“妈”。',
    '你知道的事：昨晚凯凯发来一条十来秒的语音，说要交三万违约金公司才放他回来，还说别报警；你打回去没人接。丈夫许建国 2021 年工伤走的，赔偿金你存了定期十八万六，昨天到期。你膝盖不好，一降温就疼。',
    '老周：你在中老年交友群里认识的周老师，说是退休的中学老师，也是一个人过。聊了两个多月，没跟你借过钱，天天问你吃了没、膝盖疼不疼。他帮你留了一个“养老专户”的内部名额，让你今晚十一点前把定期转进去，说年后能翻一番，还叮嘱你别跟孩子说。',
    f.im_m_home || fn('momHome') ? '你已经下班到家，在自己屋里躺着，腿疼，有话发微信。' : '你在超市上晚班，十点下班，不能老看手机。'
  ];
  if (f.momLost) {
    L.push('今晚十一点，你已经把十八万六转进了那个“养老专户”。之后再给老周发消息，发不出去了，是红色感叹号。');
    L.push(f.momTold ? '禾苗给你看了那边的东西，你已经明白：钱是让人骗走的；跟你聊了七十一天的“老周”，是凯凯在里头被逼着用的号，他一直拖着没让你转，昨天起号被别人收走了。你话很少。' : '你还不肯往坏处想，只说“是不是网不好”“等回执”。禾苗光用嘴说，你不信。');
  } else if (f.momTold) {
    L.push('禾苗刚才把那边后台的东西发给你了。你已经明白：跟你聊了七十一天的“老周”，是凯凯在里头被逼着用的号，他一直拖着没让你转钱；昨天起号被别人收走了。钱你不转了。');
    L.push(f.im_m_ask ? '你忍不住给那个号发了一句“凯凯是你吗”，对方没回，再发就是红色感叹号。你有点后悔。' : f.im_m_hold ? '你听禾苗的，没拆穿，跟那个号说手机上限额、明天去柜台。你还想跟那个号说会儿话，不提钱。' : '你很想去问那个号一句是不是凯凯，在等禾苗拿主意。你自己不要替她决定，也不要说你已经问了。');
  } else {
    L.push('你信老周。在看到实在的凭据之前，不管禾苗怎么劝、怎么说老周是骗子，你都不松口：你替老周说话，会说“你们就是看不得我有个说话的人”，最多说“有凭据你发来妈看”。绝对不要答应今晚不转，也不要自己起疑心。');
    L.push(fundKnown(S) ? '养老专户的事禾苗已经知道了。' : '养老专户的事你还瞒着禾苗：她不问你不提，问到跟前才承认。');
  }
  L.push('你不知道的事，绝对不要说，也不要猜：凯凯到底在哪、谁在管那些号、那边是什么地方、今晚加禾苗好友的那些人是真是假。问到就说“妈不懂这些”。不要编名字、数字、账号。');
  return L.join('\n');
};

WK.defChat('mom', {
  start: 'start',
  nodes: MOM,
  onFiles: momFiles,
  onText: momText,
  ai: {get system() { return momSystem(); }, fallback: 'm_fb'}
});

/* =====================================================================
 *  “哥”（凯）
 *  fake1 起：接管了这个号的人。带句号，叫“妹妹”，客气得不对劲。
 *  real1：许凯本人，几分钟。不加标点，叫“禾苗”。
 * ===================================================================== */
const BRO = {};
const BHUB = [];
const bPre = S => !S.f.broExposed;
/* 两个办法他还没提过就接着提（只在装哥的时候） */
const propose = () => { const f = F(); if (!f.im_b_ways && !f.broExposed) WK.chatGo('bro', 'b_ways'); };
/* 把刚发出去的那句话换成一条“发送文件” */
const sendX1 = () => {
  try {
    const c = WK.chatState('bro'), m = c.msgs[c.msgs.length - 1];
    if (m && m.who === 'me') { m.who = 'file'; m.m = (WK.S.ev.X1 && WK.S.ev.X1.title) || '汉语言 2 班通讯录'; m.ev = 'X1'; }
    WK.chatOpts('bro', null);
  } catch (e) {}
};

BRO.fake1 = {
  say: ['妹妹，在吗。', '妈跟你说了吧，哥这边要交违约金的事。', '三万，今晚要到账，明天公司才能走离职流程。', '妈那边不方便，你先帮哥垫一下。回去就还你，谢谢妹妹。'],
  set: 'broAsked', opts: BHUB
};
/* 可选：真哥那几句之后，这个号又上线 */
BRO.fake2 = {
  say: ['刚才是同事拿我手机乱按的，别理。', '钱的事，妹妹抓紧。'],
  set: 'broAsked', opts: BHUB
};

/* ---- 试他 ---- */
BRO.b_dog = {
  say: ['大黄。', '问这个干什么。'],
  set: 'fakeBro',
  run: () => { sub('奶奶家没养过狗。'); hb('H3'); },
  opts: BHUB
};
BRO.b_bday = {say: ['九月十四。', '怎么突然问这个，信不过哥？'], set: 'im_b_bday', opts: BHUB};
BRO.b_name = {say: ['一着急就忘了。', '禾苗，钱的事你上点心。'], set: 'im_b_name', run: propose, opts: BHUB};
BRO.b_voice = {say: ['这边上班不让发语音，有监控。', '昨天给妈发的那条，还是躲在厕所里录的。'], set: 'im_b_voice', opts: BHUB};

/* ---- 钱 ---- */
BRO.b_nomoney = {say: ['有多少先转多少。', '你实习不是攒了点吗。'], set: 'im_b_nm', run: propose, opts: BHUB};
BRO.b_where = {say: ['公司人事会加你微言。', '账号他发你，你按他说的办就行。', '别跟他讲价，人家也是按合同来。'], set: 'im_b_where', opts: BHUB};
BRO.b_mom = {say: ['别问了。', '妈上着班，别让她分心。', '这事咱俩知道就行。'], set: 'im_b_mom', run: propose, opts: BHUB};
BRO.b_wait = {say: ['尽快。', '过了今晚十二点，公司就按旷工算了。'], run: propose, opts: BHUB};
BRO.b_fb = {say: ['先说钱的事。'], opts: BHUB};

/* ---- 两个办法 ---- */
BRO.b_ways = {
  say: ['实在凑不够，还有两个办法。', '一是你来接我。', '到勐腊口岸，公司的人带你过来签个字，人你领走。路费公司报销。', '二是公司在招兼职客服，在家用手机就能做。', '你介绍几个同学，介绍费直接抵违约金。', '把你们班通讯录发我就行，别的不用你管。'],
  set: 'im_b_ways', opts: BHUB
};
BRO.b_pick = {say: ['你能来最好。', '想好了跟哥说一声，票公司的人给你订，到勐腊有人接你。'], opts: BHUB};
BRO.b_nopick = {say: ['那就没办法了。', '钱你得想办法，妹妹。'], set: 'im_b_np', opts: BHUB};
BRO.b_nosell = {say: ['说哪去了，是给他们介绍工作。', '一天两三百，不比你实习强。'], set: 'im_b_ns', opts: BHUB};
BRO.b_usb = {say: ['好。', '找到了点“发送文件”发过来。'], set: 'im_b_usb', opts: BHUB};
BRO.b_sold = {say: ['好嘞，妹妹懂事。', '名单我转给招聘组了。', '你哥这边，我给他记一笔。'], delay: [2200, 3000, 3600], opts: BHUB};
BRO.b_file = {say: ['这什么东西，看不清。', '别扯别的，先说钱。'], opts: BHUB};

/* ---- 戳穿以后：不演了 ---- */
BRO.b_exposed = {
  say: ['……', '那行，咱公事公办。', '三万，今晚到账。', '到了，许凯明天照常上班。', '到不了，他今晚不用睡了。', '你自己掂量。'],
  delay: [7000, 3600, 2600, 3000, 3200, 3000],
  set: 'broExposed', opts: BHUB
};
BRO.x_who = {say: ['你不用知道。', '你只用知道钱今晚要到。'], set: 'im_b_xwho', opts: BHUB};
BRO.x_talk = {say: ['他在上班。', '钱到了，让他给你发语音。'], set: 'im_b_xtalk', opts: BHUB};
BRO.x_nomoney = {
  say: ['你没有，你妈有。', '她那笔定期不是刚到期吗。'],
  delay: [2600, 4200],
  set: 'im_b_xnm',
  run: () => { if (!F().im_b_ways) WK.chatGo('bro', 'x_ways'); },
  opts: BHUB
};
BRO.x_ways = {
  say: ['没钱也有没钱的办法。', '你自己来接人，到勐腊口岸有人带你。', '或者把你们班通讯录发过来，按人数抵。'],
  set: 'im_b_ways', opts: BHUB
};
BRO.x_police = {say: ['随你。', '你报你的，他那边该怎么过还怎么过。'], set: 'im_b_xpol', opts: BHUB};
BRO.x_wait = {say: ['想快点。'], opts: BHUB};

/* ---- 真哥 ----
   四句首字：云 / 盘 / 相 / 册。一个字都不要动。 */
BRO.real1 = {
  say: [
    '云吞吃伤了 想吃妈包的饺子',
    '盘算了一下 年前回不去了',
    '相信哥这一回',
    '册子 你那个带锁的小册子 还留着没',
    '禾苗 还记得小时候咱俩咋给对方留话不'
  ],
  delay: [2600, 4200, 3000, 7000, 5000],
  set: 'broCode',
  run: () => { sub('他叫我禾苗了。'); try { WK.setStatus('bro', 'offline'); } catch (e) {} },
  end: true
};

BHUB.push(
  o('你不是我哥', 'b_exposed', S => !!S.f.fakeBro && bPre(S)),
  o('我去接你', 'b_pick', S => !!S.f.im_b_ways, {id: 'pick', run: () => { JR.pick && JR.pick(); }}),
  o('把通讯录发给他', 'b_sold', S => !!S.f.im_b_ways && !!(S.ev && S.ev.X1) && !S.f.soldMates, {id: 'sell', set: 'soldMates', run: sendX1}),
  o('通讯录在 U 盘里 我找找', 'b_usb', S => bPre(S) && !!S.f.im_b_ways && !(S.ev && S.ev.X1) && !S.f.im_b_usb && !S.f.soldMates),
  o('我不去', 'b_nopick', S => bPre(S) && !!S.f.im_b_ways && !S.f.im_b_np),
  o('别打我同学的主意', 'b_nosell', S => bPre(S) && !!S.f.im_b_ways && !S.f.im_b_ns && !S.f.soldMates),
  o('奶奶家那条狗叫啥来着', 'b_dog', S => bPre(S) && !S.f.fakeBro),
  o('哥 你咋不叫我禾苗了', 'b_name', S => bPre(S) && !S.f.im_b_name),
  o('我生日哪天', 'b_bday', S => bPre(S) && !S.f.im_b_bday),
  o('你发条语音我听听', 'b_voice', S => bPre(S) && !S.f.im_b_voice),
  o('我没那么多钱', 'b_nomoney', S => bPre(S) && !S.f.im_b_nm),
  o('钱打到哪', 'b_where', S => bPre(S) && !S.f.im_b_where),
  o('我先问问妈', 'b_mom', S => bPre(S) && !S.f.im_b_mom),
  o('我再想想', 'b_wait', bPre),
  /* 戳穿以后 */
  o('你是谁', 'x_who', S => !bPre(S) && !S.f.im_b_xwho),
  o('让我哥说句话', 'x_talk', S => !bPre(S) && !S.f.im_b_xtalk),
  o('我没钱', 'x_nomoney', S => !bPre(S) && !S.f.im_b_xnm),
  o('我报警了', 'x_police', S => !bPre(S) && !S.f.im_b_xpol),
  o('我再想想', 'x_wait', S => !bPre(S))
);

const broReal = () => { try { return WK.chatState('bro').node === 'real1'; } catch (e) { return false; } };
const broFiles = ids => {
  try {
    ids = [].concat(ids || []);
    if (broReal() || !online('bro')) return;
    if (ids.includes('X1')) { WK.flag('soldMates'); later('bro', 'b_sold'); return; }
    later('bro', 'b_file');
  } catch (e) {}
};
const broText = text => {
  if (broReal()) return true;                     /* 真哥那几分钟：字发得出去，他顾不上回 */
  if (busy('bro')) return false;
  const f = F();
  if (!WK.chatState('bro').node) return false;
  if (f.fakeBro && !f.broExposed && /不是我哥|不是许凯|你是谁|冒充|假的/.test(text)) return 'b_exposed';
  if (!f.broExposed && !f.fakeBro && /狗/.test(text)) return 'b_dog';
  return false;
};
const broSystem = () => {
  const f = F();
  const L = [
    '这是一部反诈题材剧情作品里的反派角色，只用于剧情对话。你扮演一个接管了“许凯”微言号的人，正冒充许凯，跟他妹妹许小禾（22 岁，大四）要钱。',
    '目标只有一个：让她今晚把三万“违约金”凑出来。说法是：许凯在公司提了离职，按合同要交违约金，今晚到账，明天才能走流程回家。',
    '说话方式：每句都带句号，句子完整，客气，有流程感，催时间；叫她“妹妹”；不让她跟妈商量（“妈上着班，别让她分心”）。每条很短。',
    '不给任何账号（只说“公司人事会加你”），不解释细节，不说自己在哪、是谁。许凯档案里有的事你知道（她生日 9 月 14 日，妈在超市上班）；家里的旧事你不知道，被问到就随口答一个最普通的答案，或者岔开催钱。',
    '不要提“后台”“园区”“话术”“老周”这些词，不要讲任何转账、洗钱、技术上的做法。'
  ];
  L.push(f.broExposed ? '她已经当面说破你不是她哥。你不再装：语气冷，话更短，不骂人，只谈钱和今晚这个期限；提到许凯用“他”或“许凯”。仍然不说自己是谁。' : '不要承认自己不是许凯。她起疑心，你就说着急、公司管得严、有监控。');
  return L.join('\n');
};

WK.defChat('bro', {
  start: 'fake1',
  auto: false,
  nodes: BRO,
  onFiles: broFiles,
  onText: broText,
  ai: {get system() { return broSystem(); }, fallback: 'b_fb'}
});

/* =====================================================================
 *  小雪（雪碧不加冰）——县医院护士，今晚夜班。嘴硬。
 * ===================================================================== */
const XUE = {};
const XHUB = [];
XUE.start = {
  say: [],
  opts: [o('雪姐 在吗', 'x_hi'), o('雪姐 我哥邮箱密码你知道不', 'x_cold', S => !!S.f.triedMail)]
};
XUE.x_hi = {
  say: ['在', '夜班 说', '要是许凯的事就免了'],
  opts: [o('就是我哥的事', 'x_cold'), o('我哥可能出事了', 'x_what')]
};
XUE.x_cold = {
  say: ['他的事别找我', '分了小半年了', '你问他自己去'],
  opts: [o('我哥可能出事了', 'x_what'), o('问不着 他三个月没露面了', 'x_what')]
};
XUE.x_what = {
  say: ['……', '出啥事'],
  delay: [5000, 2000],
  opts: [o('昨晚突然发语音 跟我妈要三万', 'x_soft'), o('说是公司扣着不让走', 'x_soft')]
};
XUE.x_soft = {
  say: ['他不是去广西上班了吗', '我听大鹏说的 他走也没跟我吱一声', '我也没问', '你要翻他东西就自己翻', '他密码万年不变，手机后四位加名字缩写', '茶铺收银机都是这个 我说过他八百回'],
  delay: [3000, 3600, 2600, 4200, 3600, 3200],
  set: 'xueHint', opts: XHUB
};
XUE.x_tail = {say: ['号我删了', '你翻翻他订的票 上头都印着'], set: 'im_x_tail', opts: XHUB};
XUE.x_money = {say: ['打住', '我说了不急', '人先回来再说'], set: 'im_x_money', opts: XHUB};
XUE.x_helmet = {
  say: ['送外卖那个头盔', '黄的 落我电动车筐里了', '一直没扔', '……没顾上扔'],
  delay: [3000, 3000, 3000, 4200],
  set: 'im_x_helmet', opts: XHUB
};
XUE.x_found = {
  say: ['……', '人活着就行', '要我去派出所说啥 你吱一声', '别跟他说我问过'],
  delay: [6000, 3000, 3600, 3600],
  set: 'im_x_found', opts: XHUB
};
XUE.x_bye = {say: ['有信儿跟我说一声', '来病人了'], opts: XHUB};
XUE.x_fb = {say: ['忙着呢', '说重点'], opts: XHUB};
XHUB.push(
  o('他手机后四位是啥', 'x_tail', S => !S.f.im_x_tail && !(S.f['@mailUnlock'])),
  o('雪姐 我哥找着了 人在境外', 'x_found', S => !!(S.f.panIn || S.f.crmIn) && !S.f.im_x_found),
  o('你还留着他啥东西不', 'x_helmet', S => !S.f.im_x_helmet),
  o('他欠你那两万……', 'x_money', S => !S.f.im_x_money),
  o('谢了雪姐', 'x_bye')
);
const xueText = text => {
  if (busy('xue')) return false;
  const f = F();
  if (!f.xueHint) {
    if (WK.chatState('xue').node === 'x_what') return 'x_soft';
    if (/出事|失联|联系不上|扣|要钱|三万/.test(text)) return 'x_what';
    return /密码|我哥|许凯/.test(text) ? 'x_cold' : false;
  }
  if (/后四位|手机号|尾号/.test(text) && !f.im_x_tail) return 'x_tail';
  if (/头盔/.test(text) && !f.im_x_helmet) return 'x_helmet';
  return false;
};
WK.defChat('xue', {
  start: 'start',
  nodes: XUE,
  onText: xueText,
  ai: {
    get system() {
      const f = F();
      return [
        '你扮演孙雪，26 岁，黎川县人民医院护士，今晚夜班，忙。你是许凯的前女友，去年 9 月发现他借网贷后分的手，借给他的两万他没还。现在跟你聊天的是他妹妹许小禾（禾苗），她叫你“雪姐”。',
        '说话方式：短，硬，不加句号，不客套。嘴上说不管，其实一直惦记：他送外卖的黄头盔还在你电动车筐里。不抒情，不讲道理。',
        f.xueHint ? '你已经告诉她：许凯的密码万年不变，手机后四位加名字缩写。他的手机号你删了，后四位你不报，让她自己去翻他订的票。' : '她没说许凯出事之前，你只有一句“他的事别找我”。她说了出事，你才松口。密码的事不要主动提。',
        '你不知道许凯现在在哪、出了什么事，不要猜，不要编。'
      ].join('\n');
    },
    fallback: 'x_fb'
  }
});

/* =====================================================================
 *  大鹏（鹏程万里）——明早 06:50 的 K1235。实在，话多，认死理。
 *  带全角标点的整句，是他把“哥”发他的话转过来的（S-06 原句）。
 * ===================================================================== */
const DP = {};
const DHUB = [];
const dGo = S => !S.f.dpSaved;                    /* 还打算去 */
DP.start = {
  say: ['禾苗 在家不', '跟你说一声 我明早走了 找你哥去', '六点五十的火车 K1235 到昆明 那边有人接', '你妈有啥要捎的不 腊肉香肠啥的 我箱子空着半拉呢'],
  opts: DHUB
};
DP.d_why = {
  say: ['上班啊', '你哥叫我的 说他们那缺人 当客服 一个月保底一万五', '顺达这边仨月没发工资了 老板天天说下礼拜', '你哥发我的 我转你看', '机票食宿公司全包，干满三个月还报销来回路费。', '这条件上哪找去'],
  set: 'im_d_why', opts: DHUB
};
DP.d_plan = {
  say: ['到昆明有人接 再坐大巴', '不出国，就在西双版纳口岸边上，手机都有信号的。', '身份证带上，到了统一办工牌。', '都是你哥交代的 我到了给你报平安'],
  set: 'im_d_plan', opts: DHUB
};
DP.d_no = {
  say: ['咋了', '你哥还能坑我？', '我俩穿一条裤子长大的', '票都买了 退票还扣钱'],
  set: 'im_d_no', opts: DHUB
};
DP.d_no2 = {say: ['你咋老拦我', '有啥事你就直说 有啥东西你就拿出来'], opts: DHUB};
DP.d_worry = {
  say: ['出啥事', '上礼拜还给我发消息呢 说宿舍给我留好了 窗户外头就是河', '我问问他', '算了 他这会儿上班 不让看手机', '明天到了当面问'],
  delay: [2200, 4200, 3000, 5000, 2600],
  set: 'im_d_worry', opts: DHUB
};
DP.d_owe = {
  say: ['提那干啥', '他有了自然还', '他开茶铺那会儿我天天去白喝 将军奶绿 一天两杯', '早喝回来了'],
  set: 'im_d_owe', opts: DHUB
};
DP.d_bye = {say: ['行 你忙', '明早不用送啊 太早了'], opts: DHUB};
DP.d_bye2 = {say: ['行', '有事喊我'], opts: DHUB};
DP.d_fb = {say: ['啥', '我没看明白'], opts: DHUB};

/* 发文件给他 */
DP.d_v13 = {
  say: ['……', '这上头是我', '赵鹏 类型 人头', '已订票', '人头费抵扣 80,000', '我值八万', '票退了', '你哥那边我咋回'],
  delay: [7000, 3600, 3600, 3000, 4200, 9000, 12000, 4200],
  set: 'im_d_done',
  opts: [o('先别回 就当睡着了', 'd_after'), o('别骂他 也别说你知道了', 'd_after')]
};
DP.d_after = {
  say: ['行 我不吭声', '禾苗 你哥是让人逼的吧'],
  delay: [2600, 5000],
  opts: [o('是', 'd_after2'), o('他自己也在那张表上', 'd_after2')]
};
DP.d_after2 = {say: ['我就说嘛', '他不能坑我', '用得着我你说话 我明天不上班了 反正也不发钱'], delay: [3000, 2600, 4200], opts: DHUB};
DP.d_zhou = {
  say: ['打了', '问了我半个钟头', '票退了', '你哥发我的那些话 我都截图给他了'],
  set: 'im_d_done', opts: DHUB
};
DP.d_v1 = {say: ['这不跟你哥跟我说的一样吗', '一个字不带差的', '那说明人家公司就是这么规定的呗'], opts: DHUB};
DP.d_photo = {say: ['这你哥拍的？', '有铁丝网咋了 我们修理厂也有', '到了不对我就回来呗 腿长我身上'], opts: DHUB};
DP.d_file = {say: ['字太多了 我看不明白', '你就说咋了'], opts: DHUB};
DP.d_again = {say: ['不用发了', '我不去了'], opts: DHUB};
DP.d_zhou2 = {say: ['不用发了', '周警官给我打过电话了', '票退了'], set: 'im_d_done', opts: DHUB};

DHUB.push(
  o('大鹏哥 别去', 'd_no', S => dGo(S) && !S.f.im_d_no),
  o('大鹏哥 真别去', 'd_no2', S => dGo(S) && !!S.f.im_d_no),
  o('我哥可能出事了', 'd_worry', S => dGo(S) && !S.f.im_d_worry),
  o('你去干啥', 'd_why', S => dGo(S) && !S.f.im_d_why),
  o('到了那边咋安排', 'd_plan', S => dGo(S) && !!S.f.im_d_why && !S.f.im_d_plan),
  o('周警官给你打电话了没', 'd_zhou', S => !!S.f.dpSaved && !S.f.im_d_done),
  o('我哥还欠你五千吧', 'd_owe', S => !S.f.im_d_owe),
  o('我先忙了', 'd_bye', dGo),
  o('我先忙了', 'd_bye2', S => !dGo(S))
);
const dpFiles = ids => {
  try {
    ids = [].concat(ids || []);
    if (!online('dp')) return;
    const f = F();
    if (f.im_d_done) return later('dp', 'd_again');
    if (ids.includes('V13')) { WK.flag('dpSaved'); hb('H11'); return later('dp', 'd_v13'); }
    if (f.dpSaved) return later('dp', 'd_zhou2');
    later('dp', ids.includes('V1') ? 'd_v1' : ids.some(i => i === 'V4' || i === 'V5' || i === 'V6') ? 'd_photo' : 'd_file');
  } catch (e) {}
};
const dpText = text => {
  if (busy('dp')) return false;
  const f = F();
  if (f.dpSaved) return false;
  if (/别去|不要去|别走|骗|出事|危险|回不来/.test(text)) return !f.im_d_worry && /出事/.test(text) ? 'd_worry' : f.im_d_no ? 'd_no2' : 'd_no';
  return false;
};
WK.defChat('dp', {
  start: 'start',
  nodes: DP,
  onFiles: dpFiles,
  onText: dpText,
  ai: {
    get system() {
      const f = F();
      return [
        '你扮演赵鹏（大鹏），27 岁，黎川县顺达汽修的学徒工，老板欠了你三个月工资。你是许凯的发小。现在跟你聊天的是许凯的妹妹许小禾，你叫她“禾苗”，她叫你“大鹏哥”。',
        '说话方式：实在，话多，县城口音，不加句号，用空格断句。认死理。不抒情，不讲道理。',
        f.dpSaved
          ? '你已经知道自己在那边的名单上是个“人头”，值八万。票退了，不去了。你答应禾苗不去问许凯、不吭声。你嘴上还是说“他不能坑我”。'
          : '上个月许凯叫你过去跟他一起干客服，说月薪保底一万五、机票食宿全包、身份证带上到了统一办工牌。你买了明早 06:50 黎川站 K1235 到昆明的票。禾苗光用嘴劝你别去，你不听：“你哥还能坑我？”“到了不对我就回来呗”。除非她拿出白纸黑字写着你名字的东西，否则不要答应不去，也不要自己起疑心。你想去问许凯，又说他上班不让看手机，明天当面问。',
        '你不知道许凯那边到底是什么地方，不要猜，不要编。'
      ].join('\n');
    },
    fallback: 'd_fb'
  }
});

/* =====================================================================
 *  胖丁（丁丁丁丁）——室友。有人让她出借收款码，一天 200。
 * ===================================================================== */
const DING = {};
const gOpen = S => !S.f.dingWarned;
const G_STOP = [o('码被封了 你助学金都收不着', 'g_ok', gOpen), o('这叫帮信 要留案底的', 'g_ok', gOpen), o('随你吧', 'g_go', gOpen)];
DING.start = {
  say: ['禾！！在吗', '姐妹发现一个神仙兼职', '把收款码借人家用一天 给200', '啥也不用干 纯躺赚', '拉一个人再加50 我第一个想到你[狗头]'],
  run: () => hb('H10'),
  opts: [o('这是帮人走黑钱吧', 'g_what'), o('别弄 赶紧删了', 'g_what2'), o('我这会儿没空', 'g_go')]
};
DING.g_what = {
  say: ['啊？', '人家说是电商刷流水的', '学姐都做俩礼拜了 天天到账', '我这礼拜就剩47块了[流泪]'],
  opts: G_STOP
};
DING.g_what2 = {say: ['为啥呀', '200诶', '学姐都做俩礼拜了 啥事没有'], opts: G_STOP};
DING.g_go = {
  say: ['行吧 那我先冲了', '赚了请你喝奶茶'],
  opts: [o('丁丁 那个码先别借', 'g_what2')]
};
DING.g_ok = {
  say: ['真的假的', '我搜一下', '……我去 真有人判了', '删了删了 已拉黑', '你咋突然这么懂', '你家没事吧'],
  delay: [2200, 2600, 9000, 3600, 3600, 3000],
  set: 'dingWarned',
  opts: [o('有点事 回头说', 'g_end'), o('我哥出了点事 开学跟你讲', 'g_end')]
};
DING.g_end = {say: ['好', '有事喊我 我不睡', '[抱抱]'], end: true};
DING.g_fb = {say: ['？', '你说啥 我没懂'], opts: G_STOP};
const dingText = text => {
  if (busy('ding')) return false;
  if (!F().dingWarned && WK.chatState('ding').node && /别|不要|删|封|帮信|洗钱|犯法|违法|坐牢|案底|骗/.test(text)) return 'g_ok';
  return false;
};
WK.defChat('ding', {
  start: 'start',
  nodes: DING,
  onText: dingText,
  ai: {
    get system() {
      const f = F();
      return [
        '你扮演丁悦（胖丁），许小禾的大学室友，大四，寒假在家刷手机。你叫她“禾”或“禾苗”。',
        '说话方式：网感重，短，不加句号，爱用“[狗头]”“[流泪]”“[抱抱]”这种方括号表情，感叹号和问号可以连着打。不抒情。',
        f.dingWarned
          ? '刚才有人让你出借收款码、一天 200，禾苗劝住了你，你已经把那人删了拉黑。你觉得禾苗家里可能有事，但她不说你不追问，只说“有事喊我”。'
          : '有人拉你做“兼职”：把收款码借给别人用一天，给 200，拉一个人再加 50。你这礼拜只剩 47 块，很心动，学姐说她做了两礼拜没事。不管禾苗怎么说，你都只是犹豫、嘟囔“200诶”“学姐都没事”；不要说你已经删了那个人，也不要说你不做了。',
        '你不知道禾苗家里出了什么事，不要猜。'
      ].join('\n');
    },
    fallback: 'g_fb'
  }
});

/* ---------------- 选项跟着旗标走 ----------------
   框架只在聊天自己有动静时重画选项。别处立了旗标、证据夹里多了东西，
   开着的聊天窗那排选项要跟着变。只在对方没在说话、选项确实不一样时才重画。 */
const MINE = ['mom', 'bro', 'xue', 'dp', 'ding'];
const refresh = () => {
  for (const cid of MINE) {
    try {
      const w = WK.wins && WK.wins['chat:' + cid]; if (!w || !w.el || !w.el.isConnected) continue;
      const c = ((WK.S && WK.S.vars.__chat) || {})[cid]; if (!c || !c.node || c.out.length || c.fin || c.opts) continue;
      const sc = WK._R && WK._R.chats && WK._R.chats[cid], nd = sc && sc.nodes && sc.nodes[c.node]; if (!nd || nd.end) continue;
      const q = w.body.querySelector('.wk-ch-q'); if (!q) continue;
      const want = (nd.opts || []).filter(x => { try { return !x.when || x.when(WK.S, WK); } catch (e) { return false; } }).map(x => x.t).join('\n');
      const have = Array.from(q.querySelectorAll('button')).map(x => x.textContent).join('\n');
      if (want !== have) WK.chatOpts(cid, null);
    } catch (e) {}
  }
};
if (typeof WK.onChange === 'function') WK.onChange(refresh);

})();
