/* 《家人们》真实照片层（photos.js，紧跟 art.js 之后加载）
   JR.photos[键] = {src, W, H, kind, date, q:{面名:[[左上],[右上],[左下]]}, ov(o, pl, p)}
   - 有登记的键：JR.art.键() 改为输出 <svg><image 照片/> + 文字层</svg>，根节点、尺寸规则和矢量版一样。
   - 带字的面（横幅、便签、清单、门牌、手机屏……）不让模型写字：照片里是空白面，字在这里用 svg 盖上去。
     q 里记每个面在成片里的三个角（占 viewBox 的坐标），pl(面名, [x,y,w,h], 内容) 把“按矢量版坐标画的内容”贴到那个面上。
   - 图片加载失败：整张退回矢量版（JR.photoBad）。 */
(function(){
'use strict';
const JR = window.JR = window.JR || {};
const A = JR.art;
if (!A) return;

const HEI = "'PingFang SC','Microsoft YaHei','Noto Sans SC','Source Han Sans SC','WenQuanYi Zen Hei',sans-serif";
const KAI = "'KaiTi','STKaiti','Kaiti SC','AR PL UKai CN','PingFang SC','Microsoft YaHei','WenQuanYi Zen Hei',sans-serif";
const SONG = "'SimSun','Songti SC','Noto Serif SC','Source Han Serif SC','PingFang SC','Microsoft YaHei',serif";
const MONO = "'Consolas','Menlo','DejaVu Sans Mono','Courier New',monospace";
const R = n => Math.round(n * 100) / 100;
const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const T = (x, y, s, size, fill, more) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${more ? ' ' + more : ''}>${s}</text>`;
const MID = 'text-anchor="middle"', END = 'text-anchor="end"', B = 'font-weight="700"';
const ff = f => `font-family="${f}"`;
const hand = (x, y, str, size, fill, seed, amp, more) => {
  const rr = rnd(seed), rot = [], dy = []; let prev = 0;
  Array.from(str).forEach(() => { rot.push(R((rr() - .5) * 2 * amp)); const d = (rr() - .5) * size * .16; dy.push(R(d - prev)); prev = d; });
  return `<text x="${x}" y="${y}" font-family="${KAI}" font-size="${size}" fill="${fill}" rotate="${rot.join(' ')}" dy="${dy.join(' ')}"${more ? ' ' + more : ''}>${str}</text>`;
};
const star = (cx, cy, r, fill) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .4 : r; d += (i ? 'L' : 'M') + R(cx + Math.cos(a) * q) + ' ' + R(cy + Math.sin(a) * q); } return `<path d="${d}z" fill="${fill}"/>`; };
let seq = 0;
const uid = () => 'jp' + (seq++).toString(36) + '_';

/* 把矢量坐标里的矩形 src=[x,y,w,h] 贴到成片里的平行四边形 q=[左上,右上,左下] 上 */
const mat = (src, q) => {
  const [x, y, w, h] = src, [tl, tr, bl] = q;
  const a = (tr[0] - tl[0]) / w, b = (tr[1] - tl[1]) / w, c = (bl[0] - tl[0]) / h, d = (bl[1] - tl[1]) / h;
  return `matrix(${R(a)} ${R(b)} ${R(c)} ${R(d)} ${R(tl[0] - a * x - c * y)} ${R(tl[1] - b * x - d * y)})`;
};

const P = JR.photos = {};
const reg = (k, W, H, def) => { P[k] = Object.assign({src: 'img/' + k + '.jpg', W, H}, def || {}); };

/* ---------- 文字层 ---------- */
/* 印在纸上的字：略糊一点、正片叠底 */
const INK = 'style="mix-blend-mode:multiply"';

reg('ph_open', 640, 480, {date: '2023/05/20',
  q: {sign: [[50, 40], [610, 40], [50, 142]], banner: [[108, 184], [590, 184], [108, 228]]},
  ov: (o, pl) =>
    pl('sign', [46, 30, 548, 100], T(320, 97, '凯旋茶铺', 56, '#fff', `${MID} ${B} letter-spacing="12"`) + T(320, 119, 'KAIXUAN TEA · 现泡奶茶', 12, '#bfe0d2', `${MID} letter-spacing="3"`)) +
    pl('banner', [26, 136, 588, 54], T(320, 177, '凯旋茶铺 2023.5.20 盛大开业', 35, '#ffe14a', `${MID} ${B} letter-spacing="2"`))
});
reg('ph_goose', 640, 480, {date: '2010/02/14'});
reg('ph_note', 480, 640, {
  q: {paper: [[75, 47], [421, 64], [52, 569]]},
  ov: (o, pl) => {
    const ink = '#27408a';
    let s = hand(110, 94, '禾苗：', 34, ink, 11, 5, B);
    ['别忘了喂鹅', '跟我去小卖部', '妈给的五毛我没花', '说好了一人一半'].forEach((t, i) => { s += hand(110, 178 + i * 42, t, 34, ink, 31 + i * 7, 6, B); });
    s += hand(356, 390, '哥', 36, ink, 5, 6, B);
    s += '<g transform="rotate(-7 250 480)" opacity=".9"><path d="M176 452Q112 430 120 330" stroke="#6b6b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M112 346l8-18 10 17" stroke="#6b6b6b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + hand(150, 486, '看每行头一个字', 27, '#666', 3, 4) + '<path d="M150 496q90 8 190-2" stroke="#777" stroke-width="1.6" fill="none"/></g>';
    return pl('paper', [50, 42, 374, 544], `<g ${INK} opacity=".92">${s}</g>`);
  }
});
reg('ph_family', 640, 480, {date: '2019/02/05'});
reg('ph_bday', 640, 480, {date: '2025/09/14'});
reg('pan_desk', 640, 480, {
  q: {note: [[237.8, 221], [312.2, 223.3], [244.4, 302.8]], banner: [[379, 90.9], [615, 79.1], [379, 122.9]]},
  ov: (o, pl) =>
    pl('banner', [392, 62, 236, 32], `<g opacity=".8">` + T(510, 85, '进了鼎盛门，就是一家人', 19, '#e2bf5c', `${MID} ${B}`) + '</g>') +
    pl('note', [0, 0, 100, 100], `<g opacity=".88">` + T(50, 44, 'ds-family.vip', 17, '#1c2440', `${MID} ${B} ${ff(KAI)} textLength="90" lengthAdjust="spacingAndGlyphs"`) + T(50, 80, 'K217', 27, '#1c2440', `${MID} ${B} ${ff(KAI)} letter-spacing="2"`) + '<path d="M10 52q40 4 80-1" stroke="#1c2440" stroke-width="1.2" fill="none" opacity=".7"/></g>')
});
reg('pan_window', 640, 480, {
  /* 招牌在窗栏后面：字排在两根栏杆之间，“大”和“酒”中间正好隔着一根 */
  xs: [272, 292.5, 313, 333.5, 368.5, 389], y: 169,
  ov: (o, pl, p) => {
    const d = P.pan_window, ch = Array.from('金孔雀大酒店');
    const row = (fill, more) => ch.map((c, i) => T(d.xs[i], d.y, c, 20, fill, `${MID} ${B} ${more}`)).join('');
    /* 成片是傍晚，照片信息写的是夜里 23:52：把天压成夜色，只留天边一点余光 */
    return `<defs><filter id="${p}b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3.5"/></filter><linearGradient id="${p}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040714" stop-opacity=".86"/><stop offset=".4" stop-color="#050818" stop-opacity=".74"/><stop offset=".52" stop-color="#060a1a" stop-opacity=".5"/><stop offset="1" stop-color="#060a1a" stop-opacity=".42"/></linearGradient></defs>` +
      `<rect width="640" height="480" fill="url(#${p}n)"/>` +
      `<g filter="url(#${p}b)">${row('#ff3a5c', '')}</g>` + row('#ffd9df', 'stroke="#ff4a68" stroke-width="1" paint-order="stroke"');
  }
});
reg('pan_bill', 480, 640, {
  q: {paper: [[68.3, 38.9], [431.7, 51.1], [50, 590]]},
  ov: (o, pl) => {
    const rows = [['机票', '8,000'], ['培训费', '20,000'], ['住宿', '60,000'], ['伙食', '38,000'], ['设备折旧', '40,000'], ['空气费', '20,000'], ['违约金', '100,000']];
    let s = T(238, 82, '鼎盛国际 · 人事部', 14, '#444', `${MID} letter-spacing="2"`) + T(238, 122, '离职赔付清单', 29, '#111', `${MID} ${B} letter-spacing="5"`);
    s += T(74, 156, '工号：K217', 14.5, '#222') + T(196, 156, '花名：阿凯', 14.5, '#222') + T(316, 156, '战队：飞鹰', 14.5, '#222');
    s += '<rect x="70" y="170" width="336" height="330" fill="none" stroke="#222" stroke-width="1.6"/><rect x="70" y="170" width="336" height="32" fill="#000" opacity=".08"/><path d="M252 170v330" stroke="#222" stroke-width="1.2"/>' + T(161, 192, '项目', 15, '#111', `${MID} ${B}`) + T(329, 192, '金额（元）', 15, '#111', `${MID} ${B}`);
    rows.forEach((r, i) => { const y = 202 + i * 36; s += `<path d="M70 ${y}h336" stroke="#222" stroke-width="1"/>` + T(92, y + 25, r[0], 18, '#111') + T(388, y + 25, r[1], 19, '#111', END); });
    s += '<path d="M70 454h336" stroke="#222" stroke-width="1.6"/>' + T(92, 486, '合计', 21, '#111', B) + T(388, 487, '286,000', 23, '#111', `${END} ${B}`);
    s += '<path d="M286 478q4-24 62-22t58 22-56 24-64-24z" stroke="#d0281e" stroke-width="2.4" fill="none" transform="rotate(-3 346 478)"/>';
    s += T(70, 528, '以上费用结清后，方可办理离职手续。', 13.5, '#333') + T(70, 574, '本人确认：', 15, '#222') + hand(150, 578, '许凯', 30, '#1c2440', 8, 7, B) + '<ellipse cx="240" cy="566" rx="19" ry="25" fill="#c8241e" opacity=".55"/><path d="M228 556q12-8 24 0M226 566q14-9 28 0M228 576q12-8 24 0" stroke="#f3f0e6" stroke-width="1.6" fill="none" opacity=".7"/>';
    return pl('paper', [46, 40, 384, 560], `<g ${ff(SONG)} ${INK} opacity=".9">${s}</g>`);
  }
});
reg('door', 480, 640, {
  q: {plate: [[186, 96], [260, 96], [186, 130]], fu: [[186.5, 197], [262.5, 197], [186.5, 273]]},
  ov: (o, pl) => {
    let s = pl('plate', [198, 106, 92, 42], '<rect x="198" y="106" width="92" height="42" rx="4" fill="#1b448a" stroke="#cfd6df" stroke-width="2.5"/>' + T(244, 138, '402', 31, '#fff', `${MID} ${B} font-family="Arial,Helvetica,sans-serif" letter-spacing="3"`));
    s += pl('fu', [206, 212, 76, 76], T(244, 266, '福', 46, '#f3cf55', `${MID} ${B} ${ff(KAI)} transform="rotate(180 244 250)"`));
    if (o.stamp !== false) s += '<rect x="20" y="574" width="5" height="42" fill="#ffc21e"/>' + T(34, 592, o.date || '2026.02.10 周二', 17, '#fff', `${B} stroke="#000" stroke-opacity=".5" stroke-width="2.5" paint-order="stroke"`) + T(34, 614, '黎川县 · 东关街道', 14, '#fff', 'stroke="#000" stroke-opacity=".5" stroke-width="2.5" paint-order="stroke"');
    return s;
  }
});
reg('map', 640, 480, {
  lab: {A: [160, 124], B: [228, 128], C: [251, 182], park: [226, 60], hotel: [452, 356]},
  ov: o => {
    const halo = 'stroke="#10160e" stroke-opacity=".8" stroke-width="3" paint-order="stroke" stroke-linejoin="round"', L = P.map.lab;
    let s = T(L.A[0], L.A[1], 'A栋', 16, '#fff', `${MID} ${B} ${halo}`) + T(L.B[0], L.B[1], 'B栋', 16, '#fff', `${MID} ${B} ${halo}`) + T(L.C[0], L.C[1], 'C栋', 16, '#fff', `${MID} ${B} ${halo}`);
    s += T(L.park[0], L.park[1], '金孔雀科技园', 18, '#fff', `${MID} ${B} letter-spacing="2" ${halo}`) + T(L.hotel[0], L.hotel[1], '金孔雀大酒店', 15, '#ffe9a0', `${MID} ${B} ${halo}`);
    s += T(16, 28, '湄南国 · 勐萨经济特区', 14, '#fff', `${B} ${halo}`) + T(16, 464, '示意图 · 影像日期 2025-12', 11, '#e6e6e6', halo);
    s += '<g transform="translate(600 36)"><circle r="17" fill="#000" opacity=".4"/><path d="M0 -13l7 22-7-5-7 5z" fill="#fff"/></g>';
    s += '<path d="M520 452v6h80v-6" stroke="#fff" stroke-width="2" fill="none"/>' + T(560, 448, '200 m', 12, '#fff', `${MID} ${halo}`);
    return s;
  }
});
reg('liu_badge', 640, 480, {
  q: {card: [[273, 147], [581, 147], [276, 375]]},
  ov: (o, pl) => {
    let s = T(154, 40, '警官证', 24, '#fff', `${MID} ${B} letter-spacing="12"`);
    s += '<g transform="translate(16 66)"><rect width="72" height="94" fill="#3f78c2"/><path d="M5 94q0-30 31-32q31 2 31 32z" fill="#1c2a4a"/><ellipse cx="36" cy="43" rx="16" ry="19" fill="#e2b48c"/><path d="M15 31q21-16 42 0l3.500 7h-49z" fill="#1c2a4a"/><rect x="17" y="35" width="38" height="4.500" fill="#0f1830"/></g>';
    s += T(106, 82, '姓名', 11.5, '#6a7486') + T(106, 106, '刘建军', 21, '#111', `${B} ${ff(SONG)}`);
    s += T(106, 132, '警号', 11.5, '#6a7486') + T(106, 156, '037216', 21, '#111', `${B} ${ff(MONO)} letter-spacing="1"`);
    s += T(16, 184, '单位', 11.5, '#6a7486') + T(16, 204, '黎川县公安局反诈中心', 16.5, '#111', B) + T(16, 221, '有效期至 2030 年 12 月', 10.5, '#6a7486');
    s += '<g opacity=".6"><circle cx="262" cy="178" r="26" fill="none" stroke="#d0281e" stroke-width="3"/>' + star(262, 178, 10, '#d0281e') + '</g>';
    return pl('card', [0, 0, 308, 228], `<g opacity=".88" style="filter:blur(.35px)">${s}</g>`);
  }
});
reg('safe_video', 360, 640, {
  ov: (o, pl, p) => `<defs><linearGradient id="${p}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient></defs>` +
    `<rect y="520" width="360" height="120" fill="url(#${p}b)"/><path d="M22 596l16 10-16 10z" fill="#fff"/><path d="M52 606h220" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><path d="M52 606h154" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="206" cy="606" r="6" fill="#fff"/>` + T(340, 611, '0:07 / 0:10', 13, '#fff', `${END} ${ff(MONO)}`)
});
reg('end_tuanju', 640, 360, {
  q: {banner: [[-142, 19.6], [742, 19.6], [-142, 60.4]]},
  ov: (o, pl) => pl('banner', [60, 30, 520, 24], '<g opacity=".85">' + T(320, 48, '进了鼎盛门，就是一家人', 15, '#c9a850', `${MID} ${B} letter-spacing="3"`) + '</g>')
});
reg('end_xiaoguan', 640, 360, {
  q: {paper: [[224.5, 62.5], [479.5, 60.5], [225.5, 242.5]]},
  ov: (o, pl) => pl('paper', [170, 44, 300, 212], `<g ${INK}>` + T(320, 98, '鼎盛国际 · 飞鹰战队', 14, '#7a5a2a', `${MID} letter-spacing="2"`) + T(320, 152, '月度销冠', 46, '#c8241e', `${MID} ${B} ${ff(KAI)} letter-spacing="6"`) + T(320, 204, 'K217', 38, '#222', `${MID} ${B} letter-spacing="4" font-family="Arial,Helvetica,sans-serif"`) + '<path d="M250 216h140" stroke="#222" stroke-width="1.5"/>' +
    '<g opacity=".6"><circle cx="418" cy="206" r="24" fill="none" stroke="#d0281e" stroke-width="3"/>' + star(418, 206, 9, '#d0281e') + '</g></g>')
});
reg('end_zhuanhu', 640, 360, {
  q: {screen: [[170, 139], [239, 137], [177, 239]]},
  ov: (o, pl) => pl('screen', [183, 126, 110, 204], '<path d="M183 150h110" stroke="#cfcfcf" stroke-width="1.5"/>' +
    '<circle cx="198" cy="172" r="8" fill="#9aa6b8"/><rect x="210" y="162" width="62" height="20" rx="5" fill="#fff"/><circle cx="198" cy="204" r="8" fill="#9aa6b8"/><rect x="210" y="194" width="48" height="20" rx="5" fill="#fff"/><rect x="216" y="232" width="56" height="20" rx="5" fill="#8fdc7a"/><rect x="196" y="262" width="76" height="20" rx="5" fill="#8fdc7a"/>' +
    '<circle cx="187" cy="272" r="8" fill="#e23a2e"/>' + T(187, 276.5, '!', 13, '#fff', `${MID} ${B}`) + '<rect x="206" y="296" width="64" height="9" rx="4.5" fill="#cfcfcf"/>')
});
reg('end_anquan', 640, 360, {
  q: {screen: [[263.5, 71], [386.5, 71], [257.5, 282.5]]},
  ov: (o, pl) => pl('screen', [220, 76, 140, 248], '<path d="M220 88q0-12 12-12h30q4 9 12 9h32q8 0 12-9h30q12 0 12 12v80h-140z" fill="#c8352a"/>' +
    T(290, 104, '黎川农商行', 13, '#ffe3df', `${MID} ${B}`) + T(290, 128, '账户余额（元）', 11.5, '#ffd0ca', MID) + T(290, 160, '0.00', 30, '#fff', `${MID} ${B} font-family="Arial,Helvetica,sans-serif"`) +
    '<g fill="#dfe3ea"><rect x="232" y="184" width="116" height="26" rx="5"/><rect x="232" y="218" width="116" height="26" rx="5"/><rect x="232" y="252" width="116" height="26" rx="5"/></g><path d="M242 197h40M242 231h52M242 265h34" stroke="#aab2c0" stroke-width="5" stroke-linecap="round"/><path d="M318 197h20M312 231h26M320 265h18" stroke="#c8352a" stroke-width="5" stroke-linecap="round" opacity=".7"/>')
});
reg('end_huijia', 640, 360, {});
reg('end_tianliang', 640, 360, {
  q: {sign: [[176, 145.5], [361, 123.5], [176, 174.5]]},
  ov: (o, pl) => pl('sign', [212, 134, 246, 42], T(335, 164, '东关派出所', 26, '#fff', `${MID} ${B} letter-spacing="6"`))
});
reg('wall', 1920, 1080, {kind: 'fill',
  /* 左边一列图标底下压暗一点，黄花地上白字才看得清 */
  ov: (o, pl, p) => `<defs><linearGradient id="${p}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#101a10" stop-opacity=".5"/><stop offset=".14" stop-color="#101a10" stop-opacity=".12"/><stop offset=".3" stop-color="#101a10" stop-opacity="0"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#${p}w)"/><rect width="1920" height="1080" fill="#0a1208" opacity=".06"/>`
});
['av_me', 'av_mom', 'av_bro', 'av_dp', 'av_xue', 'av_mei'].forEach(k => reg(k, 64, 64, {kind: 'av'}));

/* ---------- 出图 ---------- */
const bad = JR.photoBadKeys = {};
const vec = JR.artVec = {};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const photo = (k, o) => {
  o = o || {};
  const d = P[k], W = d.W, H = d.H, w = +o.w > 0 ? +o.w : 0, p = uid();
  let size, st;
  if (d.kind === 'fill') { size = 'width="100%" height="100%" preserveAspectRatio="xMidYMid slice"'; st = 'display:block;width:100%;height:100%'; }
  else if (d.kind === 'av') { size = `width="${w || W}" height="${w || H}"`; st = w ? `width:${w}px;height:${w}px` : ''; }
  else { size = `width="${w || W}" height="${w ? Math.round(w * H / W * 10) / 10 : H}"`; st = w ? `display:block;width:${w}px;max-width:100%;height:auto` : 'display:block;width:100%;height:auto'; }
  const pl = (name, src, inner) => `<g transform="${mat(src, (d.q && d.q[name]) || [[src[0], src[1]], [src[0] + src[2], src[1]], [src[0], src[1] + src[3]]])}">${inner}</g>`;
  let body = `<image href="${d.src}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" onerror="JR.photoBad(this)"/>`;
  if (d.ov) body += d.ov(o, pl, p);
  const date = o.date === undefined ? d.date : o.date;
  if (date && k !== 'door') body += T(W - H * .04, H - H * .045, date, R(H * .052), '#ff9a2e', `${END} ${ff(MONO)} ${B} letter-spacing="1" stroke="#b53a00" stroke-opacity=".4" stroke-width="2.5" paint-order="stroke"`);
  let alt = '';
  try { const m = /aria-label="([^"]*)"/.exec(vec[k]()); alt = m ? m[1] : ''; } catch (e) {}
  return `<svg class="jr-art jr-photo" data-k="${k}" data-o="${esc(JSON.stringify(o))}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" ${size}${st ? ` style="${st}"` : ''} font-family="${HEI}" role="img" aria-label="${alt}">${body}</svg>`;
};
/* 图片坏了：这个键以后都走矢量；页面上已经画出来的同键照片当场换掉 */
JR.photoBad = el => {
  const root = el && el.ownerSVGElement; if (!root) return;
  const k = root.getAttribute('data-k'); if (!k) return;
  bad[k] = 1;
  document.querySelectorAll('svg.jr-photo[data-k="' + k + '"]').forEach(n => { let o = {}; try { o = JSON.parse(n.getAttribute('data-o') || '{}'); } catch (e) {} n.outerHTML = vec[k](o); });
};
Object.keys(P).forEach(k => {
  if (typeof A[k] !== 'function') { delete P[k]; return; }
  vec[k] = A[k];
  A[k] = o => bad[k] ? vec[k](o) : photo(k, o);
  /* 预检：还没用到之前就知道图在不在 */
  try { const im = new Image(); im.onerror = () => { bad[k] = 1; }; im.src = P[k].src; } catch (e) {}
});
})();
