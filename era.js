'use strict';
/* EMPIRES REDRAWN part 3 — A text  B era data + themes  C symbols  D units, ships, cities  E sailing  F era powers  G hold = rapid  H era menu */

/* ───────── A TEXT ───────── */
Object.assign(TXT.th, {
  tribe: 'ชนเผ่าอิสระ เลือกเล่นไม่ได้ แต่บุกยึดได้', noport: 'ต้องมีแคว้นติดทะเลก่อน', farsea: 'ไกลไปสำหรับเรือยุคนี้', noway: 'ไม่มีทางเรือไปถึง', weakf: 'ทหารที่ท่าเรือไม่พอ', erah: 'เลือกยุค', erag: 'เลือกยุค (โหมดพระเจ้า)', nat: 'ประเทศ', free: 'ชนเผ่าอิสระ', bc: y => `${y} ปีก่อน ค.ศ.`, ad: y => `ค.ศ. ${y}`, landed: 'ขึ้นฝั่ง!',
  h1: 'คลิกแคว้นข้างๆ เพื่อบุก กดค้าง = บุกรัวๆ', h3: 'คลิกแคว้นริมทะเลไกลๆ = ส่งกองเรือไปบุก',
  sg: { fire: 'ฝนธนูไฟ', stone: 'เครื่องเหวี่ยงหิน', cannon: 'ระดมปืนใหญ่', shell: 'ระดมยิง', bomb: 'ทิ้งระเบิด' }, farm: 'ไร่นา', mill: 'กังหันลม', bunker: 'บังเกอร์',
  era: ['ยุคสำริด|ฟาโรห์ ฮิตไทต์ บาบิโลน รถศึก', 'เปอร์เซียครองโลก|เปอร์เซียปะทะนครรัฐกรีก', 'โรมผงาด|โรม คาร์เธจ ช้างศึกเมารยะ', 'โรมันยิ่งใหญ่สุด|กองทัพโรมันปะทะพาร์เธีย', 'หลังโรมแตก|โรมันตะวันออก ซาเซเนียน แฟรงก์', 'ไวกิ้งและกาหลิบ|เรือมังกร แบกแดดรุ่งเรือง', 'สงครามครูเสด|อัศวิน ซาลาดิน ปราสาท', 'มองโกลบุก|ทหารม้ามองโกล มัมลุก สุโขทัย', 'ยุคดินปืน|ออตโตมัน โมกุล อยุธยา เรือสำเภา', 'นโปเลียน|ปืนใหญ่ เรือรบใบ ฝรั่งเศสปะทะทั้งยุโรป', 'สงครามโลกครั้งที่ 1|สนามเพลาะ เรือหุ้มเกราะ', 'สงครามโลกครั้งที่ 2|รถถัง เครื่องบินทิ้งระเบิด', 'สงครามเย็น|สองค่าย นิวเคลียร์', 'ปัจจุบัน|ประเทศทุกวันนี้']
});
Object.assign(TXT.en, {
  tribe: 'Free tribes: you can conquer them but not play them', noport: 'You need land by the sea first', farsea: 'Too far for the ships of this era', noway: 'No sea route there', weakf: 'Not enough troops at the harbour', erah: 'Choose an era', erag: 'Choose an era (God mode)', nat: 'countries', free: 'Free tribes', bc: y => `${y} BC`, ad: y => `AD ${y}`, landed: 'Landed!',
  h1: 'Click a neighbour to attack, hold to keep attacking', h3: 'Click a far coast to send a fleet',
  sg: { fire: 'Fire arrows', stone: 'Trebuchets', cannon: 'Cannon fire', shell: 'Barrage', bomb: 'Air raid' }, farm: 'Farms', mill: 'Windmill', bunker: 'Bunker',
  era: ['Bronze Age|Pharaohs, Hittites, Babylon, chariots', 'Persian Empire|Persia against the Greek cities', 'Rise of Rome|Rome, Carthage, Mauryan war elephants', 'Rome at its peak|Legions against Parthia', 'After Rome fell|East Rome, Sasanians, Franks', 'Vikings and Caliphs|Dragon ships, golden Baghdad', 'The Crusades|Knights, Saladin, castles', 'Mongol storm|Mongol riders, Mamluks', 'Age of gunpowder|Ottomans, Mughals, sailing ships', 'Napoleon|Cannons, ships of the line', 'World War I|Trenches and ironclads', 'World War II|Tanks and bombers', 'Cold War|Two blocs and the bomb', 'Today|The countries of today']
});

/* ───────── B ERA DATA + THEMES ───────── */
A.eras.push({ y: 2026, c: null, own: P.map(p => p.c), al: [], war: [], city: {} });
let wild = 0, eraK = 0, ERA = A.eras[0], NF = 'Kanit', TH; const HFI = {}, cult = new Array(N).fill('tr');
// panel, text on gold, gold, line, dim, map tint r g b amount
const THEMES = [
  ['rgba(48,30,14,.9)', '#2a1808', '#e8b45a', 'rgba(64,196,186,.45)', '#cdb891', 1.12, .98, .78, .42, 'chariot'],
  ['rgba(50,20,42,.9)', '#2a0f1c', '#e9b13f', 'rgba(214,120,190,.42)', '#d5b3c0', 1.1, .97, .84, .36, 'winged-emblem'],
  ['rgba(70,26,16,.9)', '#2c0f08', '#f0a868', 'rgba(240,190,140,.4)', '#dcb8a4', 1.12, .97, .84, .36, 'elephant'],
  ['rgba(86,14,18,.9)', '#330a0a', '#ecc566', 'rgba(236,197,102,.5)', '#e3bdb0', 1.09, .98, .88, .3, 'centurion-helmet'],
  ['rgba(44,20,66,.9)', '#22102e', '#e6bd55', 'rgba(230,189,85,.45)', '#c7b2d8', 1.06, .98, .9, .32, 'byzantin-temple'],
  ['rgba(24,40,46,.92)', '#14242a', '#d9c08a', 'rgba(150,190,196,.42)', '#a9bfc2', .98, 1.01, 1.0, .36, 'drakkar'],
  ['rgba(66,20,20,.92)', '#2e0c0c', '#e7cf9a', 'rgba(231,207,154,.45)', '#d8bda8', 1.12, 1.0, .82, .44, 'mounted-knight'],
  ['rgba(22,44,58,.92)', '#0f2430', '#e3a94e', 'rgba(94,176,204,.45)', '#a9c3cd', 1.09, 1.0, .85, .4, 'cavalry'],
  ['rgba(14,48,42,.92)', '#0c2a24', '#f0c25c', 'rgba(240,194,92,.42)', '#aecdc2', 1.1, 1.0, .85, .34, 'caravel'],
  ['rgba(18,26,66,.92)', '#101638', '#f2d27a', 'rgba(220,70,70,.5)', '#b6bee0', 1.05, 1.0, .92, .26, 'crossed-sabres'],
  ['rgba(46,42,32,.93)', '#221f16', '#cdb98a', 'rgba(205,185,138,.42)', '#b9b09a', 1.06, 1.0, .86, .55, 'brodie-helmet'],
  ['rgba(34,42,28,.93)', '#192014', '#d6c069', 'rgba(170,186,120,.42)', '#b4bda0', 1.0, 1.02, .9, .42, 'tank'],
  ['rgba(8,32,34,.92)', '#062022', '#63e0b8', 'rgba(99,224,184,.38)', '#94bdb6', .92, 1.04, 1.04, .22, 'radar-dish'],
  ['rgba(12,20,32,.86)', '#14202e', '#f0c060', 'rgba(232,196,120,.28)', '#a9b4c0', 1, 1, 1, 0, 'jet-fighter']];
TH = { tint: [1, 1, 1, 0] };
const eFont = k => { const y = A.eras[k].y, n = [-600, -300, 100, 400, 600, 1100, 1250, 1450, 1700, 1850, 1930, 1950, 2000].findIndex(q => y < q); return n < 0 ? 'Kanit' : 'E' + n };   // letters by year
const CARDI = i => THEMES[i][9], gun = () => ERA.y >= 1500, engine = () => ERA.y >= 1850;
const yearTxt = y => ERA.cus ? t('year') + ' ' + (y - ERA.y + 1) : y < 0 ? t('bc')(-y) : ERA.y === 2026 && lang === 'th' ? 'พ.ศ. ' + (y + 543) : t('ad')(y);
const city = i => i in ERA.city ? ERA.city[i] : P[i].n, eraN = () => { const s = new Set(home); s.delete(TRI); s.delete(NOB); return s.size };
const randC = () => pick([...new Set(home)].filter(c => c < NAT));
function setEra(k) {
  listX = 0;
  eraK = k; ERA = A.eras[k]; const T = THEMES[k], y = ERA.y, blank = { id: '', en: '?', th: '?', col: '#888888', cu: 'mo' };
  for (let c = 0; c < NAT; c++) {
    if (!ERA.c) { Object.assign(C[c], blank, { id: 'n' + c, ic: 0 }, MOD0[c] || {}); if (MOD0[c] && FL0[C[c].id]) FLAG[C[c].id] = FL0[C[c].id] }
    else { const e = ERA.c[c]; Object.assign(C[c], blank, e ? { id: 'y' + k + '_' + c, en: e[0], th: e[1], col: e[2], ic: e[3], cu: e[4] } : { id: 'n' + c, ic: 0 }); if (e && !FLAG[C[c].id]) { const f = e[6] && HFI[e[6]]; if (f) { FLAG[C[c].id] = roundFlag(f); A.flags[C[c].id] = A.hf[e[6]] } else { const v = emblem(e[3], e[2], e[4]); FLAG[C[c].id] = v; A.flags[C[c].id] = v.toDataURL() } } }
    C[c].rgb = hex(C[c].col);
  }
  for (const q in SPR) if (/_\d+$/.test(q)) delete SPR[q];
  CAP0.fill(-1); for (let i = 0; i < N; i++) { const o = ERA.own[i]; home[i] = o < 0 ? emptyOf(i) : o; CAP[i] = o < 0 ? Math.round(CAPB[i] * .8) : CAPB[i]; if (!ERA.c && P[i].cap && CAP0[o] < 0) CAP0[o] = i; cult[i] = o < 0 ? 'tr' : C[o].cu }
  if (ERA.c) ERA.c.forEach((e, c) => { CAP0[c] = e[5]; CAP[e[5]] += 8 }); for (let c = 0; c < NAT; c++) if (CAP0[c] < 0) CAP0[c] = home.indexOf(c);
  wild = home.filter(c => c === TRI).length / N;   // the emptier the map, the tougher the tribes
  const r = document.documentElement.style; ['--panel', '--on', '--gold', '--line', '--dim'].forEach((v, i) => r.setProperty(v, T[i])); TH = { tint: T.slice(5, 9) }; NF = eFont(k); r.setProperty('--hf', NF); document.body.classList.toggle('old', y < 1900);
  setFree(k); if (FR) for (let i = 0; i < N; i++) if (home[i] >= TRI) { const o = F.own[cellAt(P[i].x, P[i].y)] - 1; if (o >= TRI) home[i] = o } skills(); floods.clear(); water(); for (const c in LB) LB[c] = null; tLB = 0; if (!S.on) for (let i = 0; i < N; i++) setAnim(i, home[i], home[i], 0, 0, true); store.era = k;
}
// empty land: 0 locked, 1 locked only where no country ever stood up to that date, 2 open to all (saves from before)
let emp = store.em ?? 0; const emptyOf = i => ERA.cus || emp === 2 ? TRI : emp === 1 && A.eras.some(e => e.own && !e.cus && (e.y <= ERA.y || e.y < 1500) && e.own[i] >= 0) ? TRI : NOB;
const MOD0 = MOD.map(c => ({ ...c, cu: 'mo' })), FL0 = {}; let fl0 = 0;
function eraStart() {                // friends and wars that were real at that date
  seenF = []; for (const g of ERA.al) for (const a of g) for (const b of g) if (a < b && a !== S.me && b !== S.me) setAl(a, b, 1e6);
  if (S.me >= 0) for (const g of ERA.al) if (g.includes(S.me)) g.filter(c => c !== S.me).slice(0, 3).forEach(c => setAl(S.me, c, 1e7));
  for (const [a, b] of ERA.war) S.war[a * K + b] = S.war[b * K + a] = 400;
}

/* ───────── SOLDIER SKILL: big is not the same as strong ───────── */
Object.assign(TXT.th, { sk: ['ทหารอ่อน', 'ทหารธรรมดา', 'ทหารเก่ง', 'ทหารสุดยอด'], crack: a => `${a} คุมไม่อยู่ ดินแดนแยกตัว!` });
Object.assign(TXT.en, { sk: ['weak army', 'average army', 'strong army', 'elite army'], crack: a => `${a} is falling apart!` });
const SK = new Float32Array(K).fill(1);
// known cases by era index; everyone else gets a fixed value from the name, small countries lean stronger
const SKILL = [{ Mitanni: .75, Assyria: 1.35 }, { Persia: .85, 'Greek cities': 1.4, Sparta: 1.5, Macedon: 1.3 }, { Seleucids: .7, Rome: 1.35, Carthage: 1.2, Sparta: 1.25, Ptolemies: .75, Pergamon: 1.3 }, { Rome: .95, Parthia: 1.2 }, { 'East Rome': .9, Franks: 1.3, Lombards: 1.35 }, { Abbasids: .75, Norse: 1.45, Franks: 1.2, Asturias: 1.35 }, { Ayyubids: 1.05, 'Holy Roman Empire': .8, England: 1.25, Jerusalem: 1.4 }, { Mongols: 1.05, Mamluks: 1.4, Sukhothai: 1.35, 'Teutonic Order': 1.4, Granada: 1.25 }, { Ottomans: 1.1, Switzerland: 1.5, Portugal: 1.4, Ayutthaya: 1.3, Safavids: .85 }, { Russia: .85, Ottomans: .7, France: 1.4, Britain: 1.35, Persia: .7, Sikhs: 1.4 }, { Russia: .65, Ottomans: .8, 'Austria-Hungary': .75, Germany: 1.45, Serbia: 1.4, Bulgaria: 1.3, Britain: 1.2, France: 1.15, 'British India': .7 }, { USSR: .85, Germany: 1.2, Finland: 1.5, Britain: 1.3, Italy: .75, 'British India': .7 }, { USSR: .8, Israel: 1.5, Vietnam: 1.4, Switzerland: 1.3, India: .85, Iran: .85 }, {}];
function skills() { const n = new Int32Array(K); for (const c of home) n[c]++; SK.fill(1); for (let c = 0; c < NAT; c++) { let h = 7 + ERA.y; for (const q of C[c].en) h = (h * 31 + q.charCodeAt(0)) >>> 0; const v = SKILL[eraK][C[c].en]; SK[c] = v || clamp(.72 + (h % 97) / 97 * .6 + (n[c] < 3 ? .18 : n[c] * 229 / N > 11 ? -.1 : 0), .65, 1.45) } }
const skTxt = c => '⚔ ' + t('sk')[SK[c] < .85 ? 0 : SK[c] < 1.15 ? 1 : SK[c] < 1.38 ? 2 : 3];
function crumble() {                 // computer empires that grow too wide lose their far lands
  let b = -1; for (let c = 0; c < REB; c++) if (c !== S.me && S.alive[c] && st.n[c] * 229 / N > 20 && Math.random() < (st.n[c] * 229 / N - 17) / 390 / SK[c]) b = c; if (b < 0 || S.t < 40 || S.cap[b] < 0) return;
  const k = P[S.cap[b]]; let j = -1, bd = 0; for (let q = 0; q < 14; q++) { const i = rnd(N) | 0, d = S.own[i] === b ? Math.hypot(P[i].x - k.x, P[i].y - k.y) : 0; if (d > bd) { bd = d; j = i } } if (j >= 0) { rebellion(j, 1 + rnd(2.5) | 0, true); toast(t('crack')(nm(b)), b, 1) }
}

/* ───────── C SYMBOLS: every culture has its own shield shape ───────── */
const lum = h => { const c = hex(h); return c[0] * .3 + c[1] * .59 + c[2] * .11 };
function tintI(n, col, sz) { const v = cvs(sz, sz), g = v.getContext('2d'); if (IMG[n]) g.drawImage(IMG[n], 0, 0, sz, sz); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, sz, sz); return v }
function shape(g, cu, r) {           // path centred on 0,0
  const o = r; g.beginPath();
  if (cu === 'eg' || cu === 'me') g.roundRect(-o * .9, -o * .9, o * 1.8, o * 1.8, o * .28);                                             // clay seal
  else if (cu === 'ro') g.roundRect(-o * .74, -o, o * 1.48, o * 2, o * .22);                                                          // scutum
  else if (cu === 'we' || cu === 'by') { g.moveTo(-o * .86, -o * .92); g.lineTo(o * .86, -o * .92); g.bezierCurveTo(o * .9, o * .3, o * .45, o * .75, 0, o); g.bezierCurveTo(-o * .45, o * .75, -o * .9, o * .3, -o * .86, -o * .92) }   // knight's shield
  else if (cu === 'ar' || cu === 'pe') { g.moveTo(0, -o); g.bezierCurveTo(o * .3, -o * .62, o * .92, -o * .6, o * .86, 0); g.lineTo(o * .86, o * .9); g.lineTo(-o * .86, o * .9); g.lineTo(-o * .86, 0); g.bezierCurveTo(-o * .92, -o * .6, -o * .3, -o * .62, 0, -o) }   // pointed arch
  else if (cu === 'st') { g.moveTo(-o * .9, -o * .8); g.lineTo(o * .9, -o * .8); g.lineTo(o * .9, o * .95); g.lineTo(0, o * .5); g.lineTo(-o * .9, o * .95) }                                                   // steppe banner
  else if (cu === 'in' || cu === 'bu') { for (let i = 0; i < 8; i++) { const a = i * .7854 - .3927, b = a + .7854; if (!i) g.moveTo(Math.cos(a) * o * .84, Math.sin(a) * o * .84); g.quadraticCurveTo(Math.cos(a + .3927) * o * 1.2, Math.sin(a + .3927) * o * 1.2, Math.cos(b) * o * .84, Math.sin(b) * o * .84) } }   // lotus
  else if (cu === 'ea') { for (let i = 0; i < 8; i++) { const a = i * .7854 + .3927; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * o * 1.04, Math.sin(a) * o * 1.04) } }   // eight-sided mirror
  else if (cu === 'am') { const q = [[-.5, -1], [.5, -1], [.5, -.75], [.75, -.75], [.75, -.5], [1, -.5], [1, .5], [.75, .5], [.75, .75], [.5, .75], [.5, 1], [-.5, 1], [-.5, .75], [-.75, .75], [-.75, .5], [-1, .5], [-1, -.5], [-.75, -.5], [-.75, -.75], [-.5, -.75]]; q.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a * o, b * o)) }   // stepped stone
  else if (cu === 'af' || cu === 'pa') g.ellipse(0, 0, o * .86, o, 0, 0, 7);                                                               // hide shield
  else if (cu === 'mo') g.roundRect(-o, -o * .72, o * 2, o * 1.44, 3);
  else g.arc(0, 0, o * .96, 0, 7); g.closePath()                                                                                      // round shield
}
function emblem(ic, col, cu) {
  const v = cvs(64, 64), g = v.getContext('2d'), li = lum(col) > .62, ink = li ? '#2a1c12' : '#fff7e2', rim = { gr: '#d9a441', ro: '#e6bd55', me: '#c9a26a', eg: '#46b5ac', no: '#cfc6b4', ce: '#b98a4a', st: '#f0d9a0', ea: '#e8c25a', am: '#4fc0a0', af: '#d08a4a', pa: '#5ab0c0', in: '#ffd98a', bu: '#ffd36a' }[cu] || '#f6ecd2';
  g.translate(32, 32); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 4; shape(g, cu, 30); g.fillStyle = '#15100c'; g.fill(); g.shadowBlur = 0; shape(g, cu, 28.5); g.fillStyle = rim; g.fill(); shape(g, cu, 24.5); g.save(); g.clip(); g.fillStyle = col; g.fillRect(-32, -32, 64, 64);
  g.fillStyle = li ? 'rgba(0,0,0,.1)' : 'rgba(255,255,255,.13)';
  if (cu === 'no' || cu === 'ce') for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 32, i * 1.571, i * 1.571 + .785); g.fill() } else if (cu === 'we' || cu === 'by') { g.fillRect(0, -32, 32, 32); g.fillRect(-32, 0, 32, 32) } else if (cu === 'st') g.fillRect(-32, -8, 64, 14); else if (cu === 'gr') { g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill() } else g.fillRect(-32, -32, 64, 26);
  g.restore(); const s = cu === 'st' ? 32 : 36; g.drawImage(tintI(ic, 'rgba(0,0,0,.45)', s), -s / 2 + 1, -s / 2 + 2 - (cu === 'st' ? 5 : 1), s, s); g.drawImage(tintI(ic, ink, s), -s / 2, -s / 2 - (cu === 'st' ? 5 : cu === 'we' ? 3 : 0), s, s); return v
}
function triFlag() { for (const c of MOD0) FL0[c.id] = FLAG[c.id]; return emblem('spears', '#8d8468', 'ce') }

/* ───────── D UNITS, SHIPS, CITIES ───────── */
function unitName(c, sea) {
  const y = ERA.y, u = C[c].cu || 'we', nm_ = C[c].en;
  if (c === REB || c === TRI || c === ZOM) return sea ? 'sailboat' : y < 1500 ? 'pikeman' : 'musket';
  if (sea && y < 1850 && (u === 'am' || u === 'pa' || (u === 'af' && y < 1600))) return 'canoe'; if (sea && y < 1850 && y >= -1000 && u === 'ea') return 'sailboat';
  if (sea) return y < -1000 ? 'sailboat' : y < 600 ? (u === 'in' || u === 'me' ? 'galley' : 'trireme') : y < 1000 ? (u === 'no' ? 'drakkar' : u === 'ar' || u === 'in' || u === 'bu' ? 'sailboat' : 'galley') : y < 1400 ? (u === 'no' ? 'drakkar' : u === 'ar' || u === 'in' || u === 'bu' ? 'sailboat' : 'galley') : y < 1600 ? (u === 'we' ? 'caravel' : u === 'in' || u === 'bu' ? 'sailboat' : 'galley') : y < 1850 ? (u === 'mo' || u === 'we' ? 'galleon' : 'sailboat') : y < 1930 ? (u === 'mo' ? 'battleship' : 'iron-hulled-warship') : '';
  if (y >= 1930) return u === 'mo' || y > 1950 ? '' : 'field-gun';
  if (y <= 1850 && (u === 'am' || u === 'pa')) return u === 'am' ? 'tomahawk' : 'barbed-spear'; if (y <= 1850 && u === 'af') return y < 1600 ? 'bowman' : 'musket'; if (y <= 1850 && u === 'ea') return y < 0 ? 'chariot' : y < 1500 ? 'pikeman' : 'musket';
  if (y > 1850) return u === 'mo' ? 'field-gun' : u === 'ar' ? 'cloaked-figure-on-horseback' : 'cannon';
  if (/Carthage|Seleucids/.test(nm_)) return 'elephant';
  if (y < -1000) return u === 'gr' ? 'spartan' : 'chariot';
  if (y < 600) return { eg: 'archer', me: y < 100 ? 'archer' : 'camel', gr: 'spartan', ro: 'centurion-helmet', pe: y < 0 ? 'archer' : 'mounted-knight', st: 'cavalry', in: 'elephant', bu: 'elephant', ce: 'barbarian', no: 'viking-head', by: 'mounted-knight', we: 'battle-gear' }[u] || 'swordman';
  if (y < 1400) return { eg: 'archer', me: 'camel', ar: y < 1000 ? 'camel' : 'cloaked-figure-on-horseback', st: 'cavalry', in: 'elephant', bu: 'elephant', ce: 'battle-gear', no: 'viking-head', by: 'mounted-knight', we: y < 1000 ? 'battle-gear' : 'mounted-knight' }[u] || 'swordman';
  if (y < 1600) return nm_ === 'Mughals' ? 'elephant' : { st: 'cavalry', in: 'elephant', bu: 'elephant', ar: 'cannon', we: 'cannon', by: 'cavalry', no: 'musket' }[u] || 'cannon';
  return { mo: 'cannon', ar: 'cloaked-figure-on-horseback', st: 'cavalry', in: 'elephant', bu: 'elephant' }[u] || 'cannon';
}
function unitS(c, sea) {
  const n = unitName(c, sea); if (!n) return sea ? shipS(c) : tankS(c); const k = 'u' + n + '_' + c; if (SPR[k]) return SPR[k];
  const v = cvs(96, 96), g = v.getContext('2d'), out = tintI(n, c === S.me ? '#ffffff' : '#0c0a0a', 80), col = C[c].col, body = tintI(n, mixc(col, lum(col) < .3 ? .5 : .28), 80), li = tintI(n, mixc(col, .62), 80);
  for (let i = 0; i < 16; i++) g.drawImage(out, 8 + Math.cos(i * .3927) * 3.4, 8 + Math.sin(i * .3927) * 3.4); if (c === S.me) { const d = tintI(n, '#0c0a0a', 80); for (let i = 0; i < 8; i++) g.drawImage(d, 8 + Math.cos(i * .785) * 1.3, 8 + Math.sin(i * .785) * 1.3) }
  g.drawImage(body, 8, 8); g.save(); g.beginPath(); g.rect(0, 0, 96, 42); g.clip(); g.globalAlpha = .55; g.drawImage(li, 8, 8); g.restore(); v.flat = 1; return SPR[k] = v
}
function styleOf(i) {
  const u = cult[i], y = ERA.y; if (y >= 1930) return 'modern'; if (u === 'tr' || u === 'pa' || u === 'af') return u === 'af' && y > 900 ? 'mud' : 'hut'; if (u === 'ea') return 'han'; if (u === 'am') return 'maya'; if (u === 'st') return y < 1850 ? 'yurt' : 'mud'; if (u === 'eg' || u === 'me') return 'mud'; if (u === 'gr' || u === 'ro') return 'marble'; if (u === 'pe') return y < 500 ? 'mud' : 'dome'; if (u === 'ar' || u === 'by') return u === 'by' ? 'onion' : 'dome'; if (u === 'in' || u === 'bu') return 'spire';
  if (u === 'ce' || u === 'no') return y < 1000 ? 'hut' : 'gothic'; if (u === 'we') return y < 600 ? 'hut' : 'gothic'; return 'modern'
}
function cityE(i, sz, cap) {         // each culture builds differently
  const s0 = styleOf(i); if (s0 === 'modern') return cityS(sz, cap); const k = 'ct' + s0 + sz + cap; if (SPR[k]) return SPR[k];
  const v = hcv(120, 84), g = v.getContext('2d'); let s = sz * 7 + 3 + cap; const R = () => (s = s * 16807 % 2147483647) / 2147483647, L = [], F = (c, ...q) => { g.fillStyle = c; g.beginPath(); q.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.fill() }, box = (a, b, w, h, c1, c2) => { g.fillStyle = c1; g.fillRect(a - w / 2, b - h, w * .6, h); g.fillStyle = c2; g.fillRect(a + w * .1, b - h, w * .4, h) }, dom = (a, b, r, c, tip) => { g.fillStyle = c; g.beginPath(); g.arc(a, b, r, Math.PI, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(a - r * .3, b - r * .35, r * .3, 0, 7); g.fill(); if (tip) { g.fillStyle = '#f0c85a'; g.fillRect(a - .7, b - r - 4, 1.5, 5) } };
  for (let j = 0; j < 4 + sz * 4; j++) { const a = R() * 6.28, d = Math.sqrt(R()) * (15 + sz * 9); L.push([60 + Math.cos(a) * d * 1.3, 54 + Math.sin(a) * d * .55, 8 + R() * 5, R()]) } if (sz > 0 || cap) L.push([60, 55, 16 + sz * 3 + cap * 4, 2]); L.sort((a, b) => a[1] - b[1]);
  g.fillStyle = 'rgba(0,0,0,.28)'; for (const [a, b, w] of L) { g.beginPath(); g.ellipse(a + w * .4, b, w * .85, w * .25, 0, 0, 7); g.fill() }
  for (const [a, b, w, r] of L) { const big = r === 2;
    if (s0 === 'hut') { const h = big ? w * .5 : w * .45; box(a, b, w * .8, h, '#a98458', '#7d5f3c'); F('#c9a560', [a - w * .62, b - h + 1], [a, b - h - w * .75], [a + w * .62, b - h + 1]); F('#9a7a3e', [a, b - h - w * .75], [a + w * .62, b - h + 1], [a + w * .1, b - h + 1]) }
    else if (s0 === 'yurt') { box(a, b, w, w * .38, '#efe6d2', '#c9bda2'); F(big ? '#c8583c' : '#ddd0b2', [a - w * .55, b - w * .36], [a - w * .12, b - w * .78], [a + w * .12, b - w * .78], [a + w * .55, b - w * .36]); g.fillStyle = '#a8452e'; g.fillRect(a - w / 2, b - w * .38, w, 1.6) }
    else if (s0 === 'han') { const h = w * .45, roof = (Y, k) => { F('#3d5a63', [a - w * .72 * k, Y - w * .08], [a - w * .42 * k, Y - w * .2], [a - w * .3 * k, Y - w * .44], [a + w * .3 * k, Y - w * .44], [a + w * .42 * k, Y - w * .2], [a + w * .72 * k, Y - w * .08]); F('#5f8792', [a - w * .3 * k, Y - w * .44], [a + w * .3 * k, Y - w * .44], [a + w * .34 * k, Y - w * .34], [a - w * .34 * k, Y - w * .34]) }; if (big) for (let q = 0; q < 3; q++) { const k = 1.15 - q * .25; box(a, b - q * w * .55, w * .85 * k, w * .3, '#d8553c', '#9c3524'); roof(b - q * w * .55 - w * .18, k) } else { box(a, b, w * .85, h, '#f0e2c4', '#c2ae88'); roof(b - h + 2, .85) } }
    else if (s0 === 'maya') { if (big) { for (let q = 0; q < 4; q++) box(a, b - q * w * .24, w * (1.7 - q * .38), w * .26, '#e3dcc6', '#ada58c'); g.fillStyle = '#c9b98f'; g.fillRect(a - w * .13, b - w * .96, w * .26, w * .96); box(a, b - w * .96, w * .5, w * .3, '#d8553c', '#9c3524') } else { const h = w * .5; box(a, b, w * .85, h, '#efe3c6', '#c0ae86'); F('#b98f4e', [a - w * .56, b - h + 1], [a, b - h - w * .5], [a + w * .56, b - h + 1]) } }
    else if (s0 === 'mud') { const h = big ? w * .55 : w * (.6 + r * .6); if (big) { for (let q = 0; q < 3; q++) box(a, b - q * w * .3, w * (1.5 - q * .42), w * .32, '#e6c68a', '#b8935a'); box(a, b - w * .95, w * .3, w * .25, '#46b5ac', '#2f8a84') } else { box(a, b, w, h, '#e2c089', '#b18d58'); g.fillStyle = '#6b4a2a'; g.fillRect(a - w * .25, b - 5, 2.5, 5); g.fillStyle = '#f1d7a4'; g.fillRect(a - w / 2, b - h, w, 1.5) } }
    else if (s0 === 'marble') { if (big) { box(a, b, w * 1.5, w * .14, '#fff8ea', '#d8cdb8'); g.fillStyle = '#b9ad98'; g.fillRect(a - w * .65, b - w * .72, w * 1.3, w * .6); g.fillStyle = '#fffaf0'; for (let q = 0; q < 6; q++) g.fillRect(a - w * .65 + q * w * .24, b - w * .72, w * .11, w * .6); F('#e9dfca', [a - w * .8, b - w * .7], [a, b - w * 1.15], [a + w * .8, b - w * .7]); F('#c8583c', [a - w * .5, b - w * .74], [a, b - w * 1.02], [a + w * .5, b - w * .74]) } else { const h = w * .7; box(a, b, w, h, '#fbf3e2', '#cfc3ac'); F('#c8583c', [a - w * .6, b - h], [a - w * .2, b - h - w * .4], [a + w * .6, b - h]) } }
    else if (s0 === 'gothic') { if (big) { box(a, b, w, w * .8, '#cfc8b8', '#948d7f'); for (const q of [-.6, .6]) { box(a + q * w, b, w * .36, w * 1.15, '#ddd6c6', '#9d9688'); F('#4a5f86', [a + q * w - w * .24, b - w * 1.13], [a + q * w, b - w * 1.75], [a + q * w + w * .24, b - w * 1.13]) } g.fillStyle = '#ddd6c6'; for (let q = 0; q < 4; q++) g.fillRect(a - w * .4 + q * w * .24, b - w * .9, w * .12, w * .12); g.fillStyle = '#3f2c1c'; g.beginPath(); g.arc(a, b - w * .2, w * .15, Math.PI, 0); g.rect(a - w * .15, b - w * .2, w * .3, w * .2); g.fill() } else { const h = w * (.6 + r * .4); box(a, b, w * .8, h, '#ead9b8', '#b79f78'); g.strokeStyle = '#6b4a2e'; g.lineWidth = 1; g.beginPath(); g.moveTo(a - w * .4, b - h); g.lineTo(a, b); g.stroke(); F(r > .5 ? '#7a3d2a' : '#5b4a3c', [a - w * .5, b - h], [a, b - h - w * .8], [a + w * .5, b - h]) } }
    else if (s0 === 'dome') { if (big) { box(a, b, w * 1.1, w * .6, '#f3e6c8', '#c4b189'); dom(a, b - w * .55, w * .46, '#2fa5a0', 1); for (const q of [-.8, .8]) { box(a + q * w, b, w * .16, w * 1.5, '#f7ecd2', '#c9b68e'); dom(a + q * w, b - w * 1.48, w * .13, '#2fa5a0', 1) } } else { const h = w * (.5 + r * .4); box(a, b, w, h, '#ecd9b0', '#bda276'); if (r > .55) dom(a, b - h, w * .36, r > .8 ? '#3f9fb0' : '#f3e6c8') } }
    else if (s0 === 'onion') { const h = w * (big ? .8 : .6); box(a, b, w * .95, h, '#f6eedd', '#c5b597'); if (big) for (const [q, z] of [[-.5, .24], [.5, .24], [0, .38]]) { const X = a + q * w, Y = b - h - (q ? 0 : w * .2); box(X, Y + w * .2, z * w, w * .3, '#f6eedd', '#c5b597'); g.fillStyle = ERA.y > 1000 ? '#e8b63a' : '#8a5aa8'; g.beginPath(); g.moveTo(X, Y - z * w * 2.1); g.bezierCurveTo(X + z * w * .3, Y - z * w * 1.2, X + z * w * 1.3, Y - z * w * .7, X + z * w * .5, Y - w * .08); g.lineTo(X - z * w * .5, Y - w * .08); g.bezierCurveTo(X - z * w * 1.3, Y - z * w * .7, X - z * w * .3, Y - z * w * 1.2, X, Y - z * w * 2.1); g.fill() } else F('#a8503a', [a - w * .6, b - h], [a, b - h - w * .5], [a + w * .6, b - h]) }
    else if (s0 === 'spire') { if (big) { const c1 = '#f2c84a', c2 = '#c08f2a'; for (let q = 0; q < 3; q++) box(a, b - q * w * .16, w * (1.4 - q * .3), w * .18, '#f6ead0', '#cdb98f'); g.fillStyle = c1; g.beginPath(); g.moveTo(a, b - w * 1.9); g.quadraticCurveTo(a + w * .1, b - w, a + w * .42, b - w * .46); g.lineTo(a - w * .42, b - w * .46); g.quadraticCurveTo(a - w * .1, b - w, a, b - w * 1.9); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(a, b - w * 1.9); g.quadraticCurveTo(a + w * .1, b - w, a + w * .42, b - w * .46); g.lineTo(a + w * .08, b - w * .46); g.fill() } else { const h = w * .55; box(a, b, w * .9, h, '#e8cfa0', '#ad8a5c'); F('#a8452e', [a - w * .65, b - h + 1], [a - w * .15, b - h - w * .42], [a + w * .15, b - h - w * .42], [a + w * .65, b - h + 1]); F('#c9683f', [a - w * .3, b - h - w * .38], [a, b - h - w * .85], [a + w * .3, b - h - w * .38]) } }
  } return SPR[k] = v
}
const farmIcon = () => ERA.y < 1150 ? 'granary' : 'windmill';
function bldE(k0) {
  const y = ERA.y, n = k0 === 1 ? y >= 1900 ? 'bunker' : '' : y < 1800 ? farmIcon() : ''; if (!n) return bldS(k0); const k = 'be' + n; if (SPR[k]) return SPR[k];
  const v = cvs(72, 72), g = v.getContext('2d'), d = tintI(n, '#15100c', 58), c = tintI(n, k0 === 1 ? '#c8c3b2' : '#f0d28a', 58); for (let i = 0; i < 12; i++) g.drawImage(d, 7 + Math.cos(i * .524) * 3.5, 7 + Math.sin(i * .524) * 3.5); g.drawImage(c, 7, 7); return SPR[k] = v
}
// before gunpowder the guns are swords
const eraSfx = k => gun() ? k : ({ hit1: 'blade1', hit2: 'blade2', hit3: 'blade3', hit4: 'blade4', cannon: 'arrow' }[k] || k);

/* ───────── E SAILING ───────── */
const CS = 8, GW = Math.ceil(M.w / CS), GH = Math.ceil(M.h / CS), GX = GH + 12, wet0 = new Uint8Array(GW * GX), wet = new Uint8Array(GW * GX), SEAOK = new Uint8Array(GW * GX), ports = new Int32Array(N).fill(-1), floods = new Map(); let sailWhy = 'far', shots = [];
const carve = (g, l, v) => { const [[x1, y1], [x2, y2]] = l; for (let u = 0; u <= 1; u += .01) { const a = (x1 + (x2 - x1) * u) / CS | 0, b = (y1 + (y2 - y1) * u) / CS | 0; if (!g[b * GW + a]) g[b * GW + a] = v } };
function initSea() {                 // coarse sea map: 0 land, 1 open sea, 2 near a coast
  for (let b = 0; b < GX; b++) for (let a = 0; a < GW; a++) { let n = 0; if (b >= GH) n = 9; else for (let q = 1; q < CS; q += 2) for (let w = 1; w < CS; w += 2) { const X = a * CS + w, Y = b * CS + q; if (X < M.w && Y < M.h && !landData[Y * M.w + X]) n++ } wet0[b * GW + a] = n >= 4 ? 1 : 0 }
  for (const l of A.straits.open) carve(wet0, l, 1);
  const cp = new Int32Array(GW * GX), size = [0], q = []; for (let s = 0; s < cp.length; s++) if (wet0[s] && !cp[s]) { const id = size.length; let n = 0; q.push(s); cp[s] = id; while (q.length) { const c = q.pop(), a = c % GW; n++; for (const d of [a ? c - 1 : -1, a < GW - 1 ? c + 1 : -1, c - GW, c + GW]) if (d >= 0 && d < cp.length && wet0[d] && !cp[d]) { cp[d] = id; q.push(d) } } size.push(n) }
  for (let c = 0; c < GW * GH; c++) SEAOK[c] = wet0[c] && size[cp[c]] >= 60 ? 1 : 0;
  const best = new Float64Array(N).fill(1e9); for (let b = 0; b < GH; b++) for (let a = 0; a < GW; a++) { const c = b * GW + a; if (!wet0[c] || size[cp[c]] < 60) continue; for (let q = -4; q < CS + 4; q += 3) for (let w = -4; w < CS + 4; w += 3) { const i = idAt(a * CS + w, b * CS + q); if (i < 0) continue; const d = Math.hypot(P[i].x - a * CS, P[i].y - b * CS) + (size[cp[c]] < 5000 ? 60 : 0); if (d < best[i]) { best[i] = d; ports[i] = c } } }
}
function water() {                   // the Suez canal opens in 1869, ships round Africa from 1498
  wet.set(wet0); if (ERA.y >= 1869) carve(wet, A.straits.suez, 1); if (ERA.y >= 1914 && A.straits.panama) carve(wet, A.straits.panama, 1); if (ERA.y < 1498 || MAPID !== 'classic') wet.fill(0, GH * GW);
  for (let c = GW; c < GW * GH - GW; c++) if (wet[c] && (!wet[c - 1] || !wet[c + 1] || !wet[c - GW] || !wet[c + GW])) wet[c] = 2
}
const seaMax = () => { const y = ERA.y; return (y < -1000 ? 420 : y < 0 ? 900 : y < 700 ? 1200 : y < 1450 ? 2200 : 1e6) * 1.25 * 2.5416 / M.km };
const NB = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, 1]];
const floodSea = i => floodC(ports[i]);
function floodC(i) {                 // sea distance from a sea square to everywhere
  let d = floods.get(i); if (d) return d; if (floods.size > 11) floods.delete(floods.keys().next().value); d = new Int32Array(GW * GX).fill(1e9); const B = Array.from({ length: 32 }, () => []), s = i, lim = seaMax() * 1.3; d[s] = 0; B[0].push(s); let left = 1;
  for (let v = 0; left > 0 && v < lim; v++) { const b = B[v & 31]; if (!b.length) continue; B[v & 31] = []; left -= b.length; for (const c of b) { if (d[c] !== v) continue; const a = c % GW; for (const [p, q, g] of NB) { const e = c + p + q * GW; if (a + p < 0 || a + p >= GW || e < 0 || e >= d.length || !wet[e]) continue; const w = v + (wet[e] === 2 || e >= GH * GW ? g ? 21 : 15 : g ? 14 : 10); if (w < d[e]) { d[e] = w; B[w & 31].push(e); left++ } } } }
  floods.set(i, d); return d
}
function sailSrc(o, i) {             // best own harbours for that target
  sailWhy = 'noway'; if (ports[i] < 0) { sailWhy = 'far'; return [] } const d = floodSea(i), m = seaMax(), r = []; let any = 0, far = 0;
  for (let j = 0; j < N; j++) if (S.own[j] === o && ports[j] >= 0) { any = 1; const v = d[ports[j]]; if (v > m) { if (v < 1e9) far = 1; continue } if (S.tr[j] < 4) { sailWhy = 'weakf'; continue } r.push([j, v, S.tr[j] / (1 + v / 4000)]) }
  if (!any) sailWhy = 'noport'; else if (!r.length && sailWhy === 'noway') sailWhy = far || m < 1e5 ? 'farsea' : 'noway'; return r.sort((a, b) => b[2] - a[2]).slice(0, 3)
}
function seaPath(j, i) {             // walk down the distance map, then smooth it
  return [[P[j].x, P[j].y], ...walkSea(ports[j], floodSea(i)), [P[i].x, P[i].y]]
}
function walkSea(c, d) {
  const r = []; for (let k = 0; k < 4000 && d[c] > 0; k++) { r.push([(c % GW + .5) * CS, (c / GW | 0) * CS + CS / 2]); const a = c % GW; let b = -1, bv = d[c]; for (const [p, q] of NB) { const e = c + p + q * GW; if (a + p < 0 || a + p >= GW || e < 0 || e >= d.length) continue; if (d[e] < bv) { bv = d[e]; b = e } } if (b < 0) break; c = b }
  r.push([(c % GW + .5) * CS, (c / GW | 0) * CS + CS / 2]); for (let t = 0; t < 3; t++) for (let k = 1; k < r.length - 1; k++) r[k] = [(r[k - 1][0] + r[k][0] * 2 + r[k + 1][0]) / 4, (r[k - 1][1] + r[k][1] * 2 + r[k + 1][1]) / 4];
  return r.filter((_, k) => k % 3 === 0 || k === r.length - 1)
}
const pathLen = q => { let L = 0; for (let i = 1; i < q.length; i++) L += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); return L };
function sail(o, i, ratio, max = 3) {
  let sum = 0; for (const [j] of sailSrc(o, i).slice(0, max)) { const n = S.tr[j] * ratio; if (n < 2) { sailWhy = 'weakf'; continue } const pts = seaPath(j, i), L = pathLen(pts); S.tr[j] -= n; S.arm.push({ o, f: j, to: i, n: n * .9, u: 0, dur: clamp(L / (ERA.y < 1500 ? 115 : ERA.y < 1850 ? 145 : 185), 1.5, 60) / (o === S.me ? 1 + .25 * cd('spd') : 1), pts, sea: true, sail: 1, L, seed: rnd(9) }); sum += n } return sum
}
function sailed(i, o) { if (inTruce(S.me, o)) S.tru[S.me * K + o] = S.tru[o * K + S.me] = 0; if (!atWar(S.me, o)) declare(S.me, o, 90); S.f.sail = 1; sfx('splash', .5); sfx('send2', .4, .8, .1); rings.push({ x: P[i].x, y: P[i].y, u: 0, r: 60, c: '#9fd8ff' }) }
function thinkSea() { if (FR) return;                // computer fleets land on enemy and tribal coasts
  const l = []; for (let c = 0; c < REB; c++) if (S.alive[c] && c !== S.me && st.n[c] > 1) l.push(c); if (!l.length) return; const c = pick(l); let best = -1, bv = 0;
  for (let k = 0; k < 40; k++) { const i = rnd(N) | 0, d = S.own[i]; if (d === c || ports[i] < 0 || !atWar(c, d) || isAl(c, d) || LINK[i].some(e => S.own[e.q] === c)) continue; if (d === S.me && (S.t < 60 || Math.random() > (isP() ? df().hit : .5))) continue; const near_ = S.cap[c] >= 0 ? Math.hypot(P[i].x - P[S.cap[c]].x, P[i].y - P[S.cap[c]].y) : 2000, v = (d < REB ? 3 : 1) / (1 + S.tr[i] / 20) / (1 + near_ / 700); if (v > bv) { bv = v; best = i } }
  if (best < 0) return; const s = sailSrc(c, best); if (!s.length || S.tr[s[0][0]] * .63 * SK[c] < S.tr[best] * defMul(best) * 1.35 + 4) return; sail(c, best, .7, 1); if (S.own[best] === S.me) { hint(nm(c) + ' ⛵'); sfx('horn', .3, .9) }
}
let aimAt = -1, aimT = 0, aimR = null;
function aimSea() {                  // dotted sea route and the odds
  const i = hov, o = S.own[i]; if (o === S.me || ports[i] < 0 || (S.mode === 'god' && (!atWar(S.me, o) || o >= REB)) || LINK[i].some(l => S.own[l.q] === S.me)) return;
  if (aimAt !== i) { aimAt = i; aimT = clock + .14; aimR = null } if (clock < aimT) return; if (!aimR || clock > aimR.t) aimR = { t: clock + .5, l: sailSrc(S.me, i).map(e => [e[0], aimR && aimR.l.find(q => q[0] === e[0]) ? aimR.l.find(q => q[0] === e[0])[1] : seaPath(e[0], i)]) };
  if (!aimR.l.length) return; let sum = 0; for (const [j] of aimR.l) sum += S.tr[j] * ratio * .9 * atkMul(S.me, true); const need = S.tr[i] * defMul(i, S.me), c = sum > need * 1.08 ? '#8df07a' : sum > need * .7 ? '#ffd76a' : '#ff7a6a';
  x.strokeStyle = c; x.lineWidth = 2.5; x.setLineDash([3, 9]); x.lineDashOffset = -clock * 40; x.globalAlpha = .85; for (const [, q] of aimR.l) { x.beginPath(); q.forEach((e, k) => k ? x.lineTo(sx(e[0]), sy(e[1])) : x.moveTo(sx(e[0]), sy(e[1]))); x.stroke() } x.setLineDash([]); x.globalAlpha = 1; x.font = '800 17px Kanit,sans-serif'; txt(`⛵ ${fmt(sum)} ⚔ ${fmt(need)}`, sx(P[i].x), sy(P[i].y) - 34, c, 4)
}

/* ───────── F ERA POWERS ───────── */
const siegeKind = () => { const y = yearOf(); return y < 500 ? ['fire', 'flaming-arrow'] : y < 1450 ? ['stone', 'trebuchet'] : y < 1900 ? ['cannon', 'cannon'] : y < 1939 ? ['shell', 'artillery-shell'] : y < 1945 ? ['bomb', 'fire-bomb'] : null };
const costOf = k => k === 'nuke' && siegeKind() ? 70 : TOOLS.find(q => q[0] === k)[2];
const tn = k => { if (k[1] === '_') return gNm(k); const s = siegeKind(), y = ERA.y; return FR && (k === 'fort' || k === 'factory') ? t(k === 'fort' ? 'fcity' : 'fstate') : k === 'nuke' && s ? t('sg')[s[0]] : k === 'factory' && y < 1800 ? t(y < 1150 ? 'farm' : 'mill') : k === 'fort' && y >= 1900 ? t('bunker') : t(k) };
const eraIcon = (k, ic) => { const s = siegeKind(), y = ERA.y, u = S.me >= 0 && C[S.me].cu; return FR && (k === 'fort' || k === 'factory') ? k === 'fort' ? 'village' : 'castle' : k === 'nuke' && s ? s[1] : k === 'factory' && y < 1800 ? farmIcon() : k === 'fort' && y >= 1900 ? 'bunker' : k === 'troops' ? (S.me >= 0 && unitName(S.me)) || (y < 1930 ? CARDI(eraK) : 'tank') : k === 'war' ? y < 1900 ? 'crossed-sabres' : ic : k === 'plague' && y < 1900 ? 'skull' : k === 'shield' ? u === 'ro' ? 'roman-shield' : u === 'no' || u === 'ce' ? 'viking-shield' : u === 'gr' ? 'round-shield' : ic : ic };
function volley(a, b, n, k) { if (!vis(b.x, b.y) || shots.length > 260) return; const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, m = Math.min(70, L); for (let j = 0; j < n; j++) shots.push({ x0: b.x - dx / L * m + rnd(-14, 14), y0: b.y - dy / L * m + rnd(-14, 14), x: b.x + rnd(-13, 13), y: b.y + rnd(-10, 10), u: -rnd(.5), v: 2.2, h: 26, k }) }
function siege(i) {
  const p = P[i], kd = siegeKind()[0]; let s = null, bd = 1e9; if (S.me >= 0) for (let j = 0; j < N; j++) if (S.own[j] === S.me && j !== i) { const d = Math.hypot(P[j].x - p.x, P[j].y - p.y); if (d < bd) { bd = d; s = P[j] } } if (!s || bd > 420) s = { x: p.x - 260, y: p.y - 90 };
  sfx(kd === 'fire' ? 'send1' : 'send2', .6, .8); if (kd === 'cannon' || kd === 'shell') for (let j = 0; j < 4; j++) setTimeout(() => sfx('cannon', .5, rnd(.8, 1.1)), j * 130); const n = kd === 'fire' ? 34 : 13;
  for (let j = 0; j < n; j++) { const a = rnd(6.28), r = Math.sqrt(Math.random()) * p.r * 1.2, e = kd === 'bomb'; shots.push({ x0: (e ? p.x - 330 + j * 26 : s.x + rnd(-20, 20)), y0: e ? p.y - 150 + rnd(-20, 20) : s.y + rnd(-20, 20), x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, u: -j * (kd === 'fire' ? .025 : .1), v: .95, h: kd === 'stone' ? 170 : e ? 0 : 110, k: kd, hit: 1, last: j === n - 1 ? i : -1 }) }
}
function shotsTick(dt) {
  for (let k = shots.length - 1; k >= 0; k--) {
    const s = shots[k]; s.u += dt * s.v; if (s.u < 0) continue; if (s.u >= 1) {
      shots.splice(k, 1); if (!s.hit) { part(s.x, s.y, rnd(10, 40), '#d8c8a8', .3, 1.6); continue }
      const f = s.k === 'fire'; fireball(s.x, s.y, f ? 3 : 9, f ? 14 : 38, f ? 9 : 17); if (!f) { smoke.push({ x: s.x, y: s.y, vx: rnd(-8, 8), vy: -12, t: 1.6, r: 9 }); sfx('far', .4, rnd(.8, 1.3), .08); sfx(gun() ? 'boom' : 'hit1', .28, rnd(.9, 1.4), .12); shake(4) }
      if (s.last >= 0) { const i = s.last, p = P[i]; S.tr[i] *= .1; S.bl[i] = 0; for (const l of LINK[i]) if (!l.sea) S.tr[l.q] *= .5; scars.push({ x: p.x, y: p.y, t: 26, r: Math.min(50, p.r * 1.4) }); boomRing(p.x, p.y, 9); shake(11); battle += 3; floatTxt(p.x, p.y, '-90%', '#ff9a80') } continue
    }
    const at = u => [sx(s.x0 + (s.x - s.x0) * u), sy(s.y0 + (s.y - s.y0) * u) - Math.sin(u * Math.PI) * s.h * cam.z], a = at(s.u), b = at(Math.max(0, s.u - .06));
    if (s.k === 'arrow' || s.k === 'fire') { x.strokeStyle = s.k === 'fire' ? '#ff9a3c' : '#2a1c10'; x.lineWidth = s.k === 'fire' ? 2.6 : 1.8; x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(a[0], a[1]); x.stroke(); if (s.k === 'fire') { x.fillStyle = '#ffe9a0'; x.beginPath(); x.arc(a[0], a[1], 2.2, 0, 7); x.fill() } }
    else { const r = (s.k === 'stone' ? 5 : 3.6) * clamp(cam.z, .7, 1.5); x.fillStyle = '#17120e'; x.beginPath(); x.arc(a[0], a[1], r + 1, 0, 7); x.fill(); x.fillStyle = s.k === 'stone' ? '#a89c88' : '#55504a'; x.beginPath(); x.arc(a[0], a[1], r, 0, 7); x.fill() }
  }
}

/* ───────── G HOLD = RAPID ───────── */
let rk = null;                       // the key being held: k power, c key code, t countdown, i last province
const RAPID = { troops: .16, shield: .16, fort: .16, factory: .16, plague: .2, rebel: .22, meteor: .16, nuke: .4, zombie: .22, wave: .9, tornado: .3, dove: .3, dice: .8 }, STACK = { troops: 1, meteor: 1, nuke: 1, tornado: 1, wave: 1, dice: 1 };
function rapid(k, i, last) {         // false = stop repeating
  if (S.mode === 'play' && S.mana < costOf(k)) { hint(t('poor')); return false } if (i < 0 || (i === last && !STACK[k])) return true;
  if ((k === 'fort' || k === 'factory') && (!FR && S.bl[i] === (k === 'fort' ? 1 : 2) || (S.mode === 'play' && S.own[i] !== S.me))) return true; if (k === 'dice') castKey(k); else { const o = tool; tool = k; useTool(i, true); tool = o } return true
}
function holdKey(dt) { if (!rk || !S.on || S.pick || replaying || open('#modal') || (rk.t -= dt) > 0) return; rk.t = RAPID[rk.k]; if (!rapid(rk.k, ptr && !ptr.touch ? hov : -1, rk.i)) { rk = null; uiTools(); return } rk.i = hov }
function holdMouse(dt) {             // keeps attacking whatever is under the pointer
  if (!drag || drag.moved && !drag.held || drag.paint || drag.pinch || !S.on || S.pick || replaying || picking > -2 || open('#modal') || (holdT -= dt) > 0) return;
  const i = hov, k = drag.tool; if (k === 'hand' && FR) { freeHold(); return } if (k === 'hand') { holdT = .15; if (i < 0 || S.me < 0) return; if (S.own[i] === S.me) { if (drag.held && drag.own !== i) { drag.own = i; return } holdT = .3 } drag.own = i; if (isAl(S.me, S.own[i])) return; if (clickProv(i, false)) drag.held++; return }
  if (!RAPID[k]) return; holdT = RAPID[k]; if (rapid(k, i, drag.last)) { drag.held++; drag.last = i } else drag.tool = 'none'
}

/* ───────── FIND YOUR WAY: jump to the best front, list of countries ───────── */
Object.assign(TXT.th, { front: 'ไปชายแดนที่น่าตี', nofront: 'ไม่มีชายแดนให้ตี ลองส่งเรือ', pickno: 'ยังไม่ได้เลือกประเทศ คลิกบนแผนที่หรือในแถบล่าง', off: 'ศัตรูอยู่นอกจอ กด U หรือปุ่มดาบไขว้ เพื่อไปชายแดน' });
Object.assign(TXT.en, { front: 'Go to the best front', nofront: 'No land front, try a fleet', pickno: 'No country chosen yet: click the map or the list below', off: 'Enemies are off screen: press U or the swords button' });
const myPort = () => { for (let i = 0; i < N; i++) if (S.own[i] === S.me && ports[i] >= 0) return true; return false };
let seenF = [];
function targets() { const r = []; for (let i = 0; i < N; i++) { const o = S.own[i]; if (o === S.me || isAl(S.me, o)) continue; let s = 0; for (const l of LINK[i]) if (S.own[l.q] === S.me) s += S.tr[l.q] * ratio * atkMul(S.me, l.sea); if (s) r.push([i, s / (S.tr[i] * defMul(i, S.me) + 1) * (atWar(S.me, o) ? 1 : .3)]) } return r.sort((a, b) => b[1] - a[1]) }
function goFront() {                 // each press shows the next good front, somewhere else
  if (!S.on || S.me < 0) return; if (FR) { const f = frontPts(), far_ = f.find(e => seenF.every(j => Math.hypot(j.x - e.x, j.y - e.y) > 250)); if (!f.length) { hint(t('nofront')); return } if (!far_) seenF = []; const e = far_ || f[0]; seenF.push(e); fly(e.x, e.y, Math.max(cam.z, .7)); rings.push({ x: e.x, y: e.y, u: -1.2, r: 90, c: '#ffd76a' }); sfx('click', .4); return } const l = targets(); if (!l.length) { hint(t('nofront')); return } const far = e => seenF.every(j => Math.hypot(P[j].x - P[e[0]].x, P[j].y - P[e[0]].y) > 350); let e = l.find(far); if (!e) { seenF = []; e = l[0] }
  const p = P[e[0]]; seenF.push(e[0]); fly(p.x, p.y, Math.max(cam.z, .85)); rings.push({ x: p.x, y: p.y, u: -1.2, r: 90, c: '#ffd76a' }); sfx('click', .4)
}
$('#bFront').onclick = goFront;
let offT = 0; setInterval(() => {    // tell the player when there is nothing to attack on screen
  if (!S.on || S.me < 0 || S.mode !== 'play' || !S.speed || S.pick || replaying || open('#modal') || document.hidden) { offT = 0; return }
  const l = FR ? [] : targets(); if (!l.length || l.some(e => Math.abs(P[e[0]].x - cam.x) * cam.z < W / 2 - 40 && Math.abs(P[e[0]].y - cam.y) * cam.z < H / 2 - 60)) { offT = 0; return } if (++offT === 3 || offT % 20 === 0) hint(t('off'))
}, 1000);
function pickList(b) {               // every country of the era, biggest first
  const n = {}; for (const c of home) if (c < REB) n[c] = (n[c] | 0) + 1; const d = document.createElement('div'); d.className = 'plist'; b.prepend(d);
  for (const c of Object.keys(n).map(Number).sort((a, b) => n[b] - n[a])) { const e = document.createElement('button'); e.innerHTML = flagImg(c) + esc(nm(c)); e.className = c === picking ? 'on' : ''; e.onclick = () => choose(c); d.append(e) }
  d.onwheel = e => { d.scrollLeft += e.deltaY; e.preventDefault() }; d.scrollLeft = listX; d.onscroll = () => listX = d.scrollLeft; const o = d.querySelector('.on'); if (o && (o.offsetLeft < d.scrollLeft || o.offsetLeft + o.offsetWidth > d.scrollLeft + d.clientWidth)) d.scrollLeft = o.offsetLeft - d.clientWidth / 2
}
let listX = 0;

Object.assign(TXT.th, { nreb: 'กบฏ', nzom: 'ซอมบี้', ntri: 'ชนเผ่าอิสระ', dif: ['ง่าย', 'กลาง', 'ยาก', 'โหดสุด'], difd: ['ทหารคุณเกิดไว ศัตรูใจเย็น', 'สู้กันแฟร์ๆ ศัตรูเริ่มบุกคุณบ่อยขึ้น', 'ศัตรูแข็งแรงกว่าปกติ และรวมหัวกันเร็ว', 'ศัตรูโกงเต็มที่ บุกคุณตั้งแต่ต้นเกม'] });
Object.assign(TXT.en, { nreb: 'Rebels', nzom: 'Zombies', ntri: 'Free tribes', dif: ['Easy', 'Medium', 'Hard', 'Impossible'], difd: ['Your troops grow fast and enemies are calm', 'A fair fight, enemies attack you more often', 'Enemies are stronger and unite against you sooner', 'Enemies cheat and attack you from the very start'] });

/* ───────── H ERA MENU ───────── */
let eraSel = 0, eraMode = 'play';
const eraVis = () => A.eras.map((e, k) => k).filter(k => !A.eras[k].s);   // eras with almost nobody on this map are left out
function eraTxt(k) {                 // [title, second line]: other maps show their own biggest states
  const e = A.eras[k], q = t('era')[k].split('|'); const cl = MAPID === 'classic', nw = NEWY.includes(e.y); if (cl && !nw) return q; let l;
  if (e.c) l = e.c.slice(0, 5).map(c => lang === 'th' ? c[1] : (A.nml[c[0]] || {})[lang] || c[0]); else { const n = {}; for (const p of P) n[p.c] = (n[p.c] | 0) + p.a; l = Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 5).map(c => lang === 'th' ? MOD0[c].th : (A.nml[MOD0[c].en] || {})[lang] || MOD0[c].en); l.unshift(q[0]) }
  if (cl && e.y !== 230) return [q[0], l.join(', ')];   // new eras: name the states that are really on this map
  return [l[0], l.slice(1).join(', ')]
}
{ const d = document.createElement('div'); d.id = 'eras'; d.className = 'screen hide'; document.body.insertBefore(d, $('#pick')) }
function eraMenu(mode) { save(); S.on = false; picking = -2; placing = null; eraMode = mode; eraSel = eraK; for (const q of ['#menu', '#hud', '#pick', '#modal', '#cards', '#offer']) show(q, 0); show('#eras', 1); setEra(eraK); fly(M.w * .5, M.h * .47, minZ()); unhint(); uiEras(); sfx('click', .4) }
function uiEras() {
  const b = $('#eras'); b.innerHTML = `<h2>${t(eraMode === 'god' ? 'erag' : 'erah')}</h2>${eraMode === 'play' ? '<div class="dif"></div>' : ''}<div class="eg"></div><div class="row"></div>`; uiDif();
  eraVis().forEach((k, vi) => { const e = A.eras[k], T = THEMES[k], q = eraTxt(k), v = document.createElement('button'); v.className = 'ec' + (k === eraSel ? ' on' : ''); if (vi < 9) v.dataset.k = vi + 1; v.style.cssText = `--p:${T[0]};--g:${T[2]};--l:${T[3]};--f:${eFont(k)};--h:${lang === 'th' && ['E1', 'E4', 'E5', 'E7', 'E8'].includes(eFont(k)) ? '1.6;--q:' + (eFont(k) === 'E5' ? '.85em' : '.5em') : 1.4}`; const ic = A.icons[MAPID !== 'classic' && e.c && e.c[0] ? e.c[0][3] : T[9]]; v.innerHTML = `<i style="-webkit-mask-image:url('${ic}');mask-image:url('${ic}')"></i><em>${e.y < 0 ? t('bc')(-e.y) : e.y === 2026 && lang === 'th' ? 'พ.ศ. 2569' : t('ad')(e.y)}</em><b>${q[0]}</b><span>${q[1]}</span>`; v.onclick = () => eraGo(k); b.querySelector('.eg').append(v) });
  const e = document.createElement('button'); e.className = 'pill'; e.textContent = t('back'); e.onclick = () => regMenu(eraMode); b.querySelector('.row').append(e);
}
// difficulty: names and the "only the two top levels cheat" idea from OpenFront, bonus strength per level from Civilization VI
const DIFC = ['#7fd06a', '#f0c060', '#f08a3c', '#e8564a'];
function uiDif() { const b = $('#eras .dif'); if (!b) return; const n = store.dif ?? 1; b.innerHTML = `<div>${t('dif').map((s, i) => `<button class="${i === n ? 'on' : ''}" style="--c:${DIFC[i]}">${'☠'.repeat(i)}${i ? ' ' : ''}${s}</button>`).join('')}<kbd>Tab</kbd></div><span>${t('difd')[n]}</span>`; b.querySelectorAll('button').forEach((e, i) => e.onclick = () => setDif(i)) }
function setDif(i) { store.dif = i; saveStore(); sfx('click', .4); uiDif() }
function langMenu() { modal('🌐', '', Object.keys(LANGS).map(l => [LANGS[l], () => { lang = store.lang = l; saveStore(); tLB = 0; uiAll() }, l === lang])); $('#modal .box').classList.add('lg') }
function eraGo(k) { audioOn(); setEra(k); saveStore(); uiAll(); sfx('gong', .4, 1.2); show('#eras', 0); eraMode === 'god' ? begin('god', -1) : startPick() }
function eraKey(c, n) {
  const cols = getComputedStyle($('#eras .eg')).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, KeyD: 1, ArrowLeft: -1, KeyA: -1, ArrowDown: cols, KeyS: cols, ArrowUp: -cols, KeyW: -cols }[c];
  const vl = eraVis(); if (d) { eraSel = vl[clamp(vl.indexOf(eraSel) + d, 0, vl.length - 1)]; setEra(eraSel); sfx('click', .3); document.querySelectorAll('.ec').forEach((e, k) => { const o = vl[k] === eraSel; e.classList.toggle('on', o); if (o) e.scrollIntoView({ block: 'nearest' }) }) } else if (n) { if (vl[n - 1] !== undefined) eraGo(vl[n - 1]) } else if (c === 'Tab') setDif(((store.dif ?? 1) + 1) % 4); else if (c === 'Enter' || c === 'Space') eraGo(eraSel); else if (c === 'Escape') regMenu(eraMode)
}
Object.assign(G, { DIF, setDif, near, setLang(l) { lang = l; uiAll() }, goFront, targets, SK, setEra, eraMenu, eraGo, sail, sailSrc, seaPath, ports, floodSea, home, unitName, styleOf, city, siege, siegeKind, TRI, REB, cult, eraN, unitS, cityE, bldE, emblem });
for (const [k, f] of [['lang', () => lang], ['ERA', () => ERA], ['shots', () => shots], ['qual', () => qual], ['parts', () => S.arm]]) Object.defineProperty(G, k, { get: f });
