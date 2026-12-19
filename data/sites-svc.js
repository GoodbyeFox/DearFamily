/* 《家人们》—— 服务类站点（data/sites-svc.js）
   云信网盘 pan.yunxin.cn / 黎川公安 ga.lichuan.gov.cn / 黎川农商行网银 ebank.lcrcb.cn / 薪易花 www.xinyihua.com
   依赖 WinKit：WK.defSite。JR.bal()/txs()/payees()/pay()/paid()/loan()/hb()/art.* 只在页面函数、表单函数里调用，全部容错。
   旗标：panIn（相册访问码对了）、rep0（线索举报已提交）；私有：sv_p1 sv_p2 sv_p3 sv_note（相册四项各自看过）。
   私有变量（S.vars）：sv_rc（最近一笔转账回单）、sv_rep（举报回执）、sv_loanT（借款时间）。
   证据：V4 V5 V6（相册三张照片，页面 ev + 页内按钮）。样式见 sites-svc.css，类前缀 sv-。 */
(function () {
'use strict';
const JR = window.JR = window.JR || {};
const WK = window.WK;

/* ===== 运行时小工具（只在页面 / 表单函数里调用） ===== */
const A = (k, ...a) => { try { return (JR.art && typeof JR.art[k] === 'function') ? String(JR.art[k](...a) || '') : ''; } catch (e) { return ''; } };
const has = k => { try { return !!WK.has(k); } catch (e) { return false; } };
const flag = k => { try { WK.flag(k); } catch (e) {} };
const V = () => { try { return WK.S.vars; } catch (e) { return {}; } };
const setV = (k, v) => { try { WK.S.vars[k] = v; WK.save(); } catch (e) {} };
const hb = id => { try { JR.hb && JR.hb(id); } catch (e) {} };
const now = () => { try { return WK.now(); } catch (e) { return new Date(2026, 1, 10, 19, 40); } };
const p2 = n => String(n).padStart(2, '0');
const nowS = () => { const d = now(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const norm = s => String(s == null ? '' : s).replace(/[\s　]+/g, '').toLowerCase();
const half = s => String(s == null ? '' : s).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248));
const yuan = n => { const x = Number(n); return (isFinite(x) ? x : 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}); };
const U = (h, p) => 'http://' + h + (p || '');
const L = (u, t, cls) => `<a data-u="${u}"${cls ? ` class="${cls}"` : ''}>${t}</a>`;
const DIS = (t, cls) => `<a class="sv-dis${cls ? ' ' + cls : ''}">${t}</a>`;
/* 小图标：框架里 .wk svg 默认撑满容器，所以宽高写死在 style 上 */
const I = (d, s, o) => `<svg class="sv-i" style="width:${s || 16}px;height:${s || 16}px" viewBox="0 0 24 24" fill="${o && o.fill ? o.fill : 'none'}" stroke="${o && o.fill ? 'none' : 'currentColor'}" stroke-width="${o && o.sw ? o.sw : 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  img: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 9.5"/>',
  no: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
  tel: '<path d="M6 3h3l2 5-2 1.500a11 11 0 0 0 5.500 5.500L16 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  sync: '<path d="M20 11a8 8 0 1 0-2.300 5.700"/><path d="M20 4v7h-7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.600-3.600M8 11h6M11 8v6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
};

/* ======================================================================
   一、云信网盘 pan.yunxin.cn
   ====================================================================== */
const PAN = 'pan.yunxin.cn', ALB = '/album/k1106';
const PU = p => U(PAN, p);
const panLogo = `<svg class="sv-i" style="width:30px;height:30px" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#2f6bff"/><path d="M11 22h11a4.200 4.200 0 0 0 .600-8.360A6 6 0 0 0 11.200 12.300 4.900 4.900 0 0 0 11 22z" fill="#fff"/></svg>`;
const panWrap = (body, o) => `<div class="sv-root sv-pan"><header class="sv-pan-hd">${L(PU('/'), panLogo + '<b>云信网盘</b>', 'sv-pan-logo')}<nav>${L(PU('/'), '首页')}${DIS('相册备份')}${DIS('下载客户端')}</nav><span class="sv-pan-me">${o && o.guest ? '访客 · 仅查看' : '未登录'}</span></header><main class="sv-pan-main">${body}</main><footer class="sv-pan-ft">云信网盘 · 云信邮箱旗下产品　${DIS('用户协议')}　${DIS('隐私政策')}</footer></div>`;
/* 假二维码：固定花纹 */
const qr = () => { const n = 21; let s = '', seed = 1106; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280; const eye = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (eye(x, y)) continue; if (rnd() > .52) s += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  const e = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg class="sv-i" style="width:132px;height:132px" viewBox="-1 -1 23 23" fill="#1f2733" shape-rendering="crispEdges" aria-hidden="true"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/>${s}${e(0, 0)}${e(n - 7, 0)}${e(0, n - 7)}</svg>`; };

const panHome = err => panWrap(`<section class="sv-pan-hero"><div class="sv-pan-hl"><h1>照片自动备份，换手机也丢不了</h1><p class="sv-pan-sub">云信邮箱用户免费 10G。连上网就传，不用手点。</p>
<ul class="sv-pan-feat"><li>${I(IC.sync, 20)}<div><b>相册自动备份</b><span>手机里新拍的照片、新存的文档，联网后自动传到云端。</span></div></li><li>${I(IC.lock, 20)}<div><b>私密相册</b><span>给相册设一个访问码，只告诉你想给看的人。</span></div></li><li>${I(IC.mail, 20)}<div><b>备份提醒</b><span>相册有新内容，发一封邮件到你的云信邮箱。</span></div></li></ul></div>
<div class="sv-pan-hr"><div class="sv-pan-qr">${qr()}<b>扫码登录</b><span>打开云信 App 扫一扫</span></div>
<form data-f="open" class="sv-pan-open"><label>打开别人分享的相册</label><div class="sv-pan-row"><input class="sv-in" name="link" autocomplete="off" spellcheck="false" placeholder="粘贴相册链接"><button type="submit" class="sv-pan-btn">打开</button></div>${err ? `<p class="sv-pan-err">${err}</p>` : ''}</form></div></section>`);

const panGate = err => panWrap(`<section class="sv-pan-gate"><div class="sv-pan-gcard"><div class="sv-pan-gic">${I(IC.lock, 26)}</div><h1>新建相册</h1><p class="sv-pan-gm">xuk***@yunxin.cn 的私密相册 · 3 张照片 1 个文档</p>
<form data-f="code"><input class="sv-in" name="code" autocomplete="off" spellcheck="false" placeholder="访问码" aria-label="访问码"><button type="submit" class="sv-pan-btn">打开相册</button></form>
${err ? `<p class="sv-pan-err">${err}</p>` : ''}<p class="sv-pan-hint">相册主人留的提示：<b>那只鹅叫啥</b></p><p class="sv-pan-tip">访问码是相册主人自己设的，云信查不到，也没法找回。</p></div></section>`);
const gatePage = () => ({title: '私密相册 - 云信网盘', html: panGate('')});

const PH = [
  {n: 1, key: 'pan_desk', file: 'IMG_20251202_224709.jpg', shot: '2025-12-02 22:47', size: '2.8 MB', memo: '我工位 屏幕边上贴的那张条子 放大看', ev: {id: 'V4', title: '相册·工位照片'}, alt: '昏暗的工位，一排显示器。近处屏幕边贴着一张便签：ds-family.vip　K217'},
  {n: 2, key: 'pan_window', file: 'IMG_20251202_235240.jpg', shot: '2025-12-02 23:52', size: '3.1 MB', memo: '宿舍窗户往外 河对面亮灯的是个酒店', ev: {id: 'V5', title: '相册·宿舍窗外（金孔雀大酒店）'}, alt: '夜里的窗外：铁丝网，一条河，对岸霓虹招牌“金孔雀大酒店”'},
  {n: 3, key: 'pan_bill', file: 'IMG_20251202_235418.jpg', shot: '2025-12-02 23:54', size: '2.2 MB', memo: '想走要赔这些 他们算的', ev: {id: 'V6', title: '相册·离职赔付清单'}, alt: '《离职赔付清单》机票 8,000　培训费 20,000　住宿 60,000　伙食 38,000　设备折旧 40,000　空气费 20,000　违约金 100,000　合计 286,000'},
];
const NOTE = {file: '给禾苗.txt', mod: '2025-12-02 23:59', size: '1 KB'};
const UPT = '2025-12-03 03:24';
/* 美术没到位时的占位：把照片上有什么写出来，流程不至于断 */
const pic = p => A(p.key) || `<div class="sv-pan-noart">${I(IC.img, 30)}<span>${esc(p.alt)}</span></div>`;

const panAlbum = () => panWrap(`<div class="sv-pan-crumb">${DIS('分享给我的')}<i>/</i><b>新建相册</b></div>
<div class="sv-pan-ainfo"><span>来自 xuk***@yunxin.cn</span><span>3 张照片 · 1 个文档</span><span>最近一次备份 ${UPT}，之后没有新内容</span></div>
<div class="sv-pan-grid">${PH.map(p => `<a class="sv-pan-card" data-u="${PU(ALB + '/' + p.n)}"><div class="sv-pan-th">${pic(p)}</div><div class="sv-pan-cn">${I(IC.img, 15)}<span>${p.file}</span></div><div class="sv-pan-ct">拍摄于 ${p.shot}</div></a>`).join('')}
<a class="sv-pan-card" data-u="${PU(ALB + '/note')}"><div class="sv-pan-th sv-pan-thdoc">${I(IC.doc, 44, {sw: 1.4})}<em>TXT</em></div><div class="sv-pan-cn">${I(IC.doc, 15)}<span>${NOTE.file}</span></div><div class="sv-pan-ct">修改于 ${NOTE.mod}</div></a></div>`, {guest: 1});

const panPhoto = p => {
  const prev = p.n > 1 ? L(PU(ALB + '/' + (p.n - 1)), I(IC.back, 16) + '上一张') : `<a class="sv-dis sv-off">${I(IC.back, 16)}上一张</a>`;
  const next = p.n < PH.length ? L(PU(ALB + '/' + (p.n + 1)), '下一张' + I(IC.next, 16)) : L(PU(ALB + '/note'), '下一个' + I(IC.next, 16));
  const got = (() => { try { return WK.hasEv(p.ev.id); } catch (e) { return false; } })();
  return panWrap(`<div class="sv-pan-crumb">${L(PU(ALB), '新建相册')}<i>/</i><b>${p.file}</b><span class="sv-pan-pg">${p.n} / ${PH.length}</span></div>
<div class="sv-pan-view"><div class="sv-pan-stage"><div class="sv-pan-ph" title="点一下放大 / 还原"><div class="sv-pan-phin">${pic(p)}</div></div><div class="sv-pan-nav">${prev}<span>${I(IC.zoom, 15)}点照片放大</span>${next}</div></div>
<aside class="sv-pan-side"><h3>照片信息</h3><dl><dt>文件名</dt><dd>${p.file}</dd><dt>拍摄时间</dt><dd>${p.shot}</dd><dt>备份时间</dt><dd>${UPT}</dd><dt>大小</dt><dd>${p.size} · 4000×3000</dd><dt>设备</dt><dd>Android 手机</dd><dt>位置</dt><dd>未记录</dd></dl>
<h3>备注</h3><p class="sv-pan-memo">${p.memo}</p>
<button type="button" class="sv-pan-btn sv-pan-evb" data-ev="${p.ev.id}" data-evt="${p.ev.title}"${got ? ' disabled' : ''}>${got ? '已存证' : '截图存证'}</button></aside></div>`, {guest: 1});
};

/* 哥留的话（2025-12-02 夜里）。他的口气：不加标点，叫“禾苗”，短 */
const NOTE_LINES = [
  '禾苗',
  '你猜出来了 哈哈哈 就知道你记得将军',
  '哥没在广西 在国外 一个叫金孔雀的园子里 出不去 手机身份证都收了',
  '这个是偷着传的 前面三张你存好 工位 窗户外面 还有他们给我算的账',
  '谁找家里要钱都别给 不管他说他是谁',
  '别打钱 一分都别打 打了也不放人',
  '也别来 谁叫你来都别来',
  '工位那张 屏幕边上贴的条子是个网址 我工号也在上面',
  '密码就四个数 你生日几月几号 倒过来',
  '进去你就知道哥在这干的啥了',
  '别在里面待太久 他们会查登录',
  '看完你恨我也行',
];
const panNote = () => panWrap(`<div class="sv-pan-crumb">${L(PU(ALB), '新建相册')}<i>/</i><b>${NOTE.file}</b></div>
<div class="sv-pan-doc"><div class="sv-pan-dochd">${I(IC.doc, 16)}<span>${NOTE.file}</span><em>修改于 ${NOTE.mod} · ${NOTE.size} · 备份于 ${UPT}</em></div><div class="sv-pan-doctx">${NOTE_LINES.map(x => `<p>${x}</p>`).join('')}</div></div>
<p class="sv-pan-docnav">${L(PU(ALB + '/3'), I(IC.back, 15) + '上一个')}${L(PU(ALB), '回相册')}</p>`, {guest: 1});

/* 点照片：以点的位置为中心放大 / 还原（页面是 innerHTML 塞进去的，没法带脚本，所以挂在 document 上） */
document.addEventListener('click', e => {
  const ph = e.target && e.target.closest && e.target.closest('.sv-pan-ph'); if (!ph) return;
  const r = ph.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
  const fx = (px + ph.scrollLeft) / (ph.scrollWidth || 1), fy = (py + ph.scrollTop) / (ph.scrollHeight || 1);
  if (ph.classList.contains('sv-z')) { ph.classList.remove('sv-z'); ph.style.height = ''; return; }
  ph.style.height = Math.round(r.height) + 'px'; ph.classList.add('sv-z');
  ph.scrollLeft = Math.max(0, fx * ph.scrollWidth - px); ph.scrollTop = Math.max(0, fy * ph.scrollHeight - py);
});

const panPages = {
  '/': () => ({title: '云信网盘', html: panHome('')}),
  [ALB]: () => has('panIn') ? {title: '新建相册 - 云信网盘', html: panAlbum()} : gatePage(),
  [ALB + '/note']: () => { if (!has('panIn')) return gatePage(); flag('sv_note'); return {title: NOTE.file + ' - 云信网盘', html: panNote()}; },
  '404': () => ({title: '页面不存在 - 云信网盘', html: panWrap(`<section class="sv-pan-gate"><div class="sv-pan-gcard"><h1>页面不存在</h1><p class="sv-pan-gm">链接可能没复制全，或者相册已经被主人删除。</p><p>${L(PU('/'), '回首页', 'sv-pan-lk')}</p></div></section>`)}),
};
PH.forEach(p => { panPages[ALB + '/' + p.n] = () => { if (!has('panIn')) return gatePage(); flag('sv_p' + p.n); return {title: p.file + ' - 云信网盘', html: panPhoto(p), ev: p.ev}; }; });
WK.defSite(PAN, {title: '云信网盘', pages: panPages, forms: {
  open: f => /k1106/i.test(String(f.link || '')) ? {url: PU(ALB)} : {title: '云信网盘', html: panHome(norm(f.link) ? '没找到这个相册。看看链接是不是复制全了。' : '先把链接粘进来。')},
  code: f => {
    const c = norm(f.code);
    if (['将军', 'jiangjun', 'jj'].includes(c)) { flag('panIn'); return {url: PU(ALB)}; }
    return {title: '私密相册 - 云信网盘', html: panGate(c ? '访问码不对。' : '先输入访问码。')};
  },
}});

/* ======================================================================
   二、黎川公安 ga.lichuan.gov.cn
   ====================================================================== */
const GA = 'ga.lichuan.gov.cn';
const GU = p => U(GA, p);
const gaBadge = `<svg class="sv-i" style="width:58px;height:58px" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 3l22 7v17c0 14-9 24-22 30C17 51 8 41 8 27V10z" fill="#c9a14a"/><path d="M30 7.500l18 5.700v13.800c0 11.600-7.300 20-18 25.200-10.700-5.200-18-13.600-18-25.200V13.200z" fill="#12397d"/><path d="M30 15l3.300 8.200 8.700.600-6.700 5.600 2.200 8.600L30 33.300 22.500 38l2.200-8.600-6.700-5.600 8.700-.600z" fill="#e6c36a"/></svg>`;
const WD = '日一二三四五六';
const gaWrap = (cur, body) => { const d = now(); const nav = [['/', '首页'], ['/police', '民警公示'], ['/report', '线索举报'], ['/12308', '领事保护']];
  return `<div class="sv-root sv-ga"><div class="sv-ga-top"><span>${DIS('黎川县人民政府门户网站')}</span><span>${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 星期${WD[d.getDay()]}　${DIS('长者模式')}　${DIS('无障碍')}</span></div>
<header class="sv-ga-hd"><a class="sv-ga-brand" data-u="${GU('/')}">${gaBadge}<span><b>黎川县公安局</b><em>LICHUAN COUNTY PUBLIC SECURITY BUREAU</em></span></a><ul class="sv-ga-tel"><li><em>报警</em><b>110</b></li><li><em>反诈专线</em><b>96110</b></li><li><em>境外遇险</em><b>12308</b></li></ul></header>
<nav class="sv-ga-nav">${nav.map(([p, t]) => `<a data-u="${GU(p)}"${p === cur ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>
<main class="sv-ga-main">${body}</main>
<footer class="sv-ga-ft"><p>主办：黎川县公安局　地址：黎川县人民路 88 号</p><p>本网站不受理紧急警情。紧急情况请直接拨打 110。</p></footer></div>`; };

const GA_NOTICES = [
  {id: '2', d: '2026-02-03', t: '警情通报：一大学生出借收款码“走流水”被采取刑事强制措施', u: '/notice/2'},
  {id: 'fz', d: '2026-01-28', t: '关于防范冒充“公检法”诈骗的提醒', u: '/'},
  {id: '1', d: '2026-01-12', t: '关于敦促滞留境外人员尽快回国的通告', u: '/notice/1'},
];
const gaHome = () => gaWrap('/', `<div class="sv-ga-cols"><div class="sv-ga-l">
<article class="sv-ga-art sv-ga-red"><div class="sv-ga-tag">反诈提醒</div><h1>黎川县公安局关于防范冒充“公检法”诈骗的提醒</h1><p class="sv-ga-meta">发布时间：2026-01-28　来源：县反诈中心</p>
<p>今年 1 月以来，我县已接报冒充公安机关、检察院、法院工作人员实施的电信网络诈骗警情 9 起，群众损失 137 万余元。</p>
<p>对方一般先打电话或者在聊天软件上加好友，自称“某某公安局民警”“反诈中心民警”，能说出当事人的姓名、身份证号和家里情况，称其“名下银行卡涉案”“亲属涉嫌犯罪”，要求“配合调查”“不要告诉家里人”，最后让当事人把钱转进所谓“安全账户”“核查账户”。</p>
<p>县公安局提醒：</p>
<ol><li>公检法机关<b>不会通过电话、聊天软件办案</b>，不会在网上出示“警官证”“逮捕令”。</li><li>公检法机关<b>没有“安全账户”</b>，不会要求任何人转账、汇款，不会索要银行卡密码和验证码。</li><li>对方要求“保密”“别告诉家人”“不用管银行提示”的，直接挂断。</li><li>拿不准的，拨打全国反诈专线 <b>96110</b> 核实，或者到就近派出所当面问。我局民警信息可在本网站${L(GU('/police'), '“民警公示”')}栏查询。</li></ol>
<p class="sv-ga-sign">黎川县公安局<br>2026 年 1 月 28 日</p></article>
<section class="sv-ga-box"><h2>通知通告</h2><ul class="sv-ga-list">${GA_NOTICES.map(n => `<li>${n.u === '/' ? `<a class="sv-dis">${n.t}</a>` : L(GU(n.u), n.t)}<time>${n.d}</time></li>`).join('')}</ul></section></div>
<aside class="sv-ga-r"><section class="sv-ga-box"><h2>网上办事</h2><div class="sv-ga-ent">${L(GU('/police'), '<b>民警公示</b><span>各所社区民警、值班电话</span>')}${L(GU('/report'), '<b>线索举报</b><span>已报过案的，在这里补充线索</span>')}${L(GU('/12308'), '<b>领事保护</b><span>家人在境外遇险怎么办</span>')}</div></section></aside></div>`);

const gaNotice1 = () => gaWrap('', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 通知通告</div><article class="sv-ga-art"><h1>黎川县公安局关于敦促滞留境外人员尽快回国的通告</h1><p class="sv-ga-meta">发布时间：2026-01-12　来源：县公安局</p>
<p>经排查，我县仍有部分人员以“高薪招聘”“跨境电商客服”等名义，被诱骗或自行前往湄南国北部勐萨等地区，至今滞留未归。现通告如下：</p>
<ol><li>滞留上述地区的黎川籍人员，请尽快与家人和户籍地派出所联系，说明情况。主动回国并如实说明情况的，可以依法从宽处理。</li><li>家属收到索要“违约金”“赔付款”“路费”等信息的，<b>不要转账</b>。保存好聊天记录和对方给的收款账号，尽快到户籍地派出所报案。</li><li>“包机票、包食宿、不看学历、月薪过万”的境外招聘，一律不要去；不要帮人“介绍老乡、同学”。组织、帮助他人偷越国（边）境的，依法追究法律责任。</li><li>在境外人身安全受到威胁的，可拨打外交部全球领事保护与服务应急热线 <b>+86-10-12308</b>。</li></ol>
<p>各派出所值班电话见${L(GU('/police'), '“民警公示”')}。</p><p class="sv-ga-sign">黎川县公安局<br>2026 年 1 月 12 日</p></article>`);
const gaNotice2 = () => gaWrap('', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 通知通告</div><article class="sv-ga-art"><h1>警情通报</h1><p class="sv-ga-meta">发布时间：2026-02-03　来源：东关派出所</p>
<p>2026 年 1 月 30 日，东关派出所在工作中发现，辖区一名在外地读书的大学生王某某（女，20 岁）寒假期间在网上接“兼职”，把本人的微言收款码借给别人“走流水”，每天收 200 元“佣金”。3 天内，该收款码过账 41 万余元，均为电信网络诈骗涉案资金。</p>
<p>目前王某某名下全部账户已被冻结，本人因涉嫌帮助信息网络犯罪活动罪被依法采取刑事强制措施。</p>
<p>出租、出借、出售银行卡、电话卡、收款码，都是违法行为。</p></article>`);

const POLICE = [
  ['县反诈中心（刑侦大队）', '田明', '中队长', '0403**', '—', '96110'],
  ['县反诈中心（刑侦大队）', '谢文婷', '民警', '0418**', '—', '96110'],
  ['东关派出所', '邓卫东', '所长', '0406**', '—', '0796-5550110'],
  ['东关派出所', '周航', '社区民警', '0412**', '机械厂家属院、东关菜市场片区', '0796-5550110'],
  ['东关派出所', '罗小燕', '社区民警', '0421**', '东关小学、老汽车站片区', '0796-5550110'],
  ['城关派出所', '黄国平', '社区民警', '0409**', '人民路、县人民医院片区', '0796-5550112'],
  ['西河派出所', '付春生', '社区民警', '0415**', '西河村、工业园片区', '0796-5550137'],
  ['白马派出所', '熊志军', '社区民警', '0411**', '白马镇各村', '0796-5550164'],
];
const gaPolice = (q) => {
  const k = norm(half(q)); let res = '', hit = [];
  if (k) {
    hit = POLICE.map((r, i) => i).filter(i => { const r = POLICE[i]; return /^\d+$/.test(k) ? (k.length >= 4 && k.slice(0, 4) === r[3].slice(0, 4) && k.length <= 6) : (k.length >= 2 && (r[1].includes(k) || k.includes(r[1]))); });
    res = hit.length ? `<p class="sv-ga-qok">查到 ${hit.length} 条：${hit.map(i => `${POLICE[i][0]} ${POLICE[i][1]}（${POLICE[i][2]}）`).join('；')}。</p>` : `<p class="sv-ga-qno">未查到与“${esc(String(q).trim().slice(0, 20))}”相符的公示信息。</p>`;
  }
  let last = '';
  const rows = POLICE.map((r, i) => { const unit = r[0] === last ? '' : r[0]; const span = POLICE.filter(x => x[0] === r[0]).length; last = r[0]; return `<tr${hit.includes(i) ? ' class="hit"' : ''}>${unit ? `<th rowspan="${span}">${unit}</th>` : ''}<td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="area">${r[4]}</td>${unit ? `<td rowspan="${span}" class="tel">${r[5]}</td>` : ''}</tr>`; }).join('');
  return gaWrap('/police', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 民警公示</div><article class="sv-ga-art"><h1>黎川县公安局民警公示</h1><p class="sv-ga-meta">更新时间：2026-01-05　本栏公示县反诈中心民警和各派出所社区民警</p>
<form data-f="find" class="sv-ga-find"><label>按姓名或警号查</label><input class="sv-in" name="q" autocomplete="off" spellcheck="false" value="${esc(String(q || '').trim().slice(0, 20))}"><button type="submit" class="sv-ga-btn">查询</button></form>${res}
<div class="sv-ga-tw"><table class="sv-ga-tb"><thead><tr><th>单位</th><th>姓名</th><th>职务</th><th>警号</th><th>责任区</th><th>值班电话</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="sv-ga-note">民警上门、打电话，都可以要求对方报姓名和警号，再打所里值班电话核对。这里查不到的，请拨打 96110 核实。</p></article>`);
};

const REP_NO = 'XS202602100031';
const gaReport = (err, f) => {
  const rep = V().sv_rep;
  if (has('rep0')) return gaWrap('/report', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 线索举报</div><article class="sv-ga-art"><h1>线索举报</h1>
<div class="sv-ga-done">${I(IC.ok, 34)}<div><b>线索已收到，已转东关派出所，民警将与您联系。</b><dl><dt>受理编号</dt><dd>${REP_NO}</dd><dt>提交时间</dt><dd>${esc(rep && rep.t || nowS())}</dd><dt>关联案件</dt><dd>黎公（东）受案字〔2025〕0817 号（2025-08-17 东关派出所受理）</dd><dt>承办民警</dt><dd>周航</dd></dl></div></div>
<p class="sv-ga-note">有新情况，直接告诉联系您的民警，不用重复提交。紧急情况请拨打 110。</p></article>`);
  return gaWrap('/report', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 线索举报</div><article class="sv-ga-art"><h1>线索举报</h1><p class="sv-ga-meta">本栏用于给已经报过的案子补充线索。没报过案的，请到就近派出所或拨打 110。</p>
${err ? `<p class="sv-ga-qno">${err}</p>` : ''}
<form data-f="report" class="sv-ga-form"><label>关联回执文号</label><input class="sv-in" name="no" autocomplete="off" spellcheck="false" value="${esc(f && f.no || '')}" placeholder="《受案回执》上的文号，如 黎公（东）受案字〔2025〕0000 号"><p class="sv-ga-fh">文号印在《受案回执》的右上角。只填最后四位数字也可以。</p>
<label>情况说明</label><textarea class="sv-in" name="text" rows="6" spellcheck="false" placeholder="谁、什么时候、出了什么事。写两三句就行，详细的等民警联系你再说。">${esc(f && f.text || '')}</textarea>
<div class="sv-ga-fb"><button type="submit" class="sv-ga-btn">提交</button><span>提交后由受理该案的派出所跟进。</span></div></form></article>`);
};

const ga12308 = () => gaWrap('/12308', `<div class="sv-ga-crumb">${L(GU('/'), '首页')} &gt; 领事保护</div><article class="sv-ga-art"><h1>家人在境外遇险怎么办</h1><p class="sv-ga-meta">来源：县公安局出入境管理大队</p>
<div class="sv-ga-hot">${I(IC.tel, 26)}<div><em>外交部全球领事保护与服务应急热线（24 小时）</em><b>+86-10-12308</b><span>人在境外拨 +86-10-12308；家属在国内拨 010-12308。</span></div></div>
<h2>打之前准备好</h2><ul class="sv-ga-ul"><li>当事人姓名、身份证号（有护照的带上护照号）</li><li>什么时候、怎么出去的，跟谁一起</li><li>最后一次联系上是什么时候，他说自己在哪</li><li>对方发来的照片、定位、聊天记录</li></ul>
<h2>同时要做的</h2><ul class="sv-ga-ul"><li>到户籍地派出所报案，家属可以代报。已经报过案的，可在${L(GU('/report'), '“线索举报”')}补充。</li><li>不要自己去当地找人。</li><li>不要向任何个人转账“赎人”。</li></ul></article>`);

WK.defSite(GA, {title: '黎川县公安局', pages: {
  '/': () => ({title: '黎川县公安局', html: gaHome()}),
  '/notice/1': () => ({title: '关于敦促滞留境外人员尽快回国的通告 - 黎川县公安局', html: gaNotice1()}),
  '/notice/2': () => ({title: '警情通报 - 黎川县公安局', html: gaNotice2()}),
  '/police': () => ({title: '民警公示 - 黎川县公安局', html: gaPolice('')}),
  '/report': () => ({title: '线索举报 - 黎川县公安局', html: gaReport('')}),
  '/12308': () => { hb('H12'); return {title: '领事保护 - 黎川县公安局', html: ga12308()}; },
  '404': () => ({title: '页面不存在 - 黎川县公安局', html: gaWrap('', `<article class="sv-ga-art"><h1>您访问的页面不存在</h1><p>${L(GU('/'), '返回首页')}</p></article>`)}),
}, forms: {
  find: f => ({title: '民警公示 - 黎川县公安局', html: gaPolice(f.q || '')}),
  report: f => {
    const no = norm(half(f.no)), text = String(f.text || '').trim();
    if (has('rep0')) return {url: GU('/report')};
    if (!no) return {title: '线索举报 - 黎川县公安局', html: gaReport('请填写关联回执文号。', f)};
    if (!no.includes('0817')) return {title: '线索举报 - 黎川县公安局', html: gaReport('未查到该文号，可直接到所里报案或拨打 110。', f)};
    if (!text) return {title: '线索举报 - 黎川县公安局', html: gaReport('请填写情况说明，写两三句就行。', f)};
    setV('sv_rep', {t: nowS(), text: text.slice(0, 500)});
    flag('rep0'); hb('H12');
    return {url: GU('/report')};
  },
}});

/* ======================================================================
   三、黎川农商行个人网银 ebank.lcrcb.cn（已登录：许小禾）
   ====================================================================== */
const BK = 'ebank.lcrcb.cn';
const BU = p => U(BK, p);
const bal = () => { try { const v = JR.bal && JR.bal(); return typeof v === 'number' && isFinite(v) ? v : null; } catch (e) { return null; } };
const txs = () => { try { const v = JR.txs && JR.txs(); return Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : null; } catch (e) { return null; } };
const payees = () => { try { const v = JR.payees && JR.payees(); return Array.isArray(v) ? v.filter(x => x && x.id) : []; } catch (e) { return []; } };
const paid = id => { try { return !!(JR.paid && JR.paid(id)); } catch (e) { return false; } };
const BAL0 = 12860.40;
const balNow = () => { const b = bal(); return b == null ? BAL0 : b; };
const bkLogo = `<svg class="sv-i" style="width:34px;height:34px" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#fff"/><circle cx="18" cy="18" r="13.500" fill="none" stroke="#0a7a48" stroke-width="2.400"/><path d="M18 9v18M18 13c-3 0-5 1.700-5 4.500M18 13c3 0 5 1.700 5 4.500M18 19c-3 0-5 1.700-5 4.500M18 19c3 0 5 1.700 5 4.500" fill="none" stroke="#0a7a48" stroke-width="2" stroke-linecap="round"/></svg>`;
const bkWrap = (cur, body) => `<div class="sv-root sv-bk"><header class="sv-bk-hd"><a class="sv-bk-brand" data-u="${BU('/')}">${bkLogo}<span><b>黎川农村商业银行</b><em>个人网上银行</em></span></a><span class="sv-bk-me">许小禾（手机尾号 6620）<i>|</i>${DIS('安全退出')}</span></header>
<nav class="sv-bk-nav"><a data-u="${BU('/')}"${cur === '/' ? ' class="on"' : ''}>我的账户</a><a data-u="${BU('/transfer')}"${cur === '/transfer' ? ' class="on"' : ''}>转账汇款</a>${DIS('存款理财')}${DIS('安全中心')}</nav>
<main class="sv-bk-main">${body}</main><footer class="sv-bk-ft">黎川农村商业银行股份有限公司　客服热线 0796-5550188　${DIS('网点查询')}</footer></div>`;
const txKey = t => { const m = /^(\d{1,2})-(\d{1,2})/.exec(String(t || '')); return (m && +m[1] > 2 ? '2025-' : '2026-') + String(t || ''); };
const bkHome = () => {
  const list = txs();
  let rows;
  if (list && list.length) {
    const arr = list.slice().reverse().sort((a, b) => txKey(a.t) < txKey(b.t) ? 1 : txKey(a.t) > txKey(b.t) ? -1 : 0);
    rows = arr.map(x => { const a = Number(x.amt) || 0; return `<tr><td>${esc(x.t || '').split(' ').map(w => `<span>${w}</span>`).join(' ')}</td><td>${esc(x.to || '')}</td><td class="${a < 0 ? 'out' : 'in'}">${a < 0 ? '-' : '+'}${yuan(Math.abs(a))}</td><td>${x.bal == null ? '—' : yuan(x.bal)}</td></tr>`; }).join('');
  } else rows = `<tr><td colspan="4" class="sv-bk-empty">${list ? '近三个月没有交易记录。' : '交易明细暂时查不到，请稍后刷新。'}</td></tr>`;
  return bkWrap('/', `<section class="sv-bk-acct"><div><em>活期储蓄（借记卡）　开户网点：东关支行</em><span>可用余额（元）</span><b>${yuan(balNow())}</b></div>${L(BU('/transfer'), I(IC.swap, 18) + '转账', 'sv-bk-btn')}</section>
<section class="sv-bk-box"><h2>交易明细</h2><div class="sv-bk-tw"><table class="sv-bk-tb"><thead><tr><th>时间</th><th>摘要 / 对方</th><th>金额</th><th>余额</th></tr></thead><tbody>${rows}</tbody></table></div></section>
<section class="sv-bk-box sv-bk-safe"><h2>${I(IC.shield, 17)}安全提示</h2><ul><li>公检法机关没有“安全账户”。任何人让您把钱转进“安全账户”“核查账户”，都是诈骗。</li><li>转账时弹出的风险提示，由本行风控系统实时触发，与任何外部单位无关，请认真看完再点。</li><li>转账实时到账，转出后无法撤回。</li></ul></section>`);
};
const bkTransfer = (msg) => {
  const list = payees();
  const body = list.length ? `<form data-f="pay" class="sv-bk-form"><div class="sv-bk-fl">付款账户</div><div class="sv-bk-from">许小禾　活期储蓄（借记卡）　可用余额 <b>${yuan(balNow())}</b> 元</div>
<div class="sv-bk-fl">收款人</div><div class="sv-bk-pys">${list.map((p, i) => `<label class="sv-bk-py"><input type="radio" class="sv-hid" name="to" value="${esc(p.id)}"${i === 0 ? ' checked' : ''}><span class="sv-bk-pyc"><i class="sv-bk-dot"></i><span class="sv-bk-pyn"><b>${esc(p.name || '')}</b><em>${esc(p.bank || '')}　${esc(p.acct || '')}</em></span><span class="sv-bk-pya">${paid(p.id) ? '<small>今日已转过</small>' : ''}<b>¥ ${yuan(p.amt)}</b></span></span></label>`).join('')}</div>
<p class="sv-bk-fh">收款信息和金额已填好，请核对。转账实时到账，无法撤回。</p>
<div class="sv-bk-fb"><button type="submit" class="sv-bk-btn">下一步</button></div></form>` : `<div class="sv-bk-none">${I(IC.card, 30, {sw: 1.5})}<b>暂无可用收款人</b><span>拿到对方的户名和账号以后，会出现在这里。</span></div>`;
  return bkWrap('/transfer', `<section class="sv-bk-box"><h2>转账汇款</h2>${msg ? `<p class="sv-bk-msg">${msg}</p>` : ''}${body}</section>`);
};
const bkResult = (kind) => {
  const rc = V().sv_rc || null;
  const tb = r => `<dl class="sv-bk-rc"><dt>收款人</dt><dd>${esc(r.name || '')}</dd><dt>收款账号</dt><dd>${esc(r.acct || '')}</dd><dt>开户行</dt><dd>${esc(r.bank || '')}</dd><dt>金额</dt><dd><b>¥ ${yuan(r.amt)}</b></dd>`;
  let h;
  if (!rc || rc.kind !== kind) h = `<div class="sv-bk-res">${I(IC.card, 40, {sw: 1.5})}<h1>没有查到这笔交易</h1><p>${L(BU('/'), '回我的账户', 'sv-bk-lk')}</p></div>`;
  else if (kind === 'ok') h = `<div class="sv-bk-res ok">${I(IC.ok, 46, {sw: 1.6})}<h1>转账成功</h1>${tb(rc)}<dt>交易时间</dt><dd>${esc(rc.t)}</dd><dt>转后余额</dt><dd>¥ ${yuan(rc.bal)}</dd></dl><p class="sv-bk-rn">资金已实时到达对方账户，无法撤回。</p><p>${L(BU('/'), '回我的账户', 'sv-bk-btn')}</p></div>`;
  else if (kind === 'nomoney') h = `<div class="sv-bk-res bad">${I(IC.no, 46, {sw: 1.6})}<h1>余额不足，转账未成功</h1>${tb(rc)}<dt>可用余额</dt><dd>¥ ${yuan(rc.bal)}</dd></dl><p class="sv-bk-rn">差 ¥ ${yuan(Math.max(0, rc.amt - rc.bal))}。钱没有转出。</p><p>${L(BU('/'), '回我的账户', 'sv-bk-btn')}</p></div>`;
  else if (kind === 'dup') h = `<div class="sv-bk-res bad">${I(IC.warn, 46, {sw: 1.6})}<h1>您今天已向该账户转过一笔</h1>${tb(rc)}</dl><p class="sv-bk-rn">为了您的资金安全，同一收款账户 24 小时内只能转一笔。这一笔没有转出。</p><p>${L(BU('/'), '回我的账户', 'sv-bk-btn')}</p></div>`;
  else h = `<div class="sv-bk-res bad">${I(IC.no, 46, {sw: 1.6})}<h1>转账未成功</h1>${tb(rc)}</dl><p class="sv-bk-rn">系统暂时无法处理这笔转账，钱没有转出。请稍后再试。</p><p>${L(BU('/transfer'), '返回', 'sv-bk-btn')}</p></div>`;
  return bkWrap('/transfer', `<section class="sv-bk-box">${h}</section>`);
};
const bkDone = (kind, p, b) => { setV('sv_rc', {kind, id: p.id, name: p.name, acct: p.acct, bank: p.bank, amt: Number(p.amt) || 0, t: nowS(), bal: b}); return {url: BU('/transfer/' + kind)}; };
const dlgBody = (q, sub) => `<div class="sv-dlg"><b>${q}</b>${sub}</div>`;
let paying = false;   /* 弹窗开着的时候不重复受理 */

WK.defSite(BK, {title: '黎川农商银行个人网银', pages: {
  '/': () => ({title: '我的账户 - 黎川农商银行个人网银', html: bkHome()}),
  '/transfer': () => ({title: '转账汇款 - 黎川农商银行个人网银', html: bkTransfer('')}),
  '/transfer/ok': () => ({title: '转账成功 - 黎川农商银行个人网银', html: bkResult('ok')}),
  '/transfer/nomoney': () => ({title: '余额不足 - 黎川农商银行个人网银', html: bkResult('nomoney')}),
  '/transfer/dup': () => ({title: '转账未成功 - 黎川农商银行个人网银', html: bkResult('dup')}),
  '/transfer/fail': () => ({title: '转账未成功 - 黎川农商银行个人网银', html: bkResult('fail')}),
  '404': () => ({title: '页面不存在 - 黎川农商银行个人网银', html: bkWrap('', `<section class="sv-bk-box"><div class="sv-bk-res">${I(IC.card, 40, {sw: 1.5})}<h1>页面不存在</h1><p>${L(BU('/'), '回我的账户', 'sv-bk-lk')}</p></div></section>`)}),
}, forms: {
  /* 转账：两步银行反诈弹窗（WK.msg），都点“继续”才真的调 JR.pay(id)。
     注意 WK.msg 在按 Esc / 点右上角关闭时返回“最后一个按钮”的序号，所以“取消”必须放在最后。 */
  pay: async f => {
    if (paying) return null;
    paying = true;
    try { return await payFlow(f); } finally { paying = false; }
  },
}});
async function payFlow(f) {
    const T = '转账汇款 - 黎川农商银行个人网银';
    const p = payees().find(x => String(x.id) === String(f.to || ''));
    if (!p) return {title: T, html: bkTransfer('请先选择收款人。')};
    const amt = Number(p.amt) || 0, b0 = balNow();
    if (paid(p.id)) return bkDone('dup', p, b0);
    if (!(amt > 0)) return {title: T, html: bkTransfer('转账金额为 0，无法转账。')};
    if (amt > b0 + 1e-6) return bkDone('nomoney', p, b0);
    const who = `<p>收款人：${esc(p.name || '')}<br>账号：${esc(p.acct || '')}<br>金额：¥ ${yuan(amt)}</p>`;
    const a = await WK.msg('黎川农商银行 风险提示', dlgBody('该收款账户近期被多人举报，是否继续？', who + '<p>转账实时到账，转出后无法撤回。</p>'), 'warn', ['继续转账', '取消转账']);
    if (a !== 0) return {title: T, html: bkTransfer('已取消，钱没有转出。')};
    const c = await WK.msg('黎川农商银行 风险提示', dlgBody('请再次确认：您是否接到自称公检法/客服/亲友的转账要求？', '<p>公检法机关不会通过电话、聊天软件办案，没有“安全账户”。</p><p>拿不准，先打 96110 问一下。</p>'), 'warn', ['没有，继续转账', '有，取消转账']);
    if (c !== 0) return {title: T, html: bkTransfer('已取消，钱没有转出。')};
    let r; try { r = JR.pay ? JR.pay(p.id) : false; } catch (e) { r = false; }
    if (r === true) return bkDone('ok', p, balNow());
    if (r === 'nomoney') return bkDone('nomoney', p, balNow());
    return bkDone('fail', p, balNow());
}

/* ======================================================================
   四、薪易花 www.xinyihua.com
   ====================================================================== */
const XY = 'www.xinyihua.com';
const XU = p => U(XY, p);
const LOAN = 30000, TERMS = 12, APR = 35.9;
const plan = () => { const r = APR / 100 / 12, pay = Math.round(LOAN * r / (1 - Math.pow(1 + r, -TERMS)) * 100) / 100; const rows = []; let left = LOAN, tot = 0;
  for (let i = 1; i <= TERMS; i++) { const int = Math.round(left * r * 100) / 100; let pr = Math.round((pay - int) * 100) / 100; if (i === TERMS) pr = Math.round(left * 100) / 100; const amt = Math.round((pr + int) * 100) / 100; left = Math.round((left - pr) * 100) / 100; tot += amt; const m = 2 + i; rows.push({i, d: `${m > 12 ? 2027 : 2026}-${p2(m > 12 ? m - 12 : m)}-10`, amt, pr, int}); }
  return {pay, rows, tot: Math.round(tot * 100) / 100}; };
const xyLogo = `<svg class="sv-i" style="width:28px;height:28px" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#ff5a1f"/><path d="M10 9l6 7 6-7M16 16v8M11 17.500h10M11 21h10" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const xyWrap = (body, foot) => `<div class="sv-root sv-xy"><div class="sv-xy-col"><header class="sv-xy-hd">${L(XU('/'), xyLogo + '<b>薪易花</b>', 'sv-xy-logo')}<span>持牌机构放款 · 息费透明</span></header>${body}<footer class="sv-xy-ft"><p>贷款有风险，借款需谨慎。请根据个人能力合理贷款，理性消费。</p><p>薪易花（江州）网络小额贷款有限公司</p>${foot || ''}</footer></div></div>`;
const xyHome = () => xyWrap(`<section class="sv-xy-hero"><h1>凭身份证 3 分钟到账</h1><p class="sv-xy-cap">最高可借（元）</p><p class="sv-xy-big">200,000</p><p class="sv-xy-rate">日息低至 <b>0.02%</b>　借 1,000 元一天只要 2 毛</p>${L(XU('/loan'), '查看我的额度', 'sv-xy-cta')}<p class="sv-xy-tags"><span>不看工作</span><span>不用抵押</span><span>不上门</span></p></section>
<ul class="sv-xy-tick"><li><i></i>尾号 3307 用户 1 分钟前到账 <b>50,000</b> 元</li><li><i></i>尾号 9152 用户 4 分钟前到账 <b>8,000</b> 元</li></ul>
<section class="sv-xy-step"><h2>三步拿钱</h2><ol><li><b>1</b><span>填手机号</span></li><li><b>2</b><span>等 3 分钟</span></li><li><b>3</b><span>钱到卡里</span></li></ol></section>
<section class="sv-xy-faq"><h2>常见问题</h2><dl><dt>要准备什么资料？</dt><dd>身份证和手机号。别的不用。</dd><dt>会不会打电话给我家里人？</dt><dd>正常还款不会。逾期后，我们将依法联系您授权的紧急联系人。</dd><dt>还不上怎么办？</dt><dd>可以申请展期。展期期间息费照常计收。</dd></dl></section>`, `<p>年化利率（单利）7.2%–36%，具体以审批结果为准。日息 0.02% 仅适用于部分优质客户。</p>`);
const borrowed = () => has('loan') || !!V().sv_loanT;
const xyLoan = (err) => {
  const P = plan();
  if (borrowed()) {
    const t = V().sv_loanT || '';
    return xyWrap(`<section class="sv-xy-okc">${I(IC.ok, 44, {sw: 1.6})}<h1>借款成功</h1><p class="sv-xy-big">${yuan(LOAN)}</p><p class="sv-xy-cap">已到账 · 黎川农商银行 许小禾${t ? ' · ' + esc(t) : ''}</p></section>
<section class="sv-xy-plan"><h2>还款计划<em>共 ${TERMS} 期 · 每月 10 日自动扣款</em></h2><table><thead><tr><th>期数</th><th>还款日</th><th>应还（元）</th></tr></thead><tbody>${P.rows.map(r => `<tr><td>${r.i}/${TERMS}</td><td>${r.d}</td><td>${yuan(r.amt)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">合计应还</td><td>${yuan(P.tot)}</td></tr></tfoot></table></section>
<section class="sv-xy-up"><b>按时还款 3 期，额度可提到 80,000</b><span class="sv-xy-cta sv-xy-off">额度已用完</span></section>`, `<p>本笔借款年化利率（单利）${APR.toFixed(2)}%，含利息及融资担保费。逾期按日加收未还金额 0.1% 的罚息，并将联系您授权的紧急联系人。</p>`);
  }
  return xyWrap(`<section class="sv-xy-hero sv-xy-q"><p class="sv-xy-hi">许小禾，你的额度出来了</p><p class="sv-xy-cap">可借（元）</p><p class="sv-xy-big">${yuan(LOAN)}</p><p class="sv-xy-rate">新人专享额度 · 今天 24:00 前有效</p></section>
<form data-f="loan" class="sv-xy-form"><dl><dt>认证方式</dt><dd>本机号码一键认证（尾号 6620）</dd><dt>借多少</dt><dd>${yuan(LOAN)} 元</dd><dt>借多久</dt><dd>${TERMS} 个月</dd><dt>每月还</dt><dd>${yuan(P.pay)} 元</dd><dt>收款卡</dt><dd>黎川农商银行 许小禾</dd></dl>
${err ? `<p class="sv-xy-err">${err}</p>` : ''}<button type="submit" class="sv-xy-cta">一键借款 立即到账</button><p class="sv-xy-agree">点击按钮即表示已阅读并同意《借款协议》《委托担保协议》《个人信息授权书》《紧急联系人授权书》</p></form>
<p class="sv-xy-tags"><span>不看征信</span><span>不用抵押</span><span>3 分钟到账</span></p>`, `<p>年化利率（单利）${APR.toFixed(2)}%，含利息及融资担保费。</p>`);
};
WK.defSite(XY, {title: '薪易花', pages: {
  '/': () => ({title: '薪易花 - 凭身份证 3 分钟到账', html: xyHome()}),
  '/loan': () => { hb('H8'); return {title: borrowed() ? '借款成功 - 薪易花' : '我的额度 - 薪易花', html: xyLoan('')}; },
  '404': () => ({title: '页面走丢了 - 薪易花', html: xyWrap(`<section class="sv-xy-hero"><h1>页面走丢了</h1>${L(XU('/'), '回首页', 'sv-xy-cta')}</section>`)}),
}, forms: {
  loan: () => {
    if (borrowed()) return {url: XU('/loan')};
    let r; try { r = JR.loan ? JR.loan() : false; } catch (e) { r = false; }
    if (has('loan') || r === true) { setV('sv_loanT', nowS()); return {url: XU('/loan')}; }
    return {title: '我的额度 - 薪易花', html: xyLoan('系统繁忙，请稍后再试。')};
  },
}});
})();
