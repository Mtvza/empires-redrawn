'use strict';
/* EMPIRES REDRAWN part 5 — eras before the colonial age have no provinces. The land is a fine grid, you draw a loop and your army takes what is inside.
   A grid + shader  B orders  C simulation  D computer players  E fleets  F input  G drawing  H save + replay
   The hidden provinces stay as "sites": important places where a city or a state can be founded. S.own/S.tr of a site are kept in step so all powers work. */
const FREE_UNTIL = 1500, CEL = 4, FW = M.w / CEL | 0, FH = M.h / CEL | 0, FN = FW * FH, DIR4 = [-1, 1, -FW, FW], RW = FW >> 1, RH = FH >> 1;
const F = { own: new Uint8Array(FN), tex: new Uint8Array(FN * 2), pid: new Int16Array(FN).fill(-1), site: new Int16Array(FN).fill(-1), base: {}, cnt: new Float64Array(K), pool: new Float64Array(K), cap: new Float64Array(K), adj: new Uint32Array(K * K), smp: new Int32Array(K * K), ord: [], hot: [], trB: new Float64Array(N), weak: new Float32Array(N), nS: new Int32Array(K), y0: 0, y1: -1, land: 1, CU: 1, tScan: 0, area: 0, sm: null, hist: [], shore: new Int32Array(K) };
let FR = false, coastC = null, coastW = null, cellsOf = null, hovC = -1, lasso = null, oTex = null; const PXY = P.map(p => [p.x, p.y]);
const cellAt = (px, py) => { const a = px / CEL | 0, b = py / CEL | 0; return px < 0 || py < 0 || a >= FW || b >= FH ? -1 : b * FW + a }, cX = c => (c % FW + .5) * CEL, cY = c => ((c / FW | 0) + .5) * CEL;
const ownerAt = (px, py) => { const c = cellAt(px, py); return c < 0 ? -1 : F.own[c] - 1 };
const szTxt = n => FR ? (n / liveN() * 100).toFixed(n / liveN() < .1 ? 1 : 0) + '%' : Math.round(n) + '';

/* ───────── A GRID ───────── */
// brushes and armies stop one cell before the edge of the map: the outermost cells always belong to the owner of the cell next to them
const inC = c => { const a = clamp(c % FW, 1, FW - 2), b = clamp(c / FW | 0, 1, FH - 2); return b * FW + a }, rimC = []; for (let a = 0; a < FW; a++) rimC.push(a, (FH - 1) * FW + a); for (let b = 1; b < FH - 1; b++) rimC.push(b * FW, b * FW + FW - 1);
async function initFree() {
  for (let b = 0; b < FH; b++) for (let a = 0; a < FW; a++) F.pid[b * FW + a] = idData[(b * CEL + 2) * M.w + a * CEL + 2] - 1;
  const n = new Int32Array(N + 1); for (const i of F.pid) if (i >= 0) n[i + 1]++; for (let i = 0; i < N; i++) n[i + 1] += n[i]; const at = n.slice(), l = new Int32Array(n[N]); for (let c = 0; c < FN; c++) if (F.pid[c] >= 0) l[at[F.pid[c]]++] = c; cellsOf = i => l.subarray(n[i], n[i + 1]); F.land = n[N]; F.CU = F.land / N;
  const C1 = [], W1 = []; for (let c = 0; c < FN; c++) if (F.pid[c] >= 0) { const a = c % FW >> 1, b = (c / FW | 0) >> 1; let w = -1; for (const [p, q] of [[0, 0], ...NB]) { const e = (b + q) * GW + a + p; if (a + p >= 0 && a + p < GW && e >= 0 && e < GW * GH && SEAOK[e]) { w = e; break } } if (w >= 0) { C1.push(c); W1.push(w) } } coastC = Int32Array.from(C1); coastW = Int32Array.from(W1);
  const cv = cvs(FW, FH), g = cv.getContext('2d', { willReadFrequently: true });
  for (let k = 0; k < A.eras.length; k++) { const e = A.eras[k]; if (!e.g) continue; g.clearRect(0, 0, FW, FH); g.drawImage(await loadImg(e.g), 0, 0); const d = g.getImageData(0, 0, FW, FH).data, o = new Uint8Array(FN); for (let c = 0; c < FN; c++) if (F.pid[c] >= 0) o[c] = d[c * 4] || TRI + 1; const st_ = new Set(e.site.map(s => cellAt(s[0], s[1]))); for (const c of rimC) { const q = inC(c); if (o[c] && !st_.has(c)) o[c] = o[q] } F.base[k] = o }
}
function freeGL() { oTex = gl.createTexture(); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, oTex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, FW, FH, 0, gl.RG, gl.UNSIGNED_BYTE, F.tex); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); gl.uniform1i(U.uO, 6) }
let upT = 0; function freeUpload(dt) {
  for (let c = 0; c < K; c++) { const a = (N + 1) * 16 + c * 4, q = C[c].rgb; DT[a] = q[0]; DT[a + 1] = q[1]; DT[a + 2] = q[2]; DT[a + 3] = c } if (!FR || (upT -= dt) > 0) return; upT = .05;
  const h = F.hot; let n = 0; for (const c of h) { const v = F.tex[c * 2 + 1]; if (v > 14) { F.tex[c * 2 + 1] = v - 14; h[n++] = c } else F.tex[c * 2 + 1] = 0; mark(c) } h.length = n;
  if (F.y1 < F.y0) return; gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, oTex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, F.y0, FW, F.y1 - F.y0 + 1, gl.RG, gl.UNSIGNED_BYTE, F.tex, F.y0 * FW * 2); F.y0 = FH; F.y1 = -1
}
const mark = c => { const y = c / FW | 0; if (y < F.y0) F.y0 = y; if (y > F.y1) F.y1 = y };
function putAll(o) { for (let c = 0; c < FN; c++) { F.own[c] = o[c]; F.tex[c * 2] = o[c]; F.tex[c * 2 + 1] = 0 } F.hot.length = 0; F.y0 = 0; F.y1 = FH - 1; F.cnt.fill(0); for (let c = 0; c < FN; c++) if (o[c]) F.cnt[o[c] - 1]++ }
let everF = null; function baseOf(k) {  // the start borders with the empty land locked
  const b = F.base[k]; if (ERA.cus || emp === 2) return b; if (!everF) { everF = new Uint8Array(FN); for (const q in F.base) if (!A.eras[q].cus) for (let c = 0; c < FN; c++) if (F.base[q][c] && F.base[q][c] <= TRI) everF[c] = 1 }
  const o = b.slice(); for (let c = 0; c < FN; c++) if (o[c] === TRI + 1 && !(emp === 1 && everF[c])) o[c] = NOB + 1; return o
}
function setFree(k) {                // called by setEra: true borders and the real places of the cities
  FR = !!A.eras[k].g; const s = A.eras[k].site; F.site.fill(-1); P.forEach((p, i) => { p.x = FR ? s[i][0] : PXY[i][0]; p.y = FR ? s[i][1] : PXY[i][1] }); document.body.classList.toggle('free', FR); lasso = null; F.ord.length = 0;
  if (!FR) return; P.forEach((p, i) => { F.site[cellAt(p.x, p.y)] = i }); putAll(baseOf(k))
}
function setCell(c, o) {
  const d = F.own[c] - 1; if (d === o || d < 0) return; F.own[c] = F.tex[c * 2] = o + 1; F.cnt[d]--; F.cnt[o]++; if (F.hot.length < 30000) { if (!F.tex[c * 2 + 1]) F.hot.push(c); F.tex[c * 2 + 1] = 255 } mark(c); const i = F.site[c]; if (i >= 0) siteTo(i, o, d);
  const a = c % FW, b = c / FW | 0; if (a === 1) setCell(c - 1, o); else if (a === FW - 2) setCell(c + 1, o); if (b === 1) setCell(c - FW, o); else if (b === FH - 2) setCell(c + FW, o)
}
function freeStats() { st.tr.fill(0); F.nS.fill(0); for (let i = 0; i < N; i++) F.nS[S.own[i]]++; for (let c = 0; c < K; c++) { st.n[c] = F.cnt[c] / F.CU; st.area[c] = F.cnt[c] * CEL * CEL * M.km * M.km; st.tr[c] = c >= TRI ? 0 : F.pool[c] } for (const o of F.ord) st.tr[o.o] += o.n; for (const a of S.arm) st.tr[a.o] += a.n }
function syncTr() { for (let i = 0; i < N; i++) { const o = S.own[i]; S.tr[i] = F.trB[i] = o >= TRI ? 10 : F.pool[o] / Math.max(1, F.nS[o]) } }
function pullTr() { for (let i = 0; i < N; i++) { const e = S.tr[i] - F.trB[i], o = S.own[i]; if (Math.abs(e) < .01) continue; if (o < TRI) F.pool[o] = Math.max(0, F.pool[o] + e); if (S.tr[i] < F.trB[i] * .62) F.weak[i] = S.t + 16 } }   // powers hit S.tr of a site: pass it on to the country and leave the place weak for a while
function freeStart() {
  F.ord.length = 0; F.weak.fill(0); F.area = 0; F.hist = []; F.tH = 0; F.tScan = 0; if (S.mode !== 'load') putAll(baseOf(eraK)); S.bl.fill(0); for (let c = 0; c < REB; c++) if (S.cap[c] >= 0 && S.alive[c]) S.bl[S.cap[c]] = 1;
  F.pool.fill(0); freeStats(); fcaps(); for (let c = 0; c < REB; c++) if (S.alive[c]) F.pool[c] = F.cap[c] * (c === S.me ? .85 : rnd(.5, .7)); freeStats(); syncTr(); fscan()
}
function fcaps() { const b = new Float32Array(K); for (let i = 0; i < N; i++) if (S.bl[i]) b[S.own[i]] += S.bl[i] === 2 ? 45 : 24; for (let c = 0; c < K; c++) F.cap[c] = F.cnt[c] ? 40 + 4 * Math.pow(F.cnt[c] / 100, .8) + b[c] : 0 }
function fscan() {                   // who touches whom, with a random border spot for each pair, and where names go
  F.adj.fill(0); const o = F.own, X = new Float64Array(K), Y = new Float64Array(K), n = new Float64Array(K), pair = (a, b, cb) => { if (a === NOB || b === NOB) return; const k = a * K + b; if (Math.random() * ++F.adj[k] < 1) F.smp[k] = cb };
  for (let y = 1; y < FH - 2; y += 2) for (let c = y * FW, e = c + FW - 2; c < e; c += 2) { const a = o[c]; if (!a) continue; X[a - 1] += c % FW; Y[a - 1] += y; n[a - 1]++; const r = o[c + 2], d = o[c + 2 * FW]; if (r && r !== a) { pair(a - 1, r - 1, c + 2); pair(r - 1, a - 1, c) } if (d && d !== a) { pair(a - 1, d - 1, c + 2 * FW); pair(d - 1, a - 1, c) } }
  const bd = new Float64Array(K).fill(1e9), bc = new Int32Array(K); for (let y = 2; y < FH; y += 5) for (let a = 2; a < FW; a += 5) { const c = y * FW + a, q = o[c] - 1; if (q < 0) continue; const m = Math.abs(a - X[q] / n[q]) + Math.abs(y - Y[q] / n[q]); if (m < bd[q]) { bd[q] = m; bc[q] = c } }
  F.lab = { bd, bc, n }; const sn = new Int32Array(K); for (let j = 0; j < coastC.length; j += 7) { const q = o[coastC[j]] - 1; if (Math.random() * ++sn[q] < 1) F.shore[q] = j }
}
function freeLabels() { if (!F.lab || !S.on) fscan(); for (let c = 0; c < REB; c++) { const L = LB[c]; if (F.lab.bd[c] > 1e8) { LB[c] = null; continue } const X = cX(F.lab.bc[c]), Y = cY(F.lab.bc[c]); LB[c] = { a: F.cnt[c] * 16 * M.km * M.km, X, Y, x: L ? L.x : X, y: L ? L.y : Y } } }

/* ───────── B ORDERS ───────── */
const blankMask = (x0, y0, x1, y1) => { x0 = clamp(x0 | 0, 1, FW - 2); y0 = clamp(y0 | 0, 1, FH - 2); x1 = clamp(x1 | 0, x0, FW - 2); y1 = clamp(y1 | 0, y0, FH - 2); return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, m: new Uint8Array((x1 - x0 + 1) * (y1 - y0 + 1)) } };
const mi = (k, c) => { const a = c % FW - k.x0, b = (c / FW | 0) - k.y0; return a < 0 || b < 0 || a >= k.w || b >= k.h ? -1 : b * k.w + a };
function maskPoly(q) {               // all cells inside a closed line (map coordinates)
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const v = q.map(e => [e[0] / CEL, e[1] / CEL]); for (const [x1, y1] of v) { a = Math.min(a, x1); b = Math.min(b, y1); c = Math.max(c, x1); d = Math.max(d, y1) } const k = blankMask(a, b, c, d);
  for (let r = 0; r < k.h; r++) { const y = k.y0 + r + .5, xs = []; for (let i = 0; i < v.length; i++) { const p = v[i], s = v[(i + 1) % v.length]; if (p[1] <= y !== s[1] <= y) xs.push([p[0] + (y - p[1]) / (s[1] - p[1]) * (s[0] - p[0]), s[1] > p[1] ? 1 : -1]) } xs.sort((e, f) => e[0] - f[0]); let w = 0; for (let i = 0; i < xs.length - 1; i++) { w += xs[i][1]; if (w) for (let e = Math.max(0, Math.ceil(xs[i][0] - .5) - k.x0), z = Math.min(k.w - 1, Math.floor(xs[i + 1][0] - .5) - k.x0); e <= z; e++) k.m[r * k.w + e] = 1 } }
  return k
}
function maskBlob(px, py, r) { const q = [], s = rnd(9); for (let i = 0; i < 26; i++) { const a = i * 6.2832 / 26, e = r * (1 + .16 * Math.sin(a * 3 + s) + .1 * Math.sin(a * 5 + s * 2)); q.push([px + Math.cos(a) * e, py + Math.sin(a) * e]) } const k = maskPoly(q); k.q = q; return k }
const mayTake = (o, d) => d >= 0 && d !== o && atWar(o, d) && !(o < REB && d < REB && isAl(o, d));   // free land or an enemy at war
const dens = d => d === TRI ? .0115 * (1 + wild * .5) : Math.max(.0095, F.pool[d] / Math.max(1, F.cnt[d]));
const floc = (i, by, d) => (d === TRI ? P[i].m ? 1.35 : 1 : defMul(i, by, d)) * (S.bl[i] === 2 ? 1.5 : 1) * (F.weak[i] > S.t ? .45 : 1);
const hubs = o => { const h = []; for (let i = 0; i < N; i++) if (S.own[i] === o && (S.cap[o] === i || S.bl[i] === 2)) h.push(P[i]); return h };
const farMul = (h, i) => { if (!h.length) return 1; let d = 1e9; for (const q of h) d = Math.min(d, Math.hypot(q.x - P[i].x, q.y - P[i].y)); return 1 + clamp((d - 550) / 550, 0, 2.5) };   // far from the capital and from every state an attack costs more
function needFor(o, k) { const hb = hubs(o); let s = 0; const ds = new Float64Array(K).fill(-1), lc = new Map(); for (let r = 0; r < k.h; r++) for (let a = r & 1; a < k.w; a += 2) if (k.m[r * k.w + a]) { const c = (k.y0 + r) * FW + k.x0 + a, d = F.own[c] - 1; if (!mayTake(o, d)) continue; if (ds[d] < 0) ds[d] = dens(d); const key = F.pid[c] * K + d; let l = lc.get(key); if (l === undefined) lc.set(key, l = floc(F.pid[c], o, d) * farMul(hb, F.pid[c])); s += ds[d] * l } return s * 2 / atkMul(o, false) }
function order(o, k, n, land = -1) { // starts where the loop touches our land, or at a landing cell
  const fr = []; for (let r = 0; r < k.h; r++) for (let a = 0; a < k.w; a++) if (k.m[r * k.w + a] === 1) { const c = (k.y0 + r) * FW + k.x0 + a; if (!mayTake(o, F.own[c] - 1)) continue; if (c === land || DIR4.some(e => F.own[c + e] === o + 1)) { k.m[r * k.w + a] = 2; fr.push(c) } }
  if (!fr.length) return null; const e = { o, k, n, n0: n, fr, acc: 0, t: 0, heads: [], q: k.q, won: 0, sea: land >= 0 }; F.ord.push(e); return e
}
function foes(o, k) { const s = new Set(); for (let r = 0; r < k.h; r += 2) for (let a = 0; a < k.w; a += 2) if (k.m[r * k.w + a]) { const d = F.own[(k.y0 + r) * FW + k.x0 + a] - 1; if (d < REB && mayTake(o, d)) s.add(d) } return s }
function warOn(o, s) { for (const d of s) { S.tru[o * K + d] = S.tru[d * K + o] = 0; if (!atWar(o, d)) declare(o, d, 60); else S.war[o * K + d] = S.war[d * K + o] = Math.max(S.war[o * K + d], S.t + 40) } }
function command(o, k, part) {       // the player's or a computer's loop. true when troops left
  const n = F.pool[o] * part; if (n < 3) { if (o === S.me) hint(t('weak')); return false } const f = foes(o, k); let any = f.size > 0; if (!any) for (let i = 0; i < k.m.length && !any; i++) if (k.m[i]) { const d = F.own[(k.y0 + (i / k.w | 0)) * FW + k.x0 + i % k.w] - 1; any = mayTake(o, d) } if (!any) return false;
  const e = order(o, k, n); if (e) { F.pool[o] -= n; warOn(o, f); return true } if (fleet(o, k, n) || march(o, k, n)) { F.pool[o] -= n; warOn(o, f); return true } return false
}
function advance(e, dt) {            // the front eats the loop ring by ring
  e.t += dt; e.acc += dt * 12 * bFast(e.o) * (e.o === S.me ? 1 + .25 * cd('spd') : 1) * (frenzy() && e.o === S.me ? 1.4 : 1); const own = F.own, k = e.k, D = new Float64Array(K).fill(-1), L = new Float32Array(N), LD = new Int16Array(N).fill(-1);
  while (e.acc >= 1 && e.fr.length && e.n > 0) {
    e.acc--; D.fill(-1); const nx = [], at = atkMul(e.o, e.sea), hb = e.hb = e.hb && e.t < e.ht ? e.hb : (e.ht = e.t + 1, hubs(e.o));
    for (const c of e.fr) {
      const d = own[c] - 1; if (!mayTake(e.o, d)) { if (d === e.o) spread(c); continue } if (Math.random() < .28) { nx.push(c); continue }
      const i = F.pid[c]; if (D[d] < 0) D[d] = dens(d); if (LD[i] !== d) { LD[i] = d; L[i] = floc(i, e.o, d) * farMul(hb, i) } const cost = D[d] * L[i] / at; if (e.n < cost) { e.n = 0; break }
      e.n -= cost; if (d !== TRI) { F.pool[d] = Math.max(0, F.pool[d] - D[d] * .85); if (d === S.me) F.hitMe = S.t } e.won++; if (e.o === S.me) taken(c, d); setCell(c, e.o); spread(c)
    }
    e.fr = nx; function spread(c) { for (const z of DIR4) { const q = c + z, j = mi(k, q); if (j >= 0 && k.m[j] === 1 && own[q]) { k.m[j] = 2; nx.push(q) } } }
  }
  if (e.fr.length && e.n > .5) return true;
  if (e.n > 4 && !e.fr.length) { if ((e.hop = (e.hop | 0) + 1) < 5 && fleet(e.o, k, e.n)) return false; if (F.cnt[e.o]) F.pool[e.o] += e.n } return false
}
function taken(c, d) { if (S.mode !== 'play') return; F.area++; if (F.area >= F.CU * .4) { F.area = 0; S.caps++; S.mana = Math.min(100, S.mana + 3); S.combo = S.comboT > 0 ? S.combo + 1 : 1; S.comboT = 5; if (S.combo >= 3) { S.f.c3 = 1; combo(S.combo) } sfx('cap1', .5, 1 + Math.min(S.combo, 14) * .06, .05); const p = P[F.pid[c]]; F.pool[S.me] += 4 * (1 + cd('loot')) + (cd('vamp') && d !== TRI ? 5 : 0); onCapture(F.pid[c], S.me, d); if (cd('chain') && Math.random() < .2 * cd('chain')) for (const e of F.ord) if (e.o === S.me) { e.n += 8; floatTxt(cX(c), cY(c), '⚡', '#ffe08a'); break } } }
function siteTo(i, o, d) {           // an important place changes hands
  const p = P[i], mine = o === S.me || d === S.me, cap = S.cap[d] === i && d < REB; S.own[i] = o; S.sh[i] = 0; F.nS[d]--; F.nS[o]++; F.trB[i] = S.tr[i] = o === TRI ? 10 : F.pool[o] / Math.max(1, F.nS[o]); if (S.bl[i] === 2) S.bl[i] = 1;
  if (!S.alive[o] && o < REB) { S.alive[o] = true; S.cap[o] = i; F.pool[o] = Math.max(F.pool[o], 30); toast(t('back2')(nm(o)), o, o !== S.me); sfx('bell', .4, 1, 2) }
  if (S.bl[i] || cap) { sfx(d === S.me ? 'cap2' : 'cap1', mine ? .6 : .08, 1, .05, p); burst(p.x, p.y, C[o].col, mine ? 18 : 6); if (d === S.me) hurt() }
  if (d >= REB) return; let b = -1; for (let j = 0; j < N; j++) if (S.own[j] === d && (b < 0 || S.bl[j] * 100 + CAP[j] > S.bl[b] * 100 + CAP[b])) b = j;
  if (cap && b >= 0) { S.cap[d] = b; if (!S.bl[b]) S.bl[b] = 1; F.pool[d] *= .65; if (mine) { toast(t('capf')(nm(d)), d); floatTxt(p.x, p.y - 12, '♛', '#ffd76a'); sfx('gong', .6); shake(7); if (o === S.me) { S.f.capk = 1; slowT = .22 } } else toast(t('capf')(nm(d)), d, 1) }
  if (b < 0 && S.alive[d]) {         // no important place left: the country is gone and the winner gets what is near, the rest is free again
    S.alive[d] = false; S.cap[d] = -1; S.gold[d] = 0; F.pool[d] = 0; for (let c = 0; c < FN; c++) if (F.own[c] === d + 1) setCell(c, Math.hypot(cX(c) - p.x, cY(c) - p.y) < 210 ? o : TRI); F.ord = F.ord.filter(e => e.o !== d || (e.n = 0));
    if (o === S.me) { banner(t('fell')(nm(d)), d); sfx('gong', .7); sfx('firework', .5); shake(9); S.f.kill = S.f.capk = 1; slowT = .35; fireworks(p.x, p.y); S.mana = Math.min(100, S.mana + 15) } else { toast(t('fell')(nm(d)), d, 1); sfx('far', .2, 1, 1) }
    if (d === S.me && !S.lost) { S.lost = true; sfx('defeat', .6); setTimeout(() => endScreen(false), 900) }
  }
}
{ const f0 = capture; capture = function (i, o, fx, fy, quiet) { if (!FR) return f0(i, o, fx, fy, quiet); const d = S.own[i]; for (const c of cellsOf(i)) if (F.own[c] - 1 === d) setCell(c, o); if (S.own[i] !== o) { const c = cellAt(P[i].x, P[i].y); setCell(c, o) } if (o !== TRI) F.pool[o] += o >= REB ? 45 : 12 } }

/* ───────── C SIMULATION ───────── */
{ const s0 = step, a0 = setAnim, s1 = stats, n0 = near, c0 = clickProv, sp0 = supply;
  step = dt => FR ? fstep(dt) : s0(dt); setAnim = (...a) => { if (!FR) a0(...a) }; stats = () => FR ? freeStats() : s1(); supply = () => { if (!FR) sp0() };
  near = (px, py) => { if (!FR) return n0(px, py); const o = ownerAt(px, py); hovC = o; let b = -1, bd = 1e9, a = -1, ad = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(P[i].x - px, P[i].y - py); if (d < ad) { ad = d; a = i } if ((S.on ? S.own : home)[i] === o && d < bd) { bd = d; b = i } } return o < 0 && ad > 30 / cam.z ? -1 : b >= 0 ? b : a };
  clickProv = (i, first) => { if (!FR || tool !== 'hand') return c0(i, first); freeTap(P[i].x, P[i].y) } }
function fstep(dt) {
  if (S.pick) return; S.t += dt; const play = isP(); pullTr(); S.mana = Math.min(100, S.mana + dt * df().mana * (1 + .6 * cd('pow'))); if ((S.comboT -= dt) <= 0) S.combo = 0;
  if ((F.tScan -= dt) < 0) { F.tScan = .7; fscan(); fcaps(); S.sup.fill(1) } freeStats();
  for (let c = 0; c < K; c++) if (F.cnt[c] && c < TRI) {
    const m = F.cap[c] || 40, p = F.pool[c]; let g = m * TU.grow * (1 - p / m) + .15; if (p > m) g = -(p - m) * .03; else g *= (c === S.me ? (play ? df().meG * hlp() : 3.2) * (1 + .2 * cd('grow')) : play ? df().aiG + Math.min(TU.aiMax, S.t * TU.aiUp) : 1) * bGrow(c) * SK[c] * (S.gold[c] > S.t ? 2.5 : 1) * (c === ZOM ? 2 : 1);
    if (c === S.me && play) g += clamp((6 - st.n[c]) * .35, 0, 2) * [1, .85, .7, .55][S.dif]; if (c !== S.me && g > 0) g *= Math.pow(Math.min(1, (ERA.cus ? 40 : 12) / (st.n[c] / N * 100)), 1.6); F.pool[c] = Math.max(0, p + g * dt)
  } else F.pool[c] = 0;
  for (let i = 0; i < N; i++) if (S.pl[i] > 0) { S.pl[i] -= dt; const o = S.own[i]; if (o !== TRI) F.pool[o] *= 1 - Math.min(.5, .16 * dt * 2 / Math.max(2, F.nS[o])); F.weak[i] = S.t + 2; if (Math.random() < dt * .16) { const q = pick(LINK[i]).q; if (S.pl[q] === 0 && S.pl[i] > 1.5) S.pl[q] = S.pl[i] * .85 } if (S.pl[i] <= 0) S.pl[i] = -25 } else if (S.pl[i] < 0) S.pl[i] = Math.min(0, S.pl[i] + dt);
  const L = F.ord; F.ord = []; for (const e of L) if (e.n > 0 && F.cnt[e.o] + (e.sea ? 1 : 0) > 0 && advance(e, dt)) F.ord.push(e);
  for (let k = 0; k < S.arm.length; k++) if ((S.arm[k].u += dt / S.arm[k].dur) >= 1) { const a = S.arm[k]; S.arm.splice(k--, 1); if (a.mask) land(a) }
  freeStats(); syncTr();
  if ((F.tH -= dt) < 0) { F.tH = 2.5; snap() }
  for (let c = 0; c < TRI; c++) if (c !== S.me && F.cnt[c] > 0 && (c >= REB || S.alive[c]) && S.t > S.next[c]) { S.next[c] = S.t + rnd(1, 2.2); fthink(c) }
  if ((S.tNav -= dt) < 0) { S.tNav = rnd(2, 4); fsea(); fcrumble() } dipUpdate(dt); quests();
  if (play && !S.won && !S.lost && share() >= goal() / 100) { S.won = true; S.wonT = S.t; sfx('gong', .8); setTimeout(() => endScreen(true), 1500); for (let k = 0; k < 14; k++) setTimeout(() => { const q = pick(P); fireworks(q.x, q.y); sfx('firework', .4, rnd(.8, 1.2), .1) }, k * 220) }
  if (play && S.me >= 0 && !S.lost) { if (!S.gift && S.t > S.nextGift) { const m = []; for (let i = 0; i < N; i++) if (S.own[i] === S.me) m.push(i); if (m.length) { S.gift = { i: pick(m), end: S.t + 14 }; if (S.t < 60) hint(t('gift')); sfx('bell', .3) } } if (S.gift && (S.t > S.gift.end || S.own[S.gift.i] !== S.me)) { S.gift = null; S.nextGift = S.t + rnd(18, 32) / (1 + cd('crate')) } }
}
function fcrumble() {                // land far from any state can break away, yours too: found states to hold it
  if (S.t < 40) return; for (let c = 0; c < REB; c++) { if (!S.alive[c] || S.cap[c] < 0 || st.n[c] < 14 || Math.random() > (st.n[c] - 11) / (c === S.me ? 900 : 420) / SK[c]) continue; const k = P[S.cap[c]], held_ = P.filter((_, i) => S.own[i] === c && S.bl[i] === 2); let j = -1, bd = 420; for (let q = 0; q < 24; q++) { const i = rnd(N) | 0; if (S.own[i] !== c || S.bl[i] === 2 || held_.some(h => Math.hypot(h.x - P[i].x, h.y - P[i].y) < 520)) continue; const d = Math.hypot(P[i].x - k.x, P[i].y - k.y); if (d > bd) { bd = d; j = i } } if (j < 0) continue; rebellion(j, 1, c !== S.me); toast(t('crack')(nm(c)), c, c !== S.me); if (c === S.me) hint(t('fhold')); return }
}

/* ───────── D COMPUTER PLAYERS ───────── */
function fthink(c, me) {
  const nb = new Set(), play = isP(); for (let d = 0; d < K; d++) if (d !== c && F.adj[c * K + d]) nb.add(d); if (!nb.size) return; if (c < REB && !me) { thinkDip(c, nb); thinkBuild(c); warThink(c, nb) }
  if (c !== ZOM && !me && !ERA.cus && Math.random() < (st.n[c] / N - .12) * 7) return;   // huge empires stop growing
  const run = F.ord.reduce((s, e) => s + (e.o === c), 0); if (run > (st.n[c] > 14 ? 1 : 0) || F.pool[c] < F.cap[c] * (c === ZOM ? .3 : rnd(.45, .75))) return; let b = -1, bs = 0;
  for (const d of nb) { if (c < REB && d < REB && (isAl(c, d) || !atWar(c, d))) continue; if (!me && d === S.me && Math.random() > (play ? df().hit * (S.t < df().calm ? .1 : st.n[S.me] < 3 ? .5 : 1) : .6)) continue; const i = F.pid[F.smp[c * K + d]], v = atkMul(c, false) / (dens(d) * floc(i, c, d)) * rnd(.5, 1.5) * (d === TRI ? me ? .9 : .45 : 1); if (v > bs) { bs = v; b = d } }
  if (b < 0) return; const s = F.smp[c * K + b], n = F.pool[c] * (me || .5), cells = n * atkMul(c, false) / (dens(b) * floc(F.pid[s], c, b) * 1.25), r = clamp(Math.sqrt(cells * 2 / Math.PI) * CEL, 14, 300); if (cells < 40) return; return command(c, maskBlob(cX(s), cY(s), r), me || .5)
}

/* ───────── E FLEETS ───────── */
function fleet(o, k, n) {            // sails to a coast inside the loop, from our nearest shore
  let tg = -1, seen = 0; for (let j = 0; j < coastC.length; j++) { const q = mi(k, coastC[j]); if (q >= 0 && k.m[q] === 1 && mayTake(o, F.own[coastC[j]] - 1) && Math.random() * ++seen < 1) tg = j } if (tg < 0) { sailWhy = 'ffar'; return false }
  const d = floodC(coastW[tg]), m = seaMax(); let b = -1, bv = 1e9, any = 0; for (let j = 0; j < coastC.length; j++) if (F.own[coastC[j]] === o + 1) { any = 1; const v = d[coastW[j]]; if (v < bv) { bv = v; b = j } } if (b < 0 || bv > m) { sailWhy = !any ? 'noport' : bv < 1e9 ? 'farsea' : 'noway'; return false }
  const w = walkSea(coastW[b], d), pts = [[cX(coastC[b]), cY(coastC[b])], ...w, [cX(coastC[tg]), cY(coastC[tg])]], L = Math.max(1, pathLen(pts)); S.arm.push({ o, f: F.pid[coastC[b]], to: F.pid[coastC[tg]], cell: coastC[tg], n: n * .92, u: 0, dur: clamp(L / (ERA.y < 1500 ? 115 : 145), .8, 60) / (o === S.me ? 1 + .25 * cd('spd') : 1), pts, sea: true, sail: 1, L, seed: rnd(9), mask: k }); if (o === S.me) { S.f.sail = 1; sfx('splash', .5) } return true
}
function land(a) { const d = F.own[a.cell] - 1; if (!order(a.o, a.mask, a.n, a.cell) && F.cnt[a.o]) F.pool[a.o] += a.n; if (a.o === S.me) sfx('hit1', .5) }
function fsea() { for (let q = 0; q < 3; q++) { const c = rnd(REB) | 0; if (c === S.me || !S.alive[c] || F.pool[c] < F.cap[c] * .6 || F.ord.some(e => e.o === c) || S.arm.some(e => e.o === c)) continue; for (let z = 0; z < 14; z++) { const j = rnd(coastC.length) | 0, d = F.own[coastC[j]] - 1; if (d === c || F.adj[c * K + d] || (d < REB && (!atWar(c, d) || isAl(c, d))) || (d === S.me && (S.t < df().calm + 20 || Math.random() > df().hit))) continue; const X = cX(coastC[j]), Y = cY(coastC[j]), h = coastC[F.shore[c]]; if (F.own[h] !== c + 1 || Math.hypot(cX(h) - X, cY(h) - Y) > 900) continue; const n = F.pool[c] * .4, r = clamp(Math.sqrt(n / (dens(d) * 1.6) / Math.PI) * CEL * 1.2, 16, 160), k = maskBlob(X, Y, r); if (fleet(c, k, n)) { F.pool[c] -= n; return } } } }

/* ───────── F INPUT ───────── */
function freeTap(px, py, part = ratio) { // a click is a small round loop, bigger when zoomed out
  if (!S.on || S.me < 0 || S.pick) return false; const o = ownerAt(px, py); if (o === S.me) { rings.push({ x: px, y: py, u: 0, r: 40, c: '#fff' }); return false } if (o >= 0 && isAl(S.me, o)) { openDip(o); return false }
  return freeGo(maskBlob(px, py, clamp(46 / cam.z, 24, 150)), part)
}
function freeGo(k, part = ratio) { if (command(S.me, k, part)) { sfx(pick(['send1', 'send2', 'send3']), .45, rnd(.9, 1.15), .05); battle += .6; return true } hint(t(F.pool[S.me] * part < 3 ? 'weak' : foes(S.me, k).size || true ? { ffar: 'ffar', noport: 'ffar', farsea: 'farsea', noway: 'ffar' }[sailWhy] || 'ffar' : 'ffar')); sfx('err', .5); return false }
const freeHand = () => FR && S.on && !replaying && !S.pick && S.me >= 0 && tool === 'hand' && picking === -2;
function freeDown(e, w) {            // left = draw, right or middle = move the map, two fingers = move + zoom
  if (!FR || !S.on || replaying) return false; if (e.button > 0) { drag.pan = drag.moved = true; return true }
  if (tool === 'paint' && sel >= 0) { drag.paint = true; brush(...w); return true } if (ptrs.size === 2) { lasso = null; const [a, b] = [...ptrs.values()]; Object.assign(drag, { cx: cam.x, cy: cam.y, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }); return true } if (freeHand()) lasso = { q: [w], need: 0, t: 0 }; return false
}
function brush(px, py) { const r = 30 / cam.z / CEL, a = px / CEL, b = py / CEL; for (let y = Math.max(1, b - r | 0); y <= Math.min(FH - 2, b + r); y++) for (let x1 = Math.max(1, a - r | 0); x1 <= Math.min(FW - 2, a + r); x1++) if (Math.hypot(x1 - a, y - b) < r) setCell(y * FW + x1, sel); sfx('cap1', .25, rnd(.9, 1.3), .08) }
function freeMove(e, w) {            // true when the move is dealt with
  if (!FR || !S.on || !drag || replaying) return false; if (drag.paint) { brush(...w); return true }
  if (drag.pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; cam.z = clamp(drag.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / drag.pinch, minZ(), 3); cam.x = drag.cx - ((a[0] + b[0]) / 2 - drag.x) / cam.z; cam.y = drag.cy - ((a[1] + b[1]) / 2 - drag.y) / cam.z; clampCam(); return true }
  if (!lasso || drag.pan) return false; if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 9) drag.moved = true; const l = lasso.q, p = l[l.length - 1]; if (Math.hypot(w[0] - p[0], w[1] - p[1]) * cam.z > 5 && l.length < 900) l.push(w);
  if (l.length > 4 && performance.now() - lasso.t > 110) { lasso.t = performance.now(); lasso.need = needFor(S.me, maskPoly(l)) } return true
}
function freeUp(d, e) {              // true when the click is dealt with
  if (!FR || !S.on) return false; const l = lasso; lasso = null; if (!d || d.pan || d.paint || e.type === 'pointercancel') return true; if (!l || d.held) return !!d.held || (d.moved && tool === 'hand');
  const w = l.q[0]; if (l.q.length < 5) { const i = S.gift ? S.gift.i : -1; if (i >= 0 && Math.hypot(P[i].x - w[0], P[i].y - 22 / cam.z - w[1]) * cam.z < 46) { const n = (30 + st.n[S.me] * 6) * (1 + cd('crate')), p = P[i]; F.pool[S.me] += n; S.mana = Math.min(100, S.mana + 12); floatTxt(p.x, p.y, '+' + (n | 0), '#ffe08a'); burst(p.x, p.y, '#ffe08a', 26); sfx('coin', .8); S.gift = null; S.nextGift = S.t + rnd(20, 35) / (1 + cd('crate')) } else freeTap(...w); return true }
  const k = maskPoly(l.q); k.q = l.q; let n = 0; for (const v of k.m) n += v; if (n < 12) { freeTap(...w); return true } freeGo(k); return true
}
fx.addEventListener('contextmenu', e => e.preventDefault());
function freeHold() { if (!drag || drag.moved || !lasso) return; holdT = .4; const w = lasso.q[0]; lasso.q.length = 1; if (!drag.held) { if (freeTap(...w, .25)) drag.held = 1 } else if (F.pool[S.me] > 12 && freeGo(maskBlob(w[0], w[1], clamp(46 / cam.z, 24, 150) * (1 + drag.held * .4)), .25)) drag.held++ }   // holding: the circle keeps growing
function freeBuildAt(k) {            // nearest free important place on our land
  if (!ptr) return -1; const [px, py] = world({ clientX: ptr.x, clientY: ptr.y }); let b = -1, bd = 170 / Math.max(.5, cam.z); for (let i = 0; i < N; i++) if (S.own[i] === S.me && S.bl[i] < k) { const d = Math.hypot(P[i].x - px, P[i].y - py); if (d < bd) { bd = d; b = i } } return b
}
const frontPts = () => { const r = []; if (FR && S.me >= 0) for (let d = 0; d < K; d++) if (d !== S.me && F.adj[S.me * K + d] && !isAl(S.me, d)) { const c = F.smp[S.me * K + d]; r.push({ x: cX(c), y: cY(c), v: atkMul(S.me, false) / (dens(d) * floc(F.pid[c], S.me, d)) * (d === TRI ? .8 : atWar(S.me, d) ? 1 : .3) }) } return r.sort((a, b) => b.v - a.v) };

/* ───────── G DRAWING ───────── */
function loopPath(q) { x.beginPath(); q.forEach((e, i) => i ? x.lineTo(sx(e[0]), sy(e[1])) : x.moveTo(sx(e[0]), sy(e[1]))) }
function freeDraw(dt) {
  for (const e of F.ord) { const me = e.o === S.me, th = !me && F.hitMe > S.t - 2 && S.me >= 0 && F.adj[e.o * K + S.me] && foesHit(e); if (e.q && (me || th)) { loopPath(e.q); x.closePath(); x.globalAlpha = .1; x.fillStyle = me ? '#fff' : '#ff3b2a'; x.fill(); x.globalAlpha = .9; x.setLineDash([9, 8]); x.lineDashOffset = -clock * 30; x.lineWidth = 2.5; x.strokeStyle = me ? '#fff' : '#ff6a5a'; x.stroke(); x.setLineDash([]); x.globalAlpha = 1 } }
  sites(); for (const a of S.arm) if (a.mask && a.o === S.me && a.mask.q) { loopPath(a.mask.q); x.closePath(); x.setLineDash([4, 8]); x.globalAlpha = .6; x.lineWidth = 2; x.strokeStyle = '#9fd8ff'; x.stroke(); x.setLineDash([]); x.globalAlpha = 1 }
  names(); fronts(dt); armies(); shotsTick(dt); banners();
  if (lasso && lasso.q.length > 1) {
    const q = lasso.q, have = F.pool[S.me] * ratio, c = lasso.need < .5 ? '#fff' : have > lasso.need * 1.05 ? '#8df07a' : have > lasso.need * .6 ? '#ffd76a' : '#ff7a6a'; loopPath(q); x.closePath(); x.globalAlpha = .17; x.fillStyle = c; x.fill(); x.globalAlpha = 1; loopPath(q); x.lineJoin = 'round'; x.lineWidth = 7; x.strokeStyle = 'rgba(0,0,0,.5)'; x.stroke(); x.lineWidth = 3.5; x.strokeStyle = c; x.stroke(); x.setLineDash([5, 8]); x.lineWidth = 2; x.beginPath(); x.moveTo(sx(q[q.length - 1][0]), sy(q[q.length - 1][1])); x.lineTo(sx(q[0][0]), sy(q[0][1])); x.stroke(); x.setLineDash([]);
    if (lasso.need > .5) { x.font = '800 20px Kanit,sans-serif'; txt(`${fmt(have)} ⚔ ${fmt(Math.ceil(lasso.need))}`, ptr.x, ptr.y - 30, c, 4) }
  }
}
const foesHit = e => { if (e.hm === undefined || e.t > (e.hc || 0)) { e.hc = e.t + 1; e.hm = foes(e.o, e.k).has(S.me) } return e.hm };
function fronts(dt) {                // soldiers walking with the front line
  for (const e of F.ord) {
    const num = clamp(1 + e.n / 30 | 0, 1, 5); while (e.heads.length < num && e.fr.length) { const c = pick(e.fr); e.heads.push({ x: cX(c), y: cY(c), g: c, s: rnd(9), l: 1 }) } e.heads.length = Math.min(e.heads.length, num); const im = e.o === ZOM ? null : unitS(e.o, false), flat = im && im.flat, s = (flat ? 42 : 29) * clamp(cam.z, .5, 1.3);
    for (const h of e.heads) { if ((h.w = (h.w || 0) - dt) < 0 && e.fr.length) { h.w = rnd(.4, .9); let b = h.g, bd = 1e9; for (let q = 0; q < 14; q++) { const c = pick(e.fr), d = Math.hypot(cX(c) - h.x, cY(c) - h.y); if (d < bd) { bd = d; b = c } } h.g = b } const gx = cX(h.g), gy = cY(h.g), v = Math.min(1, dt * 1.6), dx = (gx - h.x) * v; h.x += dx; h.y += (gy - h.y) * v; if (Math.abs(dx) > .15) h.l = dx < 0 ? -1 : 1; if (!vis(h.x, h.y)) continue; const X = sx(h.x), Y = sy(h.y) - Math.abs(Math.sin(clock * 7 + h.s)) * 2; x.globalAlpha = .3; x.fillStyle = '#000'; x.beginPath(); x.ellipse(X + 2, sy(h.y) + s * .3, s * .4, s * .16, 0, 0, 7); x.fill(); x.globalAlpha = 1; x.save(); x.translate(X, Y); x.scale(h.l, 1); x.drawImage(im || IMG.zombie, -s / 2, -s / 2, s, s); x.restore(); if (Math.random() < dt * 2.2 && S.speed) { const c = pick(e.fr); if (c !== undefined) { volley(h, { x: cX(c) + rnd(-20, 20), y: cY(c) + rnd(-20, 20) }, 3, 'arrow'); battle += e.o === S.me ? .25 : .02; sfx(pick(['hit1', 'hit2', 'hit3', 'hit4']), e.o === S.me ? .22 : .05, rnd(.85, 1.15), .12, h) } } }
    if (e.o === S.me && e.heads[0] && cam.z > .35) { x.font = '600 14px Kanit,sans-serif'; txt(fmt(Math.ceil(e.n)), sx(e.heads[0].x), sy(e.heads[0].y) - s * .7, '#fff', 3) }
  }
}
const farOut = () => cam.z < Math.max(.5, homeZ() * 1.1);   // the whole map is in view: no town pictures, only small flags
function sites() {                   // cities, states and the empty important places
  if (farOut()) return; const k = clamp(cam.z, .55, 1.6), GP = gaps(); for (let i = 0; i < N; i++) {
    const p = P[i], a = sx(p.x), b = sy(p.y); if (a < -60 || b < -60 || a > W + 60 || b > H + 60) continue; const o = S.own[i], cp = S.cap[o] === i, v = S.bl[i];
    if (v) { const s = cityK(k * (cp ? .8 : v === 2 ? .7 : .55), GP[i], F.cnt[o]), q = clamp(s / .7, .6, 1.4), z = 19 * q; if (s) x.drawImage(cityE(i, cp ? st.n[o] > 6 ? 3 : st.n[o] > 2 ? 2 : 1 : v === 2 ? 2 : 1, cp ? 1 : 0), a - 60 * s, b - 46 * s, 120 * s, 84 * s); else if (!cp) { x.fillStyle = '#1a1208'; x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(a, b, 3.2, 0, 7); x.fill() } if (v === 2 && !cp) { x.drawImage(FLAG[C[o].id] || FLAG.tri, a + 14 * q, b - 40 * q, z, z); x.strokeStyle = '#ffd76a'; x.lineWidth = 2; x.beginPath(); x.arc(a + 14 * q + z / 2, b - 40 * q + z / 2, z * .55, 0, 7); x.stroke() } }
    else if (cam.z > (o === S.me ? .4 : .7)) { x.globalAlpha = o === S.me ? .95 : .5; x.fillStyle = 'rgba(12,14,20,.7)'; x.beginPath(); x.arc(a, b, 5.5, 0, 7); x.fill(); x.strokeStyle = o === S.me ? '#ffd76a' : '#e8dfca'; x.lineWidth = 2; x.stroke(); x.globalAlpha = 1 }
    if (cam.z > .95 && city(i)) { x.font = '400 12px Kanit,sans-serif'; txt(city(i), a, b + (v ? 22 * k : 15), '#efe6d0', 2.5) }
  }
}
function banners() {                 // one army number per country, at its capital
  const l = []; for (let c = 0; c < REB; c++) if (S.alive[c] && S.cap[c] >= 0) l.push(c); l.sort((a, b) => (b === S.me) - (a === S.me) || st.tr[b] - st.tr[a]); const put = [], far = farOut(), GP = gaps();
  for (const c of l) { const p = P[S.cap[c]], a = sx(p.x), b = sy(p.y), s = far ? c === S.me ? 20 : 14 : clamp(14 + cam.z * 14, 17, 34) * (c === S.me ? 1 : clamp(GP[S.cap[c]] * cam.z / 90, .6, 1)), ck = far ? 0 : cityK(clamp(cam.z, .55, 1.6) * .8, GP[S.cap[c]], F.cnt[c]); if (a < -30 || b < -30 || a > W + 30 || b > H + 30 || (c !== S.me && put.some(q => Math.abs(q[0] - a) < 34 && Math.abs(q[1] - b) < 30))) continue; put.push([a, b]); if (far) { x.globalAlpha = c === S.me ? 1 : .85; x.drawImage(FLAG[C[c].id], a - s / 2, b - s / 2, s, s); x.globalAlpha = 1; if (c === S.me || (S.me >= 0 && S.war[c * K + S.me] > S.t)) { x.font = '700 13px Kanit,sans-serif'; txt(fmt(F.pool[c]), a, b + s / 2 + 8, c === S.me ? '#ffe9a8' : '#fff', 3) } continue }
    x.drawImage(FLAG[C[c].id], a - s / 2, b - s - 4 - 26 * ck, s, s); x.font = `800 ${c === S.me ? 19 : 15}px Kanit,sans-serif`; txt(fmt(F.pool[c]), a, b + 9, c === S.me ? '#ffe9a8' : '#fff', 4) }
  if (S.gift) { const p = P[S.gift.i], a = sx(p.x), b = sy(p.y) - 22 - Math.abs(Math.sin(clock * 4)) * 13, g = x.createRadialGradient(a, b, 2, a, b, 44); g.addColorStop(0, 'rgba(255,215,110,.9)'); g.addColorStop(1, 'rgba(255,215,110,0)'); x.fillStyle = g; x.fillRect(a - 44, b - 44, 88, 88); x.drawImage(IMG.present, a - 18, b - 18, 36, 36) }
}

/* ───────── H SAVE + REPLAY ───────── */
const packO = o => { const r = []; let v = o[0], n = 0; for (let c = 0; c < FN; c++) { if (o[c] === v) n++; else { r.push(v.toString(36) + '.' + n.toString(36)); v = o[c]; n = 1 } } r.push(v.toString(36) + '.' + n.toString(36)); return r.join(',') };
const openO = s => { const o = new Uint8Array(FN); let c = 0; for (const e of s.split(',')) { const [v, n] = e.split('.'), k = parseInt(n, 36); o.fill(parseInt(v, 36), c, c + k); c += k } return o };
function snap() { const q = []; let v = -1, n = 0; for (let b = 0; b < RH; b++) for (let a = 0; a < RW; a++) { const o = F.own[b * 2 * FW + a * 2 + FW + 1]; if (o === v && n < 65535) n++; else { if (n) q.push(v, n); v = o; n = 1 } } q.push(v, n); const f = Uint16Array.from(q); f.t = S.t; F.hist.push(f); if (F.hist.length > 240) F.hist = F.hist.filter((_, i) => i % 2 === 0) }
Object.assign(TXT.th, { fcity: 'ตั้งเมือง', fstate: 'ตั้งรัฐ', fh1: 'ลากเส้นวงรอบแผ่นดินที่จะยึด ให้วงติดเขตเรา', fh2: 'คลิกขวาค้างแล้วลาก = เลื่อนแผนที่', ffar: 'วงต้องติดเขตเรา หรือติดทะเลที่เรือไปถึง', fsite: 'ต้องชี้ใกล้จุดเมืองสำคัญในเขตเรา (วงกลมสีทอง)', fhold: 'ดินแดนไกลแยกตัว! ตั้งรัฐเพื่อคุมไว้', fq: ['ลากวงยึดแผ่นดินข้างๆ', 'ตั้งเมือง (ชี้จุดสีทอง กด R)', 'ยึดต่อเนื่องให้ได้ x3', 'ตั้งรัฐ (ชี้เมืองหรือจุดสีทอง กด F)', '', 'ลากวงแผ่นดินข้ามทะเล เพื่อส่งเรือ'] });
Object.assign(TXT.en, { fcity: 'Found city', fstate: 'Found state', fh1: 'Draw a loop around the land you want, touching your border', fh2: 'Hold the right mouse button and drag to move the map', ffar: 'The loop must touch your land, or a coast your ships can reach', fsite: 'Point near an important place on your land (gold circle)', fhold: 'Far land broke away! Found states to hold it', fq: ['Draw a loop to take land next to you', 'Found a city (point at a gold circle, press R)', 'Keep conquering until x3', 'Found a state (point at a city or gold circle, press F)', '', 'Draw a loop across the sea to send ships'] });
const qTxt = i => { const q = FR && t('fq')[i] || t('q')[i]; return i === 11 ? q.replace('60', goal()) : q };
Object.assign(G, { step: d => step(d), near: (a, b) => near(a, b), clickProv: (i, f) => clickProv(i, f), F, freeTap, freeGo, maskBlob, maskPoly, command, fthink, needFor, frontPts, order, ownerAt, packO, openO, freeUpload, land: () => coastC.length });
Object.defineProperty(G, 'FR', { get: () => FR }); Object.defineProperty(G, 'lasso', { get: () => lasso });
