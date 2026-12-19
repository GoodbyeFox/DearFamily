/* 《家人们》美术（art.js）
   JR.art.键(opts) → 内联 SVG 的 html 字符串。全部可无参调用；可选 {w}（固定像素宽，默认宽 100%）。
   照片类另收 {date:'2023/05/20'} 改右下角橙色日期水印，{date:false} 关掉。
   - 头像 av_*：viewBox 64×64，不带内联尺寸样式（聊天框的 css 管大小；单用时是 64px，或传 {w}）。
   - wall：铺满容器（width/height 100%，slice），可直接给 GAME.wallpaper。
   - <defs> 里的 id 每次调用都带新前缀，同页多张不冲突。
   JR.art.keys 是全部键名。 */
(function(){
'use strict';
const JR = window.JR = window.JR || {};
const A = JR.art = JR.art || {};

const HEI = "'PingFang SC','Microsoft YaHei','Noto Sans SC','Source Han Sans SC','WenQuanYi Zen Hei',sans-serif";
const KAI = "'KaiTi','STKaiti','Kaiti SC','AR PL UKai CN','PingFang SC','Microsoft YaHei','WenQuanYi Zen Hei',sans-serif";
const SONG = "'SimSun','Songti SC','Noto Serif SC','Source Han Serif SC','PingFang SC','Microsoft YaHei',serif";
const MONO = "'Consolas','Menlo','DejaVu Sans Mono','Courier New',monospace";
const R = n => Math.round(n * 10) / 10;
const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
let seq = 0;
const SALT = Math.random().toString(36).slice(2, 6);
const uid = () => 'jr' + SALT + (seq++).toString(36) + '_';
const stops = st => st.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ''}/>`).join('');
const lg = (id, x1, y1, x2, y2, st) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg = (id, cx, cy, r, st) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const rgU = (id, cx, cy, r, st) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const T = (x, y, s, size, fill, more) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}"${more ? ' ' + more : ''}>${s}</text>`;
const MID = 'text-anchor="middle"', END = 'text-anchor="end"', B = 'font-weight="700"';
const ff = f => `font-family="${f}"`;

/* 根节点。k.av 头像；k.fill 铺满容器 */
const svg = (W, H, body, o, k) => {
  o = o || {}; k = k || {};
  const w = +o.w > 0 ? +o.w : 0;
  let size, st;
  if (k.fill) { size = 'width="100%" height="100%" preserveAspectRatio="xMidYMid slice"'; st = 'display:block;width:100%;height:100%'; }
  else if (k.av) { size = `width="${w || W}" height="${w || H}"`; st = w ? `width:${w}px;height:${w}px` : ''; }
  else { size = `width="${w || W}" height="${w ? R(w * H / W) : H}"`; st = w ? `display:block;width:${w}px;max-width:100%;height:auto` : 'display:block;width:100%;height:auto'; }
  return `<svg class="jr-art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" ${size}${st ? ` style="${st}"` : ''} font-family="${HEI}" role="img" aria-label="${k.alt || ''}">${body}</svg>`;
};
/* 照片收尾：暗角 + 颗粒 + 右下角日期 */
const pic = (W, H, o, k, draw) => {
  o = o || {};
  const p = uid(), d = draw(p, o);
  let defs = d[0] + rg(p + 'v', .5, .5, .75, [[k.vin == null ? .5 : k.vin, '#000', 0], [1, '#000', k.vig == null ? .45 : k.vig]]);
  let end = `<rect width="${W}" height="${H}" fill="url(#${p}v)"/>`;
  if (k.grain !== 0) {
    defs += `<filter id="${p}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="${k.seed || 4}"/><feColorMatrix values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1"/></filter>`;
    end += `<rect width="${W}" height="${H}" filter="url(#${p}n)" opacity="${k.grain || .16}" style="mix-blend-mode:overlay"/>`;
  }
  const date = o.date === undefined ? k.date : o.date;
  if (date) end += T(W - H * .04, H - H * .045, date, R(H * .052), '#ff9a2e', `${END} ${ff(MONO)} ${B} letter-spacing="1" stroke="#b53a00" stroke-opacity=".4" stroke-width="2.5" paint-order="stroke"`);
  return svg(W, H, `<defs>${defs}</defs>${d[1]}${end}${d[2] || ''}`, o, k);
};
/* 手写：逐字歪一点 */
const hand = (x, y, str, size, fill, seed, amp, more) => {
  const rr = rnd(seed), rot = [], dy = []; let prev = 0;
  Array.from(str).forEach(() => { rot.push(R((rr() - .5) * 2 * amp)); const d = (rr() - .5) * size * .16; dy.push(R(d - prev)); prev = d; });
  return `<text x="${x}" y="${y}" font-family="${KAI}" font-size="${size}" fill="${fill}" rotate="${rot.join(' ')}" dy="${dy.join(' ')}"${more ? ' ' + more : ''}>${str}</text>`;
};
const star = (cx, cy, r, fill) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .4 : r; d += (i ? 'L' : 'M') + R(cx + Math.cos(a) * q) + ' ' + R(cy + Math.sin(a) * q); } return `<path d="${d}z" fill="${fill}"/>`; };
/* 扁平小人。x 中线，y 脚底，u = 身高/8 */
const man = (x, y, u, c) => {
  const sk = c.skin || '#eec39e', hr = c.hair || '#1f1b1a', top = c.top || '#666', hy = y - 7.3 * u, sh = y - 6.5 * u;
  const P = (a, b) => R(x + a * u) + ' ' + R(sh + b * u), N = v => R(v * u);
  const arm = (s, a) => `<path d="M${P(s * .9, .42)}L${P(a[0], a[1])}" stroke="${c.sleeve || top}" stroke-width="${N(.5)}" stroke-linecap="round" fill="none"/><circle cx="${R(x + a[0] * u)}" cy="${R(sh + a[1] * u)}" r="${N(.26)}" fill="${sk}"/>`;
  const aL = arm(-1, c.aL || [-1.2, 2.7]), aR = arm(1, c.aR || [1.2, 2.7]);
  let s = '';
  if (c.long) s += `<path d="M${P(-.7, -.9)}v${N(1.6)}q${N(.7)} ${N(.3)} ${N(1.4)} 0v${N(-1.6)}z" fill="${hr}"/>`;
  s += `<path d="M${P(-.42, 2.9)}V${R(y - .15 * u)}M${P(.42, 2.9)}V${R(y - .15 * u)}" stroke="${c.leg || '#39445c'}" stroke-width="${N(.72)}" stroke-linecap="round" fill="none"/>`;
  s += (c.aLf ? '' : aL) + (c.aRf ? '' : aR);
  s += `<rect x="${R(x - 1.05 * u)}" y="${R(sh)}" width="${N(2.1)}" height="${N(3.1)}" rx="${N(.42)}" fill="${top}"/>`;
  if (c.zip) s += `<path d="M${P(0, .1)}V${R(sh + 3.1 * u)}" stroke="${c.zip}" stroke-width="${N(.07)}"/>`;
  if (c.apron) s += `<rect x="${R(x - .72 * u)}" y="${R(sh + 1 * u)}" width="${N(1.44)}" height="${N(2.5)}" rx="${N(.12)}" fill="${c.apron}"/><path d="M${P(-.55, 1.05)}L${P(-.28, .02)}M${P(.55, 1.05)}L${P(.28, .02)}" stroke="${c.apron}" stroke-width="${N(.16)}"/>`;
  s += `<rect x="${R(x - .22 * u)}" y="${R(sh - .32 * u)}" width="${N(.44)}" height="${N(.55)}" fill="${sk}"/>`;
  if (c.scarf) s += `<rect x="${R(x - .56 * u)}" y="${R(sh - .16 * u)}" width="${N(1.12)}" height="${N(.46)}" rx="${N(.22)}" fill="${c.scarf}"/>`;
  s += `<circle cx="${R(x)}" cy="${R(hy - .1 * u)}" r="${N(.65)}" fill="${hr}"/>`;
  if (c.tail) s += `<path d="M${R(x + .45 * u)} ${R(hy - .55 * u)}q${N(.8)} ${N(.1)} ${N(.6)} ${N(1.3)}q${N(-.4)} ${N(-.3)} ${N(-.55)} ${N(-.9)}z" fill="${hr}"/>`;
  s += `<ellipse cx="${R(x)}" cy="${R(hy + .1 * u)}" rx="${N(.52)}" ry="${N(.54)}" fill="${sk}"/>`;
  if (c.fringe) s += `<path d="M${R(x - .54 * u)} ${R(hy - .02 * u)}q${N(.54)} ${N(-.36)} ${N(1.08)} 0v${N(-.36)}h${N(-1.08)}z" fill="${hr}"/>`;
  if (!c.noface) s += `<circle cx="${R(x - .2 * u)}" cy="${R(hy + .1 * u)}" r="${N(.055)}" fill="#2a2220"/><circle cx="${R(x + .2 * u)}" cy="${R(hy + .1 * u)}" r="${N(.055)}" fill="#2a2220"/><path d="M${R(x - .17 * u)} ${R(hy + .32 * u)}q${N(.17)} ${N(.15)} ${N(.34)} 0" stroke="#a5553f" stroke-width="${N(.055)}" fill="none" stroke-linecap="round"/>`;
  s += (c.aLf ? aL : '') + (c.aRf ? aR : '');
  return s;
};

/* ================= 头像（64×64） ================= */
const av = (o, alt, body, defs) => svg(64, 64, (defs ? `<defs>${defs}</defs>` : '') + body, o, {av: 1, alt});
const BG = c => `<rect width="64" height="64" fill="${c}"/>`;
/* 可复用的头像主体（家庭群拼图也用） */
const body_me = () => BG('#fbeeb8') + '<path d="M32 44V28" stroke="#4d9a3a" stroke-width="3.4" stroke-linecap="round"/><path d="M32 31C21 31 15 24 15 14c11 0 17 7 17 17z" fill="#6cbf4b"/><path d="M32 28c0-9 6-15 16-15c0 10-6 15-16 15z" fill="#8fd35f"/><path d="M20 42h24l-3 15H23z" fill="#c9764a"/><rect x="18" y="39" width="28" height="6" rx="2" fill="#dd8a5b"/>';
const body_mom = p => {
  const pet = a => `<path d="M0 0C-8 -9 -6 -22 0 -29C6 -22 8 -9 0 0z" fill="url(#${p}b)" stroke="#e85a92" stroke-width=".6" transform="translate(32 48) rotate(${a})"/>`;
  return [lg(p + 'a', 0, 0, 0, 1, [[0, '#a8e0f4'], [.55, '#62bccb'], [1, '#2e8f6f']]) + lg(p + 'b', 0, 1, 0, 0, [[0, '#ff6fa5'], [1, '#ffe1ec']]),
    `<rect width="64" height="64" fill="url(#${p}a)"/><circle cx="49" cy="13" r="9" fill="#fff7c9" opacity=".85"/><ellipse cx="12" cy="50" rx="17" ry="6" fill="#1f7a4d"/><ellipse cx="52" cy="53" rx="18" ry="7" fill="#2a8c58"/><ellipse cx="32" cy="59" rx="24" ry="8" fill="#17663f"/>` + [-70, 70, -42, 42, -20, 20, 0].map(pet).join('') + '<ellipse cx="32" cy="46.5" rx="5" ry="2.6" fill="#ffd34d"/>'];
};
const body_bro = () => BG('#f4c183') + '<circle cx="32" cy="35" r="25" fill="#fbe3bd"/><path d="M37 5l-3.4 24" stroke="#e2574c" stroke-width="4" stroke-linecap="round"/><path d="M19 22h26l-3.5 32a3 3 0 0 1-3 2.6H25.5a3 3 0 0 1-3-2.6z" fill="#fff"/><path d="M20.6 30h22.8l-2.6 23.6a2 2 0 0 1-2 1.8H25.2a2 2 0 0 1-2-1.8z" fill="#c98f5e"/><path d="M20.6 30h22.8l-.5 5q-5 3-11 0t-10.8 0z" fill="#f3dcc0"/><g fill="#3b2418"><circle cx="27" cy="50.5" r="2.4"/><circle cx="32" cy="52" r="2.4"/><circle cx="37" cy="50.5" r="2.4"/><circle cx="29.5" cy="46" r="2.4"/><circle cx="35" cy="46.4" r="2.4"/></g><rect x="17" y="18" width="30" height="5.4" rx="2.7" fill="#e9eef2"/><circle cx="32" cy="39.5" r="4.6" fill="#2f7d5b"/><path d="M30 41q2-5 4.4-3.6q-1 3.6-4.4 3.6z" fill="#fff"/>';

A.av_me = o => av(o, '头像：一棵小苗', body_me());
A.av_mom = o => { const p = uid(), b = body_mom(p); return av(o, '头像：莲花', b[1], b[0]); };
A.av_bro = o => av(o, '头像：奶茶杯', body_bro());
A.av_dp = o => { const p = uid(); return av(o, '头像：摩托车',
  `<rect width="64" height="64" fill="url(#${p}a)"/><circle cx="47" cy="20" r="8" fill="#ffe9a8" opacity=".9"/><rect y="50" width="64" height="14" fill="#3a3340"/>` +
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 42H8" stroke="#b9bcc4" stroke-width="3.4"/><path d="M47 44L40 25" stroke="#5a5d66" stroke-width="3"/><path d="M36 24h8" stroke="#22242a" stroke-width="2.6"/><path d="M18 44l9-11h12l5 9H27z" stroke="#22242a" stroke-width="3"/></g>' +
  '<path d="M25 31q7-6 15 0l-2.4 6H27.6z" fill="#d8322c"/><path d="M14 30h13l-1.4 4.4H17.6z" fill="#22242a"/><circle cx="44.6" cy="26.6" r="3" fill="#ffe14a"/>' +
  '<g fill="#3a3340" stroke="#17181c" stroke-width="4.4"><circle cx="17" cy="45" r="8"/><circle cx="47" cy="45" r="8"/></g><circle cx="17" cy="45" r="2" fill="#c9ccd4"/><circle cx="47" cy="45" r="2" fill="#c9ccd4"/>',
  lg(p + 'a', 0, 0, 0, 1, [[0, '#f9a45c'], [1, '#e85d5d']])); };
A.av_xue = o => av(o, '头像：一只橘猫', BG('#d6e9f7') +
  '<path d="M8 64q4-13 24-13t24 13z" fill="#f4ad57"/><path d="M11 31L13 8l15 11zM53 31L51 8 36 19z" fill="#f0a24a"/><path d="M15.5 24l1-10 7 5.4zM48.5 24l-1-10-7 5.4z" fill="#f9c9b8"/><ellipse cx="32" cy="38" rx="22.5" ry="19" fill="#f4ad57"/>' +
  '<path d="M32 19.5v8M26 20.4l1.5 6M38 20.4l-1.5 6" stroke="#c97a26" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="32" cy="46.5" rx="10.5" ry="7.6" fill="#fff3e2"/>' +
  '<ellipse cx="22.6" cy="36" rx="4.2" ry="4.8" fill="#86b84e"/><ellipse cx="41.4" cy="36" rx="4.2" ry="4.8" fill="#86b84e"/><ellipse cx="22.6" cy="36" rx="1.4" ry="3.8" fill="#1c1c1c"/><ellipse cx="41.4" cy="36" rx="1.4" ry="3.8" fill="#1c1c1c"/>' +
  '<path d="M29.8 42h4.4L32 44.8z" fill="#e8798a"/><path d="M32 44.8v2q-2.6 2.8-5 .6M32 46.8q2.6 2.8 5 .6" stroke="#8a5a3a" fill="none" stroke-width="1.1" stroke-linecap="round"/><path d="M22 46l-12-2M22 48.6l-12 2M42 46l12-2M42 48.6l12 2" stroke="#fff" stroke-width=".9"/>');
A.av_ding = o => av(o, '头像：卡通小熊', BG('#c9b8f2') +
  '<g fill="#fff8ea" stroke="#3a2f4a" stroke-width="2"><circle cx="15" cy="20" r="7"/><circle cx="49" cy="20" r="7"/><circle cx="32" cy="37" r="21.5"/></g><circle cx="15" cy="20" r="3" fill="#ffb3c1"/><circle cx="49" cy="20" r="3" fill="#ffb3c1"/>' +
  '<path d="M20 34q3.4-4.6 6.8 0M37.2 34q3.4-4.6 6.8 0" stroke="#3a2f4a" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="18.5" cy="42" rx="4.2" ry="2.6" fill="#ffb3c1"/><ellipse cx="45.5" cy="42" rx="4.2" ry="2.6" fill="#ffb3c1"/><path d="M27 41q5 8 10 0z" fill="#e8607a" stroke="#3a2f4a" stroke-width="1.6" stroke-linejoin="round"/>' +
  '<path d="M46 6l1.6 3.6 3.8.4-2.8 2.6.8 3.8-3.4-2-3.4 2 .8-3.8-2.8-2.6 3.8-.4z" fill="#ffd84a"/>');
A.av_fam = o => { const p = uid(), m = body_mom(p), cell = (x, y, s) => `<g transform="translate(${x} ${y}) scale(.3125)">${s}</g>`;
  return av(o, '群头像：四个小头像拼在一起', BG('#e4e8ed') + cell(11, 11, m[1]) + cell(33, 11, body_bro()) + cell(11, 33, body_me()) +
    cell(33, 33, BG('#c8201c') + T(32, 49, '福', 46, '#ffd84a', `${MID} ${B} ${ff(KAI)}`)), m[0]); };
A.av_kun = o => { const p = uid(); return av(o, '头像：鼎盛国际的标志',
  `<rect width="64" height="64" fill="url(#${p}a)"/><circle cx="32" cy="24" r="16" fill="none" stroke="#e9c15a" stroke-width="1.4"/>` +
  '<g fill="#f0c95f"><rect x="23" y="12" width="3.4" height="7"/><rect x="37.6" y="12" width="3.4" height="7"/><path d="M20 17.6h24v2.6h-1.6v6.4q0 6-10.4 6t-10.4-6v-6.4H20z"/><rect x="24" y="31" width="3" height="5.6"/><rect x="30.5" y="32" width="3" height="5"/><rect x="37" y="31" width="3" height="5.6"/></g>' +
  T(32, 52.5, '鼎盛国际', 11.5, '#f3d072', `${MID} ${B} letter-spacing=".6"`) + T(32, 59, 'DINGSHENG INTL', 4.4, '#a9bfe8', `${MID} letter-spacing=".7"`),
  lg(p + 'a', 0, 0, 1, 1, [[0, '#0c2760'], [1, '#1c55b8']])); };
A.av_chen = o => { const p = uid(); return av(o, '头像：红底黄字“回家”',
  `<rect width="64" height="64" fill="url(#${p}a)"/><path d="M15 21L32 9l17 12" stroke="#ffd83a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  T(32, 46, '回家', 24, '#ffd83a', `${MID} ${B}`) + '<path d="M17 52.5h30" stroke="#ffd83a" stroke-width="1.6" stroke-linecap="round"/>',
  lg(p + 'a', 0, 0, 0, 1, [[0, '#e02a24'], [1, '#ad1210']])); };
A.av_liu = o => { const p = uid(); return av(o, '头像：一张警徽样式的网图',
  `<rect width="64" height="64" fill="url(#${p}c)"/><path d="M32 6l20 6.4v17.4c0 13.4-8.4 22-20 27.2C20.4 51.8 12 43.2 12 29.8V12.4z" fill="#1b3f8f" stroke="#e6b93a" stroke-width="2.6"/>` +
  star(32, 24.5, 9.5, '#e6b93a') + '<path d="M18.6 29q2 13 13.4 18.6M45.4 29q-2 13-13.4 18.6" stroke="#e6b93a" stroke-width="2.2" fill="none" stroke-dasharray="2.6 1.5"/><rect x="19.5" y="36.5" width="25" height="9.6" rx="1" fill="#c62828"/>' +
  T(32, 44.2, '警察', 7.8, '#fff', `${MID} ${B} letter-spacing="1.5"`) + T(32, 58, '素材网', 6.5, '#9a9a9a', `${MID} transform="rotate(-24 32 32)"`) + T(30, 12, '素材网', 6.5, '#9a9a9a', `${MID} transform="rotate(-24 32 32)"`),
  `<pattern id="${p}c" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><path d="M0 0h5v5H0zM5 5h5v5H5z" fill="#d6d6d6"/></pattern>`); };
A.av_zhou = o => av(o, '默认头像', BG('#c3c8cf') + '<circle cx="32" cy="25" r="11.5" fill="#f4f5f7"/><path d="M9 64c0-15 9.6-23 23-23s23 8 23 23z" fill="#f4f5f7"/>');
A.av_mei = o => { const p = uid(), fl = (x, y, s) => { let t = ''; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; t += `<circle cx="${R(x + Math.cos(a) * 4.6 * s)}" cy="${R(y + Math.sin(a) * 4.6 * s)}" r="${R(4 * s)}"/>`; } return `<g fill="#e23d6c">${t}</g><circle cx="${x}" cy="${y}" r="${R(2.2 * s)}" fill="#ffd34d"/>`; };
  return av(o, '头像：一枝梅花', `<rect width="64" height="64" fill="url(#${p}a)"/><path d="M2 58Q24 48 34 31T62 6M30 39q-8-3-12-12M43 21q8 1 13 8" stroke="#5a3a2a" stroke-width="3" fill="none" stroke-linecap="round"/>` + fl(21, 45, 1.25) + fl(39, 26, 1.35) + fl(53, 12, 1) + fl(17, 25, .9) + fl(56, 31, .8),
  lg(p + 'a', 0, 0, 0, 1, [[0, '#fff1f4'], [1, '#f6c3d0']])); };

/* ================= 桌面老照片 ================= */
/* 开业大吉：横幅上的日期就是文件夹 PIN */
A.ph_open = o => pic(640, 480, o, {date: '2023/05/20', alt: '照片：奶茶店开业，横幅写着“凯旋茶铺 2023.5.20 盛大开业”', vig: .42}, p => {
  const rr = rnd(520);
  let c1 = '', c2 = '';
  for (let i = 0; i < 32; i++) { const d = `M${Math.round(10 + rr() * 620)} ${Math.round(414 + rr() * 66)}h${Math.round(3 + rr() * 6)}v${Math.round(2 + rr() * 2)}h-3z`; if (rr() < .8) c1 += d; else c2 += d; }
  const conf = `<path d="${c1}" fill="#d9302a"/><path d="${c2}" fill="#f2c14a"/>`;
  const basket = (x, txt) => {
    const cs = ['#e8404a', '#ffcf3a', '#ff8fb0', '#fff', '#f2702a'], g = ['', '', '', '', ''];
    for (let i = 0; i < 15; i++) g[i % 5] += `<circle cx="${Math.round(x + (rr() - .5) * 78)}" cy="${Math.round(268 + (rr() - .5) * 64)}" r="${Math.round(8 + rr() * 5)}"/>`;
    const f = g.map((t, i) => `<g fill="${cs[i]}">${t}</g>`).join('');
    const rib = (dx, s) => `<rect x="${x + dx - 8}" y="300" width="16" height="92" fill="#d6201c"/>` + `<text font-size="12" fill="#ffe14a" ${MID} ${B}>` + Array.from(s).map((ch, i) => `<tspan x="${x + dx}" y="${320 + i * 19}">${ch}</tspan>`).join('') + '</text>';
    return `<path d="M${x} 320L${x - 30} 452M${x} 320L${x + 30} 452M${x} 320V446" stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"/><ellipse cx="${x}" cy="272" rx="52" ry="46" fill="#2f7d3f"/>${f}` + rib(-16, txt[0]) + rib(16, txt[1]);
  };
  const defs = lg(p + 'g', 0, 0, 0, 1, [[0, '#2b4a44'], [1, '#162622']]) + lg(p + 's', 0, 0, 0, 1, [[0, '#c4bfb4'], [1, '#a9a498']]);
  let s = '<g transform="translate(320 240) rotate(-1.3) scale(1.04) translate(-320 -240)">';
  s += '<rect x="-20" y="-20" width="680" height="440" fill="#d9d3c6"/><path d="M-20 22h680" stroke="#c3bcad" stroke-width="2"/>';
  s += '<rect x="-20" y="34" width="62" height="96" fill="#2c5fa8"/>' + T(34, 96, '店', 44, '#fff', `${END} ${B}`) + '<rect x="598" y="34" width="62" height="96" fill="#c9482e"/>' + T(606, 96, '美', 44, '#ffe9c9', B);
  s += '<rect x="-20" y="130" width="62" height="280" fill="#8d9aa3"/><rect x="598" y="130" width="62" height="280" fill="#6f7c78"/>';
  /* 门头 */
  s += '<rect x="46" y="30" width="548" height="100" fill="#1f5c4a"/><rect x="46" y="124" width="548" height="6" fill="#143f33"/>';
  s += '<circle cx="110" cy="80" r="30" fill="#f3e9d2"/><path d="M97 68h26l-3.4 30h-19.2z" fill="#c98f5e"/><rect x="95" y="64" width="30" height="5" rx="2.5" fill="#1f5c4a"/><path d="M114 52l-2.4 14" stroke="#e2574c" stroke-width="3.4" stroke-linecap="round"/>';
  s += T(350, 97, '凯旋茶铺', 56, '#fff', `${MID} ${B} letter-spacing="12"`) + T(350, 119, 'KAIXUAN TEA · 现泡奶茶', 12, '#bfe0d2', `${MID} letter-spacing="3"`);
  /* 店面 */
  s += `<rect x="46" y="130" width="548" height="282" fill="url(#${p}g)"/>`;
  s += '<g fill="#f3ead6"><rect x="74" y="206" width="78" height="56"/><rect x="162" y="206" width="78" height="56"/><rect x="250" y="206" width="78" height="56"/></g><path d="M82 220h60M82 232h48M82 244h56M170 220h60M170 232h44M170 244h58M258 220h60M258 232h52M258 244h40" stroke="#b79a6a" stroke-width="3"/>';
  s += '<circle cx="120" cy="196" r="5" fill="#ffe2a0"/><circle cx="210" cy="196" r="5" fill="#ffe2a0"/><circle cx="300" cy="196" r="5" fill="#ffe2a0"/>';
  s += '<rect x="60" y="312" width="300" height="100" fill="#b98a5a"/><rect x="60" y="306" width="300" height="10" fill="#e6d2b0"/><rect x="296" y="276" width="40" height="30" rx="3" fill="#dfe4e8"/><rect x="86" y="282" width="16" height="24" fill="#fff"/><rect x="108" y="282" width="16" height="24" fill="#fff"/>';
  s += '<rect x="392" y="198" width="170" height="214" fill="#0f1c1a"/><rect x="392" y="198" width="170" height="214" fill="none" stroke="#c9ccd0" stroke-width="5"/><path d="M477 198v214" stroke="#c9ccd0" stroke-width="4"/>';
  s += '<g transform="rotate(-7 436 300)"><rect x="398" y="268" width="76" height="62" rx="4" fill="#ffe14a"/>' + T(436, 295, '开业三天', 15, '#d6201c', `${MID} ${B}`) + T(436, 319, '买一送一', 16, '#d6201c', `${MID} ${B}`) + '</g>';
  /* 横幅 */
  s += '<path d="M40 138l-14 -8M600 138l14 -8" stroke="#eee" stroke-width="2"/><path d="M26 136Q320 148 614 136L614 186Q320 198 26 186z" fill="#d6201c"/><path d="M26 136Q320 148 614 136" stroke="#a81512" stroke-width="2" fill="none"/>';
  s += T(320, 179, '凯旋茶铺 2023.5.20 盛大开业', 35, '#ffe14a', `${MID} ${B} letter-spacing="2"`);
  /* 人行道、花篮、人 */
  s += `<rect x="-20" y="410" width="680" height="100" fill="url(#${p}s)"/><path d="M-20 440h680M-20 474h680M80 410l-30 90M240 410l-12 90M400 410l10 90M560 410l30 90" stroke="#9c978b" stroke-width="1.5"/>`;
  s += basket(88, ['开业大吉', '生意兴隆']) + basket(566, ['财源广进', '大展宏图']);
  s += '<ellipse cx="300" cy="462" rx="46" ry="7" fill="#000" opacity=".22"/><ellipse cx="368" cy="460" rx="38" ry="6" fill="#000" opacity=".22"/>';
  s += man(366, 460, 21, {top: '#b23a48', hair: '#2a2422', leg: '#3a3a44', fringe: 1, aL: [-1.15, 2.6], aR: [1.2, 2.7]});
  s += man(300, 462, 25.5, {top: '#f4f1ea', apron: '#2f7d5b', leg: '#3b4a66', aL: [-1.7, -.5], aLf: 1, aR: [1.25, 2.4]});
  s += '<rect x="254" y="278" width="7" height="14" rx="3.5" fill="#eec39e"/>';
  s += conf + '</g>';
  return [defs, s];
});

/* 2010 奶奶家：大鹅追着哥跑 */
A.ph_goose = o => pic(640, 480, o, {date: '2010/02/14', alt: '老照片：农家院里，一只大白鹅追着小男孩跑', vig: .5, grain: .22, seed: 9}, p => {
  const rr = rnd(77);
  let corn = '';
  for (let i = 0; i < 26; i++) corn += `<ellipse cx="${R(52 + (i % 5) * 15 + rr() * 5)}" cy="${R(168 + Math.floor(i / 5) * 17 + rr() * 5)}" rx="5" ry="10" fill="${rr() < .5 ? '#e9b530' : '#d99a1e'}"/>`;
  let pep = '';
  for (let i = 0; i < 9; i++) pep += `<ellipse cx="${R(146 + (i % 2) * 7)}" cy="${166 + i * 9}" rx="4" ry="7" fill="#c9281e"/>`;
  const defs = lg(p + 'k', 0, 0, 0, 1, [[0, '#c5d6e2'], [1, '#ece6d4']]) + lg(p + 'd', 0, 0, 0, 1, [[0, '#b99c78'], [1, '#927858']]);
  let s = `<rect width="640" height="480" fill="url(#${p}k)"/><path d="M0 250Q160 190 330 236T640 214V320H0z" fill="#a8b396"/>`;
  s += '<g stroke="#5a4636" stroke-linecap="round" fill="none"><path d="M560 320V150" stroke-width="12"/><path d="M560 220l-44-60M560 190l40-56M560 160l-22-50M516 160l-30-14M600 134l26-10M538 110l-4-34M560 150l14-52" stroke-width="5"/></g>';
  s += '<path d="M460 318a72 64 0 0 1 144 0z" fill="#d3b36a"/><path d="M478 300q30-30 60-30M500 310q30-22 80-16" stroke="#b8974e" stroke-width="2" fill="none"/>';
  /* 土房 */
  s += '<rect x="14" y="124" width="392" height="196" fill="#c79f72"/><path d="M14 160h392M14 200h392M14 240h392M14 280h392" stroke="#b58c60" stroke-width="1.5"/><path d="M-14 132L52 60h330l56 72z" fill="#5d5a57"/><path d="M40 78h352M24 98h390M8 116h420" stroke="#4a4744" stroke-width="2.5"/><rect x="8" y="128" width="408" height="8" fill="#000" opacity=".2"/>';
  s += '<rect x="176" y="182" width="84" height="138" fill="#6a4a32"/><path d="M218 182v138" stroke="#4a3220" stroke-width="2"/><rect x="156" y="180" width="16" height="124" fill="#c8241e"/><rect x="264" y="180" width="16" height="124" fill="#c8241e"/><rect x="178" y="160" width="80" height="16" fill="#c8241e"/>';
  s += '<rect x="198" y="226" width="40" height="40" fill="#d42a22" transform="rotate(45 218 246)"/>' + T(218, 256, '福', 26, '#f6d251', `${MID} ${B} ${ff(KAI)}`);
  s += '<rect x="308" y="192" width="72" height="58" fill="#3d4a4f"/><path d="M308 192h72v58h-72zM344 192v58M308 221h72" stroke="#7a5a3e" stroke-width="5" fill="none"/>';
  s += '<path d="M46 150h76" stroke="#6a5a48" stroke-width="2"/>' + corn + pep;
  s += `<rect y="318" width="640" height="162" fill="url(#${p}d)"/><path d="M0 350q120-10 200 6M380 336q120 8 260-6M60 440q160-14 300 8" stroke="#86694a" stroke-width="2" fill="none" opacity=".6"/>`;
  s += '<g fill="#fff" opacity=".28"><circle cx="150" cy="430" r="26"/><circle cx="112" cy="440" r="18"/><circle cx="188" cy="442" r="16"/><circle cx="396" cy="438" r="14"/></g>';
  /* 鹅 */
  s += '<ellipse cx="252" cy="446" rx="78" ry="9" fill="#000" opacity=".22"/><path d="M226 414l-14 26h-12M258 416l18 22h12" stroke="#f08a1e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  s += '<path d="M214 376Q174 300 128 294Q160 330 182 392z" fill="#e2e2d8"/><path d="M172 398l-34-16 8 28z" fill="#fafaf5"/><ellipse cx="234" cy="390" rx="68" ry="40" fill="#fafaf5" transform="rotate(-12 234 390)"/>';
  s += '<path d="M240 378Q232 290 172 258Q198 300 192 334Q182 320 160 314Q190 350 208 392z" fill="#fff" stroke="#d2d2c6" stroke-width="1.5"/>';
  s += '<path d="M284 376Q318 352 336 320" stroke="#fafaf5" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="340" cy="312" r="17" fill="#fafaf5"/><circle cx="349" cy="299" r="7.5" fill="#f2a01e"/><path d="M352 305l34-7-32 14zM352 317l30 9-32 2z" fill="#f08a1e"/><circle cx="342" cy="309" r="2.6" fill="#111"/>';
  /* 男孩 */
  s += '<ellipse cx="478" cy="448" rx="46" ry="8" fill="#000" opacity=".22"/>';
  s += '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M462 398L436 424L414 416" stroke="#34446a" stroke-width="15"/><path d="M482 398L508 418L512 442" stroke="#3b4d78" stroke-width="15"/><path d="M406 414l-8 -6M510 444h12" stroke="#2a2a2e" stroke-width="12"/>';
  s += '<path d="M456 346L428 310" stroke="#c22e26" stroke-width="15"/><path d="M492 348L524 322" stroke="#d9372e" stroke-width="15"/></g>';
  s += '<circle cx="425" cy="306" r="8" fill="#eec39e"/><circle cx="528" cy="319" r="8" fill="#eec39e"/><path d="M446 336q26-12 50 2l-6 68h-40z" fill="#d9372e" transform="rotate(8 470 370)"/><path d="M470 340v60" stroke="#b02620" stroke-width="2" transform="rotate(8 470 370)"/>';
  s += '<circle cx="486" cy="306" r="23" fill="#1f1b1a"/><ellipse cx="490" cy="311" rx="19" ry="19.5" fill="#eec39e"/><path d="M494 304q4-4 8 0M480 304q3-3 7 0" stroke="#2a2220" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="493" cy="319" rx="6" ry="5" fill="#7a2a22"/>';
  s += '<rect width="640" height="480" fill="#f6d9a6" opacity=".16"/>';
  return [defs, s];
});

/* 小时候的纸条：藏头“别跟妈说” */
A.ph_note = o => pic(480, 640, o, {alt: '照片：一张作业本纸，上面是小孩写的纸条，旁边有铅笔字“看每行头一个字”', vig: .5, vin: .45}, p => {
  const defs = lg(p + 'w', 0, 0, 1, 1, [[0, '#8e623e'], [1, '#6a4528']]) + lg(p + 'f', 0, 0, 0, 1, [[0, '#000', 0], [.5, '#000', .09], [1, '#000', 0]]);
  let s = `<rect width="480" height="640" fill="url(#${p}w)"/><path d="M0 90q240-16 480 6M0 250q240 22 480-4M0 430q240-18 480 10M0 580q240 14 480-8" stroke="#5c3b21" stroke-width="2" fill="none" opacity=".5"/>`;
  s += '<g transform="rotate(-2.6 240 320)"><rect x="58" y="52" width="374" height="544" fill="#000" opacity=".28"/><rect x="50" y="42" width="374" height="544" fill="#f5efd9"/>';
  for (let i = 0; i < 12; i++) s += `<path d="M50 ${100 + i * 42}h374" stroke="#9cc6b2" stroke-width="1.2"/>`;
  s += '<path d="M96 42v544" stroke="#e79a9a" stroke-width="1.4"/><g fill="#6f4a2c"><circle cx="70" cy="120" r="7"/><circle cx="70" cy="314" r="7"/><circle cx="70" cy="508" r="7"/></g>';
  s += `<rect x="50" y="318" width="374" height="16" fill="url(#${p}f)"/><ellipse cx="366" cy="528" rx="34" ry="22" fill="#c9a86a" opacity=".2"/>`;
  const ink = '#27408a';
  s += hand(110, 94, '禾苗：', 34, ink, 11, 5, B);
  ['别忘了喂鹅', '跟我去小卖部', '妈给的五毛我没花', '说好了一人一半'].forEach((t, i) => { s += hand(110, 178 + i * 42, t, 34, ink, 31 + i * 7, 6, B); });
  s += hand(356, 390, '哥', 36, ink, 5, 6, B);
  s += '<g transform="rotate(-7 250 480)" opacity=".9"><path d="M176 452Q112 430 120 330" stroke="#6b6b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M112 346l8-18 10 17" stroke="#6b6b6b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + hand(150, 486, '看每行头一个字', 27, '#666', 3, 4) + '<path d="M150 496q90 8 190-2" stroke="#777" stroke-width="1.6" fill="none"/></g>';
  s += '</g>';
  return [defs, s];
});

/* 全家福 2019 */
A.ph_family = o => pic(640, 480, o, {date: '2019/02/05', alt: '照片：2019 年的全家福，一家四口站在客厅里', vig: .45}, p => {
  const defs = lg(p + 'w', 0, 0, 0, 1, [[0, '#eadfc6'], [1, '#d9cba8']]);
  let s = `<rect width="640" height="480" fill="url(#${p}w)"/>`;
  s += '<rect x="176" y="22" width="288" height="92" fill="#8a6234"/><rect x="186" y="32" width="268" height="72" fill="#fbf6ea"/>' + T(320, 84, '家和万事兴', 44, '#c8201c', `${MID} ${B} ${ff(KAI)} letter-spacing="6"`);
  s += '<g fill="#d2231c"><path d="M70 30v26M70 122v40" stroke="#d2231c" stroke-width="3"/><rect x="48" y="60" width="44" height="44" transform="rotate(45 70 82)"/><rect x="62" y="118" width="16" height="10"/><path d="M62 160h16l4 46h-24z"/></g><path d="M56 82h28M70 68v28" stroke="#f3c84a" stroke-width="3"/>';
  s += '<rect x="528" y="40" width="74" height="104" fill="#fff"/><rect x="528" y="40" width="74" height="30" fill="#d2231c"/>' + T(565, 62, '2019', 17, '#ffe9a0', `${MID} ${B}`) + T(565, 118, '5', 46, '#d2231c', `${MID} ${B}`) + T(565, 137, '正月初一', 11, '#555', MID);
  s += '<rect y="318" width="640" height="162" fill="#7a5540"/><rect x="20" y="262" width="600" height="80" rx="22" fill="#8c6650"/><path d="M60 262h520v36q-20 14-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#f6f1e4" opacity=".92"/>';
  s += man(120, 150 + 7.3 * 62, 62, {top: '#8a94a6', hair: '#1f1b1a', leg: '#3b4a66', aR: [1.5, .5], aL: [-1.2, 2.9]});
  s += '<path d="M96 258q24 16 48 0" stroke="#737d90" stroke-width="5" fill="none" stroke-linecap="round"/>';
  s += man(262, 165 + 7.3 * 60, 60, {top: '#34425a', hair: '#3a3836', skin: '#e2b48c', zip: '#222c3e', leg: '#2a2e38', aR: [1.15, 2.9]});
  s += '<path d="M300 226q14-8 28 2" stroke="#8a94a6" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="326" cy="232" r="15" fill="#eec39e"/>';
  s += man(398, 192 + 7.3 * 55, 55, {top: '#b23a48', hair: '#2a2422', fringe: 1, zip: '#8c2a36', leg: '#33333c', aL: [-1.15, 2.9]});
  s += man(532, 204 + 7.3 * 53, 53, {top: '#f1ede4', hair: '#1f1b1a', long: 1, fringe: 1, scarf: '#d2231c', zip: '#d6d0c2', leg: '#3b4a66', aR: [1.35, -.25], aRf: 1});
  s += '<path d="M598 178v-22M610 180l8-20" stroke="#eec39e" stroke-width="7" stroke-linecap="round"/>';
  return [defs, s];
});

/* 禾苗 22 岁：宿舍桌上，蛋糕和外卖 */
A.ph_bday = o => pic(640, 480, o, {date: '2025/09/14', alt: '照片：桌上一个生日蛋糕，插着数字蜡烛 22，旁边是外卖盒', vig: .7, vin: .35, grain: .2}, p => {
  const defs = rgU(p + 'g', 320, 215, 330, [[0, '#ffd27a', .75], [.45, '#ff9a3c', .22], [1, '#000', 0]]) + rg(p + 'f', .5, .7, .6, [[0, '#fff7c2'], [.5, '#ffc23a'], [1, '#ff7a1e']]) + lg(p + 'c', 0, 0, 1, 0, [[0, '#d8c7a8'], [.5, '#fbf3e2'], [1, '#cdbb9a']]);
  let s = '<rect width="640" height="480" fill="#3a2c22"/><path d="M0 120h640" stroke="#2a1f18" stroke-width="3"/><rect width="640" height="120" fill="#2a2a34"/>';
  s += '<rect x="30" y="18" width="120" height="90" fill="#1d1d26"/><path d="M40 98q20-50 50-20t50-30" stroke="#3d3d50" stroke-width="3" fill="none"/>';
  /* 奶茶 */
  s += '<g transform="translate(486 60)"><path d="M0 0h44l-5 76h-34z" fill="#e9dcc6"/><path d="M2 20h40l-3.6 54h-32.8z" fill="#b98558"/><rect x="-3" y="-6" width="50" height="8" rx="4" fill="#d9dee2"/><path d="M26 -30l-3 30" stroke="#e2574c" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(548 76)"><path d="M0 0h44l-5 76h-34z" fill="#e9dcc6"/><path d="M2 14h40l-4 60h-32z" fill="#8fae6a"/><rect x="-3" y="-6" width="50" height="8" rx="4" fill="#d9dee2"/><path d="M18 -30l3 30" stroke="#3a8fd2" stroke-width="5" stroke-linecap="round"/></g>';
  /* 麻辣烫 */
  s += '<ellipse cx="112" cy="318" rx="92" ry="52" fill="#e9e6df"/><ellipse cx="112" cy="312" rx="80" ry="42" fill="#b8301e"/><g fill="#e9c98a"><ellipse cx="86" cy="300" rx="16" ry="7"/><ellipse cx="132" cy="322" rx="18" ry="7"/></g><g fill="#3f8a3a"><ellipse cx="124" cy="294" rx="14" ry="6"/><ellipse cx="78" cy="326" rx="12" ry="6"/></g><circle cx="150" cy="302" r="8" fill="#f3ead2"/><circle cx="104" cy="318" r="7" fill="#f08a4a"/><path d="M40 250L150 318M56 244L160 310" stroke="#d9c49a" stroke-width="4" stroke-linecap="round"/>';
  /* 炸鸡盒 */
  s += '<path d="M452 286h150l16 80H438z" fill="#f1ece0"/><path d="M452 286h150l-6 -44h-138z" fill="#dcd6c8"/><g fill="#b9742e"><ellipse cx="490" cy="326" rx="24" ry="15"/><ellipse cx="536" cy="318" rx="22" ry="14"/><ellipse cx="574" cy="334" rx="20" ry="13"/><ellipse cx="520" cy="346" rx="22" ry="12"/></g><g fill="#d99a4a" opacity=".7"><ellipse cx="486" cy="322" rx="12" ry="6"/><ellipse cx="534" cy="314" rx="11" ry="5"/><ellipse cx="572" cy="330" rx="10" ry="5"/></g>';
  /* 外卖袋和小票 */
  s += '<path d="M20 150q40-30 90-6l14 62q-56 22-110-4z" fill="#f2c230"/><path d="M50 140q14-26 30 0" stroke="#f2c230" stroke-width="7" fill="none"/><rect x="72" y="156" width="46" height="62" fill="#fff" transform="rotate(9 95 187)"/><path d="M80 172h30M80 182h24M80 192h30M80 202h18" stroke="#999" stroke-width="2" transform="rotate(9 95 187)"/>';
  /* 纸盘叉子、手机 */
  s += '<ellipse cx="250" cy="426" rx="70" ry="24" fill="#f4f1ea"/><ellipse cx="250" cy="422" rx="52" ry="16" fill="#e4dfd2"/><path d="M330 400l70 36M342 394l70 36" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round"/>';
  s += '<g transform="translate(-70 6) rotate(-16 520 428)"><rect x="470" y="400" width="104" height="54" rx="8" fill="#15161a"/><rect x="476" y="405" width="92" height="44" rx="4" fill="#7fa6d9"/></g>';
  /* 蛋糕 */
  s += '<ellipse cx="320" cy="330" rx="132" ry="44" fill="#000" opacity=".3"/><ellipse cx="320" cy="318" rx="128" ry="42" fill="#e9e6df"/>';
  s += `<path d="M212 236v62a108 38 0 0 0 216 0v-62z" fill="url(#${p}c)"/><ellipse cx="320" cy="236" rx="108" ry="38" fill="#fffaf0"/><path d="M212 270q18 14 36 0t36 4 36 0 36 2 36-2 36-4" stroke="#f3a8b8" stroke-width="5" fill="none"/>`;
  let rim = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rim += `<circle cx="${R(320 + Math.cos(a) * 94)}" cy="${R(236 + Math.sin(a) * 32)}" r="9" fill="${i % 3 ? '#fff' : '#e23a4a'}" stroke="#eadcc4" stroke-width="1"/>`; }
  s += rim;
  s += `<path d="M286 182v-12M352 182v-12" stroke="#444" stroke-width="2"/><path d="M286 172q-11-14 0-32q11 18 0 32z" fill="url(#${p}f)"/><path d="M352 172q-11-14 0-32q11 18 0 32z" fill="url(#${p}f)"/>`;
  s += `<rect width="640" height="480" fill="url(#${p}g)" style="mix-blend-mode:screen"/>`;
  const dg = x => T(x, 240, '2', 80, '#f0356e', `${MID} ${B} stroke="#fff" stroke-width="5" paint-order="stroke" font-family="Arial,Helvetica,sans-serif"`);
  s += '<path d="M262 246q24 8 48 0M328 246q24 8 48 0" stroke="#000" stroke-width="5" opacity=".18" fill="none"/>' + dg(286) + dg(352);
  return [defs, s];
});

/* ================= 妈的截图 ================= */
A.ph_ddz = o => { const p = uid(), m = body_mom(p);
  const rows = [['地主', '负', '×12', '-2,400'], ['农民', '胜', '×6', '+600'], ['农民', '负', '×24', '-2,400'], ['地主', '胜', '×8', '+1,600'], ['农民', '负', '×6', '-600']];
  let s = `<rect width="640" height="360" fill="url(#${p}g)"/><rect width="640" height="360" fill="url(#${p}r)"/><rect width="640" height="44" fill="#000" opacity=".32"/>`;
  s += '<path d="M24 12l-10 10 10 10" stroke="#f3e2a8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + T(320, 30, '我的战绩', 21, '#ffe08a', `${MID} ${B} letter-spacing="4"`);
  s += '<rect x="508" y="10" width="116" height="24" rx="12" fill="#000" opacity=".35"/><circle cx="522" cy="22" r="9" fill="#f2c230"/><ellipse cx="522" cy="22" rx="4" ry="6" fill="#c98a12"/>' + T(612, 28, '3,260', 15, '#fff', `${END} ${B}`);
  s += '<rect x="18" y="58" width="214" height="286" rx="10" fill="#000" opacity=".26"/>';
  s += `<g transform="translate(34 72)"><rect x="-2" y="-2" width="68" height="68" rx="8" fill="#f3d27a"/><svg width="64" height="64" viewBox="0 0 64 64">${m[1]}</svg></g>`;
  s += T(112, 96, '平安是福', 19, '#fff', B) + '<rect x="112" y="108" width="64" height="22" rx="11" fill="#b8791a"/>' + T(144, 124, '贫农', 13, '#fff3c9', MID);
  [['总局数', '1,846'], ['胜 / 负', '812 / 1,034'], ['胜率', '44.0%'], ['最高连胜', '6 局']].forEach((r, i) => { const y = 176 + i * 38; s += T(36, y, r[0], 15, '#bfe3cc') + T(216, y, r[1], 17, '#fff', `${END} ${B}`) + `<path d="M34 ${y + 12}h184" stroke="#fff" opacity=".12"/>`; });
  s += T(36, 334, '今日救济豆已领 2/3 次', 12, '#9fd0b3');
  s += '<rect x="246" y="58" width="376" height="286" rx="10" fill="#000" opacity=".26"/>' + T(262, 84, '最近对局', 15, '#ffe08a', B);
  rows.forEach((r, i) => { const y = 98 + i * 48, win = r[1] === '胜';
    s += `<rect x="258" y="${y}" width="352" height="40" rx="6" fill="#fff" opacity=".08"/><rect x="268" y="${y + 9}" width="46" height="22" rx="4" fill="${r[0] === '地主' ? '#c8402e' : '#3d8f5a'}"/>` + T(291, y + 25, r[0], 13, '#fff', MID) + T(346, y + 27, r[1], 19, win ? '#ffd84a' : '#b9c4bd', `${MID} ${B}`) + T(410, y + 26, r[2], 14, '#d6eadb', MID) + T(598, y + 27, r[3], 18, win ? '#ffd84a' : '#e9eee9', `${END} ${B}`); });
  return svg(640, 360, `<defs>${m[0]}${lg(p + 'g', 0, 0, 0, 1, [[0, '#23744c'], [1, '#0f4a30']])}${rg(p + 'r', .5, .4, .7, [[0, '#fff', .1], [1, '#000', .25]])}</defs>${s}`, o, {alt: '截图：斗地主战绩，平安是福，胜率 44.0%'}); };

A.ph_cart = o => { const p = uid();
  const ck = (x, y, on) => on ? `<circle cx="${x}" cy="${y}" r="10" fill="#ff5a1f"/><path d="M${x - 5} ${y}l4 4 6-8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${x}" cy="${y}" r="9.2" fill="#fff" stroke="#c4c4c4" stroke-width="1.6"/>`;
  const item = (y, on, shop, thumb, t1, t2, spec, price) => `<rect x="10" y="${y}" width="340" height="148" rx="10" fill="#fff"/>` + ck(30, y + 22, on) + T(48, y + 27, shop + ' ›', 13.5, '#222', B) + ck(30, y + 92, on) +
    `<g transform="translate(50 ${y + 50})"><rect width="84" height="84" rx="6" fill="#f1f1f1"/>${thumb}</g>` + T(146, y + 66, t1, 13.5, '#222') + T(146, y + 85, t2, 13.5, '#222') +
    `<rect x="146" y="${y + 94}" width="${spec.length * 11.5 + 14}" height="20" rx="4" fill="#f4f4f4"/>` + T(153, y + 108.5, spec, 11.5, '#888') + T(146, y + 136, '¥', 12, '#ff4a1a', B) + T(155, y + 136, price, 19, '#ff4a1a', B) + `<rect x="296" y="${y + 118}" width="42" height="22" rx="4" fill="none" stroke="#ddd"/>` + T(317, y + 134, '×1', 13, '#444', MID);
  const knee = '<g fill="#2b2d33"><path d="M16 10h20q6 30 0 64H16q-6-34 0-64z"/><path d="M48 10h20q6 30 0 64H48q-6-34 0-64z"/></g><g fill="#55585f"><ellipse cx="26" cy="42" rx="7" ry="10"/><ellipse cx="58" cy="42" rx="7" ry="10"/></g><path d="M14 18h24M46 18h24M14 66h24M46 66h24" stroke="#e2574c" stroke-width="2"/>';
  const lian = '<rect x="10" y="6" width="14" height="72" fill="#d2231c"/><rect x="60" y="6" width="14" height="72" fill="#d2231c"/><rect x="26" y="26" width="32" height="32" fill="#d2231c" transform="rotate(45 42 42)"/>' + T(42, 51, '福', 24, '#ffd84a', `${MID} ${B}`) + '<path d="M17 14v56M67 14v56" stroke="#ffd84a" stroke-width="2" stroke-dasharray="7 5"/>';
  const soap = '<path d="M24 28h36v44a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6z" fill="#8a6fd0"/><rect x="34" y="10" width="16" height="18" fill="#6a51b0"/><path d="M50 14h14v8" stroke="#6a51b0" stroke-width="5" fill="none"/><rect x="29" y="42" width="26" height="22" rx="3" fill="#fff" opacity=".9"/><path d="M42 46q-6 7 0 14q6-7 0-14z" fill="#8a6fd0"/>';
  let s = '<rect width="360" height="640" fill="#f3f3f3"/><rect width="360" height="84" fill="#fff"/>' + T(18, 22, '22:41', 13, '#111', B) + '<rect x="318" y="11" width="24" height="12" rx="3" fill="none" stroke="#111" stroke-width="1.2"/><rect x="320" y="13" width="15" height="8" rx="1.5" fill="#111"/><path d="M290 22h3v-4h-3zM295 22h3v-7h-3zM300 22h3v-10h-3zM305 22h3v-12h-3z" fill="#111"/>';
  s += T(18, 62, '购物车(3)', 20, '#111', B) + T(342, 61, '管理', 14, '#333', END);
  s += item(94, false, '康之源护具专营店', knee, '自发热护膝 中老年保暖', '老寒腿 男女通用 一对装', '均码 黑色', '39.9');
  s += item(250, true, '吉祥年货店', lian, '2026马年春联福字大礼包', '对联+福字+窗花', '1.6米 烫金', '12.8');
  s += item(406, true, '惠民日用百货', soap, '薰衣草洗衣液 2kg×2瓶', '家庭装 持久留香', '2瓶装', '29.9');
  s += '<rect y="576" width="360" height="64" fill="#fff"/><path d="M0 576h360" stroke="#e6e6e6"/>' + ck(28, 608, false) + T(46, 613, '全选', 14, '#333') + T(150, 613, '合计:', 14, '#333') + T(190, 614, '¥42.70', 19, '#ff4a1a', B) + `<rect x="262" y="588" width="86" height="40" rx="20" fill="url(#${p}b)"/>` + T(305, 614, '结算(2)', 15, '#fff', `${MID} ${B}`);
  return svg(360, 640, `<defs>${lg(p + 'b', 0, 0, 1, 0, [[0, '#ff8a1f'], [1, '#ff4a1a']])}</defs>${s}`, o, {alt: '截图：购物车，自发热护膝 ¥39.9 没有勾选'}); };

/* ================= 网盘相册（哥偷拍的三张） ================= */
A.pan_desk = o => pic(640, 480, o, {alt: '照片：昏暗的工位，一排显示器，近处屏幕边贴着便签，写着 ds-family.vip 和 K217', vig: .78, vin: .3, grain: .26, seed: 12}, p => {
  const defs = lg(p + 's', 0, 0, 0, 1, [[0, '#c9dcf6'], [1, '#93b0dc']]) + rgU(p + 'l', 210, 215, 300, [[0, '#7fa6e6', .28], [1, '#7fa6e6', 0]]);
  const far = (x, y, w, h) => `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="#0c0e12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8fb0e0"/><rect x="${x}" y="${y}" width="${w}" height="${R(h * .16)}" fill="#3a6fd0"/><path d="M${x + 6} ${R(y + h * .4)}h${R(w * .5)}M${x + 6} ${R(y + h * .6)}h${R(w * .7)}M${x + 6} ${R(y + h * .8)}h${R(w * .4)}" stroke="#5f7fb0" stroke-width="3"/><rect x="${R(x + w / 2 - 4)}" y="${y + h + 3}" width="8" height="14" fill="#0c0e12"/>`;
  const head = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#07080a"/><path d="M${x - r * 2.1} ${y + r * 3.4}q0 ${-r * 2.3} ${r * 2.1} ${-r * 2.3}t${r * 2.1} ${r * 2.3}z" fill="#07080a"/>`;
  let s = '<rect width="640" height="480" fill="#12161d"/><rect y="0" width="640" height="26" fill="#0b0d11"/><rect x="150" y="22" width="250" height="7" rx="3" fill="#cfe0ff" opacity=".5"/><rect x="110" y="26" width="330" height="40" fill="#cfe0ff" opacity=".04"/>';
  s += '<rect x="392" y="62" width="236" height="32" fill="#7a1512"/>' + T(510, 85, '进了鼎盛门，就是一家人', 19, '#e2bf5c', `${MID} ${B}`);
  s += '<rect x="372" y="262" width="268" height="12" fill="#2a2520"/><rect x="372" y="274" width="268" height="60" fill="#1a1714"/>';
  s += far(400, 168, 104, 68) + far(524, 176, 78, 54) + far(612, 184, 50, 42) + head(452, 226, 20) + head(563, 222, 16) + head(630, 220, 12);
  /* 近处的屏 */
  s += `<rect x="150" y="318" width="110" height="22" fill="#0c0e12"/><rect x="186" y="300" width="40" height="30" fill="#0c0e12"/><rect x="26" y="96" width="350" height="212" rx="6" fill="#0f1116"/><rect x="38" y="107" width="326" height="186" fill="url(#${p}s)"/>`;
  s += '<rect x="38" y="107" width="326" height="24" fill="#2f6fe0"/>' + T(48, 124, '鼎盛家人工作台', 12.5, '#fff', B) + '<rect x="38" y="131" width="62" height="162" fill="#e4ecf8"/><path d="M46 148h44M46 166h36M46 184h44M46 202h30M46 220h40" stroke="#8fa6c8" stroke-width="5" stroke-linecap="round"/>';
  s += '<g fill="#fff"><rect x="110" y="142" width="116" height="20" rx="4"/><rect x="110" y="190" width="150" height="20" rx="4"/></g><g fill="#9fe08a"><rect x="212" y="166" width="140" height="20" rx="4"/><rect x="252" y="214" width="100" height="20" rx="4"/></g><rect x="110" y="250" width="242" height="30" rx="4" fill="#fff" opacity=".8"/>';
  /* 桌面、键盘、手机架、泡面 */
  s += '<path d="M0 332h640v148H0z" fill="#241f1a"/><path d="M0 332h640" stroke="#3a322a" stroke-width="3"/>';
  s += '<path d="M62 372h276l22 76H40z" fill="#0d0f13"/><path d="M58 392h286M52 412h298M46 432h310M100 374l-12 72M140 374l-8 72M180 374l-4 72M220 374l2 72M260 374l6 72M300 374l12 72" stroke="#262a33" stroke-width="2"/>';
  s += '<path d="M398 440h214l10 16H388z" fill="#0d0f13"/>' + [0, 1, 2, 3].map(i => `<g transform="translate(${404 + i * 52} 352) rotate(-6)"><rect width="42" height="84" rx="6" fill="#0b0c0f"/><rect x="3" y="6" width="36" height="70" rx="2" fill="${['#dfe9f6', '#e9f3e2', '#1d2026', '#dfe9f6'][i]}"/>${i === 2 ? '' : '<path d="M7 20h18M17 34h18M7 48h22M15 62h20" stroke="' + (i === 1 ? '#6fc25a' : '#8fa6c8') + '" stroke-width="5" stroke-linecap="round"/>'}</g>`).join('');
  s += '<path d="M2 380h40l-5 60H7z" fill="#c9482e"/><ellipse cx="22" cy="380" rx="20" ry="6" fill="#e9dcc6"/><path d="M28 378l22-34M32 380l24-32" stroke="#b79a6a" stroke-width="3" stroke-linecap="round"/>';
  s += `<rect width="640" height="480" fill="url(#${p}l)"/><rect width="640" height="480" fill="#04060a" opacity=".3"/>`;
  /* 便签 */
  s += '<g transform="rotate(4 300 300)"><rect x="214" y="254" width="186" height="116" fill="#000" opacity=".35"/><rect x="210" y="248" width="186" height="116" fill="#e9d35c"/><rect x="210" y="248" width="186" height="18" fill="#d9c044"/>' +
    T(303, 302, 'ds-family.vip', 24, '#1c2440', `${MID} ${B} ${ff(KAI)} textLength="158" lengthAdjust="spacingAndGlyphs"`) + T(303, 348, 'K217', 38, '#1c2440', `${MID} ${B} ${ff(KAI)} letter-spacing="3"`) + '<path d="M232 312q70 6 142-2" stroke="#1c2440" stroke-width="1.6" fill="none" opacity=".7"/></g>';
  return [defs, s];
});

A.pan_window = o => pic(640, 480, o, {alt: '照片：从窗户往外拍，铁丝网、一条河，对岸楼顶亮着“金孔雀大酒店”的招牌', vig: .6, vin: .4, grain: .22, seed: 21}, p => {
  const rr = rnd(404);
  const defs = lg(p + 'k', 0, 0, 0, 1, [[0, '#141c36'], [.55, '#4a4468'], [.85, '#b8684a'], [1, '#e89a52']]) + lg(p + 'r', 0, 0, 0, 1, [[0, '#4a4258'], [1, '#141a2a']]) +
    `<filter id="${p}b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>`;
  let win = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if (rr() < .55) win += `M${270 + c * 18} ${140 + r * 15}h10v8h-10z`;
  let wire = '';
  for (let x = 20; x < 640; x += 21) wire += `<ellipse cx="${x}" cy="338" rx="15" ry="19"/>`;
  let s = `<rect width="640" height="260" fill="url(#${p}k)"/><path d="M0 232q80-34 170-14t170-10 170 6 130-12v60H0z" fill="#232a42"/>`;
  s += '<path d="M0 262v-22q30-12 60 0t50-6 60 4 40-8 60 6h200q30-10 60-2t50-4 60 6v26z" fill="#10141f"/>';
  s += '<g fill="#161b29"><rect x="60" y="206" width="70" height="56"/><rect x="150" y="190" width="56" height="72"/><rect x="470" y="196" width="80" height="66"/><rect x="566" y="214" width="60" height="48"/></g><path d="M70 220h8v6h-8zM100 236h8v6h-8zM160 204h8v6h-8zM184 228h8v6h-8zM482 210h8v6h-8zM520 232h8v6h-8zM580 226h8v6h-8z" fill="#f3c86a"/>';
  /* 酒店 */
  s += `<rect x="256" y="128" width="188" height="134" fill="#262b44"/><rect x="246" y="236" width="208" height="26" fill="#30364f"/><path d="${win}" fill="#f6d27a"/><rect x="256" y="124" width="188" height="6" fill="#3a405c"/><path d="M270 124V96M430 124V96M270 110h160" stroke="#3a405c" stroke-width="2"/>`;
  s += T(350, 119, '金孔雀大酒店', 28, '#ff3a5c', `${MID} ${B} letter-spacing="1" filter="url(#${p}b)"`) + T(350, 119, '金孔雀大酒店', 28, '#ffd9df', `${MID} ${B} letter-spacing="1" stroke="#ff4a68" stroke-width="1.2" paint-order="stroke"`);
  s += '<path d="M300 262h100v-14h-100z" fill="#f6d27a" opacity=".8"/>';
  /* 河 */
  s += `<rect y="260" width="640" height="92" fill="url(#${p}r)"/><g opacity=".5"><path d="M276 268h150M290 280h120M270 294h160M300 308h100M284 322h130" stroke="#ff5a78" stroke-width="3" stroke-linecap="round"/><path d="M300 274h100M310 288h84M296 302h110" stroke="#f6d27a" stroke-width="2"/></g>`;
  s += '<path d="M0 300h90M120 286h70M470 284h110M520 312h100M40 326h120" stroke="#e89a52" stroke-width="2" opacity=".35"/>';
  /* 墙和铁丝网 */
  s += '<rect y="350" width="640" height="70" fill="#1d2025"/><path d="M0 350h640" stroke="#30343b" stroke-width="3"/>';
  s += '<g stroke="#2a2d33" stroke-width="5" stroke-linecap="round"><path d="M120 352v-30l-12-16M120 322l12-16M330 352v-30l-12-16M330 322l12-16M540 352v-30l-12-16M540 322l12-16"/></g><path d="M0 322h640M0 340h640" stroke="#8a929c" stroke-width="1.2"/>';
  s += `<g fill="none" stroke="#aab2bc" stroke-width="1.5">${wire}</g>`;
  s += '<path d="M596 352V236" stroke="#17191d" stroke-width="5"/><rect x="578" y="228" width="26" height="10" fill="#17191d"/><path d="M582 238l-60 112h110z" fill="#fff3c9" opacity=".1"/><circle cx="590" cy="238" r="5" fill="#fff3c9"/>';
  /* 窗框、窗台 */
  s += '<path d="M0 0h640v480H0zM30 26v386h580V26z" fill="#0a0b0d" fill-rule="evenodd"/><rect x="196" y="26" width="14" height="386" fill="#0a0b0d"/><rect y="412" width="640" height="68" fill="#16130f"/><path d="M0 412h640" stroke="#2a251e" stroke-width="3"/>';
  s += '<path d="M84 412v-44h40v44z" fill="#2d3a4a"/><path d="M96 368l-8-40M110 368l12-44" stroke="#59616e" stroke-width="4" stroke-linecap="round"/><path d="M240 60L470 400" stroke="#fff" stroke-width="30" opacity=".03"/>';
  return [defs, s];
});

A.pan_bill = o => pic(480, 640, o, {alt: '照片：一张《离职赔付清单》，合计 286,000', vig: .55, vin: .42, grain: .18, seed: 6}, p => {
  const rows = [['机票', '8,000'], ['培训费', '20,000'], ['住宿', '60,000'], ['伙食', '38,000'], ['设备折旧', '40,000'], ['空气费', '20,000'], ['违约金', '100,000']];
  const defs = lg(p + 'h', 0, 0, 1, 1, [[0, '#000', 0], [.55, '#000', 0], [1, '#000', .28]]);
  let s = '<rect width="480" height="640" fill="#2b2622"/><path d="M0 200h480M0 470h480" stroke="#221e1a" stroke-width="3"/>';
  s += `<g transform="rotate(2.4 240 320)" ${ff(SONG)}><rect x="54" y="48" width="384" height="560" fill="#000" opacity=".35"/><rect x="46" y="40" width="384" height="560" fill="#f3f0e6"/>`;
  s += T(238, 82, '鼎盛国际 · 人事部', 14, '#444', `${MID} letter-spacing="2"`) + T(238, 122, '离职赔付清单', 29, '#111', `${MID} ${B} letter-spacing="5"`);
  s += T(74, 156, '工号：K217', 14.5, '#222') + T(196, 156, '花名：阿凯', 14.5, '#222') + T(316, 156, '战队：飞鹰', 14.5, '#222');
  s += '<rect x="70" y="170" width="336" height="330" fill="none" stroke="#222" stroke-width="1.6"/><rect x="70" y="170" width="336" height="32" fill="#e2ded2"/><path d="M252 170v330" stroke="#222" stroke-width="1.2"/>' + T(161, 192, '项目', 15, '#111', `${MID} ${B}`) + T(329, 192, '金额（元）', 15, '#111', `${MID} ${B}`);
  rows.forEach((r, i) => { const y = 202 + i * 36; s += `<path d="M70 ${y}h336" stroke="#222" stroke-width="1"/>` + T(92, y + 25, r[0], 18, '#111') + T(388, y + 25, r[1], 19, '#111', END); });
  s += '<path d="M70 454h336" stroke="#222" stroke-width="1.6"/>' + T(92, 486, '合计', 21, '#111', B) + T(388, 487, '286,000', 23, '#111', `${END} ${B}`);
  s += '<path d="M286 478q4-24 62-22t58 22-56 24-64-24z" stroke="#d0281e" stroke-width="2.4" fill="none" transform="rotate(-3 346 478)"/>';
  s += T(70, 528, '以上费用结清后，方可办理离职手续。', 13.5, '#333') + T(70, 574, '本人确认：', 15, '#222') + hand(150, 578, '许凯', 30, '#1c2440', 8, 7, B) + '<ellipse cx="240" cy="566" rx="19" ry="25" fill="#c8241e" opacity=".55"/><path d="M228 556q12-8 24 0M226 566q14-9 28 0M228 576q12-8 24 0" stroke="#f3f0e6" stroke-width="1.6" fill="none" opacity=".7"/>';
  s += `<rect x="46" y="40" width="384" height="560" fill="url(#${p}h)"/></g>`;
  return [defs, s];
});

/* 门口照片：阿坤发来的 */
A.door = o => pic(480, 640, o, {alt: '照片：夜里的楼道，闪光灯照着 402 的门，门口地上放着一袋外卖', vig: .85, vin: .3, grain: .16, seed: 17}, (p, oo) => {
  const defs = rgU(p + 'f', 240, 310, 300, [[0, '#fff', .2], [.6, '#fff', .03], [1, '#000', 0]]) + lg(p + 'u', 0, 0, 0, 1, [[0, '#ffd27a', .7], [1, '#ffd27a', 0]]) + lg(p + 'd', 0, 0, 1, 0, [[0, '#5a2622'], [.5, '#7a3630'], [1, '#55221f']]);
  let s = '<rect width="480" height="640" fill="#cdc8b8"/><rect y="340" width="480" height="226" fill="#5f8a72"/><path d="M0 340h480" stroke="#4a6f5a" stroke-width="3"/><rect y="566" width="480" height="74" fill="#7b7870"/><path d="M0 566h480" stroke="#55524c" stroke-width="3"/>';
  s += '<path d="M20 80q30 60 10 140M450 60q-20 80 4 160" stroke="#b5b0a0" stroke-width="2" fill="none"/>';
  s += '<g opacity=".85"><rect x="82" y="96" width="24" height="296" fill="#b4524a"/><rect x="386" y="96" width="24" height="270" fill="#b4524a"/><path d="M386 366l10-14 14 14z" fill="#cdc8b8"/></g><path d="M94 112v260M398 112v230" stroke="#e2bf5c" stroke-width="3" stroke-dasharray="14 12" opacity=".7"/>';
  /* 小广告 */
  s += '<g transform="rotate(-4 440 300)"><rect x="416" y="280" width="58" height="26" fill="none" stroke="#c8241e" stroke-width="2"/>' + T(445, 298, '开锁', 15, '#c8241e', `${MID} ${B}`) + '<path d="M420 314h50" stroke="#c8241e" stroke-width="5" opacity=".5"/></g><g transform="rotate(3 40 250)"><rect x="8" y="236" width="66" height="26" fill="none" stroke="#2c5fa8" stroke-width="2"/>' + T(41, 254, '通下水', 14, '#2c5fa8', `${MID} ${B}`) + '<path d="M12 270h56" stroke="#2c5fa8" stroke-width="5" opacity=".5"/></g>';
  /* 门 */
  s += `<rect x="112" y="56" width="264" height="514" fill="#35211d"/><rect x="124" y="68" width="240" height="500" fill="url(#${p}d)"/><g fill="none" stroke="#3f1a17" stroke-width="3"><rect x="146" y="92" width="196" height="196" rx="4"/><rect x="146" y="312" width="196" height="226" rx="4"/></g>`;
  s += '<rect x="198" y="106" width="92" height="42" rx="4" fill="#1e4fa0" stroke="#e6ecf4" stroke-width="2.5"/>' + T(244, 138, '402', 31, '#fff', `${MID} ${B} font-family="Arial,Helvetica,sans-serif" letter-spacing="3"`);
  s += '<circle cx="244" cy="176" r="8" fill="#c9a24a"/><circle cx="244" cy="176" r="4.6" fill="#16110e"/><circle cx="244" cy="176" r="2" fill="#ffcf70"/>';
  s += '<rect x="206" y="212" width="76" height="76" fill="#cf231c" transform="rotate(45 244 250)"/>' + T(244, 266, '福', 46, '#f3cf55', `${MID} ${B} ${ff(KAI)} transform="rotate(180 244 250)"`);
  s += '<rect x="136" y="318" width="16" height="70" rx="4" fill="#b9bcc2"/><rect x="140" y="330" width="34" height="9" rx="4" fill="#d6d9de"/><circle cx="144" cy="372" r="4" fill="#55585e"/>';
  s += `<rect x="124" y="563" width="240" height="6" fill="#ffd98a"/><rect x="124" y="568" width="240" height="34" fill="url(#${p}u)"/>`;
  /* 外卖 */
  s += '<path d="M312 610q-34-6-30-26l8-44q30-16 74-2l10 46q6 22-26 26z" fill="#000" opacity=".4" transform="translate(12 6)"/><path d="M290 606q-16-4-12-22l10-48q34-14 70 0l12 48q4 18-14 22z" fill="#f2c230"/><path d="M300 538q-4-34 22-34t22 34" stroke="#f2c230" stroke-width="7" fill="none"/><path d="M290 548q34-12 68 0" stroke="#d9a81e" stroke-width="2" fill="none"/>';
  s += '<rect x="318" y="538" width="38" height="52" fill="#fff" transform="rotate(8 337 564)"/><path d="M324 550h26M324 559h20M324 568h26M324 577h14" stroke="#999" stroke-width="2" transform="rotate(8 337 564)"/>';
  s += `<rect width="480" height="640" fill="#0a0c12" opacity=".16"/><rect width="480" height="640" fill="url(#${p}f)"/><ellipse cx="250" cy="300" rx="40" ry="90" fill="#fff" opacity=".07"/>`;
  let post = '';
  if (oo.stamp !== false) post = '<rect x="20" y="574" width="5" height="42" fill="#ffc21e"/>' + T(34, 592, oo.date || '2026.02.10 周二', 17, '#fff', `${B} stroke="#000" stroke-opacity=".5" stroke-width="2.5" paint-order="stroke"`) + T(34, 614, '黎川县 · 东关街道', 14, '#fff', 'stroke="#000" stroke-opacity=".5" stroke-width="2.5" paint-order="stroke"');
  return [defs, s, post];
});

/* ================= 其他 ================= */
/* 示意卫星图：园区、河、对岸酒店 */
A.map = o => pic(640, 480, o, {alt: '卫星示意图：河边的金孔雀科技园，A、B、C 三栋楼，对岸是金孔雀大酒店', vig: .3, grain: .2, seed: 30}, p => {
  const rr = rnd(909), halo = 'stroke="#10160e" stroke-opacity=".8" stroke-width="3" paint-order="stroke" stroke-linejoin="round"';
  let g1 = '', g2 = '', fld = '';
  for (let i = 0; i < 46; i++) { const e = `<ellipse cx="${Math.round(rr() * 640)}" cy="${Math.round(rr() * 480)}" rx="${Math.round(18 + rr() * 40)}" ry="${Math.round(12 + rr() * 26)}"/>`; if (i % 2) g1 += e; else g2 += e; }
  for (let i = 0; i < 9; i++) fld += `<rect x="${430 + (i % 3) * 62}" y="${330 + Math.floor(i / 3) * 44}" width="56" height="38" fill="${['#8a9a5a', '#a39a62', '#6f8a4a'][(i * 2 + Math.floor(i / 3)) % 3]}"/>`;
  const river = 'M670 40C540 70 560 190 440 236S250 290 170 372S50 440-30 462';
  let s = `<rect width="640" height="480" fill="#3f5c3a"/><g fill="#34502f">${g1}</g><g fill="#4a6a40">${g2}</g><g transform="rotate(-12 520 390)" opacity=".85">${fld}</g>`;
  s += `<path d="${river}" stroke="#c9bd94" stroke-width="62" fill="none" opacity=".5"/><path d="${river}" stroke="#6f6a4c" stroke-width="46" fill="none"/><path d="${river}" stroke="#8a8460" stroke-width="20" fill="none" opacity=".5"/>`;
  s += '<path d="M-10 196Q60 190 112 176M640 300Q560 330 500 316T390 350" stroke="#d6cdb2" stroke-width="5" fill="none"/>';
  /* 园区 */
  s += '<g transform="rotate(-9 250 150)"><rect x="112" y="62" width="290" height="176" fill="#a39c8c"/><rect x="112" y="62" width="290" height="176" fill="none" stroke="#f1ead6" stroke-width="2.5" stroke-dasharray="7 4"/>';
  s += '<rect x="134" y="80" width="104" height="38" fill="#d2cec4"/><rect x="134" y="134" width="124" height="44" fill="#7f9bb8"/><path d="M134 156h124" stroke="#6a86a2" stroke-width="2"/><rect x="272" y="188" width="116" height="34" fill="#c9b8a0"/><rect x="286" y="84" width="70" height="42" fill="#3f7a52"/><path d="M286 105h70M321 84v42" stroke="#dfe9df" stroke-width="1.5"/><circle cx="321" cy="105" r="8" fill="none" stroke="#dfe9df" stroke-width="1.5"/>';
  s += '<rect x="124" y="196" width="60" height="30" fill="#8d877a"/><g fill="#5a5a60"><rect x="300" y="140" width="10" height="18"/><rect x="316" y="140" width="10" height="18"/><rect x="332" y="140" width="10" height="18"/><rect x="348" y="140" width="10" height="18"/></g><rect x="106" y="150" width="12" height="26" fill="#e2574c"/>';
  s += T(186, 105, 'A栋', 16, '#fff', `${MID} ${B} ${halo}`) + T(196, 162, 'B栋', 16, '#fff', `${MID} ${B} ${halo}`) + T(330, 211, 'C栋', 16, '#fff', `${MID} ${B} ${halo}`) + '</g>';
  s += T(232, 62, '金孔雀科技园', 18, '#fff', `${MID} ${B} letter-spacing="2" ${halo}`);
  /* 酒店 */
  s += '<g transform="rotate(-20 470 300)"><rect x="424" y="282" width="96" height="46" fill="#b8b2a4"/><rect x="434" y="288" width="60" height="32" fill="#d9b24a"/><ellipse cx="506" cy="304" rx="9" ry="13" fill="#4ac0d9"/></g>' + T(482, 352, '金孔雀大酒店', 15, '#ffe9a0', `${MID} ${B} ${halo}`);
  s += T(16, 28, '湄南国 · 勐萨经济特区', 14, '#fff', `${B} ${halo}`) + T(16, 464, '示意图 · 影像日期 2025-12', 11, '#e6e6e6', halo);
  s += '<g transform="translate(600 36)"><circle r="17" fill="#000" opacity=".4"/><path d="M0 -13l7 22-7-5-7 5z" fill="#fff"/>' + '</g>';
  s += '<path d="M520 452v6h80v-6" stroke="#fff" stroke-width="2" fill="none"/>' + T(560, 448, '200 m', 12, '#fff', `${MID} ${halo}`);
  return ['', s];
});

/* 招聘海报 */
A.poster = o => { const p = uid(), rr = rnd(88);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, b = a + Math.PI / 18; rays += `M240 150L${R(240 + Math.cos(a) * 700)} ${R(150 + Math.sin(a) * 700)}L${R(240 + Math.cos(b) * 700)} ${R(150 + Math.sin(b) * 700)}z`; }
  let qr = '';
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) if (rr() < .5) qr += `M${x * 5} ${y * 5}h5v5h-5z`;
  const pill = (x, y, t) => `<rect x="${x}" y="${y}" width="192" height="46" rx="23" fill="#ffe14a"/><circle cx="${x + 26}" cy="${y + 23}" r="12" fill="#d6201c"/><path d="M${x + 20} ${y + 23}l4.6 5 8-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + T(x + 46, y + 32, t, 24, '#b3110e', B);
  let s = `<rect width="480" height="640" fill="url(#${p}a)"/><path d="${rays}" fill="#ffd84a" opacity=".13"/>`;
  s += T(240, 132, '高薪急聘', 98, '#ffe14a', `${MID} ${B} stroke="#7a0a08" stroke-width="10" paint-order="stroke" stroke-linejoin="round"`);
  s += '<path d="M84 172h312l-16 32 16 32H84l16-32z" fill="#7a0a08"/>' + T(240, 220, '客服专员', 44, '#fff', `${MID} ${B} letter-spacing="8"`);
  s += T(38, 304, '月薪', 28, '#fff', B) + T(104, 310, '15000-30000', 58, '#ffe14a', `${B} font-family="Impact,'Arial Black',Arial,sans-serif" textLength="338" lengthAdjust="spacingAndGlyphs" stroke="#7a0a08" stroke-width="6" paint-order="stroke"`);
  s += pill(40, 336, '包机票') + pill(248, 336, '包食宿') + pill(40, 392, '不看学历') + pill(248, 392, '会打字就行');
  s += T(240, 478, '工作地点：勐萨经济特区', 23, '#fff', `${MID} ${B}`) + T(240, 510, '不出国，就在西双版纳口岸边上', 22, '#ffe14a', `${MID} ${B}`) + T(240, 540, '干满三个月 报销来回路费', 19, '#ffd9d0', MID);
  s += `<rect y="556" width="480" height="84" fill="#6a0c0a"/><rect x="30" y="564" width="69" height="69" fill="#fff"/><path d="${qr}" fill="#222" transform="translate(32 566)"/><rect x="54" y="588" width="21" height="21" fill="#fff"/><circle cx="64.5" cy="598.5" r="7" fill="#d6201c"/>`;
  s += T(114, 596, '梅姐｜海外直聘', 24, '#fff', B) + T(114, 622, '诚信第一 · 名额有限 先到先得', 14.5, '#ffd9a0');
  return svg(480, 640, `<defs>${rg(p + 'a', .5, .22, .9, [[0, '#f0442a'], [.6, '#c8181a'], [1, '#8f0f12']])}</defs>${s}`, o, {alt: '招聘海报：高薪急聘客服专员，月薪 15000-30000，包机票包食宿'}); };

/* 假警官证 */
A.liu_badge = o => pic(640, 480, o, {alt: '照片：一本摊开的证件，写着警官证、刘建军、警号 037216', vig: .55, vin: .4, grain: .2, seed: 14}, p => {
  const defs = lg(p + 'g', 0, 0, 1, 1, [[0, '#f6dc8a'], [.5, '#c9962e'], [1, '#f1cf6e']]) + lg(p + 'c', 0, 0, 0, 1, [[0, '#f1f4f9'], [1, '#dbe2ec']]) + lg(p + 'r', 0, 0, 1, 0, [[0, '#fff', 0], [.5, '#fff', .2], [1, '#fff', 0]]);
  let s = '<rect width="640" height="480" fill="#5a5148"/><path d="M0 120h640M0 330h640" stroke="#4a423a" stroke-width="3"/>';
  s += '<g transform="rotate(-3 320 240)"><rect x="66" y="96" width="520" height="304" rx="16" fill="#000" opacity=".35"/><rect x="58" y="86" width="520" height="304" rx="16" fill="#18181b"/><rect x="68" y="96" width="500" height="284" rx="10" fill="none" stroke="#3a3a40" stroke-width="1.5" stroke-dasharray="6 4"/><path d="M318 86v304" stroke="#0a0a0c" stroke-width="5"/>';
  /* 左：徽章 */
  s += `<path d="M188 132l78 24v70c0 56-34 90-78 110c-44-20-78-54-78-110v-70z" fill="url(#${p}g)"/><path d="M188 150l62 19v57c0 46-27 73-62 90c-35-17-62-44-62-90v-57z" fill="#1b3f8f"/>` + star(188, 214, 34, '#e6b93a') + '<path d="M140 250q10 44 48 60M236 250q-10 44-48 60" stroke="#e6b93a" stroke-width="5" fill="none" stroke-dasharray="7 4"/><rect x="146" y="262" width="84" height="26" rx="2" fill="#c62828"/>' + T(188, 282, '警察', 19, '#fff', `${MID} ${B} letter-spacing="8"`);
  /* 右：证卡 */
  s += `<rect x="336" y="108" width="226" height="260" rx="6" fill="url(#${p}c)"/><rect x="336" y="108" width="226" height="40" rx="6" fill="#1e4fa0"/><rect x="336" y="130" width="226" height="18" fill="#1e4fa0"/>` + T(449, 137, '警官证', 22, '#fff', `${MID} ${B} letter-spacing="10"`);
  s += '<rect x="350" y="162" width="82" height="108" fill="#3f78c2"/><path d="M356 270q0-34 35-36q35 2 35 36z" fill="#1c2a4a"/><ellipse cx="391" cy="212" rx="18" ry="21" fill="#e2b48c"/><path d="M367 198q24-18 48 0l4 8h-56z" fill="#1c2a4a"/><rect x="369" y="203" width="44" height="5" fill="#0f1830"/><circle cx="391" cy="197" r="4" fill="#e6b93a"/>';
  s += T(444, 178, '姓名', 11.5, '#6a7486') + '<rect x="442" y="184" width="74" height="26" fill="#fff"/>' + T(446, 204, '刘建军', 20, '#111', `${B} ${ff(SONG)}`);
  s += T(444, 232, '警号', 11.5, '#6a7486') + '<rect x="442" y="238" width="96" height="26" fill="#fff"/>' + T(446, 258, '037216', 21, '#111', `${B} ${ff(MONO)} letter-spacing="1"`);
  s += T(350, 294, '单位', 11.5, '#6a7486') + T(350, 316, '黎川县公安局反诈中心', 16.5, '#111', B) + T(350, 344, '有效期至 2030 年 12 月', 11.5, '#6a7486');
  s += '<g opacity=".6"><circle cx="524" cy="336" r="26" fill="none" stroke="#d0281e" stroke-width="3"/>' + star(524, 336, 10, '#d0281e') + '</g>';
  s += `<path d="M470 108h50l-80 260h-50z" fill="url(#${p}r)" opacity=".6"/></g>`;
  s += '<ellipse cx="96" cy="452" rx="62" ry="86" fill="#e2b48c" transform="rotate(28 96 452)"/><ellipse cx="124" cy="392" rx="20" ry="13" fill="#f1d2b6" transform="rotate(28 124 392)"/>';
  return [defs, s];
});

/* “安全视频”截图：只有剪影 */
A.safe_video = o => pic(360, 640, o, {alt: '视频截图：一个剃了头的年轻人对着镜头，看不清脸', vig: .7, vin: .35, grain: .28, seed: 23}, p => {
  const defs = lg(p + 'w', 0, 0, 0, 1, [[0, '#a3a69f'], [.6, '#7d807c'], [1, '#55585a']]) + rgU(p + 'l', 180, 60, 330, [[0, '#fff', .35], [1, '#fff', 0]]) + lg(p + 'b', 0, 0, 0, 1, [[0, '#000', 0], [1, '#000', .75]]);
  let s = `<rect width="360" height="640" fill="url(#${p}w)"/><path d="M0 0h70v640H0z" fill="#000" opacity=".12"/><path d="M70 0v640" stroke="#5f625e" stroke-width="2"/><path d="M110 150q60 20 90 90M250 420q40 30 70 10" stroke="#8d908a" stroke-width="2" fill="none" opacity=".6"/><rect width="360" height="640" fill="url(#${p}l)"/>`;
  s += '<path d="M30 640C36 520 96 478 150 462v-52h60v52c54 16 114 58 120 178z" fill="#3a3f46" opacity=".35" transform="translate(0 8)"/><ellipse cx="180" cy="338" rx="66" ry="82" fill="#22262c" opacity=".3"/>';
  s += '<path d="M30 640C36 520 96 478 150 462v-52h60v52c54 16 114 58 120 178z" fill="#1c1f25"/><g fill="#1c1f25"><ellipse cx="116" cy="336" rx="10" ry="18"/><ellipse cx="244" cy="336" rx="10" ry="18"/><ellipse cx="180" cy="326" rx="64" ry="80"/></g>';
  s += '<path d="M128 282q14-30 52-36" stroke="#3a4049" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M150 468q30 16 60 0" stroke="#2b3038" stroke-width="5" fill="none"/><path d="M238 280q18 40 6 86" stroke="#4a5059" stroke-width="3" fill="none" opacity=".7"/>';
  s += `<rect y="520" width="360" height="120" fill="url(#${p}b)"/><path d="M22 596l16 10-16 10z" fill="#fff"/><path d="M52 606h220" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><path d="M52 606h154" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="206" cy="606" r="6" fill="#fff"/>` + T(340, 611, '0:07 / 0:10', 13, '#fff', `${END} ${ff(MONO)}`);
  return [defs, s];
});

/* ================= 结局图（640×360，一个画面一个物件） ================= */
const END_K = (alt, more) => Object.assign({alt, vig: .6, vin: .4, grain: .18}, more || {});
/* 团聚：一排工位，其中一个扎着马尾 */
A.end_tuanju = o => pic(640, 360, o, END_K('一排亮着屏幕的工位，坐着的人里有一个扎马尾的', {vig: .75}), p => {
  const defs = rgU(p + 'g', 320, 150, 360, [[0, '#6f97e0', .25], [1, '#6f97e0', 0]]);
  let s = '<rect width="640" height="360" fill="#0d1017"/><rect width="640" height="70" fill="#0a0c12"/><rect x="60" y="30" width="520" height="24" fill="#5f1210"/>' + T(320, 48, '进了鼎盛门，就是一家人', 15, '#b99a4a', `${MID} ${B} letter-spacing="3"`);
  for (let i = 0; i < 4; i++) { const x = 28 + i * 150, me = i === 2;
    s += `<rect x="${x + 14}" y="98" width="122" height="82" rx="3" fill="#07090c"/><rect x="${x + 20}" y="104" width="110" height="70" fill="${me ? '#b9d0f4' : '#8eaedf'}"/><rect x="${x + 20}" y="104" width="110" height="12" fill="#2f6fe0"/>`;
    s += me ? `<rect x="${x + 28}" y="124" width="52" height="12" rx="3" fill="#fff"/><rect x="${x + 62}" y="142" width="60" height="12" rx="3" fill="#8fdc7a"/><rect x="${x + 28}" y="160" width="40" height="9" rx="3" fill="#fff"/>` : `<path d="M${x + 28} 128h60M${x + 28} 142h84M${x + 28} 156h46" stroke="#5f7fb0" stroke-width="5" stroke-linecap="round"/>`;
    s += `<rect x="${x + 68}" y="180" width="14" height="14" fill="#07090c"/><path d="M${x + 150} 84v130" stroke="#1a1e27" stroke-width="4"/>`; }
  s += '<rect y="194" width="640" height="14" fill="#232833"/><rect y="208" width="640" height="152" fill="#12151c"/>';
  for (let i = 0; i < 4; i++) { const x = 103 + i * 150;
    s += `<rect x="${x - 44}" y="236" width="88" height="124" rx="14" fill="#1b1f28"/><path d="M${x - 58} 360q0-96 58-96t58 96z" fill="#06070a"/><circle cx="${x}" cy="218" r="27" fill="#06070a"/>`;
    if (i === 2) s += `<path d="M${x + 12} 196q34 6 26 66q-6 26-16 34q4-40-6-62z" fill="#06070a"/><circle cx="${x + 20}" cy="204" r="6" fill="#b3324a"/>`;
    s += `<path d="M${x - 24} 204q10-14 24-14" stroke="#5f7fb0" stroke-width="2" fill="none" opacity=".6"/>`; }
  s += `<rect width="640" height="360" fill="url(#${p}g)"/>`;
  return [defs, s];
});
/* 销冠：一张奖状 */
A.end_xiaoguan = o => pic(640, 360, o, END_K('墙上一张奖状：月度销冠 K217，角上别着一朵大红花'), p => {
  const defs = lg(p + 'w', 0, 0, 0, 1, [[0, '#dfe5ee'], [1, '#bcc5d2']]) + rgU(p + 'f', 0, 0, 44, [[0, '#ff5a4a'], [1, '#b3110e']]);
  let pet = '';
  for (let i = 0; i < 10; i++) pet += `<ellipse cx="0" cy="-24" rx="15" ry="22" fill="url(#${p}f)" stroke="#8f0f0c" stroke-width="1" transform="rotate(${i * 36})"/>`;
  let s = `<rect width="640" height="360" fill="url(#${p}w)"/><rect y="300" width="640" height="60" fill="#8f98a6"/><path d="M0 300h640" stroke="#7a8492" stroke-width="2"/>`;
  s += '<g transform="rotate(1.6 320 170)"><rect x="176" y="52" width="300" height="212" fill="#000" opacity=".2"/><rect x="170" y="44" width="300" height="212" fill="#fbf4dc"/><rect x="180" y="54" width="280" height="192" fill="none" stroke="#c8241e" stroke-width="4"/><rect x="188" y="62" width="264" height="176" fill="none" stroke="#d9a83a" stroke-width="1.5"/>';
  s += T(320, 98, '鼎盛国际 · 飞鹰战队', 14, '#7a5a2a', `${MID} letter-spacing="2"`) + T(320, 152, '月度销冠', 46, '#c8241e', `${MID} ${B} ${ff(KAI)} letter-spacing="6"`) + T(320, 204, 'K217', 38, '#222', `${MID} ${B} letter-spacing="4" font-family="Arial,Helvetica,sans-serif"`) + '<path d="M250 216h140" stroke="#222" stroke-width="1.5"/>';
  s += '<g opacity=".6"><circle cx="418" cy="206" r="24" fill="none" stroke="#d0281e" stroke-width="3"/>' + star(418, 206, 9, '#d0281e') + '</g></g>';
  s += `<g transform="translate(184 66)"><path d="M-10 20l-22 92 22-14 12 22 14-96zM10 20l26 88-22-10-14 20-6-94z" fill="#c8181a"/>${pet}<circle r="15" fill="#d0281e" stroke="#8f0f0c"/><circle r="6" fill="#f3c84a"/></g>`;
  return [defs, s];
});
/* 养老专户：床沿上的手机和一副护膝 */
A.end_zhuanhu = o => pic(640, 360, o, END_K('床沿上放着手机和一副护膝，手机里最后一条消息旁边是红色感叹号', {vig: .72}), p => {
  const rr = rnd(55), defs = rgU(p + 'l', 120, 60, 420, [[0, '#ffcf8a', .5], [1, '#ffcf8a', 0]]);
  let fl = '';
  for (let i = 0; i < 9; i++) { const x = Math.round(40 + (i % 5) * 140 + rr() * 30), y = Math.round(150 + Math.floor(i / 5) * 110 + rr() * 30); fl += `<g transform="translate(${x} ${y})"><circle r="26" fill="#d9486a"/><circle r="15" fill="#e87a94"/><circle r="6" fill="#f3c84a"/><ellipse cx="34" cy="14" rx="18" ry="8" fill="#4a8a5a"/><ellipse cx="-32" cy="-12" rx="16" ry="7" fill="#4a8a5a"/></g>`; }
  let s = '<rect width="640" height="360" fill="#2a2420"/><rect width="640" height="96" fill="#3a332c"/><path d="M0 96h640" stroke="#1d1814" stroke-width="4"/>';
  s += `<path d="M0 104q320-16 640 0v256H0z" fill="#a8324a"/><g opacity=".8">${fl}</g><path d="M0 104q320-16 640 0" stroke="#7a2236" stroke-width="5" fill="none"/>`;
  /* 护膝 */
  s += '<g transform="rotate(-14 470 230)"><path d="M420 178h46q10 52 0 106h-46q-10-54 0-106zM482 186h46q10 52 0 106h-46q-10-54 0-106z" fill="#1d1f24"/><ellipse cx="443" cy="232" rx="13" ry="19" fill="#3a3d45"/><ellipse cx="505" cy="240" rx="13" ry="19" fill="#3a3d45"/><path d="M416 192h54M416 270h54M478 200h54M478 278h54" stroke="#c8402e" stroke-width="3"/></g>';
  /* 手机 */
  s += '<g transform="rotate(9 250 220)"><rect x="176" y="118" width="124" height="220" rx="16" fill="#000" opacity=".35" transform="translate(6 8)"/><rect x="176" y="118" width="124" height="220" rx="16" fill="#101114"/><rect x="183" y="126" width="110" height="204" rx="9" fill="#ededed"/><rect x="183" y="126" width="110" height="24" rx="9" fill="#dcdcdc"/>';
  s += '<circle cx="198" cy="172" r="8" fill="#9aa6b8"/><rect x="210" y="162" width="62" height="20" rx="5" fill="#fff"/><circle cx="198" cy="204" r="8" fill="#9aa6b8"/><rect x="210" y="194" width="48" height="20" rx="5" fill="#fff"/><rect x="216" y="232" width="56" height="20" rx="5" fill="#8fdc7a"/><rect x="196" y="262" width="76" height="20" rx="5" fill="#8fdc7a"/>';
  s += '<circle cx="187" cy="272" r="8" fill="#e23a2e"/>' + T(187, 276.5, '!', 13, '#fff', `${MID} ${B}`) + '<rect x="206" y="296" width="64" height="9" rx="4.5" fill="#cfcfcf"/></g>';
  s += `<rect width="640" height="360" fill="#0a0c14" opacity=".3"/><rect width="640" height="360" fill="url(#${p}l)"/>`;
  return [defs, s];
});
/* 安全账户：余额 0.00 */
A.end_anquan = o => pic(640, 360, o, END_K('桌上的手机亮着，账户余额 0.00，旁边一只小闹钟', {vig: .72}), p => {
  const defs = rgU(p + 'l', 300, 190, 300, [[0, '#9fc0ff', .3], [1, '#9fc0ff', 0]]);
  let s = '<rect width="640" height="360" fill="#1a1c22"/><rect y="250" width="640" height="110" fill="#3a2e26"/><path d="M0 250h640" stroke="#241c17" stroke-width="4"/>';
  s += '<g transform="translate(470 196)"><path d="M-34 52l-8 12M34 52l8 12" stroke="#8a8f99" stroke-width="5" stroke-linecap="round"/><circle cx="-30" cy="-36" r="13" fill="#c8402e"/><circle cx="30" cy="-36" r="13" fill="#c8402e"/><circle r="46" fill="#c8402e"/><circle r="37" fill="#f1ede2"/><path d="M0 -30v5M0 25v5M-30 0h5M25 0h5" stroke="#444" stroke-width="2.5"/><path d="M0 0L12 -22" stroke="#222" stroke-width="3.5" stroke-linecap="round"/><path d="M0 0L-22 12" stroke="#222" stroke-width="4.5" stroke-linecap="round"/><circle r="3.5" fill="#222"/></g>';
  s += '<g transform="rotate(-5 290 200)"><rect x="212" y="66" width="156" height="268" rx="20" fill="#000" opacity=".4" transform="translate(8 8)"/><rect x="212" y="66" width="156" height="268" rx="20" fill="#0c0d10"/><rect x="220" y="76" width="140" height="248" rx="12" fill="#f4f6f9"/><rect x="220" y="76" width="140" height="92" rx="12" fill="#c8352a"/><rect x="220" y="140" width="140" height="28" fill="#c8352a"/>';
  s += T(290, 104, '黎川农商行', 13, '#ffe3df', `${MID} ${B}`) + T(290, 128, '账户余额（元）', 11.5, '#ffd0ca', MID) + T(290, 160, '0.00', 30, '#fff', `${MID} ${B} font-family="Arial,Helvetica,sans-serif"`);
  s += '<g fill="#dfe3ea"><rect x="232" y="184" width="116" height="26" rx="5"/><rect x="232" y="218" width="116" height="26" rx="5"/><rect x="232" y="252" width="116" height="26" rx="5"/></g><path d="M242 197h40M242 231h52M242 265h34" stroke="#aab2c0" stroke-width="5" stroke-linecap="round"/><path d="M318 197h20M312 231h26M320 265h18" stroke="#c8352a" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>';
  s += `<rect width="640" height="360" fill="url(#${p}l)"/>`;
  return [defs, s];
});
/* 回家：一盘饺子，铁窗的影子 */
A.end_huijia = o => pic(640, 360, o, END_K('一盘饺子，桌上落着铁窗栏杆的影子', {vig: .6}), p => {
  const defs = lg(p + 't', 0, 0, 1, 1, [[0, '#d9b98a'], [1, '#b08a5a']]) + rg(p + 'd', .4, .3, .8, [[0, '#fffaf0'], [1, '#e2d4b8']]);
  const dump = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-30 6q30-40 60 0q-30 20-60 0z" fill="url(#${p}d)" stroke="#cbb994" stroke-width="1.2"/><path d="M-24 0q6-6 8 0q4-9 8-2q4-10 8-2q5-9 8 0q5-6 8 2" stroke="#cbb994" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  let s = `<rect width="640" height="360" fill="url(#${p}t)"/><path d="M0 70q320 20 640-10M0 190q320-24 640 6M0 300q320 16 640-12" stroke="#a37d4e" stroke-width="2" fill="none" opacity=".5"/>`;
  s += '<ellipse cx="326" cy="212" rx="196" ry="112" fill="#000" opacity=".22"/><ellipse cx="320" cy="200" rx="192" ry="110" fill="#f6f4ee"/><ellipse cx="320" cy="200" rx="192" ry="110" fill="none" stroke="#3f66b0" stroke-width="3" opacity=".7"/><ellipse cx="320" cy="198" rx="148" ry="80" fill="#eceae2"/>';
  s += dump(240, 170, -20) + dump(320, 150, 8) + dump(400, 172, 24) + dump(222, 222, 14) + dump(300, 206, -8) + dump(378, 218, -24) + dump(270, 254, 6) + dump(350, 256, 16) + dump(424, 226, 60);
  s += '<path d="M560 60L470 330M584 66L500 336" stroke="#5a3a26" stroke-width="7" stroke-linecap="round"/>';
  s += '<g fill="#1a1410" opacity=".34" transform="skewX(-16)"><rect x="110" y="-10" width="30" height="380"/><rect x="250" y="-10" width="30" height="380"/><rect x="390" y="-10" width="30" height="380"/><rect x="530" y="-10" width="30" height="380"/><rect x="670" y="-10" width="30" height="380"/><rect x="-40" y="96" width="900" height="22"/></g>';
  return [defs, s];
});
/* 天亮以后：派出所门口 */
A.end_tianliang = o => pic(640, 360, o, END_K('天刚亮，东关派出所门口停着一辆电动车', {vig: .55}), p => {
  const defs = lg(p + 'k', 0, 0, 0, 1, [[0, '#2a3a5e'], [.6, '#8a8aa8'], [1, '#f2b88a']]) + rgU(p + 'd', 300, 250, 120, [[0, '#ffe2a8', .7], [1, '#ffe2a8', 0]]);
  let s = `<rect width="640" height="360" fill="url(#${p}k)"/><path d="M0 232h60v-50h70v30h50v-64h60v84M470 232v-70h80v40h90v30" fill="#232a40"/>`;
  s += '<g stroke="#1c2030" stroke-linecap="round" fill="none"><path d="M70 300V150" stroke-width="7"/><path d="M70 210l-30-44M70 186l28-40M70 160l-14-36M40 166l-20-8M98 146l18-12" stroke-width="3.5"/></g>';
  s += '<rect x="170" y="120" width="330" height="180" fill="#e4e6ea"/><rect x="170" y="252" width="330" height="48" fill="#3a66b0"/><rect x="170" y="112" width="330" height="10" fill="#c9ccd2"/>';
  s += '<rect x="212" y="134" width="246" height="42" fill="#1e4fa0"/>' + T(335, 164, '东关派出所', 26, '#fff', `${MID} ${B} letter-spacing="6"`);
  s += `<rect x="290" y="196" width="90" height="104" fill="#f6dba0"/><path d="M335 196v104M290 196h90v104h-90z" stroke="#8a8f99" stroke-width="3" fill="none"/><g fill="#b9c4d6"><rect x="196" y="196" width="66" height="40"/><rect x="408" y="196" width="66" height="40"/></g><path d="M229 196v40M441 196v40" stroke="#8a8f99" stroke-width="2"/><rect x="270" y="188" width="130" height="8" fill="#c9ccd2"/>`;
  s += '<rect y="300" width="640" height="60" fill="#4a4c56"/><path d="M0 300h640" stroke="#33353d" stroke-width="3"/><path d="M0 334h80M140 334h80M280 334h80M420 334h80M560 334h80" stroke="#8a8c94" stroke-width="3" opacity=".5"/>';
  s += `<rect width="640" height="360" fill="url(#${p}d)"/>`;
  /* 电动车 */
  s += '<g transform="translate(520 292)"><g fill="#15171c"><circle cx="-34" cy="14" r="15"/><circle cx="36" cy="14" r="15"/></g><circle cx="-34" cy="14" r="5" fill="#6a6e78"/><circle cx="36" cy="14" r="5" fill="#6a6e78"/><path d="M-40 4h44l16-34h10l6 34" stroke="#c8402e" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="-44" y="-12" width="40" height="10" rx="5" fill="#1c1e24"/><path d="M18 -32h18" stroke="#1c1e24" stroke-width="5" stroke-linecap="round"/><rect x="-52" y="-34" width="26" height="22" rx="3" fill="#2a2d36"/></g>';
  s += '<path d="M610 300V170q0-14-16-14" stroke="#1c2030" stroke-width="5" fill="none"/><circle cx="592" cy="158" r="6" fill="#fff3c9"/>';
  return [defs, s];
});
/* 无底洞：一排转账成功，往下没有头 */
A.end_wudidong = o => pic(640, 360, o, END_K('手机里一条接一条的“转账成功”，往下看不到头', {vig: .8, vin: .3}), p => {
  const defs = lg(p + 'f', 0, 0, 0, 1, [[0, '#0b0c10', 0], [.75, '#0b0c10', .9], [1, '#0b0c10', 1]]);
  let s = '<rect width="640" height="360" fill="#0b0c10"/><rect x="214" y="-30" width="212" height="430" rx="26" fill="#1a1c22"/><rect x="224" y="-20" width="192" height="420" rx="16" fill="#f4f6f9"/>';
  for (let i = 0; i < 7; i++) { const y = 8 + i * 54;
    s += `<rect x="234" y="${y}" width="172" height="46" rx="8" fill="#fff" stroke="#e2e6ec"/><circle cx="256" cy="${y + 23}" r="11" fill="#2fb36a"/><path d="M${250} ${y + 23}l4.4 4.6 7.6-9.4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + T(276, y + 21, '转账成功', 13.5, '#222', B) + `<rect x="276" y="${y + 28}" width="${52 + (i * 17) % 30}" height="7" rx="3.5" fill="#cfd5de"/>` + T(366, y + 28, '-¥', 13, '#c8352a', `${END} ${B}`) + `<rect x="369" y="${y + 17}" width="30" height="11" rx="3" fill="#e2b3ae"/>`; }
  s += `<rect width="640" height="360" fill="url(#${p}f)"/>`;
  return [defs, s];
});
/* 已读不回：发出去的几条，对面头像是灰的 */
A.end_shilian = o => pic(640, 360, o, END_K('聊天窗口：隔了好多天发出去的几条消息，对面头像是灰的，没有回', {vig: .35, vin: .6, grain: .08}), p => {
  const defs = `<filter id="${p}s"><feColorMatrix type="saturate" values="0"/></filter>`;
  const bub = (y, t) => { const w = Array.from(t).length * 19 + 28; return `<rect x="${566 - w}" y="${y}" width="${w}" height="38" rx="8" fill="#95ec69"/><path d="M566 ${y + 13}l8 6-8 6z" fill="#95ec69"/>` + T(566 - w / 2, y + 26, t, 19, '#111', MID) + `<svg x="584" y="${y - 1}" width="40" height="40" viewBox="0 0 64 64">${body_me()}</svg>`; };
  const day = (y, t) => `<rect x="${320 - 44}" y="${y}" width="88" height="22" rx="4" fill="#dadada"/>` + T(320, y + 16, t, 12.5, '#fff', MID);
  let s = '<rect width="640" height="360" fill="#ededed"/><rect width="640" height="62" fill="#f7f7f7"/><path d="M0 62h640" stroke="#dcdcdc"/>';
  s += `<g filter="url(#${p}s)" opacity=".75"><svg x="20" y="11" width="40" height="40" viewBox="0 0 64 64">${body_bro()}</svg></g>` + T(72, 30, '凯', 18, '#222', B) + T(72, 49, '离线', 12.5, '#999');
  s += day(78, '2月11日') + bub(108, '哥') + day(160, '2月17日') + bub(190, '过年了') + day(242, '3月2日') + bub(272, '回个话');
  s += '<rect y="326" width="640" height="34" fill="#f7f7f7"/><path d="M0 326h640" stroke="#dcdcdc"/><rect x="16" y="333" width="520" height="22" rx="4" fill="#fff"/>';
  return [defs, s];
});

/* ================= 壁纸 ================= */
A.wall = o => { const p = uid(), rr = rnd(1234);
  let rows = '', dots = '';
  for (let i = 0; i < 15; i++) { const x = -400 + i * 190; rows += `M${x} 1080L${R(960 + (x - 960) * .18)} 770`; }
  for (let i = 0; i < 80; i++) dots += `<circle cx="${Math.round(rr() * 1920)}" cy="${Math.round(800 + rr() * 280)}" r="${Math.round(3 + rr() * 5)}"/>`;
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".75"><ellipse rx="120" ry="30"/><ellipse cx="-50" cy="-22" rx="60" ry="30"/><ellipse cx="30" cy="-34" rx="74" ry="40"/><ellipse cx="96" cy="-12" rx="50" ry="24"/></g>`;
  let s = `<rect width="1920" height="1080" fill="url(#${p}k)"/>` + cloud(380, 210, 1.3) + cloud(1280, 150, 1) + cloud(1660, 330, .8) + cloud(820, 360, .6);
  s += '<path d="M0 600L160 470 330 560 520 400 760 560 900 480 1100 590 1300 430 1500 560 1700 470 1920 580V700H0z" fill="#8fa9c4"/><path d="M0 640L220 540 430 620 700 520 980 630 1240 540 1500 630 1760 550 1920 620V720H0z" fill="#6f90a8"/><path d="M0 690q240-70 520-30t520-20 480 20 400-10V760H0z" fill="#5c8a5c"/>';
  s += `<rect y="700" width="1920" height="90" fill="url(#${p}l)"/><path d="M200 724h260M700 742h340M1300 720h300M980 766h220" stroke="#fff" stroke-width="3" opacity=".35"/>`;
  s += '<g transform="translate(330 690)"><rect x="-70" y="-44" width="140" height="48" fill="#f4f1ea"/><path d="M-84 -44L0 -84l84 40z" fill="#5a5d66"/><rect x="-14" y="-26" width="26" height="30" fill="#7a5a3e"/></g>';
  s += `<path d="M0 780q480-30 960-10t960-10V1080H0z" fill="url(#${p}f)"/><path d="${rows}" stroke="#b8961e" stroke-width="5" opacity=".35"/><g fill="#f6dc5a" opacity=".7">${dots}</g>`;
  s += '<g transform="translate(1520 800)"><path d="M0 0V-190" stroke="#5a4636" stroke-width="22" stroke-linecap="round"/><g fill="#3f7a3f"><circle cx="0" cy="-250" r="110"/><circle cx="-90" cy="-200" r="70"/><circle cx="90" cy="-196" r="76"/></g><g fill="#5a9a4f"><circle cx="-30" cy="-280" r="60"/><circle cx="60" cy="-240" r="44"/></g><ellipse cx="20" cy="6" rx="150" ry="16" fill="#000" opacity=".15"/></g>';
  s += `<rect width="1920" height="1080" fill="url(#${p}v)"/>`;
  return svg(1920, 1080, `<defs>${lg(p + 'k', 0, 0, 0, 1, [[0, '#4f8fd0'], [.45, '#a9d0ee'], [.65, '#eef0e2']])}${lg(p + 'l', 0, 0, 0, 1, [[0, '#8fb9d6'], [1, '#b9d6e6']])}${lg(p + 'f', 0, 0, 0, 1, [[0, '#ecd04a'], [1, '#c29a1a']])}${rg(p + 'v', .5, .5, .8, [[.55, '#000', 0], [1, '#000', .3]])}</defs>${s}`, o, {fill: 1, alt: '壁纸：油菜花田、湖和远山'}); };

A.keys = Object.keys(A).filter(k => typeof A[k] === 'function');
})();
