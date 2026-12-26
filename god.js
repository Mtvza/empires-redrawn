'use strict';
/* EMPIRES REDRAWN part 8 — god mode: brush with sizes, blessings, natural and man-made disasters.
   A texts + list  B blessings  C brush  D disasters  E clock (simulation)  F drawing  G buttons + keys
   bAtk/bDef/bGrow/bFast are read by atkMul, defMul, the growth lines and the marching speed in the older files */

/* ───────── A TEXTS + LIST ───────── */
const GTX = {                        // 4 groups | 22 powers | brush: size, whole country, erase, other colour
  en: 'Basics~Blessings~Nature~People|War fury~Holy wall~Rich harvest~Swift feet~Heal~Curse|Earthquake~Volcano~Wildfire~Blizzard~Drought~Lightning~Locusts|Civil war~Assassin~Air raid~Fire arrows~Poison gas~Poisoned wells~Economic crash|Brush~Whole country~Erase~Other colour',
  th: 'พื้นฐาน~พร~ธรรมชาติ~ฝีมือคน|คลั่งศึก~กำแพงเทพ~อุดมสมบูรณ์~เท้าไว~รักษา~คำสาป|แผ่นดินไหว~ภูเขาไฟ~ไฟป่า~พายุหิมะ~ภัยแล้ง~ฟ้าผ่า~ตั๊กแตน|สงครามกลางเมือง~ลอบสังหาร~ทิ้งระเบิด~ฝนธนูไฟ~แก๊สพิษ~วางยาบ่อน้ำ~เศรษฐกิจพัง|แปรง~ทั้งประเทศ~ยางลบ~เปลี่ยนสี',
  zh: '基础~祝福~自然~人为|战意~圣墙~丰收~疾行~治疗~诅咒|地震~火山~野火~暴风雪~干旱~闪电~蝗灾|内战~刺杀~空袭~火箭雨~毒气~井中下毒~经济崩溃|画笔~整个国家~橡皮~换颜色',
  es: 'Básico~Bendiciones~Naturaleza~Humanos|Furia~Muro sagrado~Gran cosecha~Pies veloces~Curar~Maldición|Terremoto~Volcán~Incendio~Ventisca~Sequía~Rayo~Langostas|Guerra civil~Asesino~Bombardeo~Flechas de fuego~Gas tóxico~Pozos envenenados~Crisis económica|Pincel~País entero~Borrar~Otro color',
  pt: 'Básico~Bênçãos~Natureza~Humanos|Fúria~Muro sagrado~Boa colheita~Pés velozes~Curar~Maldição|Terremoto~Vulcão~Incêndio~Nevasca~Seca~Raio~Gafanhotos|Guerra civil~Assassino~Bombardeio~Flechas de fogo~Gás tóxico~Poços envenenados~Crise econômica|Pincel~País inteiro~Apagar~Outra cor',
  fr: 'Base~Bénédictions~Nature~Humains|Fureur~Mur sacré~Belle récolte~Pas rapide~Soigner~Malédiction|Séisme~Volcan~Incendie~Blizzard~Sécheresse~Foudre~Criquets|Guerre civile~Assassin~Bombardement~Flèches de feu~Gaz toxique~Puits empoisonnés~Krach économique|Pinceau~Pays entier~Effacer~Autre couleur',
  de: 'Basis~Segen~Natur~Menschen|Kampfwut~Heilige Mauer~Reiche Ernte~Schnelle Füße~Heilen~Fluch|Erdbeben~Vulkan~Waldbrand~Schneesturm~Dürre~Blitz~Heuschrecken|Bürgerkrieg~Attentäter~Luftangriff~Feuerpfeile~Giftgas~Vergiftete Brunnen~Wirtschaftskrise|Pinsel~Ganzes Land~Radierer~Andere Farbe',
  ru: 'Основное~Благословения~Природа~Люди|Ярость~Святая стена~Урожай~Быстрые ноги~Лечение~Проклятие|Землетрясение~Вулкан~Пожар~Метель~Засуха~Молния~Саранча|Гражданская война~Убийца~Бомбёжка~Огненные стрелы~Ядовитый газ~Отравленные колодцы~Крах экономики|Кисть~Вся страна~Ластик~Другой цвет',
  ja: '基本~祝福~自然~人災|闘志~聖なる壁~豊作~俊足~回復~呪い|地震~火山~山火事~吹雪~干ばつ~落雷~イナゴ|内戦~暗殺~空襲~火矢の雨~毒ガス~井戸に毒~経済崩壊|ブラシ~国全体~消しゴム~色を変える',
  ko: '기본~축복~자연~인간|전투 광기~신성한 벽~풍년~빠른 발~치유~저주|지진~화산~산불~눈보라~가뭄~번개~메뚜기 떼|내전~암살~공습~불화살 비~독가스~우물에 독~경제 붕괴|브러시~나라 전체~지우개~다른 색',
  id: 'Dasar~Berkah~Alam~Manusia|Amukan~Tembok suci~Panen raya~Kaki cepat~Sembuhkan~Kutukan|Gempa~Gunung api~Kebakaran~Badai salju~Kekeringan~Petir~Belalang|Perang saudara~Pembunuh~Serangan udara~Panah api~Gas beracun~Racun sumur~Krisis ekonomi|Kuas~Seluruh negara~Hapus~Warna lain' };
const GK = 'atk def grow fast heal curse quake volc fire ice dry bolt bugs civil kill bomb bomb0 gas gas0 crash'.split(' ');
for (const l in GTX) { const [a, b, c, d, e] = GTX[l].split('|').map(s => s.split('~')); [...b, ...c, ...d].forEach((s, i) => TXT[l]['g_' + GK[i]] = s); TXT[l].gcat = a; TXT[l].gbr = e }
// small pictures drawn for this game, same white style as the others
const GSVG = {
  volcano: '<path d="M20 112 48 56h32l28 56z"/><path d="M52 50q-6-14 6-22-2-14 10-20-2 12 6 18 10 10 2 24z"/><circle cx="34" cy="34" r="6"/><circle cx="96" cy="30" r="6"/><circle cx="102" cy="50" r="4"/>',
  snow: '<g stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"><path d="M64 12v104M19 38l90 52M19 90l90-52"/><path d="M50 22l14 14 14-14M50 106l14-14 14 14M22 56l19-5-5-19M106 72l-19 5 5 19M22 72l19 5-5 19M106 56l-19-5 5-19" stroke-width="6"/></g>',
  gas: '<path d="M36 76a22 22 0 0 1 2-44 28 28 0 0 1 52-2 24 24 0 0 1 2 46z"/><g stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M28 92q12-9 24 0t24 0 24 0M36 110q10-8 20 0t20 0 20 0"/></g>',
  crash: '<path d="M14 14h10v88h92v10H14z"/><path d="M32 32l24 26 16-14 30 34 8-8v28H82l8-9-19-21-16 14-30-32z"/>',
  eraser: '<path d="M74 18 112 56 66 102H40L16 78z M34 78l14 14h12l14-14-26-26-20 20z" fill-rule="evenodd"/><path d="M20 108h90v8H20z"/>' };
for (const k in GSVG) A.icons['g' + k] = 'data:image/svg+xml;base64,' + btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><g fill="#fff">${GSVG[k]}</g></svg>`);
const GCAT = [['hand', 'paint', 'nation', 'war', 'dove', 'troops', 'shield', 'fort', 'factory', 'dice'], ['g_atk', 'g_def', 'g_grow', 'g_fast', 'g_heal', 'g_curse'],
  ['g_quake', 'g_volc', 'g_fire', 'g_ice', 'g_dry', 'g_bolt', 'g_bugs', 'meteor', 'tornado', 'wave', 'plague'], ['g_civil', 'g_kill', 'g_bomb', 'g_gas', 'g_crash', 'nuke', 'rebel', 'zombie']];
const GIC = { atk: 'biceps', def: 'checked-shield', grow: 'wheat', fast: 'fast', heal: 'heal', curse: 'skull', quake: 'earth-crack', volc: 'gvolcano', fire: 'fire', ice: 'gsnow', dry: 'sunbeams', bolt: 'bolt', bugs: 'bee', civil: 'crossed-axes', kill: 'sword-brandish', bomb: 'fire-bomb', gas: 'ggas', crash: 'gcrash' };
// Shift + letter: the plain letters were already in use
const GKEY = { Q: 'atk', E: 'def', R: 'grow', F: 'fast', T: 'heal', G: 'curse', Z: 'quake', X: 'volc', C: 'fire', V: 'ice', B: 'dry', N: 'bolt', M: 'bugs', H: 'civil', J: 'kill', K: 'bomb', L: 'gas', O: 'crash' };
for (const L in GKEY) { TOOLS.push(['g_' + GKEY[L], GIC[GKEY[L]], 0, -1]); KEYOF['g_' + GKEY[L]] = '⇧' + L }
const gNm = k => t(k === 'g_bomb' && yearOf() < 1915 ? 'g_bomb0' : k === 'g_gas' && yearOf() < 1900 ? 'g_gas0' : k);
const isGod = () => S.on && S.mode === 'god';

/* ───────── B BLESSINGS: whole country, 90 seconds ───────── */
const BF = ['atk', 'def', 'grow', 'fast', 'curse', 'crash'], bon = (c, k) => S.bf && S.bf[c * 8 + k] > S.t;
let bAtk = c => (bon(c, 0) ? 1.6 : 1) * (bon(c, 4) ? .6 : 1), bDef = c => (bon(c, 1) ? 1.7 : 1) * (bon(c, 4) ? .65 : 1), bGrow = c => (bon(c, 2) ? 2.5 : 1) * (bon(c, 4) ? .35 : 1) * (bon(c, 5) ? .05 : 1), bFast = c => bon(c, 3) ? 1.9 : 1;
const landsOf = c => { const l = []; for (let i = 0; i < N; i++) if (S.own[i] === c) l.push(i); return l };
const sitesIn = (px, py, r) => { const l = []; for (let i = 0; i < N; i++) if (Math.hypot(P[i].x - px, P[i].y - py) < r) l.push(i); return l };
const evq = [], swarm = [], crk = [], zap = [], air = []; let zT = 0;
let gPow = () => 1, gRad = () => 1, gLast = s => s;   // changed by the rules in rule.js: force, size, how long blessings stay
const later = (s, f) => evq.push({ t: S.t + s, f });
const burnAt = (i, s = 9) => { if (S.brn[i] + 25 < S.t) S.brn[i] = S.t + s };
const hitS = (i, m) => { S.tr[i] *= gPow() === 1 ? m : Math.pow(m, gPow()); if (FR) F.weak[i] = S.t + 4 };
{ const n0 = newGame; newGame = (...a) => { n0(...a); S.bf = new Float32Array(K * 8); S.zn = []; S.brn = new Float32Array(N).fill(-99); evq.length = swarm.length = crk.length = zap.length = air.length = 0 } }

/* ───────── C BRUSH ───────── */
const BRR = [5, 28, 62, 110, 190]; let bLast = null, whole = false;   // radius on the screen, so zooming also changes it
const bsz = () => clamp(store.bs ?? 1, 0, 5);
fx.addEventListener('pointerdown', () => { bLast = null }, true);
function setBrush(n) { store.bs = clamp(n, 0, 5); saveStore(); sfx('click', .35); if (tool !== 'paint') setTool('paint'); else uiTools() }
function erase() { if (tool !== 'paint') setTool('paint'); sel = TRI; hint(t('gbr')[2], 1); sfx('click', .4); uiTools() }
const paintP = j => { if (j < 0 || S.own[j] === sel) return; S.tr[j] = Math.max(S.tr[j], CAP[j] * (sel === TRI ? .35 : .5)); capture(j, sel, P[j].x, P[j].y, true) };
function dab(px, py) {
  const r = BRR[Math.min(4, bsz())] / cam.z;
  if (FR) { const q = Math.max(.8, r / CEL), a = px / CEL, b = py / CEL; for (let y = Math.max(0, Math.ceil(b - q)); y <= Math.min(FH - 1, b + q); y++) for (let e = Math.max(0, Math.ceil(a - q)); e <= Math.min(FW - 1, a + q); e++) if (Math.hypot(e - a, y - b) <= q) setCell(y * FW + e, sel); return }
  if (!bsz()) { paintP(near(px, py)); return }
  const s = new Set(), g = Math.max(5, r / 11); for (let y = -r; y <= r; y += g) for (let e = -r; e <= r; e += g) if (e * e + y * y <= r * r) { const X = px + e | 0, Y = py + y | 0; if (X >= 0 && Y >= 0 && X < M.w && Y < M.h) { const i = idData[Y * M.w + X] - 1; if (i >= 0) s.add(i) } } for (const i of s) paintP(i)
}
brush = (px, py) => {                // fast strokes are filled in between, no gaps
  if (sel < 0) return; if (bsz() === 5) { if (bLast) return; bLast = [px, py]; const o = FR ? ownerAt(px, py) : (i => i < 0 ? -1 : S.own[i])(near(px, py)); if (o < 0 || o === sel) return; if (FR) { for (let c = 0; c < FN; c++) if (F.own[c] === o + 1) setCell(c, sel) } else for (const i of landsOf(o)) paintP(i); sfx('gong', .35); return }
  const q = bLast || [px, py], n = Math.min(40, Math.ceil(Math.hypot(px - q[0], py - q[1]) / Math.max(4, BRR[bsz()] / cam.z * .6))) || 1; for (let k = 1; k <= n; k++) dab(q[0] + (px - q[0]) * k / n, q[1] + (py - q[1]) * k / n); bLast = [px, py]; sfx('cap1', .25, rnd(.9, 1.3), .08)
};
{ const u0 = useTool; useTool = (i, first) => { if (isGod() && tool === 'paint' && sel >= 0 && !(first && keyShift) && ptr) { brush(...world({ clientX: ptr.x, clientY: ptr.y })); return } const s = sel; u0(i, first); if (tool === 'paint' && s !== sel) uiTools() } }

/* ───────── D DISASTERS ───────── */
const ZN = { ice: [240, 20, .05], dry: [250, 40, .035], gas: [115, 15, .13], volc: [150, 14, .03] };   // radius, seconds, share of troops lost per second
const zone = (k, i) => { const z = ZN[k]; S.zn.push({ k, x: P[i].x, y: P[i].y, r: z[0] * gRad(), t0: S.t, end: S.t + z[1] }) };
function boomAt(i, m) { const p = P[i]; hitS(i, m); if (Math.random() < .5) S.bl[i] = 0; fireball(p.x, p.y, 12, 46, 16); rings.push({ x: p.x, y: p.y, u: 0, r: 60, c: '#ffd9a0' }); scars.push({ x: p.x, y: p.y, t: 14, r: Math.min(20, p.r) }); sfx('boom', .4, rnd(.9, 1.3), .08, p) }
function gcast(k, i) {               // returns false when nothing can happen here
  const p = P[i], c = S.own[i], b = BF.indexOf(k);
  if ((b >= 0 || k === 'heal' || k === 'civil' || k === 'kill') && c >= REB) { hint(t('tribe')); return false }
  const say = () => banner(gNm('g_' + k) + ' · ' + nm(c), c), glow = (col, n = 14) => { for (const j of landsOf(c).slice(0, 60)) burst(P[j].x, P[j].y, col, n / 3 | 0); rings.push({ x: p.x, y: p.y, u: 0, r: 130, c: col }) };
  if (b >= 0 && k !== 'crash') { S.bf[c * 8 + b] = S.t + gLast(90); if (k === 'curse') { glow('#b56cff'); sfx('plague', .6, .8) } else { S.bf[c * 8 + 4] = 0; glow(['#ff7a5a', '#9fd8ff', '#ffe08a', '#a8f0a0'][b]); sfx('magic', .6) } say() }
  else if (k === 'heal') { S.bf[c * 8 + 4] = S.bf[c * 8 + 5] = S.stun[c] = 0; for (const j of landsOf(c)) { S.pl[j] = Math.min(0, S.pl[j]); S.rad[j] = 0; S.brn[j] = -99; S.tr[j] = Math.max(S.tr[j] * 1.3, CAP[j] * (FR ? 0 : .5)) } S.zn = S.zn.filter(z => { const q = near(z.x, z.y); return q < 0 || S.own[q] !== c }); glow('#a8f0a0'); sfx('magic', .7, 1.2); say() }
  else if (k === 'quake') { const l = sitesIn(p.x, p.y, 190 * gRad()); shake(24); sfx('far', .9, .6); sfx('boom', .6, .6); for (const s of [.7, 1.5]) later(s, () => { shake(14); sfx('far', .5, .7) }); for (const j of l) { hitS(j, Math.hypot(P[j].x - p.x, P[j].y - p.y) < 90 * gRad() ? .35 : .6); if (Math.random() < .65) S.bl[j] = 0; for (let n = 0; n < 3; n++) smoke.push({ x: P[j].x + rnd(-12, 12), y: P[j].y, vx: rnd(-9, 9), vy: rnd(-12, -3), t: rnd(1, 2), r: rnd(6, 12), w: 1 }) } for (let a = 0; a < 7; a++) { const q = [[p.x, p.y]]; let d = a * .9 + rnd(.5); for (let n = 0; n < 8; n++) { d += rnd(-.55, .55); const v = q[q.length - 1]; q.push([v[0] + Math.cos(d) * 22, v[1] + Math.sin(d) * 18]) } crk.push({ q, t: 16 }) } }
  else if (k === 'volc') { zone(k, i); hitS(i, .2); S.bl[i] = 0; burnAt(i, 14); shake(18); sfx('nuke', .7, .8); fireball(p.x, p.y, 50, 90, 26); boomRing(p.x, p.y, 14) }
  else if (k === 'fire') { S.brn[i] = S.t + 10; for (const q of LINK[i]) if (!q.sea && Math.random() < .4) burnAt(q.q); fireball(p.x, p.y, 20, 40, 18); sfx('boom', .3, 1.4) }
  else if (k === 'ice' || k === 'dry') { zone(k, i); sfx('wind', .7, k === 'ice' ? .8 : 1.2) }
  else if (k === 'gas') { zone(k, i); sfx('plague', .7, .7) }
  else if (k === 'bolt') { const l = sitesIn(p.x, p.y, 170 * gRad()).sort(() => rnd(1) - .5).slice(0, 6 * gRad()); if (!l.includes(i)) l.unshift(i); l.forEach((j, n) => later(n * .28, () => { const q = P[j]; hitS(j, .45); if (Math.random() < .45) burnAt(j); let X = q.x + rnd(-40, 40), Y = q.y - 260; const s = [[X, Y]]; for (let m = 1; m < 9; m++) s.push([X + (q.x - X) * m / 9 + rnd(-16, 16), Y + 260 * m / 9]); s.push([q.x, q.y]); zap.push({ q: s, t: .32 }); flashes.push({ x: q.x, y: q.y, t: .3 }); shake(5); sfx('boom', .5, rnd(1.1, 1.5), .05, q) })) }
  else if (k === 'bugs') { swarm.push({ x: p.x, y: p.y, to: i, from: i, n: 16 }); sfx('wind', .5, 1.6) }
  else if (k === 'civil') return civil(c);
  else if (k === 'kill') { S.stun[c] = S.t + 30; const l = landsOf(c); for (const j of l) S.tr[j] *= .75; for (let d = 0; d < REB; d++) if (isAl(c, d) && Math.random() < .5) setAl(c, d, 0); if (l.length > 3) rebellion(pick(l.filter(j => j !== S.cap[c])), 2, true); sfx('betray', .8); shake(5); const q = P[S.cap[c]] || p; burst(q.x, q.y, '#ff5a3c', 24); floatTxt(q.x, q.y, '♛ ✕', '#ff9a80'); say() }
  else if (k === 'bomb') { const a = rnd(6.28), dx = Math.cos(a), dy = Math.sin(a), pr = j => (P[j].x - p.x) * dx + (P[j].y - p.y) * dy, l = sitesIn(p.x, p.y, 175 * gRad()).sort((u, v) => pr(u) - pr(v)).slice(0, 10 * gRad()), jet = yearOf() >= 1915; sfx('horn', .4, .8); if (jet) for (const s of [-1, 0, 1]) air.push({ x: p.x - dx * 420 - dy * s * 46 - dx * Math.abs(s) * 30, y: p.y - dy * 420 + dx * s * 46 - dy * Math.abs(s) * 30, dx, dy, t: 0 }); l.forEach(j => later((pr(j) + 420) / 300, () => { if (jet) boomAt(j, .4); else { volley({ x: P[j].x - dx * 90, y: P[j].y - dy * 90 }, P[j], 12, 'fire'); hitS(j, .6); burnAt(j); sfx('arrow', .5, 1, .1, P[j]) } })) }
  else if (k === 'crash') { S.bf[c * 8 + 5] = S.t + gLast(60); for (const j of landsOf(c)) { S.tr[j] *= .8; if (S.bl[j] === 2 && Math.random() < .6) S.bl[j] = FR ? 1 : 0; floatTxt(P[j].x, P[j].y, '💸', '#fff') } sfx('defeat', .4); say() }
  return true
}
function civil(c) {                  // the half that lies far from the capital becomes a new country and fights the old one
  const l = landsOf(c), k = S.cap[c]; if (l.length < 2 || k < 0) { hint(t('g_civil') + ': ' + t('weak')); return false } let f = l[0], fd = -1; for (const j of l) { const d = Math.hypot(P[j].x - P[k].x, P[j].y - P[k].y); if (d > fd) { fd = d; f = j } }
  const h = l.filter(j => j !== k).sort((a, b) => Math.hypot(P[a].x - P[f].x, P[a].y - P[f].y) - Math.hypot(P[b].x - P[f].x, P[b].y - P[f].y)).slice(0, Math.max(1, l.length >> 1)); let o = freeSlot(); if (o < 0) o = REB; else slotSet(o, { n: (t('nreb') + ' ' + nm(c)).slice(0, 26), c: pick(COLS.filter(q => q !== C[c].col)), e: 'e' + (1 + rnd(8) | 0) });
  const pool = FR ? F.pool[c] * .5 : 0; if (o < REB) { S.alive[o] = true; S.cap[o] = f; for (let d = 0; d < K; d++) S.al[o * K + d] = S.al[d * K + o] = S.war[o * K + d] = S.war[d * K + o] = S.tru[o * K + d] = S.tru[d * K + o] = 0 } for (const j of h) { capture(j, o, P[f].x, P[f].y, true); burst(P[j].x, P[j].y, '#ff5a3c', 8) } if (FR) { F.pool[c] *= .5; F.pool[o] = Math.max(F.pool[o], pool) }
  if (o < REB) declare(o, c, 300, true); banner(t('g_civil') + ' · ' + nm(c), c); sfx('rebel', .8); sfx('horn', .4); shake(6); return true
}
{ const n0 = newTool; newTool = i => tool.startsWith('g_') ? gcast(tool.slice(2), i) : n0(i) }

/* ───────── E CLOCK ───────── */
function godTick(dt) {
  if (!S.zn) return; for (let k = 0; k < evq.length; k++) if (evq[k].t <= S.t) { const e = evq.splice(k--, 1)[0]; e.f() }
  for (let k = swarm.length - 1; k >= 0; k--) { const w = swarm[k], q = P[w.to], d = Math.hypot(q.x - w.x, q.y - w.y), v = dt * 62; if (d <= v) { w.x = q.x; w.y = q.y; hitS(w.to, .55); if (S.bl[w.to] === 2 && Math.random() < .4) S.bl[w.to] = FR ? 1 : 0; if (--w.n <= 0) { swarm.splice(k, 1); continue } const l = LINK[w.to].filter(e => !e.sea && e.q !== w.from); w.from = w.to; if (l.length) w.to = pick(l).q; else w.n = Math.min(w.n, 1) } else { w.x += (q.x - w.x) * v / d; w.y += (q.y - w.y) * v / d } }
  if ((zT += dt) < .5) return; const h = zT; zT = 0; S.zn = S.zn.filter(z => z.end > S.t);
  for (const z of S.zn) { const l = sitesIn(z.x, z.y, z.r); for (const j of l) hitS(j, 1 - ZN[z.k][2] * h); if (z.k === 'volc' && l.length && Math.random() < .75) { const j = pick(l), p = P[j]; hitS(j, .6); if (Math.random() < .5) burnAt(j); fireball(p.x, p.y, 10, 40, 15); fireball(z.x, z.y - 10, 14, 60, 18); sfx('boom', .25, rnd(1, 1.4), .1, p) } if (z.k === 'dry' && l.length && Math.random() < .06) burnAt(pick(l), 6) }
  for (let i = 0; i < N; i++) if (S.brn[i] > S.t) { hitS(i, 1 - .11 * h); if (S.bl[i] && Math.random() < .06) S.bl[i] = 0; if (Math.random() < .2 * h) { const l = LINK[i].filter(q => !q.sea); if (l.length) burnAt(pick(l).q) } }
}
{ const s0 = step; step = dt => { s0(dt); if (S.on && !S.pick) godTick(dt) } }

/* ───────── F DRAWING ───────── */
const ZC = { ice: '225,240,255', dry: '226,160,60', gas: '130,190,40', volc: '60,40,40' };
const path = (q, w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); q.forEach(([a, b], i) => i ? x.lineTo(sx(a), sy(b)) : x.moveTo(sx(a), sy(b))); x.stroke() };
function godDraw(dt) {
  const z = cam.z; for (let k = crk.length - 1; k >= 0; k--) { const e = crk[k]; if ((e.t -= dt) <= 0) { crk.splice(k, 1); continue } x.globalAlpha = Math.min(1, e.t / 4); path(e.q, 5 * z + 1, 'rgba(20,10,6,.85)'); path(e.q, 1.6 * z, '#c4622c') } x.globalAlpha = 1;
  for (const e of S.zn) { const a = Math.min(1, (S.t - e.t0) / 1.2 + .15, (e.end - S.t) / 3), r = e.r * 1.15 * z, X = sx(e.x), Y = sy(e.y); if (X + r < 0 || Y + r < 0 || X - r > W || Y - r > H) continue; x.globalAlpha = Math.max(0, a); zoneDraw(e, X, Y, r);
    if (e.k === 'ice') { x.fillStyle = '#fff'; for (let j = 0; j < 90; j++) { const u = (j * 97.13 + clock * (70 + j % 5 * 18)) % 400 / 200 - 1, v = (j * 57.7 + clock * (90 + j % 7 * 12)) % 400 / 200 - 1; if (u * u + v * v < 1) { const s = 1.2 + j % 3 * .8; x.fillRect(X + u * r * .85, Y + v * r * .85, s, s) } } }
    if (e.k === 'gas' && Math.random() < .35) smoke.push({ x: e.x + rnd(-80, 80), y: e.y + rnd(-60, 60), vx: rnd(-8, 8), vy: rnd(-6, 2), t: 1.6, r: rnd(8, 16), w: 1 });
    if (e.k === 'volc') { const s = 96 * Math.max(.6, z); x.drawImage(volcano(), X - s / 2, Y - s * .55, s, s * .75); if (S.speed) { smoke.push({ x: e.x + rnd(-6, 6), y: e.y - 18, vx: rnd(-14, 22), vy: rnd(-46, -26), t: rnd(1.4, 2.6), r: rnd(9, 18), hot: 1 }); if (Math.random() < .5) fire.push({ x: e.x, y: e.y - 16, vx: rnd(-60, 60), vy: rnd(-110, -50), t: rnd(.4, .9), r: rnd(6, 12) }) } }
    x.globalAlpha = 1 }
  if (S.speed) for (let i = 0; i < N; i++) if (S.brn[i] > S.t && vis(P[i].x, P[i].y) && Math.random() < .5 && fire.length < 420) { const p = P[i], a = rnd(6.28), d = rnd(p.r * .8); fire.push({ x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d * .7, vx: rnd(-4, 4), vy: rnd(-26, -10), t: rnd(.4, .9), r: rnd(6, 13) }); if (Math.random() < .2) smoke.push({ x: p.x, y: p.y - 8, vx: 6, vy: -16, t: 1.4, r: 7, hot: 1 }) }
  for (const w of swarm) { x.fillStyle = '#2c2410'; const X = sx(w.x), Y = sy(w.y), g = Math.max(.6, z); for (let j = 0; j < 90; j++) { const a = j * 2.4 + clock * (1 + j % 4 * .5), r = (6 + j * .5 + Math.sin(clock * 5 + j) * 5) * g; x.fillRect(X + Math.cos(a) * r, Y + Math.sin(a) * r * .6 - 8 * g, 2.6 * g, 1.7 * g) } }
  x.lineJoin = 'round'; for (let k = zap.length - 1; k >= 0; k--) { const e = zap[k]; if ((e.t -= dt) <= 0) { zap.splice(k, 1); continue } x.globalAlpha = Math.min(1, e.t * 5); path(e.q, 9, 'rgba(140,190,255,.5)'); path(e.q, 3, '#fff') } x.globalAlpha = 1;
  for (let k = air.length - 1; k >= 0; k--) { const e = air[k]; e.t += dt * S.speed; if (e.t > 3) { air.splice(k, 1); continue } const X = sx(e.x + e.dx * e.t * 300), Y = sy(e.y + e.dy * e.t * 300), s = 44 * clamp(z, .6, 1.4); x.save(); x.translate(X, Y); x.rotate(Math.atan2(e.dy, e.dx)); x.fillStyle = 'rgba(0,0,0,.28)'; plane(s, 8); x.fillStyle = '#dfe5ea'; plane(s, 0); x.restore() }
  for (let c = 0; c < REB; c++) { if (!S.alive[c] || S.cap[c] < 0) continue; const l = BF.filter((_, k) => bon(c, k)); if (S.stun[c] > S.t) l.push('kill'); if (!l.length) continue; const p = P[S.cap[c]], s = 22, X = sx(p.x) - l.length * (s + 3) / 2, Y = sy(p.y) - 52 * clamp(z, .6, 1.4); l.forEach((k, j) => { x.fillStyle = k === 'curse' || k === 'crash' || k === 'kill' ? 'rgba(120,30,70,.9)' : 'rgba(30,110,70,.9)'; rr(x, X + j * (s + 3), Y, s, s, 6); x.drawImage(IMG[GIC[k]], X + j * (s + 3) + 3, Y + 3, s - 6, s - 6) }) }
  if (isGod() && tool === 'paint' && sel >= 0 && ptr && !ptr.touch && bsz() < 5 && !open('#modal')) { x.lineWidth = 4; x.strokeStyle = 'rgba(0,0,0,.6)'; x.beginPath(); x.arc(ptr.x, ptr.y, BRR[bsz()], 0, 7); x.stroke(); x.lineWidth = 2; x.strokeStyle = sel === TRI ? '#fff' : C[sel].col; x.stroke() }
}
function plane(s, d) { x.beginPath(); x.moveTo(s * .5, d); x.lineTo(s * .1, d - s * .07); x.lineTo(-s * .12, d - s * .5); x.lineTo(-s * .24, d - s * .5); x.lineTo(-s * .12, d - s * .07); x.lineTo(-s * .4, d - s * .05); x.lineTo(-s * .5, d - s * .18); x.lineTo(-s * .5, d + s * .18); x.lineTo(-s * .4, d + s * .05); x.lineTo(-s * .12, d + s * .07); x.lineTo(-s * .24, d + s * .5); x.lineTo(-s * .12, d + s * .5); x.lineTo(s * .1, d + s * .07); x.fill() }
{ const p0 = powersTick; powersTick = dt => { if (S.on && S.zn && !replaying) godDraw(dt); p0(dt) } }

/* ───────── G BUTTONS + KEYS ───────── */
let gCat = 0; { const a = document.createElement('div'), b = document.createElement('div'); a.id = 'gcat'; b.id = 'gbr'; $('#tools').before(b, a) }
function setGCat(n) { gCat = n; sfx('click', .35); if (!(store.gk ?? 1)) store.gk = 1; uiTools() }
{ const u0 = uiTools, k0 = uiKeys, t0 = toggleKeys, c0 = castKey, o0 = onKey;
  uiTools = () => {
    u0(); const g = S.mode === 'god'; show('#gcat', g); show('#gbr', g && tool === 'paint'); show('#keyl', !g); show('#ratio', !g || S.me >= 0); if (!g) return;
    const l = GCAT[gCat], bs = [...$('#tools').children], ts = toolList(); $('#tools').replaceChildren(...l.map(k => bs[ts.findIndex(e => e[0] === k)]).filter(Boolean));
    $('#gcat').replaceChildren(...t('gcat').map((s, i) => { const b = document.createElement('button'); b.className = i === gCat ? 'on' : ''; b.innerHTML = `<kbd>${[7, 8, 9, 0, "\\"][i]}</kbd>${s}`; b.onclick = () => setGCat(i); return b }));
    if (tool !== 'paint') return; const q = t('gbr'), b = $('#gbr'); b.innerHTML = `<span class="gs">${sel < 0 ? '❔' : sel === TRI ? `<img src="${A.icons.geraser}" alt="">` : flagImg(sel) || '✊'}${sel < 0 ? '' : sel === TRI ? q[2] : esc(nm(sel))}</span><kbd>[</kbd>` + BRR.map((_, i) => `<button data-n="${i}" class="${i === bsz() ? 'on' : ''}" aria-label="${q[0]} ${i + 1}"><i style="width:${5 + i * 5}px;height:${5 + i * 5}px"></i></button>`).join('') + `<button data-n="5" class="${bsz() === 5 ? 'on' : ''}">${q[1]}</button><kbd>]</kbd><button data-n="e" class="${sel === TRI ? 'on' : ''}"><kbd>⇧P</kbd>${q[2]}</button><button data-n="c">${q[3]}</button>`;
    for (const e of b.querySelectorAll('button')) e.onclick = () => { const n = e.dataset.n; if (n === 'e') erase(); else if (n === 'c') setTool('paint'); else setBrush(+n) }
  };
  toggleKeys = () => { if (S.mode !== 'god' || !S.on) return t0(); store.gk = +!(store.gk ?? 1); saveStore(); sfx('click', .4); uiKeys() };   // god mode shows its tools from the start
  uiKeys = () => { if (S.mode !== 'god' || !S.on) return k0(); const k = store.keys; store.keys = store.gk ?? 1; k0(); store.keys = k };
  castKey = k => { if (k === 'dice' && S.mode === 'god') { chaos(); return } c0(k) };
  onKey = e => {
    if (isGod() && !replaying && !S.pick && !e.ctrlKey && !e.metaKey && !e.altKey && !open('#modal') && e.target.tagName !== 'INPUT') {
      const c = e.code, n = ['Digit7', 'Digit8', 'Digit9', 'Digit0'].indexOf(c); if (n >= 0) { if (!e.repeat) setGCat(n); return } if (c === 'BracketLeft' || c === 'BracketRight') { setBrush(bsz() + (c === 'BracketLeft' ? -1 : 1)); return }
      if (e.shiftKey && c === 'KeyP') { if (!e.repeat) erase(); return } if (e.shiftKey && c.startsWith('Key') && GKEY[c[3]]) { if (!e.repeat) castKey('g_' + GKEY[c[3]]); return }
    } o0(e) }
}
Object.assign(G, { newGame, step, useTool, setTool, castKey, onKey, uiAll, gcast, brush, erase, setBrush, setGCat, GCAT, GKEY, evq, swarm });
