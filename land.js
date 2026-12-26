'use strict';
/* EMPIRES REDRAWN part 14 — empty land. What no country held at a date is locked (owner NOB); armies may walk across it but never keep it.
   A texts  B long marches  C lonely computer countries  D choice on the era screen  E save */

/* ───────── A TEXTS ───────── */
// name | title | locked | open where a country once stood | click on locked land
const NTX = {
  en: 'Empty land|Empty land|Only real countries’ land|Also where a country once stood|No country held this land then, so nobody can take it',
  th: 'ที่ว่าง|ที่ว่างไร้เจ้าของ|ยึดได้เฉพาะที่มีประเทศจริง|ยึดได้ถ้าเคยมีคนยึดมาก่อน|ยุคนี้ไม่มีประเทศไหนถือที่ตรงนี้ เลยยึดไม่ได้',
  zh: '空地|无主之地|只能占领有国家的土地|曾有国家的土地也可占领|当时没有国家占有这里，无法占领',
  es: 'Tierra vacía|Tierra sin dueño|Solo tierra de países reales|También donde hubo un país|Ningún país tenía esta tierra, nadie puede tomarla',
  pt: 'Terra vazia|Terra sem dono|Só terra de países reais|Também onde já houve um país|Nenhum país tinha esta terra, ninguém pode tomá-la',
  fr: 'Terre vide|Terres sans maître|Seulement les terres des pays réels|Aussi là où un pays a existé|Aucun pays ne tenait cette terre, personne ne peut la prendre',
  de: 'Leeres Land|Land ohne Besitzer|Nur Land echter Staaten|Auch wo einst ein Staat war|Damals gehörte dieses Land keinem Staat, niemand kann es nehmen',
  ru: 'Пустая земля|Ничья земля|Только земли настоящих стран|И там, где раньше была страна|Тогда эта земля была ничьей, её нельзя занять',
  ja: '空き地|持ち主のない土地|実在の国の土地だけ|昔国があった土地も取れる|この時代に国がない土地なので取れません',
  ko: '빈 땅|주인 없는 땅|실제 나라의 땅만|예전에 나라가 있던 땅도|그때 이 땅을 가진 나라가 없어 차지할 수 없습니다',
  id: 'Tanah kosong|Tanah tak bertuan|Hanya tanah negara nyata|Juga bekas tanah negara|Saat itu tak ada negara di sini, jadi tak bisa direbut' };
const nobTx = i => (NTX[lang] || NTX.en).split('|')[i];

/* ───────── B LONG MARCHES over locked land, when there is no border and no sea way ───────── */
const capD = (a, b) => S.cap[a] < 0 || S.cap[b] < 0 ? 1e9 : Math.hypot(P[S.cap[a]].x - P[S.cap[b]].x, P[S.cap[a]].y - P[S.cap[b]].y);
function farFrom(c) { const l = []; for (let d = 0; d < REB; d++) if (d !== c && S.alive[d]) l.push([capD(c, d), d]); return new Set(l.sort((a, b) => a[0] - b[0]).slice(0, 2).filter(e => e[0] < 1e9).map(e => e[1])) }
function dry(a, b, x1, y1) {         // mostly land, and some of it locked
  const L = Math.hypot(x1 - a, y1 - b), n = Math.max(4, L / 14 | 0); let w = 0, z = 0; for (let i = 0; i <= n; i++) { const X = a + (x1 - a) * i / n | 0, Y = b + (y1 - b) * i / n | 0; if (!landData[Y * M.w + X]) w++; else { const o = FR ? ownerAt(X, Y) : (q => q < 0 ? NOB : S.own[q])(idData[Y * M.w + X] - 1); if (o === NOB) z++ } } return w <= n * .2 && z > 0
}
function march(o, k, n) {
  if (!st.n[NOB]) return false; const T = []; let mx = 0, my = 0; for (let r = 0; r < k.h; r++) for (let a = 0; a < k.w; a++) if (k.m[r * k.w + a] === 1) { const c = (k.y0 + r) * FW + k.x0 + a; if (mayTake(o, F.own[c] - 1)) { T.push(c); mx += cX(c); my += cY(c) } } if (!T.length) return false; mx /= T.length; my /= T.length;
  const best = (l, X, Y) => { let b = -1, bd = 1e18; for (const c of l) { const d = (cX(c) - X) ** 2 + (cY(c) - Y) ** 2; if (d < bd) { bd = d; b = c } } return b }, own = []; for (let c = 0; c < FN; c += 3) if (F.own[c] === o + 1) own.push(c); const s = best(own, mx, my); if (s < 0) return false; const e = best(T, cX(s), cY(s)); if (!dry(cX(s), cY(s), cX(e), cY(e))) return false;
  const pts = [[cX(s), cY(s)], [cX(e), cY(e)]], L = Math.max(1, pathLen(pts)); S.arm.push({ o, f: F.pid[s], to: F.pid[e], cell: e, n: n * .85, u: 0, dur: clamp(L / 75, .8, 60) / bFast(o), pts, sea: false, L, seed: rnd(9), mask: k }); return true
}
function trek(o, i, part) {          // maps with provinces: from our nearest province
  if (FR || !st.n[NOB]) return 0; const l = []; for (let j = 0; j < N; j++) if (S.own[j] === o && S.tr[j] * part >= 3) l.push([Math.hypot(P[j].x - P[i].x, P[j].y - P[i].y), j]); l.sort((a, b) => a[0] - b[0]); let sum = 0;
  for (const [L, j] of l.slice(0, 2)) if (dry(P[j].x, P[j].y, P[i].x, P[i].y)) { const n = S.tr[j] * part; S.tr[j] -= n; S.arm.push({ o, f: j, to: i, n: n * .85, u: 0, dur: clamp(L / 75, .8, 60) / bFast(o), pts: [[P[j].x, P[j].y], [P[i].x, P[i].y]], sea: false, L: Math.max(1, L), seed: rnd(9) }); sum += n } return sum
}
{ const c0 = clickProv, t0 = freeTap, a0 = aimSea;
  const lockd = o => { hint(nobTx(4)); sfx('err', .4) }, mine = () => S.on && !replaying && !S.pick && S.me >= 0 && tool === 'hand' && !open('#modal');
  clickProv = (i, first) => {
    if (FR || !mine()) return c0(i, first); const o = S.own[i]; if (o === NOB) { if (first) lockd(); return }
    if (o !== S.me && !isAl(S.me, o) && st.n[NOB] && !LINK[i].some(l => S.own[l.q] === S.me) && !(ports[i] >= 0 && sailSrc(S.me, i).length)) { const go = () => { const n = trek(S.me, i, ratio); if (n) { sfx('send2', .45); rings.push({ x: P[i].x, y: P[i].y, u: 0, r: 44, c: C[S.me].col }) } return n > 0 }; if (atWar(S.me, o)) { if (go()) return true } else if (first && neutral(o)) { warAsk(o, go); return } }
    return c0(i, first) };
  freeTap = (px, py, part = ratio) => { if (mine() && ownerAt(px, py) === NOB) { lockd(); return false } return t0(px, py, part) };
  aimSea = () => { if (S.own[hov] !== NOB) a0() } }

/* ───────── C LONELY COMPUTER COUNTRIES: nobody next door, so they march or sail to the nearest one ───────── */
const alone = c => {                 // no border with anybody it could fight
  if (FR) { for (let d = 0; d <= TRI; d++) if (d !== c && F.adj[c * K + d]) return false; return true }
  for (let i = 0; i < N; i++) if (S.own[i] === c) for (const l of LINK[i]) if (S.own[l.q] !== c && S.own[l.q] !== NOB) return false; return true
};
function farMove(c) {
  if (S.cap[c] < 0 || (FR && (F.pool[c] < F.cap[c] * .55 || F.ord.some(e => e.o === c) || S.arm.some(a => a.o === c))) || !alone(c)) return false;
  const k0 = P[S.cap[c]]; if (!k0) return false; const l = [...farFrom(c)].filter(d => atWar(c, d) && !isAl(c, d) && !(d === S.me && isP() && c !== S.me && (S.t < df().calm || Math.random() > df().hit))); if (!l.length) return false; const d = l[0];
  if (FR) { let b = -1, bd = 1e18; for (let q = 0; q < FN; q += 3) if (F.own[q] === d + 1) { const v = (cX(q) - k0.x) ** 2 + (cY(q) - k0.y) ** 2; if (v < bd) { bd = v; b = q } } if (b < 0) return false; const n = F.pool[c] * .5; return command(c, maskBlob(cX(b), cY(b), clamp(Math.sqrt(n / (dens(d) * 1.6) / Math.PI) * CEL * 1.2, 16, 160)), .5) }
  let i = -1, bv = 1e9; for (let j = 0; j < N; j++) if (S.own[j] === d) { const v = Math.hypot(P[j].x - k0.x, P[j].y - k0.y) * (1 + S.tr[j] / 40); if (v < bv) { bv = v; i = j } } return i >= 0 && trek(c, i, .6) > 0
}
let farT = 0;
{ const s0 = step; step = dt => { s0(dt); if (!S.on || S.pick || !st.n[NOB] || (farT -= dt) > 0) return; farT = 1.5; const l = []; for (let c = 0; c < REB; c++) if (c !== S.me && S.alive[c] && !(gxOn() && S.gx.zz[c]) && alone(c)) l.push(c);
  for (const c of l) if (Math.random() < .5) { if (![...farFrom(c)].some(d => atWar(c, d))) warThink(c, farFrom(c)); else farMove(c) } } }

/* ───────── D CHOICE ON THE ERA SCREEN ───────── */
function setEmp(i) { emp = store.em = i; saveStore(); setEra(eraK); sfx('click', .4); uiEras() }
{ const u0 = uiEras; uiEras = () => { u0(); if (ERA.cus) return; const d = document.createElement('div'); d.className = 'emp'; d.innerHTML = `<b>${nobTx(1)}</b>` + [2, 3].map((q, i) => `<button class="${emp === i ? 'on' : ''}">${nobTx(q)}</button>`).join(''); d.querySelectorAll('button').forEach((b, i) => b.onclick = () => setEmp(i)); $('#eras .eg').before(d) } }

/* ───────── E SAVE ───────── */
{ const s0 = save, l0 = loadSave;
  save = () => { const on = S.on && !replaying; s0(); if (on && store.save) { store.save.em = emp; saveStore() } }; removeEventListener('pagehide', s0); addEventListener('pagehide', save);
  loadSave = () => { emp = store.save ? store.save.em ?? 2 : emp; try { l0() } finally { emp = store.em ?? 0 } } }
Object.assign(G, { step, clickProv, freeTap, uiEras, setEmp, march, trek, farMove, farFrom, NOB });
