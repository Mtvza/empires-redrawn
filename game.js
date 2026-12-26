'use strict';
/* EMPIRES REDRAWN — map conquest sandbox.
   Sections: 1 text  2 data  3 simulation  4 AI  5 powers  6 render  7 sound  8 input/UI  9 loop */
const $ = s => document.querySelector(s), M = A.map, P = M.prov, C = M.countries, N = P.length;
// countries of the chosen era, then 6 free slots for player-made countries, then rebels, zombies and free tribes
const MOD = C.slice(), NAT = Math.max(C.length, ...A.eras.map(e => e.c.length)); while (C.length < NAT) C.push({ id: 'n' + C.length, en: '?', th: '?', col: '#888888' });
for (let i = 0; i < 6; i++) C.push({ id: 'x' + i, en: '?', th: '?', col: '#888888' });
const REB = C.length; C.push({ id: 'reb', en: 'Rebels', th: 'กบฏ', col: '#26262c' });
const ZOM = C.length; C.push({ id: 'zom', en: 'Zombies', th: 'ซอมบี้', col: '#4c6b22' });
const TRI = C.length; C.push({ id: 'tri', en: 'Free tribes', th: 'ชนเผ่าอิสระ', col: '#8d8468' });
const NOB = C.length; C.push({ id: 'nob', en: 'Empty land', th: 'ที่ว่าง', col: '#33373d' });   // land no country held at that date: nobody can take it
const K = C.length, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

/* ───────── 1 TEXT ───────── */
const TXT = {
  th: { tag: 'คลิกเดียว ยึดทั้งแผนที่', play: 'ยึดโลก', playd: 'เลือกประเทศ แล้วคลิกแคว้นข้างๆ เพื่อบุก', god: 'พระเจ้า', godd: 'แซนด์บ็อกซ์ ดูบอทรบกัน ใช้พลังได้ไม่จำกัด', cont: '▶ เล่นต่อ', cred: 'เครดิต', pickc: 'คลิกเลือกประเทศบนแผนที่', start: 'เริ่มเลย', back: 'กลับ', rand: 'สุ่ม',
    s: ['ง่ายมาก', 'ง่าย', 'กลาง', 'ยาก', 'โหดมาก'], prov: 'แคว้น', hand: 'บุก', troops: 'เสริมทัพ', shield: 'โล่', dove: 'สงบศึก', plague: 'โรคระบาด', rebel: 'กบฏ', meteor: 'อุกกาบาต', dice: 'สุ่มเหตุ', war: 'ยุให้รบ', paint: 'ระบายสี', power: 'พลัง',
    h1: 'คลิกแคว้นติดชายแดน เพื่อบุก (กดค้างได้)', h2: 'คลิกแคว้นตัวเอง เพื่อเรียกทัพมารวม', hg: 'คลิกประเทศไหนก็ได้ เพื่อเข้าสิงแล้วสั่งบุก', far: 'ไกลไป ต้องติดชายแดนหรือมีเส้นทางเรือ', weak: 'ทหารไม่พอ', poor: 'พลังไม่พอ', truce: 'ยังสงบศึกอยู่',
    waron: (a, b) => `${a} ประกาศสงครามกับ ${b}`, fell: a => `${a} ล่มสลาย!`, capf: a => `เมืองหลวง ${a} แตก!`, back2: a => `${a} กู้ชาติสำเร็จ!`, win: 'ครองโลกแล้ว!', winp: d => `ใช้เวลา ${d} ปี`, lose: 'ประเทศล่มสลาย', losep: 'ยังไม่จบ เข้าสิงประเทศอื่นแล้วแก้แค้นได้', poss: 'สิงประเทศอื่น', again: 'เล่นใหม่', keep: 'เล่นต่อ', replay: 'ดูย้อนเวลา', menu: 'เมนูหลัก', watch: 'ผู้ชม',
    p1: 'เลือกประเทศแรก', p2: a => `ให้ ${a} รบกับใคร?`, pp: 'คลิกประเทศที่จะใช้สี', pp2: a => `ลากระบายให้ ${a}`, gift: 'กล่องเสบียง! คลิกเก็บเลย', golden: a => `ยุคทองของ ${a}`, storm: 'ฝนอุกกาบาต!', ww: 'สงครามโลก!', plagueE: 'โรคระบาด!', rebE: 'กบฏทั่วแผ่นดิน!', peace: a => `${a} สงบศึก`, cut: 'ขาดเสบียง', pause: 'หยุด', year: 'ปี' },
  en: { tag: 'One click. Take the whole map.', play: 'Conquer', playd: 'Pick a country, then click a neighbour to attack', god: 'God mode', godd: 'Sandbox: watch nations fight, unlimited powers', cont: '▶ Continue', cred: 'Credits', pickc: 'Click a country on the map', start: 'Start', back: 'Back', rand: 'Random',
    s: ['Very easy', 'Easy', 'Medium', 'Hard', 'Brutal'], prov: 'provinces', hand: 'Attack', troops: 'Troops', shield: 'Shield', dove: 'Peace', plague: 'Plague', rebel: 'Revolt', meteor: 'Meteor', dice: 'Chaos', war: 'Start war', paint: 'Paint', power: 'POWER',
    h1: 'Click a province on your border to attack (or hold)', h2: 'Click your own province to gather troops', hg: 'Click any country to possess it, then attack', far: 'Too far: needs a border or a sea route', weak: 'Not enough troops', poor: 'Not enough power', truce: 'Truce still active',
    waron: (a, b) => `${a} declared war on ${b}`, fell: a => `${a} has fallen!`, capf: a => `${a}'s capital fell!`, back2: a => `${a} is reborn!`, win: 'You rule the map!', winp: d => `It took ${d} years`, lose: 'Your country has fallen', losep: 'Not over yet: possess another country and get revenge', poss: 'Possess another', again: 'New game', keep: 'Keep playing', replay: 'Watch time-lapse', menu: 'Main menu', watch: 'Spectator',
    p1: 'Pick the first country', p2: a => `Who should ${a} fight?`, pp: 'Click a country to pick its colour', pp2: a => `Drag to paint for ${a}`, gift: 'Supply crate! Click it', golden: a => `Golden age: ${a}`, storm: 'Meteor storm!', ww: 'World war!', plagueE: 'Plague!', rebE: 'Mass revolt!', peace: a => `${a} is at peace`, cut: 'Cut off', pause: 'Pause', year: 'Y' }
};
let store = {}; try { store = JSON.parse(localStorage.getItem('cc1') || '{}') } catch (e) { }
const saveStore = () => { try { localStorage.setItem('cc1', JSON.stringify(store)) } catch (e) { } };
let lang = store.lang || 'en';      // English first, the rest are in lang.js
const t = k => { const v = (TXT[lang] || TXT.en)[k]; return v === undefined ? TXT.en[k] : v };
const nm = c => { const o = C[c]; return lang === 'en' || o.d ? o.en : lang === 'th' ? o.th : c === REB ? t('nreb') : c === ZOM ? t('nzom') : c === TRI ? t('ntri') : c === NOB ? nobTx(0) : (A.nml[o.en] || {})[lang] || o.en };
// share of the map that wins: 60%, more when the country already starts with a big part
const goal = () => { let n = 0; for (const c of home) if (c === S.me) n++; const NL = home.filter(c => c !== NOB).length || N, s = n / NL * 100; if (MAPID === 'classic') return s > 35 ? Math.min(98, Math.round(s) + 25) : 60; return s > 30 ? Math.min(95, Math.round(s) + 35) : Math.round(60 * Math.min(1, Math.sqrt(229 / NL))) };
// measured with a test player (tools/balance.mjs) so every map is about as hard as the first one: help for the player before 1500, 1530-1900, after 1900
const BAL = { africa: [0.8, 1.88, 1.92], americas: [1.18, 1.66, 3.42], asia: [0.86, 1.38, 2.86], asiaoce: [0.77, 1.17, 2.99], camerica: [0.84, 1.29, 1.02], easia: [0.51, 0.63, 0.65], eurafrica: [1.49, 1.21, 3.08], eurasia: [4.07, 1.6, 3.16], europe: [1.66, 1.0, 1.65], med: [4.28, 0.95, 1.01], mideast: [1.47, 0.89, 0.91], namerica: [0.87, 0.93, 1.03], oceania: [1.06, 1.14, 1.29], oldworld: [1.1, 1.77, 4.3], samerica: [1.02, 1.16, 1.24], sasia: [0.47, 1.29, 0.99], seasia: [0.57, 0.93, 0.73], wafrica: [0.79, 2.24, 1.07], world: [1.9, 1.88, 4.5], classic: [4.5, 2.47, 3.1], andes: [0.69, 1.44, 1.01], atlantic: [2.16, 1.72, 2.38], balkans: [0.76, 0.84, 1.19], casia: [2.32, 0.74, 0.84], eafrica: [0.63, 1.69, 0.78], eeurope: [0.94, 1.1, 0.64], indianocean: [1.0, 2.67, 1.51], jpkor: [0.61, 0.59, 0.91], nafrica: [0.77, 2.07, 0.9], nordic: [1.4, 0.84, 1.09], nusantara: [0.6, 1.25, 0.75], safrica: [0.71, 1.29, 0.86], silkroad: [1.39, 1.34, 2.13], usa: [0.67, 0.91, 0.59], weurope: [1.22, 1.0, 0.92], c_4: [0.69, 2.1, 0.79], c_barbary: [0.71, 0.89, 0.9], c_channel: [0.59, 1.06, 0.94], c_dalmatia: [0.58, 0.69, 1.27], c_gold: [1, 1.4, 0.61], c_iv_go_sl: [0.75, 1.41, 0.71], c_levant: [0.72, 1, 0.88], c_ma_co: [0.56, 0.77, 0.53], c_schina: [0.5, 0.83, 0.68], c_swahili: [0.52, 2.64, 0.67], g_4: [0.57, 1.83, 1.08], g_aden: [0.77, 0.79, 0.93], g_be_th: [0.81, 1.16, 1.15], g_be_th_to: [0.64, 0.82, 0.89], g_bengal: [1.02, 0.93, 0.66], g_biscay: [0.57, 0.62, 0.61], g_bo_fi_ri: [0.77, 0.68, 0.66], g_bohai: [0.56, 0.72, 0.6], g_bothnia: [0.77, 0.58, 0.65], g_guinea: [0.68, 2.45, 0.85], g_mexico: [0.76, 0.76, 1.04], g_pe_om: [0.57, 0.8, 0.74], g_pe_om_ad: [0.79, 0.92, 1.06], g_persian: [0.67, 0.59, 0.7], g_sidra: [1.1, 0.73, 0.68], g_th_to: [0.55, 0.72, 1.01], g_thai: [0.58, 0.8, 0.76], g_tonkin: [0.57, 0.57, 0.52], l_4: [0.77, 2.02, 0.79], l_aral: [0.55, 0.67, 0.6], l_baikal: [0.65, 0.51, 0.7], l_ca_ar: [0.61, 0.76, 0.83], l_ca_ar_bl: [0.6, 1.03, 0.79], l_caspian: [0.56, 0.65, 0.69], l_chad: [0.52, 0.72, 0.76], l_great: [1, 1.08, 0.74], l_titicaca: [0.7, 0.77, 0.74], l_vi_ta: [1, 1.44, 0.62], l_vi_ta_ma: [0.46, 3.12, 0.71], l_victoria: [1, 1.55, 0.81], p_4asia: [0.78, 1.1, 1.28], p_4east: [0.61, 0.93, 1.31], p_4med: [0.77, 1.04, 1.03], p_an_si_ar: [0.54, 0.89, 1.38], p_anatolia: [0.52, 0.7, 0.77], p_ar_ho: [0.72, 0.9, 1.17], p_arabia: [0.87, 0.84, 0.98], p_ba_fl_yu: [0.84, 1.35, 0.9], p_balkan: [0.58, 0.95, 1.12], p_cr_an: [0.58, 0.81, 0.74], p_crimea: [0.64, 0.83, 0.61], p_fl_yu: [0.62, 0.92, 0.93], p_horn: [0.62, 2.13, 0.86], p_ib_it: [0.66, 1.03, 0.94], p_ib_it_ba: [0.7, 1.18, 1.2], p_iberia: [0.55, 0.87, 0.75], p_ic_ml: [0.6, 0.85, 0.89], p_in_ic: [0.89, 1.15, 1.23], p_in_ic_ml: [0.71, 1.13, 1.34], p_indochina: [0.53, 0.88, 0.85], p_it_ba: [0.58, 0.98, 1.28], p_it_ba_an: [0.67, 1.22, 1.17], p_italy: [0.55, 1.05, 0.78], p_jutland: [0.68, 0.72, 0.65], p_ko_ka: [0.48, 0.67, 0.88], p_korea: [0.48, 0.64, 0.62], p_malay: [0.56, 0.86, 0.69], p_scandi: [0.79, 0.7, 0.84], p_sinai: [0.7, 0.76, 0.62], p_yucatan: [0.47, 0.82, 0.78], z_aegean: [0.69, 1, 0.72], z_alps: [0.65, 0.97, 0.77], z_amazon: [0.61, 0.86, 0.86], z_antilles: [1, 1.04, 1.13], z_assam: [0.84, 1.19, 0.63], z_baltics: [0.72, 0.72, 0.6], z_borneo: [1, 1.06, 0.73], z_britain: [0.53, 0.68, 0.71], z_burma: [0.8, 0.65, 0.65], z_cape: [1, 1.24, 0.78], z_carpathia: [0.63, 0.95, 0.98], z_caucasus: [0.54, 0.64, 0.67], z_congo: [1, 2.24, 0.82], z_danube: [0.71, 0.88, 1.15], z_deccan: [0.63, 0.79, 0.51], z_france: [0.66, 1.12, 1.15], z_ganges: [0.74, 0.59, 0.65], z_germany: [0.59, 0.78, 0.8], z_grancolombia: [0.69, 0.97, 0.83], z_guianas: [1, 0.72, 0.6], z_hausa: [0.73, 1.25, 0.75], z_indus: [0.55, 0.9, 0.68], z_isthmus: [0.51, 1.07, 0.8], z_khorasan: [0.51, 0.6, 0.76], z_laplata: [1, 0.71, 0.76], z_lowlands: [0.56, 0.67, 0.55], z_manchuria: [0.52, 0.63, 0.59], z_melanesia: [1, 1, 0.84], z_mesoamerica: [0.62, 0.64, 0.72], z_mesopotamia: [0.54, 0.82, 0.87], z_mongolia: [0.74, 0.68, 0.63], z_mozambique: [1, 2.3, 0.62], z_muscovy: [0.7, 0.62, 0.72], z_nchina: [0.78, 1, 0.64], z_newguinea: [1, 1, 0.73], z_nigerbend: [0.6, 0.89, 0.74], z_nile: [0.78, 0.9, 0.82], z_nitaly: [0.54, 0.71, 0.64], z_persia: [0.6, 0.67, 0.84], z_peru: [0.61, 0.7, 0.81], z_philippines: [0.62, 0.67, 1.33], z_poland: [0.94, 0.72, 0.67], z_ruthenia: [0.55, 0.7, 0.77], z_senegambia: [1, 0.71, 0.91], z_siam: [0.55, 0.76, 0.71], z_sitaly: [0.73, 0.91, 0.8], z_southcone: [1, 0.69, 0.73], z_sudan: [0.73, 0.96, 0.69], z_sulawesi: [0.68, 0.56, 0.71], z_sumatra: [0.5, 0.88, 0.59], z_tarim: [0.78, 0.59, 0.89], z_tibet: [0.71, 0.82, 0.64], z_transoxiana: [0.53, 0.78, 0.69], z_vietnam: [0.5, 0.68, 0.63], z_yangtze: [0.55, 1, 0.79], z_yunnan: [0.88, 0.7, 0.59], z_zambezi: [0.57, 1.6, 0.64] };
const hlp = () => (BAL[MAPID] || [1, 1, 1])[ERA.y < 1500 ? 0 : ERA.y < 1900 ? 1 : 2];
const PK = N / 532, isP = () => S.mode === 'play';   // the map used to have 532 provinces: counts are scaled by PK

/* ───────── 2 DATA ───────── */
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
C.forEach(c => c.rgb = hex(c.col));
const home = P.map(p => p.c), LINK = P.map(p => p.adj.map(q => ({ q, sea: null })));
M.sea.forEach(([a, b, x1, y1, x2, y2]) => { LINK[a].push({ q: b, sea: [x1, y1, x2, y2] }); LINK[b].push({ q: a, sea: [x2, y2, x1, y1] }) });
const CAPB = P.map(p => Math.round(12 + Math.sqrt(Math.max(0, p.pop || 0) / 1000) * .85));
const CAP = CAPB.slice(), CAP0 = C.map(() => -1);   // filled by setEra() in era.js
const S = { on: false };          // live game state
let landData = null, idData = null;                // CPU copy of province ids

function newGame(mode, me) {
  Object.assign(S, {
    on: true, mode, me, t: 0, speed: 1, mana: 50, era: eraK, tNav: 6, own: home.slice(), tr: CAP.map((c, i) => c * (home[i] === TRI ? rnd(.25, .5) * (1 + wild * .8) : rnd(.45, .7))), sh: new Float32Array(N), pl: new Float32Array(N), sup: new Uint8Array(N).fill(1),
    cap: CAP0.slice(), war: new Float32Array(K * K), tru: new Float32Array(K * K), gold: new Float32Array(K), next: C.map(() => rnd(.5, 4)), alive: C.map((_, i) => i < NAT && home.includes(i)), arm: [], hist: [home.slice()], gift: null, nextGift: 22, dif: store.dif ?? 1, tEv: 0, tFlow: 0, tSup: 0, tHist: 0, won: false, lost: false, caps: 0, combo: 0, comboT: 0,
    bl: new Uint8Array(N), rad: new Float32Array(N), al: new Float32Array(K * K), stun: new Float32Array(K), dt: new Float32Array(K), rep: 0, coal: 0, tOffer: 75, offer: null, cards: {}, xp: 0, lv: 0, pend: 0, pick: null, fr: 0, q: 0, f: {}, mk: -1
  });
  for (let i = 0; i < N; i++) setAnim(i, S.own[i], S.own[i], 0, 0, true);
  if (mode === 'play' && me >= 0 && CAP0[me] >= 0) S.tr[CAP0[me]] += Math.max(15, 75 - home.filter(c => c === me).length * 12);
  stats(); if (FR) freeStart(); parts.length = fire.length = nukes.length = twist.length = smoke.length = scars.length = mets.length = 0; flood.t = 99; tool = 'hand'; sel = -1; show('#cards', 0); show('#offer', 0); $('#toasts').replaceChildren(); eraStart();
}
const st = { n: new Float32Array(K), tr: new Float32Array(K), area: new Float32Array(K) };
function stats() { st.n.fill(0); st.tr.fill(0); st.area.fill(0); for (let i = 0; i < N; i++) { const o = S.own[i]; st.n[o]++; st.tr[o] += S.tr[i]; st.area[o] += P[i].a } for (const a of S.arm) st.tr[a.o] += a.n }

/* ───────── 3 SIMULATION ───────── */
// balance knobs: growth, AI caution, AI war appetite, player's growth and defence bonus
const TU = { grow: .04, need: 1.45, heat: .022, heatMax: .1, wide: 75 * PK, def: 1.15, aiUp: .0015, aiMax: 1, tri: 2.1, pace: .4 };
// meG your troop growth, meD your defence, rub how much harder it gets as you grow, hit how often they attack you, calm seconds of peace at the start, aiG aiA their growth and attack, mana your power refill, unit how early they gang up on you
const DIF = [
  { meG: 3.2, meD: 1.2, rub: 2, hit: .35, calm: 60, aiG: 1, aiA: 1, mana: 1.1, unit: .4 },
  { meG: 2, meD: 1.1, rub: 2.8, hit: .7, calm: 35, aiG: 1.2, aiA: 1.05, mana: 1, unit: .3 },
  { meG: 1.55, meD: 1, rub: 3.4, hit: .9, calm: 18, aiG: 1.5, aiA: 1.2, mana: .85, unit: .24 },
  { meG: 1.25, meD: 1, rub: 4, hit: 1, calm: 8, aiG: 1.95, aiA: 1.42, mana: .7, unit: .18 }];
const df = () => DIF[S.dif] || DIF[1];
let atWar = (a, b) => a !== b && a !== NOB && b !== NOB && (a >= REB || b >= REB || S.war[a * K + b] > S.t);
const inTruce = (a, b) => S.tru[a * K + b] > S.t;
function declare(a, b, dur, loud) {
  if (a === b || a >= REB || b >= REB) return; if (S.al[a * K + b] > S.t) setAl(a, b, 0);
  const was = atWar(a, b); S.war[a * K + b] = S.war[b * K + a] = S.t + dur; S.tru[a * K + b] = S.tru[b * K + a] = 0; if (!was) callAllies(a, b);
  const mine = a === S.me || b === S.me; if (!was && (loud || mine)) { toast(t('waron')(nm(a), nm(b)), a, !mine); sfx('horn', a === S.me || b === S.me ? .5 : .25, 1, 4) }
}
const defMul = (i, by, o = S.own[i]) => { const sg = by === S.me && cd('siege'); return bDef(o) * (by === S.me && S.mode === 'play' ? 1 + df().rub / hlp() * share() : 1) * (P[i].m ? sg ? TU.def : 1.45 : TU.def) * (S.bl[i] === 1 ? sg ? 1.3 : 1.8 : 1) * Math.sqrt(SK[o]) * (o === ZOM ? 2 : o === TRI ? 1 + wild * .9 : 1) * (S.stun[o] > S.t ? .5 : 1) * (o === S.me ? (isP() ? df().meD : 1.2) * (1 + .2 * cd('def')) + (isP() ? Math.max(0, 5 - st.n[S.me]) * .17 : 0) : 1) * (S.cap[o] === i ? 1.3 : 1) * (S.sh[i] > S.t ? 3 : 1) };
function send(from, link, n, flow) {
  if (n < 1) return; S.tr[from] -= n;
  const p = P[from], q = P[link.q], s = link.sea;
  const pts = s ? [[p.x, p.y], [s[0], s[1]], [s[2], s[3]], [q.x, q.y]] : [[p.x, p.y], [q.x, q.y]];
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const a = { o: S.own[from], f: from, to: link.q, n: s && !flow ? n * .9 : n, u: 0, dur: clamp(L / (s ? 130 : 105), .35, 5) / bFast(S.own[from]) / (S.own[from] === S.me ? 1.25 * (1 + .25 * cd('spd')) * (frenzy() ? 1.4 : 1) : 1), pts, sea: !!s, flow, L, seed: rnd(9) };
  S.arm.push(a); return a;
}
function sources(o, target) { const r = []; for (const l of LINK[target]) if (S.own[l.q] === o && S.tr[l.q] >= 2) r.push(l); return r }
const rev = (l, target) => ({ q: target, sea: l.sea && [l.sea[2], l.sea[3], l.sea[0], l.sea[1]] });
function attack(o, target, ratio) {
  const src = sources(o, target); let sum = 0;
  for (const l of src) { const n = S.tr[l.q] * ratio; if (n >= 1) { send(l.q, rev(l, target), n); sum += n } }
  return sum;
}
function gather(o, target, ratio) {
  let sum = 0; for (const l of LINK[target]) if (S.own[l.q] === o) { const n = S.tr[l.q] * ratio; if (n >= 2) { send(l.q, rev(l, target), n); sum += n } } return sum;
}
function arrive(a) {
  const i = a.to, d = S.own[i];
  if (d === a.o) { S.tr[i] = Math.min(S.tr[i] + a.n, CAP[i] * 4); return }
  if (!atWar(a.o, d)) { const b = P[a.f]; if (S.own[a.f] === a.o) S.tr[a.f] += a.n; return }
  const pw = atkMul(a.o, a.sea), A_ = a.n * pw, m = defMul(i, a.o), D = S.tr[i] * m, mine = a.o === S.me || d === S.me, src = P[a.f], p = P[i];
  sparks(p.x, p.y, Math.min(16, 4 + a.n / 6), C[a.o].col); battle += mine ? 1 : .12; if (vis(p.x, p.y)) { const e = along(a.pts, a.L, .86); gun() ? fireball(e[0], e[1], mine ? 9 : 4, 34, mine ? 13 : 9) : volley(src, p, mine ? 7 : 3, 'arrow') }
  if (A_ > D) { const was = S.tr[i]; S.tr[i] = Math.max(1, (A_ - D) / pw) + (a.o === S.me && S.mode === 'play' ? CAP[i] * .22 * (1 + cd('loot')) + (cd('vamp') ? was * .25 : 0) : 0) + (a.o === ZOM ? was * .55 + 5 : 0); if (a.o === ZOM) sfx('zom2', .3, rnd(.8, 1.2), .4, p); capture(i, a.o, src.x, src.y); }
  else { S.tr[i] = Math.max(0, S.tr[i] - A_ / m) + (d === ZOM ? a.n * .4 : 0); if (mine) floatTxt(p.x, p.y, '-' + Math.ceil(A_ / m), '#ff9a80'); sfx(pick(['hit1', 'hit2', 'hit3', 'hit4']), mine ? .35 : .08, rnd(.85, 1.15), .07, p) }
}
function capture(i, o, fx, fy, quiet) {
  const d = S.own[i], p = P[i]; if (d === o) return;
  S.own[i] = o; S.sh[i] = 0; if (S.bl[i] === 1) S.bl[i] = 0; if (d === S.me && !quiet) hurt(); S.tr[i] = Math.max(1, S.tr[i]);
  setAnim(i, o, d, fx, fy); st.n[d]--; st.n[o]++;
  const mine = o === S.me || d === S.me;
  if (!quiet) { sfx(d === S.me ? 'cap2' : 'cap1', o === S.me ? .6 : mine ? .5 : .08, o === S.me ? 1 + Math.min(S.combo, 14) * .06 : rnd(.8, 1.1), .05, p); burst(p.x, p.y, C[o].col, mine ? 16 : 6) }
  if (o === S.me && !quiet) { S.caps++; S.mana = Math.min(100, S.mana + 3); S.combo = S.comboT > 0 ? S.combo + 1 : 1; S.comboT = 3.2; if (S.combo >= 3) { S.f.c3 = 1; combo(S.combo) } onCapture(i, o, d) }
  if (!S.alive[o] && o < REB) { S.alive[o] = true; S.cap[o] = i; toast(t('back2')(nm(o)), o, o !== S.me); sfx('bell', .4, 1, 2) }
  if (st.n[d] <= 0 && d < REB) {
    S.alive[d] = false; S.cap[d] = -1; S.gold[d] = 0;
    if (o === S.me) { banner(t('fell')(nm(d)), d); sfx('gong', .7); sfx('firework', .5); shake(9); S.f.kill = S.f.capk = 1; slowT = .35; fireworks(p.x, p.y); S.mana = Math.min(100, S.mana + 15) } else { toast(t('fell')(nm(d)), d, 1); sfx('far', .2, 1, 1) }
    if (d === S.me && !S.lost) { S.lost = true; sfx('defeat', .6); setTimeout(() => endScreen(false), 900) }
  } else if (S.cap[d] === i) {      // capital falls: shock, some foreign land breaks away
    let best = -1; for (let j = 0; j < N; j++) if (S.own[j] === d && (best < 0 || CAP[j] > CAP[best])) best = j;
    S.cap[d] = best;
    if (d < REB) {
      for (let j = 0; j < N; j++) if (S.own[j] === d) { S.tr[j] *= .6; if (home[j] !== d && home[j] !== o && Math.random() < .3 && st.n[d] > 1) { S.tr[j] = CAP[j] * .5; capture(j, home[j], P[j].x, P[j].y, true) } }
      if (mine) { toast(t('capf')(nm(d)), d); floatTxt(p.x, p.y - 12, '♛', '#ffd76a'); sfx('gong', .6); shake(7); if (o === S.me) { S.f.capk = 1; slowT = .22 } } else toast(t('capf')(nm(d)), d, 1);
    }
  }
  if (S.mode === 'play' && !S.won && o === S.me && share() >= goal() / 100) { S.won = true; S.wonT = S.t; sfx('gong', .8); setTimeout(() => endScreen(true), 1500); for (let k = 0; k < 14; k++) setTimeout(() => { const q = pick(P); fireworks(q.x, q.y); sfx('firework', .4, rnd(.8, 1.2), .1) }, k * 220) }
}
const bq = new Int32Array(N), dist = new Int16Array(N);
function supply() {                  // provinces cut off from their capital starve
  S.sup.fill(0); let h = 0, e = 0, sea = 0;
  for (let c = 0; c < K; c++) { const k = S.cap[c]; if (c < REB && k >= 0 && S.own[k] === c) { S.sup[k] = 1; bq[e++] = k } }
  while (h < e) { const i = bq[h++]; for (const l of LINK[i]) if (!S.sup[l.q] && S.own[l.q] === S.own[i]) { S.sup[l.q] = 1; bq[e++] = l.q } if (h === e && !sea) { sea = 1; const pc = new Uint8Array(K); for (let i = 0; i < N; i++) if (S.sup[i] && ports[i] >= 0) pc[S.own[i]] = 1; for (let i = 0; i < N; i++) if (!S.sup[i] && ports[i] >= 0 && pc[S.own[i]]) { S.sup[i] = 1; bq[e++] = i } } }   // ships feed every harbour
  for (let i = 0; i < N; i++) if (S.own[i] >= REB) S.sup[i] = 1;
}
function flow() {                    // rear troops walk to the front by themselves
  dist.fill(999); let h = 0, e = 0; const war = new Uint8Array(K);
  for (let i = 0; i < N; i++) for (const l of LINK[i]) if (atWar(S.own[i], S.own[l.q])) { war[S.own[i]] = 1; dist[i] = 0; bq[e++] = i; break }
  for (let i = 0; i < N; i++) if (dist[i] && !war[S.own[i]]) for (const l of LINK[i]) if (!l.sea && S.own[l.q] !== S.own[i]) { dist[i] = 0; bq[e++] = i; break }
  while (h < e) { const i = bq[h++]; for (const l of LINK[i]) if (dist[l.q] === 999 && S.own[l.q] === S.own[i]) { dist[l.q] = dist[i] + 1; if (e < N) bq[e++] = l.q } }
  for (let i = 0; i < N; i++) if (dist[i] > 0 && dist[i] < 999 && S.tr[i] > CAP[i] * .4 && S.tr[i] > 6) {
    let b = null; for (const l of LINK[i]) if (S.own[l.q] === S.own[i] && dist[l.q] < dist[i] && S.tr[l.q] < CAP[l.q] * 2.5 && (!b || Math.random() < .4)) b = l;
    if (b) send(i, b, S.tr[i] * .6, true);
  }
}
function step(dt) {
  if (S.pick) return; S.t += dt; const god = S.mode === 'god';
  S.mana = Math.min(100, S.mana + dt * df().mana * (1 + .6 * cd('pow'))); if ((S.comboT -= dt) <= 0) S.combo = 0;
  for (let i = 0; i < N; i++) {
    const o = S.own[i], c = CAP[i] * (S.bl[i] === 2 ? 1.6 : 1); let g = c * TU.grow * (1 - S.tr[i] / c) + .25;
    if (S.tr[i] > c) g = -(S.tr[i] - c) * .03;
    else g *= (o === S.me ? (isP() ? df().meG * hlp() : 3.2) * (1 + .2 * cd('grow')) : S.mode === 'play' ? df().aiG + Math.min(TU.aiMax, S.t * TU.aiUp) : 1) * (S.bl[i] === 2 ? 1.8 : 1) * bGrow(o) * SK[o] / (1 + st.n[o] / TU.wide) * (S.gold[o] > S.t ? 2.5 : 1) * (o === REB ? .8 : o === TRI ? .45 : 1);
    if (o === S.me && S.mode === 'play' && S.cap[o] === i && S.tr[i] < 260) g += clamp((7 - st.n[o]) * .87, 0, 5.2) * [1, .85, .7, .55][S.dif];  // underdog bonus for small countries
    if (!S.sup[i]) g = -S.tr[i] * .035; if (S.rad[i] > S.t) g = -S.tr[i] * .05; if (o === ZOM) g = S.tr[i] < c * 1.5 ? c * .024 : 0;
    if (S.pl[i] > 0) { S.pl[i] -= dt; g = -S.tr[i] * .16; if (Math.random() < dt * .16) { const q = pick(LINK[i]).q; if (S.pl[q] === 0 && S.pl[i] > 1.5) S.pl[q] = S.pl[i] * .85 } if (S.pl[i] <= 0) S.pl[i] = -25 }
    else if (S.pl[i] < 0) S.pl[i] = Math.min(0, S.pl[i] + dt);
    S.tr[i] = Math.max(0, S.tr[i] + g * dt);
  }
  const arr = S.arm; for (let k = 0; k < arr.length; k++) if ((arr[k].u += dt / arr[k].dur) >= 1) { const a = arr[k]; arr[k] = arr[arr.length - 1]; arr.pop(); k--; arrive(a) }
  if ((S.tSup -= dt) < 0) { S.tSup = .6; supply(); stats() }
  if ((S.tFlow -= dt) < 0) { S.tFlow = 2.2; flow() }
  if ((S.tHist -= dt) < 0) { S.tHist = 2; S.hist.push(S.own.slice()); if (S.hist.length > 900) S.hist = S.hist.filter((_, i) => i % 2 === 0) }
  for (let c = 0; c < TRI; c++) if (c !== S.me && (c >= REB ? st.n[c] > 0 : S.alive[c]) && S.t > S.next[c]) { S.next[c] = S.t + rnd(1, 2); think(c) }
  if ((S.tNav -= dt) < 0) { S.tNav = rnd(2.5, 5); thinkSea(); crumble() } dipUpdate(dt); quests();
  if (!god && S.me >= 0 && !S.lost) {
    if (!S.gift && S.t > S.nextGift) { const m = []; for (let i = 0; i < N; i++) if (S.own[i] === S.me) m.push(i); if (m.length) { S.gift = { i: pick(m), end: S.t + 14 }; if (S.t < 60) hint(t('gift')); sfx('bell', .3) } }
    if (S.gift && (S.t > S.gift.end || S.own[S.gift.i] !== S.me)) { S.gift = null; S.nextGift = S.t + rnd(18, 32) / (1 + cd('crate')) }
  }
}

/* ───────── 4 AI ───────── */
function think(c) {
  const tg = new Map(), nb = new Set(); let front = 0;
  for (let i = 0; i < N; i++) if (S.own[i] === c) for (const l of LINK[i]) {
    const d = S.own[l.q]; if (d === c) continue; nb.add(d); front = 1;
    if (atWar(c, d) && !inTruce(c, d)) tg.set(l.q, (tg.get(l.q) || 0) + S.tr[i] * .65);
  }
  if (!front) return; if (isP() && MAPID !== 'classic' && Math.random() < (st.n[c] / N - .15) * 6) { thinkDip(c, nb); return }   // huge computer empires slow down
  let acts = 1 + (st.n[c] / 3.5 | 0);
  const list = [...tg].map(([q, s]) => ({ q, s: s * SK[c], need: S.tr[q] * defMul(q) * (c === ZOM ? 1.05 : S.own[q] === TRI ? TU.tri : TU.need) + 1 })).filter(x => x.s > x.need)
    .sort((a, b) => (b.s / b.need + (S.cap[S.own[b.q]] === b.q ? 1.5 : 0) + (home[b.q] === c ? 1 : 0)) - (a.s / a.need + (S.cap[S.own[a.q]] === a.q ? 1.5 : 0) + (home[a.q] === c ? 1 : 0)));
  for (const x of list) { if (acts-- <= 0) break; if (S.own[x.q] === S.me && Math.random() > (isP() ? df().hit * (S.t < df().calm ? .15 : st.n[S.me] < 4 ? .5 : 1) : .5)) continue; if (attack(c, x.q, .65) && Math.random() < .5) sfx('send1', .03, 1, .2, P[x.q]) }
  if (c >= REB) return;
  thinkDip(c, nb); thinkBuild(c); warThink(c, nb);
}
function warThink(c, nb) {
  let wars = 0; for (let d = 0; d < REB; d++) if (S.alive[d] && atWar(c, d)) wars++;
  const heat = clamp(TU.heat + S.t / 6000, 0, TU.heatMax);
  if (wars < 2 && Math.random() < heat * (wars ? .35 : 1)) {
    let best = -1, bs = 0;
    for (const d of nb) {
      if (d >= REB || inTruce(c, d) || atWar(c, d) || isAl(c, d)) continue;
      if (d === S.me && isP() && (S.t < df().calm || Math.random() > df().hit)) continue;
      const s = (st.tr[c] * SK[c] / (st.tr[d] * SK[d] + 5)) * rnd(.5, 1.5); if (s > bs) { bs = s; best = d }
    }
    if (best >= 0 && bs > .85) declare(c, best, rnd(45, 100), st.n[c] > 5 && st.n[best] > 3);
  }
}

/* ───────── 5 POWERS ───────── */
// name, icon, cost, where: -1 god mode only, 1 play mode only
const TOOLS = [['hand', 'crossed-swords', 0], ['ally', 'ally', 0, 1], ['troops', 'tank', 20], ['shield', 'broken-shield', 15], ['fort', 'fort', 25], ['factory', 'factory', 35], ['plague', 'virus', 35], ['rebel', 'fist', 40], ['meteor', 'meteor-impact', 45], ['nuke', 'nuke', 100], ['zombie', 'zombie', 0, -1], ['wave', 'wave', 0, -1], ['tornado', 'tornado', 0, -1], ['dove', 'dove', 0, -1], ['war', 'jet-fighter', 0, -1], ['paint', 'paint-brush', 0, -1], ['nation', 'flag', 0, -1], ['dice', 'perspective-dice-six-faces-random', 25]];
let tool = 'hand', ratio = .5, sel = -1;
function rebellion(i, n, quiet) {
  const d = S.own[i]; let to = home[i] !== d ? home[i] : REB; const seen = [i];
  for (let k = 0; k < seen.length && seen.length < n; k++) for (const l of LINK[seen[k]]) if (!l.sea && S.own[l.q] === d && !seen.includes(l.q) && seen.length < n) seen.push(l.q);
  for (const j of seen) { S.tr[j] = Math.max(S.tr[j], CAP[j]) * 1.2; capture(j, home[j] !== d && home[j] !== to ? home[j] : to, P[i].x, P[i].y, true); burst(P[j].x, P[j].y, '#ff5a3c', 14) }
  if (to < REB && d < REB) declare(to, d, 60); if (!quiet) { sfx('rebel', .6); sfx('hit1', .4) }
}
function meteor(i) { const p = P[i]; mets.push({ x: p.x, y: p.y, u: 0, i }) }
function impact(i) {
  const p = P[i]; S.tr[i] *= .06; for (const l of LINK[i]) if (!l.sea) S.tr[l.q] *= .55;
  shake(16); sfx('boom', .9); battle += 3; flashes.push({ x: p.x, y: p.y, t: .55 }); rings.push({ x: p.x, y: p.y, u: 0, r: 170, c: '#ffd9a0' }, { x: p.x, y: p.y, u: -.25, r: 110, c: '#ff8a3c' }); for (let k = 0; k < 22; k++) { const a = rnd(6.28), d = rnd(4, 26); smoke.push({ x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, vx: Math.cos(a) * rnd(6, 26), vy: Math.sin(a) * rnd(6, 26) - 14, t: rnd(1.2, 2.6), r: rnd(8, 18) }) } for (let k = 0; k < 90; k++) part(p.x, p.y, rnd(20, 190), pick(['#ffdf9a', '#ff9a3c', '#e8452c', '#5b4a40']), rnd(.5, 1.5), rnd(2, 6)); fireball(p.x, p.y, 34, 70, 24); boomRing(p.x, p.y, 16); S.bl[i] = 0; slowT = .12; scars.push({ x: p.x, y: p.y, t: 26, r: Math.min(38, p.r * 1.3) });
}
function peace(c) { for (let d = 0; d < REB; d++) if (d !== c) { S.war[c * K + d] = S.war[d * K + c] = 0; S.tru[c * K + d] = S.tru[d * K + c] = S.t + 40 } toast(t('peace')(nm(c)), c); sfx('magic', .5) }
function chaos() {
  const alive = C.map((_, i) => i).filter(c => c < REB && S.alive[c]), e = rnd(7) | 0; sfx('gong', .4);
  if (e === 0) { banner(t('storm')); for (let k = 0; k < 7; k++) setTimeout(() => S.on && meteor(rnd(N) | 0), k * 350) }
  else if (e === 1) { banner(t('plagueE')); for (let k = 0; k < 5; k++) S.pl[rnd(N) | 0] = 14; sfx('plague', .6) }
  else if (e === 2) { banner(t('rebE')); for (let k = 0; k < 7; k++) { const j = rnd(N) | 0; if (S.own[j] !== S.me || Math.random() < .3) rebellion(j, 2) } }
  else if (e === 3) { const c = S.me >= 0 && S.mode === 'play' && Math.random() < .5 ? S.me : pick(alive); S.gold[c] = S.t + 25; banner(t('golden')(nm(c)), c); sfx('magic', .6) }
  else if (e === 4) zombies(pick(P.map((_, i) => i).filter(i => S.own[i] !== S.me)));
  else if (e === 5) { for (let k = 0; k < 3; k++) spin(rnd(N) | 0) }
  else { banner(t('ww')); sfx('horn', .7); for (const c of alive) { const d = pick(alive); if (c !== S.me && d !== S.me) declare(c, d, 90) } for (let i = 0; i < N; i++) for (const l of LINK[i]) { const a = S.own[i], b = S.own[l.q]; if (a !== S.me && b !== S.me && a !== b && Math.random() < .25) declare(a, b, 80) } }
}
function useTool(i, first) {
  const o = S.own[i], p = P[i], god = S.mode === 'god', cost = costOf(tool);
  if (tool === 'paint') { if (sel < 0 || (first && keyShift)) { sel = o; sfx('click', .5); hint(t('pp2')(nm(o)), 1); return } if (o !== sel) { S.tr[i] = Math.max(S.tr[i], CAP[i] * .5); capture(i, sel, p.x, p.y, true); sfx('cap1', .35, rnd(.9, 1.3), .04) } return }
  if (!first) return;
  if (tool === 'ally') { setTool('hand'); openDip(FR ? hovC : o); return }
  if (FR && (tool === 'fort' || tool === 'factory')) { i = freeBuildAt(tool === 'fort' ? 1 : 2); if (i < 0) { if (first) { hint(t('fsite')); sfx('err', .4) } return } }
  if (tool === 'nation') { if (S.mk >= 0) { const c = S.mk; S.mk = -1; foundNation(c, i, 3); setTool('hand') } return }
  if (tool === 'war') { if (o >= REB) return; if (sel < 0) { sel = o; hint(t('p2')(nm(o)), 1); sfx('click', .5) } else if (o !== sel) { declare(sel, o, 200, true); rings.push({ x: p.x, y: p.y, u: 0, r: 90, c: '#ff5a3c' }); sel = -1; hint(t('p1'), 1) } return }
  if (!god && S.mana < cost) { hint(t('poor')); sfx('err', .5); return }
  const nt = newTool(i); if (nt === false) { sfx('err', .4); return }
  if (!god) S.mana -= cost;
  if (tool === 'troops') { const n = 30 + CAP[i] * .5; S.tr[i] += n; floatTxt(p.x, p.y, '+' + (n | 0), '#a8f0a0'); sfx('coin', .6); burst(p.x, p.y, '#a8f0a0', 14) }
  if (tool === 'shield') { S.sh[i] = S.t + 25; for (const l of LINK[i]) if (S.own[l.q] === o && !l.sea) S.sh[l.q] = S.t + 25; sfx('shield', .6); rings.push({ x: p.x, y: p.y, u: 0, r: 80, c: '#9fd8ff' }) }
  if (tool === 'dove') peace(o < REB ? o : S.me >= 0 ? S.me : 0);
  if (tool === 'plague') { S.pl[i] = 14; sfx('plague', .7); burst(p.x, p.y, '#9ad04a', 20) }
  if (tool === 'rebel') rebellion(i, 4);
  if (tool === 'meteor') { meteor(i); sfx('send2', .6, .5) }
  if (tool === 'dice') chaos();
  if (!god) setTool('hand');
}
function clickProv(i, first) {     // returns true when troops moved
  if (!S.on || replaying) return;
  if (S.gift && first && S.gift.i === i) { const n = (25 + st.n[S.me] * 6) * (1 + cd('crate')), p = P[i]; S.tr[i] += n; S.mana = Math.min(100, S.mana + 12); floatTxt(p.x, p.y, '+' + n, '#ffe08a'); burst(p.x, p.y, '#ffe08a', 26); sfx('coin', .8); S.gift = null; S.nextGift = S.t + rnd(20, 35) / (1 + cd('crate')); return }
  if (S.pick) return; if (tool !== 'hand') return useTool(i, first);
  const o = S.own[i], p = P[i];
  if (S.me < 0) { const c = FR ? hovC : o; if (first && c >= 0 && c < REB) possess(c); return }
  if (o === S.me) { const n = gather(S.me, i, ratio); if (n) S.f.gather = 1; if (first || n) { rings.push({ x: p.x, y: p.y, u: 0, r: 40, c: '#fff' }); sfx(n ? 'send3' : 'click', .4) } return n > 0 }
  if (isAl(S.me, o)) { if (first) openDip(o); return }
  const src = sources(S.me, i);
  if (!src.length && !LINK[i].some(l => S.own[l.q] === S.me) && (S.mode === 'play' || atWar(S.me, o) && o < REB)) { const n = sail(S.me, i, ratio); if (n) { sailed(i, o); return true } if (first && ports[i] >= 0) { hint(t(sailWhy)); sfx('err', .5); rings.push({ x: p.x, y: p.y, u: 0, r: 30, c: '#ff6a5a' }); return } }
  if (!src.length) { if (first) { if (S.mode === 'god' && !LINK[i].some(l => S.own[l.q] === S.me) && o < REB) { possess(o); return } hint(t(LINK[i].some(l => S.own[l.q] === S.me) ? 'weak' : 'far')); sfx('err', .5); rings.push({ x: p.x, y: p.y, u: 0, r: 30, c: '#ff6a5a' }) } return }
  if (inTruce(S.me, o)) { S.tru[S.me * K + o] = S.tru[o * K + S.me] = 0 }
  if (attack(S.me, i, ratio)) { if (src.every(l => l.sea)) { S.f.sail = 1; sfx('splash', .35); if (gun()) sfx('cannon', .25, 1, .4) } if (!atWar(S.me, o)) declare(S.me, o, 60); else if (o < REB) S.war[S.me * K + o] = S.war[o * K + S.me] = Math.max(S.war[S.me * K + o], S.t + 40); sfx(pick(['send1', 'send2', 'send3']), .45, rnd(.9, 1.15), .05); battle += .6; rings.push({ x: p.x, y: p.y, u: 0, r: 44, c: C[S.me].col }); return true }
}
function possess(c) { S.me = c; S.lost = false; banner(nm(c), c); sfx('magic', .6); uiAll(); hint(t(FR ? 'fh1' : 'h1')) }

/* ───────── 6 RENDER ───────── */
const glc = $('#gl'), fx = $('#fx'), gl = glc.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false }), x = fx.getContext('2d');
let W = 1, H = 1, dpr = 1, qual = 1, lite = 0; const cam = { x: M.w * .5, y: M.h * .47, z: .4, tx: 0, ty: 0, tz: 0, go: 0 };
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;precision highp int;uniform sampler2D uI,uT,uC,uD,uS,uH;uniform vec4 uShock,uFl;uniform vec4 uEra;uniform int uK;uniform vec2 uR,uCam,uM;uniform float uZ,uTime,uHov,uSel;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
int id(ivec2 q){q=clamp(q,ivec2(0),ivec2(uM)-1);vec3 c=texelFetch(uI,q/uK,0).rgb;return int(c.r*255.+.5)+256*int(c.g*255.+.5);}
float nz;uniform sampler2D uO;uniform int uFree;uniform float uLite;vec2 jt;float fw9;vec3 qw(float f){return vec3(.5*(.5-f)*(.5-f),.75-f*f,.5*(.5+f)*(.5+f));}
// smooth vote of the 9 cells around a point: rounds the square cells; fw9 = share of the winner (.5 = exactly on the border)
int fo(vec2 p,float st){vec2 q=(p+jt)/st,f=fract(q)-.5;ivec2 b=ivec2(floor(q));vec3 X=qw(f.x),Y=qw(f.y);int a[9];float w[9];float al=0.;for(int k=0;k<9;k++){ivec2 e=ivec2(k%3,k/3);a[k]=int(texelFetch(uO,clamp(ivec2((vec2(b+e-1)+.5)*st*.25),ivec2(0),ivec2(uM)/4-1),0).r*255.+.5);w[k]=a[k]==0?0.:X[e.x]*Y[e.y];al+=w[k];}
 int r=0;float m=-1.;for(int k=0;k<9;k++){if(a[k]==0||a[k]==r)continue;float s=0.;for(int j=0;j<9;j++)if(a[j]==a[k])s+=w[j];if(s>m){m=s;r=a[k];}}fw9=al>0.?m/al:1.;return r-1;}
float shd(vec2 uv){vec2 z=vec2(textureSize(uS,0));if(uZ*uM.x<z.x*1.15)return texture(uS,uv).r;vec2 q=uv*z-.5,i=floor(q),f=q-i,g=f*f,h3=g*f;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*g+3.*h3)/6.,w3=h3/6.,w2=1.-w0-w1-w3,a=w0+w1,c=w2+w3,A=(i-.5+w1/a)/z,C=(i+1.5+w3/c)/z;
 return a.y*(a.x*texture(uS,A).r+c.x*texture(uS,vec2(C.x,A.y)).r)+c.y*(a.x*texture(uS,vec2(A.x,C.y)).r+c.x*texture(uS,C).r);}
float ed(float w){return w>.9995?9.:w>.9167?1.5-pow(6.*(1.-w),.3333):(w-.5)/.79;}   // share of the winner -> distance to the border in cells
vec4 pc(int i,vec2 p,out float glow){glow=0.;vec4 a=texelFetch(uD,ivec2(i,0),0),d=texelFetch(uD,ivec2(i,2),0);if(d.z>8000.)return a;vec4 b=texelFetch(uD,ivec2(i,1),0);float r=distance(p,d.xy)+nz*34.-d.z;glow=exp(-abs(r)*.11);return r<0.?a:b;}
void main(){vec2 s=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 p=(s-uR*.5)/uZ+uCam;if(uShock.w>0.){vec2 d=p-uShock.xy;float l=length(d)+.01,e=(l-uShock.z)/26.;p-=d/l*uShock.w*exp(-e*e);}vec2 uv=p/uM;
 if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){o=vec4(.045,.085,.13,1);return;}
 nz=n(p*.09)-.5;vec3 T=texture(uT,uv).rgb;float L=dot(T,vec3(.3,.59,.11)),co=(texture(uC,uv).r*255.-128.)/1.2*4.;
 vec3 col=vec3(0);float land=0.,gl=0.,own=0.,ow0=-1.,eC=9.,eP=9.;jt=(vec2(n(p*.16),n(p*.16+9.))-.5)*4.;
 float st=max(1.,.8/uZ);vec2 q=p/st,f=fract(q)-.5;ivec2 b=ivec2(floor(q));vec3 X=qw(f.x),Y=qw(f.y);int ia[9];float wa[9];int id0=0;bool same=true;
 for(int k=0;k<9;k++){ivec2 e=ivec2(k%3,k/3);vec3 t=texelFetch(uI,clamp(ivec2((vec2(b+e-1)+.5)*st),ivec2(0),ivec2(uM)-1)/uK,0).rgb;float w=X[e.x]*Y[e.y];int i=int(t.r*255.+.5)+256*int(t.g*255.+.5);ia[k]=i;wa[k]=w;land+=w*t.b;if(i>0)own+=w;if(i!=ia[0])same=false;}
 if(own>0.){float m=-1.;if(same){id0=ia[0];m=own;}else for(int k=0;k<9;k++){if(ia[k]==0||ia[k]==id0)continue;float s=0.;for(int j=0;j<9;j++)if(ia[j]==ia[k])s+=wa[j];if(s>m){m=s;id0=ia[k];}}
  vec4 c;if(uFree>0){int fw=fo(p,max(4.,.8/uZ));ow0=float(fw);c=fw>=0?texelFetch(uD,ivec2(fw,4),0):vec4(.3);eC=ed(fw9)*max(4.,.8/uZ)*uZ;}
  else{c=pc(id0,p,gl);ow0=c.a;if(!same){float s=0.;for(int k=0;k<9;k++)if(ia[k]>0){float g;if(ia[k]==id0||pc(ia[k],p,g).a==ow0)s+=wa[k];}eC=ed(s/own)*st*uZ;eP=ed(m/own)*st*uZ;}}
  vec4 hl=texelFetch(uD,ivec2(id0,3),0);col=c.rgb+hl.rgb*hl.a;if(float(id0)==uHov)col=mix(col,vec3(1.),.22);if(uSel>=0.&&c.a!=uSel)col*=.5;}
 if(same)own=id0>0?1.:0.;else{float ln=0.;for(int k=0;k<9;k++){ivec2 e=ivec2(k%3,k/3);if(ia[k]==0&&texelFetch(uI,clamp(ivec2((vec2(b+e-1)+.5)*st),ivec2(0),ivec2(uM)-1)/uK,0).b>.5)ln+=wa[k];}own=own>0.?clamp((own/(own+ln)-.5)/.75*st*uZ+.5,0.,1.):0.;}land=clamp((land-.5)/.75*st*uZ+.5,0.,1.);
 float hh=(texture(uH,uv).r*255.-128.)/126.,sd=shd(uv),dep=max(-hh,0.);
 vec3 sea=mix(vec3(.13,.47,.56),vec3(.055,.25,.43),smoothstep(.05,.24,dep));sea=mix(sea,vec3(.022,.105,.23),smoothstep(.22,.82,dep));
 vec2 w1=p*.055+vec2(uTime*.10,uTime*.05),w2=p*.075-vec2(uTime*.07,-uTime*.09);float a0=n(w1)+n(w2),a1=n(w1+vec2(.35,.35))+n(w2+vec2(.35,.35));sea+=(a0-a1)*vec3(.045,.07,.085);
 mat2 rm=mat2(.8,.6,-.6,.8);float sp=smoothstep(.62,.95,n(rm*p*.31+vec2(uTime*.5,0))*n(p*vec2(.12,.42)-vec2(0,uTime*.4))*1.5);sea+=vec3(.8,.9,.9)*sp*.13*clamp(uZ-.2,0.,1.);
 float wv=sin(co*.17-uTime*1.1+n(p*.02)*5.);sea+=vec3(.20,.30,.31)*smoothstep(.55,1.,wv)*exp(-max(co,0.)*.03)*.75;sea+=vec3(.30,.38,.36)*exp(-max(co,0.)*.2)*(.8+.2*sin(uTime*1.6+n(p*.05)*9.));
 vec3 inert=mix(vec3(.15,.17,.2),vec3(.24,.25,.26),L)*(.35+sd*1.25);
 vec3 ter=id0>0?col:inert;if(uZ>1.&&uLite<.5){mat2 R1=mat2(.79,.61,-.61,.79),R2=mat2(.36,.93,-.93,.36);vec2 k=R1*p*.9,k2=R2*p*2.1,l1=R1*vec2(.25,.25),l2=R2*vec2(.25,.25);sd+=((n(k)-n(k+l1))*.6+(n(k2)-n(k2+l2))*.4)*.34*smoothstep(1.,2.6,uZ)*(.35+max(hh,0.));}float g0=dot(ter,vec3(.3,.59,.11));ter=mix(vec3(g0),ter,.84)*vec3(1.02,1.,.95);float li=.16+sd*1.62;
 vec3 lc=ter*li;lc=mix(lc,T*li*(ter*.9+.25),.2);lc+=vec3(1.,.9,.7)*pow(max(sd-.55,0.)*1.7,2.)*.35;lc+=(n(p*.55)-.5)*.03;
 float sn=smoothstep(.66,.84,hh+(n(p*.12)-.5)*.1);lc=mix(lc,vec3(.93,.96,1.)*(.35+sd*1.15),sn*.62);
 vec3 r=mix(inert,lc,own);
 if(id0>0){float sh=0.;if(uZ>.5&&uLite<.5){float rad=clamp(1.5+uZ*.9,1.4,3.2)/uZ;for(int k=0;k<6;k++){float an=float(k)*1.0471976;vec2 pp=p+vec2(cos(an),sin(an))*rad*(3.+2.*float(k&1));int j=id(ivec2(floor(pp)));if(j>0&&(uFree>0||j!=id0)){float gg;if((uFree>0?float(int(texelFetch(uO,clamp(ivec2(pp+jt)/4,ivec2(0),ivec2(uM)/4-1),0).r*255.+.5)-1):pc(j,pp,gg).a)!=ow0)sh+=1.;}}}
  // thin when far away, a little stronger when close
  float hw=mix(.3,1.35,smoothstep(.22,1.8,uZ));r=mix(r,ter*1.35+.05,min(.5,sh*.15));r=mix(r,r*.45,(1.-smoothstep(.35,1.25,eP))*clamp(uZ*1.1-.15,0.,.8));r=mix(r,vec3(.03,.03,.045),(1.-smoothstep(hw-.5,hw+.6,eC))*mix(.72,.95,smoothstep(.25,1.,uZ)));}
 r*=1.-.3*exp(co*.16)*step(co,0.);
 if(uFl.w>.5){float e=distance(p,uFl.xy)/uFl.z,F=uFl.w*max(0.,1.-e*e)+(n(p*.08+uTime*.5)-.5)*14.*step(e,1.),k=smoothstep(-2.,3.,F+co)*step(co,0.);vec3 wt=mix(vec3(.10,.38,.5),vec3(.6,.8,.82),smoothstep(.45,.8,fbm(p*.07+vec2(uTime*.7,uTime*.4))));wt=mix(wt,vec3(.95),smoothstep(9.,0.,abs(F+co)));r=mix(r,wt,k*.9);float cr=abs(distance(p,uFl.xy)-uFl.z*.8);sea+=vec3(.5,.6,.6)*exp(-cr*.09)*min(1.,uFl.w/20.);}
 r=mix(sea,r,land);
 if(uFree>0&&id0>0)gl=texelFetch(uO,clamp(ivec2(p+jt)/4,ivec2(0),ivec2(uM)/4-1),0).g*.42;r+=vec3(1.,.82,.45)*gl*.95;
 float ca=clamp(1.15-uZ*.8,0.,.62);if(ca>0.&&uLite<1.5){float cl=smoothstep(.56,.86,fbm(p*.0021+vec2(uTime*.006,uTime*.002)));float cs=smoothstep(.56,.86,fbm((p-vec2(28,-34))*.0021+vec2(uTime*.006,uTime*.002)));r*=1.-cs*ca*.4;r=mix(r,vec3(.93,.95,.97),cl*ca*.55);}
 r=mix(r,r*r*(3.-2.*r),.12);float lm=dot(r,vec3(.3,.59,.11));r=mix(r,mix(r,vec3(lm)*1.12,.5)*uEra.rgb*(1.+(n(p*.9)-.5)*.12+(n(p*.013)-.5)*.16),uEra.a);o=vec4(r,1);}`;
let U = {}, DT = new Float32Array((N + 1) * 4 * 5), dTex, anims = [];
function shd(ty, s) { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o }
function tex(unit, img, near, mip, one) {
  const o = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, o); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  if (img) { if (one) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, img); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, img) }
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return o
}
function initGL(I) {
  const pr = gl.createProgram(); gl.attachShader(pr, shd(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shd(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw gl.getProgramInfoLog(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  ['uI', 'uT', 'uC', 'uD', 'uR', 'uCam', 'uM', 'uZ', 'uTime', 'uHov', 'uSel', 'uS', 'uH', 'uShock', 'uFl', 'uEra', 'uK', 'uO', 'uFree', 'uLite'].forEach(k => U[k] = gl.getUniformLocation(pr, k));
  // old phones: shrink pictures that are bigger than the graphics chip allows
  const mx = gl.getParameter(gl.MAX_TEXTURE_SIZE), fit = (im, near) => { let k = 1; while (Math.max(im.width, im.height) / k > mx) k *= 2; if (k === 1) return [im, 1]; const c = document.createElement('canvas'); c.width = Math.ceil(im.width / k); c.height = Math.ceil(im.height / k); const g = c.getContext('2d'); g.imageSmoothingEnabled = !near; g.drawImage(im, 0, 0, im.width / k, im.height / k); return [c, k] };
  const [ids, uk] = fit(I.ids, true); I.ids = ids; for (const k of ['terrain', 'shade', 'height', 'coast']) I[k] = fit(I[k])[0]; gl.uniform1i(U.uK, uk);
  tex(0, I.ids, true); tex(1, I.terrain, false, true); tex(2, I.coast); dTex = tex(3, null, true);
  tex(4, I.shade, false, true, true); tex(5, I.height); gl.uniform1i(U.uS, 4); gl.uniform1i(U.uH, 5); gl.uniform1i(U.uI, 0); gl.uniform1i(U.uT, 1); gl.uniform1i(U.uC, 2); gl.uniform1i(U.uD, 3); gl.uniform2f(U.uM, M.w, M.h); tlBack(I);
}
function setAnim(i, o, prev, fx, fy, instant) {
  const a = (i + 1) * 4, R = N + 1, c = C[o].rgb, p = C[prev].rgb; DT.set([c[0], c[1], c[2], o], a); DT.set([p[0], p[1], p[2], prev], a + R * 4);
  if (instant) { DT.set([0, 0, 9999, 0], a + R * 8); return }
  // start the colour wave where the attackers cross the border
  const q = P[i]; let ex = q.x, ey = q.y; const far = Math.hypot(fx - q.x, fy - q.y);
  if (far > 1 && idData) for (let k = 0; k <= 60; k++) { const u = k / 60, xx = fx + (q.x - fx) * u, yy = fy + (q.y - fy) * u; if (idAt(xx, yy) === i) { ex = xx; ey = yy; break } }
  DT.set([ex, ey, -15, 0], a + R * 8); anims.push({ i, r: -15, max: Math.sqrt(q.a) / M.km * 1.9 + 40 });
}
const idAt = (px, py) => { px |= 0; py |= 0; if (px < 0 || py < 0 || px >= M.w || py >= M.h) return -1; return idData[py * M.w + px] - 1 };
const parts = [], rings = [], floats = [], mets = [], scars = [], smoke = [], flashes = [];
let shk = 0, battle = 0; const shake = v => { if (!matchMedia('(prefers-reduced-motion:reduce)').matches) shk = Math.max(shk, v) };
function part(px, py, v, c, life, r) { if (parts.length > 700) return; const a = rnd(6.283); parts.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, t: life, l: life, r }) }
const vis = (px, py) => Math.abs(px - cam.x) * cam.z < W / 2 + 60 && Math.abs(py - cam.y) * cam.z < H / 2 + 60;
const sparks = (px, py, n, c) => { if (vis(px, py)) for (let k = 0; k < n; k++) part(px, py, rnd(10, 90), k % 2 ? '#ffd37a' : c, rnd(.2, .6), rnd(1, 2.6)) };
const burst = (px, py, c, n) => { if (vis(px, py)) for (let k = 0; k < n; k++) part(px, py, rnd(30, 130), k % 3 ? c : '#fff', rnd(.3, .9), rnd(1.5, 3.5)) };
const fireworks = (px, py) => { for (let j = 0; j < 4; j++) setTimeout(() => { const c = pick(['#ffd76a', '#ff7a6a', '#8fd0ff', '#b6f09a']), a = px + rnd(-90, 90), b = py + rnd(-90, 60); for (let k = 0; k < 30; k++) part(a, b, rnd(90, 130), c, rnd(.6, 1.2), 2.6) }, j * 190) };
const floatTxt = (px, py, s, c) => floats.push({ x: px, y: py, s, c, t: 1.1 });
const PUFF = document.createElement('canvas'); PUFF.width = PUFF.height = 64; { const g = PUFF.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(60,50,46,.9)'); q.addColorStop(1, 'rgba(60,50,46,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64) }
const IMG = {}, FLAG = {}; let hov = -1, ptr = null;
function roundFlag(im) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.beginPath(); g.arc(32, 32, 28, 0, 7); g.fillStyle = '#fff'; g.fill(); g.save(); g.clip(); const s = Math.max(56 / im.width, 56 / im.height); g.drawImage(im, 32 - im.width * s / 2, 32 - im.height * s / 2, im.width * s, im.height * s); g.restore(); g.lineWidth = 5; g.strokeStyle = '#fdf6e3'; g.stroke(); return c }
const sx = v => (v - cam.x) * cam.z + W / 2 + ox, sy = v => (v - cam.y) * cam.z + H / 2 + oy; let ox = 0, oy = 0;
function along(pts, L, u) { let d = u * L; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || i === pts.length - 1) { const k = l ? Math.min(1, d / l) : 0; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, i] } d -= l } }
const fmt = n => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : Math.floor(n);
let clock = 0;
function render(dt) {
  clock += dt;
  if (cam.go > 0) { const k = 1 - Math.pow(.02, dt); cam.x += (cam.tx - cam.x) * k; cam.y += (cam.ty - cam.y) * k; cam.z += (cam.tz - cam.z) * k; cam.go -= dt }
  clampCam(); shk *= Math.pow(.02, dt); ox = shk > .3 ? rnd(-shk, shk) : 0; oy = shk > .3 ? rnd(-shk, shk) : 0;
  const R = N + 1;
  for (let k = anims.length - 1; k >= 0; k--) { const a = anims[k]; a.r += dt * a.max * .95; DT[(a.i + 1) * 4 + R * 8 + 2] = a.r; if (a.r > a.max) { DT[(a.i + 1) * 4 + R * 8 + 2] = 9999; anims.splice(k, 1) } }
  if (S.on) for (let i = 0; i < N; i++) { const b = (i + 1) * 4 + R * 12; let r = 0, g = 0, bl = 0, a = 0; if (S.pl[i] > 0) { r = .1; g = .5; a = .55 + .3 * Math.sin(clock * 5 + i) } else if (S.rad[i] > S.t) { r = .25; g = .3; bl = .08; a = .55 + .1 * Math.sin(clock * 3 + i) } else if (S.own[i] === ZOM) { r = .45; g = .8; bl = .1; a = .18 + .16 * Math.sin(clock * 2.4 + i * 1.7) } else if (S.sh[i] > S.t) { r = .3; g = .6; bl = 1; a = .3 + .12 * Math.sin(clock * 4) } else if (S.gold[S.own[i]] > S.t) { r = 1; g = .75; bl = .2; a = .2 + .12 * Math.sin(clock * 3 + P[i].x * .02) } DT[b] = r; DT[b + 1] = g; DT[b + 2] = bl; DT[b + 3] = a }
  freeUpload(dt); gl.uniform1i(U.uFree, FR ? 1 : 0); gl.uniform1f(U.uLite, lite); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, dTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, R, 5, 0, gl.RGBA, gl.FLOAT, DT);
  gl.viewport(0, 0, glc.width, glc.height); gl.uniform2f(U.uR, glc.width, glc.height); gl.uniform2f(U.uCam, cam.x - ox / cam.z, cam.y - oy / cam.z); gl.uniform1f(U.uZ, cam.z * dpr * qual); gl.uniform1f(U.uTime, clock); gl.uniform4f(U.uShock, shock.x, shock.y, shock.r, shock.a); gl.uniform4f(U.uFl, flood.x, flood.y, flood.R || 1, flood.F); gl.uniform4f(U.uEra, ...TH.tint); gl.uniform1f(U.uHov, FR ? -1 : hov + 1); gl.uniform1f(U.uSel, picking >= 0 ? picking : -1); gl.drawArrays(gl.TRIANGLES, 0, 3);
  // overlay
  x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (!S.on) { if (picking > -2 && !open('#eras')) { S.own = home; names(1) } return }
  for (let k = scars.length - 1; k >= 0; k--) { const s = scars[k]; s.t -= dt; if (s.t <= 0) { scars.splice(k, 1); continue } const r = s.r * cam.z, g = x.createRadialGradient(sx(s.x), sy(s.y), 0, sx(s.x), sy(s.y), r); g.addColorStop(0, `rgba(20,12,8,${Math.min(.75, s.t * .1)})`); g.addColorStop(1, 'rgba(20,12,8,0)'); x.fillStyle = g; x.beginPath(); x.arc(sx(s.x), sy(s.y), r, 0, 7); x.fill() }
  if (!replaying) if (FR) freeDraw(dt); else { towns(); names(); aim(); builds(); armies(); shotsTick(dt); pills() } else names();
  for (let k = smoke.length - 1; k >= 0; k--) { const m = smoke[k]; m.t -= dt; if (m.t <= 0) { smoke.splice(k, 1); continue } m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 1 - dt; m.vy *= 1 - dt * .5; m.r += dt * 11; const r = m.r * cam.z, a = sx(m.x), b = sy(m.y); x.globalAlpha = Math.min(.5, m.t * .35); x.drawImage(m.w ? PUFFW : PUFF, a - r, b - r, r * 2, r * 2); if (m.hot && m.t > 1.6) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.min(.55, (m.t - 1.6) * .3); x.drawImage(FIRE, a - r * .9, b - r * .9, r * 1.8, r * 1.8); x.globalCompositeOperation = 'source-over' } } x.globalAlpha = 1;
  x.globalCompositeOperation = 'lighter'; for (let k = flashes.length - 1; k >= 0; k--) { const f = flashes[k]; f.t -= dt; if (f.t <= 0) { flashes.splice(k, 1); continue } const r = (f.big ? 620 : 230) * Math.max(.6, cam.z), a = sx(f.x), b = sy(f.y), g = x.createRadialGradient(a, b, 0, a, b, r), v = Math.min(1, f.t / .55); g.addColorStop(0, `rgba(255,245,215,${v})`); g.addColorStop(.3, `rgba(255,160,60,${v * .7})`); g.addColorStop(1, 'rgba(255,70,20,0)'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2) } x.globalCompositeOperation = 'source-over';
  powersTick(dt);
  for (let k = mets.length - 1; k >= 0; k--) { const m = mets[k]; m.u += dt * 1.25; const h = (1 - m.u) * 520, a = sx(m.x) + h * .55, b = sy(m.y) - h; if (m.u >= 1) { mets.splice(k, 1); impact(m.i); continue } const g = x.createLinearGradient(a, b, a + 90, b - 165); g.addColorStop(0, '#fff2c0'); g.addColorStop(.25, 'rgba(255,140,40,.9)'); g.addColorStop(1, 'rgba(255,80,20,0)'); x.strokeStyle = g; x.lineWidth = 15; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 90, b - 165); x.stroke(); x.drawImage(IMG['meteor-impact'], a - 13, b - 13, 26, 26) }
  x.globalCompositeOperation = 'lighter'; for (let k = parts.length - 1; k >= 0; k--) { const p = parts[k]; p.t -= dt; if (p.t <= 0) { parts[k] = parts[parts.length - 1]; parts.pop(); continue } const d = Math.pow(.12, dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; x.globalAlpha = p.t / p.l; const s = p.r * Math.max(.8, cam.z * 1.2) * 3.2; x.drawImage(glow(p.c), sx(p.x) - s / 2, sy(p.y) - s / 2, s, s) }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  for (let k = rings.length - 1; k >= 0; k--) { const r = rings[k]; r.u += dt * 2; if (r.u >= 1) { rings.splice(k, 1); continue } x.globalAlpha = 1 - r.u; x.strokeStyle = r.c; x.lineWidth = 5 * (1 - r.u) + 1; x.beginPath(); if (r.u < 0) continue; x.arc(sx(r.x), sy(r.y), r.r * Math.sqrt(r.u) * Math.max(.5, cam.z), 0, 7); x.stroke() }
  for (let k = floats.length - 1; k >= 0; k--) { const f = floats[k]; f.t -= dt; if (f.t <= 0) { floats.splice(k, 1); continue } x.globalAlpha = Math.min(1, f.t * 2); x.font = '800 20px Kanit,sans-serif'; txt(f.s, sx(f.x), sy(f.y) - 22 - (1.1 - f.t) * 40, f.c, 4) }
  x.globalAlpha = 1;
}
function txt(s, a, b, c, w) { x.lineWidth = w || 3; x.strokeStyle = 'rgba(8,12,20,.85)'; x.lineJoin = 'round'; x.strokeText(s, a, b); x.fillStyle = c; x.fillText(s, a, b) }
const LB = {}; let tLB = 0;
function names(all) {                   // big country names follow each empire's shape
  if (clock > tLB) {
    tLB = clock + .4; if (FR) freeLabels(); else { const own = S.own; for (let c = 0; c < REB; c++) { let a = 0, X = 0, Y = 0; for (let i = 0; i < N; i++) if (own[i] === c) { const w = P[i].a; a += w; X += P[i].x * w; Y += P[i].y * w } if (!a) { LB[c] = null; continue } X /= a; Y /= a; let b = -1, bd = 1e9; for (let i = 0; i < N; i++) if (own[i] === c) { const d = Math.hypot(P[i].x - X, P[i].y - Y) - P[i].r; if (d < bd) { bd = d; b = i } } const near = bd < 40 ? [X, Y] : [P[b].x, P[b].y]; const L = LB[c]; LB[c] = { a, X: near[0], Y: near[1], x: L ? L.x : near[0], y: L ? L.y : near[1] } } }
  }
  for (let c = 0; c < REB; c++) { const l = LB[c]; if (!l) continue; l.x += (l.X - l.x) * .08; l.y += (l.Y - l.y) * .08; const s = nm(c), w = Math.sqrt(l.a) / M.km * cam.z, z = clamp(w / (s.length * .42 + 1.5), 0, 64); const dn = cam.z > .6; if (z < (dn ? 17 : all ? 7.5 : 9)) continue; const px = sx(l.x), py = sy(l.y); if (px < -200 || px > W + 200) continue; x.font = `800 ${z}px ${NF},Kanit,sans-serif`; if (dn) { x.globalAlpha = .34; x.fillStyle = '#fff'; x.fillText(s, px, py + z * .5) } else { x.globalAlpha = .94; txt(s, px, py - 2, S.on && S.me >= 0 && atWar(S.me, c) ? '#ffb3a3' : '#fff8e6', z * .16) } x.globalAlpha = 1 }
}
function pills() {                   // troop counts, capitals, crates
  const hi = i => i === hov || S.own[i] === S.me || (S.me >= 0 && LINK[i].some(l => S.own[l.q] === S.me));
  for (let i = 0; i < N; i++) {
    const p = P[i], a = sx(p.x), b = sy(p.y); if (a < -30 || b < -30 || a > W + 30 || b > H + 30) continue;
    const o = S.own[i], cp = S.cap[o] === i, R = p.r * cam.z; if (cp && R > 5) { const s = clamp(11 + cam.z * 15, 13, 34); x.drawImage(FLAG[C[o].id], a - s / 2, b - s - 3, s, s) }
    if (R < (hi(i) ? 7.5 : 13) || (cam.z < .6 && !hi(i))) continue;
    const s = clamp(10 + R * .2, 13, 24); x.font = `600 ${s}px Kanit,sans-serif`; const n = fmt(S.tr[i]), m = P[i].m;
    txt((m ? '▲' : '') + n, a, b + (cp ? 5 : 0), !S.sup[i] ? '#ff8a78' : S.sh[i] > S.t ? '#b8e4ff' : '#fff', 3.5);
    if (cam.z > 1.05 && R > 26 && city(i)) { x.font = '400 11px Kanit,sans-serif'; x.globalAlpha = .85; txt(city(i), a, b + (cp ? 21 : 16), '#efe6d0', 2.5); x.globalAlpha = 1 }
    if (!S.sup[i] && o === S.me && Math.sin(clock * 6) > 0) { x.font = '600 12px Kanit,sans-serif'; txt('⚠ ' + t('cut'), a, b - 15, '#ff8a78', 3) }
  }
  if (S.gift) { const p = P[S.gift.i], a = sx(p.x), b = sy(p.y) - 22 - Math.abs(Math.sin(clock * 4)) * 13, g = x.createRadialGradient(a, b, 2, a, b, 44); g.addColorStop(0, 'rgba(255,215,110,.9)'); g.addColorStop(1, 'rgba(255,215,110,0)'); x.fillStyle = g; x.fillRect(a - 44, b - 44, 88, 88); x.drawImage(IMG.present, a - 18, b - 18, 36, 36) }
}
function armies() {
  for (const a of S.arm) {
    const k = Math.min(9, 1 + (a.n / (a.flow ? 14 : 9) | 0)), c = C[a.o].col, big = !a.flow, e = along(a.pts, a.L, a.u); if (!vis(e[0], e[1])) continue;
    const z = clamp(cam.z, .45, 1.6), sea = a.sea && e[2] >= 2 && e[2] <= a.pts.length - 2;
    if (a.sea && big) { x.globalAlpha = .4; x.setLineDash([4, 7]); x.lineWidth = 1.5; x.strokeStyle = '#fff'; x.beginPath(); a.pts.forEach((q, i) => i ? x.lineTo(sx(q[0]), sy(q[1])) : x.moveTo(sx(q[0]), sy(q[1]))); x.stroke(); x.setLineDash([]); x.globalAlpha = 1 }
    for (let j = k; j >= 1; j--) { const u = a.u - (j * 6 + (big ? 14 : 0)) / a.L; if (u < 0) continue; const q = along(a.pts, a.L, u), wob = Math.sin(clock * 13 + j * 1.7 + a.seed) * 2.2; x.fillStyle = a.o === S.me ? '#fff' : 'rgba(8,12,20,.85)'; const r = (big ? 2.6 : 2) * z; x.beginPath(); x.arc(sx(q[0]) + wob, sy(q[1]) - Math.abs(wob), r + 1.3, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(sx(q[0]) + wob, sy(q[1]) - Math.abs(wob), r, 0, 7); x.fill() }
    if (big) {
      const im = a.o === ZOM && !sea ? null : unitS(a.o, sea), side2 = im && im.flat, num = Math.min(sea ? 3 : 5, 1 + (a.n / 35 | 0)), s = (sea ? side2 ? 52 : 40 : side2 ? 44 : 29) * clamp(cam.z, .55, 1.35);
      for (let j = num - 1; j >= 0; j--) {
        const u = Math.max(0, a.u - (j ? (j + 1 >> 1) * 13 / a.L : 0)), q = along(a.pts, a.L, u), q2 = along(a.pts, a.L, Math.min(1, u + .01)), an = Math.atan2(q2[1] - q[1], q2[0] - q[0]) || 0, side = j ? (j & 1 ? 1 : -1) * (j + 1 >> 1) * 11 : 0, wx = q[0] - Math.sin(an) * side, wy = q[1] + Math.cos(an) * side, X = sx(wx), Y = sy(wy) + (sea ? Math.sin(clock * 3 + j + a.seed) * 1.5 : 0);
        if (!im) { x.drawImage(IMG.zombie, X - s * .5 + Math.sin(clock * 5 + j * 2) * 2, Y - s * .6, s, s); continue }
        x.globalAlpha = .3; x.fillStyle = '#000'; x.beginPath(); x.ellipse(X + 2, Y + s * .16, s * .42, s * .22, 0, 0, 7); x.fill(); x.globalAlpha = 1;
        x.save(); x.translate(X, Y); side2 ? x.scale(Math.cos(an) < 0 ? -1 : 1, 1) : x.rotate(an); const h = s * im.height / im.width; x.drawImage(im, -s / 2, -h / 2, s, h); x.restore();
        if (Math.random() < (engine() ? .12 : .04)) smoke.push({ x: wx - Math.cos(an) * 9, y: wy - Math.sin(an) * 9, vx: 0, vy: 0, t: sea ? .9 : .55, r: sea ? 4 : 3, w: 1 });
        if (gun() && a.u > .72 && S.own[a.to] !== a.o && Math.random() < .1) fire.push({ x: wx + Math.cos(an) * 14, y: wy + Math.sin(an) * 14, vx: 0, vy: 0, t: .16, r: 7 })
      }
      if (cam.z > .55 && a.o < REB && FLAG[C[a.o].id]) { const X = sx(e[0]), Y = sy(e[1]) - s * .5, f = 17 * z; x.strokeStyle = '#1a1208'; x.lineWidth = 2.4 * z; x.beginPath(); x.moveTo(X, Y + s * .3); x.lineTo(X, Y - f - 3 * z); x.stroke(); x.drawImage(FLAG[C[a.o].id], X - 1, Y - f - 3 * z + Math.sin(clock * 6 + a.seed) * .8, f, f) }   // the army carries its flag
      if (a.o === S.me && cam.z > .45) { x.font = '600 13px Kanit,sans-serif'; txt(fmt(a.n), sx(e[0]), sy(e[1]) - s * .62, '#fff', 3) }
    }
  }
}
function aim() {                     // arrows showing who will attack and the odds
  if (hov < 0 || S.me < 0 || tool !== 'hand' || !ptr || ptr.touch) return; const o = S.own[hov], own = o === S.me; if (isAl(S.me, o)) { x.font = '600 26px Kanit,sans-serif'; txt('🤝', sx(P[hov].x), sy(P[hov].y) - 34, '#fff', 4); return } const src = sources(S.me, hov); if (!src.length) { aimSea(); return }
  let sum = 0; const q = P[hov]; for (const l of src) sum += S.tr[l.q] * ratio * atkMul(S.me, l.sea); const need = S.tr[hov] * defMul(hov, S.me), c = own ? '#fff' : sum > need * 1.08 ? '#8df07a' : sum > need * .7 ? '#ffd76a' : '#ff7a6a';
  x.strokeStyle = c; x.lineWidth = 3; x.setLineDash([7, 8]); x.lineDashOffset = -clock * 42; x.globalAlpha = .9;
  for (const l of src) { const p = P[l.q]; x.beginPath(); x.moveTo(sx(p.x), sy(p.y)); if (l.sea) { x.lineTo(sx(l.sea[2]), sy(l.sea[3])); x.lineTo(sx(l.sea[0]), sy(l.sea[1])) } x.lineTo(sx(q.x), sy(q.y)); x.stroke() }
  x.setLineDash([]); x.globalAlpha = 1; if (!own) { x.font = '800 17px Kanit,sans-serif'; txt(`${fmt(sum)} ⚔ ${fmt(need)}`, sx(q.x), sy(q.y) - 34, c, 4) }
}
// while choosing a country on a wide screen the whole map fits above the bar
// in play the camera may leave the map: zoom out past the whole map, and any map edge can reach the middle of the screen
const loose = () => S.on || picking > -2;
const homeZ = () => { const f = picking > -2 && W > H ? $('#pick').offsetHeight + 30 : 0; return loose() ? Math.min(W / M.w, (H - f) / M.h) : Math.max(W / M.w, H / M.h) };
const minZ = () => homeZ() * (loose() ? .7 : 1);
function clampCam() { cam.z = clamp(cam.z, minZ(), 3); if (loose()) { cam.x = clamp(cam.x, 0, M.w); cam.y = clamp(cam.y, 0, M.h); return } const a = W / 2 / cam.z, b = H / 2 / cam.z; cam.x = a * 2 > M.w ? M.w / 2 : clamp(cam.x, a, M.w - a); cam.y = b * 2 > M.h ? M.h / 2 : clamp(cam.y, b, M.h - b) }
function fly(px, py, z) { cam.tx = px; cam.ty = py; cam.tz = z; cam.go = 1.6 }
function resize() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; fx.width = W * dpr; fx.height = H * dpr; glc.width = W * dpr * qual; glc.height = H * dpr * qual; clampCam() }

/* ───────── 7 SOUND ───────── */
let AC = null, master, bufs = {}, last = {}; const mus = {}; let muted = !!store.mute, inten = 0;
function audioOn() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; AC = new X(); master = AC.createGain(); master.gain.value = muted ? 0 : 1; const cp = AC.createDynamicsCompressor(); master.connect(cp); cp.connect(AC.destination); buses();
  for (const k in A.sfx) { const b = Uint8Array.from(atob(A.sfx[k]), c => c.charCodeAt(0)); AC.decodeAudioData(b.buffer).then(d => bufs[k] = d, () => { }) }
  for (const k of ['calm', 'battle']) { const e = new Audio('audio/' + k + '.mp3'); e.loop = true; e.volume = 0; e.play().catch(() => { }); mus[k] = e }
}
function sfx(k, v = .5, rate = 1, gap = .03, pos) {
  if (!AC || !bufs[k] || muted || document.hidden) return; k = eraSfx(k); if (!bufs[k]) return; const n = AC.currentTime; if (last[k] && n - last[k] < gap) return; last[k] = n; if (pos && !vis(pos.x, pos.y)) v *= .3; if (v < .015) return;
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = bufs[k]; s.playbackRate.value = rate; g.gain.value = v; s.connect(g); if (pos && AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp((pos.x - cam.x) * cam.z / W, -.7, .7); g.connect(p); p.connect(busOf(k)) } else g.connect(busOf(k)); s.start()
}
function music(dt) {
  battle *= Math.pow(.86, dt); inten += ((S.on && battle > 1.6 ? 1 : 0) - inten) * Math.min(1, dt * .5); if (!mus.calm) return;
  const v = jingle() || muted || document.hidden ? 0 : .42 * vol('m'); mus.calm.volume = clamp(v * (1 - inten), 0, 1); mus.battle.volume = clamp(v * inten, 0, 1)
}

/* ───────── 8 INPUT + UI ───────── */
let picking = -2, drag = null, keyShift = false, holdT = 0, replaying = null; const ptrs = new Map();
const world = e => [(e.clientX - W / 2) / cam.z + cam.x, (e.clientY - H / 2) / cam.z + cam.y];
const tiny = P.map((p, i) => i).filter(i => P[i].r < 34);   // small lands win a click that lands near them
function near(px, py) { const i = idAt(px, py); let b = -1, bd = 20 / cam.z; for (const k of tiny) { if (k === i) return i; const p = P[k]; if (p.r * cam.z > 20) continue; const d = Math.hypot(p.x - px, p.y - py); if (d < bd && (i < 0 || d < Math.hypot(P[i].x - px, P[i].y - py))) { bd = d; b = k } } if (b >= 0) return b; if (i >= 0) return i; bd = 22 / cam.z; for (let k = 0; k < N; k++) { const d = Math.hypot(P[k].x - px, P[k].y - py) - P[k].r * .5; if (d < bd) { bd = d; b = k } } return b }  // forgiving clicks on tiny islands
fx.addEventListener('pointerdown', e => { audioOn(); fx.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); ptr = { touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY }; const i = near(...world(e)); drag = { tool, x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false, i, held: 0 }; cam.go = 0; holdT = .28; hov = i; if (freeDown(e, world(e))) { if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; drag.pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); drag.z = cam.z; drag.moved = true } return } if (tool === 'paint' && S.on && sel >= 0 && i >= 0) { drag.paint = true; useTool(i, true) } if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; drag.pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); drag.z = cam.z; drag.moved = true } });
fx.addEventListener('pointermove', e => {
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, [e.clientX, e.clientY]); ptr = { touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY }; const i = near(...world(e));
  if (!drag) { hov = i; return } if (freeMove(e, world(e))) return;
  if (drag.pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; cam.z = drag.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / drag.pinch; clampCam(); return }
  if (drag.paint) { hov = i; if (i >= 0) useTool(i, false); return }
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 9) drag.moved = true; if (drag.moved && !drag.held) { cam.x = drag.cx - dx / cam.z; cam.y = drag.cy - dy / cam.z; clampCam() }
});
function up(e) { ptrs.delete(e.pointerId); const d = drag; if (!ptrs.size) drag = null; if (d && d.held && d.tool !== 'hand' && S.mode === 'play') setTool('hand'); if (!ptrs.size && picking === -2 && freeUp(d, e)) return; if (!d || d.moved || d.paint || d.held || e.type === 'pointercancel' || ptrs.size) return; if (picking > -2) { if (d.i >= 0) placing !== null ? placeMine(d.i) : FR ? hovC >= 0 && hovC < REB ? choose(hovC) : hint(t('tribe')) : home[d.i] < REB ? choose(home[d.i]) : hint(t('tribe')) } else if (d.i >= 0) clickProv(d.i, true) }
fx.addEventListener('pointerup', up); fx.addEventListener('pointercancel', up); fx.addEventListener('pointerleave', () => { if (!drag) hov = -1 });
fx.addEventListener('wheel', e => { e.preventDefault(); const [a, b] = world(e); cam.go = 0; cam.z = clamp(cam.z * Math.exp(-e.deltaY * .0013), minZ(), 3); cam.x = a - (e.clientX - W / 2) / cam.z; cam.y = b - (e.clientY - H / 2) / cam.z; clampCam() }, { passive: false });
addEventListener('keydown', e => onKey(e));
addEventListener('keyup', e => { keyShift = e.shiftKey; held.delete(e.code); if (rk && rk.c === e.code) rk = null }); addEventListener('blur', () => { held.clear(); rk = null }); addEventListener('resize', resize);
let hT; function hint(s, stay) { const h = $('#hint'); h.textContent = s; h.classList.add('on'); clearTimeout(hT); if (!stay) hT = setTimeout(() => h.classList.remove('on'), 3200) }
const unhint = () => $('#hint').classList.remove('on');
const flagImg = c => c < REB && c >= 0 ? `<img src="${A.flags[C[c].id]}" alt="">` : '';
let toastT = 0; function toast(s, c, far) { if (far && S.mode === 'play') { const n = performance.now(); if (n - toastT < 9000) return; toastT = n } const b = $('#toasts'), d = document.createElement('div'); d.className = 'toast'; d.innerHTML = (c >= 0 ? flagImg(c) : ''); d.append(s); if (c >= 0) d.style.borderColor = C[c].col; b.append(d); while (b.children.length > 3) b.firstChild.remove(); setTimeout(() => d.remove(), 5000) }
function banner(s, c) { const d = document.createElement('div'); d.innerHTML = (c >= 0 ? flagImg(c) : ''); d.append(s); $('#banner').replaceChildren(d) }
function combo(n) { const c = $('#combo'); c.textContent = 'x' + n; c.classList.remove('go'); void c.offsetWidth; c.classList.add('go') }
const show = (q, v) => $(q).classList.toggle('hide', !v), toolList = () => TOOLS.filter(x => !x[3] || x[3] === (S.mode === 'god' ? -1 : 1));
function setTool(k) { tool = k; sel = -1; S.mk = -1; if (k === 'nation') godNation(); else if (k === 'ally') hint(t('dipp'), 1); else if (k === 'war') hint(t('p1'), 1); else if (k === 'paint') hint(t('pp'), 1); else unhint(); sfx('click', .4); uiTools() }
function setSpeed(v) { S.speed = v; uiSpeed() }
function uiTools() { $('#tools').replaceChildren(...toolList().map(([k, ic]) => { const cost = costOf(k); const b = document.createElement('button'); b.className = 'tool' + (tool === k ? ' on' : ''); b.dataset.c = cost; b.innerHTML = `<img src="${A.icons[eraIcon(k, ic)]}" alt="">${tn(k)}` + (S.mode === 'play' && cost > 0 ? `<b>${cost}</b>` : '') + (KEYOF[k] ? `<kbd>${KEYOF[k]}</kbd>` : ''); b.onclick = () => { if (k === 'dice') { if (S.mode === 'play' && S.mana < cost) { hint(t('poor')); sfx('err', .5); return } if (S.mode === 'play') S.mana -= cost; chaos(); return } setTool(k) }; return b })); $('#tools').classList.toggle('god', S.mode === 'god'); $('#ratio').replaceChildren(...[.25, .5, 1].map(r => { const b = document.createElement('button'); b.innerHTML = `<kbd>${{ .25: 1, .5: 2, 1: 3 }[r]}</kbd>${r * 100}%`; b.className = ratio === r ? 'on' : ''; b.onclick = () => { ratio = r; sfx('click', .4); uiTools() }; return b })); show('#mana', S.mode === 'play'); uiKeys() }
function uiSpeed() { $('#speed').replaceChildren(...[[0, '❚❚'], [1, '1x'], [2, '2x'], [4, '4x']].map(([v, s]) => { const b = document.createElement('button'); b.textContent = s; b.setAttribute('aria-label', s); b.className = S.speed === v ? 'on' : ''; b.onclick = () => { setSpeed(v); sfx('click', .4) }; return b })) }
function uiMe() { $('#me').innerHTML = S.me >= 0 ? `${flagImg(S.me)}${esc(nm(S.me))} <small>${FR ? '' : st.n[S.me] + ' ' + t('prov') + ' · '}${FR ? szTxt(st.n[S.me]) : Math.round(share() * 100) + '%'}${S.mode === 'play' && !S.won ? ' / ' + goal() + '% · ' + t('dif')[S.dif] : ''}</small>` : `${t('god')} <small>${t('hg')}</small>` }
function uiBoard() { const l = C.map((_, c) => c).filter(c => st.n[c] > 0 && c < REB).sort((a, b) => st.n[b] - st.n[a]), top = l.slice(0, 7); if (S.me >= 0 && !top.includes(S.me) && l.includes(S.me)) top[6] = S.me; $('#board').innerHTML = top.map(c => `<div class="br${c === S.me ? ' me' : ''}" data-c="${c}"><i style="width:${Math.max(4, st.n[c] / st.n[l[0]] * 100)}%;background:${C[c].col}"></i>${flagImg(c)}<span>${S.me >= 0 && isAl(S.me, c) ? '🤝' : S.me >= 0 && atWar(S.me, c) ? '⚔ ' : ''}${esc(nm(c))}</span><b>${szTxt(st.n[c])}</b></div>`).join('') }
const yearOf = () => { const y = ERA.y + Math.floor(S.t / 12); return ERA.y < 0 && y >= 0 ? y + 1 : y };
const hurt = () => { const v = $('#vig'); if (v.classList.contains('hurt')) return; v.classList.add('hurt'); setTimeout(() => v.classList.remove('hurt'), 450) };
function uiTick() { if (!S.on) return; uiMe(); uiBoard(); uiQuest(); $('#vig').classList.toggle('fr', frenzy()); $('#date').textContent = yearTxt(yearOf()) + ' · ' + (Math.floor(S.t % 12) + 1) + '/12'; $('#mana i').style.width = S.mana + '%'; $('#mana b').textContent = t('power') + ' ' + (S.mana | 0); if (S.mode === 'play') document.querySelectorAll('.tool').forEach(b => b.classList.toggle('poor', S.mana < b.dataset.c)) }
function uiAll() { document.documentElement.lang = lang; uiTools(); uiSpeed(); uiTick(); const m = (q, ic, a, b) => $(q).innerHTML = `<img src="${A.icons[ic]}" alt=""><b>${a}</b><span>${b}</span>`; m('#mPlay', 'crossed-swords', t('play'), t('playd')); m('#mGod', 'meteor-impact', t('god'), t('godd')); document.title = 'Empires Redrawn'; $('#tag').textContent = t('tag'); $('#mLang').textContent = '🌐 ' + LANGS[lang]; $('#mCred').textContent = t('cred'); $('#mCont').textContent = t('cont'); $('#bHome').innerHTML = `<img src="${A.icons.crown}" alt="home">`; $('#bFront').innerHTML = `<img src="${A.icons['crossed-swords']}" alt="${t('front')}">`; $('#bFront').title = t('front') + ' (U)'; $('#bMusic').innerHTML = `<img src="${A.icons.speaker}" alt="sound">`; $('#bMusic').classList.toggle('off', muted); show('#mCont', !!store.save && store.save.v === 5 && ((store.save.map || 'classic') !== MAPID ? A.regions.some(r => r.id === (store.save.map || 'classic')) : !store.save.g === !A.eras[store.save.era]?.g)) }
function toMenu() { save(); show('#eras', 0); S.on = false; picking = -2; show('#menu', 1); show('#hud', 0); show('#pick', 0); show('#modal', 0); show('#cards', 0); show('#offer', 0); placing = null; unhint(); uiAll(); fly(M.w * .5, M.h * .5 + (picking > -2 && W > H ? ($('#pick').offsetHeight + 30) / 2 / homeZ() : 0), homeZ()) }
function begin(mode, me) { newGame(mode, me); enter(); if (me >= 0) { const p = P[S.cap[me]] || P[0]; fly(p.x, p.y, clamp(1.25 - Math.sqrt(st.area[me]) / 3200, .55, 1.05)); hint(t(FR ? 'fh1' : 'h1')); setTimeout(() => S.on && S.t < 40 && hint(t(FR ? 'fh2' : 'h2')), 9000); setTimeout(() => S.on && S.t < 60 && !S.f.sail && myPort() && hint(t(FR ? 'fh1' : 'h3')), 21000) } else { fly(M.w * .5, M.h * .5 + (picking > -2 && W > H ? ($('#pick').offsetHeight + 30) / 2 / homeZ() : 0), homeZ()); hint(t('hg')) } sfx('horn', .5) }
function enter() { picking = -2; show('#eras', 0); show('#menu', 0); show('#pick', 0); show('#modal', 0); show('#hud', 1); uiAll() }
let rank = null;
function startPick() { show('#eras', 0); S.on = false; placing = null; picking = -1; show('#cards', 0); show('#offer', 0); show('#menu', 0); show('#hud', 0); show('#modal', 0); for (let i = 0; i < N; i++) setAnim(i, home[i], home[i], 0, 0, true); const p = C.map((_, c) => c < REB ? P.reduce((s, q, i) => s + (home[i] === c ? CAP[i] * SK[c] : 0), 0) : 0); rank = p.map((v, c) => c < REB && v ? p.filter(z => z > v).length : 99); hint(t('pickc'), 1); uiPick(); fly(M.w * .5, M.h * .5 + (picking > -2 && W > H ? ($('#pick').offsetHeight + 30) / 2 / homeZ() : 0), homeZ()) }
function choose(c) { picking = c; const p = P[CAP0[c]]; fly(p.x, p.y + 60, .75); sfx('click', .5); unhint(); uiPick() }
function uiPick() {
  show('#pick', 1); const b = $('#pick'), c = picking, stars = c >= 0 ? clamp(Math.floor(rank[c] / Math.max(1, eraN() / 5)), 0, 4) : 0;
  b.innerHTML = c >= 0 ? `${flagImg(c)}<div><b>${esc(nm(c))}</b><span>${FR ? szTxt(F.cnt[c] / F.CU) : home.filter(o => o === c).length + ' ' + t('prov')} · ${'★'.repeat(stars + 1)}${'☆'.repeat(4 - stars)} ${t('s')[stars]} · ${skTxt(c)}</span></div>` : '';
  const mk = (s, f, k) => { const e = document.createElement('button'); e.textContent = s; e.className = k; e.onclick = f; b.append(e) }; pickList(b); if (c >= 0) mk(t('start'), () => begin('play', c), 'big'); mk(t('rand'), () => choose(randC()), 'pill'); mk(t('mkb'), makeMine, 'pill'); mk(t('back'), () => eraMenu('play'), 'pill');
}
function modal(h, p, btns) { const b = document.createElement('div'); b.className = 'box'; b.innerHTML = `<h2>${h}</h2><div>${p}</div>`; const r = document.createElement('div'); r.className = 'row'; for (const [s, f, big] of btns) { const e = document.createElement('button'); e.textContent = s; e.className = big ? 'big' : 'pill'; if (r.children.length < 9) e.dataset.k = r.children.length + 1; e.onclick = () => { show('#modal', 0); sfx('click', .4); f() }; r.append(e) } b.append(r); $('#modal').replaceChildren(b); show('#modal', 1) }
function save() { if (!S.on || replaying) return; const o = {}; for (const k of ['mode', 'me', 't', 'mana', 'own', 'cap', 'alive', 'won', 'lost', 'caps', 'rep', 'coal', 'cards', 'xp', 'lv', 'pend', 'q', 'f']) o[k] = S[k]; o.map = MAPID; o.tr = Array.from(S.tr, v => Math.round(v)); const w = []; for (let a = 0; a < REB; a++) for (let b = a + 1; b < REB; b++) if (atWar(a, b)) w.push([a, b, Math.round(S.war[a * K + b] - S.t)]); o.w = w; o.n = N; if (FR) { o.g = packO(F.own); o.pool = Array.from(F.pool, v => Math.round(v)); for (const a of S.arm) o.pool[a.o] += Math.round(a.n); for (const a of F.ord) o.pool[a.o] += Math.round(a.n) } o.v = 5; o.dif = S.dif; o.era = S.era; o.bl = [...S.bl]; o.al = []; for (let a = 0; a < REB; a++) for (let b = a + 1; b < REB; b++) if (isAl(a, b)) o.al.push([a, b, Math.round(S.al[a * K + b] - S.t)]); o.x = C.slice(NAT, REB).map(c => c.d || 0); if (S.pick) o.pend++; store.save = o; saveStore() }
function loadSave() { const o = store.save; if (o && (o.map || 'classic') !== MAPID && A.regions.some(r => r.id === (o.map || 'classic'))) { store.map = o.map || 'classic'; comeBack('load'); return } if (!o || o.n !== N || o.v !== 5 || !A.eras[o.era] || !o.g !== !A.eras[o.era].g) return; setEra(o.era); o.x.forEach((d, i) => d && slotSet(NAT + i, d)); newGame(o.mode, o.me); for (const k of ['dif', 't', 'mana', 'own', 'cap', 'alive', 'won', 'lost', 'caps', 'tr', 'rep', 'coal', 'cards', 'xp', 'lv', 'pend', 'q', 'f']) S[k] = o[k]; S.bl.set(o.bl); if (FR) { putAll(openO(o.g)); F.pool.set(o.pool); freeStats(); fcaps(); syncTr(); fscan() } S.tOffer = S.t + 30; for (const [a, b, d] of o.al) S.al[a * K + b] = S.al[b * K + a] = S.t + d; S.next = C.map(() => S.t + rnd(1, 4)); S.nextGift = S.t + 20; S.hist = [S.own.slice()]; for (const [a, b, d] of o.w) S.war[a * K + b] = S.war[b * K + a] = S.t + d; for (let i = 0; i < N; i++) setAnim(i, S.own[i], S.own[i], 0, 0, true); supply(); stats(); enter(); offerCards(); if (S.me >= 0 && S.cap[S.me] >= 0) { const p = P[S.cap[S.me]]; fly(p.x, p.y, .7) } }
$('#mPlay').onclick = () => { audioOn(); eraMenu('play') }; $('#mGod').onclick = () => { audioOn(); eraMenu('god') }; $('#mCont').onclick = () => { audioOn(); loadSave() };
$('#mLang').onclick = () => langMenu();
$('#mCred').onclick = () => modal(t('cred'), `<div class="cr">Map: Natural Earth (public domain)<br>Mountains and sea depth: Terrain Tiles (Mapzen / AWS Open Data) from SRTM, GMTED2010, ETOPO1, courtesy of USGS and NOAA<br>Music: "Medieval: Exploration", "Medieval: Victory Theme" and "Medieval: Defeat Theme" by RandomMind (CC0), "War Theme" by Spring Spring (CC0), via OpenGameArt<br>Sound effects (CC0, OpenGameArt): rubberduck, artisticdude, remaxim, Eldritch Grim, Joth, pauliuw, Thimras<br>Voices (CC0, OpenGameArt): wolfwoot, Nocturnal_Vanguard, StarNinjas, qubodup<br>Icons: game-icons.net (CC BY 3.0)<br>Historic country names: Wikidata (CC0)<br>Flags: flagcdn.com (public domain); historic flags from Wikimedia Commons (mostly public domain; ${A.flagBy})<br>Historic borders: <a href="https://github.com/Seshat-Global-History-Databank/cliopatria" target="_blank" rel="noopener">Cliopatria</a>, Seshat Global History Databank, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Changes were made: borders were fitted to this game's provinces<br>Fonts (SIL OFL, Google Fonts): Kanit, Trirong, Caesar Dressing, Cinzel, Cinzel Decorative, Metamorphous, Uncial Antiqua, Grenze Gotisch, MedievalSharp, IM Fell English, Bodoni Moda, Old Standard, Orbitron, Srisakdi, Charm, Charmonman, Chonburi, Taviraj, Fahkwang, Chakra Petch; Special Elite (Apache 2.0)<br><br>Borders are simplified for a game and are not a political statement.</div>`, [['OK', () => { }, 1]]);
$('#bHome').onclick = () => { if (S.me >= 0 && S.cap[S.me] >= 0) { const p = P[S.cap[S.me]]; fly(p.x, p.y, .9) } else fly(M.w * .5, M.h * .5 + (picking > -2 && W > H ? ($('#pick').offsetHeight + 30) / 2 / homeZ() : 0), homeZ()) };
$('#bMusic').onclick = () => sndPanel();
$('#bMenu').onclick = () => { const sp = S.speed || 1; setSpeed(0); modal('Empires Redrawn', '', [[t('keep'), () => setSpeed(sp), 1], [t('sh')[1], () => sndPanel(sp)], [cz(0), () => sizePanel(sp)], [t('sh')[0], () => tutor(() => setSpeed(sp))], [t('sh')[2], () => tlNow(() => setSpeed(sp))], [t('again'), () => eraMenu(S.mode)], [t('menu'), toMenu]]) };

/* ───────── 9 LOOP ───────── */
let lt = 0, uiT = 0, svT = 10, slow = 0;
function frame(now) {
  const raw = (now - lt) / 1000 || 0, dt = Math.min(.05, raw); lt = now; keyMove(dt);
  // weak graphics card: lower the map resolution until it runs smoothly
  if (raw < .2 && !document.hidden) { slow = raw > .027 ? slow + raw : Math.max(0, slow - raw * 2); if (slow > 1.5 && (lite < 2 || qual > .75)) { if (lite < 2) lite++; else { qual = Math.max(.75, qual - .13); resize() } slow = 0 } }
  if (S.on && S.speed) for (let k = 0; k < S.speed; k++) step((slowT > 0 ? dt * .15 : dt) * TU.pace); slowT -= dt;
  { const h = Math.min(.3, raw); holdMouse(h); holdKey(h) }   // real time, so slow computers repeat as fast
  render(slowT > 0 ? dt * .35 : dt); music(dt); if ((uiT -= dt) < 0) { uiT = .3; uiTick() } if ((svT -= dt) < 0) { svT = FR ? 20 : 8; save() }
  requestAnimationFrame(frame);
}
addEventListener('pagehide', save);
const loadImg = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = s });
(async () => {
  try {
    if (!gl) throw 'WebGL2';
    if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));   // slow internet: wait for the other scripts
    const I = {}; await Promise.all(['ids', 'terrain', 'coast', 'shade', 'height'].map(async k => I[k] = await loadImg(A[k])));
    const c = document.createElement('canvas'); c.width = M.w; c.height = M.h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(I.ids, 0, 0); const d = new Uint32Array(g.getImageData(0, 0, M.w, M.h).data.buffer); idData = new Uint16Array(d.length); landData = new Uint8Array(d.length); for (let i = 0; i < d.length; i++) { idData[i] = d[i] & 65535; landData[i] = (d[i] >>> 16 & 255) > 127 } c.width = 1;
    await Promise.all([...Object.keys(A.icons).map(async k => IMG[k] = await loadImg(A.icons[k])), ...Object.keys(A.flags).map(async k => FLAG[k] = roundFlag(await loadImg(A.flags[k]))), ...[400, 600, 800].map(w => document.fonts.load(w + ' 20px Kanit', 'กa')), ...[...Array(13).keys()].map(i => document.fonts.load(`800 20px E${i}`, 'กa'))]);
    const q = document.createElement('canvas'); q.width = q.height = 64; const z = q.getContext('2d'); z.fillStyle = '#26262c'; z.beginPath(); z.arc(32, 32, 28, 0, 7); z.fill(); z.drawImage(IMG.fist, 14, 14, 36, 36); FLAG.reb = q; { const q = cvs(64, 64), z = q.getContext('2d'); z.fillStyle = '#4c6b22'; z.beginPath(); z.arc(32, 32, 28, 0, 7); z.fill(); z.drawImage(IMG.zombie, 12, 12, 40, 40); FLAG.zom = q }
    for (const k in A.hf) HFI[k] = await loadImg(A.hf[k]); FLAG.tri = triFlag(); initSea(); await initFree(); setEra(store.era !== undefined && A.eras[store.era] && !A.eras[store.era].s ? store.era : A.eras.length - 1); initGL(I); freeGL(); resize(); cam.z = homeZ(); uiAll(); show('#load', 0); requestAnimationFrame(frame); regBoot();
  } catch (e) { $('#load').textContent = 'Could not start: ' + e; console.error(e) }
})();
$('#board').onclick = e => { const b = e.target.closest('.br'); if (b && S.mode === 'play' && !S.pick) openDip(+b.dataset.c) };
