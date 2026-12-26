'use strict';
/* EMPIRES REDRAWN part 9 — custom battles: any countries of any era on any map, ready-made impossible ones too.
   A texts  B ready battles  C building the made-up era (index CK in A.eras)  D rules  E screen  F save + keys */

/* ───────── A TEXTS ───────── */
const CTX = {                        // title | second line | tabs | who plays | search, map, land, place | land kinds | place kinds | need two
  en: 'Custom battle|Greeks against Mongols? Mix any countries from any era|Ready battles~Make your own|I play~Watch as a god|Search a country~Map~Land~Where|Share the whole map~Small, same size~Real borders|Real place~Random place|Pick 2 to 8 countries',
  th: 'ศึกคัสตอม|กรีกปะทะมองโกลก็ได้ จับประเทศจากยุคไหนมาชนกันก็ได้|ศึกสำเร็จรูป~สร้างเอง|เล่นเอง~ดูแบบพระเจ้า|ค้นหาประเทศ~แผนที่~ดินแดน~ตำแหน่ง|แบ่งกันทั้งแผนที่~เริ่มเล็กเท่ากัน~ขนาดจริง|ที่จริง~สุ่มที่|เลือก 2 ถึง 8 ประเทศ',
  zh: '自定义战争|希腊对蒙古？任意时代的国家都能对战|现成战役~自己创建|我来玩~以神观看|搜索国家~地图~领土~位置|平分整张地图~小而相同~真实疆域|真实位置~随机位置|选择2到8个国家',
  es: 'Batalla a medida|¿Griegos contra mongoles? Mezcla países de cualquier época|Batallas listas~Crea la tuya|Juego yo~Ver como dios|Buscar país~Mapa~Tierra~Lugar|Repartir todo el mapa~Pequeño e igual~Fronteras reales|Lugar real~Lugar al azar|Elige de 2 a 8 países',
  pt: 'Batalha personalizada|Gregos contra mongóis? Misture países de qualquer época|Batalhas prontas~Crie a sua|Eu jogo~Ver como deus|Buscar país~Mapa~Terra~Lugar|Dividir o mapa todo~Pequeno e igual~Fronteiras reais|Lugar real~Lugar aleatório|Escolha de 2 a 8 países',
  fr: 'Bataille perso|Grecs contre Mongols ? Mélangez les pays de toutes les époques|Batailles prêtes~Créer la vôtre|Je joue~Regarder en dieu|Chercher un pays~Carte~Terres~Lieu|Partager toute la carte~Petit et égal~Vraies frontières|Vrai lieu~Lieu au hasard|Choisissez 2 à 8 pays',
  de: 'Eigene Schlacht|Griechen gegen Mongolen? Mische Länder aus allen Zeiten|Fertige Schlachten~Selbst bauen|Ich spiele~Als Gott zusehen|Land suchen~Karte~Gebiet~Ort|Ganze Karte teilen~Klein und gleich~Echte Grenzen|Echter Ort~Zufälliger Ort|Wähle 2 bis 8 Länder',
  ru: 'Своя битва|Греки против монголов? Смешайте страны любых эпох|Готовые битвы~Создать свою|Играю я~Смотреть как бог|Найти страну~Карта~Земли~Место|Поделить всю карту~Малые и равные~Настоящие границы|Настоящее место~Случайное место|Выберите от 2 до 8 стран',
  ja: 'カスタム戦|ギリシャ対モンゴル？どの時代の国でも戦える|用意された戦い~自分で作る|自分で遊ぶ~神として見る|国を探す~地図~領土~場所|地図全体を分ける~小さく同じ~本当の国境|本当の場所~ランダム|2〜8か国を選ぶ',
  ko: '사용자 전투|그리스 대 몽골? 어느 시대 나라든 섞어 싸우세요|준비된 전투~직접 만들기|내가 플레이~신으로 보기|나라 찾기~지도~영토~위치|지도 전체 나누기~작고 같게~실제 국경|실제 위치~무작위 위치|2~8개 나라를 고르세요',
  id: 'Pertempuran kustom|Yunani lawan Mongol? Campur negara dari zaman mana pun|Siap main~Buat sendiri|Saya main~Tonton sebagai dewa|Cari negara~Peta~Wilayah~Tempat|Bagi seluruh peta~Kecil dan sama~Batas asli|Tempat asli~Tempat acak|Pilih 2 sampai 8 negara' };
const ct = (i, j) => { const s = (CTX[lang] || CTX.en).split('|')[i]; return j === undefined ? s : s.split('~')[j] };

/* ───────── B READY BATTLES: name@era index, map, s = share the map, e = small and equal, r = real borders ───────── */
const CPRE = `eurasia s Greek cities@1,Mongols@7
eurasia s Rome@3,Ming China@8
world s Egypt@0,Inca@8
eurasia s Norse@5,Japan@8
oldworld s Rome@3,Ayutthaya@8
world s Maya@4,Rome@2
eurasia s Sparta@1,USSR@11
world s Persia@1,United States@13
eurasia s Carthage@2,Britain@9
classic s France@9,Rome@3
world s Ottomans@8,Inca@8
eurasia s Huns@3,Britain@10
asia s Thailand@13,Mongols@7
oldworld s Kush@1,Shang@0
oldworld s Mali@7,Mughals@8
asiaoce s Australia@13,Khmer@6
eurasia s Assyria@0,Prussia@8
world s Japan@8,Spanish Empire@8
classic s Teutonic Order@7,Persia@1
world s Zapotecs@3,Norse@5
eurasia s Switzerland@13,Han China@2
classic s Jerusalem@6,Macedon@1
oldworld s Ethiopia@7,Goryeo@6
americas s Inca@8,United States@9,Maya@5
classic s Rome@3,Mongols@7,Ottomans@8
eurasia s Sparta@1,Norse@5,Japan@8
world s Rome@3,Mongols@7,Britain@9
asia s Magadha@1,Tibet@5,Joseon@8
seasia e Sukhothai@7,Ayutthaya@8,Siam@9,Thailand@13
easia s Shang@0,Han China@2,Tang China@5,Ming China@8,Qing China@9,China@13
med s Mycenae@0,Sparta@1,Macedon@2,Byzantium@5,Greece@13
med s Etruscans@1,Rome@2,Venice@7,Papal States@8,Italy@13
med s Egypt@0,Ptolemies@2,Mamluks@7,Egypt@9,Egypt@13
mideast s Elam@0,Persia@1,Parthia@2,Sasanians@4,Safavids@8,Iran@13
europe s Norse@4,Denmark@6,Sweden@8,Denmark-Norway@9,Norway@13,Finland@13
eurasia r Luxembourg@13,Mongols@7
eurasia r Greek cities@1,Rome@3
classic r Switzerland@8,Persia@1
world e Rome@3,Mongols@7,Persia@1,Britain@9,Ottomans@8,Han China@3,Inca@8,Egypt@0
oldworld s Egypt@0,Rome@3,Mongols@7,Mali@7,Mughals@8,Japan@8,Britain@9,USSR@12
world e Thailand@13,Japan@13,Brazil@13,Rome@2,Maya@4,Norse@5,Mongols@7,Sparta@1
classic s Timurids@y1400,Rome@3
classic s Huns@y450,Germany@10
easia s Shu Han@y230,Qing China@y1750
eurasia s Assyria@y-670,USSR@y1960
world s Zulu@y1880,Norse@y1000
world s Inca@y1400,Macedon@y-323
jpkor s Japan@y1650,Goguryeo@y660
usa s Iroquois@y1650,United States@y1960
nusantara s Majapahit@y1400,Dutch East Indies@y1880
andes s Inca@y1400,Spanish Empire@y1650
safrica s Zulu@y1880,Rome@3
eafrica s Ethiopia@y1880,Egypt@0
balkans s Macedon@y-323,Ottomans@y1400
casia s Huns@y450,Timurids@y1400
nafrica s Carthage@2,Mamluks@y1400
eeurope s Golden Horde@y1400,Poland-Lithuania@y1650
nordic s Norse@y1000,Sweden@y1650,Russia@y1880
weurope s Rome@3,Prussia@y1750,Vandals@y450
indianocean s Oman@y1750,Majapahit@y1400,Britain@y1880
atlantic s Maya@y1400,Norse@y1000,Mali@7,Britain@y1750
silkroad s Rome@y230,Wei (Cao)@y230,Mongols@7
world s West Rome@y450,Assyria@y-670,Huns@y450,Timurids@y1400,Zulu@y1880,Inca@y1400,USSR@y1960,Shu Han@y230`.split('\n').map(l => { const [m, k, ...r] = l.split(' '); return { map: m, land: 'ser'.indexOf(k), rnd: 0, n: r.join(' ').split(',').map(q => { const [a, b] = q.split('@'); return [a, b[0] === 'y' ? eraOf(+b.slice(1)) : oldE(+b)] }) } });
const CLAND = ['s', 'e', 'r'], CK = A.eras.length, CYR = A.eras.map(e => e.y), rosOf = ([n, k]) => A.ros.find(r => r[0] === n && r[5] === k);
const CGOOD = CPRE.filter(d => d.n.every(rosOf) && A.regions.some(r => r.id === d.map));
const rosNm = r => lang === 'en' ? r[0] : lang === 'th' ? r[1] : (A.nml[r[0]] || {})[lang] || r[0], rosYr = k => { const y = CYR[k]; return y < 0 ? t('bc')(-y) : t('ad')(y) };
const rosF = {}, rosFlag = r => { const k = r[0] + r[5]; return rosF[k] || (rosF[k] = r[5] === CK - 1 ? A.flags[r[8]] : r[8] && A.hf[r[8]] ? A.hf[r[8]] : emblem(r[3], r[2], r[4]).toDataURL()) };

/* ───────── C THE MADE-UP ERA ───────── */
THEMES.push(THEMES[CK - 1]); SKILL.push({});
function cusMake(d, sv) {            // sv = own + cap of a saved game. returns false when the map is too small
  const Q = d.n.filter(rosOf).slice(0, 8), R = Q.map(rosOf), tm = Q.map(q => q[3] | 0), n = R.length; if (n < 2) return false; const y = Math.max(...R.map(r => CYR[r[5]])), kk = CYR.indexOf(y), fr = y < FREE_UNTIL, X = i => PXY[i][0], Y = i => PXY[i][1], D = (i, j) => Math.hypot(X(i) - X(j), Y(i) - Y(j));
  let own, cap; if (sv) { own = sv.own; cap = sv.cap } else {
    const gap = Math.min(.42 * Math.sqrt(M.w * M.h * .3 / n), M.w * .3); cap = [];
    for (const r of R) {              // the real capital, or the nearest free spot when somebody already stands there
      let b = 0, bd = 1e9; if (d.rnd) b = rnd(N) | 0; else for (let i = 0; i < N; i++) { const p = P[i], u = Math.sin((p.la - r[7]) * .00873), v = Math.sin((p.lo - r[6]) * .00873), q = u * u + v * v * Math.cos(p.la * .01745) * Math.cos(r[7] * .01745); if (q < bd) { bd = q; b = i } }
      let g = gap; while (cap.some(c => D(c, b) < g)) { let e = -1, ed = 1e9; for (let i = 0; i < N; i++) { const q = d.rnd ? Math.random() * 1e8 : D(i, b); if (q < ed && cap.every(c => D(c, i) >= g)) { ed = q; e = i } } if (e >= 0) { b = e; break } g *= .8 } cap.push(b)
    }
    own = new Array(N).fill(-1); const land = d.land, small = Math.max(2, Math.round(N * Math.min(.5 / n, .1)));
    if (land === 0) {                 // everybody gets about the same number of provinces, the border runs between the capitals
      const w = new Float64Array(n), cn = new Float64Array(n), big = Array.from({ length: N }, (_, i) => fr ? cellsOf(i).length : 1), all = big.reduce((a, b) => a + b, 0); let st0 = M.w * .05; for (let q = 0; q < 160; q++) { cn.fill(0); for (let i = 0; i < N; i++) { let b = 0, bd = 1e9; for (let c = 0; c < n; c++) { const e = D(i, cap[c]) - w[c]; if (e < bd) { bd = e; b = c } } own[i] = b; cn[b] += big[i] } for (let c = 0; c < n; c++) w[c] += st0 * clamp((all / n - cn[c]) / (all / n), -1, 1); st0 *= .985 }
    } else {
      const grow = l => { let go = 1; const have = own.reduce((h, o) => (o >= 0 && h[o]++, h), new Array(n).fill(0)); while (go) { go = 0; for (const c of l) { if (have[c] >= small) continue; let b = -1, bd = 1e9; for (let i = 0; i < N; i++) if (own[i] === c) for (const e of LINK[i]) if (own[e.q] < 0) { const q = D(e.q, cap[c]) + (e.sea ? 120 : 0); if (q < bd) { bd = q; b = e.q } } if (b >= 0) { own[b] = c; have[c]++; go = 1 } } } };
      cap.forEach((i, c) => own[i] = c); const left = [];
      if (land === 2) { const L = R.map((r, c) => { const e = A.eras[r[5]]; let j = -1; if (r[5] === CK - 1) j = MOD0.findIndex(q => q.en === r[0]); else if (e) j = e.c.findIndex(q => q[0] === r[0]); const l = []; if (j >= 0) for (let i = 0; i < N; i++) if (e.own[i] === j) l.push(i); return [c, l] }).sort((a, b) => a[1].length - b[1].length); for (const [c, l] of L) { if (!l.length) left.push(c); for (const i of l) if (own[i] < 0) own[i] = c } } else left.push(...R.keys());
      grow(left)
    }
    cap.forEach((i, c) => own[i] = c)
  }
  const used = [], cols = R.map(r => { let c = r[2]; const df_ = (a, b) => { const u = hex(a), v = hex(b); return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) }; if (used.some(u => df_(u, c) < .32)) c = COLS.slice(0, 9).sort((a, b) => Math.min(...used.map(u => df_(u, b))) - Math.min(...used.map(u => df_(u, a))))[0]; used.push(c); return c });
  R.forEach((r, c) => { const id = 'y' + CK + '_' + c; if (r[5] === CK - 1) { FLAG[id] = FLAG[r[8]]; A.flags[id] = A.flags[r[8]] } else if (r[8] && HFI[r[8]]) { FLAG[id] = roundFlag(HFI[r[8]]); A.flags[id] = A.hf[r[8]] } else { const v = emblem(r[3], cols[c], r[4]); FLAG[id] = v; A.flags[id] = v.toDataURL() } });
  const same = R.map(r => R.filter(q => q[0] === r[0]).length > 1);   // Egypt three times: the year tells them apart
  A.eras[CK] = { y, c: R.map((r, c) => [same[c] ? `${r[0]} (${CYR[r[5]] < 0 ? -CYR[r[5]] + ' BC' : CYR[r[5]]})` : r[0], same[c] ? `${r[1]} (${CYR[r[5]] < 0 ? -CYR[r[5]] + ' ก่อน ค.ศ.' : CYR[r[5]]})` : r[1], cols[c], r[3], r[4], cap[c]]), own: Array.from(own), al: [1, 2, 3, 4].map(k => [...tm.keys()].filter(c => tm[c] === k)).filter(l => l.length > 1 && n > 2), war: n === 2 ? [[0, 1]] : tm.flatMap((a, i) => tm.flatMap((b, j) => i < j && a && b && a !== b ? [[i, j]] : [])), city: {}, site: PXY, g: fr ? 1 : 0, s: 1, cus: d, kk, yr: R.map(r => CYR[r[5]]) };
  THEMES[CK] = THEMES[kk]; if (fr) { const o = new Uint8Array(FN); for (let c = 0; c < FN; c++) if (F.pid[c] >= 0) { const q = own[F.pid[c]]; o[c] = q < 0 ? TRI + 1 : q + 1 } F.base[CK] = o }
  return true
}
{ const s0 = setEra, k0 = skills, u0 = unitName, y0 = styleOf, w0 = eraStart, c0 = crumble, f0 = fcrumble, a0 = setAl;
  setEra = k => { const e = store.era; s0(k); for (let c = 0; c < NAT; c++) C[c].yr = ERA.cus && ERA.yr[c]; if (k === CK) { store.era = e; NF = eFont(ERA.kk); document.documentElement.style.setProperty('--hf', NF) } };
  skills = () => { k0(); if (!ERA.cus) return; const n = new Int32Array(K); for (const c of home) n[c]++; const m = ERA.c.reduce((s, _, c) => s + n[c], 0) / ERA.c.length; ERA.c.forEach((_, c) => SK[c] = clamp(Math.pow(m / Math.max(1, n[c]), .15), .8, 1.45)) };   // a tiny country gets better soldiers, nobody wins just by being from a later age
  const inYear = (yr, f) => { if (yr === undefined || !ERA.cus) return f(); const y = ERA.y; ERA.y = yr; try { return f() } finally { ERA.y = y } };
  unitName = (c, sea) => inYear(C[c].yr, () => u0(c, sea)); styleOf = i => inYear(home[i] < NAT ? C[home[i]].yr : undefined, () => y0(i));   // everybody keeps the soldiers and the houses of their own time

/* ───────── D RULES ───────── */
  eraStart = () => { w0(); if (ERA.cus && ERA.c.length === 2) S.war[1] = S.war[K] = 1e6 };
  crumble = () => { if (!ERA.cus) c0() }; fcrumble = () => { if (!ERA.cus) f0() };
  setAl = (a, b, dur) => { if (dur && ERA.cus && ERA.c.length === 2 && a < 2 && b < 2) return; a0(a, b, dur) }   // two rivals never become friends
}

/* ───────── E SCREEN ───────── */
{ const d = document.createElement('div'); d.id = 'cus'; d.className = 'screen hide'; document.body.insertBefore(d, $('#pick')); const b = document.createElement('button'); b.id = 'mCus'; b.className = 'card'; $('#mGod').after(b) }
let cTab = 0, cSel = 0, cQ = '', cEra = CK - 1; const cMode = () => store.cm === 'god' ? 'god' : 'play';
let cDef = store.cdef && Array.isArray(store.cdef.n) ? store.cdef : { map: MAPID, land: 0, rnd: 0, n: [['Greek cities', oldE(1)], ['Mongols', oldE(7)]] }; cDef.n = cDef.n.filter(rosOf);
const vsHtml = d => d.n.map(q => { const r = rosOf(q); return `<span><img src="${rosFlag(r)}" alt=""><b>${esc(rosNm(r))}</b><small>${rosYr(r[5])}</small></span>` }).join(d.n.length === 2 ? '<em>VS</em>' : '');
function cusMenu() { save(); S.on = false; picking = -2; placing = null; for (const q of ['#menu', '#hud', '#pick', '#modal', '#cards', '#offer', '#eras', '#regs']) show(q, 0); show('#cus', 1); unhint(); uiCus(); sfx('click', .4) }
function uiCus() {
  const b = $('#cus'), sw = (l, on, f) => { const e = document.createElement('div'); e.className = 'rc'; e.append(...l.map((s, i) => { const q = document.createElement('button'); q.textContent = s; q.className = i === on ? 'on' : ''; q.onclick = () => { sfx('click', .3); f(i) }; return q })); return e }, pill = (s, f, k = 'pill') => { const e = document.createElement('button'); e.className = k; e.textContent = s; e.onclick = f; return e };
  const y = b.querySelector('.cg')?.scrollTop || 0; b.innerHTML = `<h2>${ct(0)}</h2><div class="ch"></div>`; const h = b.querySelector('.ch'); h.append(sw([ct(2, 0), ct(2, 1)], cTab, i => { cTab = i; uiCus() }), sw([ct(3, 0), ct(3, 1)], cMode() === 'god' ? 1 : 0, i => { store.cm = i ? 'god' : 'play'; saveStore(); uiCus() }));
  const row = document.createElement('div'), g = document.createElement('div'); row.className = 'row'; g.className = 'cg' + (cTab ? ' mk2' : '');
  if (!cTab) {
    CGOOD.forEach((d, i) => { const e = document.createElement('button'); e.className = 'cb' + (i === cSel ? ' on' : '') + (d.n.length === 2 ? ' vs' : ''); e.innerHTML = `<div>${vsHtml(d)}</div><i>${regName(d.map)}</i>`; e.onclick = () => cusGo(d); g.append(e) }); b.append(g); row.append(pill('🎲 ' + t('rand'), () => cusGo(cusRand())), pill(t('back'), cusBack))
  } else {
    const c = document.createElement('div'); c.className = 'cc'; cDef.n.forEach((q, i) => { const r = rosOf(q), e = document.createElement('div'), b = (s, f, l, z) => { const v = document.createElement('button'); v.textContent = s; v.title = l; if (z) v.style.cssText = z; v.onclick = () => { f(); sfx('click', .3); keepC(); uiCus() }; e.append(v) }; e.className = 'cp'; e.innerHTML = `<img src="${rosFlag(r)}" alt=""><b>${esc(rosNm(r))}</b><small>${rosYr(r[5])}</small>`;
      b('⚔ ' + (q[2] ? t('sk')[q[2] - 1] : it(11)), () => q[2] = ((q[2] | 0) + 1) % 5, '⚔'); if (cDef.n.length > 2) b(`${it(12)} ${q[3] ? 'ABCD'[q[3] - 1] : '–'}`, () => { q[2] |= 0; q[3] = ((q[3] | 0) + 1) % 5 }, it(12), 'border-color:' + TMC[q[3] | 0]); b('✕', () => cDef.n.splice(i, 1), '✕'); c.append(e) }); if (cDef.n.length < 2) c.append(ct(7)); b.append(c);
    const o = document.createElement('div'), sel_ = (lab, l, v, f) => { const e = document.createElement('label'), s = document.createElement('select'); e.append(lab, s); l.forEach(([k, n]) => s.add(new Option(n, k, false, String(k) === String(v)))); s.onchange = () => { f(s.value); keepC() }; o.append(e) }; o.className = 'co';
    sel_(ct(4, 1), A.regions.map(r => [r.id, regName(r.id)]), cDef.map, v => cDef.map = v); sel_(ct(4, 2), [0, 1, 2].map(i => [i, ct(5, i)]), cDef.land, v => cDef.land = +v); sel_(ct(4, 3), [0, 1].map(i => [i, ct(6, i)]), cDef.rnd, v => cDef.rnd = +v); sel_(it(10), CTR.map((m, i) => [i, '×' + m]), cDef.tr ?? 1, v => cDef.tr = +v); b.append(o);
    const f = document.createElement('div'), inp = document.createElement('input'); f.className = 'cf'; inp.placeholder = '🔎 ' + ct(4, 0); inp.value = cQ; inp.oninput = () => { cQ = inp.value; fill() }; f.append(inp, sw(CYR.map((_, k) => rosYr(k)), cEra, i => { cEra = i; cQ = ''; uiCus() })); b.append(f, g);
    const fill = () => { const q = cQ.trim().toLowerCase(), l = A.ros.filter(r => q ? (r[0] + ' ' + r[1] + ' ' + rosNm(r)).toLowerCase().includes(q) : r[5] === cEra).slice(0, 220); g.replaceChildren(...l.map(r => { const j = cDef.n.findIndex(e => e[0] === r[0] && e[1] === r[5]), e = document.createElement('button'); e.className = 'cn' + (j >= 0 ? ' on' : ''); e.innerHTML = `<img src="${rosFlag(r)}" alt=""><b>${esc(rosNm(r))}</b>${q ? `<small>${rosYr(r[5])}</small>` : ''}`; e.onclick = () => { if (j >= 0) cDef.n.splice(j, 1); else if (cDef.n.length < 8) cDef.n.push([r[0], r[5]]); else { hint(ct(7)); sfx('err', .4); return } sfx('click', .3); keepC(); uiCus() }; return e })) }; fill(); g.scrollTop = y;
    row.append(pill(t('start'), () => cusGo(cDef), 'big'), pill('🎲 ' + t('rand'), () => { const m = cDef.map; cDef = cusRand(); cDef.map = m; keepC(); uiCus(); sfx('click', .4) }), pill(t('back'), cusBack))
  } b.append(row); if (!cTab) g.scrollTop = y
}
const keepC = () => { store.cdef = cDef; saveStore() }, cusBack = () => { show('#cus', 0); toMenu() };
function cusRand() { const n = Math.random() < .55 ? 2 : 3 + rnd(4) | 0, l = []; while (l.length < n) { const k = rnd(CK) | 0, r = pick(A.ros.filter(e => e[5] === k)); if (r && !l.some(e => e[0] === r[0])) l.push([r[0], r[5]]) } return { map: pick(['classic', 'eurasia', 'oldworld', 'world'].filter(m => A.regions.some(r => r.id === m))), land: 0, rnd: 0, n: l } }
function cusGo(d) {
  if (d.n.length < 2) { hint(ct(7)); sfx('err', .5); return } d = JSON.parse(JSON.stringify(d)); if (d.map !== MAPID) { sessionStorage.cc1cus = JSON.stringify(d); store.map = d.map; show('#load', 1); comeBack('cus'); return }
  show('#cus', 0); if (!cusMake(d)) { cusMenu(); return } setEra(CK); cMode() === 'god' ? begin('god', -1) : startPick()
}

/* ───────── F SAVE + KEYS ───────── */
const cusSaved = () => { const o = store.save; if (o && o.cus && (o.map || 'classic') === MAPID && cusMake(o.cus.d, o.cus)) { setEra(CK); return true } };
{ const s0 = save, l0 = loadSave, r0 = regBoot, e0 = eraMenu, m0 = toMenu, u0 = uiAll, o0 = onKey, n0 = enter;
  save = () => { const on = S.on && !replaying && ERA.cus; s0(); if (on && store.save) { store.save.cus = { d: ERA.cus, own: ERA.own, cap: ERA.c.map(e => e[5]) }; saveStore() } };
  removeEventListener('pagehide', s0); addEventListener('pagehide', save);
  loadSave = () => { cusSaved(); l0() };
  regBoot = () => { const w = sessionStorage.cc1go; if (w === 'cus') { delete sessionStorage.cc1go; let d; try { d = JSON.parse(sessionStorage.cc1cus) } catch (e) { } delete sessionStorage.cc1cus; if (d) cusGo(d); return } if (cusSaved()) uiAll(); r0() };
  eraMenu = m => { if (ERA.cus && (picking > -2 || S.on || open('#modal'))) { cusMenu(); return } if (ERA.cus) setEra(eraVis().includes(store.era) ? store.era : CK - 1); e0(m) };
  toMenu = () => { const on = S.on; show('#cus', 0); if (!on && !(ERA.cus && store.save && store.save.cus)) cusSaved(); m0() };
  enter = () => { show('#cus', 0); n0() };
  uiAll = () => { u0(); $('#mCus').innerHTML = `<img src="${A.icons['crossed-axes']}" alt=""><b>${ct(0)}</b><span>${ct(1)}</span>`; if (open('#cus')) uiCus() };
  $('#mCus').onclick = () => { audioOn(); cusMenu() }; $('#mCont').onclick = () => { audioOn(); loadSave() };
  onKey = e => {
    const c = e.code; if (open('#menu') && !open('#modal') && !e.ctrlKey && (c === 'Digit3' || c === 'Digit4' || c === 'Numpad3' || c === 'Numpad4')) { if (c.endsWith('3')) $('#mCus').click(); else if (open('#mCont')) $('#mCont').click(); return }
    if (!open('#cus') || open('#modal')) return o0(e); if (c === 'Escape') { cusBack(); return } if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.ctrlKey || e.metaKey) return;
    if (c === 'Tab') { e.preventDefault(); store.cm = cMode() === 'god' ? 'play' : 'god'; saveStore(); sfx('click', .3); uiCus(); return } if (c === 'Digit1' || c === 'Digit2') { cTab = +c[5] - 1; sfx('click', .3); uiCus(); return } if (c === 'KeyR') { document.querySelector('#cus .row .pill').click(); return }
    if (cTab) { if (c === 'Enter') { e.preventDefault(); cusGo(cDef) } return } const w = getComputedStyle($('#cus .cg')).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, KeyD: 1, ArrowLeft: -1, KeyA: -1, ArrowDown: w, KeyS: w, ArrowUp: -w, KeyW: -w }[c];
    if (d) { e.preventDefault(); cSel = clamp(cSel + d, 0, CGOOD.length - 1); sfx('click', .3); document.querySelectorAll('.cb').forEach((q, i) => { q.classList.toggle('on', i === cSel); if (i === cSel) q.scrollIntoView({ block: 'nearest' }) }) } else if (c === 'Enter' || c === 'Space') { e.preventDefault(); cusGo(CGOOD[cSel]) }
  } }
Object.assign(G, { cusMenu, cusGo, cusMake, cusRand, CPRE, CGOOD, CK, onKey, toMenu, startPick, begin, save, uiAll });
