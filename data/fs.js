/* 《家人们》文件系统
   C:\Users\xujia\Desktop（桌面）、Documents、C:\Windows\Media\后来（结局回放）、E:（禾苗的 U 盘）、回收站 JR.bin
   依赖：WK.defFS、JR.art（可缺省）。主程序接：GAME.paths = JR.paths; GAME.bin = JR.bin;
   旗标：broDir（“凯的东西”解锁）。证据：V1 V2 V3（凯的东西）、X1（E:\汉语言2班通讯录.xlsx）。
   揭晓纪律：这里没有任何一份东西直说老周/刘警官/老陈/要钱的“哥”是谁。《老周说的.txt》只是妈的笔记。
   注意：正文用 T`...`（String.raw），里面不能出现反引号和 ${ 。 */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const T = String.raw;
const USER = 'C:\\Users\\xujia';
const DESK = USER + '\\Desktop';
const KAI = DESK + '\\凯的东西';
JR.paths = { desktop: DESK, docs: USER + '\\Documents' };

/* ---------- 小工具 ---------- */
const A = (k, ...a) => { try { return (JR.art && typeof JR.art[k] === 'function') ? (JR.art[k](...a) || '') : ''; } catch (e) { return ''; } };
const M = (created, modified, x) => Object.assign({ created, modified: modified || created }, x || {});
const dir = (n, kids, x) => Object.assign({ n, t: 'dir', kids }, x || {});
const txt = (n, text, meta, x) => Object.assign({ n, t: 'txt', text: text.replace(/^\n/, ''), meta }, x || {});
const xls = (n, sheet, rows, meta, x) => Object.assign({ n, t: 'xls', sheet, rows, meta }, x || {});
/* 图片：art 做成取值器，组装文件系统时才调 JR.art（art.js 晚加载也不怕） */
const img = (n, key, caption, meta, x) => {
  const o = Object.assign({ n, t: 'img', caption, meta }, x || {});
  Object.defineProperty(o, 'art', { enumerable: true, configurable: true, get: () => A(key) });
  return o;
};
/* 存证按钮（html 窗口没有菜单栏，按钮放在页面里；右键菜单里也有） */
const EVB = ev => ev ? '<button data-ev="' + ev.id + '" data-evt="' + ev.title + '" style="font:12px/1 system-ui,\'Microsoft YaHei\',sans-serif;padding:5px 12px;border:1px solid #c9ced6;border-radius:4px;background:#fff;color:#222;cursor:pointer">存证</button>' : '';
/* 仿 PDF 阅读器：灰底白纸，顶上一条工具栏 */
const pdf = (n, inner, meta, x) => {
  const ev = x && x.ev;
  const html = '<div style="background:#525659;min-height:100%;box-sizing:border-box;padding:0 0 18px">'
    + '<div style="position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:#323639;color:#e8eaed;font:12px/1 system-ui,\'Microsoft YaHei\',sans-serif;padding:7px 12px"><span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + n + '</span><span>1 / 1</span>' + EVB(ev) + '</div>'
    + '<div style="background:#fff;max-width:640px;margin:16px auto 0;padding:clamp(18px,5vw,38px) clamp(14px,6vw,44px);box-sizing:border-box;font:14px/1.8 \'Microsoft YaHei\',\'PingFang SC\',\'Noto Sans SC\',sans-serif;color:#1b1b1b;box-shadow:0 2px 12px rgba(0,0,0,.4)">' + inner + '</div></div>';
  return Object.assign({ n, t: 'html', html, w: 760, h: 620, ic: 'pdf', typeName: 'PDF 文档', meta }, x || {});
};
const TBL = 'border-collapse:collapse;width:100%;font-size:13px;line-height:1.6;margin:8px 0';
const TD = 'border:1px solid #888;padding:5px 8px;vertical-align:top';
const TH = TD + ';background:#f1f3f5;white-space:nowrap;font-weight:400;color:#444;text-align:left';
const kv = rows => '<table style="' + TBL + '">' + rows.map(r => '<tr><th style="' + TH + ';width:92px">' + r[0] + '</th><td style="' + TD + '">' + r[1] + '</td></tr>').join('') + '</table>';
/* 红章 */
const STAMP = (id, ring, mid) => '<svg viewBox="0 0 120 120" width="118" height="118" style="display:block;opacity:.82;transform:rotate(-7deg)"><defs><path id="' + id + '" d="M27 88 A43 43 0 1 1 93 88"/></defs><circle cx="60" cy="60" r="55" fill="none" stroke="#c8281e" stroke-width="3"/><text font-size="11.5" fill="#c8281e" font-family="SimSun,\'Songti SC\',serif" letter-spacing="3"><textPath href="#' + id + '" startOffset="50%" text-anchor="middle">' + ring + '</textPath></text><path d="M60 40l5.3 16.2h17L68.5 66l5.3 16.2L60 72.2 46.2 82.2 51.5 66 37.7 56.2h17z" fill="#c8281e"/><text x="60" y="101" text-anchor="middle" font-size="10.5" fill="#c8281e" font-family="SimSun,\'Songti SC\',serif">' + mid + '</text></svg>';
/* 手机截图外框 */
const PHONE = (bar, inner) => '<div style="background:#1d1f23;padding:16px 0;min-height:100%;box-sizing:border-box"><div style="width:330px;max-width:92%;margin:0 auto;background:#ededed;border-radius:18px;overflow:hidden;font:13px/1.55 system-ui,\'PingFang SC\',\'Microsoft YaHei\',sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.5)"><div style="display:flex;justify-content:space-between;padding:6px 14px 0;font-size:11px;color:#555"><span>23:52</span><span>4G　37%</span></div><div style="text-align:center;padding:6px 0 8px;font-weight:600;border-bottom:1px solid #dcdcdc">' + bar + '</div><div style="padding:10px 10px 14px">' + inner + '</div></div></div>';
const L_ = s => '<div style="display:flex;margin:7px 0"><div style="max-width:78%;background:#fff;border-radius:6px;padding:6px 9px">' + s + '</div></div>';
const R_ = s => '<div style="display:flex;justify-content:flex-end;margin:7px 0"><div style="max-width:78%;background:#95ec69;border-radius:6px;padding:6px 9px">' + s + '</div></div>';
const C_ = s => '<div style="text-align:center;color:#999;font-size:11px;margin:8px 0">' + s + '</div>';

/* =====================================================================
   桌面\凯的东西（带锁）
   ===================================================================== */

/* V1 —— S-06 的三句原话都在里面，一个字不能动 */
const MEI_LOG = T`
微言聊天记录
凯  与  梅姐｜海外直聘（诚信第一）
导出时间：2025-11-01 23:52
========================================

—— 2025-10-13 ——

21:14  梅姐｜海外直聘（诚信第一）
你好，黎川同城群里看到你问有没有来钱快点的活，方便聊两句吗

21:15  凯
你说

21:15  梅姐｜海外直聘（诚信第一）
勐萨特区电商客服专员，打字聊天就行，不看学历不看经验。底薪 8000 加提成，月入 15000–30000，老员工都拿两三万。

21:17  凯
这么高
不会是那种吧 哈哈哈

21:17  梅姐｜海外直聘（诚信第一）
哪种[捂脸] 正规跨境电商，有营业执照的。你搜“金孔雀科技园”，当地政府招商引进的。

21:20  凯
勐萨在哪

21:20  梅姐｜海外直聘（诚信第一）
云南那边，挨着西双版纳。

21:21  凯
是不是出国
出国我不去

21:22  梅姐｜海外直聘（诚信第一）
不出国，就在西双版纳口岸边上，手机都有信号的。

21:22  梅姐｜海外直聘（诚信第一）
特区嘛，政策好工资才高，跟深圳一个道理。

21:30  凯
我考虑下

—— 2025-10-16 ——

10:02  梅姐｜海外直聘（诚信第一）
小许考虑得怎么样啦？这批月底统一走，还剩 2 个名额。

13:41  凯
在送单 晚点说

22:05  凯
要不要办护照

22:06  梅姐｜海外直聘（诚信第一）
不用办。又不出国办什么护照，白花两百块钱。

22:06  梅姐｜海外直聘（诚信第一）
身份证带上，到了统一办工牌。

22:08  凯
路费多少 我现在手头紧

22:08  梅姐｜海外直聘（诚信第一）
机票食宿公司全包，干满三个月还报销来回路费。

22:09  梅姐｜海外直聘（诚信第一）
你们那没机场，先坐火车到昆明，票我这边订，你一分钱不用掏。

22:15  凯
我搜了下
网上有人说勐萨那边是骗人的

22:16  梅姐｜海外直聘（诚信第一）
理解，现在骗子是多。网上那些都是干不下去被辞退的人发的。我们先上岗后签合同，不收押金不收培训费。骗子图你钱，我们图你什么呀[偷笑]

22:17  梅姐｜海外直聘（诚信第一）
这事你先别到处问，名额就这几个，问来问去让别人顶了。家里老人也别说太细，一听去外地就瞎操心。

22:31  凯
干不下去能走不

22:31  梅姐｜海外直聘（诚信第一）
随时能走，来去自由。

—— 2025-10-21 ——

23:48  凯
姐 你们发工资准时不
我有笔钱每个月8号要还

23:50  梅姐｜海外直聘（诚信第一）
每月 5 号发，打卡上。你 11 月初到，12 月 5 号拿第一个月的。急用的话入职可以先预支 3000。

23:51  凯
那行
我去

23:51  梅姐｜海外直聘（诚信第一）
[握手] 身份证正反面拍给我，订票用。

23:55  凯
[图片]
[图片]

—— 2025-10-28 ——

16:20  梅姐｜海外直聘（诚信第一）
票订好了。11 月 2 号早上 6:50 黎川站，K1235 到昆明，3 号坐大巴到勐腊。入职须知发你邮箱了。

16:20  梅姐｜海外直聘（诚信第一）
[文件] 行程单.pdf

16:21  梅姐｜海外直聘（诚信第一）
有靠谱的朋友也可以介绍，介绍一个入职满月奖你 2000。

16:44  凯
收到
先我自己去看看

—— 2025-11-01 ——

22:58  凯
明天走了
真的不出国吧

22:59  梅姐｜海外直聘（诚信第一）
放心啦弟弟，姐干这行六年了，诚信第一。到昆明给我发个消息。

23:02  凯
行
`;

/* V2 —— 乘客手机尾号 7731 */
const EV_V2 = { id: 'V2', title: '哥的行程单（昆明—勐腊）' };
const TRIP = pdf('行程单.pdf',
  '<div style="font-size:12px;color:#777;border-bottom:2px solid #d9480f;padding-bottom:6px;margin-bottom:14px">海外直聘 · 入职人员出行安排</div>'
  + '<h2 style="font-size:20px;margin:0 0 12px;text-align:center">行程单</h2>'
  + kv([['姓名', '许凯'], ['手机', '138****7731'], ['证件', '居民身份证（照片已登记）'], ['应聘岗位', '客服专员'], ['报到地点', '勐萨特区（口岸边上，到勐腊后统一乘车前往）']])
  + '<table style="' + TBL + '"><tr><th style="' + TH + '">日期</th><th style="' + TH + '">车次</th><th style="' + TH + '">出发</th><th style="' + TH + '">到达</th><th style="' + TH + '">说明</th></tr>'
  + '<tr><td style="' + TD + '">11月2日（周日）</td><td style="' + TD + '">火车 K1235</td><td style="' + TD + '">黎川站 06:50</td><td style="' + TD + '">昆明站 次日 05:12</td><td style="' + TD + '">硬座 06 车 047 号，公司代订</td></tr>'
  + '<tr><td style="' + TD + '">11月3日（周一）</td><td style="' + TD + '">长途大巴</td><td style="' + TD + '">昆明南部客运站 08:30</td><td style="' + TD + '">勐腊客运站 约 18:00</td><td style="' + TD + '">车票到站后找接站人拿</td></tr></table>'
  + '<p style="margin:12px 0 4px;font-weight:600">接站</p><p style="margin:0">到勐腊客运站后不要自己走，在客运站对面等，有车接。车牌号当天发微言。</p>'
  + '<p style="margin:12px 0 4px;font-weight:600">注意</p><p style="margin:0">1. 身份证随身带。<br>2. 路上有人问去哪，就说去西双版纳旅游，省得解释。<br>3. 到昆明、到勐腊各给梅姐发一条消息。</p>'
  + '<p style="margin:16px 0 0;font-size:11.5px;color:#888;line-height:1.6">交通、食宿费用由公司垫付。入职未满三个月离职的，垫付费用按公司规定结算。<br>联系人：梅姐（微言同名）　制单日期：2025-10-28</p>',
  M('2025-10-28 16:31', '2025-10-28 16:31', { author: '海外直聘', comment: '微言文件另存' }), { ev: EV_V2 });

/* V3 —— 文号 0817、周航、所里座机 */
const EV_V3 = { id: 'V3', title: '受案回执（2025-08-17，民警周航）' };
const RECEIPT_HTML = '<div style="background:#3a3c40;min-height:100%;box-sizing:border-box;padding:0 0 22px">'
  + '<div style="display:flex;align-items:center;gap:10px;background:#26282b;color:#ddd;font:12px/1 system-ui,\'Microsoft YaHei\',sans-serif;padding:7px 12px"><span style="flex:1">受案回执.jpg　扫描全能王 2025-08-17</span>' + EVB(EV_V3) + '</div>'
  + '<div style="position:relative;background:#fbfaf5;max-width:540px;margin:22px auto 0;padding:clamp(20px,6vw,40px) clamp(14px,6vw,46px) 30px;box-sizing:border-box;font:15px/2 SimSun,\'Songti SC\',\'Noto Serif SC\',serif;color:#222;box-shadow:0 3px 14px rgba(0,0,0,.5);transform:rotate(-.6deg)">'
  + '<div style="text-align:center;font-size:21px;letter-spacing:4px;line-height:1.5">黎川县公安局</div>'
  + '<div style="text-align:center;font-size:27px;font-weight:700;letter-spacing:10px;line-height:1.6">受案回执</div>'
  + '<div style="text-align:right;font-size:14px;margin:4px 0 12px">黎公（东）受案字〔2025〕0817 号</div>'
  + '<p style="margin:0">许凯：</p>'
  + '<p style="margin:0;text-indent:2em">你于 2025 年 8 月 17 日报称的“被电信网络诈骗（刷单返利）”一案，我单位已受理。</p>'
  + '<p style="margin:0;text-indent:2em">涉案金额：人民币 46,000 元（肆万陆仟元整）。</p>'
  + '<p style="margin:0;text-indent:2em">你可凭本回执向受案单位查询办理情况。如有新的情况，请及时与接报民警联系。</p>'
  + '<p style="margin:14px 0 0;text-indent:2em">受案单位：黎川县公安局东关派出所</p>'
  + '<p style="margin:0;text-indent:2em">接报民警：周航</p>'
  + '<p style="margin:0;text-indent:2em">联系电话：0796-5550110</p>'
  + '<div style="position:relative;height:104px;margin-top:8px"><div style="position:absolute;right:26px;top:-6px">' + STAMP('jrStampV3', '黎川县公安局东关派出所', '受案专用章') + '</div><div style="position:absolute;right:8px;top:58px;font-size:15px">二〇二五年八月十七日</div></div>'
  + '<p style="margin:0;font-size:14px">报案人签收：<span style="font-family:KaiTi,STKaiti,\'Kaiti SC\',cursive;font-size:20px;color:#1c2f6b">许凯</span>　2025.8.17</p>'
  + '<p style="margin:14px 0 0;padding-top:8px;border-top:1px solid #999;font-size:11.5px;line-height:1.6;color:#444;text-align:center">警方不会通过聊天软件办案，不会要求转账到“安全账户”。核实请拨 96110</p>'
  + '<p style="margin:10px 0 0;font:17px/1.5 KaiTi,STKaiti,\'Kaiti SC\',cursive;color:#1c2f6b;transform:rotate(-1.5deg)">周警官说 钱不一定追得回<br>有消息他打电话 我也可以打所里问</p>'
  + '</div></div>';

const DEBT = xls('欠款明细.xlsx', '欠的', [
  ['欠谁的', '多少', '啥时候', '备注'],
  ['薪易花', 51000, '8月借的30000', '连本带利要还这个数 每月8号扣4250'],
  ['小雪', 20000, '8月底', '她没催过 第一个还她'],
  ['妈', 30000, '8月', '跟妈说夜市摆摊进货 她不知道'],
  ['大鹏', 5000, '8月', '也垫进去了 他自己工资都老拖'],
  ['合计', 106000, '', ''],
  [],
  ['送外卖', '一个月到手 4500 上下', '', '还完要两年多 还不算利息'],
  ['梅姐那边', '说第二个月起 2 万多', '', '三个月 5 万多 先把薪易花清了'],
  ['', '', '', '过年回 剩下的慢慢还'],
  ['', '', '', '谁也不用知道']
], M('2025-10-17 01:12', '2025-10-31 23:20', { author: '许凯' }));

const PACK = txt('走之前.txt', T`
要带
身份证（梅姐说到了统一办工牌）
充电宝 线
短袖三件 那边热 厚的不带

家里
电动车钥匙放鞋柜上了 妈上班骑
头盔在小雪那 不要了
薪易花 欠着的那几期 等12月5号发工资一起还
禾苗12月生活费 发了工资转她 别让妈出

跟妈说的
广西 电商客服 包吃住 过年回
（别说云南 她要查地图的）
`, M('2025-11-01 22:10', '2025-11-01 23:40', { author: '许凯' }));

const RECIPE = xls('配方表.xlsx', '500ml杯', [
  ['品名', '卖价', '茶底', '奶/果', '糖(g)', '一杯成本', '备注'],
  ['将军奶绿', 9, '茉莉绿茶 180ml', '鲜奶 120ml', 15, 3.1, '招牌 名字我起的 就是奶奶家那只鹅'],
  ['珍珠奶茶', 7, '红茶 200ml', '奶基底 80ml', 20, 1.9, '珍珠当天煮 超过4小时倒掉'],
  ['手打柠檬茶', 6, '绿茶 250ml', '香水柠檬半个', 20, 1.6, '柠檬要锤够 20 下'],
  ['芋泥波波', 11, '', '鲜奶 200ml 芋泥 60g', 10, 4.4, '芋泥自己蒸 别买现成的'],
  ['杨枝甘露', 13, '', '芒果 西柚 椰浆', 10, 6.2, '芒果过 6 块一斤就停卖'],
  ['姜枣茶（热）', 8, '', '红枣 姜片', 15, 2.3, '冬天卖 妈说这个好喝'],
  [],
  ['学生证减 1 块'],
  ['一中 9:40 下晚自习 最忙'],
  ['小雪来不收钱']
], M('2023-05-12 21:30', '2024-11-03 16:02', { author: '许凯' }));

const SALE = pdf('转让协议.pdf',
  '<h2 style="font-size:20px;margin:0 0 14px;text-align:center;letter-spacing:4px">店铺转让协议</h2>'
  + '<p style="margin:0">转让方（甲方）：许凯</p><p style="margin:0 0 10px">受让方（乙方）：龚志强</p>'
  + '<p style="margin:0 0 6px">一、甲方将位于黎川县东关街道学府路 47 号的“凯旋茶铺”转让给乙方，含店内设备：封口机 1 台、制冰机 1 台、冷藏柜 1 台、操作台、招牌。</p>'
  + '<p style="margin:0 0 6px">二、转让费共计人民币 18,000 元（壹万捌仟元整），签字当日付清。</p>'
  + '<p style="margin:0 0 6px">三、剩余房租 2 个月归乙方使用，甲方不再另收。</p>'
  + '<p style="margin:0 0 6px">四、“凯旋茶铺”店名及配方甲方保留，乙方另起店名。</p>'
  + '<p style="margin:0 0 18px">五、本协议一式两份，签字生效。</p>'
  + '<p style="margin:0">甲方：<span style="font-family:KaiTi,STKaiti,\'Kaiti SC\',cursive;font-size:20px;color:#1c2f6b">许凯</span>　　　　乙方：<span style="font-family:KaiTi,STKaiti,\'Kaiti SC\',cursive;font-size:20px;color:#222">龚志强</span></p>'
  + '<p style="margin:0">2025 年 6 月 21 日</p>'
  + '<p style="margin:22px 0 0;font:16px/1.6 KaiTi,STKaiti,\'Kaiti SC\',cursive;color:#1c2f6b">装修 4万2 设备 2万6 两年房租另算<br>卖了 1万8</p>',
  M('2025-06-21 15:48', '2025-06-21 15:48', { author: '许凯', comment: '手机扫描' }));

const KAI_DIR = dir('凯的东西', [
  txt('和梅姐的聊天记录.txt', MEI_LOG, M('2025-11-01 23:52', '2025-11-01 23:52', { author: '许凯', comment: '微言 · 导出聊天记录' }), { ev: { id: 'V1', title: '梅姐的招聘聊天记录' } }),
  TRIP,
  DEBT,
  { n: '受案回执.jpg', t: 'html', html: RECEIPT_HTML, w: 640, h: 700, meta: M('2025-08-17 16:40', '2025-08-17 16:40', { author: '许凯', comment: '手机扫描' }), ev: EV_V3 },
  PACK,
  dir('茶铺', [RECIPE, SALE], { meta: M('2023-05-12 21:30', '2025-06-21 15:48') })
], {
  lock: { pw: ['20230520', '230520', '0520', '520', '2023520', '2023.5.20', '2023.05.20', '5.20', '05.20', '5月20日', '2023年5月20日'], hint: '茶铺开张那天', title: '凯的东西', flag: 'broDir' },
  meta: M('2025-06-22 00:14', '2025-11-01 23:52', { author: '许凯' })
});

/* =====================================================================
   桌面\老照片、妈的东西
   ===================================================================== */
const OLD_DIR = dir('老照片', [
  img('2010 奶奶家.jpg', 'ph_goose', '2010 年过年，奶奶家院子。凯让将军撵得满院子跑。将军是奶奶养的那只大鹅，奶奶说有它看门，用不着养狗。', M('2019-02-03 20:11', '2019-02-03 20:11', { comment: '老相册翻拍' })),
  img('小时候的纸条.jpg', 'ph_note', '凯五年级写的，夹在我作业本里。怕妈看懂，要看每行头一个字。那两年我俩都这么留话。', M('2019-02-03 20:14', '2019-02-03 20:14', { comment: '老相册翻拍' })),
  img('全家福 2019.jpg', 'ph_family', '2019 年大年初一，在家客厅拍的。爸、妈、凯、我。爸身上那件夹克是厂里发的。', M('2019-02-06 15:30', '2019-02-06 15:30')),
  img('禾苗 22 岁.jpg', 'ph_bday', '去年 9 月 14 号，我 22 岁生日，在宿舍过的。发给妈的，她存电脑里了。', M('2025-09-14 21:36', '2025-09-14 21:36', { comment: '微言图片另存' }))
], { meta: M('2019-02-03 20:10', '2025-09-14 21:36') });

const MOM_DIR = dir('妈的东西', [
  xls('超市排班表.xlsx', '理货组 2月9-15', [
    ['姓名', '9 周一', '10 周二', '11 周三', '12 周四', '13 周五', '14 周六', '15 周日'],
    ['冯桂兰', '早', '晚', '晚', '休', '早', '早', '晚'],
    ['刘春燕', '晚', '早', '休', '早', '晚', '晚', '早'],
    ['郑玉梅', '早', '早', '晚', '晚', '休', '早', '早'],
    ['孙丽', '休', '晚', '早', '早', '早', '晚', '晚'],
    [],
    ['早班', '06:30–14:30'],
    ['晚班', '14:00–22:00', '闭店理完货再走'],
    ['10 号小年', '晚班换年货堆头', '带鱼汤圆换特价签'],
    ['小年到除夕', '不批假'],
    ['除夕', '18:00 闭店', '初一休 初二 9 点开门']
  ], M('2026-02-07 18:22', '2026-02-07 18:22', { author: '惠万家东关店', comment: '店长发群里的' })),
  img('斗地主战绩.jpg', 'ph_ddz', '妈截的图。她说打牌不花钱，豆子都是每天签到领的。', M('2025-11-23 22:47', '2025-11-23 22:47')),
  img('购物车截图.jpg', 'ph_cart', '妈的购物车。护膝 ¥39.9，又加了一副，没勾。', M('2026-01-28 21:05', '2026-01-28 21:05')),
  txt('老周说的.txt', T`
老周说的  记下来怕忘

养老专户  是内部名额  他用他的姿格帮我留了一个
年后番倍  存进去过了年就翻一番  国家服持养老的
2月10号晚上11点前  过了系通就关了  没名额了
用网银转  到时候他一步一步教我
别跟孩子说  孩子不懂  回头又说我乱花钱

定期 186000  2月9号到其  农商行
10号上午去贵台取出来放卡里
10号晚上下班回来弄

他让我戴护膝  说降温了
问他元宵来不来黎川  他说看情况
`, M('2026-02-09 20:26', '2026-02-09 23:36'))
], { meta: M('2025-03-10 19:02', '2026-02-09 23:36') });

/* =====================================================================
   Documents
   ===================================================================== */
const DOCS = [
  txt('年货清单.txt', T`
年货  腊月二十五前买齐

腊肠 15斤  自己灌  凯凯爱吃 多灌5斤  肉员工价13块8
腊肉 2条
代鱼 1箱  等10号晚上换了特价签再买
瓜子 花生 糖  散称
汤圆 2袋
对联 福字  禾苗说她写  不买了
边炮  今年县里不让放  不买
棉拖鞋  凯凯43  禾苗37
被罩 1个  凯凯屋的
护膝  想再买一副换着戴  算了  年后再说

新票子  去农商行换  顺便办定期的事
二姨家 200
`, M('2026-01-25 20:40', '2026-02-06 21:15')),
  pdf('电费单 2026年1月.pdf',
    '<div style="font-size:12px;color:#777;border-bottom:2px solid #0a7d5a;padding-bottom:6px;margin-bottom:14px">黎川供电 · 电子账单</div>'
    + '<h2 style="font-size:19px;margin:0 0 12px">2026 年 1 月电费账单</h2>'
    + kv([['户号', '0796 3302 4187'], ['户名', '许建国'], ['用电地址', '黎川县东关街道机械厂家属院 3 号楼 2 单元 402'], ['抄表区间', '2025-12-28 至 2026-01-27'], ['本期电量', '143 度'], ['本期电费', '85.80 元'], ['缴费截止', '2026-02-15'], ['状态', '已缴（02-01 微言缴费）']])
    + '<p style="margin:14px 0 0;font-size:11.5px;color:#888;line-height:1.6">户名与实际用电人不一致的，可持房产证、身份证到营业厅办理更名过户。</p>',
    M('2026-02-01 08:12', '2026-02-01 08:12', { author: '黎川供电' })),
  xls('随礼记账.xlsx', '2025', [
    ['日期', '谁家', '啥事', '随了', '备注'],
    ['2025-05-02', '楼下老郑', '嫁闺女', 200, ''],
    ['2025-08-10', '二姨', '孙子满月', 300, ''],
    ['2025-10-05', '超市小刘', '结婚', 200, '国庆一天两家'],
    ['2025-10-05', '凯凯同学张浩', '结婚', 200, '凯凯说送外卖走不开 我去的'],
    ['2025-12-20', '厂里老孙', '白事', 200, '老许的工友'],
    ['2026-01-18', '对门', '搬新家', 100, ''],
    ['合计', '', '', 1200, ''],
    [],
    ['老许那笔定期', '', '', 186000, '给凯凯娶媳妇 给禾苗读研'],
    ['', '', '', '', '谁也别动']
  ], M('2025-05-02 21:10', '2026-01-18 20:33'))
];

/* =====================================================================
   E:  禾苗的 U 盘
   ===================================================================== */
const MATES = [
  ['白雨桐', '女', '6栋410', '186****3071', '已签：江州实验小学', '班长'],
  ['陈思妤', '女', '6栋410', '159****8842', '考研（等成绩）', ''],
  ['丁悦', '女', '6栋412', '177****5209', '待业（找兼职中）', '生活委员'],
  ['杜嘉豪', '男', '2栋203', '138****6617', '待业', ''],
  ['方晓萌', '女', '6栋410', '152****0934', '考编', ''],
  ['高梓涵', '女', '6栋410', '183****7725', '考研（等成绩）', ''],
  ['郭子轩', '男', '2栋203', '199****4460', '已签：某教培机构', ''],
  ['何静怡', '女', '6栋411', '136****2198', '考公', ''],
  ['胡月', '女', '6栋412', '188****9053', '待业（在找）', ''],
  ['黄佳琪', '女', '6栋411', '150****3386', '已签：县融媒体中心', ''],
  ['蒋雯', '女', '6栋411', '178****6102', '考研（等成绩）', ''],
  ['李梦瑶', '女', '6栋411', '135****7749', '考编', ''],
  ['李想', '男', '2栋203', '182****1527', '待业', '欠班费 30'],
  ['梁晓彤', '女', '6栋413', '157****8890', '待业（在找）', ''],
  ['林可欣', '女', '6栋413', '139****0276', '已签：江州十二中（代课）', ''],
  ['刘畅', '男', '2栋203', '185****4413', '参军（已报名）', ''],
  ['罗茜', '女', '6栋413', '151****9967', '考研（等成绩）', ''],
  ['马晓丽', '女', '6栋413', '187****3340', '回老家', ''],
  ['欧阳楠', '女', '6栋414', '176****5581', '考公', ''],
  ['彭雅婷', '女', '6栋414', '133****7204', '待业', ''],
  ['秦朗', '男', '2栋204', '158****6638', '已签：物流公司文员', ''],
  ['沈佳怡', '女', '6栋414', '189****1195', '考编', ''],
  ['宋倩', '女', '6栋414', '137****8451', '待业（在找）', ''],
  ['唐果', '女', '6栋412', '153****2076', '考研（等成绩）', ''],
  ['王梓萱', '女', '6栋415', '180****9912', '已签：培训学校', ''],
  ['吴迪', '男', '2栋204', '131****4758', '待业', ''],
  ['许小禾', '女', '6栋412', '187****6620', '考研（等成绩）', '学习委员'],
  ['杨帆', '女', '6栋415', '155****3329', '考编', ''],
  ['余乐乐', '女', '6栋415', '198****0643', '待业（在找）', ''],
  ['张雨欣', '女', '6栋415', '134****7186', '考公', ''],
  ['钟灵', '女', '6栋416', '156****2504', '自由职业（写稿）', '']
];
const USB = [
  xls('汉语言2班通讯录.xlsx', '汉语言文学2022级2班', [
    ['学号', '姓名', '性别', '宿舍', '手机', '毕业去向', '备注']
  ].concat(MATES.map((r, i) => ['2204020' + String(i + 1).padStart(2, '0')].concat(r)), [
    [],
    ['共 31 人', '', '', '', '换号的跟我说一声', '2025.12 更新 交学院的', ''],
    ['', '', '', '', '', '待业的 3 月前再问一遍', '']
  ]), M('2025-12-08 22:15', '2025-12-26 19:40', { author: '许小禾' }), { ev: { id: 'X1', title: '汉语言 2 班通讯录' } }),
  { n: '毕业论文草稿.docx', t: 'doc', meta: M('2025-11-19 23:50', '2026-01-30 01:22', { author: '许小禾', company: '江州师范学院' }),
    html: '<h2 style="text-align:center;font-size:19px;margin:6px 0 4px;text-indent:0">黎川方言亲属称谓的泛化使用研究</h2>'
      + '<p style="text-align:center;text-indent:0;margin:0 0 4px;color:#444">——兼谈网络称呼“家人们”</p>'
      + '<p style="text-align:center;text-indent:0;margin:0 0 14px;color:#444;font-size:13px">汉语言文学 2022 级 2 班　许小禾　　指导教师：邹老师　　（二稿，未交）</p>'
      + '<p style="text-indent:0;margin:8px 0 2px;font-weight:700">摘要</p>'
      + '<p style="text-indent:2em;margin:4px 0;line-height:1.85">黎川话里，“哥”“姐”“姨”“叔”可以用来称呼没有亲属关系的人，如“王姐”“鹏哥”“超市刘姨”。本文通过对东关街道 42 位居民的访谈，整理这类称呼的使用场合，并与近年网络直播中的“家人们”作比较。</p>'
      + '<p style="text-indent:0;margin:12px 0 2px;font-weight:700">3.2 “家人们”</p>'
      + '<p style="text-indent:2em;margin:4px 0;line-height:1.85">“家人们”原指家庭成员，现多用于主播对观众、销售对客户的称呼。说话人和听话人通常互不认识。访谈中 54 岁的受访者 F 说：“直播间里都这么叫，叫得人心里热乎，就多看一会儿。”</p>'
      + '<p style="text-indent:2em;margin:4px 0;line-height:1.85">（这一节还差例子，寒假回家补。）</p>'
      + '<div style="margin:16px 0 0;padding:8px 12px;border-left:3px solid #c0392b;background:#fdf3f2;color:#a93226;font:13px/1.8 \'Microsoft YaHei\',sans-serif;text-indent:0">'
      + '<b>批注［邹］</b><br>1. 3.2 例子太少。刷直播不算田野调查，要有录音、有时间地点。<br>2. 受访者 F 是你妈吧？可以用，写清楚关系。<br>3. 参考文献格式第三次了。悬挂缩进。<br>4. 2 月 20 号前交二稿，过年也算。</div>' },
  pdf('实习证明.pdf',
    '<h2 style="font-size:22px;margin:6px 0 18px;text-align:center;letter-spacing:8px">实习证明</h2>'
    + '<p style="margin:0;text-indent:2em;line-height:2">兹证明江州师范学院文学院汉语言文学专业 2022 级学生许小禾（学号 220402027），于 2025 年 9 月 15 日至 2026 年 1 月 16 日在我校初中语文组实习，担任七年级（3）班实习语文教师，实习期间按时到岗，表现良好。</p>'
    + '<p style="margin:0;text-indent:2em;line-height:2">实习补贴 1,800 元/月，已按月发放至本人银行卡（黎川农商行，尾号 6620）。</p>'
    + '<p style="margin:0;text-indent:2em;line-height:2">特此证明。</p>'
    + '<div style="position:relative;height:120px;margin-top:10px"><div style="position:absolute;right:30px;top:0">' + STAMP('jrStampSx', '江州市第十二中学', '教务处') + '</div><div style="position:absolute;right:0;top:66px;text-align:right;line-height:1.7">江州市第十二中学教务处<br>2026 年 1 月 16 日</div></div>',
    M('2026-01-16 17:05', '2026-01-16 17:05', { author: '江州市第十二中学', comment: '扫描件' }))
];

/* =====================================================================
   C:\Windows\Media\后来 —— 结局回放（达成过才出现）
   ===================================================================== */
const ENDS = [['团聚', 'tuanju'], ['销冠', 'xiaoguan'], ['养老专户', 'zhuanhu'], ['安全账户', 'anquan'], ['回家', 'huijia'], ['天亮以后', 'tianliang'], ['无底洞', 'wudidong'], ['已读不回', 'shilian']];
const REPLAYS = ENDS.map(e => ({ n: e[0] + '.mp4', t: 'app', app: 'jrreplay', arg: e[1], ic: 'video', typeName: 'MP4 视频', when: S => !!(S.ends && S.ends[e[1]]) }));

/* =====================================================================
   注册
   ===================================================================== */
WK.defFS([
  dir('C:', [
    dir('Users', [dir('xujia', [
      dir('Desktop', [
        KAI_DIR,
        img('开业大吉.jpg', 'ph_open', '凯的店开张那天，妈拍的。花篮是大鹏送的。', M('2023-05-20 10:18', '2023-05-20 10:18')),
        OLD_DIR,
        MOM_DIR,
        { n: '反诈手册', t: 'app', app: 'jrhandbook', ic: 'shield' },
        { n: '网上银行', t: 'lnk', url: 'http://ebank.lcrcb.cn/' }
      ]),
      dir('Documents', DOCS)
    ])]),
    dir('Windows', [dir('Media', [dir('后来', REPLAYS)])])
  ]),
  dir('E:', USB, { drive: 'usb', label: '禾苗的 U 盘 (E:)' })
]);

/* =====================================================================
   回收站（主程序：GAME.bin = JR.bin）—— 都是哥走之前那晚删的
   ===================================================================== */
JR.bin = [
  { n: '刷单任务截图.jpg', t: 'html', w: 400, h: 660, id: 'bin:刷单任务截图.jpg',
    meta: M('2025-08-15 23:52', '2025-08-15 23:52', { from: DESK, deleted: '2025-11-01 23:41', comment: '手机截屏' }),
    html: PHONE('悦购-导师小安', C_('8月12日 21:05')
      + L_('亲的信用分很高 给您申请了高佣联单 共三单 须全部做完才能提现 中途退出本金冻结哦')
      + L_('第一单 6000 第二单 12000 第三单 28000 佣金 20%')
      + C_('8月15日 22:50')
      + R_('三单做完了 一共四万六 咋提不出来')
      + L_('亲 系统显示您第三单操作超时 账户已冻结 需再充值 38000 解冻')
      + R_('我没钱了 先把本金退我')
      + L_('这是平台规则呢亲 不是小安能决定的')
      + L_('可以先找亲戚朋友周转一下 或者我发您一个借款平台 凭身份证 3 分钟到账')
      + C_('23:40')
      + R_('你们是不是骗子')
      + C_('消息已发出，但被对方拒收了')) },
  txt('给小雪.txt', T`
小雪
那两万我记着
不是不还 是现在真没有
我找了个活 干三个月 回来第一个还你
头盔你要嫌占地方就扔了吧
那天你说的对 我就是不敢跟我妈
`, M('2025-11-01 23:05', '2025-11-01 23:19', { from: KAI, deleted: '2025-11-01 23:40', author: '许凯' }), { id: 'bin:给小雪.txt' }),
  txt('给妈.txt', T`
妈
那三万不是进货
我跟你说在夜市弄个摊子 其实没有摊子
8月份我在网上做任务 就是给人点关注 下单那种
一开始真给钱 后来让我垫 垫了四万六 取不出来
报警了 警察说不好追
后来我又在网上借了钱 现在
`, M('2025-11-01 23:21', '2025-11-01 23:38', { from: KAI, deleted: '2025-11-01 23:40', author: '许凯' }), { id: 'bin:给妈.txt' })
];

})();
