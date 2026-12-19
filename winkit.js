/* WinKit —— 伪 Windows XP 网页游戏框架。本文件由 src/*.js 按文件名顺序拼接生成：请修改 src 里的源文件，再运行 build.sh。 */

/* ===== src/00-icons.js ===== */
/* =====================================================================
   WinKit —— 伪 Windows XP 网页游戏框架
   00-icons.js：全部内联 SVG 图标（32×32 视图框，渐变定义在全局 defs 里）
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK = window.WK || {};

/* 全局渐变：放在一个永远不会 display:none 的 0×0 svg 里，所有图标通过 url(#wkg-*) 引用 */
WK._svgDefs = `<svg class="wk-defs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<linearGradient id="wkg-fold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#fbd774"/><stop offset="1" stop-color="#e3a923"/></linearGradient>
<linearGradient id="wkg-foldb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9bb45"/><stop offset="1" stop-color="#c78f18"/></linearGradient>
<linearGradient id="wkg-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6f0"/></linearGradient>
<linearGradient id="wkg-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc4ff"/><stop offset=".5" stop-color="#3b82e8"/><stop offset="1" stop-color="#1745b5"/></linearGradient>
<linearGradient id="wkg-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fd0ff"/><stop offset=".55" stop-color="#3478e0"/><stop offset="1" stop-color="#1b3f9c"/></linearGradient>
<linearGradient id="wkg-grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbfb"/><stop offset="1" stop-color="#b9bcc4"/></linearGradient>
<linearGradient id="wkg-beige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f3ea"/><stop offset="1" stop-color="#c9c3b0"/></linearGradient>
<linearGradient id="wkg-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9be38a"/><stop offset=".5" stop-color="#3fae2a"/><stop offset="1" stop-color="#1f7a12"/></linearGradient>
<linearGradient id="wkg-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9c84"/><stop offset=".5" stop-color="#e04a22"/><stop offset="1" stop-color="#a5220a"/></linearGradient>
<linearGradient id="wkg-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".5" stop-color="#f2c430"/><stop offset="1" stop-color="#b98407"/></linearGradient>
<linearGradient id="wkg-manila" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b4"/><stop offset="1" stop-color="#d4b06a"/></linearGradient>
<radialGradient id="wkg-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#7fb6ff"/><stop offset="1" stop-color="#1546b0"/></radialGradient>
<radialGradient id="wkg-rball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffd2c4"/><stop offset=".3" stop-color="#f0603c"/><stop offset="1" stop-color="#a1180a"/></radialGradient>
<radialGradient id="wkg-gball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e6ffd8"/><stop offset=".3" stop-color="#5fcf3c"/><stop offset="1" stop-color="#1d7510"/></radialGradient>
<radialGradient id="wkg-bulb" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe45c"/><stop offset="1" stop-color="#e0a800"/></radialGradient>
</defs></svg>`;

const page = (inner, stroke = '#7f8ea8') => `<path d="M7 2.5h12.5L26 9v20.5H7z" fill="url(#wkg-paper)" stroke="${stroke}" stroke-width=".9"/><path d="M19.5 2.5V9H26" fill="#e9eef6" stroke="${stroke}" stroke-width=".9"/>${inner}`;
const S = (body, vb = '0 0 32 32') => `<svg viewBox="${vb}" aria-hidden="true">${body}</svg>`;

const IC = {
folder: S('<path d="M2.5 7a1.5 1.5 0 0 1 1.5-1.5h7.6l2.4 2.8H28a1.5 1.5 0 0 1 1.5 1.5V26h-27z" fill="url(#wkg-foldb)" stroke="#b07d10" stroke-width=".8"/><path d="M1.6 12.4a1 1 0 0 1 1-1.1h26.8a1 1 0 0 1 1 1.1l-1.4 14a1 1 0 0 1-1 .9H4a1 1 0 0 1-1-.9z" fill="url(#wkg-fold)" stroke="#b9851a" stroke-width=".8"/><path d="M3 12.6h26" stroke="#fffbe6" stroke-width=".9"/>'),
docs: S('<path d="M2.5 7a1.5 1.5 0 0 1 1.5-1.5h7.6l2.4 2.8H28a1.5 1.5 0 0 1 1.5 1.5V26h-27z" fill="url(#wkg-foldb)" stroke="#b07d10" stroke-width=".8"/><path d="M8 4.5h14l3 3V19H8z" fill="#fff" stroke="#8898b0" stroke-width=".7"/><path d="M10 9h11M10 12h11M10 15h8" stroke="#6d8bc4" stroke-width=".9"/><path d="M1.6 13.4a1 1 0 0 1 1-1.1h26.8a1 1 0 0 1 1 1.1l-1.3 13a1 1 0 0 1-1 .9H4a1 1 0 0 1-1-.9z" fill="url(#wkg-fold)" stroke="#b9851a" stroke-width=".8"/>'),
txt: S(page('<path d="M10 12.5h12M10 15.5h12M10 18.5h12M10 21.5h12M10 24.5h8" stroke="#5a7fc0" stroke-width="1"/>')),
doc: S(page('<path d="M13 13h10M13 16h10M13 19h10M13 22h10M13 25h7" stroke="#7d93c0" stroke-width=".9"/><rect x="3.5" y="11" width="11" height="11" rx="1.5" fill="url(#wkg-blue)" stroke="#123d9c" stroke-width=".7"/><path d="M5.6 13.5l1.4 6 1.9-4.6 1.9 4.6 1.4-6" stroke="#fff" stroke-width="1.3" fill="none" stroke-linejoin="round"/>')),
xls: S(page('<path d="M12 12h12v13H12zM12 16.3h12M12 20.6h12M16 12v13M20 12v13" stroke="#4f9a49" stroke-width=".8" fill="#f3fbf0"/><rect x="3.5" y="11" width="11" height="11" rx="1.5" fill="url(#wkg-green)" stroke="#16610c" stroke-width=".7"/><path d="M6 13.5l5 6M11 13.5l-5 6" stroke="#fff" stroke-width="1.5"/>')),
img: S('<rect x="2.5" y="5.5" width="27" height="21" rx="1" fill="#fff" stroke="#6f7f99"/><rect x="4.5" y="7.5" width="23" height="15" fill="url(#wkg-scr)"/><path d="M4.5 22.5l7-7.5 5 5 3.5-3 6.5 5.5z" fill="#3f8a2f"/><path d="M4.5 22.5l7-7.5 2 2-5 5.5z" fill="#62b14a"/><circle cx="22" cy="11.5" r="2.4" fill="#ffe47a"/>'),
html: S(page('<circle cx="16.5" cy="19" r="6" fill="none" stroke="#2f86d6" stroke-width="2"/><path d="M11 19h11" stroke="#2f86d6" stroke-width="1.8"/><path d="M9 23c4-8 11-11 15-9.5" stroke="#f2b51c" stroke-width="1.4" fill="none"/>')),
zip: S('<path d="M2.5 7a1.5 1.5 0 0 1 1.5-1.5h7.6l2.4 2.8H28a1.5 1.5 0 0 1 1.5 1.5V26h-27z" fill="url(#wkg-foldb)" stroke="#b07d10" stroke-width=".8"/><path d="M1.6 12.4a1 1 0 0 1 1-1.1h26.8a1 1 0 0 1 1 1.1l-1.4 14a1 1 0 0 1-1 .9H4a1 1 0 0 1-1-.9z" fill="url(#wkg-fold)" stroke="#b9851a" stroke-width=".8"/><path d="M15 11.4h3v15.8h-3z" fill="#5d6a82"/><path d="M15 12.5h1.5M16.5 14h1.5M15 15.5h1.5M16.5 17h1.5M15 18.5h1.5M16.5 20h1.5" stroke="#d9dee8" stroke-width=".9"/><rect x="13.6" y="20.5" width="5.8" height="5" rx="1" fill="url(#wkg-grey)" stroke="#555"/>'),
app: S('<rect x="3" y="5" width="26" height="22" rx="1.5" fill="#fff" stroke="#3a5da8"/><rect x="3" y="5" width="26" height="5" rx="1.5" fill="url(#wkg-blue)"/><rect x="24" y="6.2" width="3.5" height="2.6" rx=".6" fill="#e0573a"/><path d="M6 14h12M6 17.5h16M6 21h9" stroke="#9fb3d8" stroke-width="1.5"/>'),
exe: S('<rect x="3" y="5" width="26" height="22" rx="1.5" fill="#fff" stroke="#3a5da8"/><rect x="3" y="5" width="26" height="5" rx="1.5" fill="url(#wkg-blue)"/><path d="M8 14h7v6H8zM17 14h7v6h-7z" fill="#cfdcf2" stroke="#8aa1cc" stroke-width=".7"/>'),
unknown: S(page('<rect x="11" y="13" width="5" height="5" fill="#f25022"/><rect x="17" y="13" width="5" height="5" fill="#7fba00"/><rect x="11" y="19" width="5" height="5" fill="#00a4ef"/><rect x="17" y="19" width="5" height="5" fill="#ffb900"/>')),
audio: S(page('<path d="M14 25.5V14.2l9-2.2v11" stroke="#2d5fb8" stroke-width="1.6" fill="none"/><ellipse cx="12.6" cy="25.4" rx="2.4" ry="1.8" fill="#2d5fb8"/><ellipse cx="21.6" cy="23" rx="2.4" ry="1.8" fill="#2d5fb8"/>')),
video: S(page('<rect x="10" y="12" width="14" height="13" fill="#333"/><path d="M11 13.2h2M11 16h2M11 18.8h2M11 21.6h2M21 13.2h2M21 16h2M21 18.8h2M21 21.6h2" stroke="#fff" stroke-width="1.2"/><rect x="14" y="13" width="6" height="11" fill="#6aa9ff"/>')),
ini: S(page('<circle cx="16.5" cy="18.5" r="4.2" fill="none" stroke="#777" stroke-width="2.4" stroke-dasharray="2.2 1.1"/><circle cx="16.5" cy="18.5" r="1.6" fill="#777"/>')),
lnk: S('<rect x="1" y="19" width="12" height="12" fill="#fff" stroke="#888" stroke-width=".8"/><path d="M4 28.5c0-4.5 2.5-6.2 6-6.2v-2.3l3 3.6-3 3.6v-2.3c-2.6 0-4.6.8-6 3.6z" fill="#1c3fae"/>'),
lockov: S('<rect x="20" y="22" width="10" height="8" rx="1" fill="url(#wkg-gold)" stroke="#8a6000" stroke-width=".8"/><path d="M22.2 22v-2.4a2.8 2.8 0 0 1 5.6 0V22" stroke="#8a6000" stroke-width="1.4" fill="none"/>'),
pc: S('<rect x="3" y="3.5" width="21" height="16" rx="1.5" fill="url(#wkg-beige)" stroke="#7d7866"/><rect x="5" y="5.5" width="17" height="12" fill="url(#wkg-scr)"/><path d="M6 6.5l7 0-7 6z" fill="#fff4"/><path d="M10 19.5h7l1 3H9z" fill="#c6c0ac" stroke="#7d7866" stroke-width=".7"/><rect x="5" y="22.5" width="17" height="3" rx=".8" fill="url(#wkg-beige)" stroke="#7d7866" stroke-width=".7"/><rect x="21" y="12" width="9" height="17" rx="1" fill="url(#wkg-beige)" stroke="#7d7866"/><path d="M22.5 15h6M22.5 17h6" stroke="#8d8772"/><circle cx="25.5" cy="25.5" r="1" fill="#3c3"/>'),
drive: S('<path d="M3 13l3-5h20l3 5z" fill="#e9ebf0" stroke="#7a7f8c" stroke-width=".8"/><rect x="3" y="13" width="26" height="10" rx="1.2" fill="url(#wkg-grey)" stroke="#6d7280"/><rect x="6" y="17" width="12" height="2" fill="#8a8f9c"/><circle cx="25" cy="18" r="1.3" fill="#2ccf2c"/>'),
cd: S('<path d="M3 13l3-5h20l3 5z" fill="#e9ebf0" stroke="#7a7f8c" stroke-width=".8"/><rect x="3" y="13" width="26" height="10" rx="1.2" fill="url(#wkg-grey)" stroke="#6d7280"/><circle cx="15" cy="11" r="7" fill="#dfe8f5" stroke="#8a95a8" stroke-width=".7" opacity=".95"/><circle cx="15" cy="11" r="2" fill="#fff" stroke="#8a95a8" stroke-width=".7"/><path d="M10 7a7 7 0 0 1 6-3" stroke="#e0a8ff" stroke-width="1.2" fill="none"/><path d="M5 20h8" stroke="#8a8f9c" stroke-width="1.5"/>'),
usb: S('<rect x="9" y="3" width="14" height="9" fill="#ccd" stroke="#667"/><rect x="12" y="5" width="3" height="3" fill="#667"/><rect x="17" y="5" width="3" height="3" fill="#667"/><rect x="6" y="11" width="20" height="18" rx="2" fill="url(#wkg-blue)" stroke="#123d9c"/><circle cx="16" cy="24" r="1.4" fill="#ff5"/>'),
bin: S('<path d="M7 9.5h18l-2.2 18.5a1.5 1.5 0 0 1-1.5 1.3H10.7a1.5 1.5 0 0 1-1.5-1.3z" fill="#e8f1fb" fill-opacity=".85" stroke="#5c7ea6" stroke-width=".9"/><ellipse cx="16" cy="9.5" rx="9.3" ry="2.6" fill="#cfe1f4" stroke="#5c7ea6" stroke-width=".9"/><path d="M11 13l1 14M16 13.5v14M21 13l-1 14" stroke="#9bb6d6" stroke-width=".9"/><path d="M13 20.5l1.6-2.6 1.6 2.6M18.2 19.6l-1.2 2.8h-3" stroke="#3aa53a" stroke-width="1.3" fill="none"/>'),
binfull: S('<path d="M7 10.5h18l-2.2 17.5a1.5 1.5 0 0 1-1.5 1.3H10.7a1.5 1.5 0 0 1-1.5-1.3z" fill="#e8f1fb" fill-opacity=".85" stroke="#5c7ea6" stroke-width=".9"/><path d="M9 9.5l4-6 7 2 3 5z" fill="#fff" stroke="#9a9a9a" stroke-width=".7"/><path d="M14 4.5l6 1.5" stroke="#6a8bc4" stroke-width=".7"/><path d="M17 3l7 4-2 4z" fill="#fef4c4" stroke="#b9a35c" stroke-width=".6"/><ellipse cx="16" cy="10.5" rx="9.3" ry="2.6" fill="#cfe1f4" fill-opacity=".7" stroke="#5c7ea6" stroke-width=".9"/><path d="M11 14l1 13M16 14.5v13M21 14l-1 13" stroke="#9bb6d6" stroke-width=".9"/>'),
ie: S('<circle cx="16" cy="17" r="10.5" fill="url(#wkg-ball)"/><path d="M8.6 17.6h15c.3-5-3-8.4-7.4-8.4s-7.7 3.5-7.6 8.4c0 4.6 3.4 7.8 7.7 7.8 3 0 5.4-1.3 6.6-3.6h-4.2c-.7.8-1.4 1.2-2.4 1.2-2 0-3.5-1.4-3.6-3.4zm4.3-2.8c.3-1.8 1.6-2.9 3.3-2.9s3 1.1 3.2 2.9z" fill="#fff"/><path d="M3.2 25.3c-1.8-3.6 4.6-11.4 13.8-16.6S30.5 2 30.6 5c.2 2.4-3 5.8-6 8.1" stroke="#f6b81b" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),
mail: S('<rect x="2.5" y="7" width="27" height="18.5" rx="1.5" fill="#fff" stroke="#3f6fb5"/><path d="M3 8l13 10L29 8" stroke="#3f6fb5" stroke-width="1.3" fill="#e7f0fc"/><path d="M3 25l10-9M29 25l-10-9" stroke="#8fb0de" stroke-width="1"/><circle cx="26" cy="7.5" r="4.6" fill="url(#wkg-rball)" stroke="#fff" stroke-width="1"/><path d="M24.6 6l1.4 3 1.4-3" stroke="#fff" stroke-width="1.2" fill="none"/>'),
mailr: S('<rect x="3" y="8" width="26" height="18" rx="1" fill="#f5f0dd" stroke="#8d7f52"/><path d="M3 9l13 9 13-9" stroke="#8d7f52" fill="none"/>'),
mailu: S('<rect x="3" y="8" width="26" height="18" rx="1" fill="#fff8cc" stroke="#9c8326"/><path d="M3 9l13 9 13-9" stroke="#9c8326" fill="#ffefa0"/>'),
clip: S('<path d="M20 9l-8.5 8.5a2.6 2.6 0 0 0 3.7 3.7L24 12.4a4.4 4.4 0 0 0-6.2-6.2L8.6 15.4a6.2 6.2 0 0 0 8.8 8.8l7-7" stroke="#555" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),
im: S('<ellipse cx="16" cy="18.5" rx="11" ry="11" fill="#1d1f2a"/><ellipse cx="16" cy="21" rx="7.8" ry="8.2" fill="#fff"/><circle cx="12.2" cy="13.2" r="2.6" fill="#fff"/><circle cx="19.8" cy="13.2" r="2.6" fill="#fff"/><circle cx="12.7" cy="13.6" r="1.3" fill="#111"/><circle cx="19.3" cy="13.6" r="1.3" fill="#111"/><path d="M13 16.6h6l-3 3z" fill="#f7a21b" stroke="#c4730a" stroke-width=".6"/><path d="M8 23.5c3 2 13 2 16 0l-1 3c-4 1.6-10 1.6-14 0z" fill="#2b7de9"/><ellipse cx="11" cy="30" rx="3.5" ry="1.4" fill="#f7a21b"/><ellipse cx="21" cy="30" rx="3.5" ry="1.4" fill="#f7a21b"/>'),
evidence: S('<path d="M3 8h9l2 2h15v18H3z" fill="#c69a4a" stroke="#7f5a1a" stroke-width=".8"/><path d="M2.5 12h27l-1 16.5h-25z" fill="url(#wkg-manila)" stroke="#8d6a2a" stroke-width=".8"/><rect x="17" y="16" width="10" height="5" fill="none" stroke="#c0392b" stroke-width="1.2" transform="rotate(-8 22 18.5)"/><path d="M18.5 18.2h7" stroke="#c0392b" stroke-width="1" transform="rotate(-8 22 18.5)"/><path d="M8 5v12a2 2 0 0 0 4 0V7" stroke="#8a8f99" stroke-width="1.4" fill="none"/>'),
notes: S('<rect x="6" y="4" width="20" height="25" rx="1" fill="#fff59d" stroke="#b9a034"/><path d="M6 8h20" stroke="#e3c64a" stroke-width="2"/><path d="M9 13h14M9 17h14M9 21h10" stroke="#9c8a3a"/><path d="M22 27l7-13 2 1-7 13-2.5 1z" fill="#f4a63a" stroke="#8a5a1a" stroke-width=".6"/>'),
ctrl: S('<rect x="3" y="4" width="26" height="24" rx="2" fill="url(#wkg-blue)" stroke="#173f9a"/><rect x="6" y="8" width="20" height="17" rx="1" fill="#eef4ff"/><path d="M10 10.5v12M16 10.5v12M22 10.5v12" stroke="#7a8db5" stroke-width="1.2"/><rect x="8" y="12" width="4" height="3" rx=".6" fill="#3a78e0"/><rect x="14" y="18" width="4" height="3" rx=".6" fill="#3fae2a"/><rect x="20" y="14" width="4" height="3" rx=".6" fill="#e2802a"/>'),
mine: S('<rect x="3" y="3" width="26" height="26" fill="#c0c0c0" stroke="#7b7b7b"/><path d="M3 3h26v1.5H4.5V29H3z" fill="#fff"/><circle cx="16" cy="16" r="6.5" fill="#111"/><path d="M16 6v20M6 16h20M9 9l14 14M23 9L9 23" stroke="#111" stroke-width="2"/><rect x="12.5" y="12.5" width="2.6" height="2.6" fill="#fff"/>'),
taskmgr: S('<rect x="3" y="4" width="26" height="19" rx="1.5" fill="url(#wkg-beige)" stroke="#7d7866"/><rect x="5" y="6" width="22" height="15" fill="#0b1a0b"/><path d="M5 17l3-1 2-5 3 6 2-3 3 2 2-7 3 6 4-2" stroke="#2bff2b" stroke-width="1.2" fill="none"/><path d="M5 10h22M5 14h22M11 6v15M19 6v15" stroke="#0f4d0f" stroke-width=".5"/><rect x="11" y="23" width="10" height="3" fill="#c6c0ac"/><rect x="7" y="26" width="18" height="2.5" rx="1" fill="url(#wkg-beige)" stroke="#7d7866" stroke-width=".6"/>'),
msconfig: S('<rect x="3" y="5" width="22" height="18" rx="1.5" fill="#fff" stroke="#3a5da8"/><rect x="3" y="5" width="22" height="4.5" rx="1.5" fill="url(#wkg-blue)"/><path d="M6 13h4M6 16h6M6 19h5" stroke="#9fb3d8" stroke-width="1.4"/><circle cx="22" cy="21" r="6.5" fill="url(#wkg-grey)" stroke="#555"/><circle cx="22" cy="21" r="2.4" fill="#fff" stroke="#555"/><path d="M22 13.5v3M22 25.5v3M14.5 21h3M26.5 21h3M16.7 15.7l2.1 2.1M25.2 24.2l2.1 2.1M16.7 26.3l2.1-2.1M25.2 17.8l2.1-2.1" stroke="#555" stroke-width="2.2"/>'),
search: S('<path d="M5 3h11l5 5v18H5z" fill="url(#wkg-paper)" stroke="#7f8ea8"/><path d="M8 10h9M8 13h9M8 16h6" stroke="#9fb3d8"/><circle cx="19" cy="18" r="6" fill="#d7ecff" fill-opacity=".8" stroke="#36537e" stroke-width="2"/><path d="M23.4 22.4l5.5 5.5" stroke="#36537e" stroke-width="3.2" stroke-linecap="round"/>'),
run: S('<rect x="3" y="6" width="24" height="18" rx="1.5" fill="#fff" stroke="#3a5da8"/><rect x="3" y="6" width="24" height="4.5" rx="1.5" fill="url(#wkg-blue)"/><path d="M7 16h12v-3l6 5-6 5v-3H7z" fill="url(#wkg-green)" stroke="#1f6a12" stroke-width=".7"/>'),
help: S('<circle cx="16" cy="16" r="12.5" fill="url(#wkg-ball)" stroke="#173f9a" stroke-width=".8"/><path d="M12 12.3c0-2.5 1.9-4 4.2-4s4 1.4 4 3.5c0 3.2-3.8 3.1-3.8 6.4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="16.4" cy="22.8" r="1.7" fill="#fff"/>'),
power: S('<rect x="2" y="2" width="28" height="28" rx="5" fill="url(#wkg-red)" stroke="#8a1a05"/><path d="M16 7v9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M10.5 10.5a8 8 0 1 0 11 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'),
restart: S('<rect x="2" y="2" width="28" height="28" rx="5" fill="url(#wkg-green)" stroke="#1d6510"/><path d="M22.5 11.5a8 8 0 1 0 1.2 7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 8.5l6.5 1.5-1.5 6.2z" fill="#fff"/>'),
standby: S('<rect x="2" y="2" width="28" height="28" rx="5" fill="url(#wkg-gold)" stroke="#8a6000"/><path d="M19.5 8a8.5 8.5 0 1 0 4.5 13.5A7 7 0 0 1 19.5 8z" fill="#fff"/>'),
logoff: S('<rect x="2" y="2" width="28" height="28" rx="5" fill="url(#wkg-gold)" stroke="#8a6000"/><path d="M13 8H8v16h5" stroke="#fff" stroke-width="2.6" fill="none"/><path d="M14 16h12M21.5 11.5L26 16l-4.5 4.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),
lock: S('<rect x="6" y="14" width="20" height="15" rx="2" fill="url(#wkg-gold)" stroke="#8a6000"/><path d="M10.5 14V10a5.5 5.5 0 0 1 11 0v4" stroke="#7c7f88" stroke-width="3.2" fill="none"/><circle cx="16" cy="20.5" r="2" fill="#6a4a00"/><path d="M16 21.5v3.5" stroke="#6a4a00" stroke-width="1.8"/>'),
key: S('<circle cx="10" cy="16" r="6.5" fill="url(#wkg-gold)" stroke="#8a6000"/><circle cx="8.5" cy="16" r="2" fill="#fff"/><path d="M16 15h13v3h-2v3h-3v-3h-2v2h-3v-2h-3z" fill="url(#wkg-gold)" stroke="#8a6000" stroke-width=".8"/>'),
user: S('<rect x="2" y="2" width="28" height="28" rx="4" fill="url(#wkg-scr)"/><circle cx="16" cy="12" r="5.5" fill="#f2d3b1"/><path d="M5.5 30c1-7 5.5-10 10.5-10s9.5 3 10.5 10z" fill="#e8eef9"/>'),
net: S('<rect x="2" y="9" width="15" height="11" rx="1" fill="url(#wkg-beige)" stroke="#555" stroke-width=".9"/><rect x="3.6" y="10.6" width="11.8" height="7.8" fill="url(#wkg-scr)"/><rect x="14" y="4" width="15" height="11" rx="1" fill="url(#wkg-beige)" stroke="#555" stroke-width=".9"/><rect x="15.6" y="5.6" width="11.8" height="7.8" fill="url(#wkg-scr)"/><path d="M7 20v4h14v-9" stroke="#555" stroke-width="1.2" fill="none"/>'),
netoff: S('<rect x="2" y="9" width="15" height="11" rx="1" fill="url(#wkg-beige)" stroke="#555" stroke-width=".9"/><rect x="3.6" y="10.6" width="11.8" height="7.8" fill="#556"/><rect x="14" y="4" width="15" height="11" rx="1" fill="url(#wkg-beige)" stroke="#555" stroke-width=".9"/><rect x="15.6" y="5.6" width="11.8" height="7.8" fill="#556"/><circle cx="23" cy="23" r="7" fill="url(#wkg-rball)" stroke="#fff"/><path d="M20 20l6 6M26 20l-6 6" stroke="#fff" stroke-width="2"/>'),
vol: S('<path d="M4 12h6l8-6.5v21L10 20H4z" fill="url(#wkg-grey)" stroke="#444" stroke-width=".9"/><path d="M21.5 11.5a6.5 6.5 0 0 1 0 9M24.5 8.5a11 11 0 0 1 0 15" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'),
volx: S('<path d="M4 12h6l8-6.5v21L10 20H4z" fill="url(#wkg-grey)" stroke="#444" stroke-width=".9"/><circle cx="24" cy="21" r="6.3" fill="none" stroke="#e5301b" stroke-width="2.4"/><path d="M19.6 25.4l8.8-8.8" stroke="#e5301b" stroke-width="2.4"/>'),
bulb: S('<path d="M16 3a9 9 0 0 0-5.2 16.3c1 .8 1.7 2 1.7 3.2v1h7v-1c0-1.2.7-2.4 1.7-3.2A9 9 0 0 0 16 3z" fill="url(#wkg-bulb)" stroke="#a37a00"/><path d="M12.5 24.5h7v2h-7zM13 27h6l-1 2h-4z" fill="url(#wkg-grey)" stroke="#666" stroke-width=".7"/><path d="M13.5 18.5l2.5-5 2.5 5" stroke="#c98a00" stroke-width="1" fill="none"/>'),
cam: S('<circle cx="16" cy="13" r="9" fill="url(#wkg-grey)" stroke="#555"/><circle cx="16" cy="13" r="5" fill="#223"/><circle cx="16" cy="13" r="2.4" fill="#3b5ba5"/><circle cx="14.8" cy="11.8" r=".9" fill="#fff"/><path d="M11 22l-3 6h16l-3-6" fill="url(#wkg-grey)" stroke="#555"/>'),
camon: S('<circle cx="16" cy="13" r="9" fill="url(#wkg-grey)" stroke="#555"/><circle cx="16" cy="13" r="5" fill="#223"/><circle cx="16" cy="13" r="2.4" fill="#3b5ba5"/><circle cx="14.8" cy="11.8" r=".9" fill="#fff"/><path d="M11 22l-3 6h16l-3-6" fill="url(#wkg-grey)" stroke="#555"/><circle cx="24.5" cy="5.5" r="3.6" fill="#ff2a1a" stroke="#fff" stroke-width="1"/>'),
recall: S('<path d="M4 6h24a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14l-6 5v-5H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff" stroke="#6b7fa8"/><path d="M7 11h18M7 15h13" stroke="#9aa8c8" stroke-width="1.4"/>'),
star: S('<path d="M16 3l3.9 8.2 9 1.1-6.6 6.2 1.7 8.9L16 23l-8 4.4 1.7-8.9-6.6-6.2 9-1.1z" fill="url(#wkg-gold)" stroke="#a37000" stroke-linejoin="round"/>'),
history: S('<circle cx="17" cy="16" r="11" fill="#fff" stroke="#2b7a2b" stroke-width="1.6"/><path d="M17 8.5V16l5 3" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 9l4 6 4-5z" fill="#2fa22f"/>'),
home: S('<path d="M16 4L3 15h4v12h7v-8h4v8h7V15h4z" fill="url(#wkg-paper)" stroke="#555" stroke-linejoin="round"/><path d="M16 4L3 15h3.2L16 6.6 25.8 15H29z" fill="#d34a2a"/>'),
refresh: S('<path d="M24.5 11.5A9.5 9.5 0 1 0 25.5 20" stroke="#2f9b2f" stroke-width="3.2" fill="none"/><path d="M19 4.5l8.5 2-2 8.5z" fill="#2f9b2f"/><path d="M7.5 20.5A9.5 9.5 0 0 0 25.5 20" stroke="#2f62c8" stroke-width="3.2" fill="none"/>'),
stop: S('<path d="M11 3h10l8 8v10l-8 8H11l-8-8V11z" fill="url(#wkg-red)" stroke="#7a1500"/><path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="2.6"/>'),
back: S('<circle cx="16" cy="16" r="13" fill="url(#wkg-gball)" stroke="#1d6a10"/><path d="M18 9l-7 7 7 7M11 16h11" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
fwd: S('<circle cx="16" cy="16" r="13" fill="url(#wkg-gball)" stroke="#1d6a10"/><path d="M14 9l7 7-7 7M21 16H10" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
up: S('<path d="M2.5 7a1.5 1.5 0 0 1 1.5-1.5h7.6l2.4 2.8H28a1.5 1.5 0 0 1 1.5 1.5V26h-27z" fill="url(#wkg-fold)" stroke="#b07d10" stroke-width=".8"/><path d="M16 11l6 6h-3.6v6h-4.8v-6H10z" fill="url(#wkg-green)" stroke="#1d6510" stroke-width=".8"/>'),
views: S('<rect x="4" y="4" width="10" height="10" fill="url(#wkg-blue)"/><rect x="18" y="4" width="10" height="10" fill="url(#wkg-gold)"/><rect x="4" y="18" width="10" height="10" fill="url(#wkg-green)"/><rect x="18" y="18" width="10" height="10" fill="url(#wkg-red)"/>'),
folders: S('<path d="M4 5v20h6M4 12h6" stroke="#888" fill="none" stroke-dasharray="1.5 1"/><path d="M10 8h6l1.5 2H28v7H10z" fill="url(#wkg-fold)" stroke="#b9851a" stroke-width=".8"/><path d="M10 21h6l1.5 2H28v6H10z" fill="url(#wkg-fold)" stroke="#b9851a" stroke-width=".8"/>'),
go: S('<rect x="2" y="2" width="28" height="28" rx="4" fill="url(#wkg-green)" stroke="#1d6510"/><path d="M8 16h13M16 9l7 7-7 7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
print: S('<rect x="9" y="3" width="14" height="10" fill="#fff" stroke="#777"/><rect x="3" y="11" width="26" height="12" rx="2" fill="url(#wkg-grey)" stroke="#555"/><rect x="8" y="19" width="16" height="10" fill="#fff" stroke="#777"/><path d="M11 23h10M11 26h7" stroke="#aaa"/>'),
sendfile: S('<path d="M2.5 7a1.5 1.5 0 0 1 1.5-1.5h7.6l2.4 2.8H28a1.5 1.5 0 0 1 1.5 1.5V26h-27z" fill="url(#wkg-fold)" stroke="#b07d10" stroke-width=".8"/><path d="M10 19h8v-4l7 6-7 6v-4h-8z" fill="url(#wkg-blue)" stroke="#123d9c" stroke-width=".8"/>'),
smile: S('<circle cx="16" cy="16" r="12.5" fill="url(#wkg-bulb)" stroke="#a37a00"/><circle cx="11.5" cy="13" r="1.8" fill="#333"/><circle cx="20.5" cy="13" r="1.8" fill="#333"/><path d="M10 19c3 4 9 4 12 0" stroke="#333" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),
font: S('<path d="M5 27L13 5h3l8 22h-4l-2-6H10.5l-2 6zm6.7-9.5h5.6L14.5 9z" fill="#1c3fae"/><path d="M20 27h8" stroke="#e5301b" stroke-width="3"/>'),
sound: S('<path d="M4 12h6l8-6.5v21L10 20H4z" fill="url(#wkg-grey)" stroke="#444" stroke-width=".9"/><path d="M21.5 11.5a6.5 6.5 0 0 1 0 9M24.5 8.5a11 11 0 0 1 0 15" stroke="#2f62c8" stroke-width="2" fill="none" stroke-linecap="round"/>'),
display: S('<rect x="3" y="4" width="26" height="18" rx="1.5" fill="url(#wkg-beige)" stroke="#7d7866"/><rect x="5" y="6" width="22" height="14" fill="url(#wkg-scr)"/><path d="M5 17l7-6 5 4 4-3 6 5v3H5z" fill="#3f8a2f"/><rect x="11" y="22" width="10" height="3" fill="#c6c0ac"/><rect x="7" y="25" width="18" height="3" rx="1" fill="url(#wkg-beige)" stroke="#7d7866" stroke-width=".6"/>'),
access: S('<circle cx="16" cy="16" r="13" fill="url(#wkg-ball)" stroke="#173f9a" stroke-width=".8"/><circle cx="16" cy="8.5" r="2.3" fill="#fff"/><path d="M8.5 12.5l7.5 1.6 7.5-1.6M16 14v5.5l-4 7M16 19.5l4 7" stroke="#fff" stroke-width="2.3" fill="none" stroke-linecap="round"/>'),
ai: S('<rect x="4" y="7" width="24" height="18" rx="5" fill="url(#wkg-blue)" stroke="#173f9a"/><circle cx="11.5" cy="15" r="2.6" fill="#fff"/><circle cx="20.5" cy="15" r="2.6" fill="#fff"/><path d="M12 20.5h8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M16 7V3.5" stroke="#173f9a" stroke-width="1.6"/><circle cx="16" cy="3" r="1.8" fill="url(#wkg-gold)"/>'),
reset: S('<rect x="3" y="3" width="26" height="26" rx="3" fill="url(#wkg-paper)" stroke="#7f8ea8"/><path d="M22.5 11.5a8 8 0 1 0 1.2 7" stroke="#d34a2a" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M18 8.5l6.5 1.5-1.5 6.2z" fill="#d34a2a"/>'),
users: S('<circle cx="11" cy="11" r="4.5" fill="#f2d3b1" stroke="#9a7a5a" stroke-width=".6"/><path d="M2.5 27c.6-6 4.2-9 8.5-9s7.9 3 8.5 9z" fill="url(#wkg-blue)"/><circle cx="22" cy="12" r="4" fill="#f2d3b1" stroke="#9a7a5a" stroke-width=".6"/><path d="M15.5 27c.5-5 3.2-7.8 6.5-7.8s6.5 2.8 7 7.8z" fill="url(#wkg-green)"/>'),
desktop: S('<rect x="3" y="5" width="26" height="18" rx="1.5" fill="url(#wkg-beige)" stroke="#7d7866"/><rect x="5" y="7" width="22" height="14" fill="url(#wkg-scr)"/><rect x="7" y="9" width="4" height="3" fill="#fff"/><rect x="7" y="14" width="4" height="3" fill="#fff"/><rect x="5" y="19" width="22" height="2" fill="#2a54c8"/><rect x="5" y="19" width="4" height="2" fill="#3fae2a"/><rect x="11" y="23" width="10" height="3" fill="#c6c0ac"/>'),
calc: S('<rect x="6" y="3" width="20" height="26" rx="2" fill="url(#wkg-grey)" stroke="#555"/><rect x="9" y="6" width="14" height="5" fill="#cfe8c9" stroke="#555" stroke-width=".6"/><path d="M10 15h3v3h-3zM15 15h3v3h-3zM20 15h2v3h-2zM10 20h3v3h-3zM15 20h3v3h-3zM20 20h2v6h-2zM10 25h8v2h-8z" fill="#4a5568"/>'),
/* 对话框大图标 */
dinfo: S('<circle cx="16" cy="16" r="14" fill="url(#wkg-ball)" stroke="#fff" stroke-width="1.2"/><circle cx="16" cy="8.6" r="2.4" fill="#fff"/><path d="M13 13h4.6v10.4H20v2.2h-7v-2.2h2V15.2h-2z" fill="#fff"/>'),
dwarn: S('<path d="M16 2.5L30.5 28H1.5z" fill="url(#wkg-gold)" stroke="#8a6000" stroke-linejoin="round"/><path d="M14.5 10h3l-.6 10h-1.8z" fill="#222"/><circle cx="16" cy="23.6" r="1.8" fill="#222"/>'),
derr: S('<circle cx="16" cy="16" r="14" fill="url(#wkg-rball)" stroke="#fff" stroke-width="1.2"/><path d="M10.5 10.5l11 11M21.5 10.5l-11 11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>'),
dq: S('<circle cx="16" cy="16" r="14" fill="url(#wkg-ball)" stroke="#fff" stroke-width="1.2"/><path d="M11.8 12.3c0-2.7 2-4.3 4.4-4.3s4.2 1.5 4.2 3.7c0 3.4-4 3.3-4 6.8" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="16.4" cy="23.5" r="1.8" fill="#fff"/>'),
dlock: S('<rect x="6" y="14" width="20" height="15" rx="2" fill="url(#wkg-gold)" stroke="#8a6000"/><path d="M10.5 14V10a5.5 5.5 0 0 1 11 0v4" stroke="#7c7f88" stroke-width="3.2" fill="none"/><circle cx="16" cy="20.5" r="2" fill="#6a4a00"/><path d="M16 21.5v3.5" stroke="#6a4a00" stroke-width="1.8"/>'),
/* 登录头像（默认） */
pic1: S('<rect width="48" height="48" fill="#6ea6e6"/><circle cx="24" cy="44" r="20" fill="#2f7a2f"/><path d="M0 40c10-6 20-5 30 0s14 3 18 1v7H0z" fill="#58b14a"/><circle cx="36" cy="12" r="6" fill="#ffe27a"/><path d="M8 14c3-2 7-2 10 0M14 20c3-2 6-2 8 0" stroke="#fff" stroke-width="2" fill="none"/>', '0 0 48 48'),
pic2: S('<rect width="48" height="48" fill="#f3a940"/><circle cx="24" cy="26" r="12" fill="#ffe14d" stroke="#c48a00"/><circle cx="20" cy="22" r="1.8" fill="#333"/><circle cx="29" cy="22" r="1.8" fill="#333"/><path d="M30 26l9 1-8 4z" fill="#f2702a"/><path d="M14 36c6 6 16 6 22 0" stroke="#c48a00" stroke-width="1.5" fill="none"/>', '0 0 48 48'),
pic3: S('<rect width="48" height="48" fill="#1e2a44"/><circle cx="24" cy="20" r="8" fill="#c9d4e8"/><path d="M8 48c2-12 8-17 16-17s14 5 16 17z" fill="#c9d4e8"/>', '0 0 48 48')
};
WK.IC = IC;

/* 取图标：名称 → svg；已是 svg/img 字符串则原样；像图片路径则包成 <img> */
WK.icon = (name, fallback = 'unknown') => {
  if (!name) return IC[fallback] || '';
  if (typeof name !== 'string') return IC[fallback] || '';
  if (IC[name]) return IC[name];
  const t = name.trim();
  if (t.startsWith('<')) return t;
  if (/\.(png|jpe?g|gif|svg|webp|bmp)(\?|$)/i.test(t) || /^data:image\//.test(t)) return `<img src="${t.replace(/"/g, '&quot;')}" alt="">`;
  return IC[fallback] || '';
};
})();

/* ===== src/10-core.js ===== */
/* =====================================================================
   10-core.js：工具、状态与存档、时间、旗标/触发器/事件、窗口管理、
   对话框、气泡、右键菜单、字幕、提示、开机/登录/桌面/开始菜单/托盘、结局
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK = window.WK || {};
WK.version = '1.0.0';

/* ---------------- 小工具 ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const RM = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
const narrow = () => innerWidth < 760;
const coarse = () => { try { return matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } };
// 口令归一化：全角转半角、去空白、忽略大小写
const normPw = s => String(s ?? '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const hash = str => { let x = 2166136261; for (const c of String(str)) x = Math.imul(x ^ c.codePointAt(0), 16777619); return x >>> 0; };
const p2 = n => String(n).padStart(2, '0');
const clone = o => JSON.parse(JSON.stringify(o));
const call = (fn, ...a) => { try { return fn && fn(...a); } catch (e) { console.error('[WinKit]', e); } };
/* 长按（手机右键菜单） */
const longPress = (el, fn, ms = 520) => {
  let t = 0, sx = 0, sy = 0;
  el.addEventListener('touchstart', e => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; clearTimeout(t); t = setTimeout(() => { el._lp = Date.now(); fn({clientX: sx, clientY: sy, target: e.target, preventDefault() {}}); }, ms); }, {passive: true});
  const stop = () => clearTimeout(t);
  el.addEventListener('touchmove', e => { const p = e.touches[0]; if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) stop(); }, {passive: true});
  el.addEventListener('touchend', e => { stop(); if (el._lp && Date.now() - el._lp < 700) { e.preventDefault(); } }, {passive: false});
  el.addEventListener('touchcancel', stop);
};
WK.u = {$, $$, h, esc, sleep, RM, narrow, coarse, normPw, hash, p2, clone, call, longPress};
WK.RM = RM;

/* ---------------- 注册表（WK.def* 写进来，WK.start 时组装） ---------------- */
const hooks = WK._hooks = WK._hooks || {rebuild: [], afterDesk: [], tray: []};
const hook = (n, a) => { for (const f of hooks[n]) call(f, a); };
const R = WK._R = WK._R || {fs: [], sites: {}, search: {}, mails: [], ims: [], chats: {}};
WK.apps = WK.apps || {};
WK.defApp = (name, fn) => { WK.apps[name] = fn; };
WK.defFS = root => { R.fs.push(root); if (WK._started) WK._buildFS && WK._buildFS(); };
let G = WK.GAME = WK.GAME || {};

/* ---------------- 主题与界面文字 ----------------
   WK.modern：GAME.theme === 'modern'（现代皮肤，见 80-modern.js / winkit-modern.css）。
   WK.L(key)：界面上的名字。GAME.labels[key] > 现代皮肤默认值 > 旧文字（没配置时旧游戏一个字都不变）。
   WK.L(key, old, base)：派生文字——配置了 labels[base] 或现代皮肤时用 L(base)，否则用 old。 */
const LBL = {os: '视窗XP', pc: '我的电脑', bin: '回收站', im: '嘟嘟', mail: '信使', browser: 'Internet Explorer', ctrl: '控制面板', notepad: '记事本', viewer: 'Windows 图片和传真查看器', start: '开始', evidence: '证据夹', docs: '我的文档', word: 'Microsoft Word', excel: 'Microsoft Excel'};
const LBL_M = {os: '视窗 11', pc: '此电脑', bin: '回收站', im: '微言', mail: '邮件', browser: '极光浏览器', ctrl: '设置', notepad: '记事本', viewer: '照片', start: '开始', evidence: '证据夹', docs: '文档', word: 'Word', excel: 'Excel'};
WK.L = (k, old, base) => {
  const l = G.labels || {};
  if (l[k] != null) return String(l[k]);
  if (base) return (l[base] != null || WK.modern) ? WK.L(base) : old;
  if (WK.modern && LBL_M[k] != null) return LBL_M[k];
  return LBL[k] != null ? LBL[k] : (old != null ? old : k);
};
/* MX(旧文字, 现代文字)；MOD()：现代皮肤的替代渲染函数表（不是现代皮肤时为 null） */
const MX = WK._mx = (old, mod) => WK.modern ? mod : old;
const MOD = () => (WK.modern && WK._modern) || null;
/* 各程序画完界面后调用：WK._skin('explorer', w, ctx)。旧皮肤下什么也不做。 */
WK._skin = (name, w, a) => { const m = MOD(); if (m && m.skin && m.skin[name]) call(m.skin[name], w, a); };

/* ---------------- 状态 ---------------- */
const fresh = () => ({v: 1, phase: 'intro', f: {}, read: {}, ev: {}, notes: '', vars: {}, ends: {}, hint: {}, set: {snd: 1, crt: WK.modern ? 0 : 1, ai: 1, sub: 1}, play: 0, t: 0});
let S = fresh();
Object.defineProperty(WK, 'S', {get: () => S, set: v => { S = v; }, configurable: true});
WK._fresh = fresh;

/* ---------------- 存档：localStorage + 云端 db，取 t 较新 ---------------- */
let KEY = 'winkit-save', memSave = null, localOK = true, DB = null, UID = null;
let cloudT = 0, cloudBusy = false, cloudAgain = false, localT = 0, lastCloud = 0;
const store = (() => { try { const k = '__wk_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { try { sessionStorage.setItem('__wk_t', '1'); return sessionStorage; } catch (e2) { return null; } } })();
const writeLocal = () => {
  if (!S) return;
  let js; try { js = JSON.stringify(S); } catch (e) { console.error('[WinKit] 存档序列化失败', e); return; }
  memSave = js;
  if (store && localOK) { try { store.setItem(KEY, js); } catch (e) { localOK = false; } }
};
const readLocal = () => { try { const v = store ? store.getItem(KEY) : memSave; return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const cloudRef = () => { try { return DB && UID ? DB.doc('data/users/' + UID + '/save') : null; } catch (e) { return null; } };
const cloudSave = async () => {
  const r = cloudRef(); if (!r) return;
  if (cloudBusy) { cloudAgain = true; return; }
  cloudBusy = true; lastCloud = Date.now();
  try { await r.set({s: JSON.stringify(S), t: S.t}); WK.cloudOK = true; } catch (e) { WK.cloudOK = false; }
  cloudBusy = false; if (cloudAgain) { cloudAgain = false; cloudSave(); }
};
/* 写入节流：本机 0.25 秒内合并一次，云端 1.5 秒节流；now=true 立即写 */
const save = (now) => {
  if (!S) return;
  S.t = Date.now();
  clearTimeout(localT);
  if (now) writeLocal(); else localT = setTimeout(writeLocal, 250);
  if (now) { clearTimeout(cloudT); cloudT = 0; cloudSave(); }
  else if (!cloudT) { const wait = Math.max(50, 1500 - (Date.now() - lastCloud)); cloudT = setTimeout(() => { cloudT = 0; cloudSave(); }, wait); }
};
const flush = () => { if (!S) return; tickPlay(); S.t = Date.now(); clearTimeout(localT); writeLocal(); clearTimeout(cloudT); cloudT = 0; cloudSave(); };
WK.save = save;
addEventListener('pagehide', flush);
addEventListener('beforeunload', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else lastPerf = performance.now(); });

const withTimeout = (p, ms) => Promise.race([p, sleep(ms).then(() => { throw new Error('timeout'); })]);
const loadAll = async () => {
  const local = readLocal(); let cloud = null;
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      await withTimeout((async () => {
        DB = await window.claude.use('db');
        const U = await window.claude.use('user');
        UID = U ? (typeof U.id === 'function' ? await U.id() : U.id) : null;
        const r = cloudRef();
        if (r) { const d = await r.get(); const v = d && (d.data ? (typeof d.data === 'function' ? d.data() : d.data) : d); if (v && v.s) cloud = JSON.parse(v.s); }
      })(), 6000);
    }
  } catch (e) { /* 云端不可用：只用本机 */ }
  const pick = [local, cloud].filter(x => x && x.v === 1).sort((a, b) => (b.t || 0) - (a.t || 0))[0];
  S = Object.assign(fresh(), pick ? clone(pick) : {});
  for (const k of ['f', 'read', 'ev', 'vars', 'ends', 'hint']) if (!S[k] || typeof S[k] !== 'object') S[k] = {};
  S.set = Object.assign(fresh().set, S.set || {});
  WK.cloudOK = !!cloud || !!DB;
};
/* 其它能力：Claude 采样、朗读 */
WK.sample = null; WK.tts = null;
const loadCaps = async () => {
  try { if (window.claude && window.claude.use) { WK.sample = await withTimeout(window.claude.use('sample'), 6000).catch(() => null); } } catch (e) {}
  try { if (window.claude && window.claude.use) { WK.tts = await withTimeout(window.claude.use('tts'), 6000).catch(() => null); } } catch (e) {}
};
WK.ask_ai = async (prompt, o = {}) => {
  if (!WK.sample) return null;
  try { const r = await withTimeout(WK.sample(prompt, Object.assign({modelTier: 'default', cache: false}, o)), o.timeout || 25000); return ((r && (r.text ?? r)) || '').toString().trim() || null; } catch (e) { return null; }
};
WK.speak = async (text, o = {}) => { if (!WK.tts || !S.set.snd) return false; try { await WK.tts.speak(text, Object.assign({language: 'zh-CN'}, o)); return true; } catch (e) { return false; } };

/* ---------------- 时间 ---------------- */
const parseDT = s => { const m = String(s || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/); return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) : null; };
WK.parseDT = parseDT;
let T0 = Date.now(), SPEED = 1, lastPerf = performance.now();
const tickPlay = () => {
  const n = performance.now(), d = n - lastPerf; lastPerf = n;
  if (S && S.phase === 'desk' && !document.hidden && d > 0 && d < 60000) S.play = (S.play || 0) + d;
};
WK.now = () => new Date(T0 + (S.play || 0) * SPEED);
WK.fmt = (d, sec) => { d = d || WK.now(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}${sec ? ':' + p2(d.getSeconds()) : ''}`; };
WK.hm = d => { d = d || WK.now(); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; };
WK.nowStr = () => WK.fmt(WK.now());

/* ---------------- 事件 / 旗标 / 触发器 ---------------- */
const evs = {};
WK.on = (e, fn) => { (evs[e] = evs[e] || []).push(fn); };
const emit = WK.emit = (e, a) => { for (const f of (evs[e] || []).slice()) call(f, a, WK); };
/* 界面刷新：状态变化后 50ms 合并刷新一次所有打开的窗口/桌面 */
const refreshers = new Set(); let refT = 0;
WK.onChange = fn => { refreshers.add(fn); return () => refreshers.delete(fn); };
WK.changed = () => { clearTimeout(refT); refT = setTimeout(() => { for (const f of Array.from(refreshers)) call(f); }, 50); };

let deskReady = false;
const whenRules = [], whenPending = new Set();
WK._whenRules = whenRules;   /* 给 70-plot.js 的自检用（只读） */
WK.when = (id, cond, fn, o = {}) => { whenRules.push({id, cond, fn, o: o || {}}); if (deskReady) setTimeout(runWhen, 0); };
let whenBusy = false, whenAgain = false, whenGen = 0;
const runWhen = WK.runWhen = () => {
  if (!deskReady || !S) return;
  if (whenBusy) { whenAgain = true; return; }
  whenBusy = true;
  try {
    for (const r of whenRules) {
      const k = '@' + r.id;
      if (S.f[k] || whenPending.has(r.id)) continue;
      let ok = false; try { ok = !!r.cond(S, WK); } catch (e) { ok = false; }
      if (!ok) continue;
      const gen = whenGen;
      const go = () => { if (gen !== whenGen) return; whenPending.delete(r.id); if (S.f[k]) return; S.f[k] = 1; save(); call(r.fn, WK); WK.changed(); };
      if (r.o.delay) { whenPending.add(r.id); setTimeout(go, r.o.delay); } else go();
    }
  } finally { whenBusy = false; }
  if (whenAgain) { whenAgain = false; setTimeout(runWhen, 0); }
};
const atRules = [];
WK.at = (hm, fn) => { const n = atRules.filter(r => r.hm === hm).length; atRules.push({hm, fn, key: '@at:' + hm + (n ? '#' + n : '')}); };
const atTarget = hm => {
  const full = parseDT(hm); if (full && /\d{4}-/.test(hm)) return full.getTime();
  const [H, M] = String(hm).split(':').map(Number); const d = new Date(T0); d.setHours(H || 0, M || 0, 0, 0);
  if (d.getTime() < T0) d.setDate(d.getDate() + 1);
  return d.getTime();
};
const checkAt = () => {
  if (!deskReady) return;
  const now = WK.now().getTime();
  for (const r of atRules) { if (S.f[r.key]) continue; if (now >= atTarget(r.hm)) { S.f[r.key] = 1; save(); call(r.fn, WK); WK.changed(); } }
};
/* 给回溯（70-plot.js）用的内部接口：
   WK._whenFlush()  作废还在等延时的 WK.when（存档被整体改写以后调用）
   WK._atRearm()    时钟被拨回去以后，把“还没到点”的 WK.at 重新武装，返回重新武装了几条
   WK._clock        游戏内时钟与游玩毫秒（S.play）的换算 */
WK._whenFlush = () => { whenGen++; whenPending.clear(); };
WK._atRearm = () => { const now = WK.now().getTime(); let n = 0; for (const r of atRules) if (S.f[r.key] && now < atTarget(r.hm)) { delete S.f[r.key]; n++; } return n; };
WK._clock = {toPlay: d => Math.max(0, ((d instanceof Date ? d.getTime() : +d) - T0) / SPEED), at: play => new Date(T0 + (play || 0) * SPEED), speed: () => SPEED};
WK.flag = (k, v = 1) => { if (S.f[k] === v) return false; S.f[k] = v; save(); runWhen(); WK.changed(); return true; };
WK.has = k => !!S.f[k];
WK.markRead = id => { if (!id || S.read[id]) return false; S.read[id] = 1; save(); emit('read', id); runWhen(); WK.changed(); return true; };
WK.isRead = id => !!S.read[id];
WK.v = (k, v) => { if (v === undefined) return S.vars[k]; S.vars[k] = v; save(); WK.changed(); return v; };

/* 证据夹 */
WK.addEv = (id, title, src) => {
  if (!id) return false;
  if (S.ev[id]) { WK.balloon(WK.L('evidence'), `“${esc(S.ev[id].title)}”已经在${WK.L('evidence')}里了。`, 3500, null, 'info'); return false; }
  S.ev[id] = {id, title: title || id, src: src || '', at: WK.nowStr()};
  save(); WK.sfx && WK.sfx.unlock && WK.sfx.unlock();
  WK.balloon('已添加到' + WK.L('evidence'), esc(title || id) + (src ? `<br><small>来源：${esc(src)}</small>` : ''), 4500, () => WK.apps.evidence && WK.apps.evidence(), 'evidence');
  emit('ev', id); runWhen(); WK.changed();
  return true;
};
WK.hasEv = id => !!S.ev[id];
WK.delEv = id => { if (!S.ev[id]) return; delete S.ev[id]; save(); WK.changed(); };

/* ---------------- 图层与根节点 ---------------- */
let stage = null;
const ensureRoot = () => {
  stage = $('#wk-stage');
  if (!stage) { stage = h('div'); stage.id = 'wk-stage'; document.body.appendChild(stage); }
  if (!$('.wk-defs')) document.body.insertAdjacentHTML('afterbegin', WK._svgDefs || '');
  if (!$('#wk-fx')) { const fx = h('div'); fx.id = 'wk-fx'; fx.setAttribute('aria-hidden', 'true'); document.body.appendChild(fx); }
  if (!$('#wk-fxl')) { const l = h('div'); l.id = 'wk-fxl'; l.setAttribute('aria-hidden', 'true'); document.body.appendChild(l); }
  document.body.classList.add('wk');
  if (RM) document.body.classList.add('wk-rm');
};
WK.stage = () => stage;
const deskLayer = () => $('.wk-desk') || (() => { let l = $('.wk-float'); if (!l) { l = h('div', 'wk-desk wk-float'); stage.appendChild(l); } return l; })();

/* ---------------- 窗口管理 ---------------- */
const wins = {}; let zTop = 100, winN = 0;
WK.wins = wins;
WK.win = (id, o = {}) => {
  if (wins[id]) { const w = wins[id]; if (w.min) restore(id); focus(id); return w; }
  const layer = deskLayer();
  const LW = layer.clientWidth || innerWidth, LH = layer.clientHeight || innerHeight;
  const el = h('div', 'wk-win ' + (o.cls || ''));
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', o.title || '');
  const canMax = o.resize !== false && o.max !== false, canMin = o.min !== false && !o.modal;
  el.innerHTML = `<div class="wk-tb"><span class="wk-ti">${WK.icon(o.icon || 'app')}</span><span class="wk-tt"></span><span class="wk-tbtn">${canMin ? '<button class="wk-bmin" aria-label="最小化" title="最小化"></button>' : ''}${canMax ? '<button class="wk-bmax" aria-label="最大化" title="最大化"></button>' : ''}<button class="wk-bx" aria-label="关闭" title="关闭"></button></span></div><div class="wk-wb"></div>`;
  el.querySelector('.wk-tt').textContent = o.title || '';
  const W = Math.min(o.w || 640, LW - 8);
  el.style.width = W + 'px';
  if (o.h !== 'auto') el.style.height = Math.min(o.h || 440, LH - 8) + 'px';
  const k = winN++ % 7;
  const H0 = o.h === 'auto' ? 200 : Math.min(o.h || 440, LH - 8);
  // 层叠偏移，但保证整个窗口落在可视区域内
  el.style.left = Math.round(o.x ?? Math.max(2, Math.min(LW - W - 4, (LW - W) / 2 + k * 26 - 70))) + 'px';
  el.style.top = Math.round(o.y ?? Math.max(2, Math.min(LH - H0 - 4, (LH - H0) / 2 + k * 24 - 60))) + 'px';
  layer.appendChild(el);
  const w = wins[id] = {id, el, _n: winN, body: el.querySelector('.wk-wb'), o, min: false, max: false, title: o.title || '', onClose: o.onClose || null, onResize: o.onResize || null};
  w.setTitle = t => { w.title = t; el.querySelector('.wk-tt').textContent = t; el.setAttribute('aria-label', t); if (w.tb) w.tb.querySelector('span').textContent = t; if (w.tb) w.tb.title = t; };
  w.close = () => close(id);
  w.focus = () => focus(id);
  w.setIcon = ic => { el.querySelector('.wk-ti').innerHTML = WK.icon(ic); if (w.tb) w.tb.querySelector('i').innerHTML = WK.icon(ic); };
  if (o.body != null) { if (typeof o.body === 'string') w.body.innerHTML = o.body; else w.body.appendChild(o.body); }
  if (o.modal) el.classList.add('wk-modal');
  /* 拖动 */
  const bar = el.querySelector('.wk-tb');
  bar.addEventListener('pointerdown', ev => {
    if (ev.button !== 0 || ev.target.closest('button') || w.max) return;
    focus(id);
    const sx = ev.clientX, sy = ev.clientY, ox = el.offsetLeft, oy = el.offsetTop, lw = layer.clientWidth, lh = layer.clientHeight, ew = el.offsetWidth;
    try { bar.setPointerCapture(ev.pointerId); } catch (e) {}
    el.classList.add('wk-drag');
    const mv = e => { el.style.left = Math.min(lw - 60, Math.max(-ew + 90, ox + e.clientX - sx)) + 'px'; el.style.top = Math.min(lh - 26, Math.max(0, oy + e.clientY - sy)) + 'px'; };
    const up = () => { el.classList.remove('wk-drag'); bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); };
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
  });
  bar.addEventListener('dblclick', e => { if (!e.target.closest('button') && canMax) toggleMax(id); });
  /* 八向缩放 */
  if (o.resize !== false) {
    for (const d of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
      const rz = h('div', 'wk-rz wk-rz-' + d); el.appendChild(rz);
      rz.addEventListener('pointerdown', ev => {
        if (w.max) return; ev.preventDefault(); ev.stopPropagation(); focus(id);
        const sx = ev.clientX, sy = ev.clientY, ox = el.offsetLeft, oy = el.offsetTop, ow = el.offsetWidth, oh = el.offsetHeight;
        const mw = o.minW || 240, mh = o.minH || 140;
        try { rz.setPointerCapture(ev.pointerId); } catch (e) {}
        const mv = e => {
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (d.includes('e')) el.style.width = Math.max(mw, ow + dx) + 'px';
          if (d.includes('s')) el.style.height = Math.max(mh, oh + dy) + 'px';
          if (d.includes('w')) { const nw = Math.max(mw, ow - dx); el.style.width = nw + 'px'; el.style.left = (ox + ow - nw) + 'px'; }
          if (d.includes('n')) { const nh = Math.max(mh, oh - dy); el.style.height = nh + 'px'; el.style.top = Math.max(0, oy + oh - nh) + 'px'; }
          call(w.onResize);
        };
        const up = () => { rz.removeEventListener('pointermove', mv); rz.removeEventListener('pointerup', up); rz.removeEventListener('pointercancel', up); };
        rz.addEventListener('pointermove', mv); rz.addEventListener('pointerup', up); rz.addEventListener('pointercancel', up);
      });
    }
  }
  el.querySelector('.wk-bx').onclick = () => close(id);
  if (canMin) el.querySelector('.wk-bmin').onclick = () => minimize(id);
  if (canMax) el.querySelector('.wk-bmax').onclick = () => toggleMax(id);
  el.addEventListener('pointerdown', () => focus(id), true);
  /* 任务栏按钮 */
  const tasks = $('.wk-tasks');
  if (tasks && !o.modal && o.task !== false) {
    const tb = h('button', 'wk-tbb', `<i>${WK.icon(o.icon || 'app')}</i><span></span>`);
    tb.querySelector('span').textContent = o.title || ''; tb.title = o.title || '';
    w.tb = tb;
    tb.onclick = () => { if (w.min) restore(id); else if (el.classList.contains('wk-act')) minimize(id); else focus(id); };
    tasks.appendChild(tb);
  }
  if (narrow() && o.resize !== false && o.max !== false) toggleMax(id, true);
  focus(id);
  if (!o.silent) WK.sfx && WK.sfx.open && WK.sfx.open();
  if (!RM && !o.noAnim) { el.classList.add('wk-pop'); setTimeout(() => el.classList.remove('wk-pop'), 200); }
  return w;
};
/* 现代皮肤：模态窗口开着时，在它下面垫一层透明挡板，后面的窗口点不到（点挡板 = 提醒一下那个对话框） */
const modalBd = (top, z) => {
  let bd = $('.wk-modal-bd');
  if (!WK.modern || !top) { if (bd) bd.remove(); return; }
  if (!bd) {
    bd = h('div', 'wk-modal-bd'); bd.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0';
    bd.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      const t = Object.values(wins).filter(x => x.o.modal && !x.min).sort((a, b) => (+b.el.style.zIndex) - (+a.el.style.zIndex))[0]; if (!t) { bd.remove(); return; }
      t.el.classList.remove('wk-attn'); void t.el.offsetWidth; t.el.classList.add('wk-attn'); setTimeout(() => t.el.classList.remove('wk-attn'), 500);
      if (WK.sfx && WK.sfx.ding) WK.sfx.ding();
      modalFocus(t);
    });
    bd.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); });
  }
  if (bd.parentNode !== top.el.parentNode) top.el.parentNode.appendChild(bd);
  bd.style.zIndex = z;
};
const modalFocus = t => { if (t.el.contains(document.activeElement)) return; const b = t.el.querySelector('.wk-wb input:not([type=checkbox]):not([disabled]), .wk-wb .wk-def:not([disabled])') || t.el.querySelector('.wk-wb button:not([disabled])'); if (b) try { b.focus({preventScroll: true}); } catch (e) {} };
const focus = WK.focus = id => {
  const w = wins[id]; if (!w) return;
  if (!w.el.classList.contains('wk-act') || +w.el.style.zIndex !== zTop) w.el.style.zIndex = ++zTop;
  /* 模态对话框永远在最上面；有多个时按打开的先后叠放（后开的在最上面） */
  const ms = Object.values(wins).filter(x => x.o.modal && !x.min).sort((a, b) => a._n - b._n);
  const top = ms[ms.length - 1] || null;
  let bz = 0;
  if (top && !(ms.length === 1 && top === w && !WK.modern)) for (const m of ms) { if (m === top) bz = ++zTop; m.el.style.zIndex = ++zTop; }
  const act = WK.modern && top ? top.id : id;
  for (const k in wins) { const x = wins[k]; const on = k === act; x.el.classList.toggle('wk-act', on); x.tb && x.tb.classList.toggle('wk-act', on); if (on && x.tb) x.tb.classList.remove('wk-flash'); }
  modalBd(top, bz);
  if (WK.modern && top && top !== w) modalFocus(top);
};
const close = WK.close = id => {
  const w = wins[id]; if (!w) return;
  delete wins[id];
  call(w.onClose); call(w._cleanup);
  w.el.remove(); w.tb && w.tb.remove();
  if (!w.o.silent) WK.sfx && WK.sfx.close && WK.sfx.close();
  const rest = Object.values(wins).filter(x => !x.min).sort((a, b) => (+b.el.style.zIndex) - (+a.el.style.zIndex));
  if (rest[0]) focus(rest[0].id); else modalBd(null);
};
const minimize = WK.minimize = id => { const w = wins[id]; if (!w) return; w.min = true; w.el.style.display = 'none'; w.el.classList.remove('wk-act'); w.tb && w.tb.classList.remove('wk-act'); };
const restore = WK.restore = id => { const w = wins[id]; if (!w) return; w.min = false; w.el.style.display = ''; focus(id); };
const toggleMax = WK.toggleMax = (id, force) => {
  const w = wins[id]; if (!w || w.o.resize === false) return;
  w.max = force != null ? !!force : !w.max;
  w.el.classList.toggle('wk-max', w.max);
  const b = w.el.querySelector('.wk-bmax'); if (b) { b.classList.toggle('wk-res', w.max); b.title = w.max ? '向下还原' : '最大化'; }
  setTimeout(() => call(w.onResize), 30);
};
WK.flashTask = id => { const w = wins[id]; if (!w || !w.tb || w.el.classList.contains('wk-act')) return; w.tb.classList.remove('wk-flash'); void w.tb.offsetWidth; w.tb.classList.add('wk-flash'); };
WK.closeAll = () => { for (const k of Object.keys(wins)) { const w = wins[k]; delete wins[k]; call(w.onClose); call(w._cleanup); w.el.remove(); w.tb && w.tb.remove(); } modalBd(null); };

/* ---------------- 对话框 ---------------- */
const dlgIcon = i => ({info: 'dinfo', warn: 'dwarn', err: 'derr', q: 'dq', lock: 'dlock'}[i] || i);
let dlgN = 0;
WK.msg = (title, html, icon = 'info', btns = ['确定']) => new Promise(res => {
  const id = 'wk-dlg' + (++dlgN);
  const body = h('div', 'wk-dlg', `<div class="wk-dlg-m"><div class="wk-dlg-i">${WK.icon(dlgIcon(icon), 'dinfo')}</div><div class="wk-dlg-t">${html}</div></div><div class="wk-dlg-b">${btns.map((b, i) => `<button class="wk-btn${i ? '' : ' wk-def'}" data-i="${i}">${esc(b)}</button>`).join('')}</div>`);
  const w = WK.win(id, {title, icon: dlgIcon(icon), w: Math.min(440, innerWidth - 16), h: 'auto', body, resize: false, modal: true, cls: 'wk-dlgwin', silent: true});
  if (icon === 'err' || icon === 'warn') WK.sfx && WK.sfx.err(); else WK.sfx && WK.sfx.ding();
  let done = false;
  const fin = i => { if (done) return; done = true; w.onClose = null; close(id); res(i); };
  body.querySelectorAll('[data-i]').forEach(b => b.onclick = () => fin(+b.dataset.i));
  body.addEventListener('keydown', e => { if (e.key === 'Escape') fin(btns.length > 1 ? btns.length - 1 : 0); });
  w.onClose = () => { if (!done) { done = true; res(btns.length > 1 ? btns.length - 1 : 0); } };
  centerWin(w);
  setTimeout(() => { const b = body.querySelector('.wk-def'); b && b.focus(); }, 30);
});
WK.ask = (title, label, o = {}) => new Promise(res => {
  const id = 'wk-ask' + (++dlgN);
  const body = h('div', 'wk-dlg', `<div class="wk-dlg-m"><div class="wk-dlg-i">${WK.icon(dlgIcon(o.icon || (o.pw ? 'lock' : 'q')))}</div><div class="wk-dlg-t">${label}<input class="wk-inp" type="${o.pw ? 'password' : 'text'}" autocomplete="off" spellcheck="false"><div class="wk-dlg-h" ${o.hint ? '' : 'hidden'}>${o.hint ? '提示：' + o.hint : ''}</div></div></div><div class="wk-dlg-b"><button class="wk-btn wk-def">确定</button><button class="wk-btn">取消</button></div>`);
  const w = WK.win(id, {title, icon: o.pw ? 'lock' : 'dq', w: Math.min(420, innerWidth - 16), h: 'auto', body, resize: false, modal: true, cls: 'wk-dlgwin', silent: true});
  const inp = body.querySelector('input'), [ok, no] = body.querySelectorAll('.wk-dlg-b button');
  if (o.value) inp.value = o.value;
  let done = false;
  const fin = v => { if (done) return; done = true; w.onClose = null; close(id); res(v); };
  ok.onclick = () => fin(inp.value); no.onclick = () => fin(null);
  inp.onkeydown = e => { if (e.key === 'Enter') fin(inp.value); if (e.key === 'Escape') fin(null); };
  w.onClose = () => { if (!done) { done = true; res(null); } };
  centerWin(w); WK.sfx && WK.sfx.ding();
  setTimeout(() => inp.focus(), 40);
});
WK.choose = (title, html, opts = []) => new Promise(res => {
  const id = 'wk-ch' + (++dlgN);
  const body = h('div', 'wk-dlg wk-choose', `<div class="wk-dlg-m"><div class="wk-dlg-i">${WK.icon('dq')}</div><div class="wk-dlg-t">${html}</div></div><div class="wk-ch-l">${opts.map((x, i) => `<button class="wk-ch-o" data-i="${i}"><b>›</b><span>${esc(typeof x === 'string' ? x : x.t)}</span></button>`).join('')}</div>`);
  const w = WK.win(id, {title, icon: 'dq', w: Math.min(460, innerWidth - 16), h: 'auto', body, resize: false, modal: true, cls: 'wk-dlgwin', silent: true});
  let done = false;
  const fin = i => { if (done) return; done = true; w.onClose = null; close(id); res(i); };
  body.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { WK.sfx && WK.sfx.click(); fin(+b.dataset.i); });
  w.onClose = () => { if (!done) { done = true; res(-1); } };
  centerWin(w); WK.sfx && WK.sfx.ding();
});
const centerWin = w => { requestAnimationFrame(() => { const L = deskLayer(); const r = w.el.getBoundingClientRect(); w.el.style.left = Math.max(2, (L.clientWidth - r.width) / 2) + 'px'; w.el.style.top = Math.max(2, (L.clientHeight - r.height) / 2.4) + 'px'; }); };
WK._center = centerWin;
/* 密码比较：去空格、不分大小写 */
WK.pwOK = (v, list) => { const n = normPw(v); return !!n && [].concat(list || []).some(p => normPw(p) === n); };

/* ---------------- 托盘气泡 ---------------- */
let bQueue = [], bBusy = false;
WK.balloon = (title, html, ms = 6000, onClick, icon = 'info') => {
  const b = $('.wk-balloon');
  if (!b) { bQueue.push([title, html, ms, onClick, icon]); return; }
  if (MOD() && MOD().onBalloon) call(MOD().onBalloon, {title, html, ms, onClick, icon});
  b.innerHTML = `<div class="wk-bl-h"><i>${WK.icon(dlgIcon(icon), 'dinfo')}</i><b></b><button class="wk-bl-x" aria-label="关闭">×</button></div><div class="wk-bl-t">${html}</div>`;
  b.querySelector('b').textContent = title;
  b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  b.onclick = e => { b.classList.remove('show'); if (!e.target.closest('.wk-bl-x') && onClick) call(onClick); };
  clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('show'), ms);
  WK.sfx && WK.sfx.balloon && WK.sfx.balloon();
};

/* ---------------- 右键菜单 / 下拉菜单 ---------------- */
let menuEl = null;
const closeMenu = WK.closeMenu = () => { if (menuEl) { menuEl.remove(); menuEl = null; } document.removeEventListener('pointerdown', outMenu, true); };
const outMenu = e => { if (menuEl && !menuEl.contains(e.target)) closeMenu(); };
WK.menu = (x, y, items, o = {}) => {
  closeMenu();
  if (MOD() && MOD().menuItems) items = MOD().menuItems(items, o);
  const m = menuEl = h('div', 'wk-menu' + (o.cls ? ' ' + o.cls : ''));
  m.setAttribute('role', 'menu');
  for (const it of items) {
    if (!it) continue;
    if (it.sep || it === '-') { m.appendChild(h('div', 'wk-msep')); continue; }
    const b = h('button', 'wk-mi' + (it.b ? ' wk-mb' : '') + (it.on ? ' wk-mon' : ''), `<i>${it.ic ? WK.icon(it.ic) : (it.on ? '✓' : '')}</i><span></span>${it.k ? `<em>${esc(it.k)}</em>` : ''}`);
    b.querySelector('span').textContent = it.t; b.setAttribute('role', 'menuitem');
    if (it.dis) b.disabled = true;
    b.onclick = e => { e.stopPropagation(); closeMenu(); call(it.fn); };
    m.appendChild(b);
  }
  document.body.appendChild(m);
  const r = m.getBoundingClientRect();
  m.style.left = Math.max(0, Math.min(x, innerWidth - r.width - 2)) + 'px';
  m.style.top = Math.max(0, (y + r.height > innerHeight - 2) ? y - r.height : y) + 'px';
  setTimeout(() => document.addEventListener('pointerdown', outMenu, true), 0);
  const first = m.querySelector('.wk-mi:not(:disabled)'); first && first.focus({preventScroll: true});
  m.addEventListener('keydown', e => {
    const all = $$('.wk-mi:not(:disabled)', m), i = all.indexOf(document.activeElement);
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'ArrowDown') { e.preventDefault(); (all[i + 1] || all[0]).focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (all[i - 1] || all[all.length - 1]).focus(); }
  });
  return m;
};
WK.menuAt = (el, items, o) => { const r = el.getBoundingClientRect(); return WK.menu(r.left, r.bottom, items, o); };
/* 窗口菜单栏：[['文件(F)', [items]], ...] */
WK.menubar = (box, menus) => {
  box.classList.add('wk-mbar'); box.innerHTML = ''; box._menus = menus;
  for (const [t, items] of menus) {
    const b = h('button', 'wk-mbi'); b.textContent = MOD() && MOD().tx ? MOD().tx(t) : t;
    b.onclick = e => { e.stopPropagation(); const its = typeof items === 'function' ? items() : items; b.classList.add('on'); const m = WK.menuAt(b, its); const obs = new MutationObserver(() => { if (!m.isConnected) { b.classList.remove('on'); obs.disconnect(); } }); obs.observe(document.body, {childList: true}); };
    box.appendChild(b);
  }
  return box;
};
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------------- 字幕（心里话）与回想 ---------------- */
let subQ = Promise.resolve();
WK.sub = (text, ms) => {
  if (!text) return Promise.resolve();
  const list = S.vars.__subs = S.vars.__subs || [];
  if (!list.length || list[list.length - 1].t !== text) { list.push({t: text, at: WK.nowStr()}); save(); }
  ms = ms || Math.min(9000, 2200 + String(text).length * 140);
  subQ = subQ.then(async () => {
    if (!S.set.sub) return;
    let box = $('.wk-sub'); if (!box) { box = h('div', 'wk-sub'); (stage || document.body).appendChild(box); }
    const p = h('div', 'wk-sub-l'); p.textContent = text; box.appendChild(p);
    requestAnimationFrame(() => p.classList.add('show'));
    await sleep(ms);
    p.classList.remove('show'); await sleep(RM ? 50 : 600); p.remove();
  });
  return subQ;
};
WK.apps.recall = () => {
  const w = WK.win('recall', {title: '回想', icon: 'recall', w: 460, h: 440, cls: 'wk-recall'});
  const draw = () => { const L = S.vars.__subs || []; w.body.innerHTML = `<div class="wk-rc-h">${WK.icon('recall')}<div><b>回想</b><small>这些是我一路上想过的事。</small></div></div><div class="wk-rc-l">${L.length ? L.map(x => `<div class="wk-rc-i"><em>${esc(x.at)}</em><p>${esc(x.t)}</p></div>`).join('') : '<p class="wk-empty">（还没有什么值得回想的。）</p>'}</div>`; const l = w.body.querySelector('.wk-rc-l'); l.scrollTop = l.scrollHeight; };
  draw(); const off = WK.onChange(draw); w._cleanup = off; return w;
};

/* ---------------- 提示（想一想） ---------------- */
WK.hint = () => {
  const list = G.hints || [];
  const it = list.find(x => { try { return !x.when || x.when(S, WK); } catch (e) { return false; } });
  const NUM = ['一', '二', '三', '四', '五'];
  /* 看过的提示：之前用过的条目（不含当前），按配置顺序，方便回看 */
  const past = () => {
    const seen = list.filter(x => x !== it && (S.hint[x.id] || 0) > 0);
    if (!seen.length) return '';
    return `<details class="wk-hint-past"><summary>看过的提示（${seen.length}）</summary>${seen.map(x => (x.tiers || []).slice(0, S.hint[x.id]).map((t, i) => `<p class="wk-hint-${i}"><b>${NUM[i] || i + 1}</b>${t}</p>`).join('')).join('<hr>')}</details>`;
  };
  WK.sfx && WK.sfx.click();
  if (!it) return WK.msg('想一想', '现在好像没有卡住的地方。<br>四处看看吧：文件、网页、邮件、聊天记录……' + past(), 'info');
  const show = () => {
    const n = S.hint[it.id] || 0, tiers = it.tiers || [];
    const shown = tiers.slice(0, Math.max(1, n));
    const more = n < tiers.length;
    const html = `<div class="wk-hint">${shown.map((t, i) => `<p class="wk-hint-${i}"><b>${NUM[i] || i + 1}</b>${t}</p>`).join('')}${past()}</div>`;
    return WK.msg('想一想', html, 'info', more && n > 0 ? ['再想想', '好'] : ['好']).then(r => { if (more && n > 0 && r === 0) { S.hint[it.id] = n + 1; save(); show(); } });
  };
  if (!S.hint[it.id]) { S.hint[it.id] = 1; save(); }
  return show();
};

/* ---------------- 打开东西（launch：程序名 / 路径 / 网址） ---------------- */
const isUrl = s => /^(https?:\/\/|www\.)/i.test(s) || /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s) && !/\\/.test(s);
WK.launch = (target, arg) => {
  if (target == null) return;
  if (typeof target === 'function') return call(target, WK);
  if (typeof target === 'object') return WK.openNode ? WK.openNode(target) : null;
  const t = String(target).trim();
  if (WK.apps[t]) return WK.apps[t](arg);
  if (isUrl(t)) return WK.apps.browser && WK.apps.browser(t);
  if (WK.openPath) return WK.openPath(t);
};

/* ---------------- 开机流程 ---------------- */
const logoHTML = () => {
  const L = (G.boot && G.boot.logo) || WK.L('os');
  const m = String(L).match(/^(.*?)([A-Za-z]+)$/);
  return `<div class="wk-logo"><div class="wk-flag"><i></i><i></i><i></i><i></i></div><div class="wk-logo-t"><b>${esc(m ? m[1] : L)}</b>${m ? `<sup>${esc(m[2])}</sup>` : ''}<small>${esc((G.boot && G.boot.edition) || '家庭版')}</small></div></div>`;
};
WK._logoHTML = logoHTML;
const anyKey = () => new Promise(r => { const f = e => { if (e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return; removeEventListener('keydown', f, true); removeEventListener('pointerdown', f, true); r(); }; setTimeout(() => { addEventListener('keydown', f, true); addEventListener('pointerdown', f, true); }, 60); });

/* 全屏打字机：WK.story(lines, {art, btn}) */
WK.story = (lines, o = {}) => new Promise(async res => {
  ensureRoot();
  const ov = h('div', 'wk-story' + (o.art ? ' has-art' : ''), `${o.art ? `<div class="wk-st-art">${/^</.test(o.art.trim()) ? o.art : `<img src="${esc(o.art)}" alt="">`}</div>` : ''}<div class="wk-st-t"></div><div class="wk-st-k">${esc(o.btn || '点击任意处继续')}</div>`);
  document.body.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add('show'));
  const box = ov.querySelector('.wk-st-t'), k = ov.querySelector('.wk-st-k');
  let skip = false;
  const sk = () => { skip = true; };
  ov.addEventListener('pointerdown', sk);
  for (const l of [].concat(lines || [])) {
    const p = h('p'); box.appendChild(p);
    if (l === '') { p.innerHTML = '&nbsp;'; if (!skip) await sleep(320); continue; }
    if (skip || RM) { p.textContent = l; continue; }
    for (const ch of l) { if (skip) { p.textContent = l; break; } p.textContent += ch; if (/\S/.test(ch) && Math.random() < .5) WK.sfx && WK.sfx.type && WK.sfx.type(.35); await sleep(/[，。？！…—]/.test(ch) ? 150 : 42); }
    if (!skip) await sleep(420);
  }
  ov.removeEventListener('pointerdown', sk);
  k.classList.add('on');
  await anyKey();
  WK.sfx && WK.sfx.click();
  ov.classList.remove('show'); await sleep(RM ? 30 : 500); ov.remove();
  res();
});

const setPhase = p => { S.phase = p; save(1); };
/* 开机自检（quick：从待机唤醒） */
WK.boot = async (quick) => {
  if (MOD() && MOD().boot) return MOD().boot(quick);
  deskReady = false; WK.closeAll(); closeMenu();
  setPhase('boot');
  stage.innerHTML = `<div class="wk-bios"><div class="wk-bios-logo">${esc((G.boot && G.boot.biosLogo) || 'Award')}<small>Energy Star Ally</small></div><pre></pre></div>`;
  const pre = stage.querySelector('pre');
  /* 自检阶段按 Del（或点屏幕上那行字）进 BIOS 设置，见 70-plot.js 的 WK.biosSetup */
  let wantSetup = false;
  const delKey = e => { if (e.key === 'Delete' || e.key === 'Del') wantSetup = true; };
  document.addEventListener('keydown', delKey, true);
  pre.addEventListener('click', e => { if (e.target.closest('.wk-bios-del')) wantSetup = true; });
  WK.sfx && WK.sfx.bios();
  const L = quick ? ['Award Modular BIOS v6.00PG', 'Resume from Standby ...', '', 'Press DEL to enter SETUP'] : ((G.boot && G.boot.bios) || ['Award Modular BIOS v6.00PG, An Energy Star Ally', 'Copyright (C) 1984-2007, Award Software, Inc.', '', 'Intel(R) Pentium(R) Dual CPU E2180 @ 2.00GHz', 'Memory Testing : 1048576K OK', '', 'Detecting IDE drives ...', '  Primary Master  : ST3160815AS  160GB', '', 'Press DEL to enter SETUP']);
  for (const l of L) { pre.innerHTML += (/<[a-z]/i.test(l) ? l : esc(l)) + '\n'; WK.sfx && WK.sfx.hdd(); await sleep(RM ? 30 : quick ? 110 : 200 + Math.random() * 120); }
  pre.innerHTML = pre.innerHTML.replace(/Press DEL to enter SETUP/i, '<span class="wk-bios-del" style="cursor:pointer">$&</span>');
  await sleep(RM ? 250 : quick ? 700 : 1100);
  document.removeEventListener('keydown', delKey, true);
  if (wantSetup && WK.biosSetup) { try { await WK.biosSetup(); } catch (e) { console.error(e); } }
  stage.innerHTML = `<div class="wk-xpboot">${logoHTML()}<div class="wk-xb-bar"><span></span><span></span><span></span></div><div class="wk-xb-c">${esc((G.boot && G.boot.copyright) || '版权所有 © 1985-2001')}</div></div>`;
  WK.sfx && WK.sfx.hdd();
  await sleep(RM ? 300 : quick ? 1300 : 3000);
  if (quick && S.vars.__user) return enterDesk(true);
  const lg = (G.boot && G.boot.login) || {};
  if (lg.auto) { S.vars.__user = lg.auto; return enterDesk(false); }
  WK.login();
};
/* 登录界面 */
WK.login = () => {
  if (MOD() && MOD().login) return MOD().login();
  deskReady = false; WK.closeAll();
  S.vars.__user = null; setPhase('login');
  const lg = (G.boot && G.boot.login) || {}, users = lg.users && lg.users.length ? lg.users : [{id: 'user', name: '用户', pw: null}];
  const pic = u => u.pic ? WK.icon(u.pic) : WK.IC.pic1;
  stage.innerHTML = `<div class="wk-login"><div class="wk-lg-top"></div><div class="wk-lg-mid"><div class="wk-lg-l">${logoHTML()}<p>要开始，请单击您的用户名</p></div><div class="wk-lg-sep"></div><div class="wk-lg-r">${users.map((u, i) => `<div class="wk-lg-row"><button class="wk-lg-u" data-i="${i}"><span class="wk-lg-pic">${pic(u)}</span><span class="wk-lg-n"><b>${esc(u.name)}</b>${u.pw ? '<small>输入密码</small>' : ''}</span></button></div>`).join('')}</div></div><div class="wk-lg-bot"><button class="wk-lg-off"><i>${WK.IC.power}</i><span>关闭计算机</span></button><span>登录以后，可以添加或更改帐户。<br>请转到“${esc(WK.L('ctrl'))}”，单击“用户帐户”。</span></div></div>`;
  const rows = $$('.wk-lg-row', stage);
  users.forEach((u, i) => {
    const btn = rows[i].querySelector('.wk-lg-u');
    btn.onclick = () => {
      WK.sfx && WK.sfx.click();
      rows.forEach(r => r.classList.toggle('dim', r !== rows[i]));
      if (!u.pw) { enterDesk(false, u.id); return; }
      $$('.wk-lg-pw', stage).forEach(x => x.remove());
      const pw = h('div', 'wk-lg-pw', `<input type="password" autocomplete="off" spellcheck="false" aria-label="密码"><button class="wk-lg-go" title="登录">${WK.IC.go}</button><button class="wk-lg-q" title="密码提示">?</button><div class="wk-lg-msg"></div>`);
      rows[i].appendChild(pw);
      const inp = pw.querySelector('input'), msg = pw.querySelector('.wk-lg-msg'); let fails = 0;
      const tryPw = () => {
        if (WK.pwOK(inp.value, u.pw)) { WK.sfx && WK.sfx.unlock(); enterDesk(false, u.id); return; }
        fails++; WK.sfx && WK.sfx.err(); inp.value = '';
        msg.innerHTML = `<div class="wk-lg-tip"><b>您忘记密码了吗？</b><br>请确定您键入的密码大小写正确。${u.hint && fails >= 2 ? `<br>密码提示：<b>${esc(u.hint)}</b>` : ''}</div>`;
        pw.classList.remove('wk-shake'); void pw.offsetWidth; pw.classList.add('wk-shake');
      };
      pw.querySelector('.wk-lg-go').onclick = tryPw;
      inp.onkeydown = e => { if (e.key === 'Enter') tryPw(); };
      pw.querySelector('.wk-lg-q').onclick = () => { msg.innerHTML = `<div class="wk-lg-tip">密码提示：<b>${esc(u.hint || '（没有设置密码提示）')}</b></div>`; };
      setTimeout(() => inp.focus(), 30);
    };
  });
  $('.wk-lg-off', stage).onclick = () => WK.shutdown(true);
};
/* 进入桌面 */
const enterDesk = async (resume, user) => {
  if (user) S.vars.__user = user;
  setPhase('desk');
  stage.innerHTML = (MOD() && MOD().shellHTML) ? MOD().shellHTML() : `<div class="wk-screen"><div class="wk-wall"></div><div class="wk-icons" role="list"></div><div class="wk-desk"></div><div class="wk-start" hidden></div><div class="wk-balloon"></div><div class="wk-sub"></div><div class="wk-bar"><button class="wk-sbtn"><i class="wk-flag wk-flag-s"><i></i><i></i><i></i><i></i></i><span>${esc(WK.L('start'))}</span></button><div class="wk-ql"><button class="wk-ql-d" title="显示桌面">${WK.IC.desktop}</button><button class="wk-ql-ie" title="启动 ${esc(WK.L('browser'))} 浏览器">${WK.IC.ie}</button></div><div class="wk-tasks"></div><div class="wk-tray"></div></div></div>`;
  applyWall();
  if (!resume && MOD() && MOD().welcome) await MOD().welcome();
  else if (!resume) {
    const wel = h('div', 'wk-welcome', `<div class="wk-lg-top"></div><div class="wk-wel-m"><b>欢迎</b></div><div class="wk-lg-bot"></div>`);
    stage.appendChild(wel); WK.sfx && WK.sfx.startup();
    await sleep(RM ? 200 : 1900); wel.classList.add('out'); setTimeout(() => wel.remove(), 700);
  }
  $('.wk-sbtn').onclick = e => { e.stopPropagation(); startMenu(); };
  $('.wk-ql-d').onclick = () => { const all = Object.values(wins); const anyOpen = all.some(w => !w.min); all.forEach(w => anyOpen ? minimize(w.id) : restore(w.id)); };
  $('.wk-ql-ie').onclick = () => WK.apps.browser && WK.apps.browser();
  $('.wk-screen').addEventListener('pointerdown', e => { if (!e.target.closest('.wk-start') && !e.target.closest('.wk-sbtn')) hideStart(); });
  WK.renderDesk && WK.renderDesk();
  renderTray();
  if (MOD() && MOD().shellReady) call(MOD().shellReady, !!resume);
  for (const b of bQueue.splice(0)) WK.balloon(...b);
  WK.fx && WK.fx._restore && WK.fx._restore();
  deskReady = true;
  emit('desk', {resume: !!resume});
  hook('afterDesk', resume);
  setTimeout(() => { runWhen(); checkAt(); }, resume ? 300 : 900);
};
WK._enterDesk = enterDesk;
/* 回溯（70-plot.js）用：存档被整体改写以后，关掉所有窗口、按新存档重建文件系统等，再直接回到桌面（不走开机动画）。
   会再发一次 'desk' 事件（resume: true），游戏在那里做的初始化照常执行。 */
WK._reDesk = async () => {
  deskReady = false; WK.closeAll(); closeMenu(); hideStart();
  WK._whenFlush(); bQueue = [];
  $$('.wk-ending,.wk-story,.wk-hinttip').forEach(x => x.remove());
  hook('rebuild');
  await enterDesk(true);
};
WK.deskReady = () => deskReady;
const applyWall = () => {
  const w = $('.wk-wall'); if (!w) return;
  const wp = S.vars.__wall || G.wallpaper;
  if (!wp) { w.className = 'wk-wall wk-wall-def'; w.innerHTML = (MOD() && MOD().wall) ? MOD().wall() : defaultWall(); return; }
  w.className = 'wk-wall'; w.innerHTML = '';
  if (/^\s*</.test(wp)) w.innerHTML = wp;
  else if (/gradient\(|url\(|^#|^rgb/.test(wp)) w.style.background = wp;
  else w.style.background = `#004e98 url("${wp}") center/cover no-repeat`;
};
WK.setWallpaper = wp => { S.vars.__wall = wp; save(); applyWall(); };
/* 默认壁纸：原创的“蓝天绿坡” */
const defaultWall = () => `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="wkw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a63d6"/><stop offset=".55" stop-color="#6ea6ee"/><stop offset="1" stop-color="#bcd8f5"/></linearGradient><linearGradient id="wkw-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc23a"/><stop offset=".5" stop-color="#3f9a1e"/><stop offset="1" stop-color="#256d10"/></linearGradient><radialGradient id="wkw-cl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#wkw-sky)"/><g opacity=".85"><ellipse cx="380" cy="230" rx="260" ry="50" fill="url(#wkw-cl)"/><ellipse cx="520" cy="200" rx="160" ry="44" fill="url(#wkw-cl)"/><ellipse cx="1180" cy="160" rx="300" ry="46" fill="url(#wkw-cl)"/><ellipse cx="1320" cy="300" rx="200" ry="34" fill="url(#wkw-cl)"/><ellipse cx="820" cy="360" rx="240" ry="30" fill="url(#wkw-cl)"/></g><path d="M0 700C300 560 620 520 900 560s520 90 700 40V1000H0z" fill="url(#wkw-hill)"/><path d="M0 760c260-90 520-120 760-80" stroke="#9be05a" stroke-width="5" fill="none" opacity=".35"/></svg>`;

/* 唤醒画面（桌面阶段刷新后） */
const resumeScreen = () => {
  setPhase('desk');
  stage.innerHTML = `<div class="wk-resume"><div class="wk-rs-led"></div><p>屏幕暗着。</p><button class="wk-rs-b">点一下唤醒</button></div>`;
  const go = () => { WK.sfx && WK.sfx._unlock && WK.sfx._unlock(); WK.boot(true); };
  $('.wk-rs-b', stage).onclick = go;
};
/* 首次开机：电源键 */
const powerScreen = () => new Promise(res => {
  stage.innerHTML = `<div class="wk-power"><button class="wk-pw-b" aria-label="按下电源键">${WK.IC.power}</button><p>${esc(G.title || '')}</p><small>按下电源键开机 · 建议戴耳机</small></div>`;
  $('.wk-pw-b', stage).onclick = () => { WK.sfx && WK.sfx._unlock && WK.sfx._unlock(); res(); };
});

/* 关机/注销/重启 */
WK.shutdown = async (skipAsk) => {
  if (!skipAsk && S.phase === 'desk') {
    const r = await turnOffDialog(); if (r === 'cancel') return;
    if (r === 'standby') { WK.sfx && WK.sfx.logoff(); flush(); WK.closeAll(); deskReady = false; resumeScreen(); return; }
    if (r === 'restart') { WK.sfx && WK.sfx.logoff(); flush(); return WK.boot(false); }
  }
  WK.sfx && WK.sfx.logoff(); deskReady = false;
  flush(); WK.closeAll(); hideStart();
  stage.innerHTML = `<div class="wk-off">${MOD() && MOD().spin ? MOD().spin() : ''}<p>${MX('正在关机……', '正在关机')}</p></div>`;
  await sleep(RM ? 300 : 1600);
  stage.innerHTML = `<div class="wk-off"><p class="big">${MX('现在可以安全地关闭计算机了。', '电脑已关机。')}</p><button class="wk-btn">按下电源键</button></div>`;
  $('.wk-off .wk-btn', stage).onclick = () => WK.boot(false);
};
const turnOffDialog = () => new Promise(res => {
  /* 现代皮肤的电源菜单已经选好了（WK._pwrChoice = {r, t}），30 秒内有效，用一次就清掉 */
  const pc = WK._pwrChoice; WK._pwrChoice = null;
  if (pc && pc.r && Date.now() - pc.t < 30000) return res(pc.r);
  const ov = h('div', 'wk-turnoff', `<div class="wk-to-box"><div class="wk-to-h"><span>${MX('关闭计算机', '电源')}</span>${logoHTML().replace('wk-logo', 'wk-logo wk-logo-s')}</div><div class="wk-to-m"><button data-r="standby"><i>${WK.IC.standby}</i><span>${MX('待机(S)', '睡眠')}</span></button><button data-r="off"><i>${WK.IC.power}</i><span>${MX('关闭(U)', '关机')}</span></button><button data-r="restart"><i>${WK.IC.restart}</i><span>${MX('重新启动(R)', '重启')}</span></button></div><div class="wk-to-f"><button class="wk-btn" data-r="cancel">取消</button></div></div>`);
  stage.appendChild(ov); WK.sfx && WK.sfx.ding();
  ov.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ov.remove(); res(b.dataset.r); });
});
WK.logoff = async () => {
  const r = await WK.msg('注销', '确实要注销吗？<br><small>（进度会自动保存。）</small>', 'q', ['注销', '取消']);
  if (r !== 0) return;
  WK.sfx && WK.sfx.logoff(); flush(); deskReady = false; WK.closeAll(); hideStart();
  await sleep(RM ? 100 : 700); WK.login();
};

/* ---------------- 开始菜单 ---------------- */
const hideStart = () => { const m = $('.wk-start'); if (m) { m.hidden = true; m.innerHTML = ''; } const b = $('.wk-sbtn'); b && b.classList.remove('on'); };
WK.hideStart = hideStart;
const curUser = () => { const us = ((G.boot && G.boot.login && G.boot.login.users) || []); return us.find(u => u.id === S.vars.__user) || us[0] || {name: '用户'}; };
WK.user = curUser;
/* 开始菜单的内容（两套皮肤共用）：left 常用、right 位置与框架自带项、progs “所有程序” */
const startData = () => {
  const u = curUser(), st = G.start || {};
  const paths = G.paths || {};
  const left = (st.left || [{n: WK.L('browser'), ic: 'ie', open: 'browser', sub: '浏览器'}, {n: WK.L('notepad'), ic: 'notes', open: 'notes'}]).filter(x => !x.when || call(x.when, S));
  let right = (st.right || [paths.docs && {n: WK.L('docs'), ic: 'docs', open: paths.docs}, {n: WK.L('pc'), ic: 'pc', open: '我的电脑'}]).filter(Boolean).filter(x => !x.when || call(x.when, S));
  const fixed = [{n: WK.L('ctrl'), ic: 'ctrl', open: 'ctrl'}, G.evidence ? {n: WK.L('evidence'), ic: 'evidence', open: 'evidence'} : null, {n: '回想', ic: 'recall', open: 'recall'}, (R.plot && R.plot.defs.length) ? {n: '剧情蓝图', ic: 'blueprint', open: 'blueprint'} : null, {sep: 1}, {n: '帮助和支持', ic: 'help', open: 'help'}, {n: '搜索', ic: 'search', open: 'search'}, {n: '运行...', ic: 'run', open: 'run'}].filter(Boolean);
  right = right.concat([{sep: 1}], fixed.filter(f => f.sep || !right.some(r => r.open === f.open)));
  const progs = left.concat((st.programs || []), [{n: WK.L('notepad'), ic: 'notes', open: 'notes'}, {n: '扫雷', ic: 'mine', open: 'mine'}, {n: '任务管理器', ic: 'taskmgr', open: 'taskmgr'}, {n: MX('系统配置实用程序', '系统配置'), ic: 'msconfig', open: 'msconfig'}, {n: '搜索', ic: 'search', open: 'search'}]);
  const seen = new Set(); const uniq = progs.filter(p => { const k = p.n; if (seen.has(k)) return false; seen.add(k); return true; });
  return {u, st, left, right, progs: uniq};
};
const startMenu = () => {
  const m = $('.wk-start'); if (!m) return;
  if (!m.hidden) { hideStart(); return; }
  WK.sfx && WK.sfx.click();
  const {u, left, right, progs: uniq} = startData();
  if (MOD() && MOD().startMenu) return MOD().startMenu(m, {u, left, right, progs: uniq});
  const item = (x, big) => x.sep ? '<div class="wk-sm-sep"></div>' : `<button class="wk-sm-i${big ? ' big' : ''}" data-o="${esc(typeof x.open === 'string' ? x.open : '')}"><i>${WK.icon(x.ic || 'app')}</i><span><b>${esc(x.n)}</b>${big && x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span></button>`;
  m.innerHTML = `<div class="wk-sm-h"><span class="wk-sm-av">${u.pic ? WK.icon(u.pic) : WK.IC.pic1}</span><b>${esc(u.name)}</b></div><div class="wk-sm-b"><div class="wk-sm-l"><div class="wk-sm-pin">${left.map(x => item(x, true)).join('')}</div><div class="wk-sm-sep"></div><button class="wk-sm-all"><span>所有程序(<u>P</u>)</span><i>${WK.IC.go}</i></button></div><div class="wk-sm-r">${right.map(x => item(x)).join('')}</div></div><div class="wk-sm-f"><button class="wk-sm-lo"><i>${WK.IC.logoff}</i><span>注销(<u>L</u>)</span></button><button class="wk-sm-off"><i>${WK.IC.power}</i><span>关闭计算机(<u>U</u>)</span></button></div>`;
  m.hidden = false; $('.wk-sbtn').classList.add('on');
  const all = left.concat(right);
  $$('.wk-sm-i', m).forEach(b => b.onclick = () => { const x = all.find(y => !y.sep && String(y.open) === b.dataset.o) || all.find(y => !y.sep && y.n === b.querySelector('b').textContent); hideStart(); if (x) WK.launch(x.open); });
  $('.wk-sm-lo', m).onclick = () => { hideStart(); WK.logoff(); };
  $('.wk-sm-off', m).onclick = () => { hideStart(); WK.shutdown(); };
  $('.wk-sm-all', m).onclick = e => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    WK.menu(r.right - 4, r.top - 4, uniq.map(p => ({t: p.n, ic: p.ic || 'app', fn: () => { hideStart(); WK.launch(p.open); }})), {cls: 'wk-allp'});
  };
};
WK.apps.help = () => WK.msg('帮助和支持', WK.modern
  ? `<b>帮助和支持</b><br><br>双击桌面图标打开文件和程序；右键单击可以查看属性、添加到${esc(WK.L('evidence'))}。<br>${(G.hints || []).length ? '卡住的时候，单击任务栏最右边、时钟左侧那排小图标里的<b>灯泡</b>“想一想”。<br>' : ''}${(R.plot && R.plot.defs.length) ? '开始菜单里的“<b>剧情蓝图</b>”可以看当前这一步的提示。<br>' : ''}进度会自动保存。`
  : '<b>帮助和支持中心</b><br><br>双击桌面图标打开文件和程序；右键单击可以查看属性、添加到证据夹。<br>卡住的时候，单击任务栏右下角的<b>灯泡</b>“想一想”。<br>进度会自动保存。', 'info');

/* 首次进桌面约 90 秒后，如果一次都没点过灯泡，在灯泡上方弹一次很轻的气泡（只弹一次，记在 S.set.hintTip）。
   现代皮肤默认开，经典皮肤默认关；GAME.hintTip = true / false 可强制开关。 */
let hintTipT = 0;
const hintTipOn = () => (G.hintTip != null ? !!G.hintTip : !!WK.modern) && (G.hints || []).length > 0;
const hintTip = WK._hintTip = () => {
  if (!S || S.set.hintTip || !deskReady || !hintTipOn()) return false;
  if ($('.wk-ending') || $('.wk-story')) { clearTimeout(hintTipT); hintTipT = setTimeout(hintTip, 20000); return false; }
  S.set.hintTip = 1; save();
  const text = '卡住的时候，点这里想一想。';
  const tri = $('.wk-tray [data-id="__hint"]') || $$('.wk-tray .wk-tri').find(x => /想一想/.test(x.title || x.getAttribute('aria-label') || ''));
  const host = tri && tri.closest('.wk-screen');
  if (!WK.modern || !tri || !host) { WK.balloon('想一想', text, 7000, () => WK.hint(), 'info'); return true; }
  $$('.wk-hinttip').forEach(x => x.remove());
  const tip = h('button', 'wk-hinttip'); tip.textContent = text; tip.style.cssText = 'position:absolute;z-index:9590';
  host.appendChild(tip);
  const hr = host.getBoundingClientRect(), r = tri.getBoundingClientRect();
  const cx = r.left + r.width / 2 - hr.left, tw = tip.offsetWidth;
  const left = Math.max(6, Math.min(hr.width - tw - 6, cx - tw / 2));
  tip.style.left = Math.round(left) + 'px'; tip.style.bottom = Math.round(hr.bottom - r.top + 10) + 'px';
  tip.style.setProperty('--ax', Math.round(cx - left) + 'px');
  requestAnimationFrame(() => tip.classList.add('show'));
  const gone = () => { tip.classList.remove('show'); setTimeout(() => tip.remove(), 300); };
  tip.onclick = () => { gone(); WK.hint(); };
  setTimeout(gone, 9000);
  return true;
};
hooks.afterDesk.push(() => { clearTimeout(hintTipT); if (S && !S.set.hintTip && hintTipOn()) hintTipT = setTimeout(hintTip, G.hintTipDelay || 90000); });
hooks.rebuild.push(() => { clearTimeout(hintTipT); $$('.wk-hinttip').forEach(x => x.remove()); });

/* ---------------- 托盘 ---------------- */
const trayItems = () => {
  const L = [];
  if ((G.hints || []).length) L.push({id: '__hint', ic: 'bulb', title: '想一想（提示）', onClick: () => { if (!S.set.hintTip) { S.set.hintTip = 1; save(); } clearTimeout(hintTipT); $$('.wk-hinttip').forEach(x => x.remove()); WK.hint(); }});
  for (const t of (G.tray || [])) { try { if (!t.when || t.when(S, WK)) L.push(t); } catch (e) {} }
  if (S.vars.__cam) L.push({id: '__cam', ic: 'camon', title: '摄像头正在使用', onClick: () => WK.balloon('USB 视频设备', '摄像头正在被一个程序使用。', 4000, null, 'warn')});
  for (const f of hooks.tray) { const r = call(f); if (r) L.push(...[].concat(r)); }
  L.push({id: '__net', ic: (G.net === false || S.vars.__netoff) ? 'netoff' : 'net', title: MX('本地连接', '网络'), onClick: () => WK.balloon(MX('本地连接', '网络'), (G.net === false || S.vars.__netoff) ? MX('网络电缆没有插好。', '未连接：没有可用的网络。') : MX('速度：100.0 Mbps<br>状态：已连接上', '已连接，可以访问互联网<br>速度：1.0 Gbps'), 4000)});
  L.push({id: '__vol', ic: S.set.snd ? 'vol' : 'volx', title: S.set.snd ? '音量（单击静音）' : '已静音（单击打开声音）', onClick: () => { S.set.snd = S.set.snd ? 0 : 1; save(); WK.sfx && WK.sfx._apply(); renderTray(); WK.changed(); }});
  return L;
};
const renderTray = WK.renderTray = () => {
  const t = $('.wk-tray'); if (!t) return;
  const L = trayItems();
  if (MOD() && MOD().renderTray) return MOD().renderTray(t, L);
  t.innerHTML = L.map((x, i) => `<button class="wk-tri${x.blink ? ' wk-blink' : ''}" data-i="${i}" title="${esc(x.title || '')}" aria-label="${esc(x.title || '')}">${WK.icon(x.ic || 'app')}</button>`).join('') + '<span class="wk-clock" tabindex="0"></span>';
  $$('.wk-tri', t).forEach(b => b.onclick = e => { e.stopPropagation(); const x = L[+b.dataset.i]; call(x.onClick, WK); });
  /* 点时钟：有 GAME.onClock(WK, 时钟元素) 就交给游戏；没有则保持原来的气泡 */
  const c = $('.wk-clock', t); c.onclick = () => typeof G.onClock === 'function' ? call(G.onClock, WK, c) : WK.balloon('日期和时间', WK.fmt(WK.now(), true).replace(' ', '　'), 3000);
  tickClock();
};
const tickClock = () => { const c = $('.wk-clock'); if (!c || !S) return; const d = WK.now(); if (MOD() && MOD().tickClock) return MOD().tickClock(c, d); c.textContent = WK.hm(d); c.title = WK.fmt(d); };
WK.onChange(() => { if ($('.wk-tray')) renderTray(); });

/* ---------------- 结局 ---------------- */
/* 快照里不带的变量：快照本身，以及 70-plot.js 的存档点表（免得快照套快照）。“回到这之前”时这些变量沿用当前的。 */
const SNAP_SKIP = WK._snapSkip = ['__beforeEnd'];
WK.snapshot = () => { const v = Object.assign({}, S.vars); for (const k of SNAP_SKIP) delete v[k]; S.vars.__beforeEnd = clone(Object.assign({}, S, {vars: v})); save(1); };
WK.ending = (e = {}) => {
  const data = {id: e.id || 'end', title: e.title || '', art: e.art || '', lines: e.lines || [], dark: e.dark !== false};
  S.ends[data.id] = {title: data.title, at: Date.now()};
  S.vars.__endShown = data; S.phase = 'end'; save(1);
  deskReady = false;
  showEnding(data);
};
const showEnding = async (d, o = {}) => {
  hideStart(); closeMenu();
  WK.sfx && WK.sfx.ambient && WK.sfx.ambient('stop');
  const ov = h('div', 'wk-ending' + (d.dark ? ' dark' : ''));
  const art = d.art ? (/^\s*</.test(d.art) ? d.art : `<img src="${esc(d.art)}" alt="">`) : '';
  const total = Object.keys(S.ends).length;
  ov.innerHTML = `<div class="wk-en-in">${art ? `<div class="wk-en-art">${art}</div>` : ''}<div class="wk-en-k">结局</div><h1></h1><div class="wk-en-l"></div><div class="wk-en-b" hidden>${o.replay ? '<button class="wk-en-x">关闭回放</button>' : `${S.vars.__beforeEnd ? '<button class="wk-en-back">回到报案之前</button>' : ''}<button class="wk-en-re">重新开始</button><small>已达成结局 ${total} 个</small>`}</div></div>`;
  ov.querySelector('h1').textContent = d.title;
  document.body.appendChild(ov);
  await sleep(40); ov.classList.add('show');
  const L = ov.querySelector('.wk-en-l');
  await sleep(RM ? 100 : 1400);
  for (const l of d.lines) { const p = h('p'); p.textContent = l; L.appendChild(p); await sleep(20); p.classList.add('show'); await sleep(RM ? 80 : 1500 + String(l).length * 40); }
  const b = ov.querySelector('.wk-en-b'); b.hidden = false; requestAnimationFrame(() => b.classList.add('show'));
  if (o.replay) { ov.style.zIndex = 2147482500; ov.querySelector('.wk-en-x').onclick = () => { ov.classList.remove('show'); setTimeout(() => ov.remove(), 600); o.done && o.done(); }; return; }
  const back = ov.querySelector('.wk-en-back');
  if (back) back.onclick = () => { const snap = S.vars.__beforeEnd; if (!snap) return; const ends = S.ends, set = S.set, carry = {}; for (const k of SNAP_SKIP) if (S.vars[k] !== undefined) carry[k] = S.vars[k]; S = Object.assign(fresh(), clone(snap)); S.ends = ends; S.set = set; Object.assign(S.vars, carry); S.vars.__beforeEnd = snap; S.phase = 'desk'; emit('back'); save(1); ov.remove(); hook('rebuild'); WK.boot(true); };
  ov.querySelector('.wk-en-re').onclick = async () => {
    if (!WK.modern) { ov.remove(); WK.reset(); return; }
    /* 现代皮肤：先确认一次（就地换成一行确认，不弹窗，免得被结局画面盖住） */
    if (b.querySelector('.wk-en-cf')) return;
    const cf = h('div', 'wk-en-cf', '<span>这会清掉全部进度，从头开始。</span><button class="wk-en-yes">确定重新开始</button><button class="wk-en-no">取消</button>');
    b.appendChild(cf); b.classList.add('ask');
    const no = () => { cf.remove(); b.classList.remove('ask'); };
    cf.querySelector('.wk-en-no').onclick = no;
    cf.onkeydown = e => { if (e.key === 'Escape') no(); };
    cf.querySelector('.wk-en-yes').onclick = () => { ov.remove(); WK.reset(); };
    cf.querySelector('.wk-en-no').focus();
  };
};

/* 结局回放：只播放，不改存档。G.replay() 返回 [{id, title, sub, play: async () => {}}] */
WK.endCard = (e = {}, o = {}) => new Promise(res => showEnding({id: e.id || 'end', title: e.title || '', art: e.art || '', lines: e.lines || [], dark: e.dark !== false}, {replay: true, done: res}));
WK.replayMenu = () => {
  let list = []; try { list = (typeof G.replay === 'function' ? G.replay(S, WK) : G.replay) || []; } catch (e) {}
  const ov = h('div', 'wk-gal');
  ov.innerHTML = `<div class="wk-gal-in"><h2>结局回放</h2><p>只是重看，不会改动你的进度。</p><div class="wk-gal-l">${list.map((x, i) => `<button data-i="${i}"><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}${S.ends[x.id] ? '<em>已达成</em>' : ''}</button>`).join('')}</div><button class="wk-gal-x">返回</button></div>`;
  document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('show'));
  ov.querySelector('.wk-gal-x').onclick = () => ov.remove();
  ov.querySelectorAll('.wk-gal-l button').forEach(b => b.onclick = async () => { const x = list[+b.dataset.i]; ov.style.display = 'none'; try { await x.play(); } catch (e) {} ov.style.display = ''; });
};

/* ---------------- 重新开始 ---------------- */
WK.reset = () => {
  const set = S.set, ends = S.ends;
  S = fresh(); S.set = set; S.ends = ends; save(1);
  deskReady = false; WK.closeAll(); closeMenu(); whenPending.clear();
  $$('.wk-ending,.wk-story').forEach(x => x.remove());
  WK.fx && WK.fx._reset && WK.fx._reset();
  WK.sfx && WK.sfx.ambient && WK.sfx.ambient('stop');
  hook('rebuild');
  emit('reset');
  run();
};

/* 给 80-modern.js 的内部接口（替代渲染函数要用到的闭包变量），游戏不要用 */
WK._core = {setReady: v => { deskReady = !!v; }, setPhase, flush, anyKey, curUser, applyWall: () => applyWall(), hideStart, startData, trayItems, logoHTML, enterDesk: (r, u) => enterDesk(r, u), defaultWall: () => defaultWall(), minimize, restore};

/* ---------------- 设置 ---------------- */
WK.applySet = () => {
  document.body.classList.toggle('crt', !!S.set.crt);
  WK.sfx && WK.sfx._apply && WK.sfx._apply();
};

/* ---------------- 主循环 ---------------- */
let sec = 0;
setInterval(() => {
  if (!S) return;
  tickPlay();
  if (deskReady) { checkAt(); tickClock(); }
  if (++sec % 5 === 0) { if (deskReady) { emit('tick'); runWhen(); } save(); }
}, 1000);

/* ---------------- 启动 ---------------- */
const run = async () => {
  if (S.phase === 'intro') {
    if (G.boot && typeof G.boot.intro === 'function') { stage.innerHTML = '<div class="wk-black"></div>'; await powerScreen(); stage.innerHTML = '<div class="wk-black"></div>'; try { await G.boot.intro(WK); } catch (e) { console.error(e); } }
    else await powerScreen();
    return WK.boot(false);
  }
  if (S.phase === 'end' && S.vars.__endShown) { stage.innerHTML = '<div class="wk-black"></div>'; return showEnding(S.vars.__endShown); }
  if (S.phase === 'desk' && S.vars.__user) return resumeScreen();
  return WK.boot(false);
};
WK.start = async (game) => {
  G = WK.GAME = game || G || {};
  /* 现代皮肤：GAME.theme = 'modern'。没设置时下面两行什么也不做，一切照旧。 */
  WK.modern = G.theme === 'modern';
  if (WK.modern && WK._modern && WK._modern.init) call(WK._modern.init);
  ensureRoot();
  KEY = G.saveKey || ('winkit-' + (G.title || 'game'));
  const ck = G.clock || {};
  T0 = (parseDT(ck.start) || new Date(2008, 10, 11, 22, 47)).getTime(); SPEED = ck.speed || 1;
  if (G.title) document.title = G.title;
  stage.innerHTML = MX(`<div class="wk-bios"><pre>正在读取硬盘……</pre></div>`, '<div class="wk-black"></div>');
  await loadAll();
  lastPerf = performance.now();
  WK._started = true;
  hook('rebuild');
  WK.applySet();
  loadCaps();
  emit('start');
  run();
};
})();

/* ===== src/20-fx.js ===== */
/* =====================================================================
   20-fx.js：WebAudio 合成音效（WK.sfx）与画面特效（WK.fx）
   - 第一次用户交互（pointerdown/keydown）后才创建 AudioContext
   - 所有特效尊重 prefers-reduced-motion（降级为轻量版本）
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, h, esc, sleep, RM, call} = WK.u;
const S = () => WK.S;

/* ============================== 声音 ============================== */
let ctx = null, master = null, dry = null, verbIn = null, unlocked = false;
const loops = {ambient: null, hum: null};
const want = {ambient: false, hum: false};
const on = () => !!(S() && S().set && S().set.snd);
const build = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = on() ? .7 : 0;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp); comp.connect(ctx.destination);
  dry = ctx.createGain(); dry.connect(master);
  /* 房间混响：指数衰减的立体声噪声脉冲 */
  const len = Math.floor(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  const conv = ctx.createConvolver(); conv.buffer = ir;
  verbIn = ctx.createGain(); verbIn.gain.value = 1;
  const vlp = ctx.createBiquadFilter(); vlp.type = 'lowpass'; vlp.frequency.value = 3200;
  verbIn.connect(vlp); vlp.connect(conv); const vg = ctx.createGain(); vg.gain.value = .55; conv.connect(vg); vg.connect(master);
  return ctx;
};
const ac = () => {
  if (!unlocked || !on()) return null;
  try { build(); if (ctx && ctx.state === 'suspended') ctx.resume(); } catch (e) { return null; }
  return ctx;
};
const unlock = () => {
  if (unlocked) return; unlocked = true;
  try { build(); ctx && ctx.resume(); } catch (e) {}
  if (want.ambient) startAmbient();
  if (want.hum) startHum();
};
addEventListener('pointerdown', unlock, {capture: true, passive: true});
addEventListener('keydown', unlock, {capture: true});
/* 输出：dry + 混响送出量 */
const out = (wet = .15, pan = 0) => {
  const g = ctx.createGain(); let node = g;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); node = p; }
  node.connect(dry);
  if (wet > 0) { const s = ctx.createGain(); s.gain.value = wet; node.connect(s); s.connect(verbIn); }
  return g;
};
/* 振荡器 + 包络 */
const tone = (f, t0, dur, type = 'sine', vol = .2, o = {}) => {
  const c = ac(); if (!c) return;
  const T = c.currentTime + t0, osc = c.createOscillator(), g = c.createGain();
  osc.type = type; osc.frequency.setValueAtTime(f, T);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.to), T + (o.glide || dur));
  if (o.detune) osc.detune.value = o.detune;
  const a = o.a ?? .006;
  g.gain.setValueAtTime(0.0001, T); g.gain.exponentialRampToValueAtTime(vol, T + a);
  if (o.hold) g.gain.setValueAtTime(vol, T + a + o.hold);
  g.gain.exponentialRampToValueAtTime(.0001, T + dur);
  let node = g;
  if (o.lp) { const f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = o.lp; g.connect(f2); node = f2; }
  osc.connect(g); node.connect(o.dest || out(o.wet ?? .12, o.pan || 0));
  osc.start(T); osc.stop(T + dur + .05);
  return osc;
};
/* 噪声缓冲（白噪/棕噪），缓存复用 */
const bufs = {};
const noiseBuf = (kind = 'white') => {
  if (bufs[kind]) return bufs[kind];
  const len = ctx.sampleRate * 3, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (kind === 'brown') { last = (last + .02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
  return (bufs[kind] = b);
};
const noise = (t0, dur, vol = .15, o = {}) => {
  const c = ac(); if (!c) return null;
  const T = c.currentTime + t0, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf(o.kind || 'white'); s.loop = true;
  f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1500, T); f.Q.value = o.q ?? 1;
  if (o.fTo) f.frequency.exponentialRampToValueAtTime(o.fTo, T + dur);
  const a = o.a ?? .004;
  g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(vol, T + a);
  if (o.hold) g.gain.setValueAtTime(vol, T + a + o.hold);
  g.gain.exponentialRampToValueAtTime(.0001, T + dur);
  s.connect(f); f.connect(g); g.connect(o.dest || out(o.wet ?? .1, o.pan || 0));
  s.start(T, Math.random() * 2); s.stop(T + dur + .05);
  return {s, f, g};
};
const N = n => 440 * Math.pow(2, (n - 69) / 12);
const rnd = (a, b) => a + Math.random() * (b - a);

/* --- 敲门：木门上的指节，带房间混响 --- */
const knockOne = (t, v = 1, far = 0) => {
  const lp = far ? 900 : 2600;
  noise(t, .09, .5 * v, {f: 190, q: 1.4, wet: .35, type: 'bandpass'});
  noise(t, .025, .18 * v, {f: lp, q: .8, wet: .3, type: 'lowpass'});
  tone(120, t, .16, 'sine', .45 * v, {to: 62, glide: .12, wet: .35, lp: 400});
};
/* --- 脚步：脚跟闷响 + 鞋底摩擦，隔着楼板 --- */
const stepOne = (t, v, pan) => {
  tone(85, t, .14, 'sine', .32 * v, {to: 48, glide: .1, wet: .25, pan, lp: 300});
  noise(t + .01, .13, .09 * v, {f: rnd(380, 620), q: 1.2, wet: .25, pan, a: .01});
  noise(t + .07, .16, .03 * v, {f: rnd(900, 1400), q: 2, wet: .2, pan, a: .03});
};
/* --- 墙里刮擦：一下一下的指甲/爪子，隔墙闷掉高频 --- */
const scrapeStroke = (t, dur, v, pan) => {
  const c = ac(); if (!c) return;
  const T = c.currentTime + t, s = c.createBufferSource(); s.buffer = noiseBuf(); s.loop = true;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3.5;
  const up = Math.random() < .5;
  bp.frequency.setValueAtTime(up ? 650 : 1500, T); bp.frequency.exponentialRampToValueAtTime(up ? 1500 : 600, T + dur);
  const grain = c.createGain(); grain.gain.value = 0;
  const lfo = c.createOscillator(); lfo.type = 'sawtooth'; lfo.frequency.setValueAtTime(rnd(22, 38), T); lfo.frequency.linearRampToValueAtTime(rnd(14, 30), T + dur);
  const lg = c.createGain(); lg.gain.value = .5; lfo.connect(lg); lg.connect(grain.gain);
  const dc = c.createConstantSource ? c.createConstantSource() : null; if (dc) { dc.offset.value = .5; dc.connect(grain.gain); dc.start(T); dc.stop(T + dur + .1); }
  const wall = c.createBiquadFilter(); wall.type = 'lowpass'; wall.frequency.value = 1700;
  const env = c.createGain(); env.gain.setValueAtTime(.0001, T); env.gain.exponentialRampToValueAtTime(.22 * v, T + .05); env.gain.setValueAtTime(.22 * v, T + dur * .7); env.gain.exponentialRampToValueAtTime(.0001, T + dur);
  s.connect(bp); bp.connect(grain); grain.connect(wall); wall.connect(env); env.connect(out(.3, pan));
  s.start(T, Math.random() * 2); s.stop(T + dur + .1); lfo.start(T); lfo.stop(T + dur + .1);
};
/* --- 低频嗡鸣（可持续） --- */
const startHum = (vol = .1) => {
  const c = ac(); if (!c || loops.hum) return;
  const g = c.createGain(); g.gain.setValueAtTime(.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 3);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; lp.connect(g); g.connect(out(.25));
  const nodes = [];
  [[50, .55, 0], [100, .3, 3], [150, .12, -4], [49.4, .35, 0]].forEach(([f, v, d]) => { const o = c.createOscillator(); o.type = f === 150 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = d; const og = c.createGain(); og.gain.value = v; o.connect(og); og.connect(lp); o.start(); nodes.push(o); });
  const lfo = c.createOscillator(); lfo.frequency.value = .13; const lg = c.createGain(); lg.gain.value = vol * .35; lfo.connect(lg); lg.connect(g.gain); lfo.start(); nodes.push(lfo);
  const n = c.createBufferSource(); n.buffer = noiseBuf('brown'); n.loop = true; const ng = c.createGain(); ng.gain.value = .25; n.connect(ng); ng.connect(lp); n.start(); nodes.push(n);
  loops.hum = {g, nodes};
};
const stopHum = (fade = 1.5) => { const L = loops.hum; if (!L) return; loops.hum = null; try { const t = ctx.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(Math.max(.0001, L.g.gain.value), t); L.g.gain.exponentialRampToValueAtTime(.0001, t + fade); L.nodes.forEach(n => n.stop(t + fade + .1)); } catch (e) {} };
/* --- 深夜房间底噪：冰箱压缩机 + 屋子底噪 + 偶尔远处车声 --- */
const startAmbient = () => {
  const c = ac(); if (!c || loops.ambient) return;
  const bus = c.createGain(); bus.gain.setValueAtTime(.0001, c.currentTime); bus.gain.exponentialRampToValueAtTime(1, c.currentTime + 4); bus.connect(dry);
  const nodes = [], timers = [];
  /* 屋子底噪：棕噪低通 */
  const rn = c.createBufferSource(); rn.buffer = noiseBuf('brown'); rn.loop = true; const rf = c.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 320; const rg = c.createGain(); rg.gain.value = .05; rn.connect(rf); rf.connect(rg); rg.connect(bus); rn.start(); nodes.push(rn);
  /* 冰箱：50Hz 及谐波，慢慢起伏，隔一段时间启停 */
  const fg = c.createGain(); fg.gain.value = 0; const flp = c.createBiquadFilter(); flp.type = 'lowpass'; flp.frequency.value = 420; flp.connect(fg); fg.connect(bus);
  [[50, .5], [100, .35], [150, .14], [200, .06]].forEach(([f, v]) => { const o = c.createOscillator(); o.frequency.value = f; o.detune.value = rnd(-6, 6); const og = c.createGain(); og.gain.value = v; o.connect(og); og.connect(flp); o.start(); nodes.push(o); });
  const wob = c.createOscillator(); wob.frequency.value = .21; const wg = c.createGain(); wg.gain.value = .006; wob.connect(wg); wg.connect(fg.gain); wob.start(); nodes.push(wob);
  let fridgeOn = false;
  const fridge = () => {
    if (!loops.ambient) return;
    const t = c.currentTime; fridgeOn = !fridgeOn;
    if (fridgeOn) { noise(0, .05, .05, {f: 2200, q: 3, dest: bus}); fg.gain.setTargetAtTime(.028, t, 1.2); }
    else { fg.gain.setTargetAtTime(0, t, .6); setTimeout(() => loops.ambient && tone(80, 0, .5, 'sine', .03, {to: 40, dest: bus}), 900); }
    timers.push(setTimeout(fridge, (fridgeOn ? rnd(35, 70) : rnd(18, 40)) * 1000));
  };
  fridge();
  /* 远处车声：带多普勒的滤波噪声，从一侧扫到另一侧 */
  const car = () => {
    if (!loops.ambient) return;
    const cc = ac(); if (cc) {
      const T = cc.currentTime, dur = rnd(5, 8), s = cc.createBufferSource(); s.buffer = noiseBuf('brown'); s.loop = true;
      const f = cc.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(180, T); f.frequency.linearRampToValueAtTime(700, T + dur * .5); f.frequency.linearRampToValueAtTime(160, T + dur);
      const g = cc.createGain(); g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(.09, T + dur * .5); g.gain.exponentialRampToValueAtTime(.0001, T + dur);
      let node = g; if (cc.createStereoPanner) { const p = cc.createStereoPanner(); const d = Math.random() < .5 ? 1 : -1; p.pan.setValueAtTime(-.8 * d, T); p.pan.linearRampToValueAtTime(.8 * d, T + dur); g.connect(p); node = p; }
      s.connect(f); f.connect(g); node.connect(bus); s.start(T); s.stop(T + dur + .1);
    }
    timers.push(setTimeout(car, rnd(22, 55) * 1000));
  };
  timers.push(setTimeout(car, rnd(8, 20) * 1000));
  loops.ambient = {bus, nodes, timers};
};
const stopAmbient = () => { const L = loops.ambient; if (!L) return; loops.ambient = null; L.timers.forEach(clearTimeout); try { const t = ctx.currentTime; L.bus.gain.setTargetAtTime(0, t, .5); L.nodes.forEach(n => n.stop(t + 3)); } catch (e) {} };

const sfx = WK.sfx = {
  click: () => { noise(0, .012, .05, {f: 3500, q: .7, type: 'highpass', wet: 0}); tone(1900, 0, .02, 'square', .012, {wet: 0}); },
  open: () => { tone(540, 0, .07, 'triangle', .035, {to: 820, glide: .05, wet: .05}); },
  close: () => { tone(760, 0, .07, 'triangle', .03, {to: 430, glide: .06, wet: .05}); },
  ding: () => { [[1318, .09], [1318 * 2.76, .02], [1318 * 5.4, .008], [988, .05]].forEach(([f, v], i) => tone(f, i === 3 ? .1 : 0, i ? .6 : 1.1, 'sine', v, {wet: .25})); },
  balloon: () => { tone(1568, 0, .12, 'sine', .04, {wet: .2}); tone(2093, .07, .25, 'sine', .035, {wet: .2}); },
  err: () => { tone(N(69), 0, .35, 'square', .045, {lp: 1400, wet: .2}); tone(N(64), .16, .45, 'square', .04, {lp: 1200, wet: .2}); },
  unlock: () => { [72, 76, 79, 84].forEach((n, i) => tone(N(n), i * .075, .35, 'triangle', .05, {wet: .2})); },
  bios: () => tone(1000, 0, .16, 'square', .05, {a: .002, hold: .13, wet: 0}),
  hdd: () => { for (let i = 0; i < 7; i++) noise(i * rnd(.04, .08), .02, .045, {f: rnd(2500, 5200), q: 5, wet: 0}); tone(7200, 0, .4, 'sine', .003, {wet: 0}); },
  startup: () => {
    /* 原创开机和弦：慢起的柔和垫音 + 上行琶音 */
    const chord = [[63, 0], [70, .25], [75, .5], [79, .8], [82, 1.25]];
    chord.forEach(([n, t]) => { tone(N(n), t, 3.2 - t * .4, 'sine', .07, {a: .25, wet: .45}); tone(N(n), t, 2.6, 'triangle', .025, {a: .3, detune: 7, wet: .45}); });
    tone(N(51), 0, 3.4, 'sine', .06, {a: .6, wet: .3}); noise(0, 3, .012, {f: 4000, type: 'lowpass', a: 1, wet: .4});
  },
  logoff: () => { [[79, 0], [75, .35], [70, .7], [63, 1.05]].forEach(([n, t]) => tone(N(n), t, 1.4, 'sine', .06, {a: .08, wet: .4})); },
  msg: () => { tone(1480, 0, .09, 'sine', .07, {wet: .08}); tone(1480, .13, .14, 'sine', .07, {wet: .08}); tone(2960, .13, .06, 'sine', .01, {wet: 0}); },
  online: () => { [0, .16].forEach(t => { noise(t, .07, .22, {f: 820, q: 2.2, wet: .15}); tone(520, t, .1, 'sine', .12, {to: 340, wet: .1}); }); },
  mail: () => { tone(988, 0, .14, 'sine', .06, {wet: .2}); tone(1319, .13, .35, 'sine', .06, {wet: .2}); },
  type: (v = 1) => { noise(0, .018, .03 * v, {f: rnd(1800, 3200), q: 1.5, wet: .02}); tone(rnd(90, 140), 0, .03, 'sine', .02 * v, {wet: 0}); },
  /* 敲门：n 下，far=1 时更远更闷 */
  knock: (n = 3, o = {}) => { let t = 0; for (let i = 0; i < n; i++) { knockOne(t, (o.vol || 1) * (i === n - 1 ? .85 : 1) * rnd(.85, 1.05), o.far); t += rnd(.2, .3) + (i === 1 && n > 3 ? .25 : 0); } },
  /* 开/关门：吱呀 + 门闩 + 闷响 */
  door: (o = {}) => {
    const c = ac(); if (!c) return;
    const T = c.currentTime, dur = o.dur || 1.6;
    const saw = c.createOscillator(); saw.type = 'sawtooth';
    const pts = new Float32Array(24); let f = rnd(38, 52); for (let i = 0; i < pts.length; i++) { f = Math.max(22, Math.min(95, f + rnd(-9, 11))); pts[i] = f; }
    saw.frequency.setValueCurveAtTime(pts, T, dur);
    const b1 = c.createBiquadFilter(); b1.type = 'bandpass'; b1.frequency.value = 1150; b1.Q.value = 7;
    const b2 = c.createBiquadFilter(); b2.type = 'bandpass'; b2.frequency.value = 2400; b2.Q.value = 9;
    const g = c.createGain(); g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(.32, T + .15); g.gain.setValueAtTime(.32, T + dur * .75); g.gain.exponentialRampToValueAtTime(.0001, T + dur);
    const mix = c.createGain(); saw.connect(b1); saw.connect(b2); b1.connect(mix); b2.connect(mix); mix.connect(g); g.connect(out(.35, o.pan || 0));
    saw.start(T); saw.stop(T + dur + .1);
    if (o.close !== false) { noise(dur + .05, .04, .25, {f: 2600, q: 3, wet: .3}); noise(dur + .08, .3, .5, {f: 140, q: .9, type: 'lowpass', wet: .45}); tone(70, dur + .08, .35, 'sine', .35, {to: 45, wet: .4}); }
  },
  /* 脚步：n 步，dir:'near' 由远及近，'far' 由近及远 */
  steps: (n = 6, o = {}) => { const dir = o.dir || 'near', gap = o.gap || .56; const p0 = o.pan ?? rnd(-.5, .5); for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 1; const v = (dir === 'near' ? .25 + .75 * k : 1 - .75 * k) * (o.vol || 1); stepOne(i * gap + rnd(-.04, .04), v, p0 * (dir === 'near' ? 1 - k : k)); } },
  /* 墙里刮擦：sec 秒内若干下 */
  scrape: (sec = 4, o = {}) => { let t = 0; const pan = o.pan ?? rnd(-.6, .6); while (t < sec) { const d = rnd(.25, .75); scrapeStroke(t, d, (o.vol || 1) * rnd(.6, 1), pan); t += d + rnd(.08, .5); if (Math.random() < .2) { noise(t, .12, .12, {f: 160, type: 'lowpass', wet: .3, pan}); t += .3; } } },
  /* 低频嗡鸣：hum(秒) / hum('start') / hum('stop') */
  hum: (a = 5, vol = .1) => {
    if (a === 'stop' || a === 0 || a === false) { want.hum = false; return stopHum(); }
    if (a === 'start' || a === true) { want.hum = true; return startHum(vol); }
    if (!ac()) return; startHum(vol); setTimeout(() => { if (!want.hum) stopHum(); }, a * 1000);
  },
  /* 电视雪花声：秒、音量 */
  static: (sec = 1.5, vol = .07) => { noise(0, sec, vol, {f: 2400, q: .25, a: .03, hold: Math.max(0, sec - .3), wet: .05}); for (let i = 0; i < sec * 14; i++) noise(rnd(0, sec), .01, vol * rnd(1, 3), {f: rnd(1000, 6000), q: 2, wet: 0}); },
  /* 心跳：beats 次，bpm */
  heartbeat: (beats = 6, bpm = 62, vol = 1) => { const p = 60 / bpm; for (let i = 0; i < beats; i++) { const t = i * p; tone(62, t, .2, 'sine', .55 * vol, {to: 42, glide: .16, wet: .1, lp: 200}); noise(t, .12, .12 * vol, {f: 90, type: 'lowpass', wet: .1}); tone(74, t + .27, .16, 'sine', .38 * vol, {to: 50, glide: .12, wet: .1, lp: 200}); } },
  /* 耳语：带共振峰的气声，左右飘 */
  whisper: (sec = 2.6, o = {}) => {
    const c = ac(); if (!c) return;
    const VOW = [[320, 2400], [700, 1150], [500, 1800], [380, 950], [620, 2000]];
    let t = 0; const p0 = o.pan ?? rnd(-.8, .8);
    while (t < sec) {
      const d = rnd(.12, .26), [f1, f2] = VOW[Math.floor(Math.random() * VOW.length)], pan = p0 + (t / sec) * -p0 * 1.6, v = rnd(.5, 1) * (o.vol || 1);
      noise(t, d, .14 * v, {f: f1 * 1.6, q: 6, a: .03, wet: .6, pan});
      noise(t, d, .1 * v, {f: f2 * 1.4, q: 8, a: .03, wet: .6, pan});
      if (Math.random() < .35) noise(t + d * .6, .09, .07 * v, {f: 5200, q: 3, a: .02, wet: .5, pan});
      t += d + (Math.random() < .25 ? rnd(.15, .4) : rnd(.01, .05));
    }
  },
  /* 数字故障声 */
  glitch: () => { let t = 0; for (let i = 0; i < 12; i++) { const d = rnd(.015, .06); if (Math.random() < .8) { if (Math.random() < .5) tone(rnd(180, 3800), t, d, 'square', .045, {a: .001, wet: 0}); else noise(t, d, .1, {f: rnd(500, 7000), q: 8, wet: 0}); } t += d + rnd(0, .03); } },
  /* 深夜底噪：ambient('start'|'stop') */
  ambient: (a = 'start') => { if (a === 'stop' || a === false) { want.ambient = false; return stopAmbient(); } want.ambient = true; if (on()) startAmbient(); },
  /* 播放音频文件（可选素材） */
  play: (url, vol = 1) => { if (!on()) return null; try { const a = new Audio(url); a.volume = Math.max(0, Math.min(1, vol)); const p = a.play(); if (p && p.catch) p.catch(() => {}); return a; } catch (e) { return null; } },
  _unlock: unlock,
  _tone: (...a) => tone(...a),   /* 给 80-modern.js 合成更柔和的提示音用 */
  _apply: () => {
    if (!ctx) { return; }
    try { master.gain.setTargetAtTime(on() ? .7 : 0, ctx.currentTime, .05); } catch (e) {}
    if (on()) { try { ctx.resume(); } catch (e) {} if (want.ambient) startAmbient(); if (want.hum) startHum(); }
    else { stopAmbient(); stopHum(.1); }
  },
  _ctx: () => ctx
};
/* 所有音效防崩：任何异常都吞掉 */
for (const k of Object.keys(sfx)) { const f = sfx[k]; if (k[0] !== '_') sfx[k] = (...a) => { try { return f(...a); } catch (e) { return null; } }; }

/* ============================== 画面特效 ============================== */
const layer = () => $('#wk-fxl') || document.body;
const stageEl = () => $('#wk-stage');
const fx = WK.fx = {};
/* 全局 SVG 滤镜：横向切片错位 + RGB 分离 */
const ensureFilter = () => {
  if ($('#wkf-glitch')) return;
  const d = h('div'); d.innerHTML = `<svg class="wk-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none" aria-hidden="true" focusable="false"><filter id="wkf-glitch" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0 0.035" numOctaves="1" seed="3" result="t"/><feComponentTransfer in="t" result="m"><feFuncR type="discrete" tableValues="0.5 0.5 0.12 0.5 0.86 0.5 0.5 0.3 0.5 0.7 0.5"/><feFuncG type="linear" slope="0" intercept="0.5"/></feComponentTransfer><feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="d" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/><feOffset in="r" dx="0" dy="0" result="ro"/><feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/><feColorMatrix in="d" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/><feOffset in="b" dx="0" dy="0" result="bo"/><feBlend in="ro" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="bo" mode="screen"/></filter></svg>`;
  document.body.appendChild(d.firstChild);
};
let glitchOn = 0;
fx.glitch = (ms = 700) => new Promise(async res => {
  const st = stageEl(); if (!st) return res();
  sfx.glitch();
  if (RM) { st.classList.add('wk-gl-rm'); await sleep(Math.min(ms, 220)); st.classList.remove('wk-gl-rm'); return res(); }
  ensureFilter(); glitchOn++;
  const f = $('#wkf-glitch'), turb = f.querySelector('feTurbulence'), dm = f.querySelector('feDisplacementMap'), [ro, bo] = f.querySelectorAll('feOffset');
  st.style.filter = 'url(#wkf-glitch)';
  /* 额外的亮条 */
  const bars = h('div', 'wk-glbars'); layer().appendChild(bars);
  const end = performance.now() + ms;
  while (performance.now() < end) {
    const k = Math.random();
    turb.setAttribute('seed', String(Math.floor(Math.random() * 999)));
    turb.setAttribute('baseFrequency', `0 ${(0.008 + Math.random() * 0.06).toFixed(3)}`);
    dm.setAttribute('scale', k < .25 ? '0' : String(Math.round(20 + Math.random() * 110)));
    const sp = Math.round(2 + Math.random() * 9);
    ro.setAttribute('dx', String(sp)); bo.setAttribute('dx', String(-sp)); bo.setAttribute('dy', String(Math.random() < .3 ? 1 : 0));
    bars.innerHTML = Array.from({length: 1 + Math.floor(Math.random() * 3)}, () => `<i style="top:${(Math.random() * 100).toFixed(1)}%;height:${(1 + Math.random() * 7).toFixed(1)}px;opacity:${(.15 + Math.random() * .5).toFixed(2)}"></i>`).join('');
    await sleep(40 + Math.random() * 70);
    if (Math.random() < .3) { st.style.filter = 'none'; bars.innerHTML = ''; await sleep(30 + Math.random() * 90); st.style.filter = 'url(#wkf-glitch)'; }
  }
  bars.remove();
  if (--glitchOn <= 0) { glitchOn = 0; st.style.filter = ''; }
  res();
});
/* 闪烁：像电压不稳 */
fx.flicker = (ms = 1200) => new Promise(async res => {
  const st = stageEl(); if (!st) return res();
  if (RM) { st.style.filter = 'brightness(.6)'; await sleep(160); st.style.filter = ''; return res(); }
  const end = performance.now() + ms;
  while (performance.now() < end) {
    const r = Math.random();
    st.style.filter = r < .18 ? 'brightness(.08)' : r < .45 ? `brightness(${(.45 + Math.random() * .35).toFixed(2)})` : r < .55 ? 'brightness(1.35) contrast(1.15)' : '';
    await sleep(r < .18 ? 40 + Math.random() * 60 : 30 + Math.random() * 140);
  }
  st.style.filter = ''; res();
});
/* 抖动 */
fx.shake = (ms = 500, amp = 9) => new Promise(res => {
  const st = stageEl(); if (!st || RM) return res();
  const t0 = performance.now();
  const f = t => { const k = (t - t0) / ms; if (k >= 1) { st.style.transform = ''; return res(); } const a = amp * (1 - k); st.style.transform = `translate(${(Math.random() * 2 - 1) * a}px,${(Math.random() * 2 - 1) * a * .6}px)`; requestAnimationFrame(f); };
  requestAnimationFrame(f);
});
/* 屏幕整体变暗（存档） */
const darkEl = () => { let d = $('.wk-dark'); if (!d) { d = h('div', 'wk-dark'); layer().appendChild(d); } return d; };
fx.dark = (level = .6, ms = 2000) => new Promise(res => {
  level = Math.max(0, Math.min(1, +level || 0));
  if (S()) { S().vars.__dark = level; WK.save(); }
  const d = darkEl(); d.style.transition = `opacity ${RM ? 0 : ms}ms ease`;
  requestAnimationFrame(() => { d.style.opacity = String(level); });
  setTimeout(res, RM ? 0 : ms);
});
/* 雪花噪点：低分辨率 canvas + 滚动亮带 + 撕裂线 */
fx.static = (ms = 1500, o = {}) => new Promise(async res => {
  const cv = h('canvas', 'wk-static'); layer().appendChild(cv);
  const W = Math.ceil(innerWidth / 3), H = Math.ceil(innerHeight / 3); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), img = c.createImageData(W, H), d = img.data;
  sfx.static(ms / 1000, o.vol || .06);
  const peak = o.opacity ?? .85;
  const frame = (k) => {
    const band = (k * 1.7 % 1) * H;
    for (let y = 0; y < H; y++) {
      const tear = Math.random() < .015 ? 60 : 0, bb = Math.abs(y - band) < H * .06 ? 45 : 0;
      for (let x = 0; x < W; x++) { const v = Math.random() * 255 * (Math.random() < .5 ? .55 : 1) + bb + tear; const i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    }
    c.putImageData(img, 0, 0);
  };
  if (RM) { frame(0); cv.style.opacity = String(peak * .5); await sleep(Math.min(ms, 400)); cv.remove(); return res(); }
  const t0 = performance.now();
  await new Promise(done => {
    const loop = t => { const k = (t - t0) / ms; if (k >= 1) return done(); const env = Math.min(1, k * 8, (1 - k) * 6); cv.style.opacity = String(peak * env); frame(k); setTimeout(() => requestAnimationFrame(loop), 30); };
    requestAnimationFrame(loop);
  });
  cv.remove(); res();
});
/* 红闪 */
fx.redflash = (ms = 650) => new Promise(async res => {
  const r = h('div', 'wk-red'); layer().appendChild(r);
  requestAnimationFrame(() => { r.style.opacity = RM ? '.35' : '.9'; setTimeout(() => { r.style.transition = `opacity ${ms}ms ease-out`; r.style.opacity = '0'; }, RM ? 150 : 70); });
  await sleep(ms + 160); r.remove(); res();
});
/* 别人的鼠标指针：cursor(from, to, {ms, click, stay}) 或 cursor([点...], opts)
   点可以是 [x,y]（≤1 视为屏幕比例）、{x,y}、CSS 选择器、元素 */
const pt = p => {
  if (p == null) return [innerWidth / 2, innerHeight / 2];
  if (typeof p === 'string') { const e = document.querySelector(p); p = e || null; if (!p) return [innerWidth / 2, innerHeight / 2]; }
  if (p instanceof Element) { const r = p.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  let x = Array.isArray(p) ? p[0] : p.x, y = Array.isArray(p) ? p[1] : p.y;
  if (x <= 1 && x >= 0) x *= innerWidth; if (y <= 1 && y >= 0) y *= innerHeight;
  return [x, y];
};
let ghostCur = null;
fx.cursor = (a, b, o = {}) => new Promise(async res => {
  let pts;
  if (Array.isArray(a) && a.length && (Array.isArray(a[0]) || typeof a[0] === 'object' || typeof a[0] === 'string') && !(typeof a[0] === 'number')) { pts = a; o = b || {}; }
  else if (a && !Array.isArray(a) && typeof a === 'object' && !(a instanceof Element) && (a.from || a.to)) { o = a; pts = [a.from, a.to]; }
  else pts = [a, b];
  pts = pts.map(pt);
  if (!ghostCur) { ghostCur = h('div', 'wk-ghostcur', `<svg viewBox="0 0 20 30"><path d="M1.5 1.5v22.5l5.3-5.1 3.7 8.6 3.7-1.6-3.7-8.5h7.4z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>`); layer().appendChild(ghostCur); }
  const cur = ghostCur; cur.classList.add('show');
  const place = (x, y) => { cur.style.transform = `translate(${x}px,${y}px)`; };
  place(...pts[0]);
  const ms = o.ms || 1600;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const seg = ms / (pts.length - 1);
    if (RM) { place(x1, y1); await sleep(Math.min(200, seg)); continue; }
    /* 弧形轨迹 + 先快后慢 + 微小手抖 + 中途停顿 */
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const bend = (Math.random() * .5 - .25) * len, cx = (x0 + x1) / 2 - dy / len * bend, cy = (y0 + y1) / 2 + dx / len * bend;
    const pause = Math.random() < .5 ? .3 + Math.random() * .4 : -1;
    const t0 = performance.now(); let paused = false, tp = 0;
    const draw = k => { const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; const u = 1 - e; const x = u * u * x0 + 2 * u * e * cx + e * e * x1, y = u * u * y0 + 2 * u * e * cy + e * e * y1; const j = (1 - e) * 1.2; place(x + (Math.random() - .5) * j, y + (Math.random() - .5) * j); };
    await new Promise(done => {
      const step = () => {
        const k = Math.min(1, (performance.now() - t0 - tp) / seg);
        if (!paused && pause > 0 && k > pause) { paused = true; const hold = 180 + Math.random() * 380; setTimeout(() => { tp += hold; requestAnimationFrame(step); }, hold); return; }
        draw(k); if (k < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
  }
  if (o.click) {
    const [x, y] = pts[pts.length - 1];
    cur.classList.add('down'); sfx.click(); await sleep(120); cur.classList.remove('down');
    const ring = h('div', 'wk-curring'); ring.style.left = x + 'px'; ring.style.top = y + 'px'; layer().appendChild(ring); setTimeout(() => ring.remove(), 600);
    const target = document.elementFromPoint(x, y);
    if (target && o.click !== 'fake') { if (o.dbl) target.dispatchEvent(new MouseEvent('dblclick', {bubbles: true, clientX: x, clientY: y})); else target.click(); }
  }
  if (!o.stay) { await sleep(o.linger ?? 700); cur.classList.remove('show'); }
  res();
});
fx.hideCursor = () => { if (ghostCur) ghostCur.classList.remove('show'); };
/* 远程打字：自己弹出记事本逐字打/删 */
let ghostN = 0;
fx.ghostType = (title = '无标题', steps = [], o = {}) => new Promise(async res => {
  const id = 'ghost' + (++ghostN);
  const w = WK.win(id, {title: `${title} - ${WK.L('notepad')}`, icon: 'txt', w: o.w || 520, h: o.h || 340, cls: 'wk-np wk-ghost', x: o.x, y: o.y});
  w.body.innerHTML = `<div class="wk-mbar"><button class="wk-mbi">文件(F)</button><button class="wk-mbi">编辑(E)</button><button class="wk-mbi">格式(O)</button><button class="wk-mbi">查看(V)</button><button class="wk-mbi">帮助(H)</button></div><div class="wk-np-ed wk-np-ghost" tabindex="0" aria-live="polite"><span class="wk-gt"></span><i class="wk-caret"></i></div>`;
  const span = w.body.querySelector('.wk-gt'), ed = w.body.querySelector('.wk-np-ed');
  let text = o.text || ''; span.textContent = text;
  const set = () => { span.textContent = text; ed.scrollTop = ed.scrollHeight; };
  const typeDelay = ch => /[，。？！,.?!…]/.test(ch) ? 260 + Math.random() * 380 : /\s/.test(ch) ? 90 + Math.random() * 120 : 70 + Math.random() * 170 + (Math.random() < .08 ? 400 + Math.random() * 600 : 0);
  await sleep(RM ? 100 : o.startDelay ?? 600);
  for (const s of [].concat(steps)) {
    if (!WK.wins[id]) break;
    if (s.wait) { await sleep(RM ? Math.min(s.wait, 300) : s.wait); continue; }
    if (s.type != null) {
      const sp = s.speed || 1;
      if (RM) { text += s.type; set(); await sleep(150); continue; }
      for (const ch of String(s.type)) { if (!WK.wins[id]) break; text += ch; set(); sfx.type(.6); await sleep(typeDelay(ch) / sp); }
      continue;
    }
    if (s.del) {
      if (RM) { text = Array.from(text).slice(0, -s.del).join(''); set(); await sleep(150); continue; }
      await sleep(250 + Math.random() * 300);
      for (let i = 0; i < s.del; i++) { if (!WK.wins[id]) break; const arr = Array.from(text); arr.pop(); text = arr.join(''); set(); sfx.type(.4); await sleep((i === 0 ? 120 : 45) + Math.random() * 40); }
      continue;
    }
    if (s.fx && fx[s.fx]) { fx[s.fx](...(s.args || [])); continue; }
  }
  if (o.closeAfter != null && WK.wins[id]) { await sleep(o.closeAfter); WK.close(id); }
  res(text);
});
/* 突然弹出图片 */
fx.popImg = (node, o = {}) => {
  if (typeof node === 'string') node = {n: o.name || 'IMG_0001.jpg', t: 'img', src: node};
  sfx.glitch();
  const flash = h('div', 'wk-whiteflash'); layer().appendChild(flash); setTimeout(() => flash.remove(), RM ? 60 : 160);
  const w = WK.apps.viewer(node, {noAnim: true, x: o.x ?? Math.round(Math.random() * Math.max(10, innerWidth - 560)), y: o.y ?? Math.round(Math.random() * Math.max(10, innerHeight - 480))});
  return w;
};
/* 托盘摄像头灯 */
fx.camLed = (onoff = true) => { if (!S()) return; S().vars.__cam = onoff ? 1 : 0; WK.save(); WK.renderTray && WK.renderTray(); };
/* 桌面进入时恢复持久效果；重新开始时清掉 */
fx._restore = () => { const lv = S() && S().vars.__dark; const d = darkEl(); d.style.transition = 'none'; d.style.opacity = String(lv || 0); };
fx._reset = () => { const d = $('.wk-dark'); if (d) d.style.opacity = '0'; fx.hideCursor(); };
})();

/* ===== src/30-fs.js ===== */
/* =====================================================================
   30-fs.js：虚拟文件系统、打开分发、桌面图标、右键菜单、属性窗、回收站
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, narrow, coarse, hash, p2, call, longPress} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const R = WK._R;

/* ---------------- 组装 ---------------- */
const eq = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();
const isDrive = n => /^[A-Za-z]:$/.test(n.n || '');
const isContainer = n => n && (n.t === 'dir' || n.t === 'zip' || n.t === 'root');
const cloneNode = n => { const c = Object.assign({}, n); if (Array.isArray(n.kids)) c.kids = n.kids.map(cloneNode); return c; };
let ROOT = {n: '', t: 'root', kids: []}, DESK = null, DOCS = null;
const PC = {n: '我的电脑', t: 'pc', id: '我的电脑', _p: '我的电脑', ic: 'pc'};
const BIN = {n: '回收站', t: 'bin', id: '回收站', _p: '回收站', ic: 'bin'};
const EVID = {n: '证据夹', t: 'evidence', id: '证据夹', _p: '证据夹', ic: 'evidence'};
WK._PC = PC; WK._BIN = BIN; WK._EVID = EVID;
const mergeInto = (dst, list) => {
  dst.kids = dst.kids || [];
  for (const k of list || []) {
    const ex = dst.kids.find(x => eq(x.n, k.n) && isContainer(x) && k.t === 'dir' && x.t === 'dir');
    if (ex) { const kk = k.kids; Object.assign(ex, Object.assign({}, k, {kids: ex.kids})); mergeInto(ex, kk || []); }
    else dst.kids.push(cloneNode(k));
  }
};
const splitPath = p => String(p || '').replace(/\//g, '\\').split('\\').map(s => s.trim()).filter(Boolean);
/* 确保某路径上的目录存在（自动补中间目录） */
const ensureDir = path => {
  const segs = splitPath(path); if (!segs.length) return null;
  let cur = ROOT;
  for (let i = 0; i < segs.length; i++) {
    const s = i === 0 && /^[A-Za-z]$/.test(segs[0]) ? segs[0] + ':' : segs[i];
    let nx = (cur.kids || []).find(x => eq(x.n, s) || (i === 0 && eq(x.label, s)));
    if (!nx) { nx = {n: s.toUpperCase && i === 0 && /^[a-z]:$/i.test(s) ? s.toUpperCase() : s, t: 'dir', kids: []}; (cur.kids = cur.kids || []).push(nx); }
    if (!nx.kids) nx.kids = [];
    cur = nx;
  }
  return cur;
};
const assignPaths = (node, parentPath, parent) => {
  for (const k of node.kids || []) {
    k._p = parentPath ? parentPath + '\\' + k.n : k.n;
    k._parent = node;
    if (!k.id) k.id = k._p;
    if (k.kids) assignPaths(k, k._p, k);
  }
};
const buildFS = WK._buildFS = () => {
  ROOT = {n: '', t: 'root', kids: []};
  let deskNode = null, docsNode = null;
  for (const def of R.fs) {
    const list = Array.isArray(def) ? def : (def && def.kids && !def.t) || (def && def.t === 'dir' && !def.n) ? def.kids : [def];
    for (const top of list) {
      if (!top) continue;
      if (eq(top.n, '我的电脑') && top.kids) { mergeInto(ROOT, top.kids); continue; }
      if (eq(top.n, '桌面')) { deskNode = deskNode || {n: '桌面', t: 'dir', kids: []}; mergeInto(deskNode, top.kids || []); continue; }
      if (eq(top.n, '我的文档')) { docsNode = docsNode || {n: '我的文档', t: 'dir', kids: []}; mergeInto(docsNode, top.kids || []); continue; }
      mergeInto(ROOT, [top]);
    }
  }
  if (!ROOT.kids.some(isDrive)) ROOT.kids.unshift({n: 'C:', t: 'dir', kids: []});
  const P = G().paths || {};
  if (P.desktop) { DESK = ensureDir(P.desktop); if (deskNode) mergeInto(DESK, deskNode.kids); }
  else { DESK = deskNode || {n: '桌面', t: 'dir', kids: []}; DESK._virtual = 1; }
  if (P.docs) { DOCS = ensureDir(P.docs); if (docsNode) mergeInto(DOCS, docsNode.kids); }
  else if (docsNode) { DOCS = docsNode; DOCS._virtual = 1; } else DOCS = null;
  /* 驱动器排序：C: D: … */
  ROOT.kids.sort((a, b) => (isDrive(b) - isDrive(a)) || (isDrive(a) && isDrive(b) ? a.n.localeCompare(b.n) : 0));
  assignPaths(ROOT, '', null);
  if (DESK._virtual) { DESK._p = '桌面'; DESK.id = DESK.id || '桌面'; assignPaths(DESK, '桌面', DESK); }
  if (DOCS && DOCS._virtual) { DOCS._p = '我的文档'; DOCS.id = DOCS.id || '我的文档'; assignPaths(DOCS, '我的文档', DOCS); }
  /* 运行时新增的文件 */
  for (const a of (S().vars.__fsAdd || [])) insert(a.path, cloneNode(a.node), true);
  /* 已从回收站还原的文件 */
  const rs = S().vars.__binR || {};
  for (const b of (G().bin || [])) { const id = binId(b); if (rs[id]) insert((b.meta && b.meta.from) || P.desktop || '桌面', Object.assign(cloneNode(b), {id, _restored: 1}), true); }
};
WK.on('start', () => {}); // 占位：start 时由 rebuild 钩子组装
WK._hooks.rebuild.push(buildFS);
const binId = b => b.id || 'bin:' + b.n;
const insert = (path, node, silent) => {
  const dir = resolveDir(path) || ensureDir(path); if (!dir) return null;
  dir.kids = dir.kids || [];
  const i = dir.kids.findIndex(x => eq(x.n, node.n)); if (i >= 0) dir.kids.splice(i, 1);
  dir.kids.push(node);
  node._p = (dir._p ? dir._p + '\\' : '') + node.n; node._parent = dir; if (!node.id) node.id = node._p;
  if (node.kids) assignPaths(node, node._p, node);
  if (!silent) WK.changed();
  return node;
};
const resolveDir = path => { const n = WK.fsFind(path); return n && (isContainer(n)) ? n : null; };
WK.fsFind = path => {
  if (path && typeof path === 'object') return path;
  const segs = splitPath(path); if (!segs.length) return null;
  let cur, i = 1;
  const f = segs[0];
  if (eq(f, '桌面')) cur = DESK;
  else if (eq(f, '我的文档') || eq(f, WK.L('docs'))) cur = DOCS;
  else if (eq(f, '我的电脑') || eq(f, WK.L('pc'))) { if (segs.length === 1) return PC; cur = ROOT; }
  else if (eq(f, '回收站') || eq(f, WK.L('bin'))) return BIN;
  else if (eq(f, '证据夹') || eq(f, WK.L('evidence'))) return EVID;
  else { cur = ROOT; i = 0; }
  for (; i < segs.length && cur; i++) {
    let s = segs[i];
    if (cur === ROOT && /^[A-Za-z]$/.test(s)) s += ':';
    cur = (cur.kids || []).find(x => eq(x.n, s) || (cur === ROOT && eq(x.label, s)));
  }
  return cur || null;
};
WK.fsAdd = (path, node) => {
  if (!node || !node.n) return null;
  const list = S().vars.__fsAdd = (S().vars.__fsAdd || []).filter(a => !(eq(a.path, path) && eq(a.node.n, node.n)));
  let plain; try { plain = JSON.parse(JSON.stringify(node)); } catch (e) { plain = {n: node.n, t: node.t}; }
  list.push({path, node: plain});
  WK.save();
  const r = insert(path, cloneNode(node));
  WK.runWhen(); return r;
};
WK.fsRoot = () => ROOT;
WK.fsDesktop = () => DESK;
WK.fsDocs = () => DOCS;

/* ---------------- 可见性、图标、类型 ---------------- */
const showHidden = () => !!S().vars.__showHidden;
const vis = n => { if (!n) return false; try { if (n.when && !n.when(S(), WK)) return false; } catch (e) { return false; } return !n.hidden || showHidden(); };
WK.fsVisible = vis;
WK.fsKids = node => (node && node.kids || []).filter(vis);
const APPIC = {browser: 'ie', mail: 'mail', im: 'im', notes: 'notes', mine: 'mine', taskmgr: 'taskmgr', msconfig: 'msconfig', ctrl: 'ctrl', search: 'search', run: 'run', evidence: 'evidence', explorer: 'folder', notepad: 'txt', bin: 'bin', recall: 'recall', help: 'help'};
WK._APPIC = APPIC;
const ext = n => { const m = String(n || '').match(/\.([a-z0-9]{1,5})$/i); return m ? m[1].toLowerCase() : ''; };
const EXTIC = {mp3: 'audio', wav: 'audio', wma: 'audio', mid: 'audio', avi: 'video', rmvb: 'video', rm: 'video', wmv: 'video', mp4: 'video', mpg: 'video', exe: 'exe', com: 'exe', bat: 'ini', ini: 'ini', log: 'txt', dll: 'ini', sys: 'ini', jpg: 'img', jpeg: 'img', bmp: 'img', png: 'img', gif: 'img', doc: 'doc', xls: 'xls', htm: 'html', html: 'html', txt: 'txt', zip: 'zip', rar: 'zip'};
const iconName = n => {
  if (!n) return 'unknown';
  if (n.ic) return n.ic;
  if (n === BIN || n.t === 'bin') return binFull() ? 'binfull' : 'bin';
  if (n.t === 'pc') return 'pc'; if (n.t === 'evidence') return 'evidence';
  if (n.t === 'dir' && n._parent === ROOT && isDrive(n)) return n.drive === 'cd' ? 'cd' : n.drive === 'usb' ? 'usb' : 'drive';
  if (n === DOCS) return 'docs';
  switch (n.t) {
    case 'dir': return 'folder';
    case 'txt': return 'txt'; case 'doc': return 'doc'; case 'img': return 'img'; case 'html': return EXTIC[ext(n.n)] && ext(n.n) !== 'htm' && ext(n.n) !== 'html' ? EXTIC[ext(n.n)] : 'html'; case 'xls': return 'xls'; case 'zip': return 'zip';
    case 'app': return APPIC[n.app] || EXTIC[ext(n.n)] || 'app';
    case 'lnk': { if (n.app) return APPIC[n.app] || 'app'; if (n.url) return 'html'; const t = WK.fsFind(n.to); return t ? iconName(t) : 'folder'; }
    case 'bad': return EXTIC[ext(n.n)] || 'unknown';
  }
  return EXTIC[ext(n.n)] || 'unknown';
};
WK.nodeIcon = n => {
  let s = `<span class="wk-ic">${WK.icon(iconName(n))}`;
  if (n && n.t === 'lnk') s += `<span class="wk-ov">${WK.IC.lnk}</span>`;
  if (n && n.lock && !unlocked(n)) s += `<span class="wk-ov">${WK.IC.lockov}</span>`;
  return s + '</span>';
};
const TYPE = {txt: '文本文档', log: '文本文档', doc: 'Microsoft Word 文档', xls: 'Microsoft Excel 工作表', jpg: 'JPEG 图像', jpeg: 'JPEG 图像', bmp: '位图图像', png: 'PNG 图像', gif: 'GIF 图像', htm: 'HTML 文档', html: 'HTML 文档', mht: 'MHTML 文档', exe: '应用程序', lnk: '快捷方式', zip: 'ZIP 压缩文件', rar: 'WinRAR 压缩文件', mp3: 'MP3 格式声音', wav: '波形声音', wma: 'Windows Media 音频文件', avi: '视频剪辑', rmvb: 'RealMedia 文件', wmv: 'Windows Media 视频文件', ini: '配置设置', dll: '应用程序扩展', sys: '系统文件', bat: 'MS-DOS 批处理文件', pdf: 'Adobe Acrobat 文档', dat: 'DAT 文件'};
const typeName = n => {
  if (!n) return '';
  if (n.typeName) return n.typeName;
  if (n.t === 'pc') return '系统文件夹'; if (n.t === 'bin') return WK.L('bin'); if (n.t === 'evidence') return '系统文件夹';
  if (n.t === 'dir') return n._parent === ROOT && isDrive(n) ? (n.drive === 'cd' ? 'CD 驱动器' : n.drive === 'usb' ? '可移动磁盘' : '本地磁盘') : '文件夹';
  if (n.t === 'lnk') return '快捷方式';
  if (n.t === 'app' && !ext(n.n)) return '应用程序';
  const e = ext(n.n); if (TYPE[e]) return TYPE[e];
  return ({txt: '文本文档', doc: 'Microsoft Word 文档', img: 'JPEG 图像', html: 'HTML 文档', xls: 'Microsoft Excel 工作表', zip: 'ZIP 压缩文件', app: '应用程序'}[n.t]) || (e ? e.toUpperCase() + ' 文件' : '文件');
};
WK.typeName = typeName;
const dispName = n => n === PC || n.t === 'pc' ? WK.L('pc') : (n._parent === ROOT && isDrive(n)) ? (n.label || `${typeName(n)} (${n.n})`) : n.n;
WK.dispName = dispName;

/* 属性：自动生成合理的时间与大小 */
const T0 = () => (WK.parseDT((G().clock || {}).start) || new Date(2008, 10, 11, 22, 47)).getTime();
const fmtS = ms => { const d = new Date(ms); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const bytesOf = n => {
  const hs = hash(n.id || n.n);
  const strip = s => String(s || '').replace(/<[^>]+>/g, '');
  const cjk = s => { let b = 0; for (const c of String(s)) b += c.charCodeAt(0) > 127 ? 2 : 1; return b; };
  switch (n.t) {
    case 'txt': return cjk(n.text || '');
    case 'doc': return 19456 + cjk(strip(n.html)) * 3 + hs % 4096;
    case 'html': return 2048 + cjk(n.html || '') + hs % 1024;
    case 'img': return 30000 + hs % 900000;
    case 'xls': return 13824 + JSON.stringify(n.rows || []).length * 4;
    case 'zip': return (n.kids || []).reduce((a, k) => a + Math.round(bytesOf(k) * .6), 200);
    case 'lnk': return 1024 + hs % 600;
    case 'dir': return 0;
    default: return 8000 + hs % 4000000;
  }
};
const kb = b => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.ceil(b / 1024)).toLocaleString('en-US') + ' KB';
WK.metaOf = n => {
  const m = Object.assign({}, n.meta || {}), hs = hash(n.id || n.n || '');
  const base = T0() - (12 + hs % 420) * 864e5 - (hs % 86400) * 1000;
  m.created = m.created || fmtS(base);
  m.modified = m.modified || fmtS((WK.parseDT(m.created) || new Date(base)).getTime() + (hs >>> 5) % (20 * 864e5));
  m.accessed = m.accessed || m.modified;
  if (!m.size && n.t !== 'dir') m.size = kb(bytesOf(n));
  return m;
};
const unlocked = n => !n.lock || !!S().f['@unlock:' + n.id];
WK.isUnlocked = unlocked;
/* 最近的一层“还锁着”的上级（含自己，仅目录/压缩包）。用来堵住从地址栏、快捷方式、搜索、运行框绕过目录锁的路 */
WK.lockedBy = n => { for (let k = n; k; k = k._parent) if (k.lock && !unlocked(k) && (k.t === 'dir' || k.t === 'zip')) return k; return null; };

/* ---------------- 打开分发 ---------------- */
const unlockNode = async n => {
  const L = n.lock;
  for (;;) {
    const v = await WK.ask(L.title || (n.t === 'zip' ? '密码' : '受保护的文件'), L.label || (n.t === 'zip' ? `文件“${esc(n.n)}”受密码保护。<br>请在下面输入密码。` : `“${esc(n.n)}”已加密。<br>请输入密码：`), {pw: true, hint: L.hint});
    if (v == null) return false;
    if (WK.pwOK(v, L.pw)) { S().f['@unlock:' + n.id] = 1; WK.save(1); WK.sfx.unlock(); if (L.flag) WK.flag(L.flag); WK.changed(); return true; }
    await WK.msg(L.title || '密码', L.err || '密码不正确。', 'err');
  }
};
WK.unlockNode = unlockNode;
const zipOpen = async (n, nav) => {
  if (!S().f['@unz:' + n.id]) {
    const files = [];
    const walk = (k, pre) => { for (const x of k.kids || []) { files.push(pre + x.n); if (x.kids) walk(x, pre + x.n + '\\'); } };
    walk(n, '');
    const body = h('div', 'wk-dlg wk-prog', `<div class="wk-pr-anim"><i>${WK.IC.zip}</i><span class="wk-pr-fly"><i>${WK.IC.txt}</i></span><i>${WK.IC.folder}</i></div><div class="wk-pr-t">正在解压缩……</div><div class="wk-pr-f"></div><div class="wk-progress"><i></i></div><div class="wk-dlg-b"><button class="wk-btn" disabled>取消</button></div>`);
    const w = WK.win('unz' + n.id, {title: '正在复制...', icon: 'zip', w: 400, h: 'auto', body, resize: false, modal: true, cls: 'wk-dlgwin', silent: true});
    WK._center(w);
    const steps = Math.max(files.length, 1);
    for (let i = 0; i < steps; i++) { body.querySelector('.wk-pr-f').textContent = files[i] || n.n; body.querySelector('.wk-progress i').style.width = ((i + 1) / steps * 100) + '%'; WK.sfx.hdd(); await sleep(RM ? 40 : 180 + Math.random() * 220); }
    WK.close(w.id);
    S().f['@unz:' + n.id] = 1; WK.save();
  }
  if (nav) nav(n._p); else WK.apps.explorer(n._p);
};
WK.openNode = async (n, o = {}) => {
  if (typeof n === 'string') n = WK.fsFind(n);
  if (!n) return;
  if (n.t === 'pc') return o.nav ? o.nav('我的电脑') : WK.apps.explorer('我的电脑');
  if (n.t === 'bin') return WK.apps.bin();
  if (n.t === 'evidence') return WK.apps.evidence();
  { const lk = n._parent && WK.lockedBy(n._parent); if (lk && !(await unlockNode(lk))) return; }
  if (n.lock && !unlocked(n)) { if (!(await unlockNode(n))) return; }
  WK.markRead(n.id);
  WK.emit('open', n);
  if (n.onOpen) { const r = call(n.onOpen, WK, n); if (r === false) return; }
  switch (n.t) {
    case 'dir': return o.nav ? o.nav(n._p) : WK.apps.explorer(n._p);
    case 'zip': return zipOpen(n, o.nav);
    case 'txt': return WK.apps.notepad(n.n, n.text || '', {ro: true, node: n});
    case 'doc': return WK.apps.docview(n);
    case 'img': return WK.apps.viewer(n);
    case 'html': return WK.apps.htmlwin(n);
    case 'xls': return WK.apps.sheet(n);
    case 'app': if (WK.apps[n.app]) return WK.apps[n.app](n.arg); return WK.msg(n.n, `${WK._mx('Windows ', '系统')}无法打开“${esc(n.n)}”。<br>找不到程序。`, 'err');
    case 'lnk':
      if (n.app) return WK.launch(n.app, n.arg);
      if (n.url) return WK.apps.browser(n.url);
      if (n.to) { const t = WK.fsFind(n.to); if (!t || !vis(t)) return WK.msg('快捷方式存在问题', `此快捷方式所指向的项目“${esc(n.to.split('\\').pop())}”已更改或移动，因此该快捷方式无法正常工作。`, 'warn'); return t.t === 'dir' ? (o.nav ? o.nav(t._p) : WK.apps.explorer(t._p)) : WK.openNode(t); }
      return;
    case 'bad': return WK.msg(n.errTitle || n.n, n.err || `无法打开“${esc(n.n)}”。<br>文件已损坏或格式不受支持。`, 'err');
  }
  return WK.msg(n.n, `${WK._mx('Windows ', '系统')}无法打开此文件：<br><br>文件：${esc(n.n)}`, 'warn');
};
WK.openPath = path => {
  const n = WK.fsFind(path);
  if (!n || (n !== PC && n !== BIN && n !== EVID && n !== DESK && n !== DOCS && n._parent && !vis(n))) return WK.msg(String(path).split('\\').pop() || '路径', `${WK._mx('Windows ', '系统')}找不到文件“${esc(path)}”。请确定文件名是否正确后，再试一次。要搜索文件，请单击“开始”按钮，然后单击“搜索”。`, 'err');
  if (n.t === 'dir' || n === ROOT) return WK.apps.explorer(n._p || path);
  return WK.openNode(n);
};

/* ---------------- 右键菜单 ---------------- */
WK.nodeMenu = (n, x, y, o = {}) => {
  const items = [{t: n.t === 'zip' && !S().f['@unz:' + n.id] ? '全部解压缩...' : '打开(O)', b: true, fn: () => o.open ? o.open(n) : WK.openNode(n)}];
  if (n.t === 'dir' && n !== PC) items.push({t: '在新窗口中打开(E)', fn: () => WK.openNode(n)});
  if (o.extra) items.push(...o.extra);
  if (n.ev) items.push({sep: 1}, {t: WK.hasEv(n.ev.id) ? `已在${WK.L('evidence')}中` : `添加到${WK.L('evidence')}`, ic: 'evidence', dis: WK.hasEv(n.ev.id), fn: () => WK.addEv(n.ev.id, n.ev.title || n.n, n.ev.src || n._p || n.n)});
  if (n.t !== 'pc' && n.t !== 'bin' && n.t !== 'evidence' && !o.noEdit) items.push({sep: 1}, {t: '剪切(T)', dis: true}, {t: '复制(C)', dis: true}, {sep: 1}, {t: '删除(D)', fn: () => WK.msg('删除文件', `无法删除 ${esc(n.n)}：拒绝访问。<br><br>请确定磁盘未满或未被写保护而且文件未被使用。`, 'err')}, {t: '重命名(M)', fn: () => WK.msg('重命名', `无法重命名 ${esc(n.n)}：拒绝访问。`, 'err')});
  items.push({sep: 1}, {t: '属性(R)', fn: () => n.t === 'bin' ? WK.msg(WK.L('bin') + ' 属性', WK.L('bin') + '的最大空间：驱动器的 10%', 'info') : WK.apps.props(n)});
  return WK.menu(x, y, items);
};

/* ---------------- 桌面 ---------------- */
let deskSel = null;
/* 选中的图标名字会展开成多行：展开出来的部分浮在后面的图标上面，不改变这一格的占位高度（否则同列后面的图标会被挤到下一列） */
const keepSlot = (b, on) => {
  b.style.marginBottom = ''; b.style.position = ''; b.style.zIndex = '';
  if (!on || !b.isConnected) return;
  b.classList.remove('sel'); const h0 = b.offsetHeight;
  b.classList.add('sel'); const h1 = b.offsetHeight;
  if (h1 > h0) { b.style.marginBottom = (h0 - h1) + 'px'; b.style.position = 'relative'; b.style.zIndex = '2'; }
};
const binFull = () => (G().bin || []).some(b => vis(b) && !(S().vars.__binR || {})[binId(b)]);
WK.renderDesk = () => {
  const box = $('.wk-icons'); if (!box) return;
  const items = [PC, BIN].concat(G().evidence ? [EVID] : [], WK.fsKids(DESK));
  box.innerHTML = '';
  for (const it of items) {
    const b = h('button', 'wk-di' + (it.hidden ? ' wk-hid' : '') + (deskSel === it.id ? ' sel' : ''), `${WK.nodeIcon(it)}<span class="wk-din"></span>`);
    b.querySelector('.wk-din').textContent = it.t === 'pc' ? WK.L('pc') : (it.t === 'bin' && it.n === '回收站') ? WK.L('bin') : (it.t === 'evidence' && it.n === '证据夹') ? WK.L('evidence') : it.n;
    b.setAttribute('role', 'listitem'); b.title = it.n;
    b.dataset.id = it.id;
    const sel = () => { deskSel = it.id; $$('.wk-di', box).forEach(x => { x.classList.toggle('sel', x === b); if (x !== b) keepSlot(x, false); }); keepSlot(b, true); };
    b.onclick = e => { sel(); if (coarse() || narrow()) { if (!b._lp || Date.now() - b._lp > 700) WK.openNode(it); } };
    b.ondblclick = () => { if (!coarse() && !narrow()) WK.openNode(it); };
    b.onkeydown = e => { if (e.key === 'Enter') WK.openNode(it); };
    b.oncontextmenu = e => { e.preventDefault(); e.stopPropagation(); sel(); WK.nodeMenu(it, e.clientX, e.clientY, {noEdit: it.t === 'pc' || it.t === 'bin' || it.t === 'evidence'}); };
    longPress(b, e => { sel(); WK.nodeMenu(it, e.clientX, e.clientY); });
    box.appendChild(b);
  }
  { const cur = $('.wk-di.sel', box); if (cur) keepSlot(cur, true); }
  const wall = $('.wk-wall');
  if (wall && !wall._ctx) {
    wall._ctx = 1;
    const deskMenu = e => { if (e.target.closest('.wk-di')) return; e.preventDefault(); WK.menu(e.clientX, e.clientY, [{t: '排列图标(I)', dis: true}, {t: '刷新(E)', fn: () => { WK.renderDesk(); }}, {sep: 1}, {t: '粘贴(P)', dis: true}, {t: '新建(W)', dis: true}, {sep: 1}, {t: '属性(R)', fn: () => WK.apps.ctrl()}]); };
    for (const el of [wall, box]) { el.addEventListener('contextmenu', deskMenu); }
    box.addEventListener('click', e => { if (!e.target.closest('.wk-di')) { deskSel = null; $$('.wk-di', box).forEach(x => { x.classList.remove('sel'); keepSlot(x, false); }); } });
  }
};
WK.onChange(() => WK.renderDesk());

/* ---------------- 属性窗 ---------------- */
const longDate = s => { const d = WK.parseDT(s); if (!d) return s; const sec = hash(s) % 60; return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日，${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(sec)}`; };
WK.apps.props = n => {
  if (typeof n === 'string') n = WK.fsFind(n);
  if (!n) return;
  const m = WK.metaOf(n);
  const loc = n._parent ? (n._parent._p || '') : '';
  const size = n.t === 'dir' ? '' : m.size;
  const bytes = n.t === 'dir' ? 0 : bytesOf(n);
  const w = WK.win('props:' + n.id, {title: `${dispName(n)} 属性`, icon: iconName(n), w: 370, h: 470, resize: false, cls: 'wk-props'});
  const opener = {txt: WK.L('notepad'), doc: WK.L('wordFull', 'Microsoft Office Word', 'word'), img: WK.L('viewer'), html: WK.L('browser'), xls: WK.L('excelFull', 'Microsoft Office Excel', 'excel'), zip: '压缩(zipped)文件夹', lnk: '', app: '', bad: '未知应用程序'}[n.t];
  w.body.innerHTML = `<div class="wk-tabs"><button class="on" data-t="0">常规</button>${n.t !== 'dir' ? '<button data-t="1">摘要</button>' : ''}</div><div class="wk-tabp">
  <div class="wk-tp" data-p="0"><div class="wk-pp-h">${WK.nodeIcon(n)}<input class="wk-inp" value="${esc(dispName(n))}" readonly></div><hr>
  <table class="wk-kv"><tr><td>文件类型：</td><td>${esc(typeName(n))}</td></tr>${opener ? `<tr><td>打开方式：</td><td>${esc(opener)} <button class="wk-btn sm" disabled>更改(C)...</button></td></tr>` : ''}</table><hr>
  <table class="wk-kv"><tr><td>位置：</td><td class="wk-sel">${esc(loc)}</td></tr>${n.t !== 'dir' ? `<tr><td>大小：</td><td>${esc(size)} (${bytes.toLocaleString('en-US')} 字节)</td></tr><tr><td>占用空间：</td><td>${esc(kb(Math.ceil(bytes / 4096) * 4096))} (${(Math.ceil(bytes / 4096) * 4096).toLocaleString('en-US')} 字节)</td></tr>` : `<tr><td>包含：</td><td>${(n.kids || []).filter(vis).filter(k => k.t !== 'dir').length} 个文件，${(n.kids || []).filter(vis).filter(k => k.t === 'dir').length} 个文件夹</td></tr>`}</table><hr>
  <table class="wk-kv"><tr><td>创建时间：</td><td>${esc(longDate(m.created))}</td></tr><tr><td>修改时间：</td><td>${esc(longDate(m.modified))}</td></tr><tr><td>访问时间：</td><td>${esc(longDate(m.accessed))}</td></tr></table><hr>
  <table class="wk-kv"><tr><td>属性：</td><td><label><input type="checkbox" disabled ${m.readonly ? 'checked' : ''}> 只读(R)</label> <label><input type="checkbox" disabled ${n.hidden ? 'checked' : ''}> 隐藏(H)</label> <button class="wk-btn sm" disabled>高级(D)...</button></td></tr></table></div>
  <div class="wk-tp" data-p="1" hidden><fieldset class="wk-gb"><legend>摘要信息</legend><table class="wk-kv wide"><tr><td>标题(T)：</td><td><input class="wk-inp" readonly value="${esc(m.title || '')}"></td></tr><tr><td>主题(S)：</td><td><input class="wk-inp" readonly value="${esc(m.subject || '')}"></td></tr><tr><td>作者(U)：</td><td><input class="wk-inp" readonly value="${esc(m.author || '')}"></td></tr><tr><td>单位(O)：</td><td><input class="wk-inp" readonly value="${esc(m.company || '')}"></td></tr><tr><td>类别(C)：</td><td><input class="wk-inp" readonly value="${esc(m.category || '')}"></td></tr><tr><td>关键字(K)：</td><td><input class="wk-inp" readonly value="${esc(m.keywords || '')}"></td></tr><tr><td>备注(E)：</td><td><textarea class="wk-inp" readonly rows="4">${esc(m.comment || '')}</textarea></td></tr></table></fieldset></div>
  </div><div class="wk-dlg-b r">${n.ev ? `<button class="wk-btn wk-pp-ev" ${WK.hasEv(n.ev.id) ? 'disabled' : ''}>${WK.hasEv(n.ev.id) ? `已在${WK.L('evidence')}` : `添加到${WK.L('evidence')}`}</button><span class="sp"></span>` : ''}<button class="wk-btn wk-def wk-pp-ok">确定</button><button class="wk-btn wk-pp-no">取消</button><button class="wk-btn" disabled>应用(A)</button></div>`;
  WK.tabs(w.body);
  w.body.querySelector('.wk-pp-ok').onclick = w.body.querySelector('.wk-pp-no').onclick = () => w.close();
  const evb = w.body.querySelector('.wk-pp-ev'); if (evb) evb.onclick = () => { WK.addEv(n.ev.id, n.ev.title || n.n, n.ev.src || n._p || n.n); evb.disabled = true; evb.textContent = `已在${WK.L('evidence')}`; };
  WK.markRead('props:' + n.id);
  WK.emit('props', n);
  return w;
};
/* 选项卡通用：.wk-tabs button[data-t] ↔ .wk-tp[data-p] */
WK.tabs = (root, onSwitch) => {
  const bs = $$('.wk-tabs button', root);
  bs.forEach(b => b.onclick = () => { bs.forEach(x => x.classList.toggle('on', x === b)); $$('.wk-tp', root).forEach(p => p.hidden = p.dataset.p !== b.dataset.t); call(onSwitch, b.dataset.t); });
};

/* ---------------- 回收站 ---------------- */
WK.restored = id => !!(S().vars.__binR || {})[id];
WK.apps.bin = () => {
  const w = WK.win('bin', {title: WK.L('bin'), icon: 'binfull', w: 720, h: 440, cls: 'wk-ex wk-binw'});
  let sel = null;
  const items = () => (G().bin || []).filter(b => vis(b) && !WK.restored(binId(b)));
  const restore = async b => {
    if (b.noRestore) return WK.msg('还原', `无法还原“${esc(b.n)}”。<br>${esc(b.noRestoreMsg || '原位置已不存在。只能查看此文件。')}`, 'err');
    const rs = S().vars.__binR = S().vars.__binR || {};
    rs[binId(b)] = 1; WK.save(1);
    buildFS(); WK.sfx.click();
    WK.emit('restore', b); WK.runWhen(); WK.changed();
  };
  const draw = () => {
    const L = items();
    w.setIcon(L.length ? 'binfull' : 'bin');
    w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-ex-tb"><button class="wk-tbt" disabled>${WK.IC.back}<span>后退</span></button><button class="wk-tbt" disabled>${WK.IC.fwd}</button><span class="wk-tsep"></span><button class="wk-tbt wk-b-search">${WK.IC.search}<span>搜索</span></button><button class="wk-tbt" disabled>${WK.IC.folders}<span>文件夹</span></button></div><div class="wk-ex-ad"><span>地址(D)</span><div class="wk-ad-f"><i>${WK.IC.bin}</i><input value="${esc(WK.L('bin'))}" readonly></div><button class="wk-go">${WK.IC.go}<span>转到</span></button></div>
    <div class="wk-ex-main"><div class="wk-ex-side"><div class="wk-tp-box"><b>${esc(WK.L('bin'))}任务</b><a class="wk-bn-empty">${WK.IC.bin}清空${esc(WK.L('bin'))}</a><a class="wk-bn-all">${WK.IC.back}还原所有项目</a>${sel ? `<a class="wk-bn-one">${WK.IC.back}还原此项目</a>` : ''}</div><div class="wk-tp-box"><b>其它位置</b><a data-go="桌面">${WK.IC.desktop}桌面</a>${DOCS ? `<a data-go="我的文档">${WK.IC.docs}${esc(WK.L('docs'))}</a>` : ''}<a data-go="我的电脑">${WK.IC.pc}${esc(WK.L('pc'))}</a></div><div class="wk-tp-box"><b>详细信息</b><p class="wk-tp-d">${sel ? (() => { const b = L.find(x => binId(x) === sel); return b ? `<b>${esc(b.n)}</b>${esc(typeName(b))}<br>删除日期：${esc((b.meta && b.meta.deleted) || WK.metaOf(b).modified)}` : ''; })() : `<b>${esc(WK.L('bin'))}</b>系统文件夹`}</p></div></div>
    <div class="wk-ex-list wk-v-details">${L.length ? `<table class="wk-dt"><thead><tr><th>名称</th><th>原位置</th><th>删除日期</th><th>大小</th><th>类型</th></tr></thead><tbody>${L.map(b => { const m = WK.metaOf(b); return `<tr data-id="${esc(binId(b))}" class="${sel === binId(b) ? 'sel' : ''}" tabindex="0"><td>${WK.nodeIcon(b)}<span>${esc(b.n)}</span></td><td>${esc((b.meta && b.meta.from) || '')}</td><td>${esc((b.meta && b.meta.deleted) || m.modified)}</td><td class="r">${esc(m.size || '')}</td><td>${esc(typeName(b))}</td></tr>`; }).join('')}</tbody></table>` : '<p class="wk-empty">' + esc(WK.L('bin')) + '是空的。</p>'}</div></div>
    <div class="wk-sbar"><span>${L.length} 个对象</span><span></span></div>`;
    WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', [{t: '清空' + WK.L('bin') + '(B)', fn: emptyBin}, {sep: 1}, {t: '关闭(C)', fn: () => w.close()}]], ['编辑(E)', [{t: '全选(A)', dis: true}]], ['查看(V)', [{t: '详细信息(D)', on: 1}]], ['收藏(A)', [{t: '添加到收藏夹...', dis: true}]], ['工具(T)', [{t: '文件夹选项(O)...', fn: () => WK.apps.folderOpts()}]], ['帮助(H)', [{t: WK._mx('关于 Windows(A)', '关于 ' + WK.L('os')), fn: about}]]]);
    w.body.querySelectorAll('tr[data-id]').forEach(tr => {
      const b = L.find(x => binId(x) === tr.dataset.id);
      tr.onclick = () => { sel = tr.dataset.id; draw(); if (coarse() || narrow()) WK.openNode(b); };
      tr.ondblclick = () => WK.openNode(b);
      tr.onkeydown = e => { if (e.key === 'Enter') WK.openNode(b); };
      const ctx = e => { sel = tr.dataset.id; draw(); WK.menu(e.clientX, e.clientY, [{t: '还原(E)', b: true, fn: () => restore(b)}, {t: '查看(V)', fn: () => WK.openNode(b)}, {sep: 1}, {t: '剪切(T)', dis: true}, {t: '删除(D)', fn: () => WK.msg('删除文件', '无法删除：拒绝访问。', 'err')}, b.ev ? {t: WK.hasEv(b.ev.id) ? `已在${WK.L('evidence')}中` : `添加到${WK.L('evidence')}`, dis: WK.hasEv(b.ev.id), fn: () => WK.addEv(b.ev.id, b.ev.title || b.n, WK.L('bin'))} : null, {sep: 1}, {t: '属性(R)', fn: () => WK.apps.props(b)}]); };
      tr.oncontextmenu = e => { e.preventDefault(); ctx(e); };
      longPress(tr, ctx);
    });
    const one = w.body.querySelector('.wk-bn-one'); if (one) one.onclick = () => { const b = L.find(x => binId(x) === sel); if (b) restore(b); };
    w.body.querySelector('.wk-bn-all').onclick = async () => { for (const b of L) if (!b.noRestore) await restore(b); if (L.some(b => b.noRestore)) WK.msg('还原', '有些项目无法还原。', 'warn'); };
    w.body.querySelector('.wk-bn-empty').onclick = emptyBin;
    w.body.querySelector('.wk-b-search').onclick = () => WK.apps.search();
    w.body.querySelectorAll('[data-go]').forEach(a => a.onclick = () => WK.openPath(a.dataset.go));
    WK._skin('bin', w, {draw});
  };
  const emptyBin = async () => { if (!items().length) return; const r = await WK.msg('确认删除多个文件', `确实要删除这 ${items().length} 项吗？`, 'q', ['是(Y)', '否(N)']); if (r === 0) WK.msg('删除文件', '无法删除文件：文件正在被另一个人或程序使用。<br><br>关闭任何可能使用这个文件的程序，然后重试。', 'err'); };
  draw();
  w._cleanup = WK.onChange(draw);
  WK.markRead('回收站');
  return w;
};
const about = () => WK.msg(WK._mx('关于 Windows', '关于'), WK._mx(`${WK._logoHTML ? '' : ''}<b>Microsoft ® Windows</b><br>版本 5.1 (内部版本 2600.xpsp_sp3_gdr.080814-1236 : Service Pack 3)<br>版权所有 © 1981-2007 Microsoft Corporation<br><br>此产品使用权属于：<br>${esc(WK.user().name || '用户')}`, `<b>${esc(WK.L('os'))}</b><br>版本 25H2（OS 内部版本 26200.7462）<br><br>此产品已授权给：<br>${esc(WK.user().name || '用户')}`), 'info');
WK._about = about;
WK.apps.folderOpts = () => {
  const w = WK.win('folderopts', {title: '文件夹选项', icon: 'folder', w: 380, h: 'auto', resize: false, cls: 'wk-dlgwin', modal: true});
  w.body.innerHTML = `<div class="wk-tabs"><button>常规</button><button class="on">查看</button><button>文件类型</button></div><div class="wk-tabp"><fieldset class="wk-gb"><legend>高级设置</legend><label class="wk-ck"><input type="checkbox" class="fo-h" ${showHidden() ? 'checked' : ''}> 显示所有文件和文件夹</label><label class="wk-ck"><input type="checkbox" disabled> 隐藏已知文件类型的扩展名</label><label class="wk-ck"><input type="checkbox" checked disabled> 在标题栏显示完整路径</label></fieldset></div><div class="wk-dlg-b r"><button class="wk-btn wk-def">确定</button><button class="wk-btn">取消</button></div>`;
  WK._center(w);
  const [ok, no] = w.body.querySelectorAll('.wk-dlg-b button');
  ok.onclick = () => { S().vars.__showHidden = w.body.querySelector('.fo-h').checked ? 1 : 0; WK.save(); WK.changed(); w.close(); };
  no.onclick = () => w.close();
};
})();

/* ===== src/40-apps.js ===== */
/* =====================================================================
   40-apps.js：资源管理器、记事本、图片查看器、Word 查看器、HTML 窗口、
   Excel 表格、搜索、运行、证据夹、笔记、控制面板、扫雷
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, narrow, coarse, hash, call, longPress} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const about = () => WK._about();

/* ======================= 资源管理器 ======================= */
const exWins = new Set();
let exN = 0;
WK.apps.explorer = (path, o = {}) => {
  path = path || (WK.fsDocs() ? WK.fsDocs()._p : '我的电脑');
  { const n0 = WK.fsFind(path), lk0 = n0 && WK.lockedBy && WK.lockedBy(n0); if (lk0) { WK.unlockNode(lk0).then(ok => { if (ok) WK.apps.explorer(path, o); }); return; } }
  const id = o.id || 'ex' + (++exN);
  const w = WK.win(id, {title: '', icon: 'folder', w: 760, h: 500, cls: 'wk-ex'});
  const st = {path, hist: [path], hi: 0, view: S().vars.__exView || 'icons', sel: null};
  exWins.add(w);
  const nav = (p, push = true) => {
    const n = WK.fsFind(p);
    if (!n) return WK.msg(String(p), `${WK._mx('Windows ', '系统')}找不到“${esc(p)}”。请检查拼写并重试。`, 'err');
    { const lk = WK.lockedBy && WK.lockedBy(n); if (lk) { WK.unlockNode(lk).then(ok => { if (ok) nav(p, push); }); return; } }
    st.path = n._p || p; st.sel = null;
    if (push) { st.hist = st.hist.slice(0, st.hi + 1); st.hist.push(st.path); st.hi = st.hist.length - 1; }
    WK.markRead(n.id); draw();
  };
  w.nav = nav;
  const draw = () => {
    const cur = WK.fsFind(st.path);
    if (!cur) { w.close(); return; }
    const isPC = cur.t === 'pc';
    const title = isPC ? WK.L('pc') : cur === WK.fsDesktop() ? '桌面' : cur === WK.fsDocs() ? WK.L('docs') : WK.dispName(cur);
    w.setTitle(title); w.setIcon(isPC ? 'pc' : cur.t === 'zip' ? 'zip' : cur === WK.fsDocs() ? 'docs' : 'folder');
    const kids = isPC ? WK.fsKids(WK.fsRoot()) : WK.fsKids(cur);
    const parent = isPC ? null : cur._parent && cur._parent !== WK.fsRoot() ? cur._parent : (cur._parent === WK.fsRoot() ? WK._PC : null);
    const selN = kids.find(k => k.id === st.sel);
    const otherLinks = [parent && parent !== WK._PC ? [parent._p, 'folder', WK.dispName(parent)] : null, ['桌面', 'desktop', '桌面'], WK.fsDocs() && cur !== WK.fsDocs() ? ['我的文档', 'docs', WK.L('docs')] : null, !isPC ? ['我的电脑', 'pc', WK.L('pc')] : null, ['回收站', 'bin', WK.L('bin')]].filter(Boolean);
    const sideHTML = selN => {
      const m = selN ? WK.metaOf(selN) : null;
      const tasks = isPC ? `<div class="wk-tp-box"><b>系统任务</b><a data-act="sysinfo">${WK.IC.dinfo}查看系统信息</a><a data-act="ctrl">${WK.IC.ctrl}更改一个设置</a></div>`
        : `<div class="wk-tp-box"><b>文件和文件夹任务</b>${selN ? `<a data-act="props">${WK.IC.dinfo}查看这个${selN.t === 'dir' ? '文件夹' : '文件'}的属性</a>${selN.ev ? `<a data-act="ev">${WK.IC.evidence}${WK.hasEv(selN.ev.id) ? `已在${WK.L('evidence')}中` : `添加到${WK.L('evidence')}`}</a>` : ''}<a data-act="del">${WK.IC.derr}删除这个${selN.t === 'dir' ? '文件夹' : '文件'}</a>` : `<a data-act="newdir">${WK.IC.folder}创建一个新文件夹</a><a data-act="search">${WK.IC.search}搜索这个文件夹</a>`}</div>`;
      const detail = selN ? `<b>${esc(selN.n)}</b>${esc(WK.typeName(selN))}${selN.t !== 'dir' ? `<br>修改日期：${esc(m.modified)}<br>大小：${esc(m.size || '')}` : ''}${m.author ? `<br>作者：${esc(m.author)}` : ''}` : `<b>${esc(title)}</b>${isPC ? '系统文件夹' : esc(WK.typeName(cur))}${!isPC && cur.t !== 'zip' ? `<br>修改日期：${esc(WK.metaOf(cur).modified)}` : ''}`;
      return `${tasks}<div class="wk-tp-box"><b>其它位置</b>${otherLinks.map(([p, ic, n]) => `<a data-go="${esc(p)}">${WK.IC[ic]}${esc(n)}</a>`).join('')}</div><div class="wk-tp-box"><b>详细信息</b><p class="wk-tp-d">${detail}</p></div>`;
    };
    const item = k => {
      const nm = esc(isPC ? WK.dispName(k) : k.n), mk = WK.metaOf(k);
      const cls = 'wk-fi' + (k.hidden ? ' wk-hid' : '') + (st.sel === k.id ? ' sel' : '') + (WK.isRead(k.id) ? '' : ' wk-new');
      if (st.view === 'details') return `<tr class="${cls}" data-id="${esc(k.id)}" tabindex="0"><td>${WK.nodeIcon(k)}<span>${nm}</span></td><td class="r">${k.t === 'dir' ? '' : esc(mk.size || '')}</td><td>${esc(WK.typeName(k))}</td><td>${k.t === 'dir' && isPC ? '' : esc(mk.modified)}</td></tr>`;
      if (st.view === 'tiles' || isPC) return `<button class="${cls} wk-tile" data-id="${esc(k.id)}">${WK.nodeIcon(k)}<span class="wk-fin"><b>${nm}</b><small>${esc(WK.typeName(k))}</small>${k.t !== 'dir' ? `<small>${esc(mk.size || '')}</small>` : ''}</span></button>`;
      return `<button class="${cls}" data-id="${esc(k.id)}">${WK.nodeIcon(k)}<span class="wk-fin">${nm}</span></button>`;
    };
    let list;
    if (!kids.length) list = '<p class="wk-empty">此文件夹为空。</p>';
    else if (isPC) { const hd = kids.filter(k => !k.drive || k.drive === 'hd'), rm = kids.filter(k => k.drive === 'cd' || k.drive === 'usb'), other = []; list = `<div class="wk-grp"><h4>硬盘</h4><div class="wk-grp-l">${hd.map(item).join('')}</div></div>${rm.length ? `<div class="wk-grp"><h4>有可移动存储的设备</h4><div class="wk-grp-l">${rm.map(item).join('')}</div></div>` : ''}${other.join('')}`; }
    else if (st.view === 'details') list = `<table class="wk-dt"><thead><tr><th>名称</th><th>大小</th><th>类型</th><th>修改日期</th></tr></thead><tbody>${kids.map(item).join('')}</tbody></table>`;
    else list = kids.map(item).join('');
    const sz = kids.filter(k => k.t !== 'dir').reduce((a, k) => a + (parseFloat(String(WK.metaOf(k).size).replace(/,/g, '')) || 0) * (/MB/.test(WK.metaOf(k).size) ? 1024 : 1), 0);
    w.body.innerHTML = `<div class="wk-mbar-box"></div>
    <div class="wk-ex-tb"><button class="wk-tbt wk-b-back" ${st.hi > 0 ? '' : 'disabled'} title="后退">${WK.IC.back}<span>后退</span><em>▾</em></button><button class="wk-tbt wk-b-fwd" ${st.hi < st.hist.length - 1 ? '' : 'disabled'} title="前进">${WK.IC.fwd}<em>▾</em></button><button class="wk-tbt wk-b-up" ${parent ? '' : 'disabled'} title="向上">${WK.IC.up}</button><span class="wk-tsep"></span><button class="wk-tbt wk-b-search">${WK.IC.search}<span>搜索</span></button><button class="wk-tbt" disabled>${WK.IC.folders}<span>文件夹</span></button><span class="wk-tsep"></span><button class="wk-tbt wk-b-view" title="查看">${WK.IC.views}<em>▾</em></button></div>
    <div class="wk-ex-ad"><span>地址(<u>D</u>)</span><div class="wk-ad-f"><i>${WK.nodeIcon(cur)}</i><input value="${esc(isPC ? WK.L('pc') : cur._p)}" spellcheck="false" aria-label="地址"></div><button class="wk-go">${WK.IC.go}<span>转到</span></button></div>
    <div class="wk-ex-main"><div class="wk-ex-side">${sideHTML(selN)}</div>
    <div class="wk-ex-list wk-v-${isPC ? 'tiles' : st.view}" tabindex="0">${list}</div></div>
    <div class="wk-sbar"><span>${kids.length} 个对象${S().vars.__showHidden ? '' : ''}</span><span>${sz ? (sz > 1024 ? (sz / 1024).toFixed(1) + ' MB' : Math.round(sz) + ' KB') : ''}</span><span class="wk-sb-z">${WK.IC.pc}${esc(WK.L('pc'))}</span></div>`;
    WK.menubar(w.body.querySelector('.wk-mbar-box'), [
      ['文件(F)', () => [selN ? {t: '打开(O)', b: true, fn: () => open(selN)} : {t: '新建(W)', dis: true}, {sep: 1}, {t: '属性(R)', dis: !selN, fn: () => selN && WK.apps.props(selN)}, {sep: 1}, {t: '关闭(C)', fn: () => w.close()}]],
      ['编辑(E)', [{t: '撤销(U)', dis: true}, {sep: 1}, {t: '剪切(T)', dis: true}, {t: '复制(C)', dis: true}, {t: '粘贴(P)', dis: true}, {sep: 1}, {t: '全选(A)', dis: true}]],
      ['查看(V)', () => [{t: '平铺(S)', on: st.view === 'tiles', fn: () => setView('tiles')}, {t: '图标(N)', on: st.view === 'icons', fn: () => setView('icons')}, {t: '详细信息(D)', on: st.view === 'details', fn: () => setView('details')}, {sep: 1}, {t: '刷新(R)', fn: draw}]],
      ['收藏(A)', [{t: '添加到收藏夹(A)...', dis: true}, {t: '整理收藏夹(O)...', dis: true}]],
      ['工具(T)', [{t: '映射网络驱动器(N)...', dis: true}, {sep: 1}, {t: '文件夹选项(O)...', fn: () => WK.apps.folderOpts()}]],
      ['帮助(H)', [{t: WK._mx('关于 Windows(A)', '关于 ' + WK.L('os')), fn: about}]]
    ]);
    const q = s => w.body.querySelector(s);
    q('.wk-b-back').onclick = () => { if (st.hi > 0) { st.hi--; nav(st.hist[st.hi], false); } };
    q('.wk-b-fwd').onclick = () => { if (st.hi < st.hist.length - 1) { st.hi++; nav(st.hist[st.hi], false); } };
    q('.wk-b-up').onclick = () => parent && nav(parent._p);
    q('.wk-b-search').onclick = () => WK.apps.search({where: isPC ? '' : st.path});
    q('.wk-b-view').onclick = e => WK.menuAt(e.currentTarget, [{t: '平铺(S)', on: st.view === 'tiles', fn: () => setView('tiles')}, {t: '图标(N)', on: st.view === 'icons', fn: () => setView('icons')}, {t: '详细信息(D)', on: st.view === 'details', fn: () => setView('details')}]);
    const ad = q('.wk-ex-ad input');
    const go = () => { const v = ad.value.trim(); if (!v) return; if (WK.apps[v] || /^(https?:\/\/|www\.)/i.test(v)) return WK.launch(v); const n = WK.fsFind(v); if (n && (n.t === 'dir' || n.t === 'pc' || n.t === 'zip')) nav(v); else if (n) WK.openNode(n); else WK.msg(v, `Windows 找不到“${esc(v)}”。请检查拼写并重试。`, 'err'); };
    q('.wk-go').onclick = go; ad.onkeydown = e => { if (e.key === 'Enter') go(); }; ad.onfocus = () => ad.select();
    const side = q('.wk-ex-side');
    side.onclick = e => {
      const g = e.target.closest('[data-go]'); if (g) { const p = g.dataset.go; if (p === '回收站') WK.apps.bin(); else nav(p); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const k = a.dataset.act, sn = kids.find(x => x.id === st.sel);
      if (k === 'props' && sn) WK.apps.props(sn);
      if (k === 'ev' && sn && sn.ev) WK.addEv(sn.ev.id, sn.ev.title || sn.n, sn.ev.src || sn._p);
      if (k === 'del' && sn) WK.msg('删除文件', `无法删除 ${esc(sn.n)}：拒绝访问。`, 'err');
      if (k === 'newdir') WK.msg('新建文件夹', '无法创建文件夹：拒绝访问。<br><small>（这台电脑的磁盘被设置为只读。）</small>', 'err');
      if (k === 'search') WK.apps.search({where: st.path});
      if (k === 'sysinfo') WK.msg('系统属性', WK._mx(`<b>系统：</b><br>Microsoft Windows XP<br>Home Edition<br>版本 2002 Service Pack 3<br><br><b>注册到：</b><br>${esc(WK.user().name || '')}<br><br><b>计算机：</b><br>Intel(R) Pentium(R) Dual CPU<br>2.00 GHz，1.00 GB 的内存`, `<b>系统：</b><br>${esc(WK.L('os'))} 专业版<br>版本 25H2<br><br><b>当前用户：</b><br>${esc(WK.user().name || '')}<br><br><b>设备规格：</b><br>处理器 Intel(R) Core(TM) Ultra 7<br>机带 RAM 32.0 GB`), 'info');
      if (k === 'ctrl') WK.apps.ctrl();
    };
    const lst = q('.wk-ex-list');
    lst.querySelectorAll('[data-id]').forEach(el => {
      const k = kids.find(x => x.id === el.dataset.id); if (!k) return;
      const sel = () => { st.sel = k.id; lst.querySelectorAll('.wk-fi').forEach(x => x.classList.toggle('sel', x === el)); side.innerHTML = sideHTML(k); };
      el.onclick = e => { sel(); if ((coarse() || narrow()) && (!el._lp || Date.now() - el._lp > 700)) open(k); };
      el.ondblclick = () => { if (!coarse() && !narrow()) open(k); };
      el.onkeydown = e => { if (e.key === 'Enter') open(k); };
      el.oncontextmenu = e => { e.preventDefault(); e.stopPropagation(); sel(); WK.nodeMenu(k, e.clientX, e.clientY, {open}); };
      longPress(el, e => { sel(); WK.nodeMenu(k, e.clientX, e.clientY, {open}); });
    });
    lst.oncontextmenu = e => { if (e.target.closest('[data-id]')) return; e.preventDefault(); WK.menu(e.clientX, e.clientY, [{t: '查看(V)', dis: true}, {t: '平铺(S)', on: st.view === 'tiles', fn: () => setView('tiles')}, {t: '图标(N)', on: st.view === 'icons', fn: () => setView('icons')}, {t: '详细信息(D)', on: st.view === 'details', fn: () => setView('details')}, {sep: 1}, {t: '刷新(E)', fn: draw}, {sep: 1}, {t: '属性(R)', fn: () => isPC ? WK.msg('系统属性', WK._mx('Microsoft Windows XP', WK.L('os')), 'info') : WK.apps.props(cur)}]); };
    lst.onclick = e => { if (!e.target.closest('[data-id]') && st.sel) { st.sel = null; lst.querySelectorAll('.wk-fi').forEach(x => x.classList.remove('sel')); side.innerHTML = sideHTML(null); } };
    WK._skin('explorer', w, {st, cur, isPC, kids, parent, title, nav, setView, draw, open});
  };
  const refreshTasks = () => { const sc = w.body.querySelector('.wk-ex-list'); const top = sc ? sc.scrollTop : 0; draw(); const sc2 = w.body.querySelector('.wk-ex-list'); if (sc2) sc2.scrollTop = top; };
  const setView = v => { st.view = v; S().vars.__exView = v; WK.save(); draw(); };
  const open = k => WK.openNode(k, {nav: k.t === 'dir' || k.t === 'zip' || k.t === 'pc' ? nav : null});
  draw();
  w._cleanup = (() => { const off = WK.onChange(() => { if (w.el.isConnected) refreshTasks(); }); return () => { off(); exWins.delete(w); }; })();
  const n0 = WK.fsFind(path); if (n0) WK.markRead(n0.id);
  return w;
};

/* 查看器窗口里的“存证”入口：菜单项（两套皮肤都有）+ 现代皮肤菜单栏右侧的按钮（已存过显示“已存证”） */
const evAdd = node => WK.addEv(node.ev.id, node.ev.title || node.n, node.ev.src || node._p);
const evMenu = node => node && node.ev ? {t: WK.modern ? (WK.hasEv(node.ev.id) ? '已存证' : '存证') : `添加到${WK.L('evidence')}`, dis: WK.hasEv(node.ev.id), fn: () => evAdd(node)} : null;
const evPill = (w, node) => {
  if (!WK.modern || !node || !node.ev) return;
  const box = w.body.querySelector('.wk-mbar-box'); if (!box) return;
  const b = h('button', 'wk-evpill');
  const up = () => { const has = WK.hasEv(node.ev.id); b.disabled = has; b.innerHTML = `${WK.IC.evidence}<span>${has ? '已存证' : '存证'}</span>`; b.title = has ? `已在${WK.L('evidence')}中` : `添加到${WK.L('evidence')}`; };
  b.onclick = () => { evAdd(node); up(); };
  up(); box.appendChild(b);
  const off = WK.onChange(() => { if (w.el.isConnected) up(); });
  const c0 = w._cleanup; w._cleanup = () => { off(); call(c0); };
};

/* ======================= 记事本 ======================= */
let npN = 0;
WK.apps.notepad = (title = '无标题', text = '', o = {}) => {
  const id = o.id || (o.notes ? 'notes' : 'np:' + (o.node ? o.node.id : title + (title === '无标题' ? ++npN : '')));
  const exists = !!WK.wins[id];
  const w = WK.win(id, {title: `${title} - ${WK.L('notepad')}`, icon: o.notes ? 'notes' : 'txt', w: o.w || WK._mx(600, 760), h: o.h || WK._mx(440, 560), cls: 'wk-np'});
  if (exists) return w;
  const wrap = S().vars.__npWrap ?? 1;
  w.body.innerHTML = `<div class="wk-mbar-box"></div><textarea class="wk-np-ed${wrap ? '' : ' nowrap'}" spellcheck="false" aria-label="${esc(title)}"></textarea><div class="wk-sbar wk-np-sb" ${S().vars.__npSb ? '' : 'hidden'}><span></span><span class="wk-np-pos">第 1 行，第 1 列</span></div>`;
  const ta = w.body.querySelector('textarea');
  ta.value = o.notes ? S().notes : text;
  if (o.ro && !o.notes) ta.readOnly = true;
  if (o.notes) { ta.placeholder = '在这里记下线索……（自动保存）'; ta.addEventListener('input', () => { S().notes = ta.value; WK.save(); }); }
  else if (!o.ro) ta.addEventListener('input', () => { w._dirty = true; });
  const pos = () => { const v = ta.value.slice(0, ta.selectionStart).split('\n'); const p = w.body.querySelector('.wk-np-pos'); if (p) p.textContent = `第 ${v.length} 行，第 ${v[v.length - 1].length + 1} 列`; };
  ta.addEventListener('keyup', pos); ta.addEventListener('click', pos);
  const find = async () => { const q = await WK.ask('查找', '查找内容(N)：', {icon: 'q'}); if (!q) return; const i = ta.value.indexOf(q, ta.selectionEnd); const j = i >= 0 ? i : ta.value.indexOf(q); if (j < 0) return WK.msg(WK.L('notepad'), `找不到“${esc(q)}”`, 'info'); ta.focus(); ta.setSelectionRange(j, j + q.length); };
  const saveIt = () => { if (o.notes) { S().notes = ta.value; WK.save(1); WK.balloon('我的笔记', '已保存。', 2000); return; } if (o.ro) return WK.msg(WK.L('notepad'), `无法保存“${esc(title)}”。<br>拒绝访问。请确认磁盘未写保护，并且文件未被使用。`, 'err'); WK.msg('另存为', '无法保存文件：磁盘只读。', 'err'); };
  WK.menubar(w.body.querySelector('.wk-mbar-box'), [
    ['文件(F)', () => [{t: '新建(N)', k: 'Ctrl+N', fn: () => WK.apps.notepad()}, {t: '打开(O)...', k: 'Ctrl+O', dis: true}, {t: '保存(S)', k: 'Ctrl+S', fn: saveIt}, {t: '另存为(A)...', fn: saveIt}, {sep: 1}, {t: '页面设置(U)...', dis: true}, {t: '打印(P)...', k: 'Ctrl+P', dis: true}, evMenu(o.node), {sep: 1}, {t: '退出(X)', fn: () => w.close()}].filter(Boolean)],
    ['编辑(E)', [{t: '撤销(U)', k: 'Ctrl+Z', dis: true}, {sep: 1}, {t: '复制(C)', k: 'Ctrl+C', fn: () => { try { document.execCommand('copy'); } catch (e) {} }}, {t: '粘贴(P)', k: 'Ctrl+V', dis: !!ta.readOnly}, {sep: 1}, {t: '查找(F)...', k: 'Ctrl+F', fn: find}, {sep: 1}, {t: '全选(A)', k: 'Ctrl+A', fn: () => { ta.focus(); ta.select(); }}, {t: '时间/日期(D)', k: 'F5', dis: !!ta.readOnly, fn: () => { const s = ta.selectionStart; ta.setRangeText(WK.fmt(WK.now()), s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }}]],
    ['格式(O)', () => [{t: '自动换行(W)', on: !ta.classList.contains('nowrap'), fn: () => { ta.classList.toggle('nowrap'); S().vars.__npWrap = ta.classList.contains('nowrap') ? 0 : 1; WK.save(); }}, {t: '字体(F)...', dis: true}]],
    ['查看(V)', () => [{t: '状态栏(S)', on: !w.body.querySelector('.wk-np-sb').hidden, fn: () => { const sb = w.body.querySelector('.wk-np-sb'); sb.hidden = !sb.hidden; S().vars.__npSb = sb.hidden ? 0 : 1; WK.save(); }}]],
    ['帮助(H)', [{t: '帮助主题(H)', dis: true}, {sep: 1}, {t: '关于' + WK.L('notepad') + '(A)', fn: about}]]
  ]);
  ta.addEventListener('keydown', e => { if (e.ctrlKey && e.key.toLowerCase() === 's') { e.preventDefault(); saveIt(); } if (e.ctrlKey && e.key.toLowerCase() === 'f') { e.preventDefault(); find(); } });
  if (!coarse()) setTimeout(() => { ta.focus(); ta.setSelectionRange(0, 0); ta.scrollTop = 0; }, 40);
  evPill(w, o.node);
  w.textarea = ta;
  return w;
};
WK.apps.notes = () => WK.apps.notepad('我的笔记.txt', '', {notes: true});

/* ======================= 图片查看器 ======================= */
WK.apps.viewer = (node, o = {}) => {
  if (typeof node === 'string') node = WK.fsFind(node) || {n: node.split('/').pop(), t: 'img', src: node};
  const id = o.id || (o.noAnim ? 'pop' + Date.now() : 'viewer');
  const w = WK.win(id, {title: '', icon: 'img', w: o.w || 640, h: o.h || 520, cls: 'wk-iv', x: o.x, y: o.y, noAnim: o.noAnim});
  const sibs = () => { const p = node._parent; return p ? (p.kids || []).filter(k => k.t === 'img' && WK.fsVisible(k)) : [node]; };
  let z = 0, rot = 0;
  const show = n => {
    node = n; z = 0; rot = 0;
    w.setTitle(`${n.n} - ${WK.L('viewer')}`);
    const L = sibs(), i = L.indexOf(n);
    const art = n.art ? `<div class="wk-iv-art">${n.art}</div>` : n.src ? `<img src="${esc(n.src)}" alt="${esc(n.caption || n.n)}" draggable="false">` : '<div class="wk-iv-none">无法显示图片预览。</div>';
    w.body.innerHTML = `<div class="wk-iv-view"><div class="wk-iv-in" style="${n.filter ? 'filter:' + esc(n.filter) : ''}">${art}</div></div>${n.caption ? `<div class="wk-iv-cap"></div>` : ''}<div class="wk-iv-tb"><button data-a="prev" title="上一个图像 (←)" ${L.length > 1 ? '' : 'disabled'}>${WK.IC.back}</button><button data-a="next" title="下一个图像 (→)" ${L.length > 1 ? '' : 'disabled'}>${WK.IC.fwd}</button><span class="wk-tsep"></span><button data-a="fit" title="最适合"><svg viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="#2a5fb8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6V2h4M14 10v4h-4M2 2l5 5M14 14l-5-5"/></g></svg></button><button data-a="one" title="实际大小"><b style="font:700 10px Tahoma,sans-serif;color:#2a5fb8">1:1</b></button><span class="wk-tsep"></span><button data-a="in" title="放大 (+)"><svg viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="#2a5fb8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14M5 7h4M7 5v4"/></g></svg></button><button data-a="out" title="缩小 (-)"><svg viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="#2a5fb8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14M5 7h4"/></g></svg></button><span class="wk-tsep"></span><button data-a="cw" title="顺时针旋转"><svg viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="#2a5fb8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-2-4"/><path d="M11 1v3h3" /></g></svg></button><button data-a="ccw" title="逆时针旋转"><svg viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="#2a5fb8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a5 5 0 1 0 2-4"/><path d="M5 1v3H2"/></g></svg></button><span class="wk-tsep"></span>${n.ev ? `<button data-a="ev" class="wk-iv-ev" title="${WK.hasEv(n.ev.id) ? '已在' + esc(WK.L('evidence')) + '中' : '添加到' + esc(WK.L('evidence'))}" ${WK.hasEv(n.ev.id) ? 'disabled' : ''}>${WK.IC.evidence}${WK.modern ? `<span>${WK.hasEv(n.ev.id) ? '已存证' : '存证'}</span>` : ''}</button>` : ''}<button data-a="props" title="属性">${WK.IC.dinfo}</button><span class="wk-iv-n">${L.length > 1 ? (i + 1) + ' / ' + L.length : ''}</span></div>`;
    if (n.caption) w.body.querySelector('.wk-iv-cap').textContent = n.caption;
    const view = w.body.querySelector('.wk-iv-view'), inn = w.body.querySelector('.wk-iv-in');
    /* 现代皮肤的“最适合”：量出图的宽高比，在深色底上居中、按比例铺满（留 12px 边） */
    const fitM = () => {
      if (!WK.modern || z !== 0 || !inn.isConnected) return;
      const el = inn.firstElementChild; if (!el) return;
      const vw = view.clientWidth - 24, vh = view.clientHeight - 24; if (vw < 40 || vh < 40) return;
      inn.classList.add('wk-fitm'); inn.style.width = '400px';
      const eh = el.offsetHeight; if (!eh) { inn.style.width = ''; inn.classList.remove('wk-fitm'); return; }
      const r = 400 / eh, side = Math.abs(rot / 90) % 2 === 1;
      inn.style.width = Math.max(40, Math.floor(side ? Math.min(vh, vw * r) : Math.min(vw, vh * r))) + 'px';
    };
    const apply = () => { inn.style.transform = `rotate(${rot}deg)`; if (z === 0) { inn.style.width = ''; inn.classList.add('fit'); fitM(); } else { inn.classList.remove('fit', 'wk-fitm'); inn.style.width = Math.round(z * 100) + '%'; } };
    apply();
    if (WK.modern) { w.onResize = fitM; inn.querySelectorAll('img').forEach(im => { if (!im.complete) im.addEventListener('load', fitM, {once: true}); }); requestAnimationFrame(fitM); }
    w.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a, L2 = sibs(), j = L2.indexOf(node);
      if (a === 'prev' && L2.length > 1) { const nn = L2[(j - 1 + L2.length) % L2.length]; WK.openNode(nn); return; }
      if (a === 'next' && L2.length > 1) { const nn = L2[(j + 1) % L2.length]; WK.openNode(nn); return; }
      if (a === 'fit') z = 0; if (a === 'one') z = 1.6;
      if (a === 'in') z = Math.min(6, (z || 1) * 1.4); if (a === 'out') z = Math.max(0, (z || 1) / 1.4); if (z && z < .9) z = 0;
      if (a === 'cw') rot += 90; if (a === 'ccw') rot -= 90;
      if (a === 'ev' && node.ev) { WK.addEv(node.ev.id, node.ev.title || node.n, node.ev.src || node._p); b.disabled = true; const sp = b.querySelector('span'); if (sp) sp.textContent = '已存证'; }
      if (a === 'props') WK.apps.props(node);
      apply();
    });
    view.addEventListener('wheel', e => { if (!e.ctrlKey && z === 0 && e.deltaY > 0) return; e.preventDefault(); z = e.deltaY < 0 ? Math.min(6, (z || 1) * 1.15) : Math.max(0, (z || 1) / 1.15); if (z && z < .9) z = 0; apply(); }, {passive: false});
    /* 拖动平移 */
    view.addEventListener('pointerdown', e => { if (z === 0) return; const sx = e.clientX, sy = e.clientY, l = view.scrollLeft, t = view.scrollTop; view.classList.add('grab'); try { view.setPointerCapture(e.pointerId); } catch (x) {} const mv = ev => { view.scrollLeft = l - (ev.clientX - sx); view.scrollTop = t - (ev.clientY - sy); }; const up = () => { view.classList.remove('grab'); view.removeEventListener('pointermove', mv); view.removeEventListener('pointerup', up); }; view.addEventListener('pointermove', mv); view.addEventListener('pointerup', up); });
    view.ondblclick = () => { z = z ? 0 : 2; apply(); };
  };
  w.show = show;
  show(node);
  w.el.onkeydown = e => { if (e.key === 'ArrowLeft') w.body.querySelector('[data-a=prev]').click(); if (e.key === 'ArrowRight') w.body.querySelector('[data-a=next]').click(); };
  w.el.tabIndex = -1;
  return w;
};

/* ======================= Word 文档查看器 ======================= */
WK.apps.docview = node => {
  const w = WK.win('doc:' + node.id, {title: `${node.n} - ${WK.L('word')}`, icon: 'doc', w: WK._mx(760, 860), h: WK._mx(560, 640), cls: 'wk-word'});
  w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-wd-tb"><span class="wk-wd-sty">正文</span><span class="wk-wd-font">宋体</span><span class="wk-wd-size">五号</span><b class="wk-wd-b">B</b><i class="wk-wd-b">I</i><u class="wk-wd-b">U</u><span class="wk-tsep"></span><span class="wk-wd-al"><i></i><i></i><i></i></span><span class="wk-tsep"></span><span class="wk-wd-zoom">100%</span></div><div class="wk-wd-ruler"><span></span></div><div class="wk-wd-bg"><div class="wk-wd-page"></div></div><div class="wk-sbar"><span>1 页</span><span>1 节</span><span>1/1</span><span>位置 2.5厘米</span><span>中文(中国)</span></div>`;
  w.body.querySelector('.wk-wd-page').innerHTML = node.html || '';
  WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', () => [{t: '另存为(A)...', dis: true}, {t: '打印(P)...', dis: true}, {sep: 1}, {t: '属性(I)', fn: () => WK.apps.props(node)}, evMenu(node), {sep: 1}, {t: '关闭(C)', fn: () => w.close()}].filter(Boolean)], ['编辑(E)', [{t: '复制(C)', fn: () => { try { document.execCommand('copy'); } catch (e) {} }}]], ['视图(V)', [{t: '页面(P)', on: 1}]], ['插入(I)', [{t: '分隔符(B)...', dis: true}]], ['格式(O)', [{t: '字体(F)...', dis: true}]], ['工具(T)', [{t: '字数统计(W)...', fn: () => WK.msg('字数统计', `字数：${(w.body.querySelector('.wk-wd-page').textContent || '').replace(/\s/g, '').length}`, 'info')}]], ['表格(A)', [{t: '插入表格', dis: true}]], ['窗口(W)', [{t: node.n, on: 1}]], ['帮助(H)', [{t: '关于 ' + WK.L('wordFull', 'Microsoft Office Word', 'word'), fn: about}]]]);
  WK.hydrate && WK.hydrate(w.body, node.n);
  evPill(w, node);
  return w;
};

/* ======================= HTML 窗口 ======================= */
WK.apps.htmlwin = node => {
  const w = WK.win('html:' + node.id, {title: node.title || node.n, icon: node.ic || WK._APPIC[node.app] || 'html', w: node.w || 620, h: node.h || 480, cls: 'wk-htmlwin ' + (node.cls || '')});
  w.body.innerHTML = `<div class="wk-hw-in"></div>`;
  w.body.firstChild.innerHTML = typeof node.html === 'function' ? node.html(WK, node) : (node.html || '');
  WK.hydrate && WK.hydrate(w.body, node.n);
  return w;
};

/* ======================= Excel 表格（只读） ======================= */
const colName = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
WK.apps.sheet = node => {
  /* 多个工作表：node.sheets = [{n: '表名', rows: [[…]]}, …]；没有就只有 node.rows 这一张（表名 node.sheet，默认 Sheet1） */
  const sheets = Array.isArray(node.sheets) && node.sheets.length ? node.sheets.map((x, i) => ({n: x.n || x.name || 'Sheet' + (i + 1), rows: x.rows || []})) : null;
  const tabs = sheets ? sheets.map(x => x.n) : WK.modern ? [node.sheet || 'Sheet1'] : ['Sheet1', 'Sheet2', 'Sheet3'];
  const w = WK.win('xls:' + node.id, {title: WK._mx(`Microsoft Excel - ${node.n}`, `${node.n} - ${WK.L('excel')}`), icon: 'xls', w: WK._mx(780, 980), h: WK._mx(520, 600), cls: 'wk-xls'});
  const grid = rows => {
    const nc = Math.max(8, ...rows.map(r => r.length)), nr = Math.max(24, rows.length + 4);
    let body = '';
    for (let r = 0; r < nr; r++) { body += `<tr><th>${r + 1}</th>`; for (let c = 0; c < nc; c++) { const v = (rows[r] || [])[c]; const num = typeof v === 'number' || /^-?[\d,.]+%?$/.test(String(v ?? '')); body += `<td data-c="${colName(c)}${r + 1}" class="${num ? 'num' : ''}">${v == null ? '' : esc(v)}</td>`; } body += '</tr>'; }
    return `<table><thead><tr><th class="corner"></th>${Array.from({length: nc}, (_, i) => `<th>${colName(i)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
  };
  w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-xl-fb"><span class="wk-xl-nm">A1</span><span class="wk-xl-fx">fx</span><input class="wk-xl-v" readonly></div><div class="wk-xl-grid"></div><div class="wk-xl-tabs">${tabs.map((t, i) => `<span class="${i ? '' : 'on'}" data-i="${i}">${esc(t)}</span>`).join('')}</div><div class="wk-sbar"><span>就绪</span><span>数字</span></div>`;
  WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', () => [{t: '属性(I)', fn: () => WK.apps.props(node)}, evMenu(node), {sep: 1}, {t: '关闭(C)', fn: () => w.close()}].filter(Boolean)], ['编辑(E)', [{t: '复制(C)', dis: true}]], ['视图(V)', [{t: '普通(N)', on: 1}]], ['插入(I)', [{t: '行(R)', dis: true}]], ['格式(O)', [{t: '单元格(E)...', dis: true}]], ['工具(T)', [{t: '保护(P)', dis: true}]], ['数据(D)', [{t: '排序(S)...', dis: true}]], ['窗口(W)', [{t: node.n, on: 1}]], ['帮助(H)', [{t: '关于 ' + WK.L('excelFull', 'Microsoft Office Excel', 'excel'), fn: about}]]]);
  const nm = w.body.querySelector('.wk-xl-nm'), v = w.body.querySelector('.wk-xl-v'), gb = w.body.querySelector('.wk-xl-grid');
  const show = rows => {
    gb.innerHTML = grid(rows); gb.scrollTop = 0; gb.scrollLeft = 0;
    gb.querySelectorAll('td').forEach(td => td.onclick = () => { gb.querySelectorAll('td.sel').forEach(x => x.classList.remove('sel')); td.classList.add('sel'); nm.textContent = td.dataset.c; v.value = td.textContent; });
    const first = gb.querySelector('td'); first && first.click();
  };
  show(sheets ? sheets[0].rows : (node.rows || []));
  if (sheets) { const ts = $$('.wk-xl-tabs span', w.body); w.body.querySelector('.wk-xl-tabs').classList.add('multi'); ts.forEach((t, i) => t.onclick = () => { ts.forEach(x => x.classList.toggle('on', x === t)); show(sheets[i].rows); }); }
  evPill(w, node);
  return w;
};

/* ======================= 搜索 ======================= */
const textOf = n => { const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ''); switch (n.t) { case 'txt': return n.text || ''; case 'doc': return strip(n.html); case 'html': return strip(typeof n.html === 'function' ? '' : n.html); case 'xls': return (n.rows || []).map(r => r.join(' ')).join('\n'); case 'img': return n.caption || ''; } return ''; };
WK.fsSearch = (name, word, where) => {
  const out = [];
  const start = where ? WK.fsFind(where) : WK.fsRoot();
  const walk = d => {
    for (const k of WK.fsKids(d)) {
      const locked = k.lock && !WK.isUnlocked(k);
      const nm = !name || k.n.toLowerCase().includes(name.toLowerCase());
      const wd = !word || (!locked && textOf(k).toLowerCase().includes(word.toLowerCase()));
      if (nm && wd && (name || word)) out.push(k);
      if (k.t === 'dir' && !locked) walk(k);
      if (k.t === 'zip' && !locked && S().f['@unz:' + k.id]) walk(k);
    }
  };
  if (start) walk(start === WK._PC ? WK.fsRoot() : start);
  if (!where || start === WK.fsRoot() || start === WK._PC) { const D = WK.fsDesktop(); if (D && D._virtual) walk(D); const M = WK.fsDocs(); if (M && M._virtual) walk(M); }
  return out;
};
WK.apps.search = (o = {}) => {
  const w = WK.win('search', {title: '搜索结果', icon: 'search', w: 780, h: 500, cls: 'wk-ex wk-srch'});
  const docs = WK.fsDocs();
  w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-ex-main"><div class="wk-sr-side"><div class="wk-sr-dog">${WK.IC.search}<span>要搜索什么？</span></div><label>全部或部分文件名(<u>O</u>)：<input class="wk-inp sr-n" spellcheck="false"></label><label>文件中的一个字或词组(<u>W</u>)：<input class="wk-inp sr-w" spellcheck="false"></label><label>在这里寻找(<u>L</u>)：<select class="wk-inp sr-l"><option value="">${esc(WK.L('pc'))}</option>${WK.fsRoot().kids.filter(k => /^[A-Z]:$/.test(k.n)).map(k => `<option value="${esc(k._p)}">${esc(WK.dispName(k))}</option>`).join('')}<option value="桌面">桌面</option>${docs ? `<option value="${esc(docs._p)}">${esc(WK.L('docs'))}</option>` : ''}${o.where && !['', '桌面'].includes(o.where) ? `<option value="${esc(o.where)}" selected>${esc(o.where.split('\\').pop())}</option>` : ''}</select></label><div class="wk-sr-b"><button class="wk-btn sr-back" disabled>后退(<u>B</u>)</button><button class="wk-btn wk-def sr-go">搜索(<u>R</u>)</button></div></div><div class="wk-ex-list wk-v-details sr-res"><p class="wk-empty">要开始搜索，请按照左窗格中的说明操作。</p></div></div><div class="wk-sbar"><span class="sr-st"></span></div>`;
  WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', [{t: '关闭(C)', fn: () => w.close()}]], ['编辑(E)', [{t: '全选(A)', dis: true}]], ['查看(V)', [{t: '详细信息(D)', on: 1}]], ['收藏(A)', [{t: '添加到收藏夹', dis: true}]], ['工具(T)', [{t: '文件夹选项(O)...', fn: () => WK.apps.folderOpts()}]], ['帮助(H)', [{t: WK._mx('关于 Windows(A)', '关于 ' + WK.L('os')), fn: about}]]]);
  const q = s => w.body.querySelector(s);
  const go = async () => {
    const n = q('.sr-n').value.trim(), wd = q('.sr-w').value.trim(), where = q('.sr-l').value;
    if (!n && !wd) return WK.msg('搜索', '请输入要搜索的文件名或文字。', 'info');
    const res = q('.sr-res'); res.innerHTML = `<p class="wk-empty">正在搜索……</p>`; q('.sr-st').textContent = '正在搜索...';
    WK.sfx.hdd(); await sleep(RM ? 50 : 500 + Math.random() * 500);
    const L = WK.fsSearch(n, wd, where);
    WK.emit('search', {name: n, word: wd, results: L.map(x => x.id)});
    q('.sr-st').textContent = `${L.length} 个对象`;
    if (!L.length) { res.innerHTML = '<p class="wk-empty">搜索已完成，没有结果可显示。</p>'; return; }
    res.innerHTML = `<table class="wk-dt"><thead><tr><th>名称</th><th>所在文件夹</th><th>大小</th><th>类型</th><th>修改日期</th></tr></thead><tbody>${L.map((k, i) => { const m = WK.metaOf(k); return `<tr class="wk-fi" data-i="${i}" tabindex="0"><td>${WK.nodeIcon(k)}<span>${esc(k.n)}</span></td><td>${esc(k._parent ? k._parent._p : '')}</td><td class="r">${k.t === 'dir' ? '' : esc(m.size || '')}</td><td>${esc(WK.typeName(k))}</td><td>${esc(m.modified)}</td></tr>`; }).join('')}</tbody></table>`;
    res.querySelectorAll('tr[data-i]').forEach(tr => { const k = L[+tr.dataset.i]; tr.onclick = () => { res.querySelectorAll('tr').forEach(x => x.classList.toggle('sel', x === tr)); if (coarse() || narrow()) WK.openNode(k); }; tr.ondblclick = () => WK.openNode(k); tr.onkeydown = e => { if (e.key === 'Enter') WK.openNode(k); }; tr.oncontextmenu = e => { e.preventDefault(); WK.nodeMenu(k, e.clientX, e.clientY, {extra: [{t: '打开所在的文件夹(I)', fn: () => k._parent && WK.apps.explorer(k._parent._p)}]}); }; });
  };
  q('.sr-go').onclick = go;
  [q('.sr-n'), q('.sr-w')].forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go(); });
  if (o.name) q('.sr-n').value = o.name; if (o.word) q('.sr-w').value = o.word;
  setTimeout(() => q('.sr-n').focus(), 40);
  return w;
};

/* ======================= 运行 ======================= */
const RUNMAP = {notepad: () => WK.apps.notepad(), 'notepad.exe': () => WK.apps.notepad(), explorer: () => WK.apps.explorer(), 'explorer.exe': () => WK.apps.explorer(), iexplore: () => WK.apps.browser(), 'iexplore.exe': () => WK.apps.browser(), taskmgr: () => WK.apps.taskmgr(), 'taskmgr.exe': () => WK.apps.taskmgr(), msconfig: () => WK.apps.msconfig(), 'msconfig.exe': () => WK.apps.msconfig(), winmine: () => WK.apps.mine(), 'winmine.exe': () => WK.apps.mine(), control: () => WK.apps.ctrl(), 'control.exe': () => WK.apps.ctrl(), regedit: () => WK.msg('注册表编辑器', '注册表编辑已被管理员禁用。', 'err'), cmd: () => WK.msg('cmd.exe', '命令提示符已被管理员禁用。<br><br>请按任意键继续 . . .', 'err'), 'cmd.exe': () => WK.msg('cmd.exe', '命令提示符已被管理员禁用。', 'err')};
WK.apps.run = () => {
  const w = WK.win('run', {title: '运行', icon: 'run', w: 360, h: 'auto', resize: false, cls: 'wk-dlgwin wk-run'});
  const hist = S().vars.__runHist || [];
  w.body.innerHTML = `<div class="wk-dlg"><div class="wk-dlg-m"><div class="wk-dlg-i">${WK.IC.run}</div><div class="wk-dlg-t">请键入程序、文件夹、文档或 Internet 资源的名称，${WK._mx('Windows ', '系统')}将为您打开它。</div></div><label class="wk-run-l">打开(<u>O</u>)：<input class="wk-inp" list="wk-runh" spellcheck="false" autocomplete="off" value="${esc(hist[0] || '')}"><datalist id="wk-runh">${hist.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label><div class="wk-dlg-b r"><button class="wk-btn wk-def">确定</button><button class="wk-btn">取消</button><button class="wk-btn" disabled>浏览(<u>B</u>)...</button></div></div>`;
  const inp = w.body.querySelector('input'), [ok, no] = w.body.querySelectorAll('.wk-dlg-b button');
  const go = () => {
    const v = inp.value.trim(); if (!v) return;
    S().vars.__runHist = [v].concat(hist.filter(x => x !== v)).slice(0, 8); WK.save();
    w.close();
    const k = v.toLowerCase();
    if (RUNMAP[k]) return RUNMAP[k]();
    if (WK.apps[v]) return WK.apps[v]();
    if (/^(https?:\/\/|www\.)/i.test(v) || /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(v) && !/\.(txt|doc|jpg|xls|exe|zip|htm|html|png|bmp|gif|mp3)$/i.test(v)) return WK.apps.browser(v);
    const n = WK.fsFind(v);
    if (n && (n === WK._PC || n === WK._BIN || !n._parent || WK.fsVisible(n))) return n.t === 'dir' ? WK.apps.explorer(n._p) : WK.openNode(n);
    WK.msg(v, `${WK._mx('Windows ', '系统')}找不到文件 '${esc(v)}'。请确定文件名是否正确后，再试一次。要搜索文件，请单击“开始”按钮，然后单击“搜索”。`, 'err');
  };
  ok.onclick = go; no.onclick = () => w.close();
  inp.onkeydown = e => { if (e.key === 'Enter') go(); if (e.key === 'Escape') w.close(); };
  const L = document.querySelector('.wk-desk'); w.el.style.left = '8px'; w.el.style.top = Math.max(4, (L ? L.clientHeight : innerHeight) - w.el.offsetHeight - 10) + 'px';
  setTimeout(() => { inp.focus(); inp.select(); }, 40);
  return w;
};

/* ======================= 证据夹 ======================= */
WK.apps.evidence = () => {
  const w = WK.win('evidence', {title: WK.L('evidence'), icon: 'evidence', w: 640, h: 440, cls: 'wk-ex wk-evw'});
  let sel = null;
  const draw = () => {
    const L = Object.values(S().ev).sort((a, b) => String(a.at).localeCompare(String(b.at)));
    w.body.innerHTML = `<div class="wk-ev-h">${WK.IC.evidence}<div><b>${esc(WK.L('evidence'))}</b><small>${L.length ? `已收集 ${L.length} 份证据` : '还没有收集任何证据'}</small></div></div><div class="wk-ex-list wk-v-details">${L.length ? `<table class="wk-dt"><thead><tr><th>证据</th><th>来源</th><th>加入时间</th><th></th></tr></thead><tbody>${L.map(e => `<tr data-id="${esc(e.id)}" class="${sel === e.id ? 'sel' : ''}" tabindex="0"><td><span class="wk-ic">${WK.IC.evidence}</span><span><b>${esc(e.title)}</b></span></td><td>${esc(e.src || '')}</td><td>${esc(e.at || '')}</td><td><button class="wk-btn sm wk-ev-del">移除</button></td></tr>`).join('')}</tbody></table>` : `<div class="wk-ev-empty"><p>${esc(WK.L('evidence'))}是空的。</p><p>对文件单击右键 →“添加到${esc(WK.L('evidence'))}”；<br>网页、邮件、聊天记录里也可以把重要内容加进来。</p></div>`}</div><div class="wk-sbar"><span>${L.length} 份证据</span></div>`;
    w.body.querySelectorAll('tr[data-id]').forEach(tr => {
      tr.onclick = () => { sel = tr.dataset.id; w.body.querySelectorAll('tr[data-id]').forEach(x => x.classList.toggle('sel', x === tr)); };
      tr.querySelector('.wk-ev-del').onclick = async e => { e.stopPropagation(); const ev = S().ev[tr.dataset.id]; const r = await WK.msg(WK.L('evidence'), `要把“${esc(ev.title)}”从${WK.L('evidence')}中移除吗？`, 'q', ['移除', '取消']); if (r === 0) WK.delEv(tr.dataset.id); };
    });
  };
  draw(); w._cleanup = WK.onChange(draw);
  return w;
};

/* ======================= 控制面板 ======================= */
WK.apps.ctrl = () => {
  const w = WK.win('ctrl', {title: WK.L('ctrl'), icon: 'ctrl', w: 700, h: 500, cls: 'wk-ex wk-ctrl'});
  const draw = () => {
    const s = S().set, ai = !!WK.sample;
    w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-ex-main"><div class="wk-ex-side"><div class="wk-tp-box"><b>${esc(WK.L('ctrl'))}</b><a class="dis">${WK.IC.views}切换到经典视图</a></div><div class="wk-tp-box"><b>另请参见</b><a data-go="help">${WK.IC.help}帮助和支持</a><a data-go="evidence">${WK.IC.evidence}${esc(WK.L('evidence'))}</a><a data-go="recall">${WK.IC.recall}回想</a></div></div>
    <div class="wk-ct-main"><h2>${WK._mx('选择一个类别', '系统与游戏')}</h2><div class="wk-ct-grid">
      <label class="wk-ct-i"><span class="wk-ct-ic">${WK.IC.sound}</span><span><b>${WK._mx('声音、语音和音频设备', '声音')}</b><small>打开或关闭所有声音。游戏里的声音全部是实时合成的。</small><span class="wk-ck"><input type="checkbox" data-k="snd" ${s.snd ? 'checked' : ''}> 启用声音</span></span></label>
      <label class="wk-ct-i"><span class="wk-ct-ic">${WK.IC.display}</span><span><b>${WK._mx('外观和主题', '个性化')}</b><small>${WK._mx('老式 CRT 显示器的扫描线与暗角。', '给屏幕加上老式 CRT 显示器的扫描线与暗角。')}</small><span class="wk-ck"><input type="checkbox" data-k="crt" ${s.crt ? 'checked' : ''}> CRT 滤镜</span></span></label>
      <label class="wk-ct-i"><span class="wk-ct-ic">${WK.IC.access}</span><span><b>${WK._mx('辅助功能选项', '辅助功能')}</b><small>屏幕底部显示主角的心里话（字幕）。</small><span class="wk-ck"><input type="checkbox" data-k="sub" ${s.sub ? 'checked' : ''}> 显示字幕</span></span></label>
      <label class="wk-ct-i ${ai ? '' : 'dis'}"><span class="wk-ct-ic">${WK.IC.ai}</span><span><b>智能对话</b><small>${ai ? '聊天时可以自由打字，由 AI 按角色回答。' : '当前环境不可用：聊天时请选择快捷回复。'}</small><span class="wk-ck"><input type="checkbox" data-k="ai" ${s.ai ? 'checked' : ''} ${ai ? '' : 'disabled'}> 允许自由对话</span></span></label>
      <div class="wk-ct-i"><span class="wk-ct-ic">${WK.IC.users}</span><span><b>${WK._mx('用户帐户', '帐户')}</b><small>清除所有进度，从头开始（已达成的结局会保留）。</small><button class="wk-btn wk-ct-reset">${WK.IC.reset}重新开始游戏</button></span></div>
      <div class="wk-ct-i"><span class="wk-ct-ic">${WK.IC.pc}</span><span><b>${WK._mx('性能和维护', '系统')}</b><small>进度自动保存${WK.cloudOK ? '在本机和你的账号里' : '在本机'}。已游玩 ${Math.round((S().play || 0) / 60000)} 分钟。</small><button class="wk-btn wk-ct-tm">任务管理器</button></span></div>
    </div></div></div><div class="wk-sbar"><span>${esc(WK.L('ctrl'))}</span></div>`;
    WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', [{t: '关闭(C)', fn: () => w.close()}]], ['编辑(E)', [{t: '撤销(U)', dis: true}]], ['查看(V)', [{t: '分类视图', on: 1}]], ['收藏(A)', [{t: '添加到收藏夹', dis: true}]], ['工具(T)', [{t: '文件夹选项(O)...', fn: () => WK.apps.folderOpts()}]], ['帮助(H)', [{t: WK._mx('关于 Windows(A)', '关于 ' + WK.L('os')), fn: about}]]]);
    w.body.querySelectorAll('input[data-k]').forEach(c => c.onchange = () => { S().set[c.dataset.k] = c.checked ? 1 : 0; WK.save(1); WK.applySet(); WK.renderTray(); if (c.dataset.k === 'snd' && c.checked) WK.sfx.ding(); });
    w.body.querySelectorAll('[data-go]').forEach(a => a.onclick = () => WK.launch(a.dataset.go));
    w.body.querySelector('.wk-ct-tm').onclick = () => WK.apps.taskmgr();
    w.body.querySelector('.wk-ct-reset').onclick = async () => {
      const r1 = await WK.msg('重新开始游戏', '确定要重新开始吗？<br>所有进度都会被清除（已达成的结局会保留）。', 'q', ['重新开始', '取消']);
      if (r1 !== 0) return;
      const r2 = await WK.msg('重新开始游戏', '<b>真的要重新开始吗？</b><br>这一步无法撤销。', 'warn', ['确定重新开始', '取消']);
      if (r2 !== 0) return;
      WK.reset();
    };
  };
  draw();
  WK._skin('ctrl', w);
  return w;
};

/* ======================= 扫雷 ======================= */
WK.apps.mine = () => {
  const w = WK.win('mine', {title: '扫雷', icon: 'mine', w: 198, h: 'auto', cls: 'wk-mn', resize: false});
  const N = 9, M = 10; let grid, open, flag, over, first, t0, timer;
  const lcd = n => String(Math.max(-99, Math.min(999, n))).padStart(3, '0');
  const reset = () => { grid = Array(N * N).fill(0); open = Array(N * N).fill(0); flag = Array(N * N).fill(0); over = 0; first = 1; clearInterval(timer); t0 = 0; draw(); };
  const nb = i => { const x = i % N, y = (i / N) | 0, r = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < N && b < N) r.push(b * N + a); } return r; };
  const place = safe => { let m = 0; while (m < M) { const i = Math.floor(Math.random() * N * N); if (grid[i] === -1 || i === safe || nb(safe).includes(i)) continue; grid[i] = -1; m++; } for (let i = 0; i < N * N; i++) if (grid[i] !== -1) grid[i] = nb(i).filter(j => grid[j] === -1).length; };
  const flood = i => { const stack = [i]; while (stack.length) { const j = stack.pop(); if (open[j] || flag[j]) continue; open[j] = 1; if (grid[j] === 0) stack.push(...nb(j)); } };
  const face = () => over === 1 ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff0" stroke="#000"/><path d="M7 7l3 3M10 7l-3 3M14 7l3 3M17 7l-3 3M8 17c2.5-2 5.5-2 8 0" stroke="#000" fill="none" stroke-width="1.3"/></svg>' : over === 2 ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff0" stroke="#000"/><path d="M4 9h16v1.6l-2 1.6h-3l-2-1.6h-2l-2 1.6H6L4 10.6z" fill="#000"/><path d="M8 15.5c2.5 2.5 5.5 2.5 8 0" stroke="#000" fill="none" stroke-width="1.3"/></svg>' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff0" stroke="#000"/><circle cx="8.5" cy="9.5" r="1.4"/><circle cx="15.5" cy="9.5" r="1.4"/><path d="M7.5 14.5c2.5 3 6.5 3 9 0" stroke="#000" fill="none" stroke-width="1.3"/></svg>';
  const draw = () => {
    const left = M - flag.filter(Boolean).length;
    w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-mn-in"><div class="wk-mn-top"><span class="wk-mn-c">${lcd(left)}</span><button class="wk-mn-f" aria-label="重新开始">${face()}</button><span class="wk-mn-c wk-mn-t">${lcd(t0)}</span></div><div class="wk-mn-g">${grid.map((v, i) => `<button data-i="${i}" class="${open[i] ? 'o' : ''} ${open[i] && v > 0 ? 'n' + v : ''} ${over && v === -1 ? (open[i] ? 'b' : 'm') : ''} ${over && flag[i] && v !== -1 ? 'x' : ''}">${open[i] ? (v === -1 ? '●' : v || '') : flag[i] ? (over && v !== -1 ? '✕' : '<i class="fl"></i>') : (over && v === -1 ? '●' : '')}</button>`).join('')}</div></div>`;
    WK.menubar(w.body.querySelector('.wk-mbar-box'), [['游戏(G)', [{t: '开局(N)', k: 'F2', fn: reset}, {sep: 1}, {t: '初级(B)', on: 1}, {sep: 1}, {t: '退出(X)', fn: () => w.close()}]], ['帮助(H)', [{t: '关于扫雷(A)...', fn: () => WK.msg('关于扫雷', '扫雷<br>初级：9 × 9，10 个雷。', 'info')}]]]);
    w.body.querySelector('.wk-mn-f').onclick = reset;
    w.body.querySelectorAll('.wk-mn-g button').forEach(b => { const i = +b.dataset.i;
      b.onclick = () => { if (over || flag[i]) return; if (first) { place(i); first = 0; timer = setInterval(() => { t0++; const e = w.body.querySelector('.wk-mn-t'); if (e) e.textContent = lcd(t0); }, 1000); }
        if (grid[i] === -1) { over = 1; open[i] = 1; clearInterval(timer); WK.sfx.err(); }
        else { flood(i); WK.sfx.click(); if (open.filter(Boolean).length === N * N - M) { over = 2; clearInterval(timer); WK.sfx.unlock(); WK.emit('mine', t0); if (WK.flag('mineWin')) WK.balloon('扫雷', `你赢了！用时 ${t0} 秒。`, 4000); } }
        draw(); };
      b.oncontextmenu = e => { e.preventDefault(); if (over || open[i]) return; flag[i] = flag[i] ? 0 : 1; draw(); };
      longPress(b, () => { if (over || open[i]) return; flag[i] = flag[i] ? 0 : 1; draw(); });
    });
  };
  reset(); w._cleanup = () => clearInterval(timer);
  return w;
};
})();

/* ===== src/45-sys.js ===== */
/* =====================================================================
   45-sys.js：Windows 任务管理器（进程可结束、回调）与系统配置 msconfig（启动项）
   GAME.procs   = [{name, user, cpu, mem, desc, when, onKill:(WK)=>true|false|'respawn'}]
   GAME.startup = [{name, cmd, on, onToggle:(on, WK, item)=>{}}]
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, hash, call} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};

/* ---------------- 进程表 ---------------- */
const SYS = [
  {name: 'System Idle Process', user: 'SYSTEM', mem: 16, crit: 1, idle: 1},
  {name: 'System', user: 'SYSTEM', mem: 236, crit: 1},
  {name: 'smss.exe', user: 'SYSTEM', mem: 388, crit: 1},
  {name: 'csrss.exe', user: 'SYSTEM', mem: 3912, crit: 1},
  {name: 'winlogon.exe', user: 'SYSTEM', mem: 2716, crit: 1},
  {name: 'services.exe', user: 'SYSTEM', mem: 3548, crit: 1},
  {name: 'lsass.exe', user: 'SYSTEM', mem: 1492, crit: 1},
  {name: 'svchost.exe', user: 'SYSTEM', mem: 4876, crit: 1},
  {name: 'svchost.exe', user: 'NETWORK SERVICE', mem: 4120, crit: 1},
  {name: 'svchost.exe', user: 'SYSTEM', mem: 18764, crit: 1},
  {name: 'svchost.exe', user: 'LOCAL SERVICE', mem: 3316, crit: 1},
  {name: 'spoolsv.exe', user: 'SYSTEM', mem: 4732},
  {name: 'explorer.exe', user: '@', mem: 21468, explorer: 1},
  {name: 'ctfmon.exe', user: '@', mem: 3104},
  {name: 'alg.exe', user: 'LOCAL SERVICE', mem: 3420}
];
const APPPROC = {browser: ['iexplore.exe', 18420], mail: ['xinshi.exe', 9836], im: ['dudu.exe', 24510], mine: ['winmine.exe', 2304], msconfig: ['msconfig.exe', 4472], viewer: ['rundll32.exe', 6120]};
const userName = () => { const u = WK.user(); return (u && u.name) || 'Owner'; };
const pidOf = (name, i = 0) => 4 * (40 + (hash(name + '#' + i) % 900));
const killed = () => S().vars.__killed = S().vars.__killed || {};
const respawning = new Set();
const procList = () => {
  const L = [];
  const cnt = {};
  for (const p of SYS) { if (p.explorer && respawning.has('explorer.exe')) continue; const i = cnt[p.name] = (cnt[p.name] || 0) + 1; L.push(Object.assign({}, p, {user: p.user === '@' ? userName() : p.user, pid: p.idle ? 0 : p.name === 'System' ? 4 : pidOf(p.name, i)})); }
  /* 打开的程序窗口对应进程 */
  const W = WK.wins, seen = new Set();
  for (const id of Object.keys(W)) {
    let key = null;
    if (id === 'ie' || id.startsWith('ie#')) key = 'browser'; else if (id === 'mail') key = 'mail'; else if (id === 'im' || id.startsWith('chat:')) key = 'im'; else if (id === 'mine') key = 'mine'; else if (id === 'msconfig') key = 'msconfig'; else if (id === 'viewer' || id.startsWith('pop')) key = 'viewer';
    else if (id.startsWith('np:') || id === 'notes' || id.startsWith('ghost')) { L.push({name: 'notepad.exe', user: userName(), mem: 3200 + hash(id) % 900, pid: pidOf('notepad.exe', hash(id)), win: [id]}); continue; }
    else if (id.startsWith('doc:')) { L.push({name: 'WINWORD.EXE', user: userName(), mem: 21000 + hash(id) % 4000, pid: pidOf('WINWORD.EXE', hash(id)), win: [id]}); continue; }
    else if (id.startsWith('xls:')) { L.push({name: 'EXCEL.EXE', user: userName(), mem: 17000 + hash(id) % 4000, pid: pidOf('EXCEL.EXE', hash(id)), win: [id]}); continue; }
    if (key && !seen.has(key)) { seen.add(key); const [n, m] = (WK.modern && WK._modern && WK._modern.procs && WK._modern.procs[key]) || APPPROC[key]; L.push({name: n, user: userName(), mem: m + hash(id) % 2000, pid: pidOf(n), win: Object.keys(W).filter(x => x === id || (key === 'browser' && (x === 'ie' || x.startsWith('ie#'))) || (key === 'im' && (x === 'im' || x.startsWith('chat:') || x === 'immgr'))), app: key}); }
  }
  L.push({name: 'taskmgr.exe', user: userName(), mem: 4108, pid: pidOf('taskmgr.exe'), self: 1});
  /* 游戏自定义进程 */
  (G().procs || []).forEach((p, i) => {
    try { if (p.when && !p.when(S(), WK)) return; } catch (e) { return; }
    if (killed()[p.name] || respawning.has(p.name)) return;
    const gen = (S().vars.__respawn || {})[p.name] || 0;
    L.push({name: p.name, user: p.user || userName(), mem: typeof p.mem === 'number' ? p.mem : parseInt(String(p.mem || '').replace(/[^\d]/g, ''), 10) || 2048 + hash(p.name) % 8000, cpu: p.cpu, desc: p.desc, pid: pidOf(p.name, gen + 7), game: p});
  });
  return L;
};

/* ---------------- 任务管理器 ---------------- */
let cpuHist = [], memHist = [];
WK.apps.taskmgr = () => {
  const exists = !!WK.wins.taskmgr;
  const w = WK.win('taskmgr', {title: WK._mx('Windows 任务管理器', '任务管理器'), icon: 'taskmgr', w: 470, h: 500, cls: 'wk-tm', minW: 360, minH: 380});
  if (exists) return w;   /* 已经开着：只把窗口提到前面，不重画（否则会丢掉滚动位置、选中行，还会多出一个定时器） */
  let tab = w.tab || '1', sel = null, cpuNow = {}, sortK = 'name';
  w.tab = tab;
  w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-tabs"><button data-t="0">应用程序</button><button data-t="1">进程</button><button data-t="2">性能</button><button data-t="3">联网</button><button data-t="4">用户</button></div><div class="wk-tabp wk-tm-p"></div><div class="wk-sbar wk-tm-sb"><span class="sb-n"></span><span class="sb-c"></span><span class="sb-m"></span></div>`;
  WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', [{t: '新任务(运行...)(N)', fn: () => WK.apps.run()}, {sep: 1}, {t: '退出任务管理器(X)', fn: () => w.close()}]], ['选项(O)', [{t: '前端显示(A)', on: 1}, {t: '最小化时隐藏(H)', on: 1}]], ['查看(V)', [{t: '立即刷新(R)', k: 'F5', fn: () => draw(true)}, {t: '更新速度(U)', dis: true}]], ['关机(U)', [{t: '待机(S)', fn: () => WK.shutdown()}, {t: '关机(U)', fn: () => WK.shutdown()}, {t: '重新启动(R)', fn: () => WK.shutdown()}, {t: '注销(L)', fn: () => WK.logoff()}]], ['帮助(H)', [{t: '关于任务管理器(A)', fn: () => WK._about()}]]]);
  const panel = w.body.querySelector('.wk-tm-p');
  const tabs = $$('.wk-tabs button', w.body);
  WK._skin('taskmgr', w);
  const setTab = t => { tab = w.tab = t; tabs.forEach(b => b.classList.toggle('on', b.dataset.t === t)); draw(true); };
  tabs.forEach(b => b.onclick = () => setTab(b.dataset.t));
  /* CPU 随机波动：游戏进程可写死 cpu（数字或 '00' 字符串）或函数 */
  const roll = (L) => {
    let used = 0; cpuNow = {};
    for (const p of L) {
      if (p.idle) continue;
      let c;
      if (p.game && p.cpu != null) { c = typeof p.cpu === 'function' ? call(p.cpu, S(), WK) : p.cpu; c = parseInt(c, 10) || 0; if (typeof p.game.cpu === 'number' && p.game.cpu > 3) c = Math.max(0, Math.min(99, c + Math.round((Math.random() - .5) * 6))); }
      else if (p.self) c = Math.random() < .5 ? 1 : 2;
      else if (p.name === 'System') c = Math.random() < .3 ? 1 : 0;
      else if (p.name === 'explorer.exe') c = Math.random() < .2 ? 2 : 0;
      else if (p.app) c = Math.random() < .4 ? Math.floor(Math.random() * 6) : 0;
      else c = Math.random() < .05 ? 1 : 0;
      cpuNow[p.pid + p.name] = c; used += c;
    }
    used = Math.min(99, used);
    const idle = L.find(p => p.idle); if (idle) cpuNow[idle.pid + idle.name] = 99 - used;
    return used;
  };
  let lastL = procList(), used = roll(lastL);
  const memTotal = () => lastL.reduce((a, p) => a + p.mem, 0);
  const draw = (full) => {
    if (!w.el.isConnected) return;
    const L = lastL;
    const sb = w.body.querySelector('.wk-tm-sb');
    sb.querySelector('.sb-n').textContent = `进程数: ${L.length}`;
    sb.querySelector('.sb-c').textContent = `CPU 使用: ${used}%`;
    sb.querySelector('.sb-m').textContent = `提交更改: ${Math.round(memTotal() / 1024 + 120)}M / 2462M`;
    if (tab === '0') {
      const apps = Object.values(WK.wins).filter(x => !x.o.modal && x.id !== 'taskmgr');
      if (!full && panel.querySelector('.wk-tm-apps')) return;
      panel.innerHTML = `<div class="wk-tm-apps wk-lv"><table class="wk-dt"><thead><tr><th>任务</th><th>状态</th></tr></thead><tbody>${apps.map(a => `<tr data-id="${esc(a.id)}" tabindex="0"><td><span class="wk-ic">${a.el.querySelector('.wk-ti').innerHTML}</span><span>${esc(a.title)}</span></td><td>正在运行</td></tr>`).join('')}</tbody></table></div><div class="wk-tm-btns"><button class="wk-btn t-end">结束任务(<u>E</u>)</button><button class="wk-btn t-sw">切换至(<u>S</u>)</button><button class="wk-btn t-new">新任务(<u>N</u>)...</button></div>`;
      let aSel = null;
      panel.querySelectorAll('tr[data-id]').forEach(tr => { tr.onclick = () => { aSel = tr.dataset.id; panel.querySelectorAll('tr').forEach(x => x.classList.toggle('sel', x === tr)); }; tr.ondblclick = () => { WK.restore(tr.dataset.id); WK.focus(tr.dataset.id); }; });
      panel.querySelector('.t-end').onclick = () => { if (aSel) { WK.close(aSel); draw(true); } };
      panel.querySelector('.t-sw').onclick = () => { if (aSel && WK.wins[aSel]) { WK.restore(aSel); WK.focus(aSel); } };
      panel.querySelector('.t-new').onclick = () => WK.apps.run();
      return;
    }
    if (tab === '1') {
      const keyOf = p => p.pid + '|' + p.name;
      /* 整表重画（排序、结束进程、进程重启）也保留滚动位置；选中的进程重启后 PID 变了，按名字接着选中 */
      const lv0 = panel.querySelector('.wk-tm-procs'), st0 = lv0 ? lv0.scrollTop : 0;
      if (sel && !L.some(p => keyOf(p) === sel)) { const nm = sel.slice(sel.indexOf('|') + 1), p2 = L.find(p => p.name === nm); if (p2) sel = keyOf(p2); }
      const sorted = L.slice().sort((a, b) => sortK === 'cpu' ? (cpuNow[b.pid + b.name] || 0) - (cpuNow[a.pid + a.name] || 0) : sortK === 'mem' ? b.mem - a.mem : sortK === 'user' ? String(a.user).localeCompare(String(b.user)) : a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
      const rows = sorted.map(p => `<tr data-k="${esc(keyOf(p))}" class="${sel === keyOf(p) ? 'sel' : ''}" tabindex="0" ${p.desc ? `title="${esc(p.desc)}"` : ''}><td>${esc(p.name)}</td><td>${esc(p.user)}</td><td class="r">${String(cpuNow[p.pid + p.name] || 0).padStart(2, '0')}</td><td class="r">${p.mem.toLocaleString('en-US')} K</td></tr>`).join('');
      const tb = panel.querySelector('.wk-tm-procs tbody');
      if (tb && !full) { const st = panel.querySelector('.wk-lv').scrollTop; tb.innerHTML = rows; panel.querySelector('.wk-lv').scrollTop = st; }
      else panel.innerHTML = `<div class="wk-tm-procs wk-lv"><table class="wk-dt"><thead><tr><th data-s="name">映像名称</th><th data-s="user">用户名</th><th data-s="cpu" class="r">CPU</th><th data-s="mem" class="r">内存使用</th></tr></thead><tbody>${rows}</tbody></table></div><div class="wk-tm-btns"><label class="wk-ck"><input type="checkbox" checked disabled> 显示所有用户的进程(<u>S</u>)</label><button class="wk-btn t-kill" ${sel ? '' : 'disabled'}>结束进程(<u>E</u>)</button></div>`;
      if (st0 && (!tb || full)) { const lv1 = panel.querySelector('.wk-tm-procs'); if (lv1) lv1.scrollTop = st0; }
      panel.querySelectorAll('th[data-s]').forEach(th => th.onclick = () => { sortK = th.dataset.s; draw(true); });
      panel.querySelectorAll('tr[data-k]').forEach(tr => { tr.onclick = () => { sel = tr.dataset.k; panel.querySelectorAll('tr[data-k]').forEach(x => x.classList.toggle('sel', x === tr)); panel.querySelector('.t-kill').disabled = false; }; tr.onkeydown = e => { if (e.key === 'Delete') kill(); }; });
      panel.querySelector('.t-kill').onclick = kill;
      return;
    }
    if (tab === '2') {
      if (full || !panel.querySelector('.wk-tm-perf')) panel.innerHTML = `<div class="wk-tm-perf"><fieldset class="wk-gb"><legend>CPU 使用</legend><div class="wk-meter"><canvas class="m-cpu" width="70" height="90"></canvas><span class="m-cpu-t"></span></div></fieldset><fieldset class="wk-gb grow"><legend>CPU 使用记录</legend><canvas class="g-cpu" width="300" height="90"></canvas></fieldset><fieldset class="wk-gb"><legend>PF 使用</legend><div class="wk-meter"><canvas class="m-mem" width="70" height="90"></canvas><span class="m-mem-t"></span></div></fieldset><fieldset class="wk-gb grow"><legend>页面文件使用记录</legend><canvas class="g-mem" width="300" height="90"></canvas></fieldset><div class="wk-tm-tot"><fieldset class="wk-gb"><legend>总数</legend><table class="wk-kv"><tr><td>句柄数</td><td class="r">${(8000 + L.length * 213).toLocaleString('en-US')}</td></tr><tr><td>线程数</td><td class="r">${(300 + L.length * 13)}</td></tr><tr><td>进程数</td><td class="r p-n">${L.length}</td></tr></table></fieldset><fieldset class="wk-gb"><legend>物理内存 (K)</legend><table class="wk-kv"><tr><td>总数</td><td class="r">1,047,532</td></tr><tr><td>可用数</td><td class="r p-av"></td></tr><tr><td>系统缓存</td><td class="r">412,880</td></tr></table></fieldset></div></div>`;
      const meter = (cv, pct, label) => { const c = cv.getContext('2d'), W = cv.width, H = cv.height; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); const rows = 20, lit = Math.round(pct / 100 * rows); for (let i = 0; i < rows; i++) { const y = H - 14 - (i + 1) * 3.7; c.fillStyle = i < lit ? '#00ff00' : '#007000'; c.fillRect(14, y, 18, 2.4); c.fillRect(36, y, 18, 2.4); } c.fillStyle = '#00ff00'; c.font = '11px Tahoma'; c.textAlign = 'center'; c.fillText(label, W / 2, H - 3); };
      const graph = (cv, hist, color) => { const c = cv.getContext('2d'), W = cv.width = cv.clientWidth || 300, H = cv.height; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.strokeStyle = '#008040'; c.lineWidth = 1; const off = (Date.now() / 1000 * 6) % 12; for (let x = W - off; x > 0; x -= 12) { c.beginPath(); c.moveTo(x + .5, 0); c.lineTo(x + .5, H); c.stroke(); } for (let y = 0; y < H; y += 12) { c.beginPath(); c.moveTo(0, y + .5); c.lineTo(W, y + .5); c.stroke(); } c.strokeStyle = color; c.beginPath(); hist.forEach((v, i) => { const x = W - (hist.length - 1 - i) * 4, y = H - v / 100 * H; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); };
      const mp = Math.min(95, Math.round(memTotal() / 1024 / 2462 * 100 + 18));
      meter(panel.querySelector('.m-cpu'), used, used + ' %'); meter(panel.querySelector('.m-mem'), mp, Math.round(memTotal() / 1024 + 120) + ' MB');
      graph(panel.querySelector('.g-cpu'), cpuHist, '#00ff00'); graph(panel.querySelector('.g-mem'), memHist, '#ffff00');
      const av = panel.querySelector('.p-av'); if (av) av.textContent = (1047532 - memTotal() - 380000).toLocaleString('en-US');
      return;
    }
    if (tab === '3') { if (full || !panel.querySelector('.wk-tm-net')) panel.innerHTML = `<div class="wk-tm-net"><fieldset class="wk-gb grow"><legend>本地连接</legend><canvas class="g-net" height="150"></canvas><small>0 %</small></fieldset><div class="wk-lv"><table class="wk-dt"><thead><tr><th>适配器名称</th><th>网络使用</th><th>链接速度</th><th>状态</th></tr></thead><tbody><tr><td>本地连接</td><td>${Math.random() < .3 ? '0.01' : '0'} %</td><td>100 Mbps</td><td>${(WK.GAME.net === false || S().vars.__netoff) ? '已断开' : '已连接上'}</td></tr></tbody></table></div></div>`; const cv = panel.querySelector('.g-net'); const c = cv.getContext('2d'); const W = cv.width = cv.clientWidth || 300, H = cv.height; c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.strokeStyle = '#008040'; for (let x = 0; x < W; x += 12) { c.beginPath(); c.moveTo(x + .5, 0); c.lineTo(x + .5, H); c.stroke(); } for (let y = 0; y < H; y += 12) { c.beginPath(); c.moveTo(0, y + .5); c.lineTo(W, y + .5); c.stroke(); } c.strokeStyle = '#ffff00'; c.beginPath(); c.moveTo(0, H - 1); c.lineTo(W, H - 1); c.stroke(); return; }
    if (tab === '4') { if (full || !panel.querySelector('.wk-tm-users')) panel.innerHTML = `<div class="wk-tm-users wk-lv"><table class="wk-dt"><thead><tr><th>用户</th><th>标识</th><th>状态</th><th>客户端名</th><th>会话</th></tr></thead><tbody><tr class="sel"><td><span class="wk-ic">${WK.IC.user}</span><span>${esc(userName())}</span></td><td>0</td><td>活动</td><td></td><td>Console</td></tr>${(S().vars.__remoteUser ? `<tr><td><span class="wk-ic">${WK.IC.user}</span><span>${esc(S().vars.__remoteUser)}</span></td><td>1</td><td>活动</td><td>${esc(S().vars.__remoteHost || '')}</td><td>RDP-Tcp#1</td></tr>` : '')}</tbody></table></div><div class="wk-tm-btns"><button class="wk-btn" disabled>断开(<u>D</u>)</button><button class="wk-btn" disabled>注销(<u>L</u>)</button><button class="wk-btn" disabled>发送消息(<u>M</u>)...</button></div>`; return; }
  };
  const kill = async () => {
    const p = lastL.find(x => (x.pid + '|' + x.name) === sel); if (!p) return;
    const r = await WK.msg('任务管理器警告', '警告: 终止进程会导致不希望发生的结果，<br>包括数据丢失和系统不稳定。在被终止前，<br>进程将没有机会保存其状态和数据。确实<br>想终止该进程吗?', 'warn', ['是(Y)', '否(N)']);
    if (r !== 0) return;
    if (p.crit) return WK.msg('无法中止进程', '无法完成操作。<br><br>拒绝访问。', 'err');
    if (p.self) return w.close();
    if (p.explorer) { respawning.add('explorer.exe'); const scr = $('.wk-screen'); scr && scr.classList.add('wk-noexplorer'); refresh(true); await sleep(RM ? 300 : 1800); respawning.delete('explorer.exe'); scr && scr.classList.remove('wk-noexplorer'); refresh(true); return; }
    if (p.win) { p.win.forEach(id => WK.close(id)); refresh(true); return; }
    if (p.game) {
      const g = p.game; let res = true;
      if (g.onKill) { try { res = await g.onKill(WK); } catch (e) { console.error(e); res = true; } }
      WK.emit('kill', g.name);
      if (res === false) { refresh(true); return WK.msg('无法中止进程', '无法完成操作。<br><br>拒绝访问。', 'err'); }
      if (res === 'respawn') {
        respawning.add(g.name); refresh(true);
        const rs = S().vars.__respawn = S().vars.__respawn || {}; rs[g.name] = (rs[g.name] || 0) + 1; WK.save();
        setTimeout(() => { respawning.delete(g.name); refresh(true); }, RM ? 600 : 1400 + Math.random() * 900);
        return;
      }
      killed()[g.name] = 1; WK.save(1); sel = null; WK.runWhen(); WK.changed(); refresh(true);
    }
  };
  const refresh = (full) => { lastL = procList(); used = roll(lastL); cpuHist.push(used); memHist.push(Math.min(95, Math.round(lastL.reduce((a, p) => a + p.mem, 0) / 1024 / 2462 * 100 + 18))); if (cpuHist.length > 120) cpuHist.shift(); if (memHist.length > 120) memHist.shift(); draw(full); };
  setTab(tab);
  const iv = setInterval(() => refresh(false), 1000);
  w._cleanup = () => clearInterval(iv);
  return w;
};
WK.procKilled = name => !!killed()[name];

/* ---------------- 系统配置实用程序 ---------------- */
const BASE_START = [
  {name: 'ctfmon', cmd: 'C:\\WINDOWS\\system32\\ctfmon.exe', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1},
  {name: 'SoundMan', cmd: 'SOUNDMAN.EXE', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1},
  {name: 'IMJPMIG8.1', cmd: '"C:\\WINDOWS\\IME\\imjp8_1\\IMJPMIG.EXE" /Spoil /RemAdvDef', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1}
];
const BASE_START_M = [
  {name: 'SecurityHealth', cmd: '%windir%\\system32\\SecurityHealthSystray.exe', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1},
  {name: 'RtkAudUService', cmd: '"C:\\WINDOWS\\System32\\RtkAudUService64.exe" -background', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1},
  {name: 'ctfmon', cmd: 'C:\\WINDOWS\\system32\\ctfmon.exe', loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run', on: true, sys: 1}
];
const startItems = () => (WK.modern ? BASE_START_M : BASE_START).concat((G().startup || []).filter(x => { try { return !x.when || x.when(S(), WK); } catch (e) { return false; } }).map(x => Object.assign({loc: 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run'}, x)));
const stOn = it => { const v = (S().vars.__startup || {})[it.name]; return v == null ? it.on !== false : !!v; };
WK.startupOn = name => { const it = startItems().find(x => x.name === name); return it ? stOn(it) : false; };
WK.apps.msconfig = () => {
  const w = WK.win('msconfig', {title: WK._mx('系统配置实用程序', '系统配置'), icon: 'msconfig', w: 600, h: 440, cls: 'wk-msc', resize: false});
  const pend = {};
  let tab = '5';
  const items = startItems();
  const anyOff = () => items.some(it => !(it.name in pend ? pend[it.name] : stOn(it)));
  const draw = () => {
    w.body.innerHTML = `<div class="wk-tabs">${['一般', 'SYSTEM.INI', 'WIN.INI', 'BOOT.INI', '服务', '启动'].map((t, i) => `<button data-t="${i}" class="${String(i) === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div class="wk-tabp wk-msc-p"></div><div class="wk-dlg-b r"><button class="wk-btn wk-def m-ok">确定</button><button class="wk-btn m-no">取消</button><button class="wk-btn m-ap" ${Object.keys(pend).length ? '' : 'disabled'}>应用(<u>A</u>)</button><button class="wk-btn" disabled>帮助</button></div>`;
    const p = w.body.querySelector('.wk-msc-p');
    if (tab === '0') p.innerHTML = `<fieldset class="wk-gb"><legend>启动选择</legend><label class="wk-ck"><input type="radio" name="msm" ${anyOff() ? '' : 'checked'} disabled> 正常启动 - 加载所有设备驱动程序和服务(<u>N</u>)</label><label class="wk-ck"><input type="radio" name="msm" disabled> 诊断启动 - 仅加载基本设备驱动程序和服务(<u>D</u>)</label><label class="wk-ck"><input type="radio" name="msm" ${anyOff() ? 'checked' : ''} disabled> 有选择的启动(<u>S</u>)</label><div class="wk-msc-sub"><label class="wk-ck"><input type="checkbox" checked disabled> 处理 SYSTEM.INI 文件(<u>Y</u>)</label><label class="wk-ck"><input type="checkbox" checked disabled> 处理 WIN.INI 文件(<u>W</u>)</label><label class="wk-ck"><input type="checkbox" checked disabled> 加载系统服务(<u>L</u>)</label><label class="wk-ck"><input type="checkbox" ${anyOff() ? '' : 'checked'} disabled> 加载启动项(<u>O</u>)</label></div></fieldset><div class="wk-msc-btns"><button class="wk-btn" disabled>启动系统还原(<u>R</u>)</button><button class="wk-btn" disabled>扩展文件(<u>E</u>)...</button></div>`;
    else if (tab === '1' || tab === '2') p.innerHTML = `<div class="wk-tree">${(tab === '1' ? ['[drivers]', 'wave=mmdrv.dll', 'timer=timer.drv', '[mci]', '[driver32]', '[386enh]', 'woafont=dosapp.FON', 'EGA80WOA.FON=EGA80WOA.FON', 'EGA40WOA.FON=EGA40WOA.FON', 'CGA80WOA.FON=CGA80WOA.FON', 'CGA40WOA.FON=CGA40WOA.FON'] : ['[fonts]', '[extensions]', '[mci extensions]', '[files]', '[Mail]', 'MAPI=1', 'CMCDLLNAME32=mapi32.dll', 'CMC=1', 'MAPIX=1', 'OLEMessaging=1']).map(l => `<label class="wk-ck ${l.startsWith('[') ? 'grp' : ''}"><input type="checkbox" checked disabled> ${esc(l)}</label>`).join('')}</div>`;
    else if (tab === '3') p.innerHTML = `<pre class="wk-tree">[boot loader]\ntimeout=30\ndefault=multi(0)disk(0)rdisk(0)partition(1)\\WINDOWS\n[operating systems]\nmulti(0)disk(0)rdisk(0)partition(1)\\WINDOWS="Microsoft Windows XP Home Edition" /noexecute=optin /fastdetect</pre><fieldset class="wk-gb"><legend>启动选项</legend><label class="wk-ck"><input type="checkbox" disabled> /SAFEBOOT</label><label class="wk-ck"><input type="checkbox" disabled> /NOGUIBOOT</label><label class="wk-ck"><input type="checkbox" disabled> /BOOTLOG</label><label class="wk-ck"><input type="checkbox" disabled> /SOS</label></fieldset>`;
    else if (tab === '4') p.innerHTML = `<div class="wk-lv"><table class="wk-dt"><thead><tr><th>服务</th><th>基本</th><th>制造商</th><th>状态</th></tr></thead><tbody>${[['Alerter', 'Microsoft Corporation', '已停止'], ['Application Layer Gateway Service', 'Microsoft Corporation', '正在运行'], ['Automatic Updates', 'Microsoft Corporation', '正在运行'], ['Background Intelligent Transfer Service', 'Microsoft Corporation', '正在运行'], ['DHCP Client', 'Microsoft Corporation', '正在运行'], ['Print Spooler', 'Microsoft Corporation', '正在运行'], ['Remote Desktop Help Session Manager', 'Microsoft Corporation', S().vars.__remoteUser ? '正在运行' : '已停止'], ['Terminal Services', 'Microsoft Corporation', '正在运行'], ['Themes', 'Microsoft Corporation', '正在运行'], ['Windows Audio', 'Microsoft Corporation', '正在运行']].map(s => `<tr><td><label class="wk-ck"><input type="checkbox" checked disabled> ${esc(s[0])}</label></td><td></td><td>${esc(s[1])}</td><td>${esc(s[2])}</td></tr>`).join('')}</tbody></table></div><div class="wk-msc-btns"><label class="wk-ck"><input type="checkbox" disabled> 隐藏所有 Microsoft 服务(<u>H</u>)</label><button class="wk-btn" disabled>全部启用(<u>E</u>)</button><button class="wk-btn" disabled>全部禁用(<u>D</u>)</button></div>`;
    else if (tab === '5') {
      p.innerHTML = `<div class="wk-lv"><table class="wk-dt"><thead><tr><th>启动项目</th><th>命令</th><th>位置</th></tr></thead><tbody>${items.map((it, i) => { const on = it.name in pend ? pend[it.name] : stOn(it); return `<tr title="${esc(it.cmd || '')}"><td><label class="wk-ck"><input type="checkbox" data-i="${i}" ${on ? 'checked' : ''}> ${esc(it.name)}</label></td><td class="wk-msc-cmd">${esc(it.cmd || '')}</td><td>${esc(it.loc)}</td></tr>`; }).join('')}</tbody></table></div><div class="wk-msc-btns"><span class="sp"></span><button class="wk-btn m-all">全部启用(<u>E</u>)</button><button class="wk-btn m-none">全部禁用(<u>D</u>)</button></div>`;
      p.querySelectorAll('input[data-i]').forEach(c => c.onchange = () => { const it = items[+c.dataset.i]; pend[it.name] = c.checked; if (pend[it.name] === stOn(it)) delete pend[it.name]; w.body.querySelector('.m-ap').disabled = !Object.keys(pend).length; });
      p.querySelector('.m-all').onclick = () => { items.forEach(it => { pend[it.name] = true; if (stOn(it)) delete pend[it.name]; }); draw(); };
      p.querySelector('.m-none').onclick = () => { items.forEach(it => { pend[it.name] = false; if (!stOn(it)) delete pend[it.name]; }); draw(); };
    }
    w.body.querySelectorAll('.wk-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    w.body.querySelector('.m-ok').onclick = async () => { const changed = apply(); w.close(); if (changed) { const r = await WK.msg('系统配置', '您必须重新启动计算机，某些由系统配置所做的更改才能生效。', 'q', ['重新启动(R)', '退出而不重新启动(X)']); if (r === 0) { WK.sfx.logoff(); WK.boot(false); } } };
    w.body.querySelector('.m-no').onclick = () => w.close();
    w.body.querySelector('.m-ap').onclick = () => { apply(); draw(); };
  };
  const apply = () => {
    const names = Object.keys(pend); if (!names.length) return false;
    const st = S().vars.__startup = S().vars.__startup || {};
    for (const n of names) { st[n] = pend[n] ? 1 : 0; }
    WK.save(1);
    for (const n of names) { const it = items.find(x => x.name === n); const v = pend[n]; delete pend[n]; if (it && it.onToggle) call(it.onToggle, v, WK, it); WK.emit('startup', {name: n, on: v}); }
    WK.runWhen(); WK.changed();
    return true;
  };
  draw();
  return w;
};
})();

/* ===== src/50-web.js ===== */
/* =====================================================================
   50-web.js：IE6/7 风格浏览器、站点注册（defSite）、搜索引擎（defSearch）、
   页面内链接/表单/证据按钮统一处理（WK.hydrate）
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, call} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const R = WK._R;

/* ---------------- 网址规范化 ---------------- */
const parse = raw => {
  let u = String(raw || '').trim();
  if (!u) return null;
  if (/^about:/i.test(u)) return {host: 'about:', path: u.slice(6) || 'blank', query: '', key: u.toLowerCase()};
  u = u.replace(/^[a-z]+:\/\//i, '').replace(/^\/+/, '');
  const hm = u.match(/^([^/?#]+)([^?#]*)(\?[^#]*)?/);
  if (!hm) return null;
  let host = hm[1].toLowerCase(), path = hm[2] || '/', query = (hm[3] || '').slice(1);
  if (path.length > 1) path = path.replace(/\/+$/, '');
  if (!path) path = '/';
  host = resolveHost(host);
  const key = host + (path === '/' ? '' : path) + (query ? (path === '/' ? '/' : '') + '?' + query : '');
  return {host, path, query, key};
};
const resolveHost = host => { if (R.sites[host] || R.search[host]) return host; if (R.sites['www.' + host] || R.search['www.' + host]) return 'www.' + host; const nw = host.replace(/^www\./, ''); if (R.sites[nw] || R.search[nw]) return nw; return host; };
WK.normUrl = raw => { const p = parse(raw); return p ? p.key : ''; };
const qobj = s => { const o = {}; for (const part of String(s || '').split('&')) { if (!part) continue; const [k, v = ''] = part.split('='); try { o[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { o[k] = v; } } return o; };

/* ---------------- 注册 ---------------- */
WK.defSite = (host, site = {}) => {
  host = String(host).toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const pages = {};
  for (const [k, v] of Object.entries(site.pages || {})) { let kk = k === '404' ? '404' : (k.startsWith('/') ? k : '/' + k); if (kk.length > 1 && !kk.includes('?')) kk = kk.replace(/\/+$/, ''); pages[kk] = v; }
  const old = R.sites[host];
  R.sites[host] = Object.assign({}, old || {}, site, {pages: Object.assign({}, old ? old.pages : {}, pages), forms: Object.assign({}, old ? old.forms : {}, site.forms || {})});
};
WK.defSearch = (host, entries = []) => { host = String(host).toLowerCase(); R.search[host] = (R.search[host] || []).concat(entries); };

/* ---------------- 页面解析 ---------------- */
const searchHome = (host, q) => {
  const site = R.sites[host] || {}, name = site.title || host.replace(/^www\./, '').split('.')[0];
  const logo = String(site.logo || name);
  const colors = ['#2f5fd0', '#d8352a', '#f0b400', '#2f5fd0', '#2aa13e', '#d8352a'];
  const L = Array.from(logo).map((c, i) => `<span style="color:${colors[i % colors.length]}">${esc(c)}</span>`).join('');
  return {L, name};
};
const genSearch = (host, path, q) => {
  const {L, name} = searchHome(host);
  if (path === '/' || !q.q) {
    return {title: name, html: `<div class="wk-se wk-se-home"><div class="wk-se-top"><a data-u="/">网页</a> <a class="dis">新闻</a> <a class="dis">贴吧</a> <a class="dis">知道</a> <a class="dis">MP3</a> <a class="dis">图片</a></div><div class="wk-se-logo">${L}</div><form data-f="__search" class="wk-se-f"><input name="q" autocomplete="off" spellcheck="false" aria-label="搜索"><button type="submit">${esc((R.sites[host] || {}).btn || name + '一下')}</button></form><div class="wk-se-hot">${((R.sites[host] || {}).hot || []).map(k => `<a data-u="/s?q=${encodeURIComponent(k)}">${esc(k)}</a>`).join(' ')}</div><div class="wk-se-foot">©2008 ${esc(name)}　使用前必读</div></div>`};
  }
  const qs = String(q.q).trim(), ql = qs.toLowerCase();
  const hits = (R.search[host] || []).filter(e => { try { return !e.when || e.when(S(), WK); } catch (x) { return false; } }).map(e => {
    const n = (e.k || []).filter(k => { const kl = String(k).toLowerCase(); return ql.includes(kl) || (ql.length >= 2 && kl.includes(ql)); }).length;
    return {e, n};
  }).filter(x => x.n > 0).sort((a, b) => b.n - a.n).map(x => x.e);
  const hl = s => { let t = esc(s || ''); const ks = qs.split(/\s+/).filter(Boolean); for (const k of ks) t = t.split(esc(k)).join(`<em>${esc(k)}</em>`); return t; };
  WK.emit('search', {host, q: qs, results: hits.map(x => x.u)});
  return {title: `${name}搜索_${qs}`, html: `<div class="wk-se"><div class="wk-se-bar"><a data-u="/" class="wk-se-sl">${L}</a><form data-f="__search" class="wk-se-f"><input name="q" value="${esc(qs)}" autocomplete="off" spellcheck="false"><button type="submit">${esc((R.sites[host] || {}).btn || name + '一下')}</button></form></div><div class="wk-se-n">${esc(name)}一下，找到相关网页约 ${hits.length ? (hits.length * 1371 + qs.length * 37).toLocaleString('en-US') : 0} 篇，用时 0.${String(10 + qs.length * 7 % 80).padStart(3, '0')} 秒</div><div class="wk-se-res">${hits.length ? hits.map(e => `<div class="wk-se-r"><a data-u="${esc(e.u || '')}" class="t">${hl(e.title)}</a><p>${hl(e.snip)}</p><span class="u">${esc(String(e.u || '').replace(/^https?:\/\//, ''))} ${e.size || (3 + e.title.length % 40) + 'K'} ${esc(e.date || '')} - <a class="dis">网页快照</a></span></div>`).join('') : `<div class="wk-se-none">抱歉，没有找到与“<b>${esc(qs)}</b>”相关的网页。<br><br>${esc(name)}建议您：<ul><li>看看输入的文字是否有误</li><li>去掉可能不必要的字词，如“的”、“什么”等</li></ul></div>`}</div></div>`};
};
const resolvePage = async (p) => {
  if (p.host === 'about:') return {title: 'about:blank', html: ''};
  const site = R.sites[p.host], isSE = !!R.search[p.host];
  if (!site && !isSE) return {err: 'dns'};
  if (G().net === false || S().vars.__netoff) { if (!(site && site.offline)) return {err: 'offline'}; }
  if (site && site.need) { let ok = true; try { ok = !!site.need(S(), WK); } catch (e) { ok = false; } if (!ok) return {err: 'dns'}; }
  const pages = (site && site.pages) || {}, q = qobj(p.query);
  let v = p.query ? pages[p.path + '?' + p.query] : undefined;
  if (v === undefined) v = pages[p.path];
  if (v === undefined && isSE && (p.path === '/' || p.path === '/s')) return genSearch(p.host, p.path, q);
  if (v === undefined) { const nf = pages['404']; if (nf !== undefined) return Object.assign(await val(nf, q), {code: 404}); return {err: '404'}; }
  return val(v, q);
};
const val = async (v, q) => {
  let r = v;
  if (typeof r === 'function') r = await r(q, WK);
  if (r && typeof r === 'object' && !(r instanceof Element)) {
    let html = r.html; if (typeof html === 'function') html = await html(q, WK);
    if (html == null && typeof r.fn === 'function') html = await r.fn(q, WK);
    if (html && typeof html === 'object') { r = Object.assign({}, r, html); html = html.html; }
    return {html: html || '', title: r.title, ev: r.ev};
  }
  return {html: r == null ? '' : String(r)};
};

/* ---------------- 链接 / 表单 / 证据按钮统一处理 ---------------- */
WK.hydrate = (root, srcName, o = {}) => {
  if (!root || root._hyd) return; root._hyd = 1;
  root.addEventListener('click', e => {
    const ev = e.target.closest('[data-ev]');
    if (ev && root.contains(ev)) { e.preventDefault(); WK.addEv(ev.dataset.ev, ev.dataset.evt || ev.textContent.trim(), ev.dataset.src || (o.src ? o.src() : srcName)); if (ev.tagName === 'BUTTON') { ev.disabled = true; } return; }
    const op = e.target.closest('[data-open]');
    if (op && root.contains(op)) { e.preventDefault(); WK.launch(op.dataset.open); return; }
    const a = e.target.closest('[data-u], a[href]');
    if (a && root.contains(a)) {
      const u = a.dataset.u || a.getAttribute('href');
      if (!u || u.startsWith('#') || /^javascript:/i.test(u)) { if (u && u.length > 1 && u.startsWith('#')) { e.preventDefault(); const t = root.querySelector(u); t && t.scrollIntoView({block: 'start'}); } else if (u) e.preventDefault(); return; }
      e.preventDefault();
      if (o.nav) o.nav(u); else WK.apps.browser(u);
    }
  });
  root.addEventListener('submit', async e => {
    const f = e.target.closest('form'); if (!f) return;
    e.preventDefault();
    if (o.form) return o.form(f);
  });
  if (o.status) {
    root.addEventListener('mouseover', e => { const a = e.target.closest('[data-u], a[href]'); if (a) o.status(o.abs ? o.abs(a.dataset.u || a.getAttribute('href')) : (a.dataset.u || a.getAttribute('href'))); });
    root.addEventListener('mouseout', e => { const a = e.target.closest('[data-u], a[href]'); if (a) o.status(null); });
  }
};

/* ---------------- 浏览器 ---------------- */
const IEIC = {
  ev: WK.IC.evidence, mail: WK.IC.mail, print: WK.IC.print
};
/* 可以多开：第一个窗口 id 是 'ie'，之后是 'ie#2'、'ie#3'……
   browser()            没开过就开一个；已经有窗口时再开一个新的（双击桌面图标 = 新窗口）
   browser(url)         在最近用过的那个窗口里打开；一个都没有就新开
   browser(url, {new:1}) 一定新开一个窗口
   页面里：Shift/Ctrl+单击、鼠标中键、右键菜单、target="_blank" 的链接都在新窗口打开；文件菜单有“新建窗口”。 */
let ieSeq = 1, ieLast = 'ie';
const ieIds = () => Object.keys(WK.wins).filter(k => k === 'ie' || k.startsWith('ie#'));
WK.ieWins = () => ieIds().map(k => WK.wins[k]);
WK.apps.browser = (start, o = {}) => {
  const open = ieIds();
  if (open.length && !o.new && start) { const w0 = WK.win(WK.wins[ieLast] ? ieLast : open[open.length - 1], {}); if (w0.nav) { w0.nav(start); return w0; } }
  const id = !WK.wins.ie ? 'ie' : 'ie#' + (++ieSeq);
  /* 现代皮肤：默认开得大一些（高度约占工作区的 90%） */
  const lay = WK.modern && $('.wk-desk'), LW0 = lay ? lay.clientWidth : 0, LH0 = lay ? lay.clientHeight : 0;
  const w = WK.win(id, {title: WK.L('browser'), icon: 'ie', w: LW0 ? Math.max(920, Math.min(1240, Math.round(LW0 * .82))) : 920, h: LH0 ? Math.max(620, Math.round(LH0 * .9)) : 620, cls: 'wk-ie'});
  /* 存证按钮：没有可存内容时，经典皮肤禁用；现代皮肤只是变灰（wk-noev），点了给一句提示 */
  /* 按钮下方的一句小提示（立刻出现，约 2.6 秒后消失） */
  const evNote = text => {
    const bt = w.body.querySelector('.b-ev'); if (!bt) return;
    w.el.querySelectorAll('.wk-ie-note').forEach(x => x.remove());
    const n = h('div', 'wk-ie-note'); n.textContent = text; n.setAttribute('role', 'status'); n.style.cssText = 'position:absolute;z-index:30';
    w.el.appendChild(n);
    const r = bt.getBoundingClientRect(), wr = w.el.getBoundingClientRect();
    n.style.top = Math.round(r.bottom - wr.top + 6) + 'px'; n.style.left = Math.round(Math.max(6, Math.min(wr.width - n.offsetWidth - 6, r.left + r.width / 2 - wr.left - n.offsetWidth / 2))) + 'px';
    requestAnimationFrame(() => n.classList.add('show'));
    setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 250); }, 2600);
    if (WK.sfx && WK.sfx.click) WK.sfx.click();
  };
  const evOff = (none, has) => { const b = w.body.querySelector('.b-ev'); if (!b) return; if (WK.modern) { b.disabled = !!has; b.classList.toggle('wk-noev', !!none); b.title = none ? '这一页没有能存的原件' : ''; } else b.disabled = !!none || !!has; };
  ieLast = id;
  w.el.addEventListener('pointerdown', () => { ieLast = id; }, true);
  const st = {hist: [], i: -1, cur: null, page: null, side: null, loadT: 0, loading: false};
  w.body.innerHTML = `<div class="wk-ie-top"><div class="wk-mbar-box"></div><div class="wk-ie-throb"><div class="wk-flag"><i></i><i></i><i></i><i></i></div></div></div>
  <div class="wk-ie-tb"><button class="wk-tbt b-back" disabled title="后退">${WK.IC.back}<span>后退</span><em>▾</em></button><button class="wk-tbt b-fwd" disabled title="前进">${WK.IC.fwd}<em>▾</em></button><button class="wk-tbt b-stop" title="停止">${WK.IC.stop}</button><button class="wk-tbt b-ref" title="刷新">${WK.IC.refresh}</button><button class="wk-tbt b-home" title="主页">${WK.IC.home}</button><span class="wk-tsep"></span><button class="wk-tbt b-srch" title="搜索">${WK.IC.search}<span>搜索</span></button><button class="wk-tbt b-fav" title="收藏夹">${WK.IC.star}<span>收藏夹</span></button><button class="wk-tbt b-his" title="历史">${WK.IC.history}</button><span class="wk-tsep"></span><button class="wk-tbt b-ev" disabled title="把这个网页加入${esc(WK.L('evidence'))}">${WK.IC.evidence}<span>加入${esc(WK.L('evidence'))}</span></button><button class="wk-tbt b-print" title="打印">${WK.IC.print}</button></div>
  <div class="wk-ex-ad wk-ie-ad"><span>地址(<u>D</u>)</span><div class="wk-ad-f"><i>${WK.IC.html}</i><input spellcheck="false" autocomplete="off" aria-label="地址"><b class="wk-ad-dd">▾</b></div><button class="wk-go">${WK.IC.go}<span>转到</span></button><span class="wk-ie-links">链接 <b>»</b></span></div>
  <div class="wk-ie-main"><div class="wk-ie-side" hidden><div class="wk-ie-sh"><b></b><button class="wk-ie-sx" title="关闭">×</button></div><div class="wk-ie-sl"></div></div><div class="wk-ie-pg" tabindex="0"></div></div>
  <div class="wk-sbar wk-ie-sb"><span class="wk-ie-st">完毕</span><span class="wk-ie-pr"><i></i></span><span class="wk-ie-zone">${WK.IC.ie}Internet</span></div>`;
  const q = s => w.body.querySelector(s);
  const pg = q('.wk-ie-pg'), ad = q('.wk-ie-ad input'), stx = q('.wk-ie-st'), pr = q('.wk-ie-pr i'), throb = q('.wk-ie-throb');
  const status = t => { stx.textContent = t == null ? (st.loading ? stx.textContent : '完毕') : t; };
  const abs = u => {
    if (!u) return '';
    if (/^[a-z]+:\/\//i.test(u) || /^about:/i.test(u)) return u;
    if (u.startsWith('/')) return 'http://' + (st.cur ? st.cur.host : '') + u;
    if (/^[\w-]+(\.[\w-]+)+/.test(u)) return 'http://' + u;
    if (st.cur) { const base = st.cur.path.replace(/[^/]*$/, ''); return 'http://' + st.cur.host + base + u; }
    return 'http://' + u;
  };
  const errPage = (u, kind) => kind === '404' ? `<div class="wk-ie-err"><h2><span>${WK.IC.dinfo}</span>无法找到网页</h2><p>您正在搜索的网页可能已经删除、更名或暂时不可用。</p><hr><p>请尝试以下操作：</p><ul><li>如果您在地址栏中键入了网页地址，请确保其拼写正确。</li><li>打开 <a data-u="http://${esc(st.cur ? st.cur.host : '')}">${esc(st.cur ? st.cur.host : '')}</a> 主页，然后查找指向您感兴趣信息的链接。</li><li>单击<a data-act="back">后退</a>按钮尝试其他链接。</li></ul><p class="code">HTTP 404 - 无法找到文件<br>${esc(WK.L('browser'))}</p></div>`
    : `<div class="wk-ie-err"><h2><span>${WK.IC.dinfo}</span>${kind === 'offline' ? '网页不可用于脱机浏览' : '无法显示网页'}</h2><p>${kind === 'offline' ? '您正在脱机工作，或者网络连接已断开。' : '您要访问的网页目前不可用。网站可能遇到支持问题，或者您需要调整浏览器设置。'}</p><hr><p>请尝试以下操作：</p><ul><li>单击<a data-act="reload">刷新</a>按钮，或以后再试。</li><li>如果您在地址栏中键入了网页地址，请确保其拼写正确。</li><li>要检查连接设置，请单击<b>工具</b>菜单，然后单击 <b>Internet 选项</b>。</li></ul><p class="code">找不到服务器或 DNS 错误<br>${esc(WK.L('browser'))}</p></div>`;
  const setNavBtns = () => { q('.b-back').disabled = st.i <= 0; q('.b-fwd').disabled = st.i >= st.hist.length - 1; };
  let seq = 0;
  const nav = async (raw, push = true) => {
    const u = abs(String(raw || '').trim()); const p = parse(u);
    if (!p) return;
    const my = ++seq;
    if (push) { st.hist = st.hist.slice(0, st.i + 1); st.hist.push(p.key); st.i = st.hist.length - 1; }
    setNavBtns();
    ad.value = p.host === 'about:' ? p.key : 'http://' + p.key + (p.path === '/' && !p.query ? '/' : '');
    st.loading = true; throb.classList.add('on'); pg.classList.add('loading');
    status(`正在打开网页 ${ad.value}...`);
    pr.parentNode.classList.add('on'); pr.style.transition = 'none'; pr.style.width = '0%';
    const res = await resolvePage(p);
    const delay = RM ? 60 : res.err ? 1200 + Math.random() * 700 : 280 + Math.random() * 520;
    requestAnimationFrame(() => { pr.style.transition = `width ${delay}ms cubic-bezier(.3,.7,.4,1)`; pr.style.width = '92%'; });
    await sleep(delay);
    if (my !== seq || !w.el.isConnected) return;
    st.cur = p; st.page = res;
    if (res.err) { pg.innerHTML = errPage(p.key, res.err); w.setTitle((res.err === 'offline' ? '网页不可用于脱机浏览' : res.err === '404' ? '无法找到网页' : '无法显示网页') + ' - ' + WK.L('browserTitle', 'Microsoft Internet Explorer', 'browser')); evOff(true); }
    else {
      pg.innerHTML = res.html || '';
      const t = res.title || (R.sites[p.host] && R.sites[p.host].title) || (pg.querySelector('h1,h2,title') || {}).textContent || p.key;
      st.title = t; w.setTitle(`${t} - ${WK.L('browserTitle', 'Microsoft Internet Explorer', 'browser')}`);
      evOff(!res.ev, !!res.ev && WK.hasEv(res.ev.id));
      q('.b-ev span').textContent = res.ev && WK.hasEv(res.ev.id) ? `已在${WK.L('evidence')}` : `加入${WK.L('evidence')}`;
      /* 记录访问 */
      const H = S().vars.__ieHist = S().vars.__ieHist || [];
      if (!H.length || H[H.length - 1].u !== p.key) { H.push({u: p.key, title: t, t: WK.nowStr()}); if (H.length > 200) H.shift(); WK.save(); }
      WK.markRead('url:' + p.key);
      WK.emit('site', p.key);
    }
    pg.scrollTop = 0;
    pr.style.transition = 'width 120ms'; pr.style.width = '100%';
    setTimeout(() => { pr.parentNode.classList.remove('on'); }, 260);
    st.loading = false; throb.classList.remove('on'); pg.classList.remove('loading');
    status('完毕');
    if (st.side === 'his') drawSide();
  };
  w.nav = nav;
  /* 页面交互 */
  WK.hydrate(pg, '网页', {nav: u => nav(u), abs, status: t => status(t == null ? null : t), src: () => st.title ? `${st.title}（${st.cur ? st.cur.key : ''}）` : (st.cur ? st.cur.key : '网页'), form: async f => {
    const name = f.dataset.f;
    const fields = {}; new FormData(f).forEach((v, k) => { fields[k] = v; });
    if (name === '__search') return nav('http://' + st.cur.host + '/s?q=' + encodeURIComponent(fields.q || ''));
    const site = R.sites[st.cur ? st.cur.host : ''];
    const fn = site && site.forms && site.forms[name];
    if (!fn) { status('完毕'); return; }
    status('正在提交表单...'); throb.classList.add('on');
    let r; try { r = await fn(fields, WK); } catch (e) { console.error(e); r = null; }
    await sleep(RM ? 30 : 300 + Math.random() * 300);
    throb.classList.remove('on'); status('完毕');
    if (r == null || r === false) return;
    if (typeof r === 'object') { if (r.url) return nav(r.url); pg.innerHTML = r.html || ''; if (r.title) w.setTitle(r.title + ' - ' + WK.L('browserTitle', 'Microsoft Internet Explorer', 'browser')); pg.scrollTop = 0; return; }
    const s = String(r);
    if (/^\s*</.test(s) || /<[a-z][\s\S]*>/i.test(s)) { pg.innerHTML = s; pg.scrollTop = 0; WK.emit('form', name); return; }
    nav(s);
  }});
  /* 在新窗口打开链接 */
  const linkOf = e => { const a = e.target.closest && e.target.closest('[data-u], a[href]'); if (!a || !pg.contains(a)) return null; const u = a.dataset.u || a.getAttribute('href'); return (!u || u.startsWith('#') || /^javascript:/i.test(u)) ? null : {a, u: abs(u)}; };
  const newWin = u => WK.apps.browser(u, {new: true});
  pg.addEventListener('click', e => { const l = linkOf(e); if (l && (e.shiftKey || e.ctrlKey || e.metaKey || l.a.getAttribute('target') === '_blank')) { e.preventDefault(); e.stopPropagation(); newWin(l.u); } }, true);
  pg.addEventListener('auxclick', e => { const l = linkOf(e); if (l && e.button === 1) { e.preventDefault(); e.stopPropagation(); newWin(l.u); } }, true);
  pg.addEventListener('mousedown', e => { if (e.button === 1 && linkOf(e)) e.preventDefault(); });
  pg.addEventListener('contextmenu', e => { const l = linkOf(e); if (!l) return; e.preventDefault(); e.stopPropagation(); WK.menu(e.clientX, e.clientY, [{t: '打开(O)', fn: () => nav(l.u)}, {t: '在新窗口中打开(N)', fn: () => newWin(l.u)}, '-', {t: '复制快捷方式(T)', fn: () => { try { navigator.clipboard.writeText(l.u); } catch (x) {} }}, {t: '添加到收藏夹(F)...', dis: true}]); });
  pg.addEventListener('click', e => { const a = e.target.closest('[data-act]'); if (!a) return; e.preventDefault(); if (a.dataset.act === 'back') q('.b-back').click(); if (a.dataset.act === 'reload') q('.b-ref').click(); });
  /* 工具栏 */
  q('.b-back').onclick = () => { if (st.i > 0) { st.i--; nav(st.hist[st.i], false); } };
  q('.b-fwd').onclick = () => { if (st.i < st.hist.length - 1) { st.i++; nav(st.hist[st.i], false); } };
  q('.b-stop').onclick = () => { seq++; st.loading = false; throb.classList.remove('on'); pg.classList.remove('loading'); pr.parentNode.classList.remove('on'); status('完毕'); };
  q('.b-ref').onclick = () => { if (st.hist[st.i]) nav(st.hist[st.i], false); };
  const home = () => G().homepage || ((G().favorites || [])[0] || {}).u || 'about:blank';
  q('.b-home').onclick = () => nav(home());
  q('.b-srch').onclick = () => { const se = Object.keys(R.search)[0]; if (se) nav('http://' + se); };
  q('.b-fav').onclick = () => toggleSide('fav');
  q('.b-his').onclick = () => toggleSide('his');
  q('.b-ev').onclick = () => { const ev = st.page && st.page.ev; if (!ev) { if (WK.modern) evNote('这一页没有能存的原件。'); return; } WK.addEv(ev.id, ev.title || st.title, ev.src || (st.title + '（' + st.cur.key + '）')); q('.b-ev').disabled = true; q('.b-ev span').textContent = `已在${WK.L('evidence')}`; };
  q('.b-print').onclick = () => WK.msg('打印', '没有安装打印机。<br>要安装打印机，请转到“' + WK.L('ctrl') + '”。', 'warn');
  const go = () => nav(ad.value);
  q('.wk-go').onclick = go; ad.onkeydown = e => { if (e.key === 'Enter') go(); }; ad.onfocus = () => setTimeout(() => ad.select(), 0);
  q('.wk-ad-dd').onclick = () => { const H = (S().vars.__ieHist || []).slice(-12).reverse(); const seen = new Set(); WK.menuAt(q('.wk-ad-f'), H.filter(x => !seen.has(x.u) && seen.add(x.u)).map(x => ({t: 'http://' + x.u, ic: 'html', fn: () => nav(x.u)})).concat(H.length ? [] : [{t: '（空）', dis: true}])); };
  /* 侧栏：收藏夹 / 历史记录 */
  const toggleSide = k => { st.side = st.side === k ? null : k; drawSide(); };
  const drawSide = () => {
    const side = q('.wk-ie-side'); side.hidden = !st.side;
    q('.b-fav').classList.toggle('on', st.side === 'fav'); q('.b-his').classList.toggle('on', st.side === 'his');
    if (!st.side) return;
    side.querySelector('b').textContent = st.side === 'fav' ? '收藏夹' : '历史记录';
    const sl = side.querySelector('.wk-ie-sl');
    if (st.side === 'fav') sl.innerHTML = `<div class="wk-ie-sb2"><button class="wk-btn sm" disabled>添加(A)...</button><button class="wk-btn sm" disabled>整理(O)...</button></div>` + (G().favorites || []).map(f => `<a data-go="${esc(f.u)}">${WK.IC.html}<span>${esc(f.n)}</span></a>`).join('');
    else {
      const old = (G().history || []).map(x => ({u: WK.normUrl(x.u), title: x.title || x.u, t: x.t || ''}));
      const mine = (S().vars.__ieHist || []).map(x => ({u: x.u, title: x.title, t: x.t}));
      const all = old.concat(mine);
      const groups = {}; for (const x of all) { const d = String(x.t || '').slice(0, 10) || '更早'; (groups[d] = groups[d] || []).push(x); }
      const wk = d => { const dt = WK.parseDT(d); return dt ? ' (星期' + '日一二三四五六'[dt.getDay()] + ')' : ''; };
      sl.innerHTML = Object.keys(groups).sort().reverse().map(d => `<details open><summary>${WK.IC.history}<span>${esc(d)}${esc(wk(d))}</span></summary>${(() => { const seen = new Set(); return groups[d].slice().reverse().filter(x => !seen.has(x.u) && seen.add(x.u)).map(x => `<a data-go="${esc(x.u)}" title="${esc('http://' + x.u)}">${WK.IC.html}<span>${esc(x.title)}</span></a>`).join(''); })()}</details>`).join('') || '<p class="wk-empty">没有历史记录。</p>';
    }
    sl.querySelectorAll('[data-go]').forEach(a => a.onclick = () => nav(a.dataset.go));
  };
  q('.wk-ie-sx').onclick = () => { st.side = null; drawSide(); };
  WK.menubar(q('.wk-mbar-box'), [
    ['文件(F)', [{t: '新建窗口(N)', k: 'Ctrl+N', fn: () => newWin(st.cur ? 'http://' + st.cur.key : home())}, {t: '打开(O)...', fn: async () => { const v = await WK.ask('打开', '请键入 Internet 地址（URL），' + WK.L('browser') + ' 将为您打开它。'); if (v) nav(v); }}, {t: '另存为(A)...', dis: true}, {sep: 1}, {t: '打印(P)...', fn: () => q('.b-print').click()}, {sep: 1}, {t: '属性(R)', fn: () => WK.msg('属性', `协议：超文本传输协议<br>类型：HTML 文档<br>地址(URL)：<br>${esc(ad.value)}`, 'info')}, {t: '关闭(C)', fn: () => w.close()}]],
    ['编辑(E)', [{t: '复制(C)', fn: () => { try { document.execCommand('copy'); } catch (e) {} }}, {t: '全选(A)', dis: true}, {sep: 1}, {t: '在此页上查找(F)...', fn: async () => { const s = await WK.ask('查找', '查找内容(N)：'); if (!s) return; if (window.find && window.find(s)) return; WK.msg(WK.L('browser'), '已完成对文档的搜索。', 'info'); }}]],
    ['查看(V)', [{t: '状态栏(B)', on: 1}, {t: '浏览器栏(E)', dis: true}, {sep: 1}, {t: '停止(P)', k: 'Esc', fn: () => q('.b-stop').click()}, {t: '刷新(R)', k: 'F5', fn: () => q('.b-ref').click()}, {sep: 1}, {t: '源文件(C)', fn: () => WK.apps.notepad((st.cur ? st.cur.key.replace(/[\\/?:*"<>|]/g, '_') : 'blank') + '[1]', pg.innerHTML, {ro: true, id: 'np:src'})}]],
    ['收藏(A)', () => [{t: '添加到收藏夹(A)...', dis: true}, {t: '整理收藏夹(O)...', dis: true}, {sep: 1}].concat((G().favorites || []).map(f => ({t: f.n, ic: 'html', fn: () => nav(f.u)})))],
    ['工具(T)', [{t: '邮件和新闻(M)', fn: () => WK.apps.mail && WK.apps.mail()}, {sep: 1}, {t: 'Internet 选项(O)...', fn: () => WK.msg('Internet 选项', `主页：${esc(home())}<br><br>Internet 临时文件：250 MB<br>历史记录保存天数：20`, 'info')}]],
    ['帮助(H)', [{t: '关于 ' + WK.L('browser') + '(A)', fn: () => WK.msg('关于 ' + WK.L('browser'), WK._mx('<b>Microsoft® Internet Explorer</b><br>版本：6.00.2900.5512.xpsp.080413-2111<br>密码强度：128 位<br>产品 ID：76487-OEM-0011903-00107', `<b>${esc(WK.L('browser'))}</b><br>版本 141.0.7390.66（正式版本）（64 位）<br>已是最新版本。`), 'info')}]]
  ]);
  WK._skin('browser', w, {st, nav, newWin, home, toggleSide});
  nav(start || home());
  return w;
};
})();

/* ===== src/60-comm.js ===== */
/* =====================================================================
   60-comm.js：邮件客户端“信使”（Foxmail 风格）、聊天“嘟嘟”（QQ 2008 风格）、
   实时脚本对话引擎（defChat / chatGo / chatSay / chatOpts / setStatus / imLogin）
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, narrow, coarse, hash, call, longPress} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const R = WK._R;
const isHtml = s => /^\s*</.test(String(s || ''));
const textHtml = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a data-u="$1">$1</a>');

/* ============================== 邮件 ============================== */
WK.defMail = cfg => { R.mails.push(cfg || {}); };
const mcfg = () => {
  const c = {account: '', name: '', lock: null, folders: null, mails: [], onSend: null, pop: ''};
  for (const m of R.mails) { for (const k of ['account', 'name', 'lock', 'folders', 'onSend', 'pop', 'smtp', 'title']) if (m[k] != null) c[k] = m[k]; c.mails = c.mails.concat(m.mails || []); }
  c.folders = c.folders || ['收件箱', '已发送', '草稿箱', '垃圾邮件', '已删除'];
  return c;
};
const mvis = m => { try { return !m.when || m.when(S(), WK); } catch (e) { return false; } };
const mailId = m => m.id || ('m' + hash(m.subj + m.date));
const allMail = () => { const c = mcfg(); return c.mails.filter(mvis).concat((S().vars.__sentMail || []).map(x => Object.assign({folder: '已发送'}, x))); };
const isUnread = m => !S().read['mail:' + mailId(m)] && (m.unread || (S().vars.__mailNew || {})[mailId(m)]);
const nameOf = f => { const m = String(f || '').match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>/); return m ? (m[1] || m[2]) : String(f || ''); };
/* 新邮件检测：可见邮件集合变大就提示 */
const checkMail = () => {
  if (!WK.deskReady() || !R.mails.length) return;
  const ids = mcfg().mails.filter(mvis).map(mailId);
  const seen = S().vars.__mailSeen;
  if (!seen) { S().vars.__mailSeen = ids; WK.save(); return; }
  const nw = ids.filter(i => !seen.includes(i));
  if (!nw.length) return;
  S().vars.__mailSeen = seen.concat(nw);
  const nm = S().vars.__mailNew = S().vars.__mailNew || {}; nw.forEach(i => nm[i] = 1);
  WK.save();
  WK.sfx.mail();
  const first = mcfg().mails.find(m => mailId(m) === nw[0]);
  WK.balloon(WK.L('mail'), `您有 ${nw.length} 封新邮件。${first ? `<br>来自：${esc(nameOf(first.from))}<br>主题：${esc(first.subj || '')}` : ''}`, 7000, () => WK.apps.mail(), 'info');
  if (WK.wins.mail && WK.wins.mail.redraw) WK.wins.mail.redraw();
};
WK.onChange(checkMail);
WK._hooks.afterDesk.push(() => setTimeout(checkMail, 1500));
WK._hooks.tray.push(() => {
  if (!R.mails.length) return null;
  const n = allMail().filter(isUnread).length;
  return n && (S().vars.__mailNew && Object.keys(S().vars.__mailNew).some(i => !S().read['mail:' + i])) ? {id: '__mail', ic: 'mail', title: `您有 ${n} 封未读邮件`, onClick: () => WK.apps.mail()} : null;
});

let mailAsking = false;
WK.apps.mail = async (o = {}) => {
  const c = mcfg();
  if (WK.wins.mail) { WK.restore('mail'); WK.focus('mail'); if (o.id && WK.wins.mail.openMail) WK.wins.mail.openMail(o.id); return WK.wins.mail; }
  if (c.lock && !S().f['@mailUnlock']) {
    if (mailAsking) return null; // 已有口令框在等待，不重复弹
    mailAsking = true;
    try { for (;;) {
      const v = await WK.ask(c.lock.title || (WK.L('mail') + ' - 帐户口令'), `请输入帐户“${esc(c.name || c.account)}”的访问口令：<br><small>${esc(c.account)}</small>`, {pw: true, hint: c.lock.hint});
      if (v == null) return null;
      if (WK.pwOK(v, c.lock.pw)) { S().f['@mailUnlock'] = 1; WK.save(1); WK.sfx.unlock(); if (c.lock.flag) WK.flag(c.lock.flag); break; }
      await WK.msg(WK.L('mail'), '口令错误，请重新输入。', 'err');
    } } finally { mailAsking = false; }
  }
  const w = WK.win('mail', {title: '', icon: 'mail', w: 900, h: 600, cls: 'wk-mail'});
  let folder = '收件箱', cur = null;
  const draw = () => {
    const L = allMail(), fl = L.filter(m => (m.folder || '收件箱') === folder).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    w.setTitle(WK._mx(`${c.title || WK.L('mail')} - [${folder}]`, `${folder} - ${c.title || WK.L('mail')}`));
    const cnt = f => L.filter(m => (m.folder || '收件箱') === f && isUnread(m)).length;
    const FIC = {'收件箱': 'mailu', '已发送': 'mailr', '草稿箱': 'txt', '垃圾邮件': 'derr', '已删除': 'bin'};
    const sent = folder === '已发送' || folder === '草稿箱';
    w.body.innerHTML = `<div class="wk-mbar-box"></div><div class="wk-ml-tb"><button class="m-get">${WK.IC.mail}<span>收取</span></button><button class="m-new">${WK.IC.txt}<span>撰写</span></button><button class="m-rep" ${cur ? '' : 'disabled'}>${WK.IC.back}<span>回复</span></button><button class="m-fwd" ${cur ? '' : 'disabled'}>${WK.IC.fwd}<span>转发</span></button><button class="m-del" ${cur ? '' : 'disabled'}>${WK.IC.derr}<span>删除</span></button><button class="m-prt" ${cur ? '' : 'disabled'}>${WK.IC.print}<span>打印</span></button><span class="wk-tsep"></span><button class="m-book">${WK.IC.users}<span>地址簿</span></button></div>
    <div class="wk-ml-main"><div class="wk-ml-side"><div class="wk-ml-acc">${WK.IC.user}<b>${esc(c.name || c.account)}</b></div>${c.folders.map(f => `<a data-f="${esc(f)}" class="${f === folder ? 'on' : ''}"><i>${WK.icon(FIC[f] || 'folder')}</i><span>${esc(f)}</span>${cnt(f) ? `<b>(${cnt(f)})</b>` : ''}</a>`).join('')}<div class="wk-ml-addr">${esc(c.account)}</div></div>
    <div class="wk-ml-r"><div class="wk-ml-list"><table class="wk-dt"><thead><tr><th class="ic"></th><th class="ic">${WK.IC.clip}</th><th>${sent ? '收件人' : '发件人'}</th><th>主题</th><th>日期</th></tr></thead><tbody>${fl.map(m => { const id = mailId(m); return `<tr data-id="${esc(id)}" class="${isUnread(m) ? 'un' : ''} ${cur === id ? 'sel' : ''}" tabindex="0"><td class="ic">${isUnread(m) ? WK.IC.mailu : WK.IC.mailr}</td><td class="ic">${(m.att || []).length ? WK.IC.clip : ''}</td><td>${esc(nameOf(sent ? m.to : m.from))}</td><td>${esc(m.subj || '(无主题)')}</td><td>${esc(m.date || '')}</td></tr>`; }).join('') || `<tr class="empty"><td colspan="5">（此文件夹中没有邮件）</td></tr>`}</tbody></table></div><div class="wk-ml-view"></div></div></div>
    <div class="wk-sbar"><span>邮件：${fl.length}，未读：${fl.filter(isUnread).length}</span><span>${esc(c.account)}</span></div>`;
    WK.menubar(w.body.querySelector('.wk-mbar-box'), [['文件(F)', [{t: '收取新邮件(R)', fn: receive}, {sep: 1}, {t: '退出(X)', fn: () => w.close()}]], ['编辑(E)', [{t: '全选(A)', dis: true}, {t: '查找(F)...', fn: findMail}]], ['查看(V)', [{t: '预览窗口(P)', on: 1}]], ['邮件(M)', [{t: '撰写新邮件(N)', fn: () => compose()}, {t: '回复(R)', dis: !cur, fn: () => reply()}]], ['工具(T)', [{t: '帐户管理(A)...', fn: () => WK.msg('帐户管理', `帐户：${esc(c.account)}<br>接收服务器：${esc(c.pop || 'pop3.' + (c.account.split('@')[1] || 'mail.com'))}<br>发送服务器：${esc(c.smtp || 'smtp.' + (c.account.split('@')[1] || 'mail.com'))}`, 'info')}]], ['帮助(H)', [{t: '关于' + WK.L('mail') + '(A)', fn: () => WK.msg('关于' + WK.L('mail'), WK.L('mail') + WK._mx(' 6.5', ' 2026') + '<br>电子邮件客户端', 'info')}]]]);
    const q = s => w.body.querySelector(s);
    w.body.querySelectorAll('[data-f]').forEach(a => a.onclick = () => { folder = a.dataset.f; cur = null; draw(); });
    w.body.querySelectorAll('tr[data-id]').forEach(tr => { tr.onclick = () => openMail(tr.dataset.id); tr.ondblclick = () => popMail(tr.dataset.id); tr.onkeydown = e => { if (e.key === 'Enter') popMail(tr.dataset.id); }; });
    q('.m-get').onclick = receive; q('.m-new').onclick = () => compose(); q('.m-rep').onclick = () => reply(); q('.m-fwd').onclick = () => reply(true);
    q('.m-del').onclick = () => WK.msg(WK.L('mail'), '无法删除邮件：邮箱文件被锁定。', 'err');
    q('.m-prt').onclick = () => WK.msg('打印', '没有安装打印机。', 'warn');
    q('.m-book').onclick = () => { const ppl = {}; for (const m of allMail()) { for (const f of [m.from, m.to]) { if (f && !String(f).includes(c.account)) ppl[f] = 1; } } WK.msg('地址簿', Object.keys(ppl).slice(0, 14).map(esc).join('<br>') || '（空）', 'info'); };
    if (cur) renderView(cur);
    WK._skin('mail', w, {c, folder, cur});
  };
  const renderView = id => {
    const m = allMail().find(x => mailId(x) === id); const v = w.body.querySelector('.wk-ml-view'); if (!m || !v) return;
    v.innerHTML = `<div class="wk-ml-h"><div class="wk-ml-subj">${esc(m.subj || '(无主题)')}</div><table class="wk-kv"><tr><td>发件人：</td><td>${esc(m.from || '')}</td></tr><tr><td>收件人：</td><td>${esc(m.to || c.account)}</td></tr><tr><td>日　期：</td><td>${esc(m.date || '')}</td></tr></table>${m.ev ? `<button class="wk-btn sm wk-ml-ev" ${WK.hasEv(m.ev.id) ? 'disabled' : ''}>${WK.IC.evidence}${WK.hasEv(m.ev.id) ? `已在${WK.L('evidence')}` : `加入${WK.L('evidence')}`}</button>` : ''}</div>${(m.att || []).length ? `<div class="wk-ml-att"><span>附件：</span>${m.att.map((a, i) => `<button class="wk-ml-a" data-i="${i}" title="双击打开">${WK.nodeIcon(attNode(m, a))}<span>${esc(a.n)}</span><small>(${esc(WK.metaOf(attNode(m, a)).size || '')})</small></button>`).join('')}</div>` : ''}<div class="wk-ml-body"></div>`;
    const body = v.querySelector('.wk-ml-body');
    body.innerHTML = isHtml(m.body) ? m.body : `<div class="wk-ml-txt">${textHtml(m.body || '')}</div>`;
    WK.hydrate(body, '邮件：' + (m.subj || ''));
    const evb = v.querySelector('.wk-ml-ev'); if (evb) evb.onclick = () => { WK.addEv(m.ev.id, m.ev.title || m.subj, m.ev.src || `邮件：${m.subj}（${nameOf(m.from)}，${m.date}）`); evb.disabled = true; };
    v.querySelectorAll('.wk-ml-a').forEach(b => { const a = attNode(m, m.att[+b.dataset.i]); b.ondblclick = () => WK.openNode(a); b.onclick = () => { if (coarse() || narrow()) WK.openNode(a); }; b.oncontextmenu = e => { e.preventDefault(); WK.nodeMenu(a, e.clientX, e.clientY, {noEdit: true, extra: [{t: '另存为(A)...', fn: () => WK.msg('另存为', '无法保存附件：磁盘只读。', 'err')}]}); }; longPress(b, e => WK.nodeMenu(a, e.clientX, e.clientY, {noEdit: true})); });
  };
  const openMail = id => { cur = id; if (WK.markRead('mail:' + id)) { WK.emit('mail', id); } draw(); };
  w.openMail = id => { const m = allMail().find(x => mailId(x) === id); if (m) { folder = m.folder || '收件箱'; openMail(id); } };
  const popMail = id => { openMail(id); };
  const receive = async () => {
    const body = h('div', 'wk-dlg wk-prog', `<div class="wk-pr-t">正在连接 ${esc(c.pop || 'pop3.' + (c.account.split('@')[1] || 'mail.com'))}……</div><div class="wk-progress"><i></i></div><div class="wk-pr-f"></div>`);
    const dw = WK.win('mailrecv', {title: '收取邮件', icon: 'mail', w: 380, h: 'auto', body, resize: false, modal: true, cls: 'wk-dlgwin', silent: true}); WK._center(dw);
    for (let i = 1; i <= 10; i++) { body.querySelector('.wk-progress i').style.width = i * 10 + '%'; if (i === 4) body.querySelector('.wk-pr-t').textContent = '正在检查新邮件……'; await sleep(RM ? 20 : 110); }
    WK.close(dw.id);
    checkMail();
    const n = allMail().filter(isUnread).length;
    WK.balloon(WK.L('mail'), n ? `收件箱中有 ${n} 封未读邮件。` : '没有新邮件。', 3000);
    draw();
  };
  const findMail = async () => { const s = await WK.ask('查找邮件', '包含以下文字：'); if (!s) return; const m = allMail().find(x => (x.subj + x.body + x.from).includes(s)); if (!m) return WK.msg('查找', `没有找到包含“${esc(s)}”的邮件。`, 'info'); folder = m.folder || '收件箱'; openMail(mailId(m)); };
  const reply = (fwd) => { const m = allMail().find(x => mailId(x) === cur); if (!m) return; compose({to: fwd ? '' : m.from, subj: (fwd ? 'Fw: ' : 'Re: ') + (m.subj || ''), body: `\n\n\n------------------ 原始邮件 ------------------\n发件人: ${m.from}\n发送时间: ${m.date}\n主题: ${m.subj}\n\n${String(m.body || '').replace(/<[^>]+>/g, '')}`}); };
  const compose = (p = {}) => {
    const cw = WK.win('compose' + Date.now(), {title: '写邮件', icon: 'txt', w: 600, h: 460, cls: 'wk-compose'});
    cw.body.innerHTML = `<div class="wk-ml-tb"><button class="c-send">${WK.IC.mail}<span>发送</span></button><button class="c-att" disabled>${WK.IC.clip}<span>附件</span></button></div><div class="wk-cp-f"><label>发件人：<input class="wk-inp" readonly value="${esc((c.name ? c.name + ' ' : '') + '<' + c.account + '>')}"></label><label>收件人：<input class="wk-inp c-to" value="${esc(p.to || '')}"></label><label>主　题：<input class="wk-inp c-subj" value="${esc(p.subj || '')}"></label></div><textarea class="wk-inp c-body">${esc(p.body || '')}</textarea>`;
    cw.body.querySelector('.c-send').onclick = async () => {
      const f = {to: cw.body.querySelector('.c-to').value.trim(), subj: cw.body.querySelector('.c-subj').value.trim(), body: cw.body.querySelector('.c-body').value};
      if (!f.to) return WK.msg(WK.L('mail'), '请填写收件人。', 'warn');
      let ok = false; if (c.onSend) { try { ok = await c.onSend(f, WK); } catch (e) { ok = false; } }
      if (ok) { const L = S().vars.__sentMail = S().vars.__sentMail || []; L.push({id: 'sent' + Date.now(), from: `${c.name} <${c.account}>`, to: f.to, subj: f.subj, body: f.body, date: WK.nowStr()}); WK.save(1); cw.close(); WK.balloon(WK.L('mail'), '邮件已发送。', 3000); draw(); return; }
      WK.msg(WK.L('mail') + ' - 发送失败', `邮件发送失败。<br><br>服务器 ${esc(c.smtp || 'smtp.' + (c.account.split('@')[1] || 'mail.com'))} 响应：<br><small>550 帐户已被限制发信。</small>`, 'err');
    };
  };
  w.redraw = draw;
  draw();
  w._cleanup = WK.onChange(() => { if (w.el.isConnected) { const sc = w.body.querySelector('.wk-ml-list'); const t = sc ? sc.scrollTop : 0; draw(); const sc2 = w.body.querySelector('.wk-ml-list'); if (sc2) sc2.scrollTop = t; } });
  return w;
};
const attNode = (m, a) => { if (!a._mid) { a._mid = 1; a.id = a.id || ('mail:' + mailId(m) + '/' + a.n); a._p = a._p || ('邮件附件\\' + a.n); a._parent = a._parent || {_p: '邮件：' + (m.subj || ''), kids: m.att}; } return a; };

/* ============================== 嘟嘟（聊天） ============================== */
WK.defIM = cfg => { R.ims.push(cfg || {}); };
WK.defChat = (cid, script) => { R.chats[cid] = script; };
const imc = () => { const c = {accounts: [], logs: []}; for (const x of R.ims) { c.accounts = c.accounts.concat(x.accounts || []); c.logs = c.logs.concat(x.logs || []); } return c; };
const ims = () => S().vars.__im = S().vars.__im || {acc: null, st: {}, unread: {}};
const curAcc = () => { const a = ims().acc; return a ? imc().accounts.find(x => x.id === a) : null; };
/* 聊天里的“我”：已登录帐号 → 拥有该联系人的帐号 → 当前 Windows 用户；没有头像时借用登录用户头像 */
const meAcc = cid => {
  const a = curAcc() || imc().accounts.find(x => (x.contacts || []).some(y => y.id === cid));
  const u = WK.user() || {};
  if (!a) return {name: u.name || '我', avatar: u.pic, id: ''};
  return a.avatar || !u.pic || (a.name !== u.name && a.id !== u.id) ? a : Object.assign({}, a, {avatar: u.pic});
};
const allContacts = () => { const L = []; for (const a of imc().accounts) for (const c of a.contacts || []) L.push(Object.assign({_acc: a.id}, c)); return L; };
const contact = cid => { const a = curAcc(); return (a && (a.contacts || []).find(c => c.id === cid)) || allContacts().find(c => c.id === cid) || {id: cid, name: cid}; };
const statusOf = c => { const o = ims().st[c.id]; if (o && o.s) return o.s; try { return (typeof c.status === 'function' ? c.status(S(), WK) : c.status) || 'offline'; } catch (e) { return 'offline'; } };
const ipOf = c => { const o = ims().st[c.id]; return (o && o.ip) || c.ip || ''; };
WK.imStatus = cid => statusOf(contact(cid));
const avatar = (x, sz = '') => { if (x && x.avatar) return WK.icon(x.avatar); const nm = (x && x.name) || '?'; const hue = hash(nm) % 360; return `<svg viewBox="0 0 40 40"><defs></defs><rect width="40" height="40" rx="3" fill="hsl(${hue},45%,55%)"/><rect width="40" height="20" rx="3" fill="#fff" opacity=".18"/><text x="20" y="27" text-anchor="middle" font-size="19" fill="#fff" font-family="Noto Sans SC, sans-serif">${esc(Array.from(nm)[0])}</text></svg>`; };
WK.imAvatar = avatar;

/* 登录 */
WK.imLogin = accId => {
  const a = imc().accounts.find(x => x.id === accId); if (!a) return false;
  ims().acc = accId; WK.save(1);
  WK.sfx.online();
  WK.emit('imlogin', accId); WK.runWhen(); WK.changed();
  if (WK.wins.im && WK.wins.im.redraw) WK.wins.im.redraw();
  setTimeout(() => { for (const c of a.contacts || []) maybeStart(c.id); }, 1200);
  return true;
};
WK.setStatus = (cid, s, o = {}) => {
  const c = contact(cid), before = statusOf(c);
  const st = ims().st[cid] = Object.assign(ims().st[cid] || {}, {s}); if (o.ip) st.ip = o.ip;
  WK.save();
  if (s === 'online' && before !== 'online' && WK.deskReady()) { WK.sfx.online(); WK.balloon(WK.L('im'), `${esc(c.name)} 上线了${o.ip || st.ip ? `<br><small>IP：${esc(o.ip || st.ip)}</small>` : ''}`, 5000, () => WK.apps.chat(cid), 'info'); }
  WK.emit('status', {id: cid, s}); WK.changed();
  if (s === 'online') maybeStart(cid);
};
WK._hooks.tray.push(() => {
  if (!ims().acc) return null;
  const un = Object.entries(ims().unread || {}).filter(([k, v]) => v > 0);
  return {id: '__im', ic: un.length ? avatar(contact(un[0][0])) : 'im', blink: !!un.length, title: un.length ? `${contact(un[0][0]).name} 发来消息` : `${WK.L('im')}：${(curAcc() || {}).name || ''}（在线）`, onClick: () => un.length ? WK.apps.chat(un[0][0]) : WK.apps.im()};
});

/* 主面板 */
WK.apps.im = () => {
  const L = document.querySelector('.wk-desk');
  const W = 268, H = Math.min(560, (L ? L.clientHeight : innerHeight) - 20);
  const w = WK.win('im', {title: WK.L('im'), icon: 'im', w: W, h: H, x: Math.max(4, (L ? L.clientWidth : innerWidth) - W - 16), y: 8, cls: 'wk-im', minW: 220});
  if (w.redraw) { w.redraw(); return w; }
  const grpOpen = {};
  const draw = () => { draw0(); WK._skin('im', w, {acc: curAcc()}); };
  const draw0 = () => {
    const a = curAcc();
    if (!a) {
      const accs = imc().accounts;
      w.setTitle(WK.L('im') + WK._mx('用户登录', ' 登录'));
      w.body.innerHTML = `<div class="wk-im-login"><div class="wk-im-ban">${WK.IC.im}<b>${esc(WK.L('im'))}</b><small>${WK._mx('2008', '')}</small></div><div class="wk-im-lf"><div class="wk-im-lav">${avatar(accs[0] || {name: '?'})}</div><div class="wk-im-lr"><label>帐号<select class="wk-inp l-acc">${accs.map(x => `<option value="${esc(x.id)}">${esc(x.name)}${x.num ? ' (' + esc(x.num) + ')' : ''}</option>`).join('')}</select></label><label>密码<input class="wk-inp l-pw" type="password" autocomplete="off"></label><div class="wk-im-ck"><label><input type="checkbox" checked> 记住密码</label><label><input type="checkbox"> 自动登录</label></div></div></div><div class="wk-im-lb"><select class="wk-inp" disabled><option>在线</option></select><button class="wk-btn wk-def l-go">登 录</button></div><div class="wk-im-lmsg"></div><a class="wk-im-mgr">查看本机聊天记录（消息管理器）</a></div>`;
      const sel = w.body.querySelector('.l-acc'), pw = w.body.querySelector('.l-pw'), msg = w.body.querySelector('.wk-im-lmsg');
      const upd = () => { const x = accs.find(y => y.id === sel.value); w.body.querySelector('.wk-im-lav').innerHTML = avatar(x); pw.disabled = !x || !x.pw; pw.placeholder = x && !x.pw ? '（已记住密码）' : ''; if (x && !x.pw) pw.value = '••••••'; else pw.value = ''; };
      sel.onchange = upd; upd();
      const go = async () => {
        const x = accs.find(y => y.id === sel.value); if (!x) return;
        if (x.pw && !WK.pwOK(pw.value, x.pw)) { WK.sfx.err(); msg.innerHTML = `您输入的密码有误，请重新输入。${x.hint ? `<br><small>密码提示：${esc(x.hint)}</small>` : ''}`; pw.value = ''; return; }
        msg.innerHTML = '<span class="wk-im-ld"></span>正在登录……'; await sleep(RM ? 100 : 1100);
        WK.imLogin(x.id);
      };
      w.body.querySelector('.l-go').onclick = go; pw.onkeydown = e => { if (e.key === 'Enter') go(); };
      w.body.querySelector('.wk-im-mgr').onclick = () => WK.apps.immgr();
      return;
    }
    w.setTitle(WK.L('imTitle', '嘟嘟2008', 'im'));
    const cs = (a.contacts || []).filter(c => { try { return !c.when || c.when(S(), WK); } catch (e) { return false; } });
    const groups = {}; for (const c of cs) (groups[c.group || '我的好友'] = groups[c.group || '我的好友'] || []).push(c);
    const un = ims().unread || {};
    const rank = s => s === 'online' ? 0 : s === 'busy' || s === 'away' ? 1 : 2;
    w.body.innerHTML = `<div class="wk-im-top"><div class="wk-im-me"><span class="wk-im-av big">${avatar(a)}</span><div><b>${esc(a.name)}</b><span class="wk-im-st">在线 ▾</span><small>${esc(a.sig || '编辑个性签名')}</small></div></div><div class="wk-im-srch"><input placeholder="查找联系人..." aria-label="查找联系人"></div><div class="wk-im-tabs"><span class="on" title="联系人">${WK.IC.users}</span><span title="群/讨论组">${WK.IC.im}</span><span title="最近联系人">${WK.IC.history}</span></div></div>
    <div class="wk-im-list">${Object.entries(groups).map(([g, L]) => { const open = grpOpen[g] !== false; const on = L.filter(c => statusOf(c) !== 'offline').length; return `<div class="wk-im-g ${open ? 'open' : ''}" data-g="${esc(g)}"><i>${open ? '▾' : '▸'}</i>${esc(g)} [${on}/${L.length}]</div>${open ? L.slice().sort((x, y) => rank(statusOf(x)) - rank(statusOf(y))).map(c => { const s = statusOf(c); return `<div class="wk-im-c ${s}" data-c="${esc(c.id)}" tabindex="0"><span class="wk-im-av">${avatar(c)}${s === 'busy' ? '<i class="bz"></i>' : s === 'away' ? '<i class="aw"></i>' : ''}</span><div><b>${esc(c.name)}</b>${un[c.id] ? `<em>(${un[c.id]})</em>` : ''}<small>${s === 'offline' ? '' : s === 'busy' ? '[忙碌] ' : ''}${esc(c.sig || '')}</small></div></div>`; }).join('') : ''}`; }).join('')}</div>
    <div class="wk-im-foot"><button class="i-menu">${WK.IC.im}<span>主菜单</span></button><button class="i-mgr" title="消息管理器">${WK.IC.recall}</button><button class="i-find" title="查找">${WK.IC.search}</button></div>`;
    w.body.querySelectorAll('[data-g]').forEach(g => g.onclick = () => { grpOpen[g.dataset.g] = !(grpOpen[g.dataset.g] !== false); draw(); });
    w.body.querySelectorAll('[data-c]').forEach(r => {
      const cid = r.dataset.c;
      r.ondblclick = () => WK.apps.chat(cid);
      r.onclick = () => { w.body.querySelectorAll('.wk-im-c').forEach(x => x.classList.toggle('sel', x === r)); if (coarse() || narrow()) WK.apps.chat(cid); };
      r.onkeydown = e => { if (e.key === 'Enter') WK.apps.chat(cid); };
      const ctx = e => WK.menu(e.clientX, e.clientY, [{t: '发送即时消息', b: true, fn: () => WK.apps.chat(cid)}, {t: '查看资料', fn: () => profile(cid)}, {t: '消息记录', fn: () => WK.apps.immgr(cid)}]);
      r.oncontextmenu = e => { e.preventDefault(); ctx(e); }; longPress(r, ctx);
    });
    const si = w.body.querySelector('.wk-im-srch input'); si.oninput = () => { const v = si.value.trim(); w.body.querySelectorAll('.wk-im-c').forEach(r => { r.hidden = v && !r.textContent.includes(v); }); };
    w.body.querySelector('.i-mgr').onclick = () => WK.apps.immgr();
    w.body.querySelector('.i-find').onclick = () => WK.msg('查找联系人', '网络繁忙，请稍后再试。', 'warn');
    w.body.querySelector('.i-menu').onclick = e => WK.menuAt(e.currentTarget, [{t: '消息管理器', ic: 'recall', fn: () => WK.apps.immgr()}, {sep: 1}, {t: '注销', fn: () => { ims().acc = null; WK.save(); draw(); }}, {t: '退出', fn: () => w.close()}]);
  };
  w.redraw = draw;
  draw();
  w._cleanup = WK.onChange(() => { if (w.el.isConnected) { const sc = w.body.querySelector('.wk-im-list'); const t = sc ? sc.scrollTop : 0; draw(); const sc2 = w.body.querySelector('.wk-im-list'); if (sc2) sc2.scrollTop = t; } });
  return w;
};
const profile = cid => {
  const c = contact(cid), s = statusOf(c);
  const w = WK.win('improf:' + cid, {title: `${c.name}的资料`, icon: 'im', w: 420, h: 'auto', resize: false, cls: 'wk-improf'});
  const pf = c.profile || {};
  w.body.innerHTML = `<div class="wk-pf-h"><span class="wk-im-av huge">${avatar(c)}</span><div><b>${esc(c.name)}</b><small>${esc(c.num || '')}</small><p>${esc(c.sig || '')}</p><p class="st">状态：${s === 'online' ? '在线' : s === 'busy' ? '忙碌' : s === 'away' ? '离开' : '离线'}${s !== 'offline' && ipOf(c) ? `　IP：${esc(ipOf(c))}` : ''}</p></div></div><table class="wk-kv wk-pf-t">${Object.entries(pf).map(([k, v]) => `<tr><td>${esc(k)}：</td><td>${esc(v)}</td></tr>`).join('') || '<tr><td colspan="2">（对方没有填写资料）</td></tr>'}</table><div class="wk-dlg-b r"><button class="wk-btn wk-def">关闭</button></div>`;
  w.body.querySelector('.wk-btn').onclick = () => w.close();
  WK.markRead('profile:' + cid);
};
WK.imProfile = profile;

/* 消息管理器：本机聊天记录 */
WK.apps.immgr = (focusCid) => {
  const w = WK.win('immgr', {title: '消息管理器', icon: 'recall', w: 700, h: 500, cls: 'wk-immgr'});
  const logs = imc().logs;
  const accs = {}; for (const l of logs) (accs[l.acc] = accs[l.acc] || []).push(l);
  const live = S().vars.__chat || {};
  const curA = ims().acc;
  if (curA) { accs[curA] = accs[curA] || []; }
  const keyOf = (acc, wth) => acc + '|' + wth;
  let sel = null;
  if (focusCid) { const acc = curA && (accs[curA] || []).some(l => l.with === focusCid) ? curA : (logs.find(l => l.with === focusCid) || {}).acc || curA; sel = keyOf(acc, focusCid); }
  const accName = id => { const a = imc().accounts.find(x => x.id === id); return a ? a.name : id; };
  const draw = () => {
    const tree = Object.entries(accs).map(([acc, L]) => { const withs = [...new Set(L.map(l => l.with).concat(acc === curA ? Object.keys(live).filter(k => (live[k].msgs || []).length) : []))]; return `<div class="wk-mm-acc">${WK.IC.user}<b>${esc(accName(acc))}</b></div>${withs.map(wi => { const nm = (L.find(l => l.with === wi) || {}).name || contact(wi).name || wi; return `<a data-k="${esc(keyOf(acc, wi))}" class="${sel === keyOf(acc, wi) ? 'on' : ''}"><span class="wk-im-av">${avatar(contact(wi).id === wi && contact(wi).name !== wi ? contact(wi) : {name: nm})}</span>${esc(nm)}</a>`; }).join('')}`; }).join('');
    let right = '<p class="wk-empty">在左边选择一个联系人，查看聊天记录。</p>', evBtn = '';
    if (sel) {
      const [acc, wth] = sel.split('|');
      const L = (accs[acc] || []).filter(l => l.with === wth);
      const me = accName(acc), them = (L[0] || {}).name || contact(wth).name || wth;
      const rows = [];
      for (const l of L) for (const m of l.msgs || []) rows.push({who: m.who, t: m.t, m: m.m});
      if (acc === curA && live[wth]) for (const m of live[wth].msgs || []) if (m.who === 'me' || m.who === 'them' || m.who === 'file') rows.push({who: m.who === 'file' ? 'me' : m.who, t: m.t, m: m.who === 'file' ? `[文件] ${m.m}` : m.m, live: 1});
      right = rows.length ? rows.map(r => `<div class="wk-mm-m ${r.who === 'me' ? 'me' : ''}"><div class="wk-mm-n">${esc(r.who === 'me' ? me : them)}　${esc(r.t || '')}</div><p>${esc(r.m).replace(/\n/g, '<br>')}</p></div>`).join('') : '<p class="wk-empty">没有聊天记录。</p>';
      const evL = L.find(l => l.ev); if (evL) evBtn = `<button class="wk-btn sm mm-ev" ${WK.hasEv(evL.ev.id) ? 'disabled' : ''}>${WK.IC.evidence}${WK.hasEv(evL.ev.id) ? `已在${WK.L('evidence')}` : `加入${WK.L('evidence')}`}</button>`;
      WK.markRead('log:' + acc + ':' + wth);
    }
    w.body.innerHTML = `<div class="wk-mm-tb"><button class="wk-tbt" disabled>${WK.IC.print}<span>导出</span></button><button class="wk-tbt mm-find">${WK.IC.search}<span>查找</span></button><span class="wk-tsep"></span>${evBtn}</div><div class="wk-mm-main"><div class="wk-mm-tree">${tree || '<p class="wk-empty">没有聊天记录。</p>'}</div><div class="wk-mm-log">${right}</div></div><div class="wk-sbar"><span>${sel ? '' : '本机聊天记录'}</span></div>`;
    w.body.querySelectorAll('[data-k]').forEach(a => a.onclick = () => { sel = a.dataset.k; draw(); });
    const eb = w.body.querySelector('.mm-ev'); if (eb) eb.onclick = () => { const [acc, wth] = sel.split('|'); const evL = (accs[acc] || []).find(l => l.with === wth && l.ev); WK.addEv(evL.ev.id, evL.ev.title || `与 ${evL.name || wth} 的聊天记录`, evL.ev.src || `${WK.L('im')}聊天记录（${accName(acc)} ↔ ${evL.name || wth}）`); eb.disabled = true; };
    w.body.querySelector('.mm-find').onclick = async () => { const s = await WK.ask('查找', '查找内容：'); if (!s) return; for (const [acc, L] of Object.entries(accs)) for (const l of L) if ((l.msgs || []).some(m => String(m.m).includes(s))) { sel = keyOf(acc, l.with); draw(); const p = [...w.body.querySelectorAll('.wk-mm-m p')].find(x => x.textContent.includes(s)); if (p) { p.classList.add('hit'); p.scrollIntoView({block: 'center'}); } return; } WK.msg('查找', `没有找到“${esc(s)}”。`, 'info'); };
    const lg = w.body.querySelector('.wk-mm-log'); lg.scrollTop = 0;
  };
  draw();
  return w;
};

/* ---------------- 实时对话引擎 ---------------- */
const cst = cid => { const C = S().vars.__chat = S().vars.__chat || {}; return C[cid] = C[cid] || {node: null, out: [], fin: null, msgs: [], opts: null}; };
const waiters = {}; let seqN = 0;
const pumping = {}, typingNow = {};
/* 每个聊天一个“代”号：聊天被重置 / 存档被整体改写时加一，还在等延时的旧循环醒来发现代号变了就收手，不往新状态里写东西 */
const gens = {}; const genOf = cid => gens[cid] || 0;
const pushMsg = (cid, m) => { m.t = m.t || WK.fmt(WK.now(), true); cst(cid).msgs.push(m); WK.save(); drawChat(cid); };
const delayFor = (s, base) => base != null ? base : Math.min(3800, 700 + String(s).length * 90);
const notify = (cid, text) => {
  WK.sfx.msg();
  const id = 'chat:' + cid, w = WK.wins[id];
  if (w && !w.min && w.el.classList.contains('wk-act')) return;
  if (w) { WK.flashTask(id); if (!w.min) return; }
  const un = ims().unread = ims().unread || {}; un[cid] = (un[cid] || 0) + 1; WK.save();
  const c = contact(cid);
  WK.balloon(c.name, esc(String(text).slice(0, 60)), 5000, () => WK.apps.chat(cid), 'info');
  WK.renderTray && WK.renderTray();
};
const pump = async cid => {
  if (pumping[cid]) return; pumping[cid] = true;
  const g = genOf(cid);
  try {
    const c = cst(cid);
    while (c.out.length) {
      if (!WK.deskReady()) { pumping[cid] = false; return; }
      const it = c.out[0];
      typingNow[cid] = true; drawChat(cid, true);
      await sleep(RM ? 200 : delayFor(it.m, it.d) * (0.85 + Math.random() * .3));
      if (g !== genOf(cid)) return;
      typingNow[cid] = false;
      if (c.out[0] !== it) continue;
      c.out.shift();
      if (it.sys) pushMsg(cid, {who: 'sys', m: it.m}); else { pushMsg(cid, {who: 'them', m: it.m}); notify(cid, it.m); }
      if (it.w && waiters[it.w]) { waiters[it.w](); delete waiters[it.w]; }
      await sleep(RM ? 50 : 350);
      if (g !== genOf(cid)) return;
    }
    if (c.fin) { const nid = c.fin; c.fin = null; WK.save(); finishNode(cid, nid); }
  } finally { if (g === genOf(cid)) { pumping[cid] = false; typingNow[cid] = false; drawChat(cid); } }
  if (g !== genOf(cid)) return;
  const c2 = cst(cid); if (c2.out.length && WK.deskReady()) pump(cid);
};
const finishNode = (cid, nid) => {
  const sc = R.chats[cid], node = sc && sc.nodes && sc.nodes[nid]; if (!node) return;
  if (node.set) for (const f of [].concat(node.set)) WK.flag(f);
  if (node.run) call(node.run, WK);
  if (node.go) return WK.chatGo(cid, node.go);
  WK.runWhen(); drawChat(cid);
};
WK.chatGo = (cid, nid) => {
  const sc = R.chats[cid]; const node = sc && sc.nodes && sc.nodes[nid];
  if (!node) { console.warn('[WinKit] chatGo：找不到节点', cid, nid); return; }
  const c = cst(cid); c.node = nid; c.opts = null;
  const lines = [].concat(node.say || []);
  lines.forEach((m, i) => c.out.push({m, d: Array.isArray(node.delay) ? node.delay[i] : node.delay}));
  c.fin = nid; WK.save();
  WK.emit('chatnode', {id: cid, node: nid});
  pump(cid);
};
WK.chatSay = (cid, lines, o = {}) => new Promise(res => {
  const c = cst(cid); const L = [].concat(lines || []); if (!L.length) return res();
  const wid = 'w' + (++seqN);
  L.forEach((m, i) => c.out.push(Object.assign({m, d: o.delay}, i === L.length - 1 ? {w: wid} : {})));
  waiters[wid] = res; WK.save(); pump(cid);
});
WK.chatOpts = (cid, opts) => { const c = cst(cid); c.opts = opts || null; WK.save(); drawChat(cid); };
WK.chatState = cid => cst(cid);
const choosing = {}, chooseT = {};
const curOpts = cid => {
  const c = cst(cid); if (c.out.length || c.fin || choosing[cid]) return [];
  let L = c.opts;
  if (!L) { const sc = R.chats[cid], node = sc && sc.nodes && sc.nodes[c.node]; if (!node || node.end) return []; L = node.opts || []; }
  return L.filter(o => { try { return !o.when || o.when(S(), WK); } catch (e) { return false; } });
};
const maybeStart = cid => { const sc = R.chats[cid]; if (!sc || !sc.start || sc.auto === false) return; const c = cst(cid); if (c.node || c.out.length) return; if (statusOf(contact(cid)) === 'offline') return; if (!WK.wins['chat:' + cid]) return; WK.chatGo(cid, sc.start); };
/* 选择快捷回复 */
const choose = (cid, o) => {
  if (choosing[cid]) return;
  const c = cst(cid);
  /* 点了一次就先把这排快捷回复收起来，直到对方接话（防双击发两遍） */
  /* 'chatpick'：选项刚被点、还没生效（话没发出去、旗标没设）。给“做决定之前留个存档点”这类用途 */
  WK.emit('chatpick', {id: cid, opt: o, t: o.t, go: o.go});
  choosing[cid] = 1; clearTimeout(chooseT[cid]);
  const unlock = () => { clearTimeout(chooseT[cid]); if (choosing[cid]) { delete choosing[cid]; return true; } return false; };
  pushMsg(cid, {who: 'me', m: o.t}); WK.sfx.type();
  c.opts = null; WK.save();
  if (o.flag) for (const f of [].concat(o.flag)) WK.flag(f);
  if (o.set) for (const f of [].concat(o.set)) WK.flag(f);
  if (o.run) call(o.run, WK);
  const g = genOf(cid);
  if (o.go) setTimeout(() => { unlock(); if (g === genOf(cid)) WK.chatGo(cid, o.go); }, RM ? 50 : 500);
  else { c.node = c.node; drawChat(cid); chooseT[cid] = setTimeout(() => { if (unlock()) drawChat(cid); }, 600); }
  WK.emit('chatreply', {id: cid, t: o.t});
};
/* 自由输入 */
const aiBusy = {};
const freeText = async (cid, text) => {
  const sc = R.chats[cid] || {}, c = cst(cid), ct = contact(cid);
  /* 关键词匹配（扩展） */
  if (sc.match) { const hit = sc.match.find(mm => [].concat(mm.k || []).some(k => text.includes(k)) || (mm.re && new RegExp(mm.re).test(text))); if (hit) { pushMsg(cid, {who: 'me', m: text}); if (hit.flag) WK.flag(hit.flag); if (hit.go) setTimeout(() => WK.chatGo(cid, hit.go), 500); return true; } }
  if (sc.onText) { const r = call(sc.onText, text, WK); if (r) { pushMsg(cid, {who: 'me', m: text}); if (typeof r === 'string') setTimeout(() => WK.chatGo(cid, r), 500); return true; } }
  const useAI = sc.ai && S().set.ai && WK.sample && statusOf(ct) !== 'offline';
  if (useAI) {
    if (aiBusy[cid]) return false;
    pushMsg(cid, {who: 'me', m: text}); WK.sfx.type();
    aiBusy[cid] = true; typingNow[cid] = true; drawChat(cid, true);
    const acc = meAcc(cid);
    const hist = c.msgs.filter(m => m.who === 'me' || m.who === 'them').slice(-20).map(m => (m.who === 'me' ? '对方' : '你') + '：' + m.m).join('\n');
    const prompt = `${sc.ai.system || ''}\n\n【情境】你正在 ${WK._mx('2008', WK.now().getFullYear())} 年的聊天软件“${WK.L('im')}”里打字聊天。你是「${ct.name}」，对方是「${acc.name}」。\n【要求】像真人打字一样口语化；回复要短：1 到 3 句，每句单独一行，总共不超过 60 个字；不要使用任何格式符号；不要剧透你不知道的事；不要承认自己是 AI；不要替对方说话。\n\n【最近的聊天】\n${hist}\n\n现在轮到你（${ct.name}）回复对方最后一句话。只输出你要发出的消息。`;
    const r = await WK.ask_ai(prompt);
    aiBusy[cid] = false; typingNow[cid] = false;
    if (r) {
      // 清理模型回复：去掉“名字：”前缀和包裹的引号，最多三行
      const prefix = new RegExp('^\\s*(你|对方|' + ct.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s*[：:]\\s*');
      const lines = r.split('\n').map(x => x.replace(prefix, '').replace(/^["“「]|["”」]$/g, '').trim()).filter(Boolean).slice(0, 3);
      if (lines.length) { await WK.chatSay(cid, lines, {delay: 600}); WK.emit('chatai', {id: cid, text}); return true; }
    }
    if (sc.ai.fallback) WK.chatGo(cid, sc.ai.fallback); else drawChat(cid);
    return true;
  }
  if (curOpts(cid).length) { drawChat(cid, false, '（选一个回答）'); return false; }
  pushMsg(cid, {who: 'me', m: text}); WK.sfx.type();
  if (statusOf(ct) === 'offline') pushMsg(cid, {who: 'sys', m: '对方当前不在线，消息将在对方上线后送达。'});
  return true;
};

/* 聊天窗口 */
WK.apps.chat = (cid) => {
  const c = contact(cid);
  const id = 'chat:' + cid;
  const exists = !!WK.wins[id];
  const w = WK.win(id, {title: WK._mx(`与 ${c.name} 交谈中`, c.name), icon: c.avatar ? c.avatar : 'im', w: 560, h: 500, cls: 'wk-chat', minW: 380, minH: 360});
  const un = ims().unread; if (un && un[cid]) { delete un[cid]; WK.save(); WK.renderTray && WK.renderTray(); }
  if (exists) return w;
  const sc = R.chats[cid];
  w.body.innerHTML = `<div class="wk-ch-head"><span class="wk-im-av">${avatar(c)}</span><div><b>${esc(c.name)}</b><small class="wk-ch-sig"></small></div><span class="wk-ch-typing" hidden>${WK._mx('对方正在输入...', '对方正在输入…')}</span></div>
  <div class="wk-ch-tools"><button title="视频会话" disabled>${WK.IC.cam}</button><button title="语音会话" disabled>${WK.IC.sound}</button><button class="ch-file" title="发送文件">${WK.IC.sendfile}<span>发送文件</span></button><button class="ch-prof" title="查看资料">${WK.IC.user}</button></div>
  <div class="wk-ch-main"><div class="wk-ch-left"><div class="wk-ch-log" aria-live="polite"></div><div class="wk-ch-q"></div><div class="wk-ch-fmt"><button title="字体" disabled>${WK.IC.font}</button><button title="表情" class="ch-emo">${WK.IC.smile}</button><button class="ch-hist" title="消息记录">${WK.IC.recall}<span>消息记录</span></button></div><textarea class="wk-ch-in" placeholder="" aria-label="输入消息"></textarea><div class="wk-ch-btns"><button class="wk-btn ch-close">关闭(<u>C</u>)</button><button class="wk-btn wk-def ch-send">发送(<u>S</u>)</button></div></div><div class="wk-ch-right"><div class="wk-ch-big">${avatar(c)}</div><div class="wk-ch-big me">${avatar(meAcc(cid))}</div></div></div>`;
  const ta = w.body.querySelector('.wk-ch-in');
  const send = async () => { const v = ta.value.trim(); if (!v) return; const ok = await freeText(cid, v); if (ok) ta.value = ''; };
  w.body.querySelector('.ch-send').onclick = send;
  ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || !e.shiftKey)) { e.preventDefault(); send(); } };
  w.body.querySelector('.ch-close').onclick = () => w.close();
  w.body.querySelector('.ch-prof').onclick = () => profile(cid);
  w.body.querySelector('.ch-hist').onclick = () => WK.apps.immgr(cid);
  w.body.querySelector('.ch-emo').onclick = e => WK.menuAt(e.currentTarget, ['：）', '：（', '……', '？？', '！'].map(t => ({t, fn: () => { ta.value += t; ta.focus(); }})));
  w.body.querySelector('.ch-file').onclick = () => sendFiles(cid);
  WK._skin('chat', w, {cid});
  drawChat(cid);
  WK.markRead('chat:' + cid);
  WK.emit('chat', cid);
  if (!coarse()) setTimeout(() => ta.focus(), 60);
  setTimeout(() => maybeStart(cid), 700);
  return w;
};
const sendFiles = cid => {
  const L = Object.values(S().ev);
  if (!L.length) return WK.msg('发送文件', `${WK.L('evidence')}是空的。<br>先把文件、网页、邮件里的重要内容加入${WK.L('evidence')}。`, 'info');
  const w = WK.win('sendf:' + cid, {title: '选择要发送的文件', icon: 'sendfile', w: 440, h: 'auto', resize: false, modal: true, cls: 'wk-dlgwin wk-sendf'});
  w.body.innerHTML = `<div class="wk-sf-h">从${esc(WK.L('evidence'))}中选择要发送给 <b>${esc(contact(cid).name)}</b> 的文件（可多选）：</div><div class="wk-sf-l">${L.map(e => `<label class="wk-ck"><input type="checkbox" value="${esc(e.id)}"><span class="wk-ic">${WK.IC.evidence}</span><span><b>${esc(e.title)}</b><small>${esc(e.src || '')}</small></span></label>`).join('')}</div><div class="wk-dlg-b r"><button class="wk-btn wk-def">发送</button><button class="wk-btn">取消</button></div>`;
  WK._center(w);
  const [ok, no] = w.body.querySelectorAll('.wk-dlg-b button');
  no.onclick = () => w.close();
  ok.onclick = async () => {
    const ids = [...w.body.querySelectorAll('input:checked')].map(x => x.value); if (!ids.length) return WK.msg('发送文件', '请至少选择一个文件。', 'info');
    w.close();
    WK.emit('chatsend', {id: cid, ids});   /* 文件还没发出去 */
    for (const i of ids) { pushMsg(cid, {who: 'file', m: S().ev[i].title, ev: i}); WK.sfx.click(); await sleep(RM ? 20 : 260); }
    pushMsg(cid, {who: 'sys', m: `文件发送完毕（${ids.length} 个）。`});
    WK.emit('chatfiles', {id: cid, ids});
    const sc = R.chats[cid]; if (sc && sc.onFiles) setTimeout(() => call(sc.onFiles, ids, WK), RM ? 50 : 700);
  };
};
const drawChat = (cid, typingOnly, hint) => {
  const w = WK.wins['chat:' + cid]; if (!w || !w.el.isConnected) return;
  const c = contact(cid), s = statusOf(c), st = cst(cid), acc = meAcc(cid);
  const typ = !!typingNow[cid];
  const tEl = w.body.querySelector('.wk-ch-typing'); tEl.hidden = !typ;
  w.setTitle(WK._mx(`与 ${c.name} 交谈中${typ ? ' - 对方正在输入...' : ''}`, `${c.name}${typ ? ' - 对方正在输入…' : ''}`));
  w.body.querySelector('.wk-ch-sig').textContent = (s === 'offline' ? '[离线] ' : s === 'busy' ? '[忙碌] ' : '') + (c.sig || '');
  const log = w.body.querySelector('.wk-ch-log');
  const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
  if (!typingOnly) {
    const old = imc().logs.filter(l => l.with === cid && (!acc.id || l.acc === acc.id));
    const oldHtml = old.length ? old.map(l => (l.msgs || []).slice(-8).map(m => `<div class="wk-cm old ${m.who === 'me' ? 'me' : ''}"><div class="n">${esc(m.who === 'me' ? acc.name : (l.name || c.name))}　${esc(m.t || '')}</div><p>${esc(m.m).replace(/\n/g, '<br>')}</p></div>`).join('')).join('') + '<div class="wk-cm-sys">—————— 以上是历史消息 ——————</div>' : '';
    log.innerHTML = oldHtml + st.msgs.map(m => m.who === 'sys' ? `<div class="wk-cm-sys">${esc(m.m)}</div>` : m.who === 'file' ? `<div class="wk-cm me"><div class="n">${esc(acc.name)}　${esc(m.t || '')}</div><div class="wk-cm-file">${WK.IC.sendfile}<span>向对方发送文件<br><b>${esc(m.m)}</b></span><em>已发送</em></div></div>` : `<div class="wk-cm ${m.who === 'me' ? 'me' : ''}"><div class="n">${esc(m.who === 'me' ? acc.name : c.name)}　${esc(m.t || '')}</div><p>${esc(m.m).replace(/\n/g, '<br>')}</p></div>`).join('') + (hint ? `<div class="wk-cm-sys hint">${esc(hint)}</div>` : '');
    if (atBottom || true) log.scrollTop = log.scrollHeight;
    const q = w.body.querySelector('.wk-ch-q');
    const opts = curOpts(cid);
    q.innerHTML = opts.map((o, i) => `<button data-i="${i}">${esc(o.t)}</button>`).join('');
    q.classList.toggle('on', !!opts.length);
    if (hint) { q.classList.remove('wk-shake'); void q.offsetWidth; q.classList.add('wk-shake'); }
    q.querySelectorAll('[data-i]').forEach(b => b.onclick = () => choose(cid, opts[+b.dataset.i]));
    const ta = w.body.querySelector('.wk-ch-in');
    const sc = R.chats[cid];
    ta.placeholder = sc && sc.ai && S().set.ai && WK.sample ? '输入消息，按回车发送' : opts.length ? '（点上面的快捷回复，或者自己打字）' : '输入消息，按回车发送';
  }
  WK._skin('chatDraw', w, {cid, typing: typ, typingOnly: !!typingOnly});
};
/* 给 80-modern.js 用的只读内部接口（会话列表） */
WK._im = {acc: curAcc, me: meAcc, contact, status: c => statusOf(c), unread: () => ims().unread || {}, state: cid => (S().vars.__chat || {})[cid] || null, typing: cid => !!typingNow[cid], contacts: () => { const a = curAcc(); return ((a && a.contacts) || []).filter(c => { try { return !c.when || c.when(S(), WK); } catch (e) { return false; } }); }, logs: cid => imc().logs.filter(l => l.with === cid)};
WK._hooks.afterDesk.push(() => { const C = S().vars.__chat || {}; for (const cid of Object.keys(C)) { if (C[cid].out.length || C[cid].fin) setTimeout(() => pump(cid), 1500); } });
const flushChat = cid => { gens[cid] = genOf(cid) + 1; pumping[cid] = false; typingNow[cid] = false; clearTimeout(chooseT[cid]); delete choosing[cid]; delete aiBusy[cid]; };
WK._hooks.rebuild.push(() => { for (const k of new Set(Object.keys(pumping).concat(Object.keys(choosing), Object.keys(typingNow), Object.keys((S() && S().vars.__chat) || {})))) flushChat(k); for (const k of Object.keys(waiters)) delete waiters[k]; });

/* ---------------- 回溯用的小接口（70-plot.js 的 api.resetChat / api.dropMail 走这里） ----------------
   WK.chatReset(cid, o)：把一个实时聊天恢复成“今晚还没开口”。开局自带的历史记录（defIM 的 logs）不在存档里，本来就不动。
     o.cut     今晚的消息保留前几条：数字，或 msgs => 数字。不写 = 全清
     o.to      停在哪个节点上（不重说它的台词，只恢复它的选项）。不写 = 回到起点（等下次打开窗口自动开场，或游戏自己 chatGo）
     o.go      重置后立刻从哪个节点说起
     o.status  false = 不动在线状态；默认去掉 WK.setStatus 留下的覆盖，回到联系人定义里的 status
   返回被清掉的消息数组。
   WK.chatFlags(cid, msgs)：这个聊天脚本会设置哪些旗标（节点的 set、选项的 flag / set、match 的 flag）。
     给了 msgs（比如 chatReset 返回的那些）就只算“这些消息里我方说过的话”对应的选项及其去向节点。
   WK.mailDrop(ids, o)：把运行时收到的邮件收回（以后条件满足还会再收到、再提醒）。默认连“读过”一起清，o.keepRead 保留。
   WK._mailSync()：把“曾经可见、现在条件已不满足”的邮件全部收回，返回它们的 id。 */
WK.chatReset = (cid, o = {}) => {
  flushChat(cid);
  const C = S().vars.__chat = S().vars.__chat || {}, c = C[cid], sc = R.chats[cid];
  let removed = [];
  if (c) {
    for (const it of c.out || []) if (it && it.w) delete waiters[it.w];
    const all = c.msgs || [];
    const n = o.cut == null ? 0 : Math.max(0, Math.min(all.length, Math.floor(typeof o.cut === 'function' ? (+o.cut(all) || 0) : +o.cut || 0)));
    removed = all.slice(n); c.msgs = all.slice(0, n);
    c.out = []; c.fin = null; c.opts = null;
    c.node = o.to && sc && sc.nodes && sc.nodes[o.to] ? o.to : null;
    if (!c.msgs.length && !c.node) delete C[cid];
  }
  const im = ims();
  if (o.status !== false && im.st) delete im.st[cid];
  if (im.unread) delete im.unread[cid];
  WK.save(); drawChat(cid); WK.renderTray && WK.renderTray();
  if (o.go) WK.chatGo(cid, o.go);
  return removed;
};
WK.chatFlags = (cid, msgs) => {
  const sc = R.chats[cid], out = new Set(); if (!sc) return [];
  const add = v => { for (const f of [].concat(v || [])) if (typeof f === 'string') out.add(f); };
  const said = msgs ? new Set(msgs.filter(m => m && m.who === 'me').map(m => m.m)) : null;
  const seen = new Set();
  const opt = op => { if (!op || seen.has(op) || (said && !said.has(op.t))) return; seen.add(op); add(op.flag); add(op.set); const nd = op.go && sc.nodes && sc.nodes[op.go]; if (nd) add(nd.set); };
  for (const nd of Object.values(sc.nodes || {})) { if (!said) add(nd.set); for (const op of nd.opts || []) opt(op); }
  if (!said) for (const mm of sc.match || []) add(mm.flag);
  return Array.from(out);
};
WK.mailDrop = (ids, o = {}) => {
  const v = S().vars, L = [].concat(ids || []).map(String); if (!L.length) return 0;
  if (Array.isArray(v.__mailSeen)) v.__mailSeen = v.__mailSeen.filter(i => !L.includes(i));
  for (const i of L) { if (v.__mailNew) delete v.__mailNew[i]; if (!o.keepRead) delete S().read['mail:' + i]; }
  WK.save(); if (WK.wins.mail && WK.wins.mail.redraw) WK.wins.mail.redraw();
  return L.length;
};
WK._mailSync = o => {
  const seen = S().vars.__mailSeen; if (!R.mails.length || !Array.isArray(seen)) return [];
  const vis = new Set(mcfg().mails.filter(mvis).map(mailId));
  const gone = seen.filter(i => !vis.has(i));
  if (gone.length) WK.mailDrop(gone, o);
  return gone;
};
})();

/* ===== src/70-plot.js ===== */
/* =====================================================================
   70-plot.js：剧情蓝图（线索依赖图）
   - WK.defPlot：把“玩家要做的每一步”写成节点，节点之间用 needs / any 连成依赖图
   - WK.plot.check：自检（孤立节点、循环依赖、到不了的结局、死胡同、失效引用、
     答案线索锁在自己后面、网页死链、聊天断路……）
   - WK.apps.blueprint：系统程序“剧情蓝图”（给玩家：只亮出已做到的节点，其余打码；开机按 Del 进 BIOS 设置可全开）
   - WK.plot.view：完整剧情图（开发用，会剧透），带自检结果和跳关
   - WK.plot.hints：从蓝图生成“想一想”提示；WK.apps.board：不剧透的“调查脉络”
   - 回溯：WK.defPlot({rewind}) / WK.plot.rewind(def) 声明重置项，WK.plot.point(id, 标题) 留存档点；
     蓝图窗口工具栏的“回溯…”面板里执行。不声明就没有这个按钮。
   这个模块只读框架已有的注册表，不改任何已有行为；游戏不写 defPlot 时完全不生效。
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, call} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const R = WK._R;
const P = R.plot = R.plot || {defs: [], opts: {}};
let N = null;

const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
const KINDS = {start: '起点', clue: '线索', lock: '锁', event: '事件', gate: '关卡', ending: '结局'};

/* ---------------- 注册 ---------------- */
WK.defPlot = def => {
  if (!def) return;
  const d = Array.isArray(def) ? {nodes: def} : def;
  for (const n of d.nodes || []) P.defs.push(n);
  for (const k of Object.keys(d)) { if (k === 'rewind') rewindDef(d[k]); else if (k !== 'nodes') P.opts[k] = d[k]; }
  N = null;
};

const build = () => {
  if (N) return N;
  const list = [], map = {}, dup = [];
  P.defs.forEach((d, i) => {
    if (!d || d.id == null) return;
    const n = {
      id: String(d.id), title: d.title || String(d.id), kind: KINDS[d.kind] ? d.kind : 'clue', badKind: d.kind && !KINDS[d.kind] ? d.kind : '',
      needs: arr(d.needs).map(String), any: arr(d.any).map(String), anyN: d.anyN || 1,
      done: arr(d.done), optional: !!d.optional, hint: arr(d.hint), pub: d.pub || '', where: d.where || '',
      answer: d.answer == null ? '' : arr(d.answer).join(' / '), clues: arr(d.clues), note: d.note || '', group: d.group || '',
      apply: d.apply, play: d.play, i
    };
    if (n.kind === 'ending' && !n.done.length) n.done = ['end:' + (d.end || n.id)];
    if (map[n.id]) { dup.push(n.id); return; }
    map[n.id] = n; list.push(n);
  });
  for (const n of list) n.kids = [];
  for (const n of list) for (const p of n.needs.concat(n.any)) if (map[p] && !map[p].kids.includes(n.id)) map[p].kids.push(n.id);
  /* 层 = 到起点的最长路径；顺手找出循环依赖 */
  const layer = {}, st = {}, cyc = [];
  const depth = (id, stack) => {
    if (layer[id] != null) return layer[id];
    if (st[id] === 1) { cyc.push(stack.slice(stack.indexOf(id)).concat(id)); return 0; }
    st[id] = 1; stack.push(id);
    let d = 0;
    for (const p of map[id].needs.concat(map[id].any)) if (map[p]) d = Math.max(d, depth(p, stack) + 1);
    stack.pop(); st[id] = 2;
    return layer[id] = d;
  };
  for (const n of list) n.layer = depth(n.id, []);
  N = {list, map, dup, cyc};
  return N;
};

/* ---------------- 完成条件 ----------------
   简写字符串（自检能核对它指向的东西是否存在；跳关调试能自动模拟）：
   flag:旗标  read:已读id  file:虚拟路径  url:网址  mail:邮件id  ev:证据id  unlock:带锁节点的路径
   mailunlock  end:结局id  when:触发器id  var:变量名  kill:进程名  node:别的节点id
   前面加 ! 表示取反。也可以直接写函数 S => bool。数组表示全部满足。 */
const fsNode = p => { try { return WK.fsFind ? WK.fsFind(p) : null; } catch (e) { return null; } };
const fsId = p => { const n = fsNode(p); return n ? n.id : p; };
const condParse = c => { const s = String(c).trim(), neg = s[0] === '!', t = neg ? s.slice(1) : s, i = t.indexOf(':'); return {neg, type: i < 0 ? t : t.slice(0, i), arg: i < 0 ? '' : t.slice(i + 1).trim()}; };
const COND = {
  flag: a => !!S().f[a], read: a => !!S().read[a], file: a => !!S().read[fsId(a)], url: a => !!S().read['url:' + WK.normUrl(a)],
  mail: a => !!S().read['mail:' + a], ev: a => !!S().ev[a], unlock: a => !!S().f['@unlock:' + fsId(a)], mailunlock: () => !!S().f['@mailUnlock'],
  end: a => !!S().ends[a], when: a => !!S().f['@' + a], var: a => !!S().vars[a], kill: a => !!(S().vars.__killed || {})[a], node: a => isDone(a)
};
const condVal = c => {
  if (typeof c === 'function') { try { return !!c(S(), WK); } catch (e) { return false; } }
  const {neg, type, arg} = condParse(c), f = COND[type];
  let v = false; try { v = f ? f(arg) : false; } catch (e) {}
  return neg ? !v : v;
};
const condText = c => typeof c === 'function' ? '函数 ' + String(c).replace(/\s+/g, ' ').slice(0, 90) : String(c);
const live = n => n.done.length > 0 && n.done.every(condVal);
const rec = () => (S().vars && S().vars.__plot) || {};
/* 回溯过的节点：做到过（rec 里有记录），但回溯把它的条件撤掉了，现在得重做。记在 S.vars.__plotRw，重新做到时自动摘掉。
   结局节点只看完成条件本身（默认 end:<id>，也就是 S.ends），不受回溯影响。 */
const rwSet = () => (S().vars && S().vars.__plotRw) || {};
const isDone = id => { const n = build().map[id]; if (!n) return false; if (live(n)) return true; return n.kind !== 'ending' && rec()[id] != null && !rwSet()[id]; };
const again = id => { const n = build().map[id]; return !!n && n.kind !== 'ending' && rec()[id] != null && !!rwSet()[id] && !live(n); };
/* 总游玩时长：回溯把时钟拨回去的那一段记在 S.vars.__rwPlay 里，加回来才是真的玩了多久 */
const playAll = () => (S().play || 0) + ((S().vars && S().vars.__rwPlay) || 0);
const isOpen = n => n.needs.every(isDone) && (!n.any.length || n.any.filter(isDone).length >= Math.min(n.anyN, n.any.length));
const status = id => { const n = build().map[id]; if (!n) return null; return isDone(id) ? 'done' : isOpen(n) ? 'open' : 'locked'; };

/* 记下每个节点第一次完成时的游玩时长（毫秒），并发出 'plot' 事件 */
const track = () => {
  if (!P.defs.length || !WK.deskReady || !WK.deskReady()) return;
  const s = S(); let ch = false;
  const rw = s.vars.__plotRw;
  for (const n of build().list) {
    const had = (s.vars.__plot || {})[n.id] != null, isRw = !!(rw && rw[n.id]);
    if ((had && !isRw) || !live(n)) continue;
    if (isRw) { delete rw[n.id]; ch = true; }          /* 回溯过的节点重新做到了 */
    if (had) continue;
    (s.vars.__plot = s.vars.__plot || {})[n.id] = Math.round(playAll()); ch = true;
    WK.emit('plot', n.id);
  }
  if (rw && !Object.keys(rw).length) delete s.vars.__plotRw;
  if (ch) { WK.save(); viewRefresh(); }
};
WK.onChange(track); WK.on('tick', track); WK.on('desk', () => setTimeout(track, 0));

/* ---------------- 图上的静态分析 ---------------- */
const reach = () => {
  const {list} = build(), ok = {}; let ch = true;
  while (ch) { ch = false; for (const n of list) { if (ok[n.id]) continue; if (n.needs.every(p => ok[p]) && (!n.any.length || n.any.filter(p => ok[p]).length >= Math.min(n.anyN, n.any.length))) { ok[n.id] = 1; ch = true; } } }
  return ok;
};
const ancestors = id => { const {map} = build(), seen = {}; const go = x => { for (const p of (map[x] ? map[x].needs.concat(map[x].any) : [])) if (!seen[p]) { seen[p] = 1; go(p); } }; go(id); return seen; };
const descendants = id => { const {map} = build(), seen = {}; const go = x => { for (const k of (map[x] ? map[x].kids : [])) if (!seen[k]) { seen[k] = 1; go(k); } }; go(id); return seen; };

/* ---------------- 游戏内容索引（自检和 grep 用） ---------------- */
const strip = s => String(s == null ? '' : s).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const walkFS = cb => {
  const seen = new Set();
  const go = (node, locks) => { for (const k of node.kids || []) { if (seen.has(k)) continue; seen.add(k); cb(k, k._p || k.n, locks); if (k.kids) go(k, k.lock ? locks.concat(k) : locks); } };
  const root = WK.fsRoot && WK.fsRoot(); if (root) go(root, []);
  for (const v of [WK.fsDesktop && WK.fsDesktop(), WK.fsDocs && WK.fsDocs()]) if (v && v._virtual) go(v, []);
  for (const b of G().bin || []) { if (!b) continue; const p = '回收站\\' + b.n; cb(b, p, [], 'bin'); const sub = (node, pp) => { for (const k of node.kids || []) { cb(k, pp + '\\' + k.n, [], 'bin'); if (k.kids) sub(k, pp + '\\' + k.n); } }; if (b.kids) sub(b, p); }
};
const allMails = () => { const out = []; let lock = null, account = ''; for (const m of R.mails || []) { if (m.lock) lock = m.lock; if (m.account) account = m.account; for (const x of m.mails || []) out.push(x); } return {mails: out, lock, account}; };
const allIM = () => { const c = {accounts: [], logs: []}; for (const x of R.ims || []) { c.accounts = c.accounts.concat(x.accounts || []); c.logs = c.logs.concat(x.logs || []); } return c; };
const pageHTML = v => typeof v === 'string' ? v : (v && typeof v === 'object' && typeof v.html === 'string') ? v.html : null;
let deepPages = null;   /* deep 自检时，函数页面渲染出来的 HTML：host+key → html */

/* 所有可读内容：[{at:'出处', text:'纯文本', html:'原 HTML（如果有）', host:'所属站点'}] */
const corpus = () => {
  const out = [];
  const nodeText = (k, p) => {
    if (k.t === 'txt' && k.text != null) out.push({at: '文件 ' + p, text: String(k.text)});
    else if ((k.t === 'doc' || k.t === 'html') && typeof k.html === 'string') out.push({at: '文件 ' + p, text: strip(k.html), html: k.html});
    else if (k.t === 'xls' && Array.isArray(k.rows)) out.push({at: '文件 ' + p, text: k.rows.map(r => arr(r).join(' ')).join(' ')});
    if (k.caption) out.push({at: '图片说明 ' + p, text: String(k.caption)});
    if (k.meta) out.push({at: '文件属性 ' + p, text: Object.values(k.meta).join(' ')});
    out.push({at: '文件名 ' + p, text: String(k.n || ''), name: 1});
  };
  walkFS(nodeText);
  const {mails} = allMails();
  for (const m of mails) {
    const id = m.id || m.subj;
    out.push({at: '邮件 ' + id + '《' + (m.subj || '') + '》', text: [m.from, m.to, m.subj, strip(m.body)].join(' '), html: typeof m.body === 'string' && /<[a-z]/i.test(m.body) ? m.body : ''});
    const sub = (list, pp) => { for (const a of list || []) { nodeText(a, pp + '\\' + a.n); if (a.kids) sub(a.kids, pp + '\\' + a.n); } };
    sub(m.att, '邮件 ' + id + ' 的附件');
  }
  const im = allIM();
  for (const a of im.accounts) for (const c of a.contacts || []) out.push({at: '嘟嘟联系人 ' + (c.name || c.id), text: [c.name, c.sig, typeof c.ip === 'string' ? c.ip : '', c.profile ? Object.values(c.profile).join(' ') : ''].join(' ')});
  for (const l of im.logs) out.push({at: '聊天记录 ' + (l.name || l.with), text: (l.msgs || []).map(x => x.m).join(' ')});
  for (const [cid, sc] of Object.entries(R.chats || {})) for (const [nid, nd] of Object.entries((sc && sc.nodes) || {})) {
    const t = arr(nd.say).concat((nd.opts || []).map(o => o.t)).filter(x => typeof x === 'string').join(' ');
    if (t) out.push({at: '实时聊天 ' + cid + ' / ' + nid, text: strip(t)});
  }
  for (const [host, site] of Object.entries(R.sites || {})) for (const [k, v] of Object.entries(site.pages || {})) {
    const html = pageHTML(v) != null ? pageHTML(v) : (deepPages && deepPages[host + ' ' + k]);
    if (html != null) out.push({at: '网页 ' + host + (k === '/' ? '' : k), text: strip(html), html, host});
  }
  for (const [host, list] of Object.entries(R.search || {})) for (const e of list) out.push({at: '搜索结果 ' + host + '（关键词 ' + arr(e.k).join('、') + '）', text: [e.title, e.snip, e.u].join(' ')});
  for (const hh of G().history || []) out.push({at: '浏览历史', text: [hh.title, hh.u].join(' ')});
  for (const f of G().favorites || []) out.push({at: '收藏夹', text: [f.n, f.u].join(' ')});
  return out;
};
const normTxt = s => String(s).toLowerCase().replace(/\s+/g, '');
const grep = (q, o = {}) => {
  const k = normTxt(q); if (!k) return [];
  const out = [];
  for (const c of corpus()) { const t = normTxt(c.text); const i = t.indexOf(k); if (i < 0) continue; const raw = String(c.text).replace(/\s+/g, ' '); const j = raw.toLowerCase().indexOf(String(q).toLowerCase()); out.push({at: c.at, snip: j >= 0 ? raw.slice(Math.max(0, j - 24), j + String(q).length + 24) : raw.slice(0, 60)}); if (o.max && out.length >= o.max) break; }
  return out;
};

/* 网址静态解析：这个地址在已注册的站点里有没有对应页面 */
const urlLook = (raw, baseHost) => {
  let u = String(raw || '').trim();
  if (!u || u[0] === '#' || /^(javascript|mailto|about|tel):/i.test(u)) return {skip: 1};
  if (!/^[a-z]+:\/\//i.test(u)) {
    const first = u.split(/[/?#]/)[0];
    const hostLike = /^([a-z0-9-]+\.)+[a-z0-9-]+(:\d+)?$/i.test(first) && !/\.(html?|php|asp|jsp|txt|jpg|gif|png)$/i.test(first);
    if (!hostLike) { if (!baseHost) return {skip: 1}; u = baseHost + (u[0] === '/' ? '' : '/') + u; }
  }
  u = u.replace(/^[a-z]+:\/\//i, '').replace(/#.*$/, '');
  const m = u.match(/^([^/?]+)([^?]*)(\?.*)?/); if (!m) return {skip: 1};
  let host = m[1].toLowerCase(), path = m[2] || '/', query = (m[3] || '').slice(1);
  if (path.length > 1) path = path.replace(/\/+$/, ''); if (!path) path = '/';
  const has = x => R.sites[x] || R.search[x];
  if (!has(host)) { if (has('www.' + host)) host = 'www.' + host; else if (has(host.replace(/^www\./, ''))) host = host.replace(/^www\./, ''); }
  const site = R.sites[host], se = !!R.search[host];
  if (!site && !se) return {host, path, noSite: 1};
  const pages = (site && site.pages) || {};
  if ((query && pages[path + '?' + query] !== undefined) || pages[path] !== undefined) return {host, path, ok: 1};
  if (se && (path === '/' || path === '/s')) return {host, path, ok: 1};
  if (Object.keys(pages).some(k => k.startsWith(path + '?'))) return {host, path, ok: 1, loose: 1};
  return {host, path, noPage: 1, soft404: pages['404'] !== undefined};
};
const attrs = (html, name) => { const out = [], re = new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'gi'); let m; while ((m = re.exec(html))) out.push(m[1] != null ? m[1] : m[2]); return out; };
const unent = s => String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/* 页面脚本源码（用来确认“旗标 / 证据 / 聊天节点在代码里出现过”），拿不到就算了 */
let codeCache = null;
const loadCode = async () => {
  if (codeCache != null) return codeCache;
  let txt = '';
  for (const s of Array.from(document.scripts)) {
    if (!s.src) { txt += '\n' + s.textContent; continue; }
    if (/winkit(\.min)?\.js|\/src\/\d\d-[a-z]+\.js/.test(s.src)) continue;
    try { const r = await fetch(s.src); if (r.ok) txt += '\n' + await r.text(); } catch (e) {}
  }
  return codeCache = txt;
};
const inCode = (code, word) => !!code && new RegExp('([\'"`.]|\\b)' + String(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([\'"`]|\\b)').test(code);

/* ---------------- 自检 ---------------- */
const check = async (o = {}) => {
  N = null;
  const {list, map, dup, cyc} = build();
  const issues = [];
  const add = (lv, code, msg, x = {}) => issues.push(Object.assign({lv, code, msg}, x));
  const code = o.code === false ? '' : await loadCode();
  const hasPlot = list.length > 0;

  /* deep：把函数写的网页也渲染出来检查（会真的调用页面函数，只在测试环境用） */
  deepPages = null;
  if (o.deep) {
    deepPages = {};
    for (const [host, site] of Object.entries(R.sites || {})) for (const [k, v] of Object.entries(site.pages || {})) {
      if (pageHTML(v) != null) continue;
      const q = {}; const qi = k.indexOf('?'); if (qi >= 0) for (const part of k.slice(qi + 1).split('&')) { const [a, b = ''] = part.split('='); if (a) q[a] = b; }
      try { let r = v; if (typeof r === 'function') r = await r(q, WK); if (r && typeof r === 'object') { let hh = r.html; if (typeof hh === 'function') hh = await hh(q, WK); if (hh == null && typeof r.fn === 'function') hh = await r.fn(q, WK); if (hh && typeof hh === 'object') hh = hh.html; r = hh; } if (typeof r === 'string') deepPages[host + ' ' + k] = r; }
      catch (e) { add('warn', 'page-throw', `网页 ${host}${k} 的页面函数在空参数下报错：${e && e.message}`, {at: host + k}); }
    }
  }

  /* 收集：文件、证据、锁 */
  const files = [], evDef = {}, evTitles = {}, locks = [];
  const noteEv = (ev, at) => { if (!ev || !ev.id) return; (evDef[ev.id] = evDef[ev.id] || []).push(at); if (ev.title) (evTitles[ev.id] = evTitles[ev.id] || new Set()).add(ev.title); };
  walkFS((k, p, lk, zone) => {
    files.push({k, p, lk, zone}); noteEv(k.ev, '文件 ' + p);
    if (k.lock) locks.push({k, p, lock: k.lock});
  });
  const {mails, lock: mailLock} = allMails();
  for (const m of mails) { noteEv(m.ev, '邮件 ' + m.id); for (const a of m.att || []) noteEv(a.ev, '邮件 ' + m.id + ' 的附件 ' + a.n); }
  for (const l of allIM().logs) noteEv(l.ev, '聊天记录 ' + (l.name || l.with));
  for (const [host, site] of Object.entries(R.sites || {})) for (const [k, v] of Object.entries(site.pages || {})) if (v && typeof v === 'object') noteEv(v.ev, '网页 ' + host + k);
  const C = corpus();
  for (const c of C) if (c.html) { const ids = attrs(c.html, 'data-ev'); for (const id of ids) (evDef[id] = evDef[id] || []).push(c.at); }

  /* ===== 一、剧情图本身 ===== */
  if (hasPlot) {
    for (const id of dup) add('error', 'dup-node', `节点 id “${id}” 重复定义，后面那个被忽略了。`, {node: id});
    for (const n of list) {
      if (n.badKind) add('warn', 'bad-kind', `节点“${n.title}”的 kind “${n.badKind}” 不认识，按线索处理了（可用：${Object.keys(KINDS).join(' / ')}）。`, {node: n.id});
      for (const p of n.needs.concat(n.any)) if (!map[p]) add('error', 'bad-ref', `节点“${n.title}”依赖的 “${p}” 不存在。`, {node: n.id});
      if (n.needs.includes(n.id) || n.any.includes(n.id)) add('error', 'self-ref', `节点“${n.title}”依赖了它自己。`, {node: n.id});
      if (n.any.length && n.anyN > n.any.length) add('error', 'any-n', `节点“${n.title}”要求 any 里满足 ${n.anyN} 个，但 any 只有 ${n.any.length} 个。`, {node: n.id});
      if (!n.done.length) add('warn', 'no-done', `节点“${n.title}”没写 done，框架没法知道玩家做没做到这一步（进度、提示、跳关都用不上它）。`, {node: n.id});
    }
    const seenCyc = new Set();
    for (const c of cyc) { const key = c.slice(0, -1).sort().join('|'); if (seenCyc.has(key)) continue; seenCyc.add(key); add('error', 'cycle', `循环依赖：${c.map(id => map[id] ? map[id].title : id).join(' → ')}。这几步互相等对方，玩家永远做不到。`, {node: c[0]}); }
    const ok = reach();
    const ends = list.filter(n => n.kind === 'ending');
    if (!ends.length) add('error', 'no-ending', '蓝图里没有结局节点（kind: \'ending\'）。');
    if (!list.some(n => !n.needs.length && !n.any.length)) add('error', 'no-start', '没有起点：每个节点都有前置条件。');
    for (const n of list) {
      if (ok[n.id]) continue;
      if (n.kind === 'ending') add('error', 'dead-ending', `结局“${n.title}”到不了：它的前置条件永远凑不齐。`, {node: n.id});
      else add('error', 'unreachable', `节点“${n.title}”到不了：前置条件里有不存在的节点或循环依赖。`, {node: n.id});
    }
    /* 死胡同：不通向任何结局，又没标 optional */
    const onPath = {};
    for (const e of ends) { onPath[e.id] = 1; Object.assign(onPath, ancestors(e.id)); }
    for (const n of list) if (!onPath[n.id] && !n.optional) add('warn', 'dead-end', `节点“${n.title}”不通向任何结局。如果它是支线或彩蛋，请标 optional: true；否则可能漏了连线。`, {node: n.id});
    /* 条件引用核对 */
    const chatNodes = {}; for (const [cid, sc] of Object.entries(R.chats || {})) for (const nid of Object.keys((sc && sc.nodes) || {})) chatNodes[nid] = cid;
    const lockFlags = {}; for (const L of locks) if (L.lock.flag) lockFlags[L.lock.flag] = 1; if (mailLock && mailLock.flag) lockFlags[mailLock.flag] = 1;
    const dataFlags = Object.assign({}, lockFlags);
    for (const sc of Object.values(R.chats || {})) { for (const nd of Object.values((sc && sc.nodes) || {})) { for (const f of arr(nd.set)) dataFlags[f] = 1; for (const op of nd.opts || []) for (const f of arr(op.flag).concat(arr(op.set))) dataFlags[f] = 1; } for (const mm of (sc && sc.match) || []) if (mm.flag) dataFlags[mm.flag] = 1; }
    const whenIds = {}; for (const r of WK._whenRules || []) whenIds[r.id] = 1;
    const endIds = {}; for (const e of ends) for (const c of e.done) if (typeof c === 'string' && condParse(c).type === 'end') endIds[condParse(c).arg] = 1;
    const refCheck = (n, c, role) => {
      if (typeof c !== 'string') return;
      const {type, arg} = condParse(c), who = `节点“${n.title}”的${role} “${c}”`;
      if (role === 'done 条件' && !COND[type]) return add('error', 'bad-cond', `${who} 写法不认识（可用：${Object.keys(COND).join(' / ')}）。`, {node: n.id});
      if (type === 'file' || type === 'unlock') { const f = fsNode(arg); if (!f) add('error', 'ref-file', `${who} 指向的文件不存在。如果它是运行时才出现的（WK.fsAdd / 恢复出来的），请改用 read: 或函数。`, {node: n.id}); else if (type === 'unlock' && !f.lock) add('error', 'ref-lock', `${who} 指向的文件没有上锁。`, {node: n.id}); }
      else if (type === 'url') { const r = urlLook(arg); if (!r.ok) add('error', 'ref-url', `${who} 指向的网页不存在。`, {node: n.id}); }
      else if (type === 'mail') { if (!mails.some(m => m.id === arg)) add('error', 'ref-mail', `${who} 指向的邮件不存在。`, {node: n.id}); }
      else if (type === 'ev') { if (!evDef[arg] && !inCode(code, arg)) add('error', 'ref-ev', `${who}：数据和代码里都找不到这个证据 id，玩家拿不到它。`, {node: n.id}); }
      else if (type === 'flag') { if (!dataFlags[arg] && code && !inCode(code, arg)) add('error', 'ref-flag', `${who}：数据和代码里都找不到设置这个旗标的地方。`, {node: n.id}); }
      else if (type === 'when') { if (WK._whenRules && !whenIds[arg]) add('error', 'ref-when', `${who}：没有这个 id 的 WK.when 触发器。`, {node: n.id}); }
      else if (type === 'node') { if (!map[arg]) add('error', 'ref-node', `${who} 指向的节点不存在。`, {node: n.id}); }
      else if (type === 'mailunlock') { if (!mailLock) add('error', 'ref-lock', `${who}：邮箱没有设置口令。`, {node: n.id}); }
      else if (type === 'chat') { if (!R.chats[arg] && !allIM().logs.some(l => l.with === arg) && !allIM().accounts.some(a => (a.contacts || []).some(ct => ct.id === arg))) add('error', 'ref-chat', `${who} 指向的联系人不存在。`, {node: n.id}); }
    };
    for (const n of list) {
      for (const c of n.done) refCheck(n, c, 'done 条件');
      /* 锁：答案和线索出处 */
      if (n.kind === 'lock') {
        if (!n.answer) add('info', 'lock-answer', `锁“${n.title}”没写 answer（答案）。写上以后别人和 AI 才能核对。`, {node: n.id});
        if (!n.clues.length) add('warn', 'lock-clues', `锁“${n.title}”没写 clues（答案的线索在哪），没法确认玩家找得到答案。`, {node: n.id});
      }
      const anc = ancestors(n.id), desc = descendants(n.id);
      for (const c of n.clues) {
        if (typeof c !== 'string') continue;
        const {type, arg} = condParse(c);
        if (!['file', 'url', 'mail', 'node', 'chat', 'ev'].includes(type)) continue;   /* 其它写法当成备注 */
        refCheck(n, c, '线索出处');
        /* 线索是不是锁在这一步自己后面 */
        const behind = [];
        if (type === 'node' && map[arg] && (arg === n.id || desc[arg])) behind.push(map[arg].title);
        if (type === 'file') { const f = files.find(x => x.k === fsNode(arg)); for (const L of (f ? f.lk : [])) for (const m of list) if (m.done.some(d => typeof d === 'string' && ((condParse(d).type === 'unlock' && fsNode(condParse(d).arg) === L) || (L.lock.flag && d === 'flag:' + L.lock.flag))) && (m.id === n.id || desc[m.id])) behind.push(m.title); }
        if (type === 'mail' && mailLock) for (const m of list) if (m.done.some(d => d === 'mailunlock' || (mailLock.flag && d === 'flag:' + mailLock.flag)) && (m.id === n.id || desc[m.id])) behind.push(m.title);
        if (behind.length) add('error', 'clue-behind', `节点“${n.title}”的线索 “${c}” 要先完成“${behind[0]}”才看得到，可“${behind[0]}”本身又排在这一步之后（或就是这一步）。答案被锁在了自己后面。`, {node: n.id});
      }
      if (n.answer && !n.clues.length && n.kind !== 'lock') add('info', 'answer-clues', `节点“${n.title}”写了 answer 但没写 clues。`, {node: n.id});
    }
    /* 没进蓝图的锁 */
    for (const L of locks) { const used = list.some(n => n.done.some(d => typeof d === 'string' && ((condParse(d).type === 'unlock' && fsNode(condParse(d).arg) === L.k) || (L.lock.flag && d === 'flag:' + L.lock.flag)))); if (!used) add('info', 'lock-unmapped', `带锁的“${L.p}”没有对应的蓝图节点。`, {at: L.p}); }
    if (mailLock && !list.some(n => n.done.some(d => d === 'mailunlock' || (mailLock.flag && d === 'flag:' + mailLock.flag)))) add('info', 'lock-unmapped', '邮箱口令没有对应的蓝图节点。');
    /* 提示覆盖 */
    if (list.some(n => n.hint.length)) for (const n of list) if (!n.hint.length && !n.optional && n.kind !== 'ending' && n.kind !== 'event' && n.done.length) add('info', 'no-hint', `主线节点“${n.title}”没有提示（hint）。`, {node: n.id});
  }

  /* ===== 二、游戏数据 ===== */
  /* 文件系统 */
  for (const L of locks) if (!arr(L.lock.pw).length) add('error', 'lock-empty', `“${L.p}”上了锁但没有任何密码（pw 为空），永远打不开。`, {at: L.p});
  if (mailLock && !arr(mailLock.pw).length) add('error', 'lock-empty', '邮箱设置了口令但 pw 为空。');
  for (const u of ((G().boot || {}).login || {}).users || []) if (u.pw != null && !arr(u.pw).length) add('error', 'lock-empty', `登录用户“${u.name}”的密码为空数组，登不进去。`);
  const bySib = new Map();
  for (const f of files) {
    const k = f.k;
    if (k.t === 'lnk' && k.to && !fsNode(k.to)) add('warn', 'lnk-dead', `快捷方式“${f.p}”指向的 “${k.to}” 不存在。`, {at: f.p});
    if (k.t === 'lnk' && k.url) { const r = urlLook(k.url); if (r.noSite || r.noPage) add('warn', 'lnk-dead', `快捷方式“${f.p}”指向的网址 ${k.url} 打不开。`, {at: f.p}); }
    if ((k.t === 'app' || (k.t === 'lnk' && k.app)) && !WK.apps[k.app]) add('error', 'app-missing', `“${f.p}”要打开的程序 “${k.app}” 没有注册（WK.defApp）。`, {at: f.p});
    if (!f.zone) { const par = k._parent; if (par) { const key = String(k.n).toLowerCase(); const m = bySib.get(par) || new Map(); bySib.set(par, m); if (m.has(key) && !(k.when || m.get(key).when)) add('warn', 'fs-dup', `同一个文件夹里有两个同名的“${f.p}”。`, {at: f.p}); m.set(key, k); } }
    if (!KNOWN_T[k.t]) add('warn', 'fs-type', `“${f.p}”的类型 t: '${k.t}' 框架不认识。`, {at: f.p});
  }
  const Pth = G().paths || {};
  /* 证据 */
  for (const [id, set] of Object.entries(evTitles)) if (set.size > 1) add('warn', 'ev-title', `证据 ${id} 在不同地方用了不同的标题：${Array.from(set).join(' / ')}。`, {at: id});
  /* 网页链接、文件链接 */
  const dead = {site: {}, page: []};
  for (const c of C) {
    if (!c.html) continue;
    const links = attrs(c.html, 'data-u').concat(attrs(c.html, 'href')).map(unent);
    for (const u of links) {
      if (/\$\{|^\s*$/.test(u)) continue;
      const r = urlLook(u, c.host);
      if (r.skip || r.ok) continue;
      if (r.noSite) (dead.site[r.host] = dead.site[r.host] || []).push(c.at);
      else if (!r.soft404) dead.page.push({u, at: c.at}); else (dead.soft = dead.soft || []).push({u, at: c.at});
    }
    for (const p of attrs(c.html, 'data-open').map(unent)) { if (/^(https?:|www\.)/i.test(p) || WK.apps[p]) continue; if (/\\|^[A-Za-z]:|^桌面|^我的文档/.test(p) && !fsNode(p)) add('warn', 'open-dead', `${c.at} 里的 data-open="${p}" 指向的文件不存在。`, {at: c.at}); }
  }
  for (const x of dead.page) add('warn', 'link-dead', `${x.at} 里的链接 ${x.u} 指向的页面没有定义，站点也没有自己的 404 页。`, {at: x.at});
  const ds = Object.keys(dead.site);
  if (ds.length) add('info', 'link-nosite', `有 ${ds.length} 个站点只被链接、没有定义（点了会显示“无法显示网页”，如果是故意的可以不管）：${ds.slice(0, 12).join('、')}${ds.length > 12 ? ' 等' : ''}。`, {list: dead.site});
  if (dead.soft && dead.soft.length) add('info', 'link-404', `有 ${dead.soft.length} 个链接会落到站点自己的 404 页：${dead.soft.slice(0, 6).map(x => x.u).join('、')}${dead.soft.length > 6 ? ' 等' : ''}。`, {list: dead.soft});
  for (const [host, ents] of Object.entries(R.search || {})) for (const e of ents) { const r = urlLook(e.u, host); if (r.noSite || r.noPage) add('warn', 'search-dead', `搜索结果《${e.title}》指向的 ${e.u} 打不开${r.noSite ? '（站点没定义）' : '（页面没定义）'}。`, {at: host}); if (!arr(e.k).length) add('warn', 'search-nokey', `搜索结果《${e.title}》没有关键词，永远搜不到。`, {at: host}); }
  for (const f of G().favorites || []) { const r = urlLook(f.u); if (r.noSite || r.noPage) add('warn', 'fav-dead', `收藏夹“${f.n}”指向的 ${f.u} 打不开。`); }
  if (G().homepage) { const r = urlLook(G().homepage); if (r.noSite || r.noPage) add('warn', 'fav-dead', `浏览器主页 ${G().homepage} 打不开。`); }
  /* 聊天脚本 */
  for (const [cid, sc] of Object.entries(R.chats || {})) {
    const nodes = (sc && sc.nodes) || {}, ids = Object.keys(nodes);
    if (sc.start && !nodes[sc.start]) add('error', 'chat-ref', `聊天 ${cid} 的 start “${sc.start}” 不存在。`, {at: cid});
    const out = {}; const link = (from, to, what) => { if (to == null || typeof to !== 'string') return; if (!nodes[to]) add('error', 'chat-ref', `聊天 ${cid} 的节点 ${from} ${what}指向不存在的节点 “${to}”。`, {at: cid + '/' + from}); else (out[from] = out[from] || []).push(to); };
    for (const [nid, nd] of Object.entries(nodes)) { link(nid, nd.go, '的 go '); for (const op of nd.opts || []) link(nid, op.go, `的选项“${String(op.t).slice(0, 12)}”`); }
    for (const mm of sc.match || []) link('(match)', mm.go, '');
    if (sc.ai && sc.ai.fallback) link('(ai.fallback)', sc.ai.fallback, '');
    const seen = {}; const go = x => { if (seen[x]) return; seen[x] = 1; for (const y of out[x] || []) go(y); };
    if (sc.start) go(sc.start); for (const y of out['(match)'] || []) go(y); for (const y of out['(ai.fallback)'] || []) go(y);
    /* 代码里用 WK.chatGo 点名的节点也算入口 */
    for (const nid of ids) if (!seen[nid] && inCode(code, nid)) go(nid);
    const lost = ids.filter(x => !seen[x]);
    if (lost.length) add('warn', 'chat-orphan', `聊天 ${cid} 有 ${lost.length} 个节点走不到（脚本里没有路径通向它，代码里也没点名）：${lost.slice(0, 10).join('、')}${lost.length > 10 ? ' 等' : ''}。`, {at: cid});
    for (const [nid, nd] of Object.entries(nodes)) if (!nd.end && !nd.go && !(nd.opts || []).length && !nd.run && !sc.onText && !sc.onFiles && !sc.ai && !(sc.match || []).length) add('info', 'chat-stall', `聊天 ${cid} 的节点 ${nid} 说完后既不结束也没有选项，对话会停在这里。`, {at: cid + '/' + nid});
  }
  /* 邮件 */
  const mid = {}; for (const m of mails) { if (!m.id) continue; if (mid[m.id]) add('error', 'mail-dup', `邮件 id “${m.id}” 重复。`, {at: m.id}); mid[m.id] = 1; }
  /* 触发器 */
  const wseen = {}; for (const r of WK._whenRules || []) { if (wseen[r.id]) add('error', 'when-dup', `WK.when 的 id “${r.id}” 用了两次：第二条永远不会触发（两条共用同一个“已触发”标记）。`, {at: r.id}); wseen[r.id] = 1; }
  /* 提示 */
  const hs = G().hints || [], hseen = {};
  hs.forEach((x, i) => { if (hseen[x.id]) add('error', 'hint-dup', `提示 id “${x.id}” 重复，两条会共用使用次数。`, {at: x.id}); hseen[x.id] = 1; if (!arr(x.tiers).length) add('warn', 'hint-empty', `提示 “${x.id}” 没有内容。`, {at: x.id}); if (!x.when && i < hs.length - 1) add('warn', 'hint-mask', `提示 “${x.id}” 没写 when，它后面的 ${hs.length - 1 - i} 条提示永远轮不到。`, {at: x.id}); });
  /* 回溯 */
  {
    const rs = {}, any = RWD.items.length > 0;
    RWD.items.forEach((it, i) => {
      if (!it || it.id == null || it.id === '') return add('error', 'rw-id', `回溯重置项第 ${i + 1} 条没写 id。`);
      if (rs[it.id]) add('error', 'rw-dup', `回溯重置项 id “${it.id}” 重复。`, {at: it.id}); rs[it.id] = 1;
      if (typeof it.run !== 'function') add('error', 'rw-run', `回溯重置项 “${it.id}” 的 run 不是函数：点了什么也不会发生。`, {at: it.id});
      if (!it.t) add('warn', 'rw-title', `回溯重置项 “${it.id}” 没写标题 t。`, {at: it.id});
      if (it.confirm == null) add('info', 'rw-confirm', `回溯重置项 “${it.id}” 没写 confirm：确认框里最好写清会清掉什么、保留什么。`, {at: it.id});
      for (const nid of arr(it.nodes)) if (!map[nid]) add('warn', 'rw-node', `回溯重置项 “${it.id}” 的 nodes 里写了不存在的节点 ${nid}。`, {at: it.id});
    });
    if (RWD.points && code && !/plot\s*\.\s*point\s*\(/.test(code)) add('warn', 'rw-points', '回溯开了存档点（points: true），但游戏脚本里没有调用过 WK.plot.point(id, 标题)：存档点列表会一直是空的。');
    if ((any || RWD.points) && !hasPlot) add('warn', 'rw-noplot', '声明了回溯，但没有剧情蓝图节点：回溯入口在“剧情蓝图”窗口里，玩家找不到。');
  }
  /* 开始菜单 */
  const sm = (G().start || {}); for (const it of arr(sm.left).concat(arr(sm.right))) { const chk = x => { if (!x) return; if (typeof x.open === 'string' && !WK.apps[x.open] && !/^(https?:|www\.)/i.test(x.open) && /\\/.test(x.open) && !fsNode(x.open)) add('warn', 'start-dead', `开始菜单“${x.n}”指向的 ${x.open} 不存在。`); for (const s of arr(x.sub)) chk(s); }; chk(it); }

  const order = {error: 0, warn: 1, info: 2};
  issues.sort((a, b) => order[a.lv] - order[b.lv]);
  const cnt = lv => issues.filter(x => x.lv === lv).length;
  const ok2 = hasPlot ? reach() : {};
  const rep = {
    ok: cnt('error') === 0, errors: cnt('error'), warnings: cnt('warn'), infos: cnt('info'), issues,
    stats: {
      nodes: list.length, endings: list.filter(n => n.kind === 'ending').length, reachable: Object.keys(ok2).length,
      locks: locks.length + (mailLock ? 1 : 0), files: files.length, mails: mails.length,
      sites: Object.keys(R.sites || {}).length, pages: Object.values(R.sites || {}).reduce((a, s) => a + Object.keys(s.pages || {}).length, 0),
      chats: Object.keys(R.chats || {}).length, evidence: Object.keys(evDef).length, rewind: RWD.items.length, points: !!RWD.points, codeScanned: !!code, deep: !!o.deep
    }
  };
  rep.text = reportText(rep);
  lastReport = rep; viewRefresh();
  return rep;
};
const KNOWN_T = {dir: 1, txt: 1, doc: 1, img: 1, html: 1, xls: 1, app: 1, lnk: 1, bad: 1, zip: 1};
let lastReport = null;
const LV = {error: '错误', warn: '警告', info: '提示'};
const reportText = r => {
  const s = r.stats, L = [];
  L.push(`【${G().title || '游戏'}】自检：${r.errors} 个错误，${r.warnings} 个警告，${r.infos} 条提示`);
  L.push(`剧情图 ${s.nodes} 个节点（可到达 ${s.reachable}），结局 ${s.endings} 个；文件 ${s.files}，邮件 ${s.mails}，站点 ${s.sites}（页面 ${s.pages}），实时聊天 ${s.chats}，证据 ${s.evidence}，锁 ${s.locks}${s.rewind || s.points ? `，回溯重置项 ${s.rewind}${s.points ? '（带存档点）' : ''}` : ''}${s.codeScanned ? '' : '；没能读取游戏脚本源码，旗标类检查已跳过'}${s.deep ? '；已渲染函数页面' : ''}`);
  for (const x of r.issues) L.push(`[${LV[x.lv]}] ${x.code}: ${x.msg}`);
  if (!r.issues.length) L.push('没有发现问题。');
  return L.join('\n');
};

/* ---------------- 导出 ---------------- */
const dump = () => {
  const {list} = build();
  return {game: G().title || '', nodes: list.map(n => ({id: n.id, title: n.title, kind: n.kind, group: n.group, needs: n.needs, any: n.any, anyN: n.any.length ? n.anyN : undefined, done: n.done.map(condText), optional: n.optional || undefined, where: n.where || undefined, answer: n.answer || undefined, clues: n.clues.length ? n.clues.map(String) : undefined, hint: n.hint.length ? n.hint : undefined, pub: n.pub || undefined, note: n.note || undefined, layer: n.layer, status: status(n.id), again: again(n.id) || undefined, doneAt: rec()[n.id]}))};
};
const mermaid = () => {
  const {list, map} = build(), q = s => String(s).replace(/"/g, '\'');
  const L = ['flowchart LR'];
  for (const n of list) L.push(`  ${mid(n.id)}${n.kind === 'ending' ? `(["${q(n.title)}"])` : n.kind === 'lock' ? `{{"${q(n.title)}"}}` : `["${q(n.title)}"]`}`);
  for (const n of list) { for (const p of n.needs) if (map[p]) L.push(`  ${mid(p)} --> ${mid(n.id)}`); for (const p of n.any) if (map[p]) L.push(`  ${mid(p)} -.-> ${mid(n.id)}`); }
  return L.join('\n');
};
const mid = id => 'n_' + String(id).replace(/[^A-Za-z0-9_]/g, c => c.charCodeAt(0).toString(16));

/* ---------------- 进度 ---------------- */
const progress = () => {
  const {list} = build();
  const main = list.filter(n => n.kind !== 'ending' && !n.optional && n.done.length);
  return {done: main.filter(n => isDone(n.id)).length, total: main.length, open: list.filter(n => status(n.id) === 'open').map(n => n.id), endings: list.filter(n => n.kind === 'ending' && isDone(n.id)).map(n => n.id), again: list.filter(n => again(n.id)).map(n => n.id), times: Object.assign({}, rec())};
};

/* ---------------- 从蓝图生成“想一想” ---------------- */
const hints = () => build().list.filter(n => n.hint.length).map(n => ({id: 'plot:' + n.id, when: () => status(n.id) === 'open', tiers: n.hint}));
WK.on('start', () => { N = null; const g = G(); if (!g.hints && build().list.some(n => n.hint.length)) g.hints = hints(); });

/* ---------------- 跳关（调试）：把某个节点之前的步骤都模拟成做完 ---------------- */
const APPLY = {
  flag: a => { S().f[a] = 1; }, read: a => { S().read[a] = 1; }, file: a => { S().read[fsId(a)] = 1; }, url: a => { S().read['url:' + WK.normUrl(a)] = 1; },
  mail: a => { S().read['mail:' + a] = 1; },
  ev: a => { if (!S().ev[a]) S().ev[a] = {id: a, title: evTitle(a), src: '调试跳关', at: WK.nowStr()}; },
  unlock: a => { const f = fsNode(a); S().f['@unlock:' + fsId(a)] = 1; if (f && f.lock && f.lock.flag) S().f[f.lock.flag] = 1; },
  mailunlock: () => { S().f['@mailUnlock'] = 1; const l = allMails().lock; if (l && l.flag) S().f[l.flag] = 1; },
  when: a => { S().f['@' + a] = 1; }, var: a => { if (!S().vars[a]) S().vars[a] = 1; }, kill: a => { (S().vars.__killed = S().vars.__killed || {})[a] = 1; }
};
const evTitle = id => { let t = id; walkFS(k => { if (k.ev && k.ev.id === id && k.ev.title) t = k.ev.title; }); if (t === id) for (const c of corpus()) if (c.html) { const m = c.html.match(new RegExp('data-ev="' + id + '"[^>]*data-evt="([^"]*)"')); if (m) { t = m[1]; break; } } return t; };
const jump = (id, o = {}) => {
  const {map, list} = build(), target = map[id]; if (!target) return {ok: false, err: '没有这个节点'};
  const todo = [], seen = {}, skipped = [];
  const visit = x => { const n = map[x]; if (!n || seen[x]) return; seen[x] = 1; for (const p of n.needs) visit(p); if (n.any.length) { const got = n.any.filter(isDone); const need = Math.min(n.anyN, n.any.length) - got.length; n.any.filter(p => !isDone(p)).slice(0, Math.max(0, need)).forEach(visit); } todo.push(n); };
  visit(id);
  for (const n of todo) {
    if (n === target && !o.done) continue;
    if (n.kind === 'ending' || isDone(n.id)) continue;
    if (typeof n.apply === 'function') { call(n.apply, WK); continue; }
    let can = n.done.length > 0;
    for (const c of n.done) { if (typeof c === 'function') { can = false; continue; } const {neg, type, arg} = condParse(c); if (neg) continue; if (APPLY[type]) APPLY[type](arg); else if (type !== 'node' && type !== 'end') can = false; }
    if (!can) skipped.push(n.title);
  }
  WK.save(1); WK.runWhen && WK.runWhen(); WK.changed(); setTimeout(track, 80);
  return {ok: true, applied: todo.length, skipped};
};

/* ---------------- 回溯 ----------------
   给通关以后的玩家用：不重头来，回到之前的某个时刻重新选择，去打别的结局。
   通用的部分在这里，游戏只声明自己的重置项：
     WK.defPlot({nodes: [...], rewind: {...}})   或   WK.plot.rewind({...})（可以调多次，items 累加，其它键后写的覆盖）
     rewind = {
       unlocked: (S, WK) => bool,          什么时候能用。默认：打出过至少一个结局，或蓝图全开（S.set.plotAll）
       keep: {flags, vars},                哪些旗标 / 变量属于“永久进度”（数组、正则、函数 k => bool 都行）。存档点恢复时沿用当前的
       items: [{id, t, d, state, when, confirm, run, after, nodes}],   重置项
       points: true, max: 12,              启用存档点（游戏在关键时刻调 WK.plot.point(id, 标题)）
       summary: (snapS, WK) => '…',        存档点那一行的状态摘要
       pointConfirm: {clear, keep} | pt => {…},   存档点确认框里的“会清掉 / 会保留”
       before: (WK, api, ctx) => {},       每次回溯改完存档、重画桌面之前（清理结局残留之类）
       after: (WK, ctx) => {}              每次回溯重画桌面之后（ctx = {kind: 'item' | 'point', id}）
     }
   原则：回溯只让“这一局的状态”回去，查到的东西（证据夹、读过的、提示、蓝图记录、回想）、结局、设置和 keep 里的旗标都不动。 */
const RWD = P.rw = P.rw || {items: [], keepF: [], keepV: [], points: false, max: 12};
const rewindDef = def => {
  if (!def) return RWD;
  for (const it of arr(def.items)) if (it) RWD.items.push(it);
  const one = v => (v instanceof RegExp || typeof v === 'function' || typeof v === 'string') ? [v] : arr(v);
  const k = def.keep || {};
  if (k.flags != null) RWD.keepF = RWD.keepF.concat(one(k.flags));
  if (k.vars != null) RWD.keepV = RWD.keepV.concat(one(k.vars));
  for (const key of ['points', 'max', 'summary', 'unlocked', 'lockedText', 'intro', 'pointConfirm', 'before', 'after']) if (def[key] !== undefined) RWD[key] = def[key];
  if (RWD.points && WK._snapSkip && !WK._snapSkip.includes('__rwPts')) WK._snapSkip.push('__rwPts');
  setTimeout(() => viewRefresh(), 0);
  return RWD;
};
const jclone = o => JSON.parse(JSON.stringify(o));
const matchK = (list, k) => list.some(m => typeof m === 'string' ? m === k : m instanceof RegExp ? m.test(k) : typeof m === 'function' ? (() => { try { return !!m(k, S(), WK); } catch (e) { return false; } })() : false);
/* 带锁的文件 / 邮箱自己声明的旗标（lock.flag）也是“已经打开的锁” */
let lockFlagCache = null;
const lockFlags = () => { if (lockFlagCache) return lockFlagCache; const o = {}; try { walkFS(k => { if (k.lock && k.lock.flag) o[k.lock.flag] = 1; }); const ml = allMails().lock; if (ml && ml.flag) o[ml.flag] = 1; } catch (e) {} return lockFlagCache = o; };
WK.on('start', () => { lockFlagCache = null; });
const keepsFlag = k => /^@(unlock|unz):/.test(k) || k === '@mailUnlock' || !!lockFlags()[k] || matchK(RWD.keepF, k);
/* 存档点里不存、恢复时沿用当前值的变量：永久进度（蓝图记录、回想、运行时多出来的文件、从回收站还原的文件）、
   纯界面状态（各程序的视图设置、浏览历史）、邮件到达记录（恢复后按条件重新对一遍）、回溯自己的账目和结局快照 */
const SKIPV = {__rwPts: 1, __rwSeq: 1, __rwPlay: 1, __plot: 1, __plotRw: 1, __subs: 1, __fsAdd: 1, __binR: 1, __mailSeen: 1, __mailNew: 1, __ieHist: 1, __runHist: 1, __exView: 1, __npSb: 1, __npWrap: 1, __showHidden: 1, __beforeEnd: 1, __endShown: 1, __user: 1};
const keepsVar = k => !!SKIPV[k] || matchK(RWD.keepV, k);
const rwUnlocked = () => { const s = S(); if (typeof RWD.unlocked === 'function') { try { return !!RWD.unlocked(s, WK); } catch (e) { return false; } } return Object.keys(s.ends || {}).length > 0 || !!(s.set && s.set.plotAll); };
const rwPts = () => { const v = S().vars && S().vars.__rwPts; return Array.isArray(v) ? v : []; };
const rwItems = () => RWD.items.filter(it => { if (!it || it.id == null || typeof it.run !== 'function') return false; try { return !it.when || !!it.when(S(), WK); } catch (e) { return false; } });
const rwAvail = () => RWD.items.length > 0 || (!!RWD.points && rwPts().length > 0);
const liveMap = () => { const m = {}; for (const n of build().list) m[n.id] = live(n); return m; };
/* 回溯之后，哪些“做到过”的节点要标成“已回溯”：
   重置项：回溯前条件为真、回溯后为假的（本来就因为别的原因变假的不算），外加重置项点名的 nodes；
   存档点：现在条件为假的全算，除了存档那一刻“做到过但条件已不成立”的那些（tr：比如一次性窗口到时关掉了） */
const markRw = (before, tr, force) => {
  const s = S(), r = rec(), rw = s.vars.__plotRw = s.vars.__plotRw || {}, T = {}, F = {};
  for (const id of arr(tr)) T[id] = 1; for (const id of arr(force)) F[id] = 1;
  for (const n of build().list) {
    if (n.kind === 'ending' || r[n.id] == null) continue;
    if (live(n)) { delete rw[n.id]; continue; }
    if (F[n.id] || (before ? before[n.id] : !T[n.id])) rw[n.id] = 1;
  }
  if (!Object.keys(rw).length) delete s.vars.__plotRw;
};

/* ---- 存档点 ----
   只存“这一局的状态”：非永久的旗标、非永久的变量、时钟。聊天只存“当时说到第几条”（消息只增不减，恢复时把现在的截到那里）；
   哪个聊天被重置项清过，先把各存档点里它的消息补成实体（materialize），之后照常能恢复。 */
const capture = () => {
  const s = S(), o = {play: Math.round(s.play || 0), f: {}, vars: {}};
  for (const k of Object.keys(s.f)) if (!keepsFlag(k)) o.f[k] = s.f[k];
  for (const k of Object.keys(s.vars)) {
    if (keepsVar(k) || s.vars[k] === undefined) continue;
    if (k === '__chat') {
      const C = {};
      for (const [cid, c] of Object.entries(s.vars.__chat || {})) { if (!c) continue; const n = (c.msgs || []).length; if (!n && !c.node && !(c.out || []).length && !c.fin) continue; C[cid] = jclone({node: c.node || null, out: c.out || [], fin: c.fin || null, opts: c.opts || null}); C[cid].n = n; }
      o.vars.__chat = C; continue;
    }
    try { o.vars[k] = jclone(s.vars[k]); } catch (e) {}
  }
  const r = rec(), rw = rwSet(), tr = build().list.filter(n => n.kind !== 'ending' && r[n.id] != null && !rw[n.id] && !live(n)).map(n => n.id);
  if (tr.length) o.tr = tr;
  return o;
};
const point = (id, title) => {
  const s = S();
  if (!RWD.points || !s || s.phase !== 'desk' || !WK.deskReady || !WK.deskReady() || id == null) return false;
  id = String(id);
  const L = Array.isArray(s.vars.__rwPts) ? s.vars.__rwPts : (s.vars.__rwPts = []);
  const i = L.findIndex(p => p.id === id); if (i >= 0) L.splice(i, 1);
  const q = s.vars.__rwSeq = (s.vars.__rwSeq || 0) + 1;
  let snap; try { snap = capture(); } catch (e) { console.error('[WinKit] 存档点', e); return false; }
  L.push({id, t: String(title || id), q, s: snap});
  const max = Math.max(1, +RWD.max || 12); while (L.length > max) L.shift();
  WK.save(); setTimeout(() => viewRefresh(), 0);
  return true;
};
const materialize = cid => {
  const cur = ((S().vars.__chat || {})[cid] || {}).msgs || [];
  for (const p of rwPts()) { const c = p.s && p.s.vars && p.s.vars.__chat && p.s.vars.__chat[cid]; if (c && !c.msgs) { c.msgs = jclone(cur.slice(0, c.n || 0)); delete c.n; } }
};
/* 把存档点和当前存档并成恢复后的样子（lite：只读用，不深拷贝，给摘要用） */
const merged = (pt, lite) => {
  const cur = S(), sp = pt.s || {}, n = Object.assign({}, cur), cp = lite ? (x => x) : jclone;
  n.f = {}; for (const k of Object.keys(cur.f)) if (keepsFlag(k)) n.f[k] = cur.f[k]; Object.assign(n.f, sp.f || {});
  n.vars = {}; for (const k of Object.keys(cur.vars)) if (keepsVar(k)) n.vars[k] = cur.vars[k];
  for (const k of Object.keys(sp.vars || {})) {
    if (keepsVar(k)) continue;
    if (k === '__chat') {
      const C = {}, now = cur.vars.__chat || {};
      for (const [cid, c] of Object.entries(sp.vars.__chat || {})) C[cid] = {node: c.node || null, out: cp(c.out || []), fin: c.fin || null, msgs: c.msgs ? cp(c.msgs) : ((now[cid] || {}).msgs || []).slice(0, c.n || 0), opts: c.opts ? cp(c.opts) : null};
      n.vars.__chat = C; continue;
    }
    n.vars[k] = cp(sp.vars[k]);
  }
  n.play = sp.play || 0; n.phase = 'desk';
  n.vars.__rwPlay = (cur.vars.__rwPlay || 0) + ((cur.play || 0) - n.play);
  return n;
};
const ptClock = pt => { try { return WK.hm(WK._clock.at((pt.s || {}).play || 0)); } catch (e) { return ''; } };
const ptSummary = pt => { if (typeof RWD.summary !== 'function') return ''; try { return String(RWD.summary(merged(pt, true), WK) || ''); } catch (e) { return ''; } };

/* ---- 给重置项用的帮手（也挂在 WK.plot.rw 上） ---- */
const selKeys = (obj, sel) => Object.keys(obj).filter(k => typeof sel === 'function' ? (() => { try { return !!sel(k); } catch (e) { return false; } })() : sel instanceof RegExp ? sel.test(k) : arr(sel).includes(k));
let rwToasts = [], rwBusy = false, rwNote = '';
const api = {
  get S() { return S(); },
  keepsFlag, keepsVar,
  /* 删旗标 / 变量：数组、单个名字、正则、函数 k => bool。返回删掉的名字 */
  clearFlags: sel => { const L = selKeys(S().f, sel); for (const k of L) delete S().f[k]; return L; },
  clearVars: sel => { const L = selKeys(S().vars, sel); for (const k of L) delete S().vars[k]; return L; },
  /* 让 WK.when 的一次性触发器能再触发一次 */
  rearm: ids => { for (const id of arr(ids)) delete S().f['@' + id]; },
  resetChat: (cid, o) => { materialize(cid); return WK.chatReset ? WK.chatReset(cid, o) : []; },
  chatFlags: (cid, msgs) => WK.chatFlags ? WK.chatFlags(cid, msgs) : [],
  dropMail: (ids, o) => WK.mailDrop ? WK.mailDrop(ids, o) : 0,
  /* 拨时钟：返回 S.play 的变化量（毫秒，往回拨是负数），游戏拿它平移自己按 S.play 排的延时队列 */
  setPlay: ms => { const s = S(), old = s.play || 0; ms = Math.max(0, +ms || 0); s.play = ms; s.vars.__rwPlay = (s.vars.__rwPlay || 0) + (old - ms); WK._atRearm && WK._atRearm(); return ms - old; },
  setClock: v => { const d = v instanceof Date ? v : WK.parseDT(v); if (!d) return 0; return api.setPlay(WK._clock.toPlay(d)); },
  closeAll: () => WK.closeAll(),
  toast: text => { if (text) rwToasts.push(String(text)); },
  /* 丢掉存档点：不传 = 全部；传 id 数组 / 函数 pt => bool */
  dropPoints: sel => { const v = S().vars; if (!Array.isArray(v.__rwPts)) return; v.__rwPts = sel == null ? [] : v.__rwPts.filter(p => typeof sel === 'function' ? !sel(p) : !arr(sel).includes(p.id)); }
};

/* ---- 确认框：写清会清掉什么、保留什么；可以带勾选项（返回 {勾选项 id: bool}，取消返回 null） ---- */
const cfHTML = (head, c) => {
  if (c == null || c === '') c = {};
  if (typeof c === 'string') c = {text: c};
  const li = v => arr(v).filter(Boolean).map(x => `<li>${x}</li>`).join('');
  const opts = arr(c.opts).filter(o => o && o.id);
  return {opts, html: `<div class="wk-rwcf"><b class="wk-rwcf-h">${esc(head)}</b>${c.text ? `<div class="wk-rwcf-t">${c.text}</div>` : ''}${li(c.clear) ? `<div class="wk-rwcf-g clr"><em>会清掉</em><ul>${li(c.clear)}</ul></div>` : ''}${li(c.keep) ? `<div class="wk-rwcf-g kp"><em>会保留</em><ul>${li(c.keep)}</ul></div>` : ''}${c.note ? `<div class="wk-rwcf-n">${c.note}</div>` : ''}${opts.map(o => `<label class="wk-rwcf-o"><input type="checkbox" data-o="${esc(o.id)}"${o.on ? ' checked' : ''}><span>${o.t || esc(o.id)}${o.d ? `<small>${o.d}</small>` : ''}</span></label>`).join('')}</div>`};
};
const rwAsk = async (head, c) => {
  const {opts, html} = cfHTML(head, c), vals = {};
  for (const o of opts) vals[o.id] = !!o.on;
  const had = new Set(Object.keys(WK.wins));
  const p = WK.msg('回溯', html, 'warn', ['回溯', '取消']);
  const id = Object.keys(WK.wins).find(k => !had.has(k)), w = id && WK.wins[id];
  if (w) {
    w.el.classList.add('wk-rwdlg'); w.el.style.width = Math.min(500, innerWidth - 16) + 'px';
    w.body.querySelectorAll('input[data-o]').forEach(i => { i.onchange = () => { vals[i.dataset.o] = i.checked; }; });
    WK._center && WK._center(w);
  }
  return (await p) === 0 ? vals : null;
};
const rwFinish = async (ctx, it) => {
  const s = S();
  delete s.vars.__beforeEnd; delete s.vars.__endShown; s.phase = 'desk';
  try { WK._mailSync && WK._mailSync(); } catch (e) { console.error('[WinKit]', e); }
  if (typeof RWD.before === 'function') { try { await RWD.before(WK, api, ctx); } catch (e) { console.error('[WinKit] rewind.before', e); } }
  WK.save(1);
  await WK._reDesk();
  if (typeof RWD.after === 'function') { try { await RWD.after(WK, ctx); } catch (e) { console.error('[WinKit] rewind.after', e); } }
  if (it && typeof it.after === 'function') { try { await it.after(WK, ctx); } catch (e) { console.error('[WinKit] rewind item.after', e); } }
  WK.save(1); WK.runWhen && WK.runWhen(); WK.changed();
  rwNote = rwToasts.length ? rwToasts.join(' ') : ctx.kind === 'point' ? `已回到「${ctx.t}」。` : `已回溯：${ctx.t}。`;
  rwToasts = [];
  if (ctx.show !== false) {
    try { WK.apps.blueprint(); if (winView && winView.rw) winView.rw(true); } catch (e) { console.error('[WinKit]', e); }
    WK.balloon(P.opts.title || '剧情蓝图', esc(rwNote), 6000, () => WK.apps.blueprint(), 'info');
  }
  WK.emit('rewind', ctx);
};
/* 执行一个重置项。o.confirm === false 跳过确认框（测试 / 调试用），o.opts 是勾选项的值，o.force 无视解锁条件，o.show === false 不重新打开蓝图 */
const runItem = async (id, o = {}) => {
  const it = RWD.items.find(x => x && x.id === id);
  if (!it || typeof it.run !== 'function' || rwBusy || !WK.deskReady || !WK.deskReady()) return false;
  if (!o.force && !rwUnlocked()) return false;
  let opts = o.opts || {};
  if (o.confirm !== false) {
    let c = it.confirm; if (typeof c === 'function') { try { c = c(S(), WK); } catch (e) { c = ''; } }
    if (c == null || c === '') c = {text: esc(it.d || '确定要回溯吗？')};
    const r = await rwAsk(it.t || String(it.id), c); if (!r) return false; opts = Object.assign({}, r, o.opts || {});
  }
  if (rwBusy) return false; rwBusy = true;
  const ctx = {kind: 'item', id: it.id, t: it.t || String(it.id), opts, show: o.show};
  try {
    const before = liveMap(); rwToasts = [];
    try { await it.run(WK, api, opts); } catch (e) { console.error('[WinKit] 回溯重置项 ' + it.id, e); }
    markRw(before, null, it.nodes);
    await rwFinish(ctx, it);
  } finally { rwBusy = false; }
  return true;
};
/* 回到一个存档点。它之后留的存档点一并丢弃（那是被放弃的那条线上的）。 */
const restorePoint = async (id, o = {}) => {
  const pt = rwPts().find(p => p.id === id);
  if (!pt || rwBusy || !WK.deskReady || !WK.deskReady()) return false;
  if (!o.force && !rwUnlocked()) return false;
  if (o.confirm !== false) {
    let c = RWD.pointConfirm; if (typeof c === 'function') { try { c = c(pt, WK); } catch (e) { c = null; } }
    c = Object.assign({clear: ['那一刻之后这一局里发生的事', '那一刻之后留下的存档点'], keep: ['查到的东西：证据夹、读过的内容、提示记录', '打出过的结局和蓝图上的记录', '已经打开的锁']}, c || {});
    const tm = ptClock(pt);
    const r = await rwAsk(`回到「${pt.t}」${tm ? '（' + tm + '）' : ''}`, c); if (!r) return false;
  }
  if (rwBusy) return false; rwBusy = true;
  const ctx = {kind: 'point', id: pt.id, t: pt.t, show: o.show};
  try {
    rwToasts = [];
    const n = merged(pt);
    n.vars.__rwPts = rwPts().filter(p => p.q <= pt.q);
    WK.S = n;
    markRw(null, (pt.s || {}).tr);
    await rwFinish(ctx, null);
  } finally { rwBusy = false; }
  return true;
};
/* 结局画面上“回到这之前”以后：比那张快照更晚的存档点属于被放弃的那条线，丢掉 */
WK.on('back', () => { const v = S().vars; if (!Array.isArray(v.__rwPts)) return; const q = v.__rwSeq || 0; v.__rwPts = v.__rwPts.filter(p => p.q <= q); });

/* ---------------- 剧情图查看器（开发用） ---------------- */
const CSS = `
.wkp{position:fixed;inset:0;z-index:2147483000;background:#12151b;color:#d7dce4;font:13px/1.5 "Noto Sans SC","Microsoft YaHei",system-ui,sans-serif;display:grid;grid-template-rows:auto 1fr;text-align:left}
.wkp *{box-sizing:border-box}
.wkp-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px 14px;background:#1a1f28;border-bottom:1px solid #2b3240}
.wkp-top b{font-size:15px;color:#fff;font-weight:700}.wkp-top .sp{flex:1}
.wkp-top .st{color:#93a0b4;font-size:12px}
.wkp button{font:inherit;color:#d7dce4;background:#262d3a;border:1px solid #394355;border-radius:4px;padding:4px 11px;cursor:pointer}
.wkp button:hover,.wkp button:focus-visible{background:#313b4d;border-color:#5b6b88;outline:none}
.wkp button.on{background:#2a4a7c;border-color:#4f7fd0;color:#fff}
.wkp-warn{background:#4a3414;color:#ffd58a;padding:2px 9px;border-radius:3px;font-size:12px}
.wkp-main{display:grid;grid-template-columns:1fr 360px;min-height:0}
.wkp-cv{overflow:auto;position:relative;cursor:grab;background:radial-gradient(circle,#232a36 1px,transparent 1.4px) 0 0/22px 22px}
.wkp-cv.drag{cursor:grabbing;user-select:none}
.wkp-in{position:relative;transform-origin:0 0}
.wkp-in svg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.wkp-e{fill:none;stroke:#465066;stroke-width:1.6}.wkp-e.any{stroke-dasharray:5 4}.wkp-e.done{stroke:#3f9d68}.wkp-e.hl{stroke:#f1c453;stroke-width:2.4}
.wkp-n{position:absolute;width:176px;height:50px;border-radius:6px;background:#222935;border:1.5px solid #3b4558;padding:5px 9px 5px 12px;cursor:pointer;overflow:hidden;color:#b9c2d0}
.wkp-n::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#5d6b82}
.wkp-n .t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;font-size:13px}
.wkp-n .k{display:flex;gap:6px;font-size:11px;color:#8792a6;white-space:nowrap}
.wkp-n.k-lock::before{background:#d9a441}.wkp-n.k-ending::before{background:#c7586a}.wkp-n.k-event::before{background:#8f6fd6}.wkp-n.k-start::before{background:#4f8fe0}.wkp-n.k-gate::before{background:#d9793f}
.wkp-n.k-ending{border-radius:25px;padding-left:20px}
.wkp-n.s-done{background:#1c3329;border-color:#3f9d68;color:#d8f3e3}.wkp-n.s-open{background:#3a2f17;border-color:#d9a441;color:#ffeec4}
.wkp-n.s-locked{opacity:.72}.wkp-n.opt{border-style:dashed}
.wkp-n.sel{box-shadow:0 0 0 2px #f1c453}.wkp-n.bad{box-shadow:0 0 0 2px #e25563}.wkp-n.bad.sel{box-shadow:0 0 0 2px #f1c453,0 0 0 4px #e25563}
.wkp-n .x{position:absolute;right:6px;top:4px;font-size:11px}
.wkp-side{border-left:1px solid #2b3240;background:#171b23;overflow:auto;padding:12px 14px}
.wkp-side h3{margin:0 0 2px;font-size:16px;color:#fff}.wkp-side h4{margin:14px 0 4px;font-size:12px;color:#8792a6;font-weight:400;letter-spacing:.08em}
.wkp-side p{margin:3px 0}.wkp-side code{background:#232a36;padding:1px 5px;border-radius:3px;font:12px Consolas,Menlo,monospace;color:#c9d6ea;word-break:break-all}
.wkp-side a{color:#7fb0ff;cursor:pointer;text-decoration:underline}
.wkp-side ul{margin:2px 0;padding-left:18px}.wkp-tag{display:inline-block;padding:0 7px;border-radius:9px;font-size:11px;background:#2a3140;color:#aeb9cb;margin-right:5px}
.wkp-tag.done{background:#1f4a34;color:#8fe0b1}.wkp-tag.open{background:#5a4514;color:#ffd98a}
.wkp-iss{border-left:3px solid #5d6b82;background:#1d222c;padding:5px 9px;margin:5px 0;border-radius:0 4px 4px 0;font-size:12.5px}
.wkp-iss.error{border-color:#e25563}.wkp-iss.warn{border-color:#d9a441}.wkp-iss.info{border-color:#4f8fe0}
.wkp-iss b{font-weight:700;margin-right:6px}.wkp-iss.error b{color:#ff8b96}.wkp-iss.warn b{color:#ffd58a}.wkp-iss.info b{color:#9cc4ff}
.wkp-iss[data-node]{cursor:pointer}.wkp-iss small{color:#77839a;display:block}
.wkp-sp{background:#000;color:#000;border-radius:3px;padding:0 5px;cursor:pointer}.wkp-sp.show{background:#232a36;color:#ffe9a8}
.wkp-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;color:#8792a6;margin-top:6px}.wkp-leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}
@media (max-width:860px){.wkp-main{grid-template-columns:1fr;grid-template-rows:55% 45%}.wkp-side{border-left:0;border-top:1px solid #2b3240}}
.wkp.inwin{position:relative;inset:auto;z-index:auto;height:100%;width:100%}
.wkp.inwin .wkp-main{grid-template-columns:1fr 290px}
.wkp.masked .dev,.wkp:not(.inwin) .win,.wkp.inwin .ovl,.wkp.masked .unl{display:none}
.wkp-n.mask{color:#6f7b90}.wkp-n.mask .t{letter-spacing:.3em;font-weight:400}.wkp-n.mask::before{background:#3b4558}
.wkp-n.mask.s-open{color:#e6c877;border-style:solid}
.wkp-n .ek{color:#f08a9a;font-weight:700}.wkp-n.mask.k-ending::before{background:#c7586a}.wkp-n.mask.k-ending{border-color:#6b3540}.wkp-n.mask.k-ending.s-open{border-color:#d9a441}
.wkp-pg{display:flex;align-items:center;gap:10px;min-width:0}.wkp-pg .bar{width:150px;height:9px;border-radius:5px;background:#262d3a;overflow:hidden;border:1px solid #394355}.wkp-pg .bar i{display:block;height:100%;background:linear-gradient(90deg,#2f8f5b,#6fd39a);transition:width .6s}
.wkp-pg .ends{letter-spacing:3px;color:#4a5468;font-size:15px}.wkp-pg .ends b{color:#f1c453;font-weight:400}
.wkp-n .tm{position:absolute;right:8px;bottom:4px;font-size:10.5px;color:#6fae8a}
.wkp-n.mask.s-open{animation:wkp-pulse 2.2s ease-in-out infinite}
@keyframes wkp-pulse{0%,100%{box-shadow:0 0 0 0 rgba(241,196,83,0)}50%{box-shadow:0 0 0 5px rgba(241,196,83,.22)}}
@media (prefers-reduced-motion:reduce){.wkp-n.mask.s-open{animation:none}}
.wkp-card{border:1px solid #2f3848;background:#1d222c;border-radius:6px;padding:8px 10px;margin:6px 0;cursor:pointer;display:flex;gap:9px;align-items:baseline}
.wkp-card:hover{border-color:#5b6b88}.wkp-card.open{border-color:#7a6220;background:#2a2414}.wkp-card em{font-style:normal;color:#77839a;font-size:11.5px;white-space:nowrap;min-width:54px}
.wkp-card span{flex:1;min-width:0}.wkp-card small{display:block;color:#8792a6}
.wkp-hint{border-left:3px solid #d9a441;background:#2a2414;color:#ffeec4;padding:6px 10px;margin:6px 0;border-radius:0 4px 4px 0}
.wkp-hint b{color:#d9a441;margin-right:7px}.wkp-hint.h1{border-color:#e08a3c}.wkp-hint.h2{border-color:#e2604a}
.wkp-back{color:#7fb0ff;cursor:pointer;font-size:12px;display:inline-block;margin-bottom:8px}
.wkp [hidden]{display:none!important}
.wkp-main{position:relative}
.wkp-n.rw{background:#1b2a33;border-color:#4f8ea3;border-style:dashed;color:#cfe3ec;opacity:1}
.wkp-n.rw.s-open{border-color:#d9a441}
.wkp-n.rw .x{color:#7cc4dc}.wkp-n.rw .tm{display:none}.wkp-n .rwk{color:#7cc4dc}
.wkp-tag.rw{background:#1d3d4a;color:#8fd3ea}
.wkp-card.rw{border-style:dashed;border-color:#3d6a7a}
.wkp-rw{position:absolute;inset:0;z-index:5;background:#141820;overflow:auto;padding:14px 18px 22px;container-type:inline-size}
.wkp-rwh{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #2b3240}
.wkp-rwh h3{margin:0;font-size:17px;color:#fff}.wkp-rwh p{margin:0;color:#93a0b4;font-size:12.5px;flex:1;min-width:220px}
.wkp-rwh .wkp-back{margin:0}
.wkp-rwnote{border-left:3px solid #4f8ea3;background:#182830;color:#cfe9f3;padding:7px 11px;border-radius:0 4px 4px 0;margin:0 0 12px}
.wkp-rwlock{max-width:460px;margin:9% auto 0;text-align:center;color:#aab4c4;font-size:14px;line-height:1.9}
.wkp-rwlock i{display:block;font-style:normal;font-size:30px;color:#4f5b70;margin-bottom:8px}
.wkp-rwg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 22px;align-items:start}
.wkp-rwg.one{grid-template-columns:minmax(0,640px)}
.wkp-rwg h4{margin:4px 0 6px;font-size:12px;color:#8792a6;font-weight:400;letter-spacing:.08em}
.wkp-rwg h4 small{letter-spacing:0;color:#667289;margin-left:8px;font-size:11.5px}
.wkp-rwc{display:flex;gap:12px;align-items:center;border:1px solid #2f3848;background:#1d222c;border-radius:6px;padding:9px 10px 9px 12px;margin:0 0 7px}
.wkp-rwc:hover{border-color:#46526a}
.wkp-rwc .m{flex:1;min-width:0}.wkp-rwc b{display:block;color:#eef2f8;font-size:13.5px}
.wkp-rwc p{margin:1px 0 0;color:#a3aec0;font-size:12.5px}
.wkp-rwc small{display:block;color:#7cc4dc;font-size:11.5px;margin-top:2px}
.wkp-rwc.pt small{color:#8792a6}.wkp-rwc.pt small em{font-style:normal;color:#e6c877;margin-right:8px;font-variant-numeric:tabular-nums}
.wkp-rwc button{flex:none;white-space:nowrap}
.wkp-rwe{color:#77839a;border:1px dashed #2f3848;border-radius:6px;padding:12px;font-size:12.5px}
@container (max-width:660px){.wkp-rwg{grid-template-columns:minmax(0,1fr)}}
.wkp-rid{margin-top:18px;color:#5f6b80;font-size:12px;font-style:italic;letter-spacing:.12em}
.wk-setup{position:fixed;inset:0;z-index:2147483200;background:#0000a8;color:#fff;font:16px/1.5 "Courier New",Consolas,monospace;display:grid;grid-template-rows:auto 1fr auto;padding:1.5vh 2vw;outline:none;user-select:none}
.wk-setup .hd{text-align:center;border-bottom:3px double #fff;padding-bottom:6px}
.wk-setup .bd{border:3px double #fff;border-top:0;border-bottom:0;padding:16px 3vw;overflow:auto}
.wk-setup .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px 4vw;color:#ffff55}
.wk-setup .g1{display:grid;gap:4px;max-width:640px}
.wk-setup .it{cursor:pointer;padding:1px 6px}.wk-setup .it.on{background:#a80000;color:#fff}
.wk-setup .row{display:flex;justify-content:space-between;gap:20px;padding:1px 6px}.wk-setup .row b{color:#ffff55;font-weight:400}.wk-setup .row.on b{color:#fff}
.wk-setup .hp{margin-top:18px;color:#a8a8a8}
.wk-setup .ft{border-top:3px double #fff;padding-top:6px;display:flex;gap:6px 28px;flex-wrap:wrap;justify-content:center}.wk-setup .ft [data-k]{cursor:pointer}
.wk-board{padding:12px 14px;font-size:13px;overflow:auto;height:100%;background:#f4f1e6;color:#2b2620}
.wk-board h4{margin:12px 0 4px;font-size:12px;color:#7a6f5a;font-weight:400;border-bottom:1px solid #d8d0bc}
.wk-board .i{padding:3px 0 3px 20px;position:relative}.wk-board .i::before{content:"✓";position:absolute;left:2px;color:#3d7a4a}
.wk-board .q{padding:3px 0 3px 20px;position:relative;color:#8a7f69}.wk-board .q::before{content:"？";position:absolute;left:0;color:#b08a3c}
.wk-board .sum{color:#6d634f;margin-bottom:6px}`;
const NW = 176, NH = 50, GX = 236, GY = 66, PAD = 30;
const ensureCSS = () => { if (!$('#wkp-css')) { const st = h('style'); st.id = 'wkp-css'; st.textContent = CSS; document.head.appendChild(st); } };
let view = null, winView = null;
const viewRefresh = () => { if (view && view.draw) view.draw(); if (winView && winView.draw) winView.draw(); };
const allOpen = () => !!(S().set && S().set.plotAll);
const fmtClock = ms => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') + "'" : m + "'" + String(s % 60).padStart(2, '0'); };
const fmtDur = ms => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分' : m + ' 分 ' + (s % 60) + ' 秒'; };

/* 结局节点怎么回放：节点自己的 play(WK)，否则到 GAME.replay 里按结局 id 找 */
const endId = n => { for (const c of n.done) if (typeof c === 'string' && condParse(c).type === 'end') return condParse(c).arg; return n.id; };
const plays = n => {
  if (!n || n.kind !== 'ending') return [];
  if (typeof n.play === 'function') return [{t: '播放结局', fn: () => n.play(WK)}];
  if (Array.isArray(n.play)) return n.play.filter(x => x && typeof x.fn === 'function').map(x => ({t: '播放结局' + (x.t ? '：' + x.t : ''), fn: () => x.fn(WK)}));
  let L = []; try { const g = G().replay; L = (typeof g === 'function' ? g(S(), WK) : g) || []; } catch (e) {}
  return L.filter(x => x.id === endId(n) && typeof x.play === 'function').map(x => ({t: '播放结局' + (x.sub ? '：' + x.sub : ''), fn: x.play}));
};
const playBtns = n => { const L = plays(n); return L.length ? `<h4>回放</h4><p>${L.map((x, i) => `<button class="b-play" data-i="${i}">▶ ${esc(x.t)}</button>`).join(' ')}</p><p style="color:#77839a;font-size:12px">只是重看，不会改动进度。</p>` : ''; };
const layout = () => {
  const {list, map} = build(), layers = [];
  for (const n of list) (layers[n.layer] = layers[n.layer] || []).push(n);
  for (let i = 0; i < layers.length; i++) layers[i] = layers[i] || [];
  const pos = {};
  layers.forEach(L => L.forEach((n, i) => { pos[n.id] = i; }));
  const bary = (n, ids) => { const v = ids.filter(p => pos[p] != null).map(p => pos[p]); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : pos[n.id]; };
  for (let it = 0; it < 4; it++) {
    for (let l = 1; l < layers.length; l++) { layers[l].sort((a, b) => bary(a, a.needs.concat(a.any)) - bary(b, b.needs.concat(b.any)) || a.i - b.i); layers[l].forEach((n, i) => { pos[n.id] = i; }); }
    for (let l = layers.length - 2; l >= 0; l--) { layers[l].sort((a, b) => bary(a, a.kids) - bary(b, b.kids) || a.i - b.i); layers[l].forEach((n, i) => { pos[n.id] = i; }); }
  }
  const maxRows = Math.max(1, ...layers.map(L => L.length)), xy = {};
  layers.forEach((L, l) => { const off = (maxRows - L.length) * GY / 2; L.forEach((n, i) => { xy[n.id] = {x: PAD + l * GX, y: PAD + off + i * GY}; }); });
  return {xy, w: PAD * 2 + Math.max(1, layers.length) * GX - (GX - NW), h: PAD * 2 + maxRows * GY - (GY - NH)};
};

const openView = (o = {}) => {
  const inwin = !!o.host, masked = () => inwin && !allOpen();
  if (!inwin && view) { view.el.remove(); view = null; }
  ensureCSS();
  const el = h('div', 'wkp' + (inwin ? ' inwin' : '')); if (!inwin) { el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '剧情图'); }
  el.innerHTML = `<div class="wkp-top"><b class="ovl">剧情图</b><span class="wkp-warn dev">含全部剧透</span><span class="wkp-pg win"></span><span class="st"></span><span class="sp"></span><button class="b-chk dev">自检</button><button class="b-iss dev">问题列表</button><button class="b-rw win" hidden title="回到之前的时刻重新选择">回溯…</button><button class="b-zo" title="缩小">－</button><button class="b-zi" title="放大">＋</button><button class="b-json dev">复制 JSON</button><button class="b-lock win unl" title="重新把没查到的部分遮起来">重新遮住</button><button class="b-x ovl">关闭</button></div><div class="wkp-main"><div class="wkp-cv"><div class="wkp-in"></div></div><div class="wkp-side"></div><div class="wkp-rw" hidden></div></div>`;
  (o.host || document.body).appendChild(el);
  const pgEl = el.querySelector('.wkp-pg'), cv = el.querySelector('.wkp-cv'), inn = el.querySelector('.wkp-in'), side = el.querySelector('.wkp-side'), stEl = el.querySelector('.st');
  const rwEl = el.querySelector('.wkp-rw'), rwBtn = el.querySelector('.b-rw');
  let sel = o.node || null, zoom = 1, showIss = !sel, rwOn = false;
  /* 回溯面板：盖在图上面（不另开窗口）。两块：重置项（游戏声明的）和存档点（框架管的快照）。 */
  const drawRw = () => {
    if (!inwin) return;
    const av = rwAvail(); rwBtn.hidden = !av; if (!av) rwOn = false;
    rwBtn.classList.toggle('on', rwOn); rwEl.hidden = !rwOn;
    if (!rwOn) return;
    const keepTop = rwEl.scrollTop;
    const head = `<div class="wkp-rwh"><a class="wkp-back" data-rwx="1">‹ 返回蓝图</a><h3>回溯</h3>`;
    if (!rwUnlocked()) { rwEl.innerHTML = head + `</div><div class="wkp-rwlock"><i>↺</i>${esc(RWD.lockedText || '打出过一个结局以后，这里可以回到之前的时刻重新选择。')}</div>`; return; }
    const items = rwItems(), pts = rwPts().slice().sort((a, b) => b.q - a.q), showPts = !!RWD.points;
    const stOf = it => { if (typeof it.state !== 'function') return it.state ? String(it.state) : ''; try { return String(it.state(S(), WK) || ''); } catch (e) { return ''; } };
    const itemsHTML = items.map(it => { const st = stOf(it); return `<div class="wkp-rwc"><div class="m"><b>${esc(it.t || String(it.id))}</b>${it.d ? `<p>${esc(it.d)}</p>` : ''}${st ? `<small>现在：${esc(st)}</small>` : ''}</div><button class="b-rwi" data-rw="${esc(String(it.id))}">回溯</button></div>`; }).join('');
    const ptsHTML = pts.map(pt => { const tm = ptClock(pt), sm = ptSummary(pt); return `<div class="wkp-rwc pt"><div class="m"><b>${esc(pt.t)}</b><small>${tm ? `<em>${esc(tm)}</em>` : ''}${esc(sm)}</small></div><button class="b-rwp" data-pt="${esc(pt.id)}">回到这里</button></div>`; }).join('');
    rwEl.innerHTML = head + `<p>${esc(RWD.intro || '只会让这一局的状态回去。查到的东西、打出过的结局都留着。')}</p></div>${rwNote ? `<div class="wkp-rwnote">${esc(rwNote)}</div>` : ''}<div class="wkp-rwg${items.length && showPts ? '' : ' one'}">${items.length ? `<section><h4>重置项<small>只动其中一块，别的不碰</small></h4>${itemsHTML}</section>` : ''}${showPts ? `<section><h4>存档点<small>关键时刻自动留下，最新的在上面</small></h4>${ptsHTML || '<div class="wkp-rwe">还没有存档点。接着玩下去，到了关键时刻会自动留下。</div>'}</section>` : ''}${!items.length && !showPts ? '<div class="wkp-rwe">眼下没有可以回溯的东西。</div>' : ''}</div>`;
    rwEl.scrollTop = keepTop;
  };
  const setZoom = z => { zoom = Math.max(.4, Math.min(1.6, z)); inn.style.transform = `scale(${zoom})`; };
  const draw = () => {
    const {list, map} = build(), {xy, w, h: hh} = layout();
    const mk = masked(); el.classList.toggle('masked', mk);
    const bad = {}; if (lastReport && !mk) for (const x of lastReport.issues) if (x.node && x.lv !== 'info') bad[x.node] = x.lv;
    const stt = {}, ag = {}; for (const n of list) { stt[n.id] = status(n.id); ag[n.id] = again(n.id); }
    let svg = `<svg width="${w}" height="${hh}">`;
    for (const n of list) for (const [ps, cls] of [[n.needs, ''], [n.any, ' any']]) for (const p of ps) {
      if (!map[p]) continue;
      const a = xy[p], b = xy[n.id], x1 = a.x + NW, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2, dx = Math.max(30, (x2 - x1) / 2);
      svg += `<path class="wkp-e${cls}${stt[p] === 'done' && stt[n.id] === 'done' ? ' done' : ''}${sel && (p === sel || n.id === sel) ? ' hl' : ''}" d="M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}"/>`;
    }
    svg += '</svg>';
    inn.style.width = w + 'px'; inn.style.height = hh + 'px';
    inn.innerHTML = svg + list.map(n => mk && stt[n.id] !== 'done' && !ag[n.id] ? `<div class="wkp-n mask s-${stt[n.id]}${n.kind === 'ending' ? ' k-ending' : ''}${n.id === sel ? ' sel' : ''}" data-id="${esc(n.id)}" style="left:${xy[n.id].x}px;top:${xy[n.id].y}px" tabindex="0"${n.kind === 'ending' ? ' title="结局"' : ''}><span class="t">？？？</span><span class="k">${n.kind === 'ending' ? '<span class="ek">★ 结局</span>' : ''}<span>${stt[n.id] === 'open' ? '现在能查' : ''}</span></span></div>` : `<div class="wkp-n k-${n.kind} s-${stt[n.id]}${ag[n.id] ? ' rw' : ''}${n.optional ? ' opt' : ''}${n.id === sel ? ' sel' : ''}${bad[n.id] ? ' bad' : ''}" data-id="${esc(n.id)}" style="left:${xy[n.id].x}px;top:${xy[n.id].y}px" tabindex="0" title="${esc(n.title)}${ag[n.id] ? '（做到过，已回溯）' : ''}"><span class="t">${esc(n.title)}</span><span class="k"><span${n.kind === 'ending' ? ' class="ek"' : ''}>${n.kind === 'ending' ? '★ ' : ''}${KINDS[n.kind]}${n.optional ? '·支线' : ''}</span>${ag[n.id] ? '<span class="rwk">已回溯</span>' : n.group ? `<span>${esc(n.group)}</span>` : ''}</span><span class="x">${ag[n.id] ? '↺' : stt[n.id] === 'done' ? '✓' : stt[n.id] === 'open' ? '●' : ''}</span>${inwin && rec()[n.id] != null ? `<span class="tm">${fmtClock(rec()[n.id])}</span>` : ''}</div>`).join('');
    const pr = progress();
    if (inwin) { const body = list.filter(n => n.kind !== 'ending'), dn = body.filter(n => stt[n.id] === 'done' || ag[n.id]).length, es = list.filter(n => n.kind === 'ending'); pgEl.innerHTML = list.length ? `<span>已查清 ${dn} / ${body.length}</span><span class="bar"><i style="width:${body.length ? Math.round(dn / body.length * 100) : 0}%"></i></span>${es.length ? `<span class="ends" title="结局">${es.map(n => stt[n.id] === 'done' ? '<b>★</b>' : '☆').join('')}</span>` : ''}` : ''; }
    if (mk) stEl.textContent = list.length ? `已玩 ${fmtDur(playAll())}` : '这里什么也没有。';
    else stEl.textContent = list.length ? `主线 ${pr.done}/${pr.total} 步　已达成结局 ${pr.endings.length}/${list.filter(n => n.kind === 'ending').length}　已玩 ${fmtDur(playAll())}${lastReport ? `　自检：${lastReport.errors} 错 ${lastReport.warnings} 警` : ''}` : '这款游戏还没有写剧情蓝图（WK.defPlot）';
    drawSide(); drawRw();
  };
  const issHTML = x => `<div class="wkp-iss ${x.lv}"${x.node ? ` data-node="${esc(x.node)}"` : ''}><b>${LV[x.lv]}</b>${esc(x.msg)}<small>${esc(x.code)}</small></div>`;
  const drawSide = () => {
    const {map} = build(), n = sel && map[sel];
    const NUMS = ['一', '二', '三', '四', '五', '六'];
    const hintBox = n => {
      if (!n.hint.length) return '<h4>提示</h4><p style="color:#77839a">这一处没有提示，得靠自己。</p>';
      const k = Math.min(n.hint.length, (S().hint || {})['plot:' + n.id] || 0);
      return `<h4>提示（${k} / ${n.hint.length}）</h4>${n.hint.slice(0, k).map((t, i) => `<div class="wkp-hint h${Math.min(i, 2)}"><b>${NUMS[i] || i + 1}</b>${t}</div>`).join('')}${k < n.hint.length ? `<p><button class="b-hint">${k ? '再具体一点' : '给我一点提示'}</button></p>` : '<p style="color:#77839a;font-size:12px">提示就这么多了。</p>'}`;
    };
    if (masked()) {
      const RID = '<p class="wkp-rid">听说这台机器的主板里，还留着一个开关。</p>';
      const st = n ? status(n.id) : null, {list} = build(), r = rec();
      const BACK = '<a class="wkp-back" data-home="1">‹ 返回总览</a>', ETAG = x => x.kind === 'ending' ? '<span class="wkp-tag" style="background:#4a2630;color:#f5a3b0">★ 结局</span>' : '';
      if (!n) {
        const opens = list.filter(x => status(x.id) === 'open'), rws = list.filter(x => again(x.id));
        const dones = list.filter(x => isDone(x.id) || again(x.id)).sort((a, b) => (r[a.id] == null ? -1 : r[a.id]) - (r[b.id] == null ? -1 : r[b.id]) || a.i - b.i);
        side.innerHTML = `<h3>剧情蓝图</h3><p>查到哪里，这张图就亮到哪里。没查到的地方只有一个问号。</p>
          <h4>现在能查的（${opens.length}）</h4>${opens.map((x, i) => `<div class="wkp-card open" data-go="${esc(x.id)}"><em>${x.kind === 'ending' ? '★ 结局' : again(x.id) ? '↺ 重做' : '线索 ' + (i + 1)}</em><span>${again(x.id) ? esc(x.title) : '？？？'}<small>${x.hint.length ? `有 ${x.hint.length} 条提示${(S().hint || {})['plot:' + x.id] ? '，看过 ' + Math.min(x.hint.length, S().hint['plot:' + x.id]) + ' 条' : ''}` : '没有提示'}</small></span></div>`).join('') || '<p style="color:#77839a">眼下没有新的路。</p>'}
          <h4>调查记录（${dones.length}）</h4>${dones.slice().reverse().map(x => `<div class="wkp-card${again(x.id) ? ' rw' : ''}" data-go="${esc(x.id)}"><em>${r[x.id] != null ? fmtClock(r[x.id]) : '—'}</em><span>${esc(x.title)}${again(x.id) ? ' <span class="wkp-tag rw">↺ 已回溯</span>' : ''}${x.pub ? `<small>${esc(x.pub)}</small>` : ''}</span></div>`).join('') || '<p style="color:#77839a">还什么都没查到。</p>'}
          <h4>图例</h4><div class="wkp-leg"><span><i style="background:#3f9d68"></i>已经查清</span><span><i style="background:#d9a441"></i>现在能查</span><span><i style="background:#3b4558"></i>还够不着</span>${rws.length ? '<span><i style="background:#1b2a33;outline:1px dashed #4f8ea3"></i>↺ 做到过，已回溯</span>' : ''}<span>★ 结局</span></div>${RID}`;
        return;
      }
      const lk = id => map[id] ? (isDone(id) || again(id) ? `<a data-go="${esc(id)}">${esc(map[id].title)}</a>${again(id) ? ' <span class="wkp-tag rw">↺ 已回溯</span>' : ''}` : `<a data-go="${esc(id)}">？？？</a>${map[id].kind === 'ending' ? ' <span class="wkp-tag" style="background:#4a2630;color:#f5a3b0">★ 结局</span>' : ''}${status(id) === 'open' ? ' <span class="wkp-tag open">现在能查</span>' : ''}`) : '';
      const body = n => `${n.group ? `<p style="color:#8792a6">${esc(n.group)}</p>` : ''}${n.pub ? `<p>${esc(n.pub)}</p>` : ''}${n.where ? `<h4>在哪</h4><p>${esc(n.where)}</p>` : ''}${n.answer ? `<h4>答案（点一下显示）</h4><p><span class="wkp-sp">${esc(n.answer)}</span></p>` : ''}${n.needs.concat(n.any).length ? `<h4>从哪来</h4><ul>${n.needs.concat(n.any).map(p => `<li>${lk(p)}</li>`).join('')}</ul>` : ''}${n.kids.length ? `<h4>通向</h4><ul>${n.kids.map(p => `<li>${lk(p)}</li>`).join('')}</ul>` : ''}`;
      if (again(n.id)) { const at = r[n.id]; side.innerHTML = `${BACK}<h3>${esc(n.title)}</h3><p><span class="wkp-tag">${KINDS[n.kind]}</span><span class="wkp-tag rw">↺ 做到过，已回溯</span>${st === 'open' ? '<span class="wkp-tag open">现在能做</span>' : ''}${at != null ? `<span class="wkp-tag">第 ${fmtDur(at)}</span>` : ''}</p><p style="color:#9fc6d4">这一步之前做到过。回溯以后它又回到了没做的状态${st === 'open' ? '，现在可以重新做，也可以换一种做法。' : '；它前面还有要重新做的步骤。'}</p>${body(n)}${st === 'open' ? hintBox(n) : ''}`; return; }
      if (st === 'locked') { side.innerHTML = `${BACK}<h3>？？？</h3><p>${ETAG(n)}<span class="wkp-tag">还够不着</span></p><p>${n.kind === 'ending' ? '这是一个结局。' : ''}它前面还有没查清的地方。先把亮着的问号解开。</p>`; return; }
      if (st === 'open') { side.innerHTML = `${BACK}<h3>？？？</h3><p>${ETAG(n)}<span class="wkp-tag open">现在能查</span></p><p>${n.kind === 'ending' ? '这是一个结局。前面的路已经通了，现在就能走到。' : '前面的路已经通了，这一处现在就能查。'}</p>${hintBox(n)}`; return; }
      const at = r[n.id];
      side.innerHTML = `${BACK}<h3>${esc(n.title)}</h3><p><span class="wkp-tag">${KINDS[n.kind]}</span><span class="wkp-tag done">已经查清</span>${at != null ? `<span class="wkp-tag">第 ${fmtDur(at)}</span>` : ''}</p>${body(n)}${playBtns(n)}`;
      return;
    }
    if (!n || showIss) {
      side.innerHTML = `<h3>自检结果</h3>${lastReport ? `<p>${lastReport.errors} 个错误，${lastReport.warnings} 个警告，${lastReport.infos} 条提示</p>${lastReport.issues.map(issHTML).join('') || '<p>没有发现问题。</p>'}` : '<p>还没运行。点上面的“自检”。</p>'}<h4>图例</h4><div class="wkp-leg"><span><i style="background:#3f9d68"></i>已完成</span><span><i style="background:#d9a441"></i>现在能做</span><span><i style="background:#3b4558"></i>还没解锁</span><span>虚线框 = 支线</span><span>↺ = 做到过、已回溯</span><span>虚线 = 满足其一</span><span>红圈 = 自检有问题</span></div><h4>怎么用</h4><p>点节点看详情；拖动画布平移；Esc 关闭。数据来自当前存档，所以能看到自己卡在哪一步、每一步花了多久。</p>`;
      return;
    }
    const st = status(n.id), at = rec()[n.id];
    const link = id => map[id] ? `<a data-go="${esc(id)}">${esc(map[id].title)}</a> <span class="wkp-tag ${status(id)}">${{done: '完成', open: '可做', locked: '未解锁'}[status(id)]}</span>` : `<code>${esc(id)}</code>（不存在）`;
    const own = lastReport ? lastReport.issues.filter(x => x.node === n.id) : [];
    side.innerHTML = `<h3>${esc(n.title)}</h3><p><span class="wkp-tag">${KINDS[n.kind]}</span>${n.optional ? '<span class="wkp-tag">支线</span>' : ''}<span class="wkp-tag ${st}">${{done: '已完成', open: '现在能做', locked: '还没解锁'}[st]}</span>${again(n.id) ? '<span class="wkp-tag rw">↺ 做到过，已回溯</span>' : ''}${at != null ? `<span class="wkp-tag">第 ${fmtDur(at)} 完成</span>` : ''}</p><p><code>${esc(n.id)}</code>${n.group ? '　' + esc(n.group) : ''}</p>
      ${own.map(issHTML).join('')}
      ${n.where ? `<h4>在哪</h4><p>${esc(n.where)}</p>` : ''}
      ${n.answer ? `<h4>答案</h4><p><span class="wkp-sp">${esc(n.answer)}</span></p>` : ''}
      ${n.clues.length ? `<h4>答案线索出处</h4><ul>${n.clues.map(c => `<li><code>${esc(String(c))}</code></li>`).join('')}</ul>` : ''}
      ${n.needs.length ? `<h4>前置（全部）</h4><ul>${n.needs.map(p => `<li>${link(p)}</li>`).join('')}</ul>` : ''}
      ${n.any.length ? `<h4>前置（满足 ${Math.min(n.anyN, n.any.length)} 个）</h4><ul>${n.any.map(p => `<li>${link(p)}</li>`).join('')}</ul>` : ''}
      ${n.kids.length ? `<h4>之后解锁</h4><ul>${n.kids.map(p => `<li>${link(p)}</li>`).join('')}</ul>` : ''}
      <h4>完成条件</h4>${n.done.length ? `<ul>${n.done.map(c => `<li>${condVal(c) ? '✓' : '✗'} <code>${esc(condText(c))}</code></li>`).join('')}</ul>` : '<p>（没写）</p>'}
      ${n.hint.length ? `<h4>提示</h4><ul>${n.hint.map(t => `<li>${esc(strip(t))}</li>`).join('')}</ul>` : ''}
      ${n.pub ? `<h4>玩家看到的说法</h4><p>${esc(n.pub)}</p>` : ''}
      ${n.note ? `<h4>备注</h4><p>${esc(n.note)}</p>` : ''}
      ${playBtns(n)}
      <h4>调试</h4><p><button class="b-jump">跳到这一步之前</button> <button class="b-jump2">连这一步也算做完</button></p><p style="color:#77839a;font-size:12px">会直接改当前存档：把它前面的步骤都标成已完成。</p>`;
  };
  el.addEventListener('click', async e => {
    const nd = e.target.closest('.wkp-n'); if (nd) { sel = nd.dataset.id; showIss = false; return draw(); }
    const go = e.target.closest('[data-go]'); if (go) { sel = go.dataset.go; showIss = false; draw(); const t = inn.querySelector('.wkp-n.sel'); t && t.scrollIntoView({block: 'center', inline: 'center'}); return; }
    const is = e.target.closest('.wkp-iss[data-node]'); if (is) { sel = is.dataset.node; showIss = false; draw(); const t = inn.querySelector('.wkp-n.sel'); t && t.scrollIntoView({block: 'center', inline: 'center'}); return; }
    const sp = e.target.closest('.wkp-sp'); if (sp) return sp.classList.toggle('show');
    if (e.target.closest('[data-home]')) { sel = null; return draw(); }
    if (e.target.closest('[data-rwx]')) { rwOn = false; rwNote = ''; return drawRw(); }
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('b-rw')) { rwOn = !rwOn; if (!rwOn) rwNote = ''; WK.sfx && WK.sfx.click && WK.sfx.click(); return drawRw(); }
    if (b.classList.contains('b-rwi')) { const it = RWD.items.find(x => x && String(x.id) === b.dataset.rw); if (it) runItem(it.id); return; }
    if (b.classList.contains('b-rwp')) { restorePoint(b.dataset.pt); return; }
    if (b.classList.contains('b-x')) return close();
    if (b.classList.contains('b-play')) { const x = plays(build().map[sel])[+b.dataset.i]; if (!x || el._playing) return; el._playing = 1; b.disabled = true; try { await x.fn(); } catch (err) { console.error(err); } el._playing = 0; b.disabled = false; return; }
    if (b.classList.contains('b-hint')) { const n = build().map[sel]; if (!n || status(n.id) !== 'open') return; const hs = S().hint = S().hint || {}; hs['plot:' + n.id] = Math.min(n.hint.length, (hs['plot:' + n.id] || 0) + 1); WK.save(); WK.sfx && WK.sfx.click && WK.sfx.click(); return drawSide(); }
    if (b.classList.contains('b-lock')) { S().set.plotAll = 0; WK.save(1); sel = null; return viewRefresh(); }
    if (b.classList.contains('b-chk')) { b.textContent = '检查中…'; await check(); b.textContent = '自检'; showIss = true; return draw(); }
    if (b.classList.contains('b-iss')) { showIss = true; return drawSide(); }
    if (b.classList.contains('b-zi')) return setZoom(zoom + .15);
    if (b.classList.contains('b-zo')) return setZoom(zoom - .15);
    if (b.classList.contains('b-json')) { const t = JSON.stringify(dump(), null, 1); try { await navigator.clipboard.writeText(t); b.textContent = '已复制'; } catch (x) { console.log(t); b.textContent = '已输出到控制台'; } setTimeout(() => { b.textContent = '复制 JSON'; }, 1500); return; }
    if (b.classList.contains('b-jump') || b.classList.contains('b-jump2')) {
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '再点一次确认（会改存档）'; return; }
      const r = jump(sel, {done: b.classList.contains('b-jump2')});
      draw(); if (r.skipped && r.skipped.length) side.insertAdjacentHTML('afterbegin', `<div class="wkp-iss warn"><b>注意</b>这些步骤的完成条件是函数、又没写 apply，没法模拟：${esc(r.skipped.join('、'))}</div>`);
    }
  });
  el.addEventListener('keydown', e => { if (e.key === 'Escape' && !inwin) { e.stopPropagation(); close(); } if (e.key === 'Enter' && e.target.classList.contains('wkp-n')) e.target.click(); });
  /* 拖动画布 */
  let dr = null;
  cv.addEventListener('pointerdown', e => { if (e.target.closest('.wkp-n')) return; dr = {x: e.clientX, y: e.clientY, l: cv.scrollLeft, t: cv.scrollTop}; cv.classList.add('drag'); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!dr) return; cv.scrollLeft = dr.l - (e.clientX - dr.x); cv.scrollTop = dr.t - (e.clientY - dr.y); });
  const up = () => { dr = null; cv.classList.remove('drag'); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const close = () => { el.remove(); if (inwin) winView = null; else view = null; };
  const v = {el, draw, close, rw: on => { rwOn = on == null ? !rwOn : !!on; if (!rwOn) rwNote = ''; drawRw(); return rwOn; }, rwOn: () => rwOn};
  if (inwin) winView = v; else view = v;
  draw(); if (!inwin) el.querySelector('.b-x').focus();
  if (!inwin && !lastReport && o.check !== false) check().then(() => { if (view) draw(); });
  return v;
};
WK.defApp('plot', () => openView());

/* ---------------- 系统程序“剧情蓝图”（给玩家）----------------
   默认只亮出已经做到的节点，其余只显示“？？？”占位；S.set.plotAll 为真时显示全部（在 BIOS 设置里打开，重新开始也保留）。 */
WK.IC.blueprint = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="5" width="26" height="22" rx="2" fill="#1f4f9a" stroke="#0d2f66"/><path d="M3 11h26M3 17h26M3 23h26M9 5v22M16 5v22M23 5v22" stroke="#3f74c6" stroke-width=".7"/><path d="M8 21h5l3-8h5l3-4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8" cy="21" r="2" fill="#ffd95a"/><circle cx="16" cy="13" r="2" fill="#fff"/><circle cx="24" cy="9" r="2" fill="#ff7a6b"/></svg>';
WK.defApp('blueprint', () => {
  const had = !!WK.wins.blueprint;
  const w = WK.win('blueprint', {title: P.opts.title || '剧情蓝图', icon: 'blueprint', w: 940, h: 580, minW: 520, minH: 360, cls: 'wk-bpwin'});
  if (had) return w;
  w.body.style.cssText = 'padding:0;overflow:hidden;background:#12151b';
  const v = openView({host: w.body});
  w._cleanup = () => v.close();
  return w;
});

/* ---------------- BIOS 设置（开机自检时按 Del 进入）----------------
   10-core.js 的 WK.boot 在自检阶段收到 Del（或点了屏幕上那行 Press DEL）就调用 WK.biosSetup()。
   里面大多是摆设；有蓝图的游戏会多出一项，打开后“剧情蓝图”显示全部内容（记在 S.set.plotAll，重新开始也保留）。
   游戏可以用 GAME.boot.setup = [{k:'名字', v:['Disabled','Enabled'], get:()=>0|1, set:i=>{}}] 再加自己的项。 */
WK.biosSetup = () => new Promise(res => {
  ensureCSS();
  const el = h('div', 'wk-setup'); el.tabIndex = 0;
  const ED = ['Disabled', 'Enabled'];
  const deco = (k, v, i) => { let cur = i; return {k, v, get: () => cur, set: x => { cur = x; }}; };
  const adv = [deco('Virus Warning', ED, 0), deco('CPU L1 & L2 Cache', ED, 1), deco('Quick Power On Self Test', ED, 1), deco('First Boot Device', ['Floppy', 'HDD-0', 'CDROM'], 1), deco('Boot Up NumLock Status', ['Off', 'On'], 1), deco('Security Option', ['Setup', 'System'], 0), deco('Video BIOS Shadow', ED, 1)];
  let pend = allOpen() ? 1 : 0;
  if (P.defs.length) adv.push({k: 'Blueprint Shadow Mask', v: ['Enabled', 'Disabled'], get: () => pend, set: x => { pend = x; }, tip: 'Disabled : show full map'});
  for (const x of ((G().boot || {}).setup || [])) adv.push(x);
  const MAIN = ['Standard CMOS Features', 'Advanced BIOS Features', 'Integrated Peripherals', 'Power Management Setup', 'PC Health Status', 'Load Optimized Defaults', 'Save & Exit Setup', 'Exit Without Saving'];
  let page = 'main', cur = 0, msg = '';
  const done = save => { if (save) { if (P.defs.length) S().set.plotAll = pend; for (const x of adv) if (x.commit) call(x.commit); WK.save(1); } document.removeEventListener('keydown', key, true); el.remove(); res(); };
  const d = WK.now ? WK.now() : new Date();
  const draw = () => {
    let body;
    if (page === 'main') body = `<div class="g2">${MAIN.map((t, i) => `<div class="it${i === cur ? ' on' : ''}" data-i="${i}">► ${t}</div>`).join('')}</div>`;
    else if (page === 'adv') body = `<div class="g1">${adv.map((x, i) => `<div class="it row${i === cur ? ' on' : ''}" data-i="${i}"><span>${esc(x.k)}</span><b>[${esc(x.v[x.get()] || '')}]</b></div>`).join('')}</div><div class="hp">${esc(adv[cur].tip || 'Menu Level ►')}</div>`;
    else body = `<div class="g1"><div class="row"><span>Date (yy:mm:dd)</span><b>${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}</b></div><div class="row"><span>Time (hh:mm)</span><b>${WK.hm ? WK.hm(d) : ''}</b></div><div class="row"><span>IDE Primary Master</span><b>[ST3160815AS]</b></div><div class="row"><span>IDE Primary Slave</span><b>[None]</b></div><div class="row"><span>Base Memory</span><b>640K</b></div><div class="row"><span>Extended Memory</span><b>1047552K</b></div><div class="row"><span>${esc(msg)}</span><b></b></div></div>`;
    el.innerHTML = `<div class="hd">${WK.modern ? 'UEFI Firmware Setup Utility' : 'Phoenix - AwardBIOS CMOS Setup Utility'}${page === 'adv' ? '<br>Advanced BIOS Features' : ''}</div><div class="bd">${body}</div><div class="ft">${page === 'main' ? '<span data-k="Escape">Esc : Quit</span><span>↑↓ : Select Item</span><span data-k="Enter">Enter : Select</span><span data-k="F10">F10 : Save &amp; Exit Setup</span>' : '<span data-k="Escape">Esc : Back</span><span>↑↓ : Move</span><span data-k="Enter">Enter / +/- : Change</span><span data-k="F10">F10 : Save &amp; Exit</span>'}</div>`;
  };
  const act = k => {
    const n = page === 'main' ? MAIN.length : page === 'adv' ? adv.length : 0;
    if (k === 'F10') return done(true);
    if (k === 'Escape') { if (page === 'main') return done(false); page = 'main'; cur = 0; return draw(); }
    if (k === 'ArrowDown' || k === 'ArrowRight' && page === 'main') { cur = (cur + 1) % Math.max(1, n); return draw(); }
    if (k === 'ArrowUp' || k === 'ArrowLeft' && page === 'main') { cur = (cur + n - 1) % Math.max(1, n); return draw(); }
    if (k === 'Enter' || k === '+' || k === '-' || k === 'PageUp' || k === 'PageDown' || k === ' ') {
      if (page === 'adv') { const x = adv[cur]; x.set((x.get() + 1) % x.v.length); return draw(); }
      if (page === 'main' && k === 'Enter') { if (cur === 1) { page = 'adv'; cur = 0; } else if (cur === 6) return done(true); else if (cur === 7) return done(false); else { page = 'info'; msg = cur === 0 ? '' : 'No configurable items.'; } return draw(); }
    }
  };
  const key = e => { if (['F10', 'Escape', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter', '+', '-', 'PageUp', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); WK.sfx && WK.sfx.click && WK.sfx.click(); act(e.key); } };
  document.addEventListener('keydown', key, true);
  el.addEventListener('click', e => { const f = e.target.closest('[data-k]'); if (f) return act(f.dataset.k); const it = e.target.closest('.it'); if (!it) return; const i = +it.dataset.i; if (cur !== i && page === 'adv') { cur = i; return draw(); } cur = i; act('Enter'); });
  document.body.appendChild(el); draw(); el.focus();
});

/* ---------------- 调查脉络（给玩家看，不剧透） ----------------
   只列已经做到的步骤（用节点的 pub 文案），还没做到的只显示成“？”，不显示数量之外的任何信息。 */
WK.defApp('board', () => {
  ensureCSS();
  const w = WK.win('board', {title: P.opts.boardTitle || '调查脉络', icon: 'notes', w: 380, h: 440});
  const draw = () => {
    const {list} = build(), r = rec();
    const done = list.filter(n => n.kind !== 'ending' && n.pub && (isDone(n.id) || again(n.id))).sort((a, b) => (r[a.id] == null ? 1e15 : r[a.id]) - (r[b.id] == null ? 1e15 : r[b.id]) || a.i - b.i);
    const open = list.filter(n => n.kind !== 'ending' && !n.optional && status(n.id) === 'open').length;
    w.body.innerHTML = `<div class="wk-board"><div class="sum">已经弄清楚 ${done.length} 件事。</div>${done.map(n => `<div class="i">${esc(n.pub)}</div>`).join('') || '<div class="q">还什么都没查到。</div>'}${open ? `<h4>还没弄清楚的</h4>${'<div class="q">……</div>'.repeat(Math.min(open, 6))}` : ''}</div>`;
  };
  draw(); const off = WK.onChange(draw); w._cleanup = off; return w;
});

/* ---------------- 对外接口 ---------------- */
WK.plot = {
  nodes: () => build().list.map(n => Object.assign({}, n)),
  get: id => build().map[id] || null,
  status, isDone, again, progress, check, dump, mermaid, grep, hints, jump,
  /* 回溯 */
  rewind: rewindDef, rw: api, point,
  points: () => rwPts().map(p => ({id: p.id, t: p.t, q: p.q, play: (p.s || {}).play || 0, clock: ptClock(p), summary: ptSummary(p)})),
  restore: restorePoint, run: runItem,
  rewindInfo: () => ({available: rwAvail(), unlocked: rwUnlocked(), busy: rwBusy, items: rwItems().map(it => it.id), points: rwPts().map(p => p.id)}),
  playAll,
  view: openView, close: () => view && view.close(),
  report: async o => { const r = await check(o); console.log(r.text); return r; },
  last: () => lastReport
};

/* 入口：网址带 ?plot 或 #plot 自动打开；Ctrl+Alt+Shift+P 打开/关闭；?plotcheck 只在控制台输出自检结果 */
const wants = k => { try { return new RegExp('(^|[?&#])' + k + '(=|&|$)').test(location.search + location.hash); } catch (e) { return false; } };
WK.on('start', () => { if (wants('plot')) setTimeout(() => openView(), 300); else if (wants('plotcheck')) setTimeout(() => WK.plot.report(), 300); });
document.addEventListener('keydown', e => { if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === 'P' || e.key === 'p' || e.code === 'KeyP')) { e.preventDefault(); if (view) view.close(); else if (WK.deskReady && WK.deskReady()) WK.apps.blueprint(); } });
})();

/* ===== src/80-modern.js ===== */
/* =====================================================================
   80-modern.js：现代皮肤（仿 Windows 11 云桌面）。GAME.theme = 'modern' 时启用；
   没有设置时这个文件只是注册了一些函数，什么也不会执行，旧游戏一个像素都不变。
   样式在独立文件 winkit-modern.css（全部挂在 body.wk-modern 下）。

   · WK.IC_MODERN        一套扁平 / Fluent 风格图标，启动时覆盖 WK.IC 的同名键
   · WK._modern.boot     UEFI 自检 → 转圈启动画面
   · WK._modern.login    锁屏（大时钟）→ 登录（圆头像 / PIN）
   · WK._modern.shellHTML / shellReady / renderTray / startMenu  任务栏、托盘、开始菜单
   · WK._modern.skin.*   各程序画完界面后的二次加工（命令栏、导航窗格、标签条、会话列表……）
   ===================================================================== */
(() => {
'use strict';
const WK = window.WK;
const {$, $$, h, esc, sleep, RM, narrow, coarse, call, p2, hash} = WK.u;
const S = () => WK.S;
const G = () => WK.GAME || {};
const C = () => WK._core;
const L = (...a) => WK.L(...a);
const M = WK._modern = WK._modern || {};

/* ---------------- 图标 ---------------- */
const SV = (inner, vb = '0 0 32 32') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
/* 线性单色图标：颜色跟随文字（currentColor） */
const LN = (inner, sw = 2.2) => SV(`<g fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`);
const grad = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="wkm-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEFS = grad('fold', '#ffdc7c', '#f4b63a') + grad('foldb', '#f2ab22', '#d98e0d') + grad('blue', '#4cb0ff', '#0c63d6') + grad('sky', '#8ad6ff', '#2f8fe8') + grad('teal', '#3fd9c6', '#0a9c8f') + grad('green', '#4ad880', '#10a04e') + grad('red', '#ff8273', '#d92c2c') + grad('gray', '#f6f8fa', '#cfd6de') + grad('dark', '#4c5665', '#262c36') + grad('purple', '#b594ff', '#6a3fe0') + grad('orange', '#ffbb66', '#f07a12') + grad('gold', '#ffe07a', '#f0a81c') + `<linearGradient id="wkm-aur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d8c0"/><stop offset=".5" stop-color="#2b82f0"/><stop offset="1" stop-color="#8a55f2"/></linearGradient>`;
const FOLD = '<path d="M3 8.500A2.500 2.500 0 0 1 5.500 6h6.300c.700 0 1.300.300 1.800.700L15.800 9H26.500A2.500 2.500 0 0 1 29 11.500V14H3z" fill="url(#wkm-foldb)"/><path d="M3 12.500A2.500 2.500 0 0 1 5.500 10h21a2.500 2.500 0 0 1 2.500 2.500v11a2.500 2.500 0 0 1-2.500 2.500h-21A2.500 2.500 0 0 1 3 23.500z" fill="url(#wkm-fold)"/>'.replace(/(\.\d)00/g, '$1');
const PAPER = (inner, fill = '#fff') => SV(`<path d="M8.500 3h10l7.500 7.500V27a2 2 0 0 1-2 2H8.500a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="${fill}" stroke="#b6bec9"/><path d="M18.500 3v5.500a2 2 0 0 0 2 2H26" fill="#e7ebf1" stroke="#b6bec9" stroke-linejoin="round"/>${inner}`);
const BADGE = (col, ch, fs = 9) => `<rect x="2.500" y="15" width="${ch.length > 1 ? 16 : 13}" height="11" rx="2.200" fill="${col}"/><text x="${ch.length > 1 ? 10.500 : 9}" y="23.500" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff" font-family="Segoe UI,Arial,sans-serif">${ch}</text>`;
const WIN = inner => SV(`<rect x="3" y="6" width="26" height="20" rx="3.500" fill="#fff" stroke="#b6bec9"/><path d="M3 9.500A3.500 3.500 0 0 1 6.500 6h19A3.500 3.500 0 0 1 29 9.500V12H3z" fill="url(#wkm-blue)"/><circle cx="24.800" cy="9" r="1" fill="#fff"/><circle cx="21.300" cy="9" r="1" fill="#fff" opacity=".7"/>${inner}`);
const DISC = (col, inner) => SV(`<circle cx="16" cy="16" r="13" fill="${col}"/>${inner}`);
const GEAR = (col, hole = '#eef2f7') => SV(`<g fill="${col}">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="13.700" y="2.300" width="4.600" height="7" rx="1.600" transform="rotate(${a} 16 16)"/>`).join('')}<circle cx="16" cy="16" r="9.800"/></g><circle cx="16" cy="16" r="4.200" fill="${hole}"/>`);
const IM = {
/* —— 文件夹与文件 —— */
folder: SV(FOLD),
docs: SV(FOLD + '<rect x="11" y="13.500" width="10" height="9.500" rx="1.500" fill="#fff" opacity=".92"/><path d="M13 16.500h6M13 19h6M13 21.500h3.500" stroke="#d98e0d" stroke-width="1.200" stroke-linecap="round"/>'),
explorer: SV(FOLD + '<path d="M3 20h26v3.500a2.500 2.500 0 0 1-2.500 2.500h-21A2.500 2.500 0 0 1 3 23.500z" fill="#2b88e6"/><rect x="12" y="21.500" width="8" height="2" rx="1" fill="#fff" opacity=".9"/>'),
txt: PAPER('<path d="M10.500 15h11M10.500 18.500h11M10.500 22h7" stroke="#8792a2" stroke-width="1.600" stroke-linecap="round"/>'),
doc: PAPER('<path d="M18 15.500h4.500M18 19h4.500M18 22.500h4.500" stroke="#9fb6da" stroke-width="1.600" stroke-linecap="round"/>' + BADGE('#185abd', 'W')),
xls: PAPER('<path d="M18 15.500h4.500M18 19h4.500M18 22.500h4.500" stroke="#9fd0b4" stroke-width="1.600" stroke-linecap="round"/>' + BADGE('#107c41', 'X')),
ppt: PAPER('<circle cx="20.500" cy="19" r="3.500" fill="none" stroke="#f0b6a4" stroke-width="1.600"/>' + BADGE('#c43e1c', 'P')),
pdf: PAPER(BADGE('#d93025', 'PDF', 7)),
img: SV('<rect x="3" y="5.500" width="26" height="21" rx="3.500" fill="url(#wkm-sky)"/><circle cx="11" cy="12.500" r="2.800" fill="#fff8d0"/><path d="M3 23.500l7.500-7.500 5 5 4.500-4.500L29 25A3.500 3.500 0 0 1 25.500 26.500h-19A3.500 3.500 0 0 1 3 23z" fill="#149c66"/><path d="M13 26.500l7-9.500 9 7.500V23a3.500 3.500 0 0 1-3.500 3.500z" fill="#2cc083"/>'),
html: PAPER('<circle cx="16" cy="19.500" r="6" fill="#e3f0ff" stroke="#1a73e8" stroke-width="1.400"/><path d="M10 19.500h12M16 13.500c-3.200 3-3.200 9 0 12M16 13.500c3.200 3 3.200 9 0 12" stroke="#1a73e8" stroke-width="1.200" fill="none"/>'),
zip: SV(FOLD + '<path d="M16 10v13" stroke="#8a6410" stroke-width="2.400" stroke-dasharray="1.800 1.600"/><rect x="14" y="20.500" width="4" height="3.800" rx="1" fill="#fff" stroke="#8a6410" stroke-width="1"/>'),
app: WIN('<path d="M8 16.500h16M8 20.500h10" stroke="#b6bec9" stroke-width="1.800" stroke-linecap="round"/>'),
exe: WIN('<rect x="7.500" y="15" width="7" height="7" rx="1.500" fill="#4cb0ff"/><path d="M17.500 16.500h6.500M17.500 20.500h4.500" stroke="#b6bec9" stroke-width="1.800" stroke-linecap="round"/>'),
unknown: PAPER(''),
audio: PAPER('<path d="M14 23.500V15.500l7-1.700v7.700" stroke="#e6457a" stroke-width="1.600" fill="none" stroke-linejoin="round"/><circle cx="12.300" cy="23.500" r="1.900" fill="#e6457a"/><circle cx="19.300" cy="21.500" r="1.900" fill="#e6457a"/>'),
video: PAPER('<rect x="9.500" y="14.500" width="13" height="10" rx="2" fill="#7b4ff0"/><path d="M14.500 17v5l4.300-2.500z" fill="#fff"/>'),
ini: PAPER('<g stroke="#6b7685" stroke-width="1.500" stroke-linecap="round" fill="none"><path d="M16 14.300v1.700M16 23v1.700M10.800 19.500h1.700M19.500 19.500h1.700M12.300 15.800l1.200 1.200M18.500 22l1.200 1.200M19.700 15.800L18.500 17M13.500 22l-1.200 1.200"/><circle cx="16" cy="19.500" r="2.700"/></g>'),
code: PAPER('<path d="M13.500 16l-3.500 3.500 3.500 3.500M18.500 16l3.500 3.500-3.500 3.500" stroke="#2b82f0" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
lnk: SV('<rect x="1" y="19.500" width="11.500" height="11.500" rx="2.500" fill="#fff" stroke="#b6bec9"/><path d="M4 28c0-3.200 1.800-5 5-5M9 23H6.300M9 23v2.700" stroke="#0067c0" stroke-width="1.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
lockov: SV('<rect x="18.500" y="21.500" width="12" height="9" rx="2.200" fill="url(#wkm-gold)" stroke="#b27c08" stroke-width=".8"/><path d="M21.300 21.500v-2.200a3.200 3.200 0 0 1 6.400 0v2.200" stroke="#b27c08" stroke-width="1.700" fill="none"/><circle cx="24.500" cy="26" r="1.200" fill="#8a5e00"/>'),
/* —— 位置与设备 —— */
pc: SV('<rect x="3" y="5" width="26" height="17.500" rx="2.800" fill="#39424f"/><rect x="5" y="7" width="22" height="13.500" rx="1.200" fill="url(#wkm-sky)"/><path d="M5 18l6-5 5 3.500 4-3 7 4.500v1.300a1.200 1.200 0 0 1-1.200 1.200H6.200A1.200 1.200 0 0 1 5 19.300z" fill="#fff" opacity=".3"/><path d="M11.500 27h9M16 22.500V27" stroke="#8792a2" stroke-width="2.200" stroke-linecap="round"/>'),
desktop: SV('<rect x="3" y="5" width="26" height="18" rx="2.800" fill="url(#wkm-blue)"/><rect x="3" y="19" width="26" height="4" rx="0" fill="#0a4fb0" opacity=".55"/><rect x="13.500" y="20.200" width="5" height="1.600" rx=".8" fill="#fff"/><path d="M11.500 27.500h9" stroke="#8792a2" stroke-width="2.200" stroke-linecap="round"/><path d="M16 23v4.500" stroke="#8792a2" stroke-width="2.200"/>'),
drive: SV('<rect x="3" y="10" width="26" height="12.500" rx="3.200" fill="url(#wkm-gray)" stroke="#a8b1bd"/><rect x="6.500" y="17.500" width="9.500" height="2.200" rx="1.100" fill="#0c63d6"/><circle cx="24.800" cy="18.600" r="1.300" fill="#10a04e"/><path d="M7 13.500h4M7 13.500" stroke="#a8b1bd" stroke-width="1.400" stroke-linecap="round"/>'),
cd: SV('<circle cx="16" cy="16" r="12.500" fill="url(#wkm-gray)" stroke="#a8b1bd"/><path d="M16 3.500A12.500 12.500 0 0 1 28.500 16h-8.300A4.200 4.200 0 0 0 16 11.800z" fill="#8ad6ff" opacity=".65"/><circle cx="16" cy="16" r="4.200" fill="#fff" stroke="#a8b1bd"/><circle cx="16" cy="16" r="1.400" fill="#a8b1bd"/>'),
usb: SV('<rect x="11" y="3" width="10" height="8.500" rx="1.200" fill="#b6bec9"/><rect x="13.300" y="5.500" width="2" height="2.600" fill="#fff"/><rect x="16.700" y="5.500" width="2" height="2.600" fill="#fff"/><rect x="8" y="10.500" width="16" height="18.500" rx="3.500" fill="url(#wkm-dark)"/><circle cx="16" cy="22" r="1.600" fill="#4cb0ff"/>'),
cloud: SV('<path d="M9.500 25a6.500 6.500 0 0 1-.800-12.950A8.500 8.500 0 0 1 25 14.300 5.400 5.400 0 0 1 24.200 25z" fill="url(#wkm-sky)"/>'),
bin: SV('<path d="M7.500 10h17l-1.700 17a2.200 2.200 0 0 1-2.200 2H11.400a2.200 2.200 0 0 1-2.200-2z" fill="#eaf3fc" stroke="#7aa6d8" stroke-width="1.200"/><rect x="5.500" y="6.500" width="21" height="3.800" rx="1.700" fill="#cfe3f7" stroke="#7aa6d8" stroke-width="1.200"/><path d="M13 5h6" stroke="#7aa6d8" stroke-width="1.800" stroke-linecap="round"/><path d="M16 13.800l2.300 3.800h-4.600zM12 23.300l2.200-3.700 2.100 3.700zM20 23.300h-4.300l2.100-3.700z" fill="#2b88e6"/>'),
binfull: SV('<path d="M9.500 9.500l1.800-5.500 4.200 2.300 3.200-3.300 3.500 6.500z" fill="#fff" stroke="#b6bec9" stroke-width=".9" stroke-linejoin="round"/><path d="M7.500 10h17l-1.700 17a2.200 2.200 0 0 1-2.200 2H11.400a2.200 2.200 0 0 1-2.200-2z" fill="#eaf3fc" stroke="#7aa6d8" stroke-width="1.200"/><rect x="5.500" y="8.500" width="21" height="3.300" rx="1.600" fill="#cfe3f7" stroke="#7aa6d8" stroke-width="1.200"/><path d="M16 14.800l2.300 3.800h-4.600zM12 24.300l2.200-3.700 2.100 3.700zM20 24.300h-4.300l2.100-3.700z" fill="#2b88e6"/>'),
/* —— 程序 —— */
ie: SV('<circle cx="16" cy="16" r="13" fill="url(#wkm-aur)"/><path d="M5.500 18.500c3.500-7.500 11-10 17-6.800 3 1.600 4.300 4.200 4 6.800-.400 3-3.300 4.300-6 3.200-2.300-1-2.800-3.200-1.600-4.700" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".95"/>'),
mail: SV('<rect x="3" y="7" width="26" height="18.500" rx="3.500" fill="url(#wkm-blue)"/><path d="M5 10l11 8.300L27 10" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
mailu: SV('<rect x="3" y="7" width="26" height="18.500" rx="3.500" fill="url(#wkm-blue)"/><path d="M5 10l11 8.300L27 10" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
mailr: SV('<path d="M3 13.500l13-8.500 13 8.500V24a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#e3ecf7" stroke="#8fb0d8" stroke-width="1.200" stroke-linejoin="round"/><path d="M4.500 14.500l11.500 7.500 11.500-7.500" stroke="#8fb0d8" stroke-width="1.500" fill="none" stroke-linejoin="round"/>'),
im: SV('<path d="M16 4c7.200 0 13 4.900 13 11s-5.800 11-13 11c-1.400 0-2.700-.200-3.900-.500L6.600 28.300l1.200-4.900C4.900 21.400 3 18.400 3 15 3 8.900 8.800 4 16 4z" fill="url(#wkm-green)"/><circle cx="10.800" cy="15" r="1.800" fill="#fff"/><circle cx="16" cy="15" r="1.800" fill="#fff"/><circle cx="21.200" cy="15" r="1.800" fill="#fff"/>'),
evidence: SV('<path d="M3 9a2.500 2.500 0 0 1 2.500-2.500h6.300c.700 0 1.300.300 1.800.700l2.200 2.300h10.700A2.500 2.500 0 0 1 29 12v11.500a2.500 2.500 0 0 1-2.500 2.500h-21A2.500 2.500 0 0 1 3 23.500z" fill="url(#wkm-purple)"/><circle cx="15" cy="17" r="4" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-width="1.800"/><path d="M18 20l3.500 3.500" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'),
notes: SV('<rect x="6" y="5" width="20" height="24" rx="3.200" fill="#fff" stroke="#b6bec9"/><path d="M6 8.200A3.200 3.200 0 0 1 9.200 5h13.600A3.200 3.200 0 0 1 26 8.200V11H6z" fill="url(#wkm-sky)"/><path d="M11 3v4M16 3v4M21 3v4" stroke="#39424f" stroke-width="1.700" stroke-linecap="round"/><path d="M10 16h12M10 20h12M10 24h7" stroke="#8792a2" stroke-width="1.500" stroke-linecap="round"/>'),
ctrl: GEAR('#5f6f86'),
settings: GEAR('#5f6f86'),
mine: SV('<path d="M16 3.500v4M16 26.500v4M2.500 17h4M25.500 17h4M6.500 7.500l3 3M22.500 23.500l3 3M25.500 7.500l-3 3M6.500 26.500l3-3" stroke="#262c36" stroke-width="2.500" stroke-linecap="round"/><circle cx="16" cy="17" r="9.300" fill="url(#wkm-dark)"/><circle cx="12.500" cy="13.500" r="2.300" fill="#fff" opacity=".85"/>'),
taskmgr: SV('<rect x="3" y="4" width="26" height="24" rx="5" fill="url(#wkm-dark)"/><path d="M6.500 18.500h3.800l2.500-6.500 3.800 11 3-8 1.500 3.500h4.400" stroke="#4fe3cb" stroke-width="2.100" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
msconfig: WIN('<path d="M8 16.500l1.800 1.800 3-3.300M8 21.500l1.800 1.800 3-3.300" stroke="#10a04e" stroke-width="1.700" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 17h8M16 22h6" stroke="#b6bec9" stroke-width="1.800" stroke-linecap="round"/>'),
terminal: SV('<rect x="3" y="5" width="26" height="22" rx="4.500" fill="url(#wkm-dark)"/><path d="M8.500 12l4.500 4-4.500 4" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.500 21h7" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'),
search: SV('<circle cx="14" cy="14" r="8.700" fill="#dcecff" stroke="#1a73e8" stroke-width="2.500"/><path d="M20.700 20.700L27.500 27.500" stroke="#1a73e8" stroke-width="3.200" stroke-linecap="round"/>'),
run: WIN('<path d="M8.500 19h9.500M14.800 15.700l3.300 3.300-3.300 3.300" stroke="#0c63d6" stroke-width="1.900" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
help: DISC('url(#wkm-blue)', '<path d="M12 12.700a4.100 4.100 0 1 1 6.600 3.200c-1.600 1.200-2.600 1.900-2.600 3.800" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="16" cy="23.700" r="1.700" fill="#fff"/>'),
recall: SV('<circle cx="17" cy="14" r="11" fill="url(#wkm-purple)"/><path d="M17 8v6.500l4 2.500" stroke="#fff" stroke-width="2.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.500" cy="25.500" r="2.500" fill="#a685f5"/><circle cx="3.800" cy="29.300" r="1.300" fill="#a685f5"/>'),
calc: SV('<rect x="6" y="3" width="20" height="26" rx="4" fill="url(#wkm-dark)"/><rect x="9" y="6.500" width="14" height="6" rx="1.500" fill="#bfe6ff"/><g fill="#fff"><circle cx="11" cy="17.500" r="1.500"/><circle cx="16" cy="17.500" r="1.500"/><circle cx="21" cy="17.500" r="1.500"/><circle cx="11" cy="23.500" r="1.500"/><circle cx="16" cy="23.500" r="1.500"/></g><circle cx="21" cy="23.500" r="1.500" fill="#4cb0ff"/>'),
calendar: SV('<rect x="4" y="5" width="24" height="23" rx="4" fill="#fff" stroke="#b6bec9"/><path d="M4 9a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v3H4z" fill="url(#wkm-blue)"/><g fill="#5f6f86"><circle cx="10.500" cy="17" r="1.400"/><circle cx="16" cy="17" r="1.400"/><circle cx="21.500" cy="17" r="1.400"/><circle cx="10.500" cy="22.500" r="1.400"/><circle cx="16" cy="22.500" r="1.400"/></g>'),
store: SV('<path d="M5 11h22l-1.500 15a2.500 2.500 0 0 1-2.500 2.200H9A2.500 2.500 0 0 1 6.500 26z" fill="url(#wkm-blue)"/><path d="M11.500 11V9a4.500 4.500 0 0 1 9 0v2" stroke="#0a4fb0" stroke-width="2" fill="none"/><g fill="#fff"><rect x="11" y="15" width="4.300" height="4.300" rx=".8"/><rect x="16.700" y="15" width="4.300" height="4.300" rx=".8"/><rect x="11" y="20.700" width="4.300" height="4.300" rx=".8"/><rect x="16.700" y="20.700" width="4.300" height="4.300" rx=".8"/></g>'),
sound: SV('<path d="M4 12.500h5l7-6v19l-7-6H4z" fill="url(#wkm-blue)"/><path d="M20.500 11.500a6.500 6.500 0 0 1 0 9M24 8a11.500 11.500 0 0 1 0 16" stroke="#2b82f0" stroke-width="2.200" fill="none" stroke-linecap="round"/>'),
display: SV('<rect x="3" y="5" width="26" height="17.500" rx="2.800" fill="url(#wkm-purple)"/><path d="M11.500 27h9M16 22.500V27" stroke="#8792a2" stroke-width="2.200" stroke-linecap="round"/><path d="M20.500 9l3 3-7.500 7.500-3.800.800.800-3.800z" fill="#fff"/>'),
access: DISC('url(#wkm-blue)', '<circle cx="16" cy="9" r="2.300" fill="#fff"/><path d="M8.500 13.500h15M16 13.500v6M16 19.500l-3.500 6.500M16 19.500l3.500 6.500" stroke="#fff" stroke-width="2.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
ai: SV('<path d="M14 4l2.600 7.400L24 14l-7.400 2.600L14 24l-2.600-7.400L4 14l7.400-2.600z" fill="url(#wkm-purple)"/><path d="M24 18l1.300 3.700L29 23l-3.700 1.300L24 28l-1.300-3.700L19 23l3.700-1.300z" fill="#4cb0ff"/>'),
users: SV('<circle cx="11" cy="12" r="4.500" fill="#5f8fd0"/><path d="M2.500 26a8.500 8.500 0 0 1 17 0z" fill="#5f8fd0"/><circle cx="22" cy="13" r="3.700" fill="#8fb4e6"/><path d="M19.500 19.300A7 7 0 0 1 29.500 26h-8a10.500 10.500 0 0 0-2-6.700z" fill="#8fb4e6"/>'),
user: DISC('#dfe6ee', '<circle cx="16" cy="12.500" r="4.800" fill="#7c8a9c"/><path d="M7.300 25.300a9.200 9.200 0 0 1 17.400 0A13 13 0 0 1 16 29a13 13 0 0 1-8.700-3.700z" fill="#7c8a9c"/>'),
bulb: SV('<path d="M16 3a9 9 0 0 0-5.500 16.100c.900.700 1.500 1.800 1.500 2.900h8c0-1.100.600-2.200 1.500-2.900A9 9 0 0 0 16 3z" fill="url(#wkm-gold)" stroke="#d99a00" stroke-width="1"/><path d="M12.500 25h7M13.700 28h4.600" stroke="#8792a2" stroke-width="2" stroke-linecap="round"/>'),
key: SV('<circle cx="10.500" cy="16" r="6" fill="none" stroke="#e3a312" stroke-width="2.600"/><path d="M16.500 16H29M24 16v4.500M28 16v3.500" stroke="#e3a312" stroke-width="2.600" stroke-linecap="round"/>'),
/* —— 对话框图标 —— */
dinfo: DISC('url(#wkm-blue)', '<circle cx="16" cy="9.800" r="1.800" fill="#fff"/><path d="M16 14.500v8.500" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>'),
dq: DISC('url(#wkm-blue)', '<path d="M12 12.700a4.100 4.100 0 1 1 6.600 3.200c-1.600 1.200-2.600 1.900-2.600 3.800" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="16" cy="23.700" r="1.700" fill="#fff"/>'),
dwarn: SV('<path d="M13.800 4.700a2.500 2.500 0 0 1 4.400 0l11 19.600A2.500 2.500 0 0 1 27 28H5a2.500 2.500 0 0 1-2.200-3.700z" fill="url(#wkm-gold)"/><path d="M16 11.500v8" stroke="#5a3c00" stroke-width="2.800" stroke-linecap="round"/><circle cx="16" cy="23.500" r="1.700" fill="#5a3c00"/>'),
derr: DISC('url(#wkm-red)', '<path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>'),
dlock: SV('<rect x="6" y="13.500" width="20" height="14.500" rx="3.500" fill="url(#wkm-gold)"/><path d="M10.500 13.500v-3a5.500 5.500 0 0 1 11 0v3" stroke="#b27c08" stroke-width="2.500" fill="none"/><circle cx="16" cy="20" r="2" fill="#7a5200"/><path d="M16 21v3" stroke="#7a5200" stroke-width="2" stroke-linecap="round"/>'),
/* —— 线性图标（工具栏、托盘、菜单） —— */
power: LN('<path d="M16 4v11.500"/><path d="M9.300 8.800a10 10 0 1 0 13.400 0"/>'),
restart: LN('<path d="M26 16a10 10 0 1 1-3.200-7.300"/><path d="M23.500 3.500v5.800h-5.800"/>'),
standby: LN('<path d="M25.500 19.300A10.800 10.800 0 0 1 12.700 6.500a10.800 10.800 0 1 0 12.800 12.800z"/>'),
logoff: LN('<path d="M13 5H8.500A2.500 2.500 0 0 0 6 7.500v17A2.500 2.500 0 0 0 8.500 27H13"/><path d="M13 16h14M22 11l5 5-5 5"/>'),
lock: LN('<rect x="7" y="14" width="18" height="13.500" rx="3"/><path d="M11 14v-3.500a5 5 0 0 1 10 0V14"/>'),
net: LN('<path d="M3.500 12.500a17.500 17.500 0 0 1 25 0M8 17a11.500 11.500 0 0 1 16 0M12.300 21.300a5.500 5.500 0 0 1 7.400 0"/><circle cx="16" cy="25.500" r="1" fill="currentColor"/>'),
netoff: LN('<g opacity=".4"><path d="M3.500 12.500a17.500 17.500 0 0 1 25 0M8 17a11.500 11.500 0 0 1 16 0M12.300 21.300a5.500 5.500 0 0 1 7.400 0"/></g><path d="M22 21l6 6M28 21l-6 6"/>'),
vol: LN('<path d="M4 12.500h5l6.500-5.500v18L9 19.500H4z"/><path d="M20 12a6 6 0 0 1 0 8M23.500 8.500a11 11 0 0 1 0 15"/>'),
volx: LN('<path d="M4 12.500h5l6.500-5.500v18L9 19.500H4z"/><path d="M21 12.500l7 7M28 12.500l-7 7"/>'),
cam: LN('<rect x="3" y="9" width="18" height="14" rx="3"/><path d="M21 14l8-4v12l-8-4z"/>'),
camon: SV('<g fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"><rect x="3" y="9" width="18" height="14" rx="3"/><path d="M21 14l8-4v12l-8-4z"/></g><circle cx="9" cy="14" r="2.600" fill="#e5484d"/>'),
star: LN('<path d="M16 4.500l3.600 7.300 8 1.200-5.800 5.600 1.400 8L16 22.800 8.800 26.600l1.400-8L4.400 13l8-1.200z"/>'),
history: LN('<path d="M5 16a11 11 0 1 0 3.300-7.900"/><path d="M4.500 5v5.500H10M16 10v6.500l4.500 2.500"/>'),
home: LN('<path d="M4.500 15L16 5l11.500 10"/><path d="M7.500 13v13h6v-7.500h5V26h6V13"/>'),
refresh: LN('<path d="M26 16a10 10 0 1 1-3.200-7.300"/><path d="M23.500 3.500v5.800h-5.800"/>'),
stop: LN('<path d="M8 8l16 16M24 8L8 24"/>'),
back: LN('<path d="M27 16H6M14 7.500L5.500 16l8.500 8.500"/>'),
fwd: LN('<path d="M5 16h21M18 7.500l8.500 8.500-8.500 8.500"/>'),
up: LN('<path d="M16 27V6M7.500 14L16 5.500l8.500 8.500"/>'),
go: LN('<path d="M5 16h21M18 7.500l8.500 8.500-8.500 8.500"/>'),
views: LN('<rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="5" width="9" height="9" rx="2"/><rect x="5" y="18" width="9" height="9" rx="2"/><rect x="18" y="18" width="9" height="9" rx="2"/>'),
folders: LN('<rect x="4" y="6" width="24" height="20" rx="3"/><path d="M12.500 6v20"/>'),
print: LN('<path d="M9 11V5h14v6"/><rect x="4" y="11" width="24" height="11" rx="2.500"/><path d="M9 18.500h14V27H9z"/>'),
sendfile: LN('<path d="M27.500 4.500L13.500 18.500"/><path d="M27.500 4.500l-9 23-5-9-9-5z"/>'),
send: LN('<path d="M27.500 4.500L13.500 18.500"/><path d="M27.500 4.500l-9 23-5-9-9-5z"/>'),
smile: LN('<circle cx="16" cy="16" r="11.500"/><path d="M10.500 19a6.500 6.500 0 0 0 11 0"/><path d="M11.500 12.500v1M20.500 12.500v1" stroke-width="2.800"/>'),
font: LN('<path d="M6 26L14.500 5h3L26 26M9.500 18.500h13"/>'),
clip: LN('<path d="M22 11.500l-9 9a2.400 2.400 0 0 0 3.400 3.400l9.600-9.600a4.700 4.700 0 0 0-6.700-6.700L9.500 17.500a7 7 0 0 0 9.900 9.900l7.100-7.100"/>', 2),
reset: LN('<path d="M6 16a10 10 0 1 0 3.200-7.300"/><path d="M8.500 3.500v5.800h5.800"/>'),
/* —— 皮肤自己用到的新图标 —— */
find: LN('<circle cx="14" cy="14" r="8.500"/><path d="M20.500 20.500l7 7"/>'),
more: SV('<g fill="currentColor"><circle cx="7" cy="16" r="2.200"/><circle cx="16" cy="16" r="2.200"/><circle cx="25" cy="16" r="2.200"/></g>'),
plus: LN('<path d="M16 6v20M6 16h20"/>'),
close: LN('<path d="M8 8l16 16M24 8L8 24"/>'),
chevr: LN('<path d="M12 6l10 10-10 10"/>'),
chevl: LN('<path d="M20 6L10 16l10 10"/>'),
chevd: LN('<path d="M6 12l10 10 10-10"/>'),
chevu: LN('<path d="M6 20L16 10l10 10"/>'),
bell: LN('<path d="M16 4a8 8 0 0 0-8 8v5.500L5 23h22l-3-5.500V12a8 8 0 0 0-8-8z"/><path d="M12.500 26.500a3.700 3.700 0 0 0 7 0"/>'),
cut: LN('<circle cx="9" cy="23" r="3.500"/><circle cx="23" cy="23" r="3.500"/><path d="M11.500 20.500L23 5M20.500 20.500L9 5"/>'),
copy: LN('<rect x="11" y="10" width="15" height="17" rx="2.500"/><path d="M7 21.500V7.500A2.500 2.500 0 0 1 9.500 5H20"/>'),
paste: LN('<path d="M11 6H8.500A2.500 2.500 0 0 0 6 8.500v16A2.500 2.500 0 0 0 8.500 27H13"/><rect x="11" y="4" width="10" height="5" rx="1.500"/><rect x="15" y="13" width="12" height="15" rx="2.500"/><path d="M21 6h2.500A2.500 2.500 0 0 1 26 8.500V10"/>'),
rename: LN('<path d="M4 11h13M4 21h13M4 11v10M24 11h4v10h-4M21 5v22M18 5h6M18 27h6"/>'),
share: LN('<path d="M19 6l8 8-8 8v-5c-7 0-11 2-14 7 1-9 5-13 14-13z"/>'),
trash: LN('<path d="M5 8.500h22M12.500 8.500V5.500h7v3M8 8.500l1.200 17a2 2 0 0 0 2 1.800h9.600a2 2 0 0 0 2-1.800L24 8.500M13 13.500v9M19 13.500v9"/>'),
sort: LN('<path d="M10 5v22M4.500 21.500L10 27l5.500-5.500M22 27V5M16.500 10.500L22 5l5.500 5.500"/>'),
newitem: LN('<circle cx="16" cy="16" r="11.500"/><path d="M16 10.500v11M10.500 16h11"/>'),
save: LN('<path d="M6 5h16l5 5v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1z"/><path d="M10 5v7h10V5M9.500 27v-9h13v9"/>'),
edit: LN('<path d="M21.500 5.500l5 5L11 26l-6.500 1.500L6 21z"/><path d="M18.500 8.500l5 5"/>'),
props: LN('<rect x="5" y="5" width="22" height="22" rx="3.500"/><path d="M10.500 12h1M15.500 12h6M10.500 16.500h1M15.500 16.500h6M10.500 21h1M15.500 21h6"/>'),
info: LN('<circle cx="16" cy="16" r="11.500"/><path d="M16 14.500v8"/><path d="M16 9.800v.4" stroke-width="3"/>'),
list: LN('<path d="M5 8h1M11 8h16M5 16h1M11 16h16M5 24h1M11 24h16"/>'),
grid: LN('<rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="5" width="9" height="9" rx="2"/><rect x="5" y="18" width="9" height="9" rx="2"/><rect x="18" y="18" width="9" height="9" rx="2"/>'),
pin: LN('<path d="M19.500 4.500l8 8-3 1-4.500 4.500.500 5.500-2.500 2.500-5-5-6.500 6.500M13 21l-5-5 2.500-2.500 5.500.500L20.500 9.500z"/>'),
globe: LN('<circle cx="16" cy="16" r="11.500"/><path d="M4.500 16h23M16 4.500c-4.500 4-4.500 19 0 23M16 4.500c4.500 4 4.500 19 0 23"/>'),
shield: LN('<path d="M16 4l10 3.500v8c0 6-4 10.500-10 12.500C10 26 6 21.500 6 15.500v-8z"/><path d="M11.500 16l3.200 3.200 6-6.400"/>'),
link: LN('<path d="M13.500 18.500a5.500 5.500 0 0 0 7.800 0l4.200-4.200a5.500 5.500 0 0 0-7.800-7.800L16 8.200"/><path d="M18.500 13.500a5.500 5.500 0 0 0-7.800 0l-4.200 4.200a5.500 5.500 0 0 0 7.800 7.800l1.700-1.700"/>'),
download: LN('<path d="M16 5v16M9 14.500l7 7 7-7M6 27h20"/>'),
phone: LN('<path d="M9 4.500h4l2 6-3 2a15 15 0 0 0 7.500 7.500l2-3 6 2v4a3 3 0 0 1-3.300 3A22 22 0 0 1 6 7.800 3 3 0 0 1 9 4.500z"/>'),
mic: LN('<rect x="11.500" y="4" width="9" height="15" rx="4.500"/><path d="M7 15.500a9 9 0 0 0 18 0M16 24.500V28"/>'),
battery: LN('<rect x="3" y="10" width="23" height="12" rx="3"/><path d="M29 14v4"/><rect x="6.500" y="13.500" width="13" height="5" rx="1" fill="currentColor" stroke="none"/>'),
eye: LN('<path d="M3 16s5-8.500 13-8.500S29 16 29 16s-5 8.500-13 8.500S3 16 3 16z"/><circle cx="16" cy="16" r="3.700"/>'),
winlogo: SV('<g fill="currentColor"><rect x="4" y="4" width="11.200" height="11.200" rx="1.600"/><rect x="16.800" y="4" width="11.200" height="11.200" rx="1.600"/><rect x="4" y="16.800" width="11.200" height="11.200" rx="1.600"/><rect x="16.800" y="16.800" width="11.200" height="11.200" rx="1.600"/></g>'),
/* —— 默认头像（48×48） —— */
pic1: SV('<rect width="48" height="48" fill="url(#wkm-sky)"/><circle cx="24" cy="19" r="8.500" fill="#fff" opacity=".96"/><path d="M7 46c1.500-9.500 8.500-15 17-15s15.500 5.500 17 15v2H7z" fill="#fff" opacity=".96"/>', '0 0 48 48'),
pic2: SV('<rect width="48" height="48" fill="url(#wkm-orange)"/><circle cx="24" cy="19" r="8.500" fill="#fff" opacity=".96"/><path d="M7 46c1.500-9.500 8.500-15 17-15s15.500 5.500 17 15v2H7z" fill="#fff" opacity=".96"/>', '0 0 48 48'),
pic3: SV('<rect width="48" height="48" fill="url(#wkm-dark)"/><circle cx="24" cy="19" r="8.500" fill="#cfd6de"/><path d="M7 46c1.500-9.500 8.500-15 17-15s15.500 5.500 17 15v2H7z" fill="#cfd6de"/>', '0 0 48 48')
};
/* 写的时候为了对齐用了 .500 这样的三位小数，这里统一压掉多余的 0 */
for (const k of Object.keys(IM)) IM[k] = IM[k].replace(/(\d\.\d)00\b/g, '$1').replace(/(\.\d)00\b/g, '$1');
WK.IC_MODERN = IM;
/* 记下框架自带图标的原样：游戏在 WK.start 之前自己改过的键不覆盖 */
const IC0 = Object.assign({}, WK.IC);

/* 默认壁纸：原创的“蓝色丝带” */
M.wall = () => `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="wkmw-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#86bdf5"/><stop offset=".45" stop-color="#5fa6ee"/><stop offset="1" stop-color="#1c5fc8"/></linearGradient><linearGradient id="wkmw-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fc4ff"/><stop offset="1" stop-color="#0b55c9"/></linearGradient><linearGradient id="wkmw-b" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1d6fe0"/><stop offset="1" stop-color="#7fd6ff"/></linearGradient><linearGradient id="wkmw-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#2f86ea"/></linearGradient><radialGradient id="wkmw-g" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#wkmw-bg)"/><rect width="1600" height="1000" fill="url(#wkmw-g)"/><g opacity=".96"><path d="M800 1000C560 820 520 560 700 380c120-120 300-150 420-70-180 10-300 110-330 260-28 140 30 300 170 430z" fill="url(#wkmw-a)"/><path d="M800 1000c240-180 300-430 150-620-90-110-230-160-360-120 170 30 270 150 280 300 10 150-40 300-200 440z" fill="url(#wkmw-b)"/><path d="M800 1000C700 860 690 700 760 560c60-120 180-200 320-200-110 50-180 140-200 260-22 130 10 260 80 380z" fill="url(#wkmw-c)" opacity=".9"/><path d="M800 1000c-60-150-50-300 20-420 50-86 130-150 230-180-70 60-110 140-124 240-16 120 0 240 34 360z" fill="#fff" opacity=".28"/></g></svg>`;

/* ---------------- 小工具 ---------------- */
/* 去掉菜单 / 按钮文字里的快捷键标记：“文件(F)” → “文件”，“打开(O)...” → “打开...” */
const tx = M.tx = s => String(s == null ? '' : s).replace(/\s*\(&?[A-Za-z0-9]\)/g, '');
const ic = (name, fb) => WK.icon(name, fb);
const stage = () => WK.stage();
const fmtDate = d => `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
const WEEK = '日一二三四五六';
const userPic = u => (u && u.pic) ? ic(u.pic) : WK.IC.pic1;
const users = () => { const lg = (G().boot && G().boot.login) || {}; return lg.users && lg.users.length ? lg.users : [{id: 'user', name: '用户', pw: null}]; };
/* 把壁纸画进任意元素（和桌面 applyWall 同一套规则） */
const wallInto = el => {
  const wp = S().vars.__wall || G().wallpaper;
  el.innerHTML = ''; el.style.background = '';
  if (!wp) { el.innerHTML = M.wall(); return; }
  if (/^\s*</.test(wp)) el.innerHTML = wp;
  else if (/gradient\(|url\(|^#|^rgb/.test(wp)) el.style.background = wp;
  else el.style.background = `#0b4fa8 url("${wp}") center/cover no-repeat`;
};
const logoHTML = () => `<span class="wk-mlogo">${WK.IC.winlogo}</span>`;
const spinHTML = () => '<div class="wk-spin" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';

/* ---------------- 启动：加类名、换图标、补样式、柔和的提示音 ---------------- */
M.labels = null; /* 文字默认值在 10-core.js 的 LBL_M 里（WK.L） */
M.procs = {browser: ['aurora.exe', 86420], mail: ['mail.exe', 41836], im: ['weiyan.exe', 64510], mine: ['winmine.exe', 12304], msconfig: ['msconfig.exe', 8472], viewer: ['Photos.exe', 56120]};
const ensureCSS = () => {
  try {
    if (getComputedStyle(document.body).getPropertyValue('--wk-modern-css').trim()) return;
    if (document.querySelector('link[href*="winkit-modern.css"]')) return;
    /* 游戏没有自己引入 winkit-modern.css：按 winkit.js / winkit.css 的位置补一个 */
    const ref = document.querySelector('script[src*="winkit.js"]') || document.querySelector('link[href*="winkit.css"]');
    const src = ref ? (ref.getAttribute('src') || ref.getAttribute('href')) : 'winkit.js';
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = src.replace(/winkit(\.min)?\.(js|css)/, 'winkit-modern.css');
    const css = document.querySelector('link[href*="winkit.css"]');
    if (css && css.parentNode) css.parentNode.insertBefore(l, css.nextSibling); else document.head.appendChild(l);
  } catch (e) {}
};
M.init = () => {
  const b = document.body;
  b.classList.add('wk-modern'); b.classList.remove('crt');
  /* 图标用到的渐变：并进全局 defs */
  if (!/wkm-fold/.test(WK._svgDefs || '')) WK._svgDefs = (WK._svgDefs || '<svg class="wk-defs" width="0" height="0" style="position:absolute"><defs></defs></svg>').replace('</defs>', DEFS + '</defs>');
  const d = $('.wk-defs defs'); if (d && !$('#wkm-fold')) d.insertAdjacentHTML('beforeend', DEFS);
  /* 同名图标换成现代版（游戏自己改过的不动），没有的键沿用旧图标 */
  for (const k of Object.keys(WK.IC_MODERN)) if (WK.IC[k] === undefined || WK.IC[k] === IC0[k]) WK.IC[k] = WK.IC_MODERN[k];
  ensureCSS();
  softSounds();
  watchAccel();
  /* Esc：先关菜单（核心自己处理），再关开始菜单 / 通知中心 */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || document.querySelector('.wk-menu')) return;
    const st = document.querySelector('.wk-start'); if (st && !st.hidden) WK.hideStart();
    if (M.hideNC) M.hideNC();
  }, true);
};
M.spin = () => spinHTML();
/* 更柔和的开机 / 登录 / 通知音（小改：只换这几个） */
const softSounds = () => {
  const sfx = WK.sfx, t = sfx && sfx._tone; if (!t || sfx._soft) return; sfx._soft = 1;
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  sfx.startup = () => { [[60, 0], [67, .14], [72, .28], [76, .46], [84, .7]].forEach(([n, d]) => t(N(n), d, 2.6 - d, 'sine', .05, {a: .28, wet: .5})); t(N(48), 0, 2.8, 'sine', .04, {a: .5, wet: .4}); };
  sfx.unlock = () => { t(N(76), 0, .3, 'sine', .045, {a: .02, wet: .35}); t(N(83), .09, .5, 'sine', .04, {a: .02, wet: .35}); };
  sfx.balloon = () => { t(N(81), 0, .2, 'sine', .035, {a: .01, wet: .3}); t(N(88), .1, .45, 'sine', .03, {a: .01, wet: .35}); };
  sfx.ding = () => { t(N(79), 0, .55, 'sine', .045, {a: .01, wet: .3}); t(N(86), .0, .8, 'sine', .018, {a: .01, wet: .3}); };
  sfx.logoff = () => { [[79, 0], [72, .22], [67, .44]].forEach(([n, d]) => t(N(n), d, 1.2, 'sine', .045, {a: .08, wet: .45})); };
};
/* 按钮 / 标签里的“(<u>S</u>)”“(E)”这类快捷键标记在现代界面里去掉 */
const deaccel = root => {
  if (!root || root.nodeType !== 1) return;
  const us = root.matches && root.matches('u') ? [root] : root.querySelectorAll ? root.querySelectorAll('button u, label u, legend u, .wk-ex-ad > span u, .wk-run-l u, .wk-tbt u') : [];
  us.forEach(u => {
    if (!u.isConnected || u.textContent.length !== 1) return;
    const a = u.previousSibling, b = u.nextSibling;
    if (a && a.nodeType === 3 && /\($/.test(a.nodeValue) && b && b.nodeType === 3 && /^\)/.test(b.nodeValue)) { a.nodeValue = a.nodeValue.replace(/\s*\($/, ''); b.nodeValue = b.nodeValue.replace(/^\)/, ''); u.remove(); }
  });
  const bs = root.matches && root.matches('button.wk-btn') ? [root] : root.querySelectorAll ? root.querySelectorAll('button.wk-btn, .wk-ex-ad > span') : [];
  bs.forEach(x => { if (x.childElementCount) return; const t0 = x.textContent, t1 = tx(t0).replace(/\(\)/g, ''); if (t1 !== t0) x.textContent = t1; });
  /* 复选框 / 分组框的文字：“只读(R)” → “只读” */
  const ls = root.matches && root.matches('label, legend') ? [root] : root.querySelectorAll ? root.querySelectorAll('label, legend') : [];
  ls.forEach(x => x.childNodes.forEach(n => { if (n.nodeType === 3 && /\(&?[A-Za-z0-9]\)/.test(n.nodeValue)) n.nodeValue = tx(n.nodeValue); }));
};
let accelObs = null;
const watchAccel = () => {
  if (accelObs || !window.MutationObserver) return;
  accelObs = new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) deaccel(n); });
  const go = () => { const st = stage() || document.body; accelObs.observe(st, {childList: true, subtree: true}); };
  if (stage()) go(); else setTimeout(go, 0);
};

/* 菜单：去掉快捷键标记，并按文字自动配一个图标 */
const MENU_IC = [[/^打开|^查看$|^浏览/, 'go'], [/属性/, 'props'], [/证据|存证/, 'evidence'], [/删除|移除|清空/, 'trash'], [/剪切/, 'cut'], [/复制/, 'copy'], [/粘贴/, 'paste'], [/重命名/, 'rename'], [/刷新/, 'refresh'], [/新建|新窗口|新任务|撰写/, 'plus'], [/搜索|查找/, 'find'], [/打印/, 'print'], [/另存为|保存/, 'save'], [/还原|撤销/, 'reset'], [/发送/, 'send'], [/选项|设置|帐户管理/, 'settings'], [/关于|帮助/, 'info'], [/关闭|退出/, 'close'], [/注销/, 'logoff'], [/资料/, 'user'], [/消息记录|历史/, 'history'], [/收藏/, 'star'], [/全选/, 'list'], [/图标|平铺/, 'grid'], [/详细信息/, 'list'], [/睡眠|待机/, 'standby'], [/关机/, 'power'], [/重启|重新启动/, 'restart'], [/邮件/, 'mail'], [/源文件/, 'code'], [/停止/, 'stop'], [/字数/, 'font'], [/时间|日期/, 'history'], [/自动换行|状态栏/, 'list']];
M.menuItems = (items, o) => (items || []).map(it => {
  if (!it || it === '-' || it.sep || typeof it !== 'object') return it;
  const t = tx(it.t);
  let i = it.ic;
  if (!i && !it.on) { const hit = MENU_IC.find(([re]) => re.test(t)); if (hit) i = hit[1]; }
  return Object.assign({}, it, {t, ic: i});
});

/* ---------------- 开机：UEFI 自检 → 转圈启动画面 ---------------- */
M.boot = async quick => {
  const c = C(), st = stage(), B = G().boot || {};
  c.setReady(false); WK.closeAll(); WK.closeMenu();
  c.setPhase('boot');
  st.innerHTML = `<div class="wk-uefi"><div class="wk-uefi-h"><b>${esc(B.biosLogo || 'UEFI')}</b><span>${esc(B.biosSub || 'Firmware Interface')}</span></div><pre></pre><div class="wk-uefi-f"><span class="wk-bios-del">按 <b>DEL</b> 或 <b>F2</b> 进入固件设置</span><span>${esc(L('os'))}</span></div></div>`;
  const pre = st.querySelector('pre');
  let wantSetup = false;
  const delKey = e => { if (e.key === 'Delete' || e.key === 'Del' || e.key === 'F2') { wantSetup = true; e.preventDefault(); } };
  document.addEventListener('keydown', delKey, true);
  st.querySelector('.wk-uefi').addEventListener('click', e => { if (e.target.closest('.wk-bios-del')) { wantSetup = true; e.target.closest('.wk-bios-del').classList.add('on'); } });
  const lines = quick ? ['Resume from S3 (Suspend to RAM) ...', 'Restoring device context ... OK', '', 'Press DEL to enter SETUP']
    : (B.bios || ['UEFI BIOS v3.20  (C) 2026', 'CPU : Intel(R) Core(TM) Ultra 7 265K', 'Memory : 32768MB OK (DDR5-5600, Dual Channel)', '', 'NVMe : SSD 990 PRO 1TB', 'USB Devices : 1 Keyboard, 1 Mouse', 'Secure Boot : Enabled   TPM 2.0 : Ready', '', 'Press DEL to enter SETUP']);
  for (const l of lines) { pre.innerHTML += (/<[a-z]/i.test(l) ? l : esc(l)) + '\n'; await sleep(RM ? 30 : quick ? 90 : 150 + Math.random() * 90); }
  pre.innerHTML = pre.innerHTML.replace(/Press DEL to enter SETUP/i, '<span class="wk-bios-del" style="cursor:pointer">$&</span>');
  await sleep(RM ? 250 : quick ? 500 : 900);
  document.removeEventListener('keydown', delKey, true);
  if (wantSetup && WK.biosSetup) { try { await WK.biosSetup(); } catch (e) { console.error(e); } }
  st.innerHTML = `<div class="wk-mboot">${logoHTML()}<b class="wk-mboot-n">${esc(L('os'))}</b>${B.edition ? `<em class="wk-mboot-e">${esc(B.edition)}</em>` : ''}${spinHTML()}<small>${quick ? '正在恢复' : ''}</small>${B.copyright ? `<span class="wk-mboot-c">${esc(B.copyright)}</span>` : ''}</div>`;
  await sleep(RM ? 300 : quick ? 1200 : 2600);
  if (quick && S().vars.__user) return c.enterDesk(true);
  const lg = B.login || {};
  if (lg.auto) { S().vars.__user = lg.auto; return c.enterDesk(false); }
  WK.login();
};

/* ---------------- 锁屏 → 登录 ---------------- */
M.login = () => {
  const c = C(), st = stage(), us = users();
  c.setReady(false); WK.closeAll();
  S().vars.__user = null; c.setPhase('login');
  const d = WK.now();
  st.innerHTML = `<div class="wk-lock"><div class="wk-lock-wall"></div>
    <div class="wk-lock-face" tabindex="0"><div class="wk-lock-time">${WK.hm(d)}</div><div class="wk-lock-date">${d.getMonth() + 1}月${d.getDate()}日 星期${WEEK[d.getDay()]}</div><div class="wk-lock-hint">${coarse() ? '向上轻扫或点一下解锁' : '点击或按任意键解锁'}</div></div>
    <div class="wk-lock-sign"><div class="wk-ls-box"></div><div class="wk-ls-users"></div><div class="wk-ls-tools"><button class="wk-ls-b" title="网络" disabled>${WK.IC.net}</button><button class="wk-ls-b" title="辅助功能" disabled>${WK.IC.access}</button><button class="wk-ls-b wk-ls-pwr" title="电源">${WK.IC.power}</button></div></div></div>`;
  const root = st.querySelector('.wk-lock'), box = root.querySelector('.wk-ls-box'), ul = root.querySelector('.wk-ls-users');
  wallInto(root.querySelector('.wk-lock-wall'));
  let cur = 0, busy = false;
  const signIn = async u => {
    if (busy) return; busy = true;
    box.innerHTML = `<span class="wk-ls-av">${userPic(u)}</span><b class="wk-ls-n">${esc(u.name)}</b>${spinHTML()}<div class="wk-ls-wel">欢迎</div>`;
    ul.hidden = true; root.classList.add('going');
    await sleep(RM ? 80 : 700);
    c.enterDesk(false, u.id);
  };
  const draw = () => {
    const u = us[cur];
    box.innerHTML = `<span class="wk-ls-av">${userPic(u)}</span><b class="wk-ls-n">${esc(u.name)}</b>` + (u.pw
      ? `<div class="wk-ls-pin"><input type="password" autocomplete="off" spellcheck="false" placeholder="${esc(u.pinLabel || 'PIN')}" aria-label="${esc(u.pinLabel || 'PIN')}"><button class="wk-ls-go" title="登录" aria-label="登录">${WK.IC.go}</button></div><div class="wk-ls-msg" aria-live="polite"></div><button class="wk-ls-link">我忘记了我的 PIN</button>`
      : `<button class="wk-ls-btn">登录</button>`);
    ul.innerHTML = us.length > 1 ? us.map((x, i) => `<button class="wk-ls-u${i === cur ? ' on' : ''}" data-i="${i}"><span>${userPic(x)}</span><b>${esc(x.name)}</b></button>`).join('') : '';
    ul.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { cur = +b.dataset.i; WK.sfx && WK.sfx.click(); draw(); });
    if (!u.pw) { const b = box.querySelector('.wk-ls-btn'); b.onclick = () => { WK.sfx && WK.sfx.click(); signIn(u); }; if (root.classList.contains('up')) setTimeout(() => b.focus(), 30); return; }
    const pin = box.querySelector('.wk-ls-pin'), inp = pin.querySelector('input'), msg = box.querySelector('.wk-ls-msg');
    const tryPw = () => {
      if (WK.pwOK(inp.value, u.pw)) { WK.sfx && WK.sfx.unlock(); signIn(u); return; }
      WK.sfx && WK.sfx.err(); inp.value = '';
      msg.innerHTML = `${esc(u.pinLabel || 'PIN')} 不正确。请重试。${u.hint ? `<br><span>提示：${esc(u.hint)}</span>` : ''}`;
      pin.classList.remove('wk-shake'); void pin.offsetWidth; pin.classList.add('wk-shake');
      inp.focus();
    };
    pin.querySelector('.wk-ls-go').onclick = tryPw;
    inp.onkeydown = e => { if (e.key === 'Enter') tryPw(); };
    box.querySelector('.wk-ls-link').onclick = () => { msg.innerHTML = `<span>提示：${esc(u.hint || '（没有设置提示）')}</span>`; inp.focus(); };
    if (root.classList.contains('up')) setTimeout(() => inp.focus(), 30);
  };
  draw();
  /* 点击 / 按键：锁屏上滑，露出登录 */
  const unlock = e => {
    if (root.classList.contains('up') || !root.isConnected) return;
    if (e && e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return;
    root.classList.add('up'); WK.sfx && WK.sfx.click();
    document.removeEventListener('keydown', unlock, true);
    if (e && e.type === 'keydown') e.preventDefault();
    setTimeout(() => { const f = box.querySelector('input, .wk-ls-btn'); f && f.focus(); }, RM ? 30 : 420);
  };
  root.querySelector('.wk-lock-face').addEventListener('click', unlock);
  document.addEventListener('keydown', unlock, true);
  root.querySelector('.wk-ls-pwr').onclick = e => menuAbove(e.currentTarget, [{t: '关机', ic: 'power', fn: () => WK.shutdown(true)}, {t: '重启', ic: 'restart', fn: () => WK.boot(false)}], {cls: 'wk-pwmenu'}, true);
};
/* 进桌面之前的“欢迎”：盖在刚画好的桌面上，淡出 */
M.welcome = async () => {
  const st = stage(), u = C().curUser();
  const wel = h('div', 'wk-lock up going wk-mwel', `<div class="wk-lock-wall"></div><div class="wk-lock-sign"><div class="wk-ls-box"><span class="wk-ls-av">${userPic(u)}</span><b class="wk-ls-n">${esc(u.name || '')}</b>${spinHTML()}<div class="wk-ls-wel">欢迎</div></div></div>`);
  wallInto(wel.querySelector('.wk-lock-wall'));
  st.appendChild(wel); WK.sfx && WK.sfx.startup();
  await sleep(RM ? 200 : 1500);
  wel.classList.add('out'); setTimeout(() => wel.remove(), RM ? 60 : 650);
};

/* ---------------- 桌面外壳：居中任务栏 ---------------- */
M.shellHTML = () => `<div class="wk-screen wk-mscreen"><div class="wk-wall"></div><div class="wk-icons" role="list"></div><div class="wk-desk"></div><div class="wk-start" hidden></div><div class="wk-nc" hidden></div><div class="wk-balloon"></div><div class="wk-sub"></div><div class="wk-tip" hidden></div><div class="wk-bar"><div class="wk-tb-mid"><button class="wk-sbtn" title="${esc(L('start'))}" aria-label="${esc(L('start'))}">${logoHTML()}</button><button class="wk-tb-search" title="搜索" aria-label="搜索"><i>${WK.IC.find}</i><span>搜索</span></button><div class="wk-pins"></div><div class="wk-tasks"></div></div><div class="wk-ql" hidden><button class="wk-ql-d"></button><button class="wk-ql-ie"></button></div><div class="wk-tray"></div><button class="wk-showdesk" title="显示桌面" aria-label="显示桌面"></button></div></div>`;
/* 窗口 id → 任务栏上固定的程序 */
const appOf = id => /^ie(#|$)/.test(id) ? 'browser' : (id === 'mail' || /^compose/.test(id)) ? 'mail' : (id === 'im' || /^chat:/.test(id) || id === 'immgr' || /^improf:/.test(id)) ? 'im' : /^ex\d+$/.test(id) ? 'explorer' : id;
let PINS = [];
const pinList = () => {
  const R = WK._R || {}, g = G();
  const def = [{n: '文件资源管理器', ic: 'explorer', open: 'explorer'}, {n: L('browser'), ic: 'ie', open: 'browser'}, (R.mails || []).length ? {n: L('mail'), ic: 'mail', open: 'mail'} : null, (R.ims || []).length ? {n: L('im'), ic: 'im', open: 'im'} : null];
  return (Array.isArray(g.taskbar) ? g.taskbar : def).filter(Boolean).filter(p => { try { return !p.when || p.when(S(), WK); } catch (e) { return false; } }).map(p => {
    const key = typeof p.open === 'string' ? p.open : (p.id || p.n);
    const match = typeof p.win === 'function' ? p.win : p.win ? (id => new RegExp(p.win).test(id)) : (id => appOf(id) === key || id === key || id.startsWith(key + ':'));
    return Object.assign({}, p, {key, match});
  });
};
const syncTasks = () => {
  const tasks = $('.wk-tasks'); if (!tasks) return;
  const by = new Map();
  for (const w of Object.values(WK.wins)) {
    if (!w.tb) continue;
    const p = PINS.find(x => x.match(w.id));
    w.tb.classList.toggle('wk-pinned', !!p);
    if (p) { if (!by.has(p)) by.set(p, []); by.get(p).push(w); }
  }
  for (const p of PINS) {
    const Lw = by.get(p) || []; p.wins = Lw; if (!p.el) continue;
    p.el.classList.toggle('run', Lw.length > 0);
    p.el.classList.toggle('multi', Lw.length > 1);
    p.el.classList.toggle('wk-act', Lw.some(w => w.tb.classList.contains('wk-act')));
    p.el.classList.toggle('wk-flash', Lw.some(w => w.tb.classList.contains('wk-flash')));
  }
};
const renderPins = () => {
  const box = $('.wk-pins'); if (!box) return;
  PINS = pinList();
  box.innerHTML = '';
  for (const p of PINS) {
    const b = p.el = h('button', 'wk-pin', `<i>${ic(p.ic || 'app')}</i>`);
    b.title = p.n || ''; b.setAttribute('aria-label', p.n || '');
    const fresh = () => WK.launch(p.open);
    b.onclick = e => {
      const Lw = p.wins || [];
      if (!Lw.length || e.shiftKey) return fresh();
      if (Lw.length === 1) return Lw[0].tb.click();
      menuAbove(b, Lw.map(w => ({t: w.title || p.n, ic: w.el.querySelector('.wk-ti').innerHTML, on: false, fn: () => { if (w.min) WK.restore(w.id); else WK.focus(w.id); }})).concat(['-', {t: '新窗口', ic: 'plus', fn: fresh}]), {cls: 'wk-tbmenu'});
    };
    b.onauxclick = e => { if (e.button === 1) fresh(); };
    box.appendChild(b);
  }
  syncTasks();
};
/* 悬停提示（任务栏、托盘） */
let tipT = 0;
const tipFor = el => {
  const tip = $('.wk-tip'); if (!tip) return;
  if (el.hasAttribute('title')) { el.dataset.tip = el.getAttribute('title'); el.removeAttribute('title'); }
  const t = el.dataset.tip; if (!t) return;
  clearTimeout(tipT);
  const show = () => {
    if (!el.isConnected) return;
    tip.textContent = t; tip.hidden = false;
    const r = el.getBoundingClientRect(), tr = tip.getBoundingClientRect(), sr = tip.parentNode.getBoundingClientRect();
    tip.style.left = Math.max(6, Math.min(sr.width - tr.width - 6, r.left - sr.left + r.width / 2 - tr.width / 2)) + 'px';
    tip.style.top = (r.top - sr.top - tr.height - 10) + 'px';
  };
  if (!tip.hidden) show(); else tipT = setTimeout(show, 380);
};
const tipHide = () => { clearTimeout(tipT); const tip = $('.wk-tip'); if (tip) tip.hidden = true; };
M.shellReady = resume => {
  const bar = $('.wk-bar'); if (!bar) return;
  renderPins();
  const tasks = $('.wk-tasks');
  if (window.MutationObserver) new MutationObserver(syncTasks).observe(tasks, {childList: true, subtree: true, attributes: true, attributeFilter: ['class']});
  $('.wk-tb-search').onclick = () => { const m = $('.wk-start'); if (m && m.hidden) $('.wk-sbtn').click(); const i = $('.wk-ms-search input'); i && i.focus(); };
  $('.wk-showdesk').onclick = () => $('.wk-ql-d').click();
  const TIPSEL = '.wk-tbb, .wk-pin, .wk-sbtn, .wk-tb-search, .wk-tri, .wk-clock, .wk-nbell, .wk-showdesk';
  bar.addEventListener('mouseover', e => { const el = e.target.closest(TIPSEL); if (el) tipFor(el); });
  bar.addEventListener('mouseout', e => { const el = e.target.closest(TIPSEL); if (el && !el.contains(e.relatedTarget)) tipHide(); });
  bar.addEventListener('pointerdown', tipHide, true);
  $('.wk-screen').addEventListener('pointerdown', e => { if (!e.target.closest('.wk-nc') && !e.target.closest('.wk-nbell')) hideNC(); });
  setTimeout(() => { for (const el of $$(TIPSEL, bar)) if (el.hasAttribute('title')) { el.dataset.tip = el.getAttribute('title'); el.removeAttribute('title'); } }, 0);
};

/* ---------------- 托盘：图标、两行时钟、通知中心 ---------------- */
M.renderTray = (t, Lst) => {
  const g = G();
  t.innerHTML = Lst.map((x, i) => `<button class="wk-tri${x.blink ? ' wk-blink' : ''}" data-i="${i}" data-id="${esc(x.id || '')}" data-tip="${esc(x.title || '')}" aria-label="${esc(x.title || '')}">${ic(x.ic || 'app')}</button>`).join('')
    + `<button class="wk-clock" aria-label="日期和时间"><b></b><small></small></button><button class="wk-nbell${unseen ? ' has' : ''}" data-tip="通知" aria-label="通知">${WK.IC.bell}<em ${unseen ? '' : 'hidden'}>${unseen > 9 ? '9+' : unseen}</em></button>`;
  $$('.wk-tri', t).forEach(b => b.onclick = e => { e.stopPropagation(); call(Lst[+b.dataset.i].onClick, WK); });
  const c = $('.wk-clock', t);
  c.onclick = e => { e.stopPropagation(); if (typeof g.onClock === 'function') call(g.onClock, WK, c); };
  $('.wk-nbell', t).onclick = e => { e.stopPropagation(); toggleNC(); };
  M.tickClock(c, WK.now());
};
M.tickClock = (c, d) => {
  const b = c.firstElementChild, s = c.lastElementChild; if (!b || !s) return;
  const hm = WK.hm(d), dt = fmtDate(d);
  if (b.textContent !== hm) b.textContent = hm;
  if (s.textContent !== dt) s.textContent = dt;
  c.dataset.tip = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 星期${WEEK[d.getDay()]}`;
};
/* 通知中心：收集 WK.balloon 弹过的通知 */
const notes = M.notes = []; let unseen = 0;
M.onBalloon = n => {
  const last = notes[0];
  if (last && last.title === n.title && last.html === n.html) { last.at = WK.hm(); }
  else { notes.unshift({title: n.title, html: n.html, icon: n.icon, onClick: n.onClick, at: WK.hm()}); if (notes.length > 30) notes.pop(); }
  const nc = $('.wk-nc');
  if (nc && !nc.hidden) drawNC(); else { unseen++; const b = $('.wk-nbell'); if (b) { b.classList.add('has'); const em = b.querySelector('em'); if (em) { em.hidden = false; em.textContent = unseen > 9 ? '9+' : unseen; } } }
  refreshSessions();
};
const hideNC = M.hideNC = () => { const nc = $('.wk-nc'); if (nc && !nc.hidden) { nc.hidden = true; nc.innerHTML = ''; } };
const calHTML = d => {
  const y = d.getFullYear(), m = d.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  let cells = ''; for (let i = 0; i < first; i++) cells += '<i></i>';
  for (let i = 1; i <= days; i++) cells += `<i class="${i === d.getDate() ? 'on' : ''}">${i}</i>`;
  return `<div class="wk-nc-cal"><b>${y}年${m + 1}月</b><div class="wk-nc-w">${Array.from(WEEK).map(x => `<i>${x}</i>`).join('')}</div><div class="wk-nc-d">${cells}</div></div>`;
};
const dlgIc = i => ({info: 'dinfo', warn: 'dwarn', err: 'derr', q: 'dq', lock: 'dlock'}[i] || i);
const drawNC = () => {
  const nc = $('.wk-nc'); if (!nc) return;
  nc.innerHTML = `<div class="wk-nc-h"><b>通知</b><button class="wk-nc-clr" ${notes.length ? '' : 'disabled'}>全部清除</button></div><div class="wk-nc-l">${notes.length ? notes.map((n, i) => `<div class="wk-nc-i" data-i="${i}" tabindex="0"><i>${ic(dlgIc(n.icon), 'dinfo')}</i><div><b></b><p>${n.html}</p></div><em>${esc(n.at)}</em></div>`).join('') : '<p class="wk-nc-none">没有新通知</p>'}</div>${calHTML(WK.now())}`;
  nc.querySelectorAll('.wk-nc-i').forEach(el => { const n = notes[+el.dataset.i]; el.querySelector('b').textContent = n.title; el.onclick = () => { hideNC(); call(n.onClick); }; });
  nc.querySelector('.wk-nc-clr').onclick = () => { notes.length = 0; drawNC(); };
};
const toggleNC = () => {
  const nc = $('.wk-nc'); if (!nc) return;
  if (!nc.hidden) return hideNC();
  WK.hideStart(); WK.sfx && WK.sfx.click();
  unseen = 0; const b = $('.wk-nbell'); if (b) { b.classList.remove('has'); const em = b.querySelector('em'); if (em) em.hidden = true; }
  nc.hidden = false; drawNC();
};

/* ---------------- 开始菜单 ---------------- */
const REC_OPEN = ['recall', 'search', 'run'];   /* 剧情蓝图、帮助和支持放在“已固定”里，好找 */
const REC_SUB = {recall: '主角一路上想过的事', blueprint: '作者工具：剧情节点总览', help: '怎么玩、卡住了怎么办', search: '按文件名或内容查找文件', run: '输入名称直接打开'};
M.startMenu = (m, d) => {
  const g = G(), u = d.u || {};
  hideNC();
  const key = x => typeof x.open === 'string' ? x.open : x.n;
  const seen = new Set(), pinned = [], rec = [];
  for (const x of d.left.concat(d.right)) {
    if (!x || x.sep) continue; const k = key(x); if (seen.has(k)) continue; seen.add(k);
    (REC_OPEN.includes(x.open) ? rec : pinned).push(x);
  }
  const all = []; const seenA = new Set();
  for (const x of d.progs.concat(pinned, rec)) { if (!x || x.sep || seenA.has(x.n)) continue; seenA.add(x.n); all.push(x); }
  all.sort((a, b) => String(a.n).localeCompare(String(b.n), 'zh-Hans-CN'));
  const tile = (x, i, cls) => `<button class="${cls}" data-k="${i}"><i>${ic(x.ic || 'app')}</i><span>${esc(x.n)}</span>${cls === 'wk-ms-r' ? `<small>${esc(x.sub || REC_SUB[x.open] || '')}</small>` : ''}</button>`;
  m.innerHTML = `<div class="wk-ms"><label class="wk-ms-search"><i>${WK.IC.find}</i><input type="text" placeholder="搜索应用、设置和文档" spellcheck="false" autocomplete="off" aria-label="搜索"></label>
    <div class="wk-ms-main"><div class="wk-ms-sec"><b>已固定</b><button class="wk-ms-allb">所有应用<i>${WK.IC.chevr}</i></button></div><div class="wk-ms-grid">${pinned.map((x, i) => tile(x, 'p' + i, 'wk-ms-t')).join('')}</div>${rec.length ? `<div class="wk-ms-sec"><b>推荐的项目</b></div><div class="wk-ms-rec">${rec.map((x, i) => tile(x, 'r' + i, 'wk-ms-r')).join('')}</div>` : ''}</div>
    <div class="wk-ms-all" hidden><div class="wk-ms-sec"><b>所有应用</b><button class="wk-ms-back"><i>${WK.IC.chevl}</i>返回</button></div><div class="wk-ms-list">${all.map((x, i) => tile(x, 'a' + i, 'wk-ms-a')).join('')}</div></div>
    <div class="wk-ms-res" hidden></div>
    <div class="wk-ms-foot"><button class="wk-ms-user"><span>${userPic(u)}</span><b>${esc(u.name || '')}</b></button><button class="wk-ms-pwr" title="电源" aria-label="电源">${WK.IC.power}</button></div></div>`;
  m.hidden = false; $('.wk-sbtn').classList.add('on');
  const q = s => m.querySelector(s);
  const pick = k => ({p: pinned, r: rec, a: all, s: results})[k[0]][+k.slice(1)];
  let results = [];
  const run = x => { WK.hideStart(); if (!x) return; if (x.fn) return call(x.fn); WK.launch(x.open); };
  m.onclick = e => { const b = e.target.closest('[data-k]'); if (b) run(pick(b.dataset.k)); };
  m.onkeydown = e => { if (e.key === 'Escape' && !document.querySelector('.wk-menu')) WK.hideStart(); };
  const main = q('.wk-ms-main'), allP = q('.wk-ms-all'), res = q('.wk-ms-res'), inp = q('.wk-ms-search input');
  q('.wk-ms-allb').onclick = () => { main.hidden = true; allP.hidden = false; };
  q('.wk-ms-back').onclick = () => { allP.hidden = true; main.hidden = false; };
  /* 搜索：先筛程序；回车或点最后一项 → 交给“搜索”程序按文件名查（会照常触发 search 事件） */
  const fileSearch = v => { const w = WK.apps.search && WK.apps.search({name: v}); const b = w && w.body.querySelector('.sr-go'); if (b) b.click(); };
  const doSearch = () => {
    const v = inp.value.trim();
    if (!v) { res.hidden = true; main.hidden = !allP.hidden; return; }
    main.hidden = true; allP.hidden = true; res.hidden = false;
    const lv = v.toLowerCase();
    results = all.filter(x => String(x.n).toLowerCase().includes(lv) || (typeof x.open === 'string' && x.open.toLowerCase().includes(lv))).slice(0, 8);
    results.push({n: `在文件中搜索“${v}”`, ic: 'find', fn: () => fileSearch(v)});
    res.innerHTML = `<div class="wk-ms-sec"><b>最佳匹配</b></div><div class="wk-ms-list">${results.map((x, i) => tile(x, 's' + i, 'wk-ms-a' + (i ? '' : ' on'))).join('')}</div>`;
  };
  inp.oninput = doSearch;
  inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); run(results[0]); } if (e.key === 'Escape') WK.hideStart(); };
  /* 用户：注销；电源：睡眠 / 关机 / 重启（每次现取 WK.shutdown，游戏可以接管它） */
  const up = (el, items, right) => menuAbove(el, items, {cls: 'wk-pwmenu'}, right);
  q('.wk-ms-user').onclick = e => up(e.currentTarget, [{t: '更改帐户设置', ic: 'settings', fn: () => { WK.hideStart(); WK.apps.ctrl && WK.apps.ctrl(); }}, '-', {t: '注销', ic: 'logoff', fn: () => { WK.hideStart(); WK.logoff(); }}]);
  const pw = r => () => { WK.hideStart(); WK._pwrChoice = {r, t: Date.now()}; WK.shutdown(); };
  q('.wk-ms-pwr').onclick = e => up(e.currentTarget, [{t: '睡眠', ic: 'standby', fn: pw('standby')}, {t: '关机', ic: 'power', fn: pw('off')}, {t: '重启', ic: 'restart', fn: pw('restart')}], true);
  if (!coarse()) setTimeout(() => { if (inp.isConnected) inp.focus({preventScroll: true}); }, 30);
};

/* ---------------- 各程序画完界面后的二次加工（WK._skin 调过来） ---------------- */
IM.perf = LN('<path d="M3 18h5.500l3-9 5 15 3.500-10 2 4H29"/>').replace(/(\.\d)00\b/g, '$1');
IM.person = LN('<circle cx="16" cy="11" r="5.500"/><path d="M5.500 27a10.500 10.500 0 0 1 21 0"/>').replace(/(\.\d)00\b/g, '$1');
const skin = M.skin = {};
/* 现代布局比 XP 多了侧栏：窗口不够大时就地放大（不超过桌面，最大化 / 窄屏不动） */
const grow = (w, W, H) => {
  const el = w.el, layer = el.parentNode; if (!layer || w.max || narrow()) return;
  const LW = layer.clientWidth, LH = layer.clientHeight, cw = el.offsetWidth, ch = el.offsetHeight, ww = Math.min(W, LW - 8), wh = Math.min(H, LH - 8);
  if (ww > cw) { el.style.width = ww + 'px'; el.style.left = Math.round(Math.max(2, Math.min(LW - ww - 4, el.offsetLeft - (ww - cw) / 2))) + 'px'; }
  if (wh > ch) { el.style.height = wh + 'px'; el.style.top = Math.round(Math.max(2, Math.min(LH - wh - 4, el.offsetTop - (wh - ch) / 2))) + 'px'; }
};
const cb = (cls, icon, label, title) => { const b = h('button', 'wk-cb' + (cls ? ' ' + cls : ''), `<i>${WK.IC[icon] || ''}</i>${label != null && label !== '' ? `<span>${esc(label)}</span>` : ''}`); if (title || label) { b.title = title || label; b.setAttribute('aria-label', title || label); } return b; };
const sep = () => h('span', 'wk-mx-sep');
/* 把菜单定位到按钮上方（开始菜单底部、任务栏） */
const menuAbove = (el, items, o, right) => {
  const r = el.getBoundingClientRect(), m = WK.menu(r.left, r.top, items, o); if (!m) return m;
  const mr = m.getBoundingClientRect();
  m.style.top = Math.max(2, r.top - mr.height - 6) + 'px';
  m.style.left = Math.max(2, Math.min(innerWidth - mr.width - 2, right ? r.right - mr.width : r.left + r.width / 2 - mr.width / 2)) + 'px';
  return m;
};
M.menuAbove = menuAbove;
/* “⋯”：把窗口原来的菜单栏（文件 / 编辑 / 查看 / 工具……）摊平成一个菜单 */
const moreMenu = (w, el) => {
  const box = w.body.querySelector('.wk-mbar-box'), menus = (box && box._menus) || [], items = [];
  for (const [t, its] of menus) {
    let Lm = []; try { Lm = (typeof its === 'function' ? its() : its) || []; } catch (e) {}
    Lm = Lm.filter(x => x && x !== '-' && !x.sep && !x.dis && x.fn);
    if (!Lm.length) continue;
    if (items.length) items.push('-');
    items.push(...Lm);
  }
  if (!items.length) items.push({t: '（没有更多选项）', dis: true});
  const r = el.getBoundingClientRect();
  return WK.menu(r.right - 190, r.bottom + 3, items);
};
/* 资源管理器左侧的导航窗格 */
const navPane = (cur, nav) => {
  const R0 = WK.fsRoot && WK.fsRoot(), desk = WK.fsDesktop && WK.fsDesktop(), docs = WK.fsDocs && WK.fsDocs();
  const inside = n => { for (let x = cur; x; x = x._parent) if (x === n) return true; return false; };
  const inDesk = !!desk && inside(desk), inDocs = !!docs && !inDesk && inside(docs);
  const items = [];
  if (desk) items.push({n: '桌面', ic: 'desktop', go: desk._p || '桌面', on: inDesk});
  if (docs) items.push({n: L('docs'), ic: 'docs', go: docs._p || '我的文档', on: inDocs});
  if (items.length) items.push({sep: 1});
  items.push({n: L('pc'), ic: 'pc', go: '我的电脑', on: cur === WK._PC});
  for (const k of (R0 ? WK.fsKids(R0) : [])) items.push({n: WK.dispName(k), html: WK.nodeIcon(k), go: k._p, sub: 1, on: !inDesk && !inDocs && inside(k)});
  items.push({sep: 1}, {n: L('bin'), ic: 'bin', bin: 1, on: cur === WK._BIN});
  if (G().evidence) items.push({n: L('evidence'), ic: 'evidence', app: 'evidence'});
  const el = h('div', 'wk-mx-np', items.map((x, i) => x.sep ? '<hr>' : `<a class="${x.sub ? 'sub ' : ''}${x.on ? 'on' : ''}" data-i="${i}" tabindex="0"><i>${x.html || ic(x.ic)}</i><span>${esc(x.n)}</span></a>`).join(''));
  el.onclick = e => { const a = e.target.closest('[data-i]'); if (!a) return; const x = items[+a.dataset.i]; if (x.bin) return WK.apps.bin(); if (x.app) return WK.launch(x.app); nav(x.go); };
  return el;
};
const searchBox = (label, fn) => { const s = h('button', 'wk-mx-search', `<span>在 ${esc(label)} 中搜索</span><i>${WK.IC.find}</i>`); s.onclick = fn; return s; };

skin.explorer = (w, x) => {
  const b = w.body, q = s => b.querySelector(s);
  const tb = q('.wk-ex-tb'), main = q('.wk-ex-main'), side = q('.wk-ex-side'), sbar = q('.wk-sbar'), adf = q('.wk-ad-f'), inp = adf.querySelector('input');
  const selNode = () => x.kids.find(k => k.id === x.st.sel);
  const act = a => { const el = side.querySelector(`[data-act="${a}"]`); if (el) { el.click(); return true; } return false; };
  /* 第一行：后退 前进 向上 刷新 ｜ 面包屑地址栏 ｜ 搜索 */
  const nav = h('div', 'wk-mx-nav');
  const ref = cb('', 'refresh', '', '刷新'); ref.onclick = () => x.draw();
  const chain = [];
  if (x.isPC) chain.push({n: L('pc'), p: '我的电脑'});
  else {
    const R0 = WK.fsRoot(), desk = WK.fsDesktop(), docs = WK.fsDocs(), tmp = []; let n = x.cur;
    for (; n && n !== R0; n = n._parent) { tmp.unshift({n: n === desk ? '桌面' : n === docs ? L('docs') : WK.dispName(n), p: n._p}); if (n._virtual || n === desk || n === docs) { n = null; break; } }
    if (n === R0) chain.push({n: L('pc'), p: '我的电脑'});
    chain.push(...tmp);
  }
  const shown = chain.length > 4 ? [chain[0], {n: '…'}].concat(chain.slice(-2)) : chain;
  const crumbs = h('div', 'wk-mx-crumbs', shown.map((c, i) => `${i ? `<em>${WK.IC.chevr}</em>` : ''}<button data-p="${esc(c.p || '')}" ${c.p ? '' : 'disabled'}>${esc(c.n)}</button>`).join(''));
  crumbs.onclick = e => { const bt = e.target.closest('button[data-p]'); if (bt && bt.dataset.p) { e.stopPropagation(); x.nav(bt.dataset.p); } else { adf.classList.add('edit'); inp.focus(); } };
  inp.addEventListener('blur', () => adf.classList.remove('edit'));
  adf.appendChild(crumbs);
  nav.append(q('.wk-b-back'), q('.wk-b-fwd'), q('.wk-b-up'), ref, adf, searchBox(x.title, () => q('.wk-b-search').click()));
  /* 第二行：命令栏 */
  const cmd = h('div', 'wk-mx-cmd');
  const bNew = cb('wide', 'newitem', '新建'); bNew.onclick = () => act('newdir') || WK.msg('新建文件夹', '无法创建文件夹：拒绝访问。<br><small>（这台电脑的磁盘被设置为只读。）</small>', 'err');
  const dead = (i, t) => { const z = cb('', i, '', t); z.disabled = true; return z; };
  const bDel = cb('', 'trash', '', '删除'); bDel.onclick = () => act('del');
  const bEv = cb('wide ev', 'evidence', ' '); bEv.onclick = () => act('ev');
  const bProp = cb('', 'props', '', '属性'); bProp.onclick = () => { const n = selNode(); if (n) return WK.apps.props(n); if (x.isPC) return act('sysinfo'); WK.apps.props(x.cur); };
  const bSort = cb('wide', 'sort', '排序'); bSort.disabled = true;
  const bView = q('.wk-b-view'); bView.classList.add('wk-cb', 'wide'); bView.innerHTML = `<i>${WK.IC.grid}</i><span>查看</span><em>${WK.IC.chevd}</em>`;
  const bMore = cb('', 'more', '', '查看更多'); bMore.onclick = () => moreMenu(w, bMore);
  cmd.append(bNew, sep(), dead('cut', '剪切'), dead('copy', '复制'), dead('paste', '粘贴'), dead('rename', '重命名'), bDel, sep(), bEv, bProp, sep(), bSort, bView, bMore);
  b.insertBefore(cmd, tb); b.insertBefore(nav, cmd);
  main.insertBefore(navPane(x.cur, x.nav), side);
  /* 状态栏：项目数、选中项、视图切换 */
  const first = sbar.firstElementChild; if (first) first.textContent = first.textContent.replace('个对象', '个项目');
  const selInfo = h('span', 'wk-mx-selinfo'); sbar.insertBefore(selInfo, sbar.children[1] || null);
  const vs = h('span', 'wk-mx-views', `<button data-v="details" title="详细信息" class="${x.st.view === 'details' ? 'on' : ''}">${WK.IC.list}</button><button data-v="icons" title="图标" class="${x.st.view === 'icons' ? 'on' : ''}">${WK.IC.grid}</button>`);
  vs.onclick = e => { const t = e.target.closest('[data-v]'); if (t) x.setView(t.dataset.v); };
  if (!x.isPC) sbar.appendChild(vs);
  const upd = () => {
    const n = selNode();
    bDel.disabled = !n;
    bEv.hidden = !(n && n.ev);
    if (n && n.ev) { const has = WK.hasEv(n.ev.id); bEv.disabled = has; bEv.querySelector('span').textContent = has ? `已在${L('evidence')}中` : `添加到${L('evidence')}`; }
    selInfo.textContent = n ? `已选择 1 个项目${n.t !== 'dir' && WK.metaOf(n).size ? '　' + WK.metaOf(n).size : ''}` : '';
  };
  upd();
  if (window.MutationObserver) new MutationObserver(upd).observe(side, {childList: true});
};

skin.bin = (w, x) => {
  const b = w.body, q = s => b.querySelector(s), tb = q('.wk-ex-tb'), main = q('.wk-ex-main'), side = q('.wk-ex-side'), adf = q('.wk-ad-f');
  const dead = (i, t) => { const z = cb('', i, '', t); z.disabled = true; return z; };
  const nav = h('div', 'wk-mx-nav');
  adf.appendChild(h('div', 'wk-mx-crumbs', `<button disabled>${esc(L('bin'))}</button>`));
  nav.append(dead('back', '后退'), dead('fwd', '前进'), dead('up', '向上'), adf, searchBox(L('bin'), () => q('.wk-b-search').click()));
  const cmd = h('div', 'wk-mx-cmd');
  const bE = cb('wide', 'trash', `清空${L('bin')}`); bE.onclick = () => q('.wk-bn-empty').click();
  const bA = cb('wide', 'reset', '还原所有项目'); bA.onclick = () => q('.wk-bn-all').click();
  const one = q('.wk-bn-one');
  const bO = cb('wide', 'reset', '还原选定的项目'); bO.disabled = !one; bO.onclick = () => one && one.click();
  const bM = cb('', 'more', '', '查看更多'); bM.onclick = () => moreMenu(w, bM);
  cmd.append(bE, sep(), bA, bO, sep(), bM);
  b.insertBefore(cmd, tb); b.insertBefore(nav, cmd);
  main.insertBefore(navPane(WK._BIN, p => WK.openPath(p)), side);
  const first = q('.wk-sbar span'); if (first) first.textContent = first.textContent.replace('个对象', '个项目');
};

/* 设置（原控制面板）：左边导航，右边卡片 */
skin.ctrl = w => {
  const b = w.body, main = b.querySelector('.wk-ex-main'), side = b.querySelector('.wk-ex-side'), u = C().curUser();
  const cards = $$('.wk-ct-i', b);
  const NAV = [['系统', 'pc', 5], ['个性化', 'display', 1], ['声音', 'sound', 0], ['辅助功能', 'access', 2], ['智能对话', 'ai', 3], ['帐户', 'users', 4]];
  const nav = h('div', 'wk-mx-set', `<div class="wk-mx-set-u"><span>${userPic(u)}</span><div><b>${esc(u.name || '')}</b><small>本地帐户</small></div></div><label class="wk-mx-set-s"><i>${WK.IC.find}</i><input type="text" placeholder="查找设置" spellcheck="false" aria-label="查找设置"></label><div class="wk-mx-set-l">${NAV.map(([n, i, k]) => `<a data-k="${k}" tabindex="0"><i>${ic(i)}</i><span>${n}</span></a>`).join('')}</div><div class="wk-mx-set-o"><a data-go="help"><i>${WK.IC.help}</i><span>帮助和支持</span></a><a data-go="evidence"><i>${WK.IC.evidence}</i><span>${esc(L('evidence'))}</span></a><a data-go="recall"><i>${WK.IC.recall}</i><span>回想</span></a></div>`);
  main.insertBefore(nav, side);
  if (!w._grown) { w._grown = 1; grow(w, 900, 620); }
  nav.onclick = e => {
    const g = e.target.closest('[data-go]'); if (g) return WK.launch(g.dataset.go);
    const a = e.target.closest('[data-k]'); if (!a) return;
    nav.querySelectorAll('[data-k]').forEach(z => z.classList.toggle('on', z === a));
    const c = cards[+a.dataset.k]; if (!c) return;
    try { c.scrollIntoView({block: 'center', behavior: RM ? 'auto' : 'smooth'}); } catch (e2) {}
    cards.forEach(z => z.classList.remove('hit')); void c.offsetWidth; c.classList.add('hit');
  };
  const si = nav.querySelector('input'); si.oninput = () => { const v = si.value.trim(); cards.forEach(c => { c.hidden = !!v && !c.textContent.includes(v); }); };
};

skin.taskmgr = w => {
  const ICN = ['grid', 'list', 'perf', 'net', 'person'];
  $$('.wk-tabs button', w.body).forEach((bt, i) => { const t = bt.textContent; bt.innerHTML = `<i>${WK.IC[ICN[i]] || ''}</i><span>${esc(t)}</span>`; bt.title = t; });
  w.el.classList.add('wk-mx-tm');
  grow(w, 680, 520);
};

/* 浏览器：标签条进标题栏；一行工具栏 = 导航按钮 + 地址药丸 + 扁平按钮；书签栏；状态气泡 */
skin.browser = (w, x) => {
  const b = w.body, q = s => b.querySelector(s), el = w.el;
  const tb = q('.wk-ie-tb'), adf = q('.wk-ad-f'), throb = q('.wk-ie-throb');
  el.classList.add('wk-mx-chrome');
  const strip = h('div', 'wk-mx-tabs', `<div class="wk-mx-tab on"><i>${WK.IC.globe}</i><span>新标签页</span><button class="wk-mx-tabx" title="关闭标签页" aria-label="关闭标签页">${WK.IC.close}</button></div><button class="wk-mx-newtab" title="新建窗口" aria-label="新建窗口">${WK.IC.plus}</button>`);
  const bar = el.querySelector('.wk-tb'); bar.insertBefore(strip, bar.querySelector('.wk-tbtn'));
  const tabT = strip.querySelector('.wk-mx-tab span');
  const sfx = ' - ' + L('browserTitle', 'Microsoft Internet Explorer', 'browser');
  const setT = w.setTitle;
  w.setTitle = t => { setT(t); t = String(t); tabT.textContent = t.endsWith(sfx) ? t.slice(0, -sfx.length) : t; };
  strip.querySelector('.wk-mx-tabx').onclick = () => w.close();
  strip.querySelector('.wk-mx-newtab').onclick = () => x.newWin(x.home());
  adf.insertBefore(h('em', 'wk-mx-site', WK.IC.info), adf.firstChild);
  tb.insertBefore(adf, q('.b-home').nextSibling);
  const more = cb('', 'more', '', '设置及其他'); more.onclick = () => moreMenu(w, more);
  tb.append(q('.b-fav'), q('.b-his'), q('.b-ev'), more);
  const favs = G().favorites || [];
  if (favs.length) {
    const bm = h('div', 'wk-mx-bm', favs.map((f, i) => `<button data-i="${i}" title="${esc(f.u || '')}"><i>${WK.IC.globe}</i><span>${esc(f.n)}</span></button>`).join(''));
    /* 放不下的书签收进右端的 “»” 菜单 */
    const ov = h('button', 'wk-mx-bmore', WK.IC.chevr); ov.title = '更多书签'; ov.setAttribute('aria-label', '更多书签'); ov.hidden = true; bm.appendChild(ov);
    const fit = () => {
      const bs = $$('[data-i]', bm); bs.forEach(x => { x.hidden = false; }); ov.hidden = true;
      const W = bm.clientWidth - 12; if (W <= 0) return;
      let cut = -1; for (let i = 0; i < bs.length; i++) if (bs[i].offsetLeft + bs[i].offsetWidth > W) { cut = i; break; }
      if (cut < 0) return;
      ov.hidden = false;
      while (cut > 0 && bs[cut - 1].offsetLeft + bs[cut - 1].offsetWidth > W - 34) cut--;
      bs.forEach((x, i) => { x.hidden = i >= cut; });
    };
    bm.onclick = e => {
      if (e.target.closest('.wk-mx-bmore')) { const r = ov.getBoundingClientRect(); WK.menu(r.left, r.bottom + 2, $$('[data-i]', bm).filter(x => x.hidden).map(x => ({t: favs[+x.dataset.i].n, ic: 'globe', fn: () => x2.nav(favs[+x.dataset.i].u)}))); return; }
      const t = e.target.closest('[data-i]'); if (t) x.nav(favs[+t.dataset.i].u);
    };
    const x2 = x;
    b.insertBefore(bm, q('.wk-ie-main'));
    if (window.ResizeObserver) new ResizeObserver(fit).observe(bm); else setTimeout(fit, 0);
  }
  if (window.MutationObserver) {
    new MutationObserver(() => el.classList.toggle('wk-loading', throb.classList.contains('on'))).observe(throb, {attributes: true, attributeFilter: ['class']});
    const stx = q('.wk-ie-st'), sb = q('.wk-ie-sb');
    new MutationObserver(() => sb.classList.toggle('show', !!stx.textContent && stx.textContent !== '完毕')).observe(stx, {childList: true, characterData: true, subtree: true});
  }
};

/* 邮件：发件人头像、更多菜单 */
skin.mail = (w, x) => {
  const b = w.body;
  $$('.wk-ml-list tr[data-id]', b).forEach(tr => { const td = tr.children[0], nm = ((tr.children[2] && tr.children[2].textContent) || '?').trim(); if (td) td.innerHTML = `<span class="wk-mx-mav" style="background:hsl(${hash(nm) % 360},46%,50%)">${esc(Array.from(nm)[0] || '?')}</span>`; });
  const tb = b.querySelector('.wk-ml-tb'); if (!tb) return;
  const more = cb('', 'more', '', '更多'); more.onclick = () => moreMenu(w, more);
  tb.append(h('span', 'wk-mx-grow'), more);
};

/* 聊天主面板：单击联系人直接打开会话 */
skin.im = (w, x) => {
  if (!x || !x.acc) return;
  $$('.wk-im-c', w.body).forEach(r => r.addEventListener('click', () => { if (!coarse() && !narrow()) WK.apps.chat(r.dataset.c); }));
};

/* 聊天窗口：左侧会话列表 + 右侧气泡；“对方正在输入…”显示在标题下面 */
const lastOf = c => {
  const I = WK._im, st = I.state(c.id), ms = (st && st.msgs) || [];
  for (let i = ms.length - 1; i >= 0; i--) { const m = ms[i]; if (m.who === 'me' || m.who === 'them') return m; if (m.who === 'file') return {m: '[文件] ' + m.m, t: m.t}; }
  const lg = I.logs(c.id);
  for (let i = lg.length - 1; i >= 0; i--) { const mm = lg[i].msgs || []; if (mm.length) return mm[mm.length - 1]; }
  return null;
};
const shortT = t => { const m = String(t || '').match(/(\d{1,2}:\d{2})/); return m ? m[1] : ''; };
const swapChat = (w, cid2) => {
  const el = w.el, g = {left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height}, max = !!w.max;
  const w2 = WK.apps.chat(cid2); if (!w2 || w2 === w) return;
  if (!!w2.max !== max) WK.toggleMax(w2.id, max);
  Object.assign(w2.el.style, g);
  w2._wide = true;
  w.close(); WK.focus(w2.id);
};
const drawSess = (w, cid) => {
  const box = w.body.querySelector('.wk-mx-sess-l'); if (!box) return;
  const I = WK._im; let cs = I.contacts(); if (!cs.some(c => c.id === cid)) cs = [I.contact(cid)].concat(cs);
  const un = I.unread();
  const flt = (w.body.querySelector('.wk-mx-sess-h input') || {}).value || '';
  box.innerHTML = cs.filter(c => !flt.trim() || String(c.name).includes(flt.trim())).map(c => {
    const s = I.status(c), lm = lastOf(c), ty = I.typing(c.id), n = c.id !== cid ? (un[c.id] || 0) : 0;
    return `<a data-c="${esc(c.id)}" class="${c.id === cid ? 'on ' : ''}${esc(s)}" tabindex="0"><span class="wk-im-av">${WK.imAvatar(c)}${n ? `<em>${n > 99 ? '99+' : n}</em>` : ''}</span><div><b>${esc(c.name)}</b><time>${esc(lm ? shortT(lm.t) : '')}</time><small class="${ty ? 'ty' : ''}">${ty ? '对方正在输入…' : esc(lm ? String(lm.m).replace(/\s+/g, ' ').slice(0, 40) : (c.sig || ''))}</small></div></a>`;
  }).join('') || '<p class="wk-empty">没有会话</p>';
  box.querySelectorAll('[data-c]').forEach(a => { const go = () => { if (a.dataset.c !== cid) swapChat(w, a.dataset.c); }; a.onclick = go; a.onkeydown = e => { if (e.key === 'Enter') go(); }; });
};
const refreshSessions = except => { for (const w of Object.values(WK.wins)) if (w._sess && w !== except && w.el.isConnected) call(w._sess); };
skin.chat = (w, x) => {
  const b = w.body, el = w.el, cid = x.cid, I = WK._im;
  el.classList.add('wk-mx-chat');
  /* 加宽，给会话列表留位置 */
  grow(w, 820, 600);
  const head = b.querySelector('.wk-ch-head'), tools = b.querySelector('.wk-ch-tools'), fmt = b.querySelector('.wk-ch-fmt');
  head.appendChild(tools);
  const file = b.querySelector('.ch-file'); if (file && fmt) fmt.insertBefore(file, fmt.querySelector('.ch-hist'));
  const sess = h('div', 'wk-mx-sess', `<div class="wk-mx-sess-h"><span class="wk-im-av">${WK.imAvatar(I.me(cid))}</span><label><i>${WK.IC.find}</i><input type="text" placeholder="搜索" spellcheck="false" aria-label="搜索会话"></label></div><div class="wk-mx-sess-l"></div>`);
  b.insertBefore(sess, b.firstChild);
  sess.querySelector('input').oninput = () => drawSess(w, cid);
  w._sess = () => drawSess(w, cid);
  const off = WK.onChange(() => { if (w.el.isConnected) drawSess(w, cid); });
  const old = w._cleanup; w._cleanup = () => { off(); call(old); };
};
skin.chatDraw = (w, x) => {
  const b = w.body, I = WK._im, cid = x.cid;
  const head = b.querySelector('.wk-ch-head'), log = b.querySelector('.wk-ch-log'); if (!head || !log) return;
  head.classList.toggle('typing', !!x.typing);
  if (!x.typingOnly) {
    const avT = WK.imAvatar(I.contact(cid)), avM = WK.imAvatar(I.me(cid));
    log.querySelectorAll('.wk-cm').forEach(m => { if (!m.querySelector('.wk-mx-av')) m.insertAdjacentHTML('afterbegin', `<span class="wk-mx-av wk-im-av">${m.classList.contains('me') ? avM : avT}</span>`); });
  }
  const old = log.querySelector('.wk-mx-typing'); if (old) old.remove();
  if (x.typing) log.insertAdjacentHTML('beforeend', `<div class="wk-cm wk-mx-typing" aria-hidden="true"><span class="wk-mx-av wk-im-av">${WK.imAvatar(I.contact(cid))}</span><p><i></i><i></i><i></i></p></div>`);
  if (x.typing || !x.typingOnly) log.scrollTop = log.scrollHeight;
  if (w._sess) w._sess();
  refreshSessions(w);
};
})();
