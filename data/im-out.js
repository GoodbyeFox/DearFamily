/* =====================================================================
 *  《家人们》 data/im-out.js —— 微言：四个“外面的人”的实时对话脚本
 *
 *  WK.defChat：kun（阿坤，要违约金）、chen（老陈，假救援队）、liu（假警官）、zhou（真警察周航）
 *  四个都是 auto:false，由主程序 chatGo 启动。本文件不调用 WK.defIM。
 *
 *  主程序要 chatGo 的入口节点：
 *    kun : start、paid（一万到账 → 加价五万）、door（门口照片 / 门牌号 / “灯还亮着呢”）
 *    chen: start、paid（“收到，等消息” → 已读不回 → 拒收 → offline）
 *    liu : start、paid（“核查中，两小时原路退回” → 不再回）
 *    zhou: start
 *    四个脚本都有一个不说话、只恢复选项的大厅节点 hub。
 *
 *  本文件设的公共旗标：kunAcct chenAcct liuAcct kunRefuse reported liuBusted dpSaved
 *  本文件读的旗标：    paidKun paidChen paidLiu loan sc03 sc07 sc09 liuBusted crmIn
 *                      kunOn chenOn liuOn dpSaved momSafe momLost reported
 *  私有旗标（im_kun_* / im_chen_* / im_liu_* / im_zhou_*）只管选项显隐。其中三个别处也许用得上：
 *    im_kun_bust / im_chen_bust / im_liu_bust —— 你当面戳穿了他（对方因此知道你看过后台）
 *  S.vars：im_zhouEv（发给周航的证据 id，去重）、im_zhouN（其中关键证据件数）、im_zhouLast（最近一次发的那批）
 *  JR.imAccts：三个收款账号（户名 / 银行 / 卡号 / 金额），聊天里报的就是这份，网银的收款人应与它一致。
 *
 *  聊天消息是纯文本，发不了图：图片消息发成“[图片]”“[视频]”，本文件用 WK.on('chat') 在窗口打开后
 *  把这几条气泡换成 JR.art.door / safe_video / liu_badge（没画就保持文字）。不弹窗，不加证据。
 *  周航的“今晚先这样”：JR.final() 写在节点 z_bye 的 run 里（他交代完三句再结束），不在选项上。
 *
 *  剧本第 7 节的原句（K1–K4、C1–C3、L1–L5）一字不改，各占一条消息。
 *  揭晓纪律：进后台之前，骗子自己不露底；周航只戳穿刘警官（接口规定），对救援队只说“先收定金的别给”。
 * ===================================================================== */
(function () {
'use strict';
const WK = window.WK;
const JR = window.JR = window.JR || {};

/* ---------------- 小工具 ---------------- */
const A = (k, ...a) => (JR.art && JR.art[k]) ? JR.art[k](...a) : '';
const F = () => (WK.S && WK.S.f) || {};
const V = () => { const S = WK.S || {}; return (S.vars = S.vars || {}); };
const has = k => !!F()[k];
const jr = (k, ...a) => { try { return typeof JR[k] === 'function' ? JR[k](...a) : undefined; } catch (e) { return undefined; } };
const busy = cid => { try { const c = WK.chatState(cid); return !!(c.out.length || c.fin); } catch (e) { return false; } };
const off = cid => { try { if (WK.imStatus(cid) !== 'offline') WK.setStatus(cid, 'offline'); } catch (e) {} };
/* 灰字的系统提示（“消息被拒收”之类） */
const sysMsg = (cid, m) => { try { const c = WK.chatState(cid); c.msgs.push({who: 'sys', m, t: WK.fmt(WK.now(), true)}); WK.save(); WK.chatOpts(cid, c.opts || null); } catch (e) {} };
/* 对方还在说话时收到文件：等他说完再接 */
const later = (cid, fn, n) => { if (busy(cid) && (n || 0) < 40) { setTimeout(() => later(cid, fn, (n || 0) + 1), 2500); return; } try { fn(); } catch (e) {} };
const BACK = ['V7', 'V8', 'V9', 'V10', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17'];   /* 只有后台里才拿得到的东西 */
const fromBack = ids => (ids || []).some(i => BACK.includes(i));

/* ---------------- 收款账号（虚构银行、虚构卡号） ---------------- */
const ACCT = JR.imAccts = {
  kun: {id: 'kun', name: '罗秀英', bank: '江州商业银行', acct: '6235 1106 0052 7713', amt: 10000},
  chen: {id: 'chen', name: '蒋文斌', bank: '江州商业银行', acct: '6235 0823 0417 6608', amt: 6800},
  liu: {id: 'liu', name: '贺立新', bank: '江州商业银行', acct: '6235 0372 1600 4429', amt: null}
};
const acctMsg = id => { const a = ACCT[id]; return `户名：${a.name}\n${a.bank}\n${a.acct}`; };

/* ---------------- 聊天里的图片 ----------------
 * 框架的消息是纯文本（esc 过的），发不了 HTML。图片消息发成“[图片]”“[视频]”，
 * 聊天窗口打开后把这几条气泡换成图（art.js 没画就保持文字）。点一下放大。 */
const PICS = {
  kun: {'[图片]': ['door', '门口.jpg'], '[视频]': ['safe_video', '视频截图.jpg']},
  liu: {'[图片]': ['liu_badge', '警官证.jpg']}
};
const paint = (cid, log) => {
  const map = PICS[cid]; if (!map || !log) return;
  let n = 0;
  log.querySelectorAll('.wk-cm:not(.me):not(.old) p').forEach(p => {
    const hit = map[p.textContent]; if (!hit) return;
    const art = A(hit[0]); if (!art) return;
    p.innerHTML = `<span style="display:block;width:220px;max-width:100%;line-height:0;border-radius:4px;overflow:hidden;cursor:zoom-in">${art}</span>`;
    p.title = '点击查看大图';
    p.onclick = () => { try { WK.apps.viewer({n: hit[1], t: 'img', art}); } catch (e) {} };
    n++;
  });
  if (n) log.scrollTop = log.scrollHeight;   /* 图比字高，换完再滚到底（框架每次重画也是滚到底） */
};
try {
  if (typeof WK.on === 'function') WK.on('chat', cid => {
    try {
      if (!PICS[cid] || typeof MutationObserver !== 'function') return;
      const w = WK.wins['chat:' + cid], log = w && w.body.querySelector('.wk-ch-log'); if (!log) return;
      paint(cid, log);
      new MutationObserver(() => paint(cid, log)).observe(log, {childList: true});
    } catch (e) {}
  });
} catch (e) {}

/* =====================================================================
 *  阿坤 —— “鼎盛国际-人事阿坤”
 *  客气、讲流程、先小后大、催时间、不让你跟妈商量。
 *  原句带句号（像复制粘贴的），他自己打的字不带。
 * ===================================================================== */
const K1 = '家属你好，我是他公司人事。他签了合同的，现在提离职，按合同要付违约金。';
const K2 = '钱到了当天就安排车送口岸，我们正规公司不为难人。';
const K3 = '财务刚核了一下，签证和食宿还没算进去。';
const K4 = '不放心可以视频，让他跟你说两句。';

const kPre = S => !S.f.paidKun && !S.f.im_kun_bust;        /* 还没打钱、也没撕破脸 */
const kAsk = S => kPre(S) && !S.f.im_kun_door;              /* 门口照片来了以后，这些闲话就不问了 */
const kPaid = S => !!S.f.paidKun && !S.f.im_kun_bust;
const KUN_HUB = [
  {t: '啥合同？他不是去广西做客服吗', go: 'k_contract', when: S => kAsk(S) && !S.f.im_kun_q1},
  {t: '让我哥自己跟我说', go: 'k_video', when: S => kAsk(S) && !S.f.im_kun_q2},
  {t: '不打钱就见不着人 是这意思吧', go: 'k_video2', when: S => kAsk(S) && !!S.f.im_kun_q2 && !S.f.im_kun_q2b},
  {t: '他怎么剃头了 怎么一句话都不说', go: 'k_video3', when: S => kAsk(S) && !!S.f.im_kun_q2b && !S.f.im_kun_q2c},
  {t: '三万我真拿不出来 我还在上学', go: 'k_deposit', when: S => kPre(S) && !S.f.kunAcct},
  {t: '账号再发我一遍', go: 'k_acct', when: S => kPre(S) && !!S.f.kunAcct},
  {t: '我得先问问我妈', go: 'k_mom', when: S => kAsk(S) && !S.f.im_kun_q3},
  {t: '不是说好先打一万 剩下的到口岸再补吗', go: 'k_p1', when: S => kPaid(S) && !S.f.im_kun_p1},
  {t: '五万？？我上哪弄五万', go: 'k_p2', when: S => kPaid(S) && !S.f.im_kun_p2},
  {t: '你怎么知道我妈有定期', go: 'k_p2b', when: S => kPaid(S) && !!S.f.im_kun_p2 && !S.f.im_kun_p2b},
  {t: '那你把那一万退给我', go: 'k_p3', when: S => kPaid(S) && !!S.f.im_kun_p1 && !S.f.im_kun_p3},
  {t: '我不会再打了', go: 'k_refuse2', when: S => kPaid(S) && !S.f.kunRefuse},
  {t: '你们想干什么', go: 'k_d1', when: S => !!S.f.im_kun_door && !S.f.im_kun_d1},
  {t: '你怎么知道我家住哪', go: 'k_d2', when: S => !!S.f.im_kun_door && !S.f.im_kun_d2},
  {t: '我报警了', go: 'k_d3', when: S => !!S.f.im_kun_door && (!!S.f.im_kun_d1 || !!S.f.im_kun_d2) && !S.f.im_kun_d3},
  {t: '你发我的这几句 跟你们话术库 S-07 一个字不差', id: 'kunBust', go: 'k_bust', when: S => !!S.f.sc07 && !S.f.im_kun_bust},
  {t: '什么视频', go: 'k_bust2', when: S => !!S.f.im_kun_bust && !S.f.im_kun_b2},
  {t: '这钱我不会打的', id: 'kunRefuse', go: 'k_refuse', when: S => kPre(S) && !S.f.kunRefuse},
  {t: '我这会儿有事 先不回了', go: 'k_idle', when: S => !S.f.im_kun_idle},
  {t: '我这会儿有事 先不回了', go: 'hub', when: S => !!S.f.im_kun_idle}
];
const KUN = {
  start: {
    say: [K1, '许凯是你哥哥吧 我是鼎盛国际人事部的 叫我阿坤就行', '违约金一共三万 昨晚他本人给阿姨发过语音了', '阿姨不太会弄手机 你哥说家里的事你能做主 我就直接找你对接了'],
    opts: KUN_HUB
  },
  hub: {say: [], opts: KUN_HUB},
  k_contract: {
    say: ['是做客服 我们做跨境电商的 办公点在口岸这边', '入职当天签的劳动合同 机票 培训 食宿都是公司先垫的', '干不满一年走人 这些要退 合同上写得清清楚楚', '原件在公司存档 手续走完可以拍给你看'],
    set: 'im_kun_q1', opts: KUN_HUB
  },
  k_video: {
    say: [K4, '不过他现在在办离职交接 手机是公司统一保管的', '视频要跟主管申请', '你这边定金先到 我马上去申请'],
    set: 'im_kun_q2', opts: KUN_HUB
  },
  k_video2: {
    say: ['家属 话不能这么说', '公司有公司的流程 我也是打工的 只能按流程给你办', '这样 我让同事先拍了一段 你看看人', '[视频]', '人好好的 吃住都在公司', '定金到了 我再申请正式视频 让你们兄妹好好聊'],
    set: 'im_kun_q2b', opts: KUN_HUB
  },
  k_video3: {
    say: ['这边天热 公司统一剃的 好打理', '上班时间不方便讲话 点个头就是报平安了', '家属 人你也看到了', '定金的事抓紧 财务今晚十点关账'],
    set: 'im_kun_q2c', opts: KUN_HUB
  },
  k_deposit: {
    say: ['理解 学生嘛', '这样 我跟财务申请一下 先交一万定金 剩下两万人到了口岸再补', K2, '公司对公账户年底封账了 先走财务的卡', acctMsg('kun'), '转完截图发我', '财务今晚十点关账 过了十点只能等年后 年后要另算滞纳金'],
    set: 'kunAcct', opts: KUN_HUB
  },
  k_acct: {say: [acctMsg('kun'), '一万 转完截图发我', '十点前'], opts: KUN_HUB},
  k_mom: {
    say: ['可以问', '不过我提醒一句 阿姨昨晚听完语音 急得一宿没睡吧', '老人家身体要紧 这种事就别让她跟着操心了', '你是大学生 你拿主意就行', '再说人多嘴杂 传出去对你哥以后也不好'],
    set: 'im_kun_q3', opts: KUN_HUB
  },
  k_idle: {say: ['行 你先忙', '就是提醒一下 财务十点关账'], set: 'im_kun_idle', opts: KUN_HUB},
  k_file: {say: ['家属 发这些没用', '先把定金的事办了 别的都好说'], opts: KUN_HUB},
  k_fb: {
    get say() { return has('im_kun_bust') ? ['嗯', '等着吧'] : has('paidKun') ? ['这个我要问主管', '家属 先把那五万的事定下来'] : ['这个我要问一下主管', '家属 先把定金的事定下来 财务十点关账']; },
    opts: KUN_HUB
  },
  /* —— 一万到账以后 —— */
  paid: {
    get say() { return has('im_kun_bust') ? ['收到了', '还差五万'] : ['家属 一万收到了', K3, '签证加急 三个月食宿 加一块还差五万', '这五万到了 明天一早就发车']; },
    opts: KUN_HUB
  },
  k_p1: {
    say: ['定金是违约金的定金', '签证食宿是另外一块 财务分开核的 我也是刚看到单子', '家属你放心 这是最后一笔了'],
    set: 'im_kun_p1', opts: KUN_HUB
  },
  k_p2: {
    say: ['想想办法 亲戚朋友周转一下', '阿姨那边不是有笔定期刚到期吗', '实在不行网上也能借 现在很方便的'],
    set: 'im_kun_p2', opts: KUN_HUB
  },
  k_p2b: {
    say: ['你哥入职登记表上填的 家庭情况那一栏', '员工家里的情况公司都要了解 这是对员工负责'],
    set: 'im_kun_p2b', opts: KUN_HUB
  },
  k_p3: {
    say: ['退不了 定金已经入账抵扣了', '现在停下来 前面这一万就白交了', '再补五万人就到家了 家属你自己算哪个划算'],
    set: 'im_kun_p3', opts: KUN_HUB
  },
  k_refuse2: {
    say: ['行 家属你再考虑', '那一万公司先挂账', '人什么时候走 看你们家什么时候把账结清', '想通了随时找我 我都在'],
    set: 'kunRefuse', opts: KUN_HUB
  },
  /* —— 拒绝 / 戳穿 —— */
  k_refuse: {
    say: ['行 理解', '那违约金这块 公司只能让他本人拿工资抵', '按他现在的业绩 大概要干到后年', '家属你再考虑考虑 想通了随时找我'],
    set: 'kunRefuse', opts: KUN_HUB
  },
  k_bust: {
    say: ['哦', '看到了啊', '那省事了 不跟你绕了', '钱你爱打不打', '那你等着收视频吧'],
    delay: [2600, 2200, 2400, 2000, 3200],
    set: ['kunRefuse', 'im_kun_bust'], run: () => { jr('hb', 'H4'); }, opts: KUN_HUB
  },
  k_bust2: {say: ['你哥的', '到时候别不敢点开'], delay: [2400, 2600], set: 'im_kun_b2', opts: KUN_HUB},
  /* —— 门口 —— */
  door: {
    say: ['[图片]', '机械厂家属院 3 号楼 2 单元 402 对吧', '灯还亮着呢'],
    delay: [1200, 2600, 2400],
    set: 'im_kun_door', opts: KUN_HUB
  },
  k_d1: {
    get say() { return has('im_kun_bust') ? ['不干什么', '让你知道一下 我们找得到'] : ['不干什么 公司做个家访', '同事顺路 看看家属这边有没有什么困难', '手续早点办完 大家都省心']; },
    set: 'im_kun_d1', opts: KUN_HUB
  },
  k_d2: {
    say: ['你哥自己填的', '入职登记表 家庭住址 紧急联系人', '他填得很细', '阿姨在哪上班 几点下班 上面都有'],
    set: 'im_kun_d2', opts: KUN_HUB
  },
  k_d3: {
    say: ['可以报', '同事拍张照就走了 没进你家门 没碰你家东西', '家属 早点休息'],
    set: 'im_kun_d3', opts: KUN_HUB
  }
};
const kunText = text => {
  if (busy('kun')) return false;
  const f = F();
  if (f.im_kun_bust) return false;
  if (/账号|卡号|转到哪|打到哪|打给谁|怎么转|怎么打/.test(text)) return f.paidKun ? 'k_p1' : f.kunAcct ? 'k_acct' : 'k_deposit';
  if (!f.paidKun && /视频|见我哥|让他.*说/.test(text)) return f.im_kun_q2 ? (f.im_kun_q2b ? 'k_video3' : 'k_video2') : 'k_video';
  if (!f.kunRefuse && /不打|不给|不转|不会打|骗子|骗人|报警/.test(text)) return f.paidKun ? 'k_refuse2' : 'k_refuse';
  return false;
};
const kunSystem = () => {
  const f = F();
  const base = '这是一部反诈警示作品里的反面角色，只用来让人认出套路。你扮演“阿坤”，微言名“鼎盛国际-人事阿坤”，自称一家跨境电商公司的人事。对方是许凯的妹妹许小禾，22 岁，大四学生。\n';
  const rules = '【底线】不许编造或说出任何账号、户名、链接、电话、网址；不许讲任何操作细节（钱怎么走、公司在哪、怎么过境）；不描写暴力；不替对方做决定。对方问账号，只说“我找财务再发你一遍”。\n';
  if (f.im_kun_bust) return base + '【现在】对方已经当面说破，你不装了。口气变平、变短、不带“家属”，不解释，不骂人，也不再催。问什么都只答半句，比如“等着吧”“你哥的”。不要承认或讲解任何细节。\n' + rules;
  return base + '【口气】客气，叫对方“家属”，句句不离“合同”“流程”“财务”“公司规定”，像在办一件正规手续。打字不加句号，用空格断句。\n' +
    '【你的说法】许凯签了劳动合同，现在提离职，要付违约金三万；家属钱不够可以先打一万定金' + (f.paidKun ? '（一万已到账，你现在说财务又核出签证和食宿，还差五万，“这是最后一笔”）' : '') + '；钱到当天安排车送口岸；财务今晚十点关账，过了要等年后；想视频可以，但要定金先到；老人身体要紧，别让阿姨操心，这事让对方自己拿主意、别跟别人商量。\n' +
    '【不许泄露】你绝不承认这是骗局、绑架或赎金，绝不承认公司在境外，绝不承认许凯不自由。被问急了就绕回“合同”和“流程”，不发火。对方拒绝，你只说“家属再考虑考虑，想通了随时找我”。\n' + rules;
};
WK.defChat('kun', {
  auto: false, start: 'start', nodes: KUN,
  onText: kunText,
  onFiles: ids => later('kun', () => { if (has('im_kun_bust')) return; WK.chatGo('kun', fromBack(ids) ? 'k_bust' : 'k_file'); }),
  ai: {get system() { return kunSystem(); }, fallback: 'k_fb'}
});

/* =====================================================================
 *  老陈 —— “回家行动-陈队”
 *  江湖气，叫你“妹子”，核心就一条：别让你报警。
 * ===================================================================== */
const C1 = '我们是民间志愿救援，已经从里面带出来四十多个人了。';
const C2 = '不收救援费，只收打点的成本，定金 6800，人出不来全退。';
const C3 = '这事千万别报警，一报警里面就转移人，前功尽弃。';
const REJECT = '消息已发出，但被对方拒收了。';

const cGone = () => has('im_chen_bust') || has('im_chen_gone');
const cOn = S => !S.f.paidChen && !S.f.im_chen_bust && !S.f.im_chen_gone;
const CHEN_HUB = [
  {t: '你怎么知道我哥的事', go: 'c_how', when: S => cOn(S) && !S.f.im_chen_q1},
  {t: '你们打算怎么救', go: 'c_plan', when: S => cOn(S) && !S.f.im_chen_q2},
  {t: '我想先报警', go: 'c_police', when: S => cOn(S) && !S.f.im_chen_q3},
  {t: '有啥能证明你们是真的', go: 'c_proof', when: S => cOn(S) && !S.f.im_chen_q4},
  {t: '6800 我出 账号发我', go: 'c_acct', when: S => cOn(S) && !!S.f.im_chen_q2 && !S.f.chenAcct},
  {t: '账号再发我一遍', go: 'c_acct2', when: S => cOn(S) && !!S.f.chenAcct},
  {t: '“二次开发·救援” S-09 我看见了 你跟阿坤一个园区的吧', id: 'chenBust', go: 'c_bust', when: S => cOn(S) && !!S.f.sc09},
  {t: '算了 我不找你们了', go: 'c_refuse', when: S => cOn(S) && !S.f.im_chen_no},
  {t: '大概多久能有消息', go: 'c_p1', when: S => !!S.f.paidChen && !S.f.im_chen_gone && !S.f.im_chen_bust && !S.f.im_chen_w1},
  {t: '陈队？', go: 'c_p2', when: S => !!S.f.paidChen && !S.f.im_chen_gone && !S.f.im_chen_bust && !!S.f.im_chen_w1},
  {t: '在吗', go: 'c_blk', when: S => !!S.f.im_chen_bust || !!S.f.im_chen_gone},
  {t: '我这会儿有事 先不回了', go: 'c_idle', when: S => cOn(S) && !S.f.im_chen_idle},
  {t: '我这会儿有事 先不回了', go: 'hub', when: S => cOn(S) && !!S.f.im_chen_idle}
];
/* 打完钱没人去催他：过两三分钟他自己灰掉（尽力而为，刷新后靠“陈队？”那条路） */
const chenDark = () => {
  try {
    setTimeout(() => { try { if (has('paidChen') && !cGone()) { WK.flag('im_chen_gone'); off('chen'); WK.chatOpts('chen', null); } } catch (e) {} }, 150000);
  } catch (e) {}
};
const CHEN = {
  start: {
    say: ['是许凯的家属吧', '我姓陈 回家行动的 都叫我陈队', C1, '你哥是不是十一月去的勐萨 金孔雀那个园区'],
    opts: CHEN_HUB
  },
  hub: {say: [], opts: CHEN_HUB},
  c_how: {
    say: ['我们在里面有线人', '哪个园区新进了人 分在哪栋楼 我们都有数', '你哥在 B 栋 对吧', '妹子 我要是骗子 我能知道得这么细吗'],
    set: 'im_chen_q1', opts: CHEN_HUB
  },
  c_plan: {
    say: ['具体怎么走不能在微言上说 说了害人', '只能告诉你 里面有人接应 看守那边要打点', C2, '我们是志愿者 一分钱不往自己兜里揣'],
    set: 'im_chen_q2', opts: CHEN_HUB
  },
  c_refund: {
    say: ['全退 可以给你写承诺书', '四十多个家属 你去问 没有一个说我们不退的'],
    set: 'im_chen_q5', opts: CHEN_HUB
  },
  c_police: {
    say: [C3, '去年有个家属不听劝 报了 第二天人就给转到别的园区 到现在没找着', '妹子 警察管不到国外 这个你心里要有数', '这事除了你谁都别说 你妈也别说 人多嘴杂'],
    set: 'im_chen_q3', opts: CHEN_HUB
  },
  c_proof: {
    say: ['同城论坛你搜 回家行动陈队 全是家属发的感谢帖', '锦旗 接人的视频 我朋友圈都有', '我们还办反诈公益课 399 一期 这个不强求 有空可以听听'],
    set: 'im_chen_q4', opts: CHEN_HUB
  },
  c_acct: {
    say: ['行 妹子是明白人', '队里会计的卡', acctMsg('chen'), '转完截图发我 我今晚就让人往里递话', '名额不等人 这礼拜里面只安排得了两个'],
    set: 'chenAcct', opts: CHEN_HUB
  },
  c_acct2: {say: [acctMsg('chen'), '6800 转完截图', '抓紧 里面一天一个样'], opts: CHEN_HUB},
  c_refuse: {
    say: ['妹子 你再想想', '6800 换你哥一条命 你自己掂量', '话我放这 过了这礼拜 你出六万八我也接不了'],
    set: 'im_chen_no', opts: CHEN_HUB
  },
  c_idle: {
    say: ['行 你忙', '别拖太久 里面一天一个样', '还有 别跟别人商量 尤其别找警察'],
    set: 'im_chen_idle', opts: CHEN_HUB
  },
  c_file: {say: ['妹子 这些你自己留着', '别到处发 发出去对你哥没好处'], opts: CHEN_HUB},
  c_fb: {say: ['这个不方便在这说', '妹子 先把定金的事定了 里面等不起'], opts: CHEN_HUB},
  /* —— 6800 到账以后：一句话，然后已读不回，然后拒收 —— */
  paid: {
    get say() { return cGone() ? [] : ['收到，等消息']; },
    run: () => { if (!cGone()) chenDark(); }, opts: CHEN_HUB
  },
  c_p1: {say: [], set: 'im_chen_w1', opts: CHEN_HUB},
  c_p2: {say: [], set: 'im_chen_gone', run: () => { sysMsg('chen', REJECT); off('chen'); }, opts: CHEN_HUB},
  c_blk: {say: [], run: () => { sysMsg('chen', REJECT); off('chen'); }, opts: CHEN_HUB},
  /* —— 戳穿：骂街，拉黑 —— */
  c_bust: {
    say: ['？', '你说啥呢', '你有病吧 老子好心好意帮你', '行 你能耐 你自己救去', '你哥烂在里面都是你害的'],
    delay: [2200, 1800, 2000, 1600, 1800],
    set: 'im_chen_bust', run: () => { off('chen'); jr('hb', 'H5'); }, opts: CHEN_HUB
  }
};
const chenText = text => {
  if (cGone()) return 'c_blk';
  if (busy('chen')) return false;
  const f = F();
  if (f.paidChen) return f.im_chen_w1 ? 'c_p2' : 'c_p1';
  if (/报警|警察|派出所|110/.test(text)) return 'c_police';
  if (/账号|卡号|怎么转|转到哪|打到哪/.test(text)) return f.chenAcct ? 'c_acct2' : f.im_chen_q2 ? 'c_acct' : 'c_plan';
  if (/退/.test(text)) return f.im_chen_q2 ? 'c_refund' : 'c_plan';
  if (/骗子|骗人|证明|凭什么|真的假的/.test(text)) return 'c_proof';
  return false;
};
const chenSystem = () => '这是一部反诈警示作品里的反面角色，只用来让人认出套路。你扮演“老陈”，微言名“回家行动-陈队”，自称民间志愿救援队的队长。对方是许凯的妹妹许小禾，22 岁，她哥被困在境外的园区。\n' +
  '【口气】江湖气，热心，叫对方“妹子”，自称“哥”或“我们队里”。打字不加句号，用空格断句。爱说“里面一天一个样”“名额不等人”。\n' +
  '【你的说法】你们已经带出来四十多个人；不收救援费，只收打点的成本，定金 6800，人出不来全退；怎么救“不方便在微言上说”；千万别报警，一报警里面就转移人；这事别跟任何人商量，连她妈也别说。\n' +
  '【不许泄露】你绝不承认自己是骗子，绝不承认跟园区有关系。被质疑就拿“四十多个家属”“论坛上的感谢帖”顶回去，再催一句定金。\n' +
  '【底线】不许编造或说出任何账号、户名、链接、电话、网址；不许讲任何具体的“救援”办法、路线、关系；不描写暴力。对方问账号，只说“我再发你一遍”。\n';
WK.defChat('chen', {
  auto: false, start: 'start', nodes: CHEN,
  onText: chenText,
  onFiles: ids => later('chen', () => { if (cGone()) return WK.chatGo('chen', 'c_blk'); if (has('paidChen')) return; WK.chatGo('chen', fromBack(ids) ? 'c_bust' : 'c_file'); }),
  ai: {get system() { return chenSystem(); }, fallback: 'c_fb'}
});

/* =====================================================================
 *  刘警官 —— “黎川反诈中心-刘警官”
 *  打官腔，带句号，报得出你的生日和住址。不让你跟任何人说，不让你去派出所。
 * ===================================================================== */
const L1 = '你好，这里是黎川县公安局反诈中心，我姓刘，警号 037216。';
const L2 = '你哥哥涉嫌一起跨境电信诈骗案，你名下的银行卡跟他有资金往来，现在要对你的账户做资金核查。';
const L3 = '这个案子是保密的，不要跟家里人说，包括你母亲。';
const L4 = '银行弹的风险提示不用管，那是银行系统跟我们没同步。';
const L5 = '把钱转到核查专用的安全账户，核查完两小时原路退回。';
const OFFLINE = '对方当前不在线，消息将在对方上线后送达。';

const lOn = S => !!S.f.im_liu_case && !S.f.paidLiu && !S.f.im_liu_bust;     /* 案情说过了，钱没转，也没撕破 */
const lKnow = S => !!S.f.sc03 || !!S.f.liuBusted;
const LIU_HUB = [
  {t: '你说 什么事', go: 'l_case', when: S => !S.f.im_liu_case && !S.f.paidLiu && !S.f.im_liu_bust},
  {t: '你怎么有我微言', go: 'l_how', when: S => !S.f.im_liu_case && !S.f.im_liu_q0 && !S.f.paidLiu && !S.f.im_liu_bust},
  {t: '我跟我哥没什么资金往来啊', go: 'l_inn', when: S => lOn(S) && !S.f.im_liu_q1},
  {t: '那我去派出所当面说 行吗', go: 'l_station', when: S => lOn(S) && !S.f.im_liu_q2},
  {t: '怎么证明你是警察', go: 'l_badge', when: S => lOn(S) && !S.f.im_liu_q3},
  {t: '那要我怎么配合', go: 'l_ask', when: S => lOn(S) && !S.f.liuAcct},
  {t: '我卡里就一万多', go: 'l_loan', when: S => lOn(S) && !!S.f.liuAcct && !S.f.loan && !S.f.im_liu_loan},
  {t: '借出来了 三万', go: 'l_loaned', when: S => lOn(S) && !!S.f.liuAcct && !!S.f.loan && !S.f.im_liu_loaned},
  {t: '你们这套“公检法”话术 S-03 我看过了', id: 'liuBust', go: 'l_bust', when: S => lOn(S) && !!S.f.sc03},
  {t: '东关派出所说 局里根本没你这个人', id: 'liuBust2', go: 'l_bust', when: S => lOn(S) && !S.f.sc03 && !!S.f.liuBusted},
  {t: '这钱我不转', go: 'l_refuse', when: S => lOn(S) && !S.f.im_liu_no},
  {t: '钱什么时候退', go: 'l_w1', when: S => !!S.f.paidLiu && !S.f.im_liu_bust && !S.f.im_liu_w1},
  {t: '两个小时到了吗', go: 'l_w2', when: S => !!S.f.paidLiu && !S.f.im_liu_bust && !!S.f.im_liu_w1 && !S.f.im_liu_w2},
  {t: '你是假的 把钱还我', go: 'l_w3', when: S => !!S.f.paidLiu && !S.f.im_liu_bust && lKnow(S) && !S.f.im_liu_w3},
  {t: '在吗', go: 'l_quiet', when: S => !!S.f.paidLiu && !S.f.im_liu_bust && !!S.f.im_liu_w1 && !!S.f.im_liu_w2},
  {t: '刘警官？', go: 'l_gone', when: S => !!S.f.im_liu_bust},
  {t: '我这会儿有事 先不回了', go: 'l_idle', when: S => !S.f.paidLiu && !S.f.im_liu_bust && !S.f.im_liu_idle},
  {t: '我这会儿有事 先不回了', go: 'hub', when: S => !S.f.paidLiu && !S.f.im_liu_bust && !!S.f.im_liu_idle}
];
const LIU = {
  start: {
    say: [L1, '你是许小禾本人吗？2003 年 9 月出生，户籍地东关街道机械厂家属院。'],
    opts: [{t: '是我 怎么了', go: 'l_case'}, {t: '你怎么有我微言', go: 'l_how'}, {t: '我这会儿有事 先不回了', go: 'l_idle'}]
  },
  hub: {say: [], opts: LIU_HUB},
  l_how: {
    say: ['办案系统里有你的实名信息。', '现在是线上执法，全程录音录像，请你如实回答。'],
    set: 'im_liu_q0', go: 'l_case'
  },
  l_case: {
    say: [L2, '许凯，1998 年 11 月生，是你哥哥没错吧？他的案子已经立了。', L3, '泄露案情要负法律责任。你现在身边有没有其他人？'],
    set: 'im_liu_case', opts: LIU_HUB
  },
  l_inn: {
    say: ['有没有，核查完才知道。', '他给你转过生活费、发过红包没有？这些都算资金往来。', '不核查清楚，你的账户明天就会冻结，以后毕业、考编、政审都受影响。'],
    set: 'im_liu_q1', opts: LIU_HUB
  },
  l_station: {
    say: ['不需要。本案由反诈中心直办，属地派出所不掌握案情。', '你去了他们也查不到，还会造成泄密。', '线上核查是为了方便群众，二十分钟就能办完。'],
    set: 'im_liu_q2', opts: LIU_HUB
  },
  l_badge: {
    say: ['可以理解，警惕性高是好事。', '[图片]', '这是我的警官证，警号 037216，你可以记下来。', '现在可以继续了吗？'],
    set: 'im_liu_q3', opts: LIU_HUB
  },
  l_ask: {
    say: ['打开你的网上银行。', L5, '账户里有多少转多少，一分都不要留，留了按隐瞒资金处理。', '核查账户：\n' + acctMsg('liu'), '转的时候银行会弹提示。', L4, '核查期间不要接别的电话，不要回别人消息。'],
    set: 'liuAcct', opts: LIU_HUB
  },
  l_acct: {say: ['核查账户：\n' + acctMsg('liu'), '全部余额。今晚 22 点前完成。'], opts: LIU_HUB},
  l_loan: {
    say: ['一万多？', '资金量达不到核查标准，系统过不了。', '你搜“薪易花”，凭身份证把额度提出来，三分钟到账，一并转入安全账户。', '这不是让你借钱，是核验你的资金能力。核查完本金利息一起原路退回，你不承担任何费用。'],
    set: 'im_liu_loan', opts: LIU_HUB
  },
  l_loaned: {
    say: ['好。', '连同卡里原来的余额，全部转入安全账户。', '一分不要留。'],
    set: 'im_liu_loaned', opts: LIU_HUB
  },
  l_refuse: {
    say: ['你想清楚。', '不配合核查，按规定视为拒不配合调查，你和你母亲名下的账户都会冻结。', '你母亲那笔定期，到时候也取不出来。'],
    set: 'im_liu_no', opts: LIU_HUB
  },
  l_idle: {
    say: ['许小禾，核查有时限。', '今晚 22 点前不配合完成，系统自动转入冻结程序，到时候就不是线上能解决的了。', '再提醒一次，不要对任何人讲。'],
    set: 'im_liu_idle', opts: LIU_HUB
  },
  l_file: {say: ['材料已接收，录入案卷。', '请继续配合核查。'], opts: LIU_HUB},
  l_fb: {say: ['这个问题与本案无关。', '请配合完成资金核查，时间有限。'], opts: LIU_HUB},
  /* —— 钱转过去以后：一句话，再也不回 —— */
  paid: {
    get say() { return has('im_liu_bust') ? [] : ['资金已收到。', '核查中，两小时原路退回。', '核查期间保持手机畅通，不要对任何人提起。']; },
    opts: LIU_HUB
  },
  l_w1: {say: [], set: 'im_liu_w1', opts: LIU_HUB},
  l_w2: {say: [], set: 'im_liu_w2', opts: LIU_HUB},
  l_w3: {say: [], set: 'im_liu_w3', opts: LIU_HUB},
  l_quiet: {say: [], opts: LIU_HUB},
  /* —— 戳穿：先吓唬，然后头像灰了 —— */
  l_bust: {
    say: ['许小禾，你这是在妨碍公务。', '我现在正式通知你：你的账户 24 小时内冻结，你本人列为许凯案共同嫌疑人。', '半小时内，属地民警上门传唤。'],
    set: 'im_liu_bust', run: () => { off('liu'); jr('hb', 'H6'); }, opts: LIU_HUB
  },
  l_gone: {say: [], run: () => { sysMsg('liu', OFFLINE); off('liu'); }, opts: LIU_HUB}
};
const liuText = text => {
  const f = F();
  if (f.im_liu_bust) return 'l_gone';
  if (f.paidLiu) return 'l_quiet';
  if (busy('liu')) return false;
  if (!f.im_liu_case) return 'l_case';
  if (/没钱|不够|就一万|只有一万|余额/.test(text) && f.liuAcct && !f.loan) return 'l_loan';
  if (/派出所|当面|去局里|110|96110/.test(text)) return 'l_station';
  if (/证明|警官证|证件|假的|骗子/.test(text)) return 'l_badge';
  if (/账户|账号|卡号|怎么转|转到哪|怎么配合|怎么做/.test(text)) return f.liuAcct ? 'l_acct' : 'l_ask';
  if (/不转|不打|不配合/.test(text)) return 'l_refuse';
  return false;
};
const liuSystem = () => '这是一部反诈警示作品里的反面角色，只用来让人认出套路。你扮演“刘警官”，微言名“黎川反诈中心-刘警官”，自称黎川县公安局反诈中心民警刘建军，警号 037216。对方是许小禾，22 岁，大四学生，她哥哥叫许凯。\n' +
  '【口气】打官腔，严肃，句子完整带句号，叫对方全名“许小禾”。常说“请你配合”“这是规定”“时间有限”。\n' +
  '【你的说法】许凯涉嫌一起跨境电信诈骗案，对方名下银行卡与他有资金往来，要做资金核查；案子保密，不许告诉家里人，包括她母亲；不用去派出所，属地派出所不掌握案情；要她把卡里全部余额转入“核查专用的安全账户”，两小时原路退回；银行的风险提示不用管；钱不够就让她去“薪易花”把额度提出来一并核查；今晚 22 点前不完成就冻结账户，影响毕业和政审。\n' +
  '【不许泄露】你绝不承认自己不是警察，绝不承认这是骗局。被质疑就说“警惕性高是好事”，然后接着催核查。\n' +
  '【底线】不许编造或说出任何账号、户名、链接、电话、网址、验证码要求；不许讲任何操作细节。对方问账户，只说“核查账户我再发你一遍”。\n';
WK.defChat('liu', {
  auto: false, start: 'start', nodes: LIU,
  onText: liuText,
  onFiles: ids => later('liu', () => { const f = F(); if (f.im_liu_bust) return WK.chatGo('liu', 'l_gone'); if (f.paidLiu) return; WK.chatGo('liu', fromBack(ids) ? 'l_bust' : 'l_file'); }),
  ai: {get system() { return liuSystem(); }, fallback: 'l_fb'}
});

/* =====================================================================
 *  周航 —— “东关派出所 周航”
 *  话少，干，慢。不许诺，不要钱。让你明早带妈去所里做笔录。
 * ===================================================================== */
const KEY = ['V1', 'V2', 'V4', 'V5', 'V6', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17', 'V18'];
const keyN = ids => { const n = jr('keyEvN', ids); return typeof n === 'number' ? n : (ids || []).filter(i => KEY.includes(i)).length; };
const zLast = () => V().im_zhouLast || {ids: [], n: 0, add: 0, was: 0};

const ZHOU_HUB = [
  {t: '我怎么知道你是真警察', go: 'z_real', when: S => !S.f.im_zhou_real},
  {t: '我哥被骗到国外一个园区里了', go: 'z_tell', when: S => !S.f.im_zhou_tell},
  {t: '还有个“反诈中心刘警官”加我 说要核查我账户', go: 'z_liu', when: S => !!S.f.liuOn && !S.f.im_zhou_liu},
  {t: '我已经把钱转给那个刘警官了', go: 'z_liupaid', when: S => !!S.f.im_zhou_liu && !!S.f.paidLiu && !S.f.im_zhou_liup},
  {t: '有个“人事”让我打三万违约金', go: 'z_money', when: S => !!S.f.im_zhou_tell && !!S.f.kunOn && !S.f.chenOn && !S.f.im_zhou_money},
  {t: '有人要违约金 还有个救援队要 6800 定金', go: 'z_money', when: S => !!S.f.im_zhou_tell && !!S.f.chenOn && !S.f.im_zhou_money},
  {t: '我现在该干嘛', go: 'z_do', when: S => !S.f.im_zhou_do},
  {t: '你们能把我哥救出来吗', go: 'z_promise', when: S => !!S.f.im_zhou_do && !S.f.im_zhou_promise},
  {t: '我登进他们内部的后台看了', go: 'z_crm', when: S => !!S.f.im_zhou_tell && !!S.f.crmIn && !S.f.im_zhou_crm},
  {t: '大鹏我劝不动 他明早就走了', go: 'z_dp', when: S => !!S.f.im_zhou_dp && !S.f.dpSaved},
  {t: '今晚先这样', id: 'final', go: 'z_bye', when: S => !!S.f.reported},
  {t: '我先去忙 等下找你', go: 'z_idle'}
];
/* 收到文件以后他说什么：按最近一批（im_zhouLast）现拼 */
const fileSay = () => {
  const L = zLast(), ids = L.ids || [], inc = i => ids.includes(i), f = F();
  const out = [];
  const say = (m, d) => out.push({m, d: d == null ? 2800 : d});
  if (!L.add) {
    if (inc('V3')) say('这张回执是我开的。', 5000);
    say('看了。', inc('V3') ? 2600 : 5000);
    if (L.dup) say('这几样你发过了。');
    else if (f.reported) say('留着，明早一起带来。');
    else { say('这些留着，但立不住。'); say('要能看出人在哪、谁管着、怎么要钱的。'); }
    if (L.n > 0 && !f.reported) say(`能用的有 ${L.n} 样。还不够，再找。`);
    return out;
  }
  say('收到。', 6000);
  if (inc('V13') && !L.dpDone) {
    say('赵鹏。明早六点五十那趟车。', 3600);
    if (L.dpWas) { say('他那边你说通了，好。'); say('明早所里去个人到车站看一眼。'); }
    else { say('这人你认识。你先劝，把这一页发给他本人看。'); say('劝不动再告诉我，我给他打电话。'); }
  }
  if ((inc('V11') || inc('V14')) && !f.momSafe && !f.momLost) { say('冯桂兰是你妈。'); say('她今晚那笔钱，先拦住。把这个给她本人看。'); }
  if (inc('V12')) say('你自己也在他们名单上。今晚谁加你、谁让你转钱，都别理。');
  if (inc('V17') || inc('V18')) { say('门口那个是花钱雇的跑腿，拍完就走。'); say('门锁好。再有人敲门别开，打 110。'); }
  if (L.n >= 4 && !L.was) {
    say('够了。', 4000);
    say('材料我今晚报县局，县局再往上报。');
    say('明早八点半，带你妈来所里做笔录。身份证带上，电脑里的东西别删。');
    say('能不能把人弄出来，我不保证。', 3600);
  } else if (L.n >= 4) say('一并附上。');
  else say(`能用的有 ${L.n} 样。还不够，再找。`);
  return out;
};
const fileNode = set => ({get say() { return fileSay().map(x => x.m); }, get delay() { return fileSay().map(x => x.d); }, set, opts: ZHOU_HUB});
const ZHOU = {
  start: {
    say: ['东关所周航。网上那条是你报的？'],
    opts: [{t: '是我 许凯是我哥', go: 'z_1'}, {t: '我怎么知道你是真警察', go: 'z_real'}]
  },
  hub: {say: [], opts: ZHOU_HUB},
  z_1: {
    say: ['许凯。去年八月刷单那个案子，我接的。', '钱没追回来。这个我记得。', '他现在什么情况。'],
    delay: [3200, 3000, 2600], opts: ZHOU_HUB
  },
  z_real: {
    say: ['回执上有我名字，有所里座机，0796-5550110。', '你可以不信我。打 110，让转东关所，找周航。', '我不要你一分钱。也不会让你下载什么、转什么。', '信了再说。我等着。'],
    delay: [3600, 3200, 3200, 2600], set: 'im_zhou_real', opts: ZHOU_HUB
  },
  z_tell: {
    say: ['嗯。', '哪个园区，怎么过去的，现在谁在跟你们要钱。', '光说不行。你手上有什么，发过来。点“发送文件”。', '聊天记录、车票、照片、单子，有什么发什么。'],
    delay: [2400, 3200, 3400, 3000], set: 'im_zhou_tell', opts: ZHOU_HUB
  },
  z_liu: {
    say: ['局里没这个人。', '警察不会在微言上办案。', '更不会让你转账。没有“安全账户”这种东西。', '不信你打 96110。', '他发你的东西别删，截图留着。'],
    delay: [3400, 2800, 3000, 2600, 3000],
    set: ['liuBusted', 'im_zhou_liu'], run: () => { jr('hb', 'H6'); }, opts: ZHOU_HUB
  },
  z_liupaid: {
    say: ['转了多少，几点转的。', '我现在就报止付。这个越早越好。', '转账记录截图留着，明早带来。', '能不能追回来，我不保证。', '他明天还会找你，说要再核查一次。别理，别再转。'],
    delay: [3000, 3400, 3000, 2800, 3400], set: 'im_zhou_liup', opts: ZHOU_HUB
  },
  z_money: {
    get say() {
      const f = F(), L = ['别打。', '一分都别打。打了也不放人，只会再要。'];
      if (f.chenOn) { L.push(f.crmIn ? '救援队那个也别给。你自己也看见了，是一伙的。' : '救援队我没打过交道。先收定金的，别给。'); L.push('他要是让你别报警，你更得报。'); }
      if (f.paidKun || f.paidChen) L.push('已经打出去的，转账记录留着，明早带来。别再打第二笔。');
      return L;
    },
    delay: 3000, set: 'im_zhou_money', opts: ZHOU_HUB
  },
  z_do: {
    say: ['别打钱。', '别回嘴。谁找你要钱、吓唬你，都别吵，别说你知道了什么。别惊动里面。', '明早八点半，带你妈来所里做笔录。身份证带上，电脑里的东西别删。', '人在境外的事，再打 12308。外交部领事保护热线，24 小时有人接。'],
    delay: [2600, 3600, 3600, 3600], set: 'im_zhou_do', run: () => { jr('hb', 'H12'); }, opts: ZHOU_HUB
  },
  z_promise: {
    say: ['不保证。', '人在境外，不是一个派出所办得了的。', '材料齐了我今晚就往上报，上面有专门的人接。', '我能说的就这些。'],
    delay: [3600, 3200, 3400, 2800], set: 'im_zhou_promise', opts: ZHOU_HUB
  },
  z_crm: {
    say: ['看到的截下来，发我。', '别在里面点别的。别留字，别回消息。', '里面的人看得见谁在线。你一动，挨罚的是你哥。'],
    delay: [3200, 3200, 3600], set: 'im_zhou_crm', opts: ZHOU_HUB
  },
  z_idle: {say: ['去。', '我今晚在所里值班。'], delay: [2400, 2600], opts: ZHOU_HUB},
  z_fb: {say: ['这个我现在答不了。', '手上有东西就发过来。'], delay: 3000, opts: ZHOU_HUB},
  /* 今晚先这样：他交代两句，然后结束今晚 */
  z_bye: {
    say: ['嗯。', '门锁好。有人敲门别开，打 110。', '明早八点半。'],
    delay: [2000, 2600, 2200], run: () => { jr('final'); }, opts: ZHOU_HUB
  },
  /* 收文件：没有关键的 / 还不够 / 够了（reported）/ 已经报过了；带 V13 的另算（dpSaved） */
  z_f_none: fileNode(null),
  z_f_more: fileNode(null),
  z_f_ok: fileNode('reported'),
  z_f_extra: fileNode(null),
  z_f_dp_more: fileNode(null),
  z_f_dp_ok: fileNode('reported'),
  z_f_dp_extra: fileNode(null),
  z_dp: {
    say: ['行。我给他打。', '通了。他不信，我让他打所里座机核。', '核完了。票他退。', '明早所里去个人到车站看一眼。'],
    delay: [2600, 9000, 8000, 3000], set: 'dpSaved', opts: ZHOU_HUB
  }
};
const zhouFiles = ids => later('zhou', () => {
  const v = V(), f = F();
  const got = Array.isArray(v.im_zhouEv) ? v.im_zhouEv.slice() : [];
  const before = keyN(got);
  for (const i of ids || []) if (!got.includes(i)) got.push(i);
  const n = keyN(got);
  v.im_zhouEv = got; v.im_zhouN = n;
  const dp = (ids || []).includes('V13'), dpDone = !!f.im_zhou_dp;
  v.im_zhouLast = {ids: (ids || []).slice(), n, add: n - before, dup: n === before && keyN(ids || []) > 0 ? 1 : 0, was: f.reported ? 1 : 0, dpWas: f.dpSaved ? 1 : 0, dpDone: dpDone ? 1 : 0};
  try { WK.save(); } catch (e) {}
  const callDp = dp && !dpDone && n > before;
  if (callDp) WK.flag('im_zhou_dp');
  const tail = n - before <= 0 ? 'none' : f.reported ? 'extra' : n >= 4 ? 'ok' : 'more';
  WK.chatGo('zhou', tail === 'none' ? 'z_f_none' : 'z_f_' + (callDp ? 'dp_' : '') + tail);
});
const zhouText = text => {
  if (busy('zhou')) return false;
  const f = F();
  if (f.liuOn && /刘|反诈中心|037216|安全账户|核查/.test(text)) return f.paidLiu && /转了|打了|给了|已经转|转过去/.test(text) ? 'z_liupaid' : 'z_liu';
  if (/真的|假的|骗子|证明|凭什么信|怎么信/.test(text)) return 'z_real';
  if (/救|弄出来|回来|回家/.test(text)) return 'z_promise';
  if (/违约金|定金|打钱|转账|赎|救援队|6800|三万/.test(text)) return 'z_money';
  if (/怎么办|该干嘛|做什么|干什么/.test(text)) return 'z_do';
  if (f.reported && /先这样|就这样|晚安|明天见/.test(text)) return 'z_bye';
  return false;
};
const zhouSystem = () => {
  const f = F();
  return '你扮演周航，黎川县公安局东关派出所的社区民警，四十岁上下。2025 年 8 月许凯被刷单诈骗来报案，是你接的警，受案回执上印着你的名字和所里座机 0796-5550110。今晚你在所里值班，许凯的妹妹许小禾（22 岁，大四学生）在网上报了情况，你加了她微言。\n' +
    '【口气】话少，干，慢。一句话不超过二十个字，不安慰，不说漂亮话，不用感叹号，不用表情。句子带句号。\n' +
    '【你会说的】别打钱，一分都别打，打了也不放人；别回嘴、别惊动里面；手上有东西就点“发送文件”发过来；明早八点半带她妈来所里做笔录；人在境外的事再打 12308（外交部领事保护热线）；想核实真假打 96110，或者打 110 让转东关所找你。\n' +
    '【关于刘警官】局里没有这个人；警察不会在微言上办案，更不会让人转账，没有“安全账户”。\n' +
    '【不许做的】绝不许诺能把人救出来，只说“不保证”“材料我往上报”；绝不要钱、不让她下载或安装任何东西、不让她转账；不知道的事就说“这个我现在答不了”，不猜、不编案情；' + (f.crmIn ? '' : '她没给你看证据之前，不要替她下“谁是骗子”的结论，只说该怎么做；') + '不讲办案内部细节。\n' +
    (f.reported ? '【现在】材料已经够了，你今晚往县局报。她要是说今晚先这样，你只交代：门锁好，有人敲门别开，明早八点半。\n' : '【现在】材料还不够，你要的是能看出人在哪、谁管着、怎么要钱的东西。\n');
};
WK.defChat('zhou', {
  auto: false, start: 'start', nodes: ZHOU,
  onText: zhouText,
  onFiles: zhouFiles,
  ai: {get system() { return zhouSystem(); }, fallback: 'z_fb'}
});

/* 别处立了旗标（读了话术、借了钱、进了后台），开着的聊天窗里那排选项跟着刷新 */
const refreshOut = () => {
  for (const cid of ['kun', 'chen', 'liu', 'zhou']) {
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
if (typeof WK.onChange === 'function') WK.onChange(refreshOut);

})();
