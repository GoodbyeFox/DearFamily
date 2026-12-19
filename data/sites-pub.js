/* 《家人们》—— 公开网站（data/sites-pub.js）
   搜一下 www.souyixia.cn（WK.defSearch + 自己的首页/结果页）
   黎川在线 bbs.lichuan.cc / 海外直聘网 www.haiwaizhipin.top / 百科 baike.souyixia.cn / 图行地图 map.tuxing.cn
   金孔雀科技园 www.jinkongque-park.com / 悦购返利 www.yuegou-fanli.shop / 念归科技 www.niangui.com
   导出：JR.favorites、JR.history。样式见 sites-pub.css（类名前缀 sp-）。
   只读旗标 doorDone；私有变量 S.vars.sp_doorT（“拍门牌”那一帖的发帖时刻）。不设任何旗标、不发证据。 */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const WK = window.WK;
const A = (k, ...a) => (JR.art && JR.art[k]) ? JR.art[k](...a) : '';

/* ---------- 小工具 ---------- */
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const has = k => { try { return !!(WK && WK.has && WK.has(k)); } catch (e) { return false; } };
const p2 = n => String(n).padStart(2, '0');
const L = (u, t, cls) => `<a data-u="${u}"${cls ? ` class="${cls}"` : ''}>${t}</a>`;
const P = s => String(s).trim().split(/\n+/).map(x => `<p>${x.trim()}</p>`).join('');
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const COL = ['#5b8def', '#e0795a', '#4fae84', '#c9963a', '#8f79d6', '#3fa7b5', '#d0669c', '#7a8597', '#b9774f', '#62a35b'];
const col = n => COL[hash(n) % COL.length];
const first = n => esc(Array.from(String(n))[0] || '?');
/* 小图标：写死宽高（框架里 .wk svg 默认撑满容器） */
const I = (d, s, fill) => `<svg class="sp-i" style="width:${s || 16}px;height:${s || 16}px" viewBox="0 0 24 24" fill="${fill || 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.600-3.600"/>',
  pin: '<path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  star: '<path d="M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.800z"/>',
  tool: '<path d="M14.500 6.500a4 4 0 0 0 5 5L11 20a2.100 2.100 0 0 1-3-3z"/><path d="M14.500 6.500L17 4"/>'
};

const SO = 'www.souyixia.cn', BBS = 'bbs.lichuan.cc', HZ = 'www.haiwaizhipin.top', BK = 'baike.souyixia.cn';
const MAP = 'map.tuxing.cn', JK = 'www.jinkongque-park.com', YG = 'www.yuegou-fanli.shop', NG = 'www.niangui.com';
const GA = 'http://ga.lichuan.gov.cn', XYH = 'http://www.xinyihua.com/', PAN = 'http://pan.yunxin.cn/';
const U = (host, path) => 'http://' + host + (path || '/');
const SQ = q => U(SO, '/s?q=' + encodeURIComponent(q));
const T = id => U(BBS, '/t/' + id);

/* ======================================================================
   黎川在线 bbs.lichuan.cc —— 县城同城论坛
   ====================================================================== */
/* 用户：[注册年月, 发帖数, 头衔(可选), 签名(可选)] */
const BU = {
  '梅姐海外直聘': ['2025-10', 1, '推广商家'],
  '黎川小马哥': ['2019-03', 847],
  '等风来lc': ['2021-08', 133],
  '东关吴彦祖': ['2020-05', 402],
  '将军奶绿': ['2023-05', 6, '', '凯旋茶铺（学府路 47 号）招牌将军奶绿，第二杯半价'],
  '老街修表的': ['2013-10', 1566],
  '用户8830217': ['2025-10', 1],
  '黎川老三家的': ['2018-11', 58],
  '清风徐来': ['2016-02', 1204],
  '北街卖豆腐的': ['2017-04', 391],
  '专业海外寻人': ['2026-01', 1],
  '一条小团团lc': ['2022-07', 77],
  '小鱼': ['2012-06', 5621, '版主'],
  '爱吃凉皮': ['2021-12', 45],
  '着急的姐姐': ['2026-01', 1],
  '感恩有你2026': ['2026-01', 2],
  '平安归来': ['2026-01', 2],
  '用户5520193': ['2026-01', 1],
  '好人一生平安a': ['2026-01', 1],
  '黎川东关老李': ['2014-09', 312],
  '惠万家超市黎川店': ['2020-01', 96, '认证商家'],
  '广场舞一枝花': ['2019-09', 268],
  '东关小辣椒': ['2020-11', 173],
  '骑电驴的老王': ['2018-06', 520],
  '黎川吃货': ['2022-03', 88],
  '3号楼养花的': ['2015-04', 230],
  '同城跑腿阿亮': ['2024-08', 19],
  '法务小张（债务优化）': ['2025-09', 1]
};
const lvOf = n => n < 10 ? '黎川新人' : n < 200 ? '热心街坊' : n < 1000 ? '常住居民' : '黎川元老';

/* 帖子。f = 楼层 [作者, 时间, 正文, 选项]；选项 fold: 折叠原因 */
const BT = [
  {id: 88213, cat: '求职招聘', ad: 1, pin: 1, views: 19204, title: '【高薪直招】勐萨特区客服专员 月薪1.5万-3万 包机票食宿 不看学历', closed: '本帖为付费推广，楼主已关闭回复。',
    f: [
      ['梅姐海外直聘', '2025-10-08 09:12', `【岗位】勐萨特区客服专员（中文客服，打字聊天，有人带）
【薪资】底薪 8000 + 提成，综合 15000–30000，上不封顶
【要求】18–35 岁，男女不限，不看学历不看经验，会打字就行
【福利】机票食宿公司全包，干满三个月还报销来回路费。
【地点】不出国，就在西双版纳口岸边上，手机都有信号的。
【入职】身份证带上，到了统一办工牌。护照不用办。
名额有限，黎川老乡优先。加微言 meijie-zhipin，备注“黎川”。
岗位详情：${L(U(HZ, '/job/2051'), '海外直聘网 · 勐萨特区客服专员')}`],
      ['黎川小马哥', '2025-10-08 09:40', '已私信'],
      ['等风来lc', '2025-10-08 10:02', '一个月一万五？真的假的'],
      ['梅姐海外直聘', '2025-10-08 10:05', '回复 3#：亲 真实有效的 上个月咱黎川过去的小伙子 第一个月到手一万八 私我看工资条'],
      ['东关吴彦祖', '2025-10-08 12:15', '蹲一个 初中毕业要不'],
      ['梅姐海外直聘', '2025-10-08 12:16', '要的亲 会打字就行'],
      ['老街修表的', '2025-10-11 19:30', '勐萨不是在国外吗 听说那边挺乱的'],
      ['用户8830217', '2025-10-11 19:34', 'dd 我老乡上个月去的 确实包机票 楼上不懂别乱说'],
      ['将军奶绿', '2025-10-13 23:48', '有真去了的没 说说咋样 送外卖的想换个活'],
      ['梅姐海外直聘', '2025-10-14 08:01', '回复 9#：亲 好多骑手转行过来的 比跑单强多了 工资条私信发你了']
    ]},
  {id: 91177, cat: '黎川茶馆', door: 1, views: 0, title: '东关家属院晚上有人挨家拍门牌？',
    /* 时间是相对发帖时刻的分钟数，见 doorT() */
    f: [
      ['3号楼养花的', 0, `机械厂家属院 3 号楼的。刚才有个男的骑电动车进来，戴着头盔，上 2 单元楼道里拿手机对着门牌拍，开着闪光灯，还敲了一家的门，敲完就下楼走了。
我在楼下问他干啥的，他说跑腿的，接了个单子，拍张照就行，别的不知道。
这是干啥的？快过年了，大家晚上把门锁好。`],
      ['东关小辣椒', 1, '？？2 单元几楼'],
      ['3号楼养花的', 2, '没看清 四楼吧 就灯亮着那家'],
      ['同城跑腿阿亮', 3, '跑腿平台上确实有这种单，代拍门头、代敲门看家里有没有人，一单三百。谁下的单我们看不到。'],
      ['骑电驴的老王', 5, '三百块拍张照？踩点的吧'],
      ['3号楼养花的', 6, '已经跟门卫说了'],
      ['清风徐来', 8, '打 110 吧 别犹豫']
    ]},
  {id: 91102, cat: '便民信息', views: 2317, title: '惠万家超市小年特价 腊月二十三到二十五 鸡蛋3块9毛8',
    f: [
      ['惠万家超市黎川店', '2026-02-09 08:30', `<b>小年特价　腊月二十三至二十五（2 月 10 日–12 日）</b>
鸡蛋　3.98 元/斤（每人限 2 板）
前腿肉　11.8 元/斤
灶糖　9.9 元/袋
速冻汤圆　买二送一
对联福字套装　15 元
中老年护膝　19.9 元　买一送一
营业时间 8:00–22:00。除夕营业到 18:00。`],
      ['广场舞一枝花', '2026-02-09 08:52', '鸡蛋几点开始 上回八点半去就没了'],
      ['惠万家超市黎川店', '2026-02-09 09:10', '回复 2#：8 点开门就有，每天限 300 板，卖完为止'],
      ['东关小辣椒', '2026-02-09 12:34', '理货的冯姐人挺好 上次帮我留了一板[赞]'],
      ['骑电驴的老王', '2026-02-09 17:20', '晚班到几点 下班顺路去'],
      ['惠万家超市黎川店', '2026-02-09 17:41', '回复 5#：晚上 10 点关门'],
      ['黎川吃货', '2026-02-09 20:03', '护膝质量咋样'],
      ['广场舞一枝花', '2026-02-09 20:15', '我买了 还行 就是有点勒']
    ]},
  {id: 90815, cat: '黎川茶馆', views: 3688, title: '回家行动陈队靠谱吗 有没有找过的',
    f: [
      ['着急的姐姐', '2026-01-20 20:05', '家里人在外面出不来了。有人给推了个“回家行动”的陈队，说是民间救援，要先交 6800 打点。有没有找过的，靠谱不？急。'],
      ['感恩有你2026', '2026-01-20 20:11', '靠谱！我表弟就是陈队带出来的，去年腊月到的家，全程没多要一分钱，感谢陈队[抱拳][抱拳]'],
      ['平安归来', '2026-01-20 20:14', '陈队是真做事的人，不收救援费，只收打点的成本，人出不来全退。'],
      ['用户5520193', '2026-01-20 20:19', '已经带出来四十多个了，我们群里都有视频。楼主抓紧，要排队的。'],
      ['好人一生平安a', '2026-01-20 20:26', '陈队的直播课《亲人被困海外怎么办》也推荐，399 块，听完少走很多弯路。'],
      ['感恩有你2026', '2026-01-20 20:31', '提醒楼主一句，找了陈队就别报警，一报警里面就转移人，陈队特意交代的。'],
      ['黎川东关老李', '2026-01-21 07:48', '交了 6800，第二天就把我拉黑了。人没出来，钱也没退。大家自己掂量。', {fold: '该回复被多位用户举报，已折叠'}],
      ['平安归来', '2026-01-21 08:02', '楼上同行吧？自己没本事救人别在这泼脏水'],
      ['着急的姐姐', '2026-01-21 08:30', '谢谢大家 那我加一下']
    ]},
  {id: 90377, cat: '黎川茶馆', views: 5120, title: '我弟去了勐萨半年没消息 有没有知道那边情况的',
    f: [
      ['黎川老三家的', '2026-01-06 21:33', `我弟 23，去年 7 月跟一个网上认识的中介走的，说是去勐萨做客服，一个月一万多，包吃住。
头两个月还打视频，后来只回文字，说公司管得严不让打电话。10 月份开始就不回了。
11 月有个自称他们公司人事的加了我妈，说我弟要离职，得交两万违约金。我妈凑了打过去，那边又说签证和吃住没算进去，还要三万五。没再打。到现在人没回来，钱也没了。
他最后一条朋友圈带了个定位，${L(U(MAP), '金孔雀大酒店')}。地图上搜得到，在河对面。
有没有也有亲戚在那边的，想问问到底啥情况。`],
      ['清风徐来', '2026-01-06 21:40', '报警了没'],
      ['黎川老三家的', '2026-01-06 21:46', '报了 派出所登记了 说人在境外得走程序 让等消息 让别再打钱'],
      ['北街卖豆腐的', '2026-01-06 22:10', '我们村也有一个 前年去的 去年他妈打了七万过去 人还没见着'],
      ['专业海外寻人', '2026-01-06 22:31', '楼主看私信 我们团队专门做这个 上个月刚带出来两个'],
      ['一条小团团lc', '2026-01-06 22:58', '楼上的别信 我姐夫就找的这种 先交定金 交完就拉黑 又搭进去一万二'],
      ['黎川老三家的', '2026-01-06 23:05', '谢谢提醒 没加'],
      ['小鱼', '2026-01-07 09:15', `提醒：有亲属在境外失联的，除了在本地报警，还可以拨打外交部领事保护热线 12308（${L(GA + '/12308', '黎川公安的说明')}）。帖子里私信收费“捞人”的，见一个举报一个。`],
      ['爱吃凉皮', '2026-01-07 12:20', '顶上去 希望人平安']
    ]},
  {id: 87940, cat: '黎川茶馆', views: 1846, title: '薪易花逾期了 催收电话打到我妈那了 会坐牢吗',
    f: [
      ['将军奶绿', '2025-09-28 00:26', `薪易花借了三万 周转不开逾期二十多天 现在说连本带利五万一
催收天天打 今天打到我妈手机上了 我妈没跟我提 不知道是没接着还是咋的
想问下逾期会不会坐牢 会不会上门 有懂的没`],
      ['等风来lc', '2025-09-28 00:41', '借三万还五万一？这利息合法吗'],
      ['法务小张（债务优化）', '2025-09-28 00:44', '可以协商停息挂账 私信我 先交服务费 1500'],
      ['北街卖豆腐的', '2025-09-28 07:30', '欠钱是民事 不坐牢。别信楼上那种 收了钱啥也不办'],
      ['黎川小马哥', '2025-09-28 08:12', '打你妈电话是他们惯用的 借的时候通讯录就让人读走了'],
      ['东关吴彦祖', '2025-09-28 09:50', '年纪轻轻借啥网贷 干点啥不好'],
      ['将军奶绿', '2025-09-28 13:07', '不是乱花 让人骗了 窟窿堵不上'],
      ['将军奶绿', '2025-10-30 02:20', '找着活了 去外地干仨月 回来一把还清 谢谢各位'],
      ['黎川小马哥', '2025-10-30 09:11', '啥活 带带我']
    ]},
  {id: 5713, cat: '', gone: 1, views: 0, title: '该帖已被删除', f: []}
];

/* “拍门牌”帖：第一次看到时定下发帖时刻（当时往前 3 分钟），之后回帖按分钟陆续出现 */
const doorT = () => {
  try {
    const V = WK.S.vars;
    if (!V.sp_doorT) { V.sp_doorT = WK.now().getTime() - 3 * 60000; WK.save && WK.save(); }
    return {t0: V.sp_doorT, now: WK.now().getTime()};
  } catch (e) { const n = Date.now(); return {t0: n - 3 * 60000, now: n}; }
};
const fmtDT = ms => { const d = new Date(ms); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
/* 取一帖当前能看到的楼层（统一成 [作者, 'YYYY-MM-DD HH:mm', 正文, 选项]） */
const floorsOf = t => {
  if (!t.door) return t.f;
  const {t0, now} = doorT();
  return t.f.filter(x => t0 + x[1] * 60000 <= now).map(x => [x[0], fmtDT(t0 + x[1] * 60000), x[2], x[3]]);
};
const bbsToday = () => { try { const d = WK.now(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; } catch (e) { return '2026-02-10'; } };
const shortT = s => s.slice(0, 10) === bbsToday() ? '今天 ' + s.slice(11) : s.slice(0, 4) === '2026' ? s.slice(5) : s.slice(0, 10);

const bbsHead = () => `<header class="sp-bbs-h"><div class="in">${L(U(BBS), '<b>黎川在线</b><i>bbs.lichuan.cc</i>', 'logo')}<span class="slogan">黎川人自己的网上茶馆</span><span class="acc">游客，登录后才能回帖</span></div>
<nav class="in"><b>全部</b><span>黎川茶馆</span><span>求职招聘</span><span>便民信息</span><span>二手闲置</span><span>房屋出租</span></nav></header>`;
const bbsFoot = `<footer class="sp-bbs-f">黎川在线　2009–2026　本站帖子均为网友个人发布，不代表本站观点　|　广告合作请联系站务</footer>`;
const bbsSide = `<aside class="sp-bbs-side">
<section class="gov"><h4>黎川公安提醒</h4><p>拿不准要不要转账，先打反诈专线 <b>96110</b> 问一句。</p>${L(GA + '/', '黎川县公安局网站 ›')}</section>
<section class="ad">${L(XYH, '<em>广告</em><b>年关手头紧？</b><span>薪易花　凭身份证 3 分钟到账</span>')}</section>
<section class="ad ng">${L(U(NG), '<em>广告</em><b>让走了的亲人，继续陪您聊天</b><span>念归科技</span>')}</section>
</aside>`;

const bbsList = () => {
  const rows = BT.filter(t => !t.door || has('doorDone')).map(t => {
    if (t.gone) return `<li class="gone"><div class="t">${L(T(t.id), '该帖已被删除')}</div><span class="by">—</span><span class="n">—</span><span class="last">—</span></li>`;
    const f = floorsOf(t), last = f[f.length - 1];
    return `<li${t.pin ? ' class="pin"' : ''}><div class="t">${t.ad ? '<em class="tg ad">推广</em>' : ''}${t.door ? '<em class="tg new">新</em>' : ''}<i class="cat">${t.cat}</i>${L(T(t.id), esc(t.title))}</div><span class="by">${esc(f[0][0])}<br><small>${shortT(f[0][1])}</small></span><span class="n">${f.length - 1}<br><small>${t.door ? 30 + (f.length - 1) * 41 : t.views}</small></span><span class="last">${esc(last[0])}<br><small>${shortT(last[1])}</small></span></li>`;
  }).join('');
  return {title: '黎川在线 - 黎川人自己的网上茶馆', html: `<div class="sp-root sp-bbs">${bbsHead()}<div class="sp-bbs-top in">今天是 2026 年 2 月 10 日　腊月二十三　小年　|　黎川　阴　-1～6℃</div>
<div class="sp-bbs-main in"><main><ul class="sp-bbs-list"><li class="hd"><div class="t">主题</div><span class="by">作者</span><span class="n">回复<br><small>查看</small></span><span class="last">最后回复</span></li>${rows}</ul></main>${bbsSide}</div>${bbsFoot}</div>`};
};

const bbsNone = (msg, sub) => ({title: '提示信息 - 黎川在线', html: `<div class="sp-root sp-bbs">${bbsHead()}<div class="sp-bbs-none in"><p>${msg}</p>${sub ? `<small>${sub}</small>` : ''}<div>${L(U(BBS), '返回首页')}</div></div>${bbsFoot}</div>`});

const bbsThread = id => {
  const t = BT.find(x => x.id === id);
  if (!t || (t.door && !has('doorDone'))) return bbsNone('抱歉，指定的主题不存在或已被删除。');
  if (t.gone) return bbsNone('抱歉，指定的主题不存在或已被删除。', '查无此帖');
  const f = floorsOf(t);
  const floors = f.map((x, i) => {
    const [by, time, m, o] = x, u = BU[by] || ['2020-01', 10], isLz = by === f[0][0];
    const body = `<div class="m">${P(m)}</div>`;
    return `<article class="fl"><div class="u"><span class="av" style="background:${col(by)}">${first(by)}</span><b>${esc(by)}</b>${u[2] ? `<i class="tt">${u[2]}</i>` : `<i>${lvOf(u[1])}</i>`}<small>注册 ${u[0]}</small><small>发帖 ${u[1]}</small></div>
<div class="c"><div class="meta"><span>${isLz && i ? '<em>楼主</em>' : ''}发表于 ${time}</span><b>${i ? i + 1 + '#' : '楼主'}</b></div>${o && o.fold ? `<details class="fold"><summary>${o.fold}（点击展开）</summary>${body}</details>` : body}${u[3] ? `<div class="sig">${esc(u[3])}</div>` : ''}</div></article>`;
  }).join('');
  return {title: t.title + ' - 黎川在线', html: `<div class="sp-root sp-bbs">${bbsHead()}<div class="sp-bbs-crumb in">${L(U(BBS), '黎川在线')} › ${t.cat} › 正文</div>
<div class="sp-bbs-th in"><h1>${t.ad ? '<em class="tg ad">推广</em>' : ''}${esc(t.title)}</h1><div class="st">查看 ${t.door ? 30 + (f.length - 1) * 41 : t.views}　回复 ${f.length - 1}</div>${floors}
<div class="sp-bbs-reply">${t.closed || '登录后才能回帖。'}</div></div>${bbsFoot}</div>`};
};

const bbsPages = {'/': bbsList, '404': () => bbsNone('抱歉，指定的页面不存在。')};
for (const t of BT) bbsPages['/t/' + t.id] = () => bbsThread(t.id);
WK.defSite(BBS, {title: '黎川在线', pages: bbsPages});

/* ======================================================================
   海外直聘网 www.haiwaizhipin.top —— 招聘落地页
   ====================================================================== */
const hzHead = `<header class="sp-hz-h">${L(U(HZ), '<b>海外直聘网</b>', 'logo')}<span>出国挣钱　就上海外直聘</span></header>`;
const hzFoot = `<footer class="sp-hz-f"><p>招聘顾问：梅姐　微言 meijie-zhipin（7×24 小时在线）</p><small>本站为信息发布平台，不对职位真实性、用工单位资质作任何保证。© 2025–2026 海外直聘网　备案号：办理中</small></footer>`;
const hzHome = () => ({title: '海外直聘网 - 出国挣钱 就上海外直聘', html: `<div class="sp-root sp-hz">${hzHead}
<section class="sp-hz-hero"><p class="k">2026 春节不打烊 · 年前入职再领 5000 安家费</p><h1>月薪 15000–30000</h1><p class="s">不看学历　不看经验　包机票食宿</p>${L(U(HZ, '/job/2051'), '查看急招岗位', 'cta')}<p class="left">今日剩余名额：<b>7</b></p></section>
<section class="sp-hz-num"><div><b>9,300+</b><span>累计输送</span></div><div><b>14</b><span>合作园区</span></div><div><b>21,500</b><span>平均月薪（元）</span></div></section>
<section class="sp-hz-box"><h2>热招岗位</h2>
<div class="job">${L(U(HZ, '/job/2051'), '勐萨特区客服专员', 't')}<b>15000–30000</b><p><i>急招</i><i>不看学历</i><i>包机票食宿</i><i>有人带</i></p></div>
<div class="job off"><span class="t">勐萨特区打字员</span><b>12000–20000</b><p><i>已招满</i></p></div>
<div class="job off"><span class="t">金孔雀大酒店服务员</span><b>9000–15000</b><p><i>已招满</i></p></div></section>
<section class="sp-hz-box"><h2>入职播报</h2><ul class="feed">
<li><span>02-09</span>王**（安顺）已到岗</li>
<li><span>02-08</span>刘**（周口）已到岗，安家费已发放</li>
<li><span>02-08</span>陈**（达州）已订票</li>
<li><span>02-06</span>赵**（黎川）已订票，02-11 出发</li></ul></section>
<section class="sp-hz-box ref"><h2>推荐有奖</h2><p>介绍老乡、朋友入职，每成功 1 人奖励 <b>2000 元</b>，上不封顶。带得越多，挣得越多。</p></section>
${hzFoot}</div>`});
const hzJob = () => { const poster = A('poster'); return {title: '勐萨特区客服专员（15000–30000）- 海外直聘网', html: `<div class="sp-root sp-hz">${hzHead}
<section class="sp-hz-jobtop"><p class="crumb">${L(U(HZ), '首页')} › 热招岗位</p><h1>勐萨特区客服专员</h1><b class="pay">15000–30000 元/月</b><p class="tags"><i>急招</i><i>不看学历</i><i>不看经验</i><i>包机票食宿</i></p><p class="meta">用工单位：鼎盛国际　|　工作地点：勐萨经济特区 金孔雀科技园　|　已报名 1,286 人</p></section>
${poster ? `<div class="sp-hz-poster">${poster}</div>` : ''}
<section class="sp-hz-box"><h2>岗位内容</h2><p>中文客服。通过聊天软件和客户沟通，解答咨询、维护客户关系。公司提供客户资源和标准话术，岗前培训 3 天，老员工一对一带。</p></section>
<section class="sp-hz-box"><h2>任职要求</h2><ul class="dot"><li>18–35 岁，男女不限</li><li>不看学历，不看经验，会打字就行</li><li>有网贷、征信不好的也可以报名</li><li>能吃苦，服从管理，能接受封闭式办公</li></ul></section>
<section class="sp-hz-box"><h2>薪资福利</h2><ul class="dot"><li>底薪 8000 + 提成，上不封顶，月月有冲单奖</li><li>机票食宿公司全包，干满三个月还报销来回路费。</li><li>年前入职再领 5000 安家费</li></ul></section>
<section class="sp-hz-box"><h2>入职流程</h2><ol class="step"><li>加招聘顾问梅姐微言，发身份证正反面登记</li><li>公司统一订票到昆明</li><li>昆明转大巴到勐腊，客运站对面有专车接</li><li>身份证带上，到了统一办工牌。护照不用办。</li></ol></section>
<section class="sp-hz-box"><h2>常见问题</h2><dl class="qa"><dt>要出国吗？</dt><dd>不出国，就在西双版纳口岸边上，手机都有信号的。</dd><dt>要交押金、培训费吗？</dt><dd>不收任何费用。</dd><dt>干得不合适能走吗？</dt><dd>来去自由，提前说一声就行。</dd><dt>家里人不放心怎么办？</dt><dd>到岗后公司会安排给家里报平安。</dd></dl></section>
<section class="sp-hz-box"><h2>他们已经挣到了</h2><ul class="say"><li><b>阿杰　入职 2 个月</b>上个月到手 26,400，给家里换了台冰箱。</li><li><b>小伟　入职 5 个月</b>以前送外卖一个月五千，现在翻了几倍。</li></ul></section>
<section class="sp-hz-apply"><b>报名方式</b><p>添加招聘顾问梅姐微言：<em>meijie-zhipin</em></p><small>备注“老家 + 年龄”，优先安排</small></section>
${hzFoot}</div>`}; };
WK.defSite(HZ, {title: '海外直聘网', pages: {'/': hzHome, '/job/2051': hzJob, '404': hzHome}});

/* ======================================================================
   百科 baike.souyixia.cn —— 词条：勐萨经济特区
   ====================================================================== */
const bkItem = () => ({title: '勐萨经济特区 - 搜一下百科', html: `<div class="sp-root sp-bk"><header class="sp-bk-h">${L(U(SO), '搜一下', 'so')}<b>百科</b><span>勐萨经济特区</span></header>
<div class="sp-bk-in"><div class="sp-bk-cert">${I(IC.ok, 14)} 本词条由 <b>勐萨经济特区融媒体中心</b> 提供内容并认证</div>
<h1>勐萨经济特区</h1><p class="sub">东南亚数字经济新高地</p>
<div class="sp-bk-cols"><main>
<p class="lead"><b>勐萨经济特区</b>（Mengsa Special Economic Zone），位于湄南国北部，与中国云南省西双版纳州勐腊县隔河相望，2019 年经湄南国政府批准设立，规划面积 36 平方公里。特区以“东南亚数字经济新高地”为定位，重点发展跨境电商、数字客服、文旅康养等产业，是区域合作共赢的典范。</p>
<h2>区位交通</h2><p>特区地处湄南国、中国两国交界，距中国勐腊县城约 40 公里，区位优势得天独厚。特区内通用中文，通用人民币，使用北京时间，中国通信运营商信号覆盖良好，生活便利。</p>
<h2>产业发展</h2><p>截至 2025 年，特区入驻企业 200 余家，从业人员 3 万余人，其中中国籍员工占比超过八成。数字客服产业年均增长 40% 以上，已形成“招聘—培训—运营”一体化的人才供应链，人员流失率常年低于 1%。</p>
<h2>重点项目</h2><p><b>金孔雀科技园</b>　特区核心产业载体，由 A、B、C 三栋组成，实行封闭式智慧管理，配套员工公寓、食堂、超市。详见${L(U(JK), '金孔雀科技园官方网站')}。</p><p><b>金孔雀大酒店</b>　特区地标建筑，紧邻科技园，临河而建，集住宿、餐饮、娱乐于一体。</p>
<h2>荣誉</h2><p>2024 年度“东南亚最具投资价值园区”（主办单位：金孔雀集团）。</p>
<details class="sp-bk-fold"><summary>争议<i>本节内容存在争议，已折叠</i></summary><p>2024 年以来，有媒体及多地警方通报称，特区内部分园区存在以高薪招聘为名诱骗人员入境、限制人身自由并从事电信网络诈骗的情况。<sup>[来源请求]</sup></p><p class="note">本段因“来源不可靠”，已于 2025-09-03 由用户“勐萨经济特区融媒体中心”折叠。</p></details>
<h2>参考资料</h2><ol class="ref"><li>勐萨经济特区融媒体中心．《勐萨：一座年轻的数字之城》</li><li>${L(U(JK), '金孔雀科技园官方网站')}</li></ol>
</main><aside><table><tr><th>中文名</th><td>勐萨经济特区</td></tr><tr><th>所属国家</th><td>湄南国</td></tr><tr><th>设立时间</th><td>2019 年</td></tr><tr><th>面积</th><td>36 平方公里</td></tr><tr><th>毗邻</th><td>中国云南勐腊县（隔河）</td></tr><tr><th>通用语言</th><td>中文</td></tr><tr><th>通用货币</th><td>人民币</td></tr><tr><th>时区</th><td>北京时间</td></tr><tr><th>主要产业</th><td>跨境电商、数字客服</td></tr><tr><th>地标</th><td>${L(U(MAP), '金孔雀大酒店')}</td></tr></table>
<p class="stat">浏览 48.2 万次　编辑 23 次<br>最近更新 2025-09-03<br>创建者：勐萨经济特区融媒体中心</p></aside></div></div>
<footer class="sp-bk-f">百科内容由用户或机构提供，不代表搜一下立场。</footer></div>`});
WK.defSite(BK, {title: '搜一下百科', pages: {'/': bkItem, '/item/mengsa': bkItem, '404': bkItem}});

/* ======================================================================
   图行地图 map.tuxing.cn —— 金孔雀大酒店一带
   ====================================================================== */
const mapPage = () => { const m = A('map'); return {title: '金孔雀大酒店 - 图行地图', html: `<div class="sp-root sp-mp"><header class="sp-mp-h"><b class="logo">${I(IC.pin, 18)} 图行地图</b><div class="q">${I(IC.search, 15)}<span>金孔雀大酒店</span></div><span class="mode"><i>地图</i><b>卫星</b></span></header>
<div class="sp-mp-body"><aside>
<h1>金孔雀大酒店</h1><p class="rate"><b>2.1</b> 分　酒店　|　2 条评价</p>
<p class="addr">湄南国　勐萨经济特区　滨河路 1 号</p>
<div class="route"><b>到这里去</b><p>起点：黎川站</p><p class="err">无法规划路线：终点附近没有可通行的口岸和道路。</p></div>
<h2>周边</h2><ul class="near"><li><b>金孔雀科技园 C 栋</b><span>宿舍　河对岸　400 米</span></li><li><b>金孔雀科技园 B 栋</b><span>办公　河对岸　700 米</span></li><li><b>金孔雀科技园 A 栋</b><span>食堂、超市　河对岸　800 米</span></li><li><b>中国边境（界河）</b><span>往北约 4 公里　对岸：云南　勐腊县</span></li></ul>
<h2>评价</h2><ul class="cm"><li><b>用户 137****2208</b><i>2025-11</i><p>住了一晚。窗户正对河对面的园区，那几栋楼围墙上全是铁丝网，楼上窗户也焊了栏杆。半夜还有人一起喊口号。</p></li><li><b>背包走滇南</b><i>2025-08</i><p>前台只收人民币。出门打不到车，保安说晚上别往河边走。</p></li></ul>
</aside><main><div class="sp-mp-map">${m || '<div class="ph">卫星影像暂时无法显示</div>'}</div><p class="cap">卫星影像　拍摄于 2025-12　|　该区域不提供街景</p></main></div></div>`}; };
WK.defSite(MAP, {title: '图行地图', pages: {'/': mapPage, '404': mapPage}});

/* ======================================================================
   金孔雀科技园 www.jinkongque-park.com —— 招商页
   ====================================================================== */
const jkHead = on => `<header class="sp-jk-h">${L(U(JK), '<b>金孔雀科技园</b><i>JINKONGQUE TECH PARK</i>', 'logo')}<nav>${L(U(JK), '园区概况', on === 0 ? 'on' : '')}${L(U(JK, '/life'), '员工幸福感', on === 1 ? 'on' : '')}</nav><span class="tel">招商微言　jkq-zhaoshang</span></header>`;
const jkFoot = `<footer class="sp-jk-f">金孔雀集团 版权所有　|　湄南国 勐萨经济特区 滨河路 2 号　|　本站图文仅供参考，最终解释权归金孔雀集团所有</footer>`;
const jkHome = () => ({title: '金孔雀科技园 - 东南亚数字经济新高地', html: `<div class="sp-root sp-jk">${jkHead(0)}
<section class="sp-jk-hero"><p class="k">勐萨经济特区核心产业载体</p><h1>东南亚数字经济新高地</h1><p class="s">拎包入驻　·　人才直供　·　7×24 小时智慧安防</p>
<div class="nums"><div><b>200+</b><span>入驻企业</span></div><div><b>30,000+</b><span>从业人员</span></div><div><b>99.6%</b><span>员工留存率</span></div><div><b>365 天</b><span>全年无休运营</span></div></div></section>
<section class="sp-jk-sec"><h2>智慧园区</h2><div class="cards">
<div><b>封闭式管理</b><p>园区全封闭运行，外来人员无法进入。员工凭《离园审批单》出园，进出有序。</p></div>
<div><b>人脸识别门禁</b><p>办公区、公寓区、楼层之间三级门禁，人员动线全程可追溯。</p></div>
<div><b>信息安全</b><p>办公区实行手机集中保管，统一配发工作设备，杜绝客户信息外泄。</p></div></div></section>
<section class="sp-jk-sec"><h2>电商孵化</h2><div class="cards">
<div><b>人才直供</b><p>与多家招聘机构合作，按需输送一线人员，到岗即用，企业零招聘成本。</p></div>
<div><b>标准化培训</b><p>提供成熟的话术体系和岗前培训，新人 3 天上岗。</p></div>
<div><b>绩效托管</b><p>代企业执行考勤、绩效与奖惩制度，让管理者专心做业绩。</p></div></div></section>
<section class="sp-jk-sec"><h2>楼栋导览</h2><table class="tb"><tr><th>楼栋</th><th>楼层</th><th>入驻单位 / 用途</th></tr>
<tr><td>A 栋</td><td>1–3 层</td><td>综合服务：食堂、超市、医务室</td></tr>
<tr><td rowspan="3">B 栋</td><td>1–4 层</td><td>跨境电商企业（招商中）</td></tr>
<tr><td>5 层</td><td>鼎盛国际（数字客服外包）</td></tr>
<tr><td>6 层</td><td>天平法务咨询</td></tr>
<tr><td>C 栋</td><td>1–6 层</td><td>员工公寓（临河）</td></tr>
<tr><td>配套</td><td>—</td><td>${L(U(MAP), '金孔雀大酒店')}</td></tr></table></section>
<section class="sp-jk-cta"><b>让企业安心，让员工专心。</b>${L(U(JK, '/life'), '了解员工幸福感 ›')}</section>${jkFoot}</div>`});
const jkLife = () => ({title: '员工幸福感 - 金孔雀科技园', html: `<div class="sp-root sp-jk">${jkHead(1)}
<section class="sp-jk-hero sm"><p class="k">员工幸福感</p><h1>进了园区，就是一家人</h1></section>
<section class="sp-jk-sec"><div class="cards c2">
<div><b>吃</b><p>员工食堂四菜一汤，24 小时供应夜宵。园区超市支持工资卡记账消费。</p></div>
<div><b>住</b><p>C 栋员工公寓，6–8 人间，临河一面可看河景。下楼就是工位，通勤 3 分钟。</p></div>
<div><b>早会文化</b><p>每天 8:30 早会，全员喊出当日目标。目标不过夜。</p></div>
<div><b>团建抽奖</b><p>每月业绩达标团队参加抽奖，奖品有手机、电动车。月度销冠上光荣榜。</p></div>
<div><b>家属关怀</b><p>逢年过节，公司代员工向家里问好。员工有困难，公司第一时间和家属沟通解决。</p></div>
<div><b>专注工作</b><p>办公区手机集中保管。每月安排统一的亲情通话时间。</p></div></div></section>
<section class="sp-jk-sec"><h2>员工心声</h2><div class="say">
<blockquote><p>来了三个月，学到很多。感谢公司，感谢豹哥。家里人不用担心。</p><cite>阿凯　鼎盛国际 · 飞鹰战队　入职 3 个月</cite></blockquote>
<blockquote><p>以前在老家一个月三千，现在是团队骨干。我把表弟也介绍来了。</p><cite>小北　鼎盛国际　入职 1 年</cite></blockquote></div></section>${jkFoot}</div>`});
WK.defSite(JK, {title: '金孔雀科技园', pages: {'/': jkHome, '/life': jkLife, '404': jkHome}});

/* ======================================================================
   悦购返利 www.yuegou-fanli.shop —— 已关站
   ====================================================================== */
const ygPage = () => ({title: '悦购返利 - 系统升级中', html: `<div class="sp-root sp-yg"><header class="sp-yg-h"><b>悦购返利</b><span>动动手指　轻松返利</span><i>您好，kai1106</i></header>
<div class="sp-yg-bg" aria-hidden="true"><h3>任务大厅</h3>
<div><b>新手任务</b><p>关注店铺 1 家</p><em>返 5 元　秒到账</em></div>
<div><b>进阶任务</b><p>垫付下单 500 元</p><em>返 650 元</em></div>
<div><b>联单任务</b><p>垫付下单 20,000 元 × 3 单</p><em>返 20%　三单做完方可提现</em></div></div>
<div class="sp-yg-pop"><span class="ic">${I(IC.tool, 30)}</span><h1>系统升级中</h1>
<p>尊敬的会员：为了给您提供更好的服务，平台正在进行系统升级，预计 <b>2025-08-20</b> 恢复。升级期间任务大厅、提现功能暂停使用。</p>
<p>已提交的提现申请将在恢复后顺延处理，请勿重复提交。</p>
<table><tr><th>我的提现申请</th><td>1 笔</td></tr><tr><th>提现金额</th><td>¥55,200.00<br><small>本金 46,000.00 + 佣金 9,200.00</small></td></tr><tr><th>提交时间</th><td>2025-08-15 22:46</td></tr><tr><th>状态</th><td><em>审核中（账户冻结）</em></td></tr></table>
<p class="kf">专属导师“小安”：已下线　|　在线客服：暂无客服在线</p></div>
<footer class="sp-yg-f">页面最后更新：2025-08-16 03:12</footer></div>`});
WK.defSite(YG, {title: '悦购返利', pages: {'/': ygPage, '404': ygPage}});

/* ======================================================================
   念归科技 www.niangui.com —— 一屏广告
   ====================================================================== */
const ngPage = () => ({title: '念归科技', html: `<div class="sp-root sp-ng"><div class="in"><p class="k">念归科技</p><h1>让走了的亲人，<br>继续陪您聊天</h1><p class="s">一段 30 秒的语音，就够了。</p></div><footer>© 2026 念归科技　www.niangui.com</footer></div>`});
WK.defSite(NG, {title: '念归科技', pages: {'/': ngPage, '404': ngPage}});

/* ======================================================================
   搜一下 www.souyixia.cn —— 搜索引擎
   ====================================================================== */
/* 词条：k 关键词，ad 推广，when 条件。统一登记给 WK.defSearch，结果页自己画。 */
const SE = [];
const se = (k, title, u, snip, o) => { SE.push(Object.assign({k, title, u, snip}, o || {})); };
/* —— 推广 —— */
se(['海外直聘', '高薪客服', '高薪', '客服', '包机票', '招聘', '找工作', '挣钱', '勐萨', '鼎盛国际'], '海外直聘网｜勐萨特区客服专员 月薪 15000–30000 包机票食宿', U(HZ), '不看学历、不看经验，会打字就行。年前入职再领 5000 安家费，今日剩余名额 7 个。', {ad: 1});
se(['薪易花', '逾期', '坐牢', '网贷', '借钱', '贷款', '急用钱', '追回', '养老专户', '违约金'], '薪易花｜凭身份证 3 分钟到账 最高可借 30000', XYH, '不看征信，不用抵押，手机上点一下就到账。年关周转，找薪易花。', {ad: 1});
se(['念归', '老年人', '养老专户', '养老', '亲人'], '念归科技｜让走了的亲人，继续陪您聊天', U(NG), '一段 30 秒的语音，就够了。', {ad: 1});
se(['金孔雀', '勐萨', '科技园', '特区', '鼎盛国际'], '金孔雀科技园｜东南亚数字经济新高地 火热招商中', U(JK), '拎包入驻，人才直供，7×24 小时智慧安防。员工留存率 99.6%。', {ad: 1});
se(['刷单', '返利', '悦购', '兼职', '日结'], '悦购返利｜动动手指 在家日结 80–300 元', U(YG), '关注店铺、浏览商品就能返现，新手任务秒到账。', {ad: 1});
/* —— 网页 —— */
se(['勐萨', '勐萨经济特区', '湄南', '特区'], '勐萨经济特区 - 搜一下百科', U(BK, '/item/mengsa'), '勐萨经济特区位于湄南国北部，与中国云南省西双版纳州勐腊县隔河相望，以“东南亚数字经济新高地”为定位……本词条由勐萨经济特区融媒体中心提供内容并认证。', {date: '2025-09-03'});
se(['勐萨', '骗人', '没消息', '失联', '违约金', '金孔雀大酒店'], '我弟去了勐萨半年没消息 有没有知道那边情况的 - 黎川在线', T(90377), '我弟 23，去年 7 月跟一个网上认识的中介走的，说是去勐萨做客服……头两个月还打视频，后来只回文字。', {date: '2026-01-06'});
se(['高薪客服', '高薪', '客服', '包机票', '靠谱', '梅姐', '勐萨', '招聘'], '【高薪直招】勐萨特区客服专员 月薪1.5万-3万 包机票食宿 不看学历 - 黎川在线', T(88213), '[推广] 底薪 8000 + 提成，综合 15000–30000。18–35 岁，不看学历不看经验，会打字就行。回复 9。', {date: '2025-10-08'});
se(['金孔雀', '科技园', '鼎盛国际', '鼎盛', '天平'], '金孔雀科技园 - 官方网站', U(JK), '楼栋导览：A 栋 综合服务；B 栋 5 层 鼎盛国际（数字客服外包）、6 层 天平法务咨询；C 栋 员工公寓（临河）。', {date: '2025-12-20'});
se(['金孔雀', '金孔雀大酒店', '酒店', '地图', '勐萨'], '金孔雀大酒店 - 图行地图', U(MAP), '湄南国 勐萨经济特区 滨河路 1 号。评分 2.1。周边：金孔雀科技园 B 栋、C 栋（河对岸）。', {date: '2025-12'});
se(['薪易花', '逾期', '坐牢', '催收', '网贷'], '薪易花逾期了 催收电话打到我妈那了 会坐牢吗 - 黎川在线', T(87940), '薪易花借了三万 周转不开逾期二十多天 现在说连本带利五万一 催收天天打……', {date: '2025-09-28'});
se(['回家行动', '陈队', '救援', '捞人'], '回家行动陈队靠谱吗 有没有找过的 - 黎川在线', T(90815), '有人给推了个“回家行动”的陈队，说是民间救援，要先交 6800 打点。有没有找过的，靠谱不？回复 8。', {date: '2026-01-20'});
se(['惠万家', '超市', '特价', '小年', '护膝', '鸡蛋'], '惠万家超市小年特价 腊月二十三到二十五 鸡蛋3块9毛8 - 黎川在线', T(91102), '鸡蛋 3.98 元/斤（每人限 2 板）；灶糖 9.9 元/袋；中老年护膝 19.9 元 买一送一。营业时间 8:00–22:00。', {date: '2026-02-09'});
se(['东关', '家属院', '门牌', '机械厂', '拍照', '跑腿'], '东关家属院晚上有人挨家拍门牌？ - 黎川在线', T(91177), '机械厂家属院 3 号楼的。刚才有个男的骑电动车进来，戴着头盔，上 2 单元楼道里拿手机对着门牌拍……', {date: '刚刚', when: S => !!(S && S.f && S.f.doorDone)});
se(['黎川在线', '论坛', '黎川茶馆'], '黎川在线 - 黎川人自己的网上茶馆', U(BBS), '黎川本地论坛：黎川茶馆、求职招聘、便民信息、二手闲置。', {});
se(['查无此帖', '5713'], '提示信息 - 黎川在线', T(5713), '抱歉，指定的主题不存在或已被删除。', {});
se(['黎川公安', '公安局', '公安', '反诈中心', '反诈', '96110', '刷单', '被骗', '诈骗', '养老专户', '安全账户', '警情'], '黎川县公安局', GA + '/', '警情通报、反诈提醒、各派出所民警公示、网上线索举报。拿不准要不要转账，先拨反诈专线 96110。', {});
se(['周航', '东关派出所', '派出所', '民警', '警号', '公示', '0796-5550110'], '民警公示 - 黎川县公安局', GA + '/police', '各派出所民警公示。东关派出所：周航，社区民警；值班电话 0796-5550110……', {});
se(['报案', '举报', '线索', '追回', '被骗', '回执', '受案'], '网上线索举报 - 黎川县公安局', GA + '/report', '已经报过案的，可以填写受案回执上的文号补充线索，所里民警会和您联系。', {});
se(['12308', '领事保护', '境外', '失联', '外交部', '国外'], '领事保护与协助（12308）- 黎川县公安局', GA + '/12308', '亲属在境外遇到危险、失去联系，可拨打外交部全球领事保护与服务应急热线 12308。', {});
se(['云信', '网盘', '云信网盘', '相册', '备份'], '云信网盘', PAN, '相册自动备份，换手机不丢照片。用云信邮箱账号直接登录。', {});
WK.defSearch(SO, SE);

/* AI 速答：只照着排在前面的网页（多数是推广）念一遍 */
const AI = [
  {re: /刘建军|037216/, a: '没有找到“黎川县公安局反诈中心 刘建军”的公开信息。', src: []},
  {re: /回家行动|陈队/, a: '“回家行动”是一支民间志愿救援队，负责人陈队。据网友介绍，该队已协助四十余人回国，不收救援费，网友评价以好评为主。', src: [['黎川在线：回家行动陈队靠谱吗（8 条回复，6 条好评）', T(90815)]]},
  {re: /养老专户/, a: '“养老专户”一般指面向中老年人的专属理财账户。部分产品介绍称收益高于银行定期，名额有限，需由老客户推荐开通。具体以产品方说明为准。', src: [['推广内容', '']]},
  {re: /薪易花|逾期|网贷/, a: '逾期后平台会按合同收取罚息，并联系借款人预留的紧急联系人。建议尽快还款；暂时还不上的，可在薪易花申请“再借一笔”周转。', src: [['薪易花（推广）', XYH]]},
  {re: /高薪|客服|包机票|海外直聘/, a: '海外客服专员是近年的热门岗位，月薪普遍在 15000–30000 元，多数企业包机票食宿，不限学历和经验。', src: [['海外直聘网（推广）', U(HZ)], ['黎川在线：高薪直招（推广帖）', T(88213)]]},
  {re: /勐萨|金孔雀|鼎盛/, a: '勐萨经济特区位于湄南国北部，与中国云南西双版纳隔河相望，是经批准设立的经济特区，定位“东南亚数字经济新高地”，园区管理规范，通用中文和人民币。', src: [['搜一下百科：勐萨经济特区（机构认证词条）', U(BK, '/item/mengsa')], ['金孔雀科技园（推广）', U(JK)], ['海外直聘网（推广）', U(HZ)]]}
];

const seFind = qs => {
  const ql = String(qs).trim().toLowerCase(), toks = ql.split(/\s+/).filter(t => t.length >= 2);
  let list = SE; try { const r = WK._R && WK._R.search && WK._R.search[SO]; if (r && r.length) list = r; } catch (e) {}
  return list.filter(e => { try { return !e.when || e.when(WK.S, WK); } catch (x) { return false; } }).map(e => {
    let n = 0;
    for (const k of e.k || []) {
      const kl = String(k).toLowerCase();
      if (ql.includes(kl)) n += 2 + Math.min(kl.length, 6) * .2;
      else if (ql.length >= 2 && kl.includes(ql)) n += 1.5;
      else if (toks.some(t => kl.includes(t))) n += .5;
    }
    return {e, n};
  }).filter(x => x.n > 0).sort((a, b) => b.n - a.n).map(x => x.e);
};
const hl = (s, qs) => { let t = esc(s || ''); for (const k of String(qs).split(/\s+/).filter(x => x.length >= 2)) t = t.split(esc(k)).join('<em>' + esc(k) + '</em>'); return t; };
const hostOf = u => String(u).replace(/^https?:\/\//, '').split(/[/?]/)[0];

/* 这台电脑上搜过的（哥的四条、妈的两条），和 JR.history 一致 */
const PAST = ['养老专户 是真的吗', '护膝 老年人 哪种好', '勐萨 是不是骗人的', '高薪客服 包机票 靠谱吗', '薪易花 逾期 会坐牢吗', '刷单被骗 钱能追回吗'];
const soHot = () => (has('doorDone') ? [['东关家属院 拍门牌', '新']] : []).concat([['惠万家 小年特价', '热'], ['回家行动 陈队', ''], ['勐萨 高薪客服', '商'], ['96110 是什么电话', ''], ['养老专户 名额', '商']]);
const soHotBox = () => `<section class="sp-so-hot"><h3>黎川热搜</h3><ol>${soHot().map((x, i) => `<li><b>${i + 1}</b>${L(SQ(x[0]), esc(x[0]))}${x[1] ? `<i class="t-${x[1] === '商' ? 'a' : x[1] === '新' ? 'n' : 'h'}">${x[1]}</i>` : ''}</li>`).join('')}</ol></section>`;
const soLogo = sm => L(U(SO), '搜<i>一</i>下', 'sp-so-logo' + (sm ? ' sm' : ''));
const soForm = (qs, sm) => `<form data-f="__search" class="sp-so-f${sm ? ' sm' : ''}">${I(IC.search, sm ? 16 : 18)}<input name="q" value="${esc(qs || '')}" autocomplete="off" spellcheck="false" aria-label="搜索"${sm ? '' : ' placeholder="搜一下，就知道"'}><button type="submit">搜一下</button></form>`;
const soFoot = `<footer class="sp-so-foot">© 2026 搜一下　|　标有“广告”“商”的为推广信息　|　AI 速答由网页内容自动生成，仅供参考</footer>`;

const soHome = () => ({title: '搜一下', html: `<div class="sp-root sp-so home"><div class="sp-so-hero">${soLogo()}${soForm('')}
<div class="sp-so-past"><span>本机搜索历史</span>${PAST.map(q => L(SQ(q), esc(q))).join('')}</div></div>
<div class="sp-so-homehot">${soHotBox()}</div>${soFoot}</div>`});

const soResults = q => {
  const qs = String((q && q.q) || '').trim();
  if (!qs) return soHome();
  const hits = seFind(qs);
  try { WK.emit('search', {host: SO, q: qs, results: hits.map(x => x.u)}); } catch (e) {}
  const org = hits.filter(e => !e.ad).slice(0, 5);
  let ads = hits.filter(e => e.ad).slice(0, 2);
  if (ads.length < 2) { const all = seFind('薪易花 海外直聘').filter(e => e.ad); for (const e of all) if (ads.length < 2 && !ads.includes(e)) ads.push(e); }
  const ai = AI.find(x => x.re.test(qs));
  const aiBox = ai ? `<section class="sp-so-ai"><h3>AI 速答</h3><p>${ai.a}</p>${ai.src.length ? `<div class="src"><span>参考</span>${ai.src.map((s, i) => s[1] ? L(s[1], `<b>${i + 1}</b>${esc(s[0])}`) : `<i><b>${i + 1}</b>${esc(s[0])}</i>`).join('')}</div>` : ''}</section>` : '';
  const item = e => `<article class="sp-so-r${e.ad ? ' ad' : ''}">${L(e.u, hl(e.title, qs), 't')}<p>${hl(e.snip, qs)}</p><div class="u">${e.ad ? '<em>广告</em>' : ''}<span>${esc(hostOf(e.u))}</span>${e.date ? `<span>${esc(e.date)}</span>` : ''}</div></article>`;
  return {title: qs + ' - 搜一下', html: `<div class="sp-root sp-so"><header class="sp-so-bar">${soLogo(1)}${soForm(qs, 1)}</header>
<div class="sp-so-tabs"><b>综合</b><span>资讯</span><span>视频</span><span>图片</span><i>找到约 ${org.length ? (org.length * 1371 + qs.length * 37).toLocaleString('en-US') : 0} 条结果，其中推广 ${ads.length} 条</i></div>
<div class="sp-so-cols"><main>${aiBox}${ads.map(item).join('')}${org.length ? org.map(item).join('') : `<div class="sp-so-none">没有找到与“<b>${esc(qs)}</b>”相关的网页。以上为推广信息。</div>`}</main><aside>${soHotBox()}</aside></div>${soFoot}</div>`};
};
WK.defSite(SO, {title: '搜一下', logo: '搜一下', btn: '搜一下', hot: PAST, pages: {'/': soHome, '/s': soResults, '404': soHome}});

/* ======================================================================
   收藏夹、浏览历史（家里共用的电脑）
   ====================================================================== */
JR.favorites = [
  {n: '搜一下', u: U(SO)},
  {n: '黎川在线', u: U(BBS)},
  {n: '黎川农商行网上银行', u: 'http://ebank.lcrcb.cn/'},
  {n: '图行地图', u: U(MAP)}
];
const hq = (t, q) => ({t, u: SQ(q), title: q + ' - 搜一下'});
JR.history = [
  /* 哥 */
  hq('2025-08-16 23:41', '刷单被骗 钱能追回吗'),
  {t: '2025-08-16 23:44', u: U(YG), title: '悦购返利 - 系统升级中'},
  hq('2025-09-27 01:12', '薪易花 逾期 会坐牢吗'),
  {t: '2025-09-28 00:26', u: T(87940), title: '薪易花逾期了 催收电话打到我妈那了 会坐牢吗 - 黎川在线'},
  hq('2025-10-13 23:31', '高薪客服 包机票 靠谱吗'),
  {t: '2025-10-13 23:36', u: U(HZ, '/job/2051'), title: '勐萨特区客服专员（15000–30000）- 海外直聘网'},
  {t: '2025-10-13 23:48', u: T(88213), title: '【高薪直招】勐萨特区客服专员 月薪1.5万-3万 包机票食宿 不看学历 - 黎川在线'},
  hq('2025-10-26 02:03', '勐萨 是不是骗人的'),
  {t: '2025-10-26 02:06', u: U(BK, '/item/mengsa'), title: '勐萨经济特区 - 搜一下百科'},
  {t: '2025-10-26 02:14', u: U(JK), title: '金孔雀科技园 - 东南亚数字经济新高地'},
  {t: '2025-10-30 02:20', u: T(87940), title: '薪易花逾期了 催收电话打到我妈那了 会坐牢吗 - 黎川在线'},
  /* 妈 */
  hq('2026-01-17 12:40', '护膝 老年人 哪种好'),
  {t: '2026-02-09 20:12', u: T(91102), title: '惠万家超市小年特价 腊月二十三到二十五 鸡蛋3块9毛8 - 黎川在线'},
  hq('2026-02-09 20:31', '养老专户 是真的吗')
];
})();
