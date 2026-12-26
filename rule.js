'use strict';
/* EMPIRES REDRAWN part 13 — a freer god mode.
   A texts  B rules of the world  C undo  D countries: place, change, swap, merge  E windows  F buttons + keys  G save
   Everything about one game sits in S.gx, so a new game always starts with the normal rules */

/* ───────── A TEXTS ───────── */
// group | tools | rules | war | borders | on off | blessings | random disasters | country window | hints
const FTX = {
  en: 'Freedom|Undo~World rules~Change country~Place any country~Make allies~Swap lands~Merge countries|War~Borders~Rebellions~Troop growth~Army speed~Strength of powers~Size of powers~Blessings last~Random disasters|Normal~Nobody fights~Everyone fights|Can change~Locked|On~Off|Normal~Forever|Off~Sometimes~Often|Troops~Soldier skill~Can never lose land~Never attacks~Capital here~Delete country~Play as this country~Back to god~Blessings|Click a country~Now click the second country~Click the map to place it~Nothing to undo~Undone~Size of land~Back to normal',
  th: 'อิสระ|ย้อนกลับ~กฎของโลก~แก้ไขประเทศ~วางประเทศไหนก็ได้~จับเป็นพันธมิตร~สลับดินแดน~รวมประเทศ|สงคราม~พรมแดน~กบฏแยกดินแดน~ทหารเพิ่มเร็วแค่ไหน~ความเร็วกองทัพ~ความแรงของพลัง~ขนาดของพลัง~พรอยู่นานแค่ไหน~ภัยพิบัติสุ่ม|ปกติ~ห้ามรบกัน~รบกันทั้งโลก|เปลี่ยนได้~ล็อกไว้|มี~ไม่มี|ปกติ~ตลอดไป|ปิด~นานๆ ที~บ่อยๆ|ทหาร~ฝีมือทหาร~ไม่มีวันเสียดินแดน~ไม่บุกใคร~ตั้งเมืองหลวงตรงนี้~ลบประเทศ~เล่นเป็นประเทศนี้~กลับเป็นพระเจ้า~พร|คลิกประเทศที่ต้องการ~คลิกประเทศที่สอง~คลิกบนแผนที่เพื่อวาง~ไม่มีอะไรให้ย้อน~ย้อนกลับแล้ว~ขนาดดินแดน~กลับเป็นปกติ',
  zh: '自由|撤销~世界规则~修改国家~放置任意国家~结为盟友~交换领土~合并国家|战争~边界~叛乱~兵力增长~行军速度~神力强度~神力范围~祝福持续~随机灾害|正常~禁止战争~全面混战|可改变~锁定|有~无|正常~永久|关~偶尔~经常|兵力~士兵素质~永不失地~从不进攻~定都于此~删除国家~扮演该国~变回神~祝福|点击一个国家~再点击第二个国家~点击地图放置~没有可撤销的~已撤销~领土大小~恢复正常',
  es: 'Libertad|Deshacer~Reglas del mundo~Cambiar país~Poner cualquier país~Hacer aliados~Cambiar tierras~Unir países|Guerra~Fronteras~Rebeliones~Crecimiento de tropas~Velocidad del ejército~Fuerza de los poderes~Tamaño de los poderes~Duración de bendiciones~Desastres al azar|Normal~Nadie lucha~Todos luchan|Cambian~Bloqueadas|Sí~No|Normal~Para siempre|No~A veces~A menudo|Tropas~Calidad de soldados~Nunca pierde tierra~Nunca ataca~Capital aquí~Borrar país~Jugar con este país~Volver a ser dios~Bendiciones|Haz clic en un país~Ahora en el segundo país~Haz clic en el mapa para ponerlo~Nada que deshacer~Deshecho~Tamaño de la tierra~Volver a lo normal',
  pt: 'Liberdade|Desfazer~Regras do mundo~Mudar país~Colocar qualquer país~Tornar aliados~Trocar terras~Unir países|Guerra~Fronteiras~Rebeliões~Crescimento das tropas~Velocidade do exército~Força dos poderes~Tamanho dos poderes~Duração das bênçãos~Desastres aleatórios|Normal~Ninguém luta~Todos lutam|Mudam~Travadas|Sim~Não|Normal~Para sempre|Não~Às vezes~Sempre|Tropas~Qualidade dos soldados~Nunca perde terra~Nunca ataca~Capital aqui~Apagar país~Jogar com este país~Voltar a ser deus~Bênçãos|Clique em um país~Agora clique no segundo país~Clique no mapa para colocar~Nada para desfazer~Desfeito~Tamanho da terra~Voltar ao normal',
  fr: 'Liberté|Annuler~Règles du monde~Modifier un pays~Placer un pays~Créer une alliance~Échanger les terres~Fusionner|Guerre~Frontières~Révoltes~Croissance des troupes~Vitesse des armées~Force des pouvoirs~Taille des pouvoirs~Durée des bénédictions~Désastres au hasard|Normal~Personne ne se bat~Tous se battent|Mobiles~Bloquées|Oui~Non|Normal~Toujours|Non~Parfois~Souvent|Troupes~Qualité des soldats~Ne perd jamais de terre~N’attaque jamais~Capitale ici~Supprimer le pays~Jouer ce pays~Redevenir dieu~Bénédictions|Cliquez sur un pays~Cliquez sur le deuxième pays~Cliquez sur la carte pour le placer~Rien à annuler~Annulé~Taille du territoire~Revenir à la normale',
  de: 'Freiheit|Rückgängig~Weltregeln~Land ändern~Beliebiges Land setzen~Verbünden~Gebiete tauschen~Länder vereinen|Krieg~Grenzen~Aufstände~Truppenwachstum~Armeetempo~Stärke der Kräfte~Größe der Kräfte~Dauer der Segen~Zufällige Katastrophen|Normal~Niemand kämpft~Alle kämpfen|Veränderbar~Gesperrt|Ja~Nein|Normal~Für immer|Aus~Manchmal~Oft|Truppen~Können der Soldaten~Verliert nie Land~Greift nie an~Hauptstadt hier~Land löschen~Dieses Land spielen~Wieder Gott sein~Segen|Klicke auf ein Land~Klicke auf das zweite Land~Klicke auf die Karte zum Setzen~Nichts rückgängig zu machen~Rückgängig gemacht~Größe des Gebiets~Zurück auf normal',
  ru: 'Свобода|Отменить~Правила мира~Изменить страну~Поставить любую страну~Сделать союзниками~Обменять земли~Объединить страны|Война~Границы~Восстания~Рост войск~Скорость армий~Сила способностей~Размер способностей~Длительность благословений~Случайные бедствия|Обычно~Никто не воюет~Воюют все|Меняются~Закрыты|Да~Нет|Обычно~Навсегда|Нет~Иногда~Часто|Войска~Умение солдат~Не теряет земли~Никогда не нападает~Столица здесь~Удалить страну~Играть за неё~Снова стать богом~Благословения|Нажмите на страну~Теперь на вторую страну~Нажмите на карту, чтобы поставить~Нечего отменять~Отменено~Размер земли~Вернуть как было',
  ja: '自由|元に戻す~世界のルール~国を変える~好きな国を置く~同盟させる~領土を交換~国を合体|戦争~国境~反乱~兵の増え方~軍の速さ~力の強さ~力の大きさ~祝福の長さ~ランダム災害|普通~戦争禁止~全員が戦う|変わる~固定|あり~なし|普通~永遠|なし~時々~何度も|兵力~兵の強さ~領土を失わない~攻撃しない~ここを首都に~国を消す~この国で遊ぶ~神に戻る~祝福|国をクリック~2つ目の国をクリック~地図をクリックして置く~戻すものがない~元に戻した~領土の大きさ~普通に戻す',
  ko: '자유|되돌리기~세계 규칙~나라 바꾸기~아무 나라나 놓기~동맹 맺기~영토 교환~나라 합치기|전쟁~국경~반란~병력 증가~군대 속도~힘의 세기~힘의 크기~축복 시간~무작위 재해|보통~전쟁 금지~모두 전쟁|바뀜~잠금|있음~없음|보통~영원히|없음~가끔~자주|병력~병사 실력~땅을 잃지 않음~공격하지 않음~여기를 수도로~나라 삭제~이 나라로 플레이~신으로 돌아가기~축복|나라를 클릭하세요~두 번째 나라를 클릭하세요~지도를 클릭해 놓으세요~되돌릴 것이 없음~되돌림~영토 크기~보통으로',
  id: 'Bebas|Urungkan~Aturan dunia~Ubah negara~Taruh negara apa saja~Jadikan sekutu~Tukar wilayah~Gabungkan negara|Perang~Perbatasan~Pemberontakan~Pertumbuhan pasukan~Kecepatan pasukan~Kekuatan sihir~Ukuran sihir~Lama berkah~Bencana acak|Biasa~Tidak ada perang~Semua berperang|Bisa berubah~Terkunci|Ada~Tidak|Biasa~Selamanya|Mati~Kadang~Sering|Pasukan~Keahlian tentara~Tak pernah kehilangan wilayah~Tak pernah menyerang~Ibu kota di sini~Hapus negara~Mainkan negara ini~Kembali jadi dewa~Berkah|Klik sebuah negara~Sekarang klik negara kedua~Klik peta untuk menaruh~Tidak ada yang diurungkan~Sudah diurungkan~Ukuran wilayah~Kembali normal' };
const fr_ = (i, j) => { const s = (FTX[lang] || FTX.en).split('|')[i]; return j === undefined ? s : s.split('~')[j] };
const FK = ['undo', 'rule', 'edit', 'spawn', 'link', 'swap', 'merge'], FIC = { undo: 'greset', rule: 'gears', edit: 'key', spawn: 'flag-objective', link: 'ally', swap: 'gswap', merge: 'gmerge' }, FKEY = { rule: ['Y', 'KeyY'], edit: ['U', 'KeyU'], spawn: ['I', 'KeyI'], link: [',', 'Comma'], swap: ['.', 'Period'], merge: ['/', 'Slash'] }, PAIR = { g_link: 1, g_swap: 1, g_merge: 1 };
for (const l in TXT) { const q = (FTX[l] || FTX.en).split('|'); TXT[l].gcat = [...TXT[l].gcat, q[0]]; q[1].split('~').forEach((s, i) => TXT[l]['g_' + FK[i]] = s) }
{ const S_ = { greset: '<path d="M52 22v20h22a30 30 0 0 1 0 60H34V88h40a16 16 0 0 0 0-32H52v20L18 49z"/>', gswap: '<path d="M80 18l32 26-32 26V54H20V34h60zM48 58v16h60v20H48v16L16 84z"/>', gmerge: '<path d="M10 52h26V34l28 30-28 30V76H10zM118 52H92V34L64 64l28 30V76h26z"/><path d="M58 14h12v24H58zM58 90h12v24H58z"/>' };
  for (const k in S_) { A.icons[k] = 'data:image/svg+xml;base64,' + btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><g fill="#fff">${S_[k]}</g></svg>`) } }
for (const k of FK) { TOOLS.push(['g_' + k, FIC[k], 0, -1]); KEYOF['g_' + k] = k === 'undo' ? '^Z' : '⇧' + FKEY[k][0] }
GCAT.push(['hand', 'g_undo', 'g_rule', 'g_edit', 'g_spawn', 'g_link', 'g_swap', 'g_merge', 'paint']);
for (const k of ['quake', 'volc', 'fire', 'ice', 'dry', 'bolt', 'bugs', 'bomb', 'gas']) RAPID['g_' + k] = .35;   // hold and sweep over the map

/* ───────── B RULES OF THE WORLD ───────── */
const RUL = [['war', [0, 1, 2], 0, 3], ['lock', [0, 1], 0, 4], ['calm', [0, 1], 0, 5], ['grow', [0, .5, 1, 3, 10], 1], ['fast', [.5, 1, 2, 4], 1], ['pow', [.5, 1, 2, 4], 1], ['size', [.5, 1, 2, 3], 1], ['ever', [0, 1], 0, 6], ['luck', [0, 1, 2], 0, 7]];
const freshGx = () => ({ r: Object.fromEntries(RUL.map(q => [q[0], q[2]])), im: {}, zz: {}, id: {} });
const rul = k => S.gx && S.mode === 'god' ? S.gx.r[k] : RUL.find(q => q[0] === k)[2], gxOn = () => S.gx && S.mode === 'god';
{ const g0 = bGrow, f0 = bFast, w0 = atWar, d0 = declare, c0 = crumble, f1 = fcrumble, t0 = think, t1 = fthink, i0 = impact, n0 = nukeHit;
  bGrow = c => g0(c) * rul('grow'); bFast = c => f0(c) * rul('fast'); gPow = () => rul('pow'); gRad = () => rul('size'); gLast = s => rul('ever') ? 1e8 : s;
  // a = who attacks. Every fight in both kinds of maps asks this first
  atWar = (a, b) => { if (!gxOn() || a === b) return w0(a, b); const x1 = S.gx, r = x1.r; if (r.lock || x1.im[b] || x1.zz[a]) return false; if (a < REB && b < REB && r.war) return r.war === 2 && !isAl(a, b); return w0(a, b) };
  declare = (a, b, dur, loud) => { if (gxOn() && (S.gx.r.lock || S.gx.r.war)) return; d0(a, b, dur, loud) };
  crumble = () => { if (!rul('calm') && !rul('lock')) c0() }; fcrumble = () => { if (!rul('calm') && !rul('lock')) f1() };
  think = c => { if (!(gxOn() && S.gx.zz[c])) t0(c) }; fthink = (c, me) => { if (!(gxOn() && S.gx.zz[c])) t1(c, me) };
  const more = i => { if (rul('pow') !== 1 || rul('size') !== 1) for (const j of sitesIn(P[i].x, P[i].y, 170 * gRad())) if (j !== i) S.tr[j] *= gPow() > 1 || gRad() > 1 ? Math.pow(.6, gPow()) : 1 };
  impact = i => { i0(i); more(i) }; nukeHit = i => { n0(i); more(i) } }
const LUCK = ['quake', 'volc', 'fire', 'ice', 'dry', 'bolt', 'bugs']; let luckT = 0;
{ const s0 = step; step = dt => { s0(dt); if (!S.on || S.pick || !gxOn()) return; const r = S.gx.r; if (r.war === 2) S.tru.fill(0); if (r.luck && (luckT -= dt) < 0) { luckT = rnd(.6, 1.4) * (r.luck === 1 ? 14 : 4); const k = pick(LUCK), i = rnd(N) | 0; gcast(k, i); toast(gNm('g_' + k) + ' · ' + nm(S.own[i]), S.own[i]) } } }
{ const n0 = newGame; newGame = (...a) => { S.gx = null; n0(...a); S.gx = freshGx(); undoL.length = 0; luckT = 3 } }

/* ───────── C UNDO: a copy of the world before every act of god ───────── */
const undoL = [], UK = ['own', 'tr', 'cap', 'alive', 'war', 'tru', 'al', 'gold', 'bl', 'rad', 'sh', 'pl', 'stun', 'bf', 'brn', 'sup', 'next']; let undoAt = 0;
const idOf = o => ({ id: o.id, en: o.en, th: o.th, col: o.col, rgb: o.rgb, ic: o.ic, cu: o.cu, d: o.d });
function shot() {                    // many hits in one long press count as one step
  const n = performance.now(), go = n - undoAt < 700; undoAt = n; if (go || !gxOn()) return; const u = { t: S.t, me: S.me, lost: S.lost, gx: JSON.stringify(S.gx), zn: S.zn.map(z => ({ ...z })), arm: S.arm.map(a => ({ ...a })), sk: SK.slice(), id: C.map(idOf) }; for (const k of UK) u[k] = S[k].slice();
  if (FR) { u.g = F.own.slice(); u.pool = F.pool.slice(); for (const e of F.ord) u.pool[e.o] += e.n; for (const e of u.arm) u.pool[e.o] += e.n; u.arm = [] } undoL.push(u); if (undoL.length > 12) undoL.shift()
}
const fresh = () => { undoAt = 0 };
function undo() {
  const u = undoL.pop(); if (!u) { hint(fr_(9, 3)); sfx('err', .4); return false } const old = S.own; for (const k of UK) S[k] = u[k]; S.t = u.t; S.me = u.me; S.lost = u.lost; S.gx = JSON.parse(u.gx); S.zn = u.zn; S.arm = u.arm; SK.set(u.sk); evq.length = swarm.length = crk.length = mets.length = nukes.length = twist.length = 0; S.hist = S.hist.filter(q => (q.t ?? 0) <= S.t);
  C.forEach((o, c) => { if (o.id !== u.id[c].id || o.col !== u.id[c].col) wipe(c); Object.assign(o, u.id[c]) }); if (FR) { F.ord.length = 0; F.hist = F.hist.filter(q => q.t <= S.t); F.pool.set(u.pool); putAll(u.g) } settle(old); undoAt = 0; S.mk = -1; sfx('click', .5, .7); hint(fr_(9, 4)); uiAll(); return true
}
const wipe = c => { for (const k in SPR) if (k.endsWith('_' + c)) delete SPR[k]; LB[c] = null };
function settle(old) {               // after the map was changed by hand: count everything again
  if (FR) { fscan(); freeStats(); fcaps(); syncTr() } else { for (let i = 0; i < N; i++) if (S.own[i] !== old[i]) setAnim(i, S.own[i], old[i], P[i].x, P[i].y); supply(); stats() }
}

/* ───────── D COUNTRIES ───────── */
function relabel(f) {                // gives land to other owners without any fighting
  const old = S.own.slice(); if (FR) { for (const e of F.ord) F.pool[e.o] += e.n; F.ord.length = 0; const o = F.own.slice(); for (let c = 0; c < FN; c++) if (o[c]) o[c] = f(o[c] - 1) + 1; putAll(o) } for (let i = 0; i < N; i++) S.own[i] = f(old[i]); return () => settle(old)
}
function gone(c) { S.alive[c] = false; S.cap[c] = -1; S.gold[c] = 0; if (FR) F.pool[c] = 0; S.arm = S.arm.filter(a => a.o !== c); for (let k = 0; k < 8; k++) S.bf[c * 8 + k] = 0; delete S.gx.im[c]; delete S.gx.zz[c]; if (S.me === c) { S.me = -1; S.lost = false } }
function swapL(a, b) { const done = relabel(o => o === a ? b : o === b ? a : o), k = S.cap[a]; S.cap[a] = S.cap[b]; S.cap[b] = k; done(); for (const c of [a, b]) if (S.cap[c] >= 0) burst(P[S.cap[c]].x, P[S.cap[c]].y, C[c].col, 30); banner(nm(a) + ' ⇄ ' + nm(b), a); sfx('magic', .6) }
function mergeL(a, b) { const done = relabel(o => o === b ? a : o); if (FR) F.pool[a] += F.pool[b]; for (const e of S.arm) if (e.o === b) e.o = a; gone(b); done(); banner(nm(a) + ' + ' + nm(b), a); sfx('gong', .6); if (S.cap[a] >= 0) fireworks(P[S.cap[a]].x, P[S.cap[a]].y); uiAll() }
function wipeOut(c) { const l = landsOf(c), done = relabel(o => o === c ? TRI : o); gone(c); done(); for (const i of l.slice(0, 40)) burst(P[i].x, P[i].y, '#d8d2c4', 5); toast(t('fell')(nm(c)), c); sfx('far', .5); uiAll() }
function setCap(c, i) { S.cap[c] = i; if (FR && !S.bl[i]) S.bl[i] = 1; const p = P[i]; rings.push({ x: p.x, y: p.y, u: 0, r: 70, c: '#ffd76a' }); floatTxt(p.x, p.y - 12, '♛', '#ffd76a'); sfx('bell', .5); settle(S.own) }
const slotAny = () => { const free = c => !S.alive[c] && c !== S.me && !(FR ? F.cnt[c] : st.n[c]) && !S.arm.some(a => a.o === c); for (let c = 0; c < REB; c++) if (free(c) && C[c].en === '?') return c; for (let c = NAT; c < REB; c++) if (free(c)) return c; for (let c = 0; c < NAT; c++) if (free(c)) return c; return -1 };
function putRos(c, r) {              // a real country from any year takes an empty place in the list
  const id = 'g' + c + '_' + r[5] + r[0].replace(/\W/g, ''); if (!FLAG[id]) { if (r[5] === CK - 1 && FLAG[r[8]]) { FLAG[id] = FLAG[r[8]]; A.flags[id] = A.flags[r[8]] } else if (r[8] && HFI[r[8]]) { FLAG[id] = roundFlag(HFI[r[8]]); A.flags[id] = A.hf[r[8]] } else { const v = emblem(r[3], r[2], r[4]); FLAG[id] = v; A.flags[id] = v.toDataURL() } }
  Object.assign(C[c], { id, en: r[0], th: r[1], col: r[2], rgb: hex(r[2]), ic: r[3], cu: r[4], d: 0 }); SK[c] = 1.1; wipe(c); S.gx.id[c] = { ros: [r[0], r[5]] };
  for (let d = 0; d < K; d++) for (const k of ['war', 'al', 'tru']) S[k][c * K + d] = S[k][d * K + c] = 0; S.stun[c] = 0; for (let k = 0; k < 8; k++) S.bf[c * 8 + k] = 0; delete S.gx.im[c]; delete S.gx.zz[c]
}
function edit1(c, d) { const o = C[c], q = S.gx.id[c] || (S.gx.id[c] = {}); if (d.n) o.en = o.th = q.n = d.n; if (d.c) { o.col = q.c = d.c; o.rgb = hex(d.c) } wipe(c) }
const landN = [1, 4, 10, 25]; let spawnN = 1, newC = null;
function placeNew(i) {
  const c = slotAny(); if (c < 0 || !newC) { setTool('hand'); return } putRos(c, newC); foundNation(c, i, Math.max(1, Math.min(landN[spawnN], N >> 1))); if (FR) F.pool[c] = Math.max(F.pool[c], 60); stats()
}
{ const n0 = newTool, u0 = useTool, c0 = chaos;
  newTool = i => {
    if (!tool.startsWith('g_') || !FK.includes(tool.slice(2))) return n0(i); const o = S.own[i];
    if (tool === 'g_spawn') { placeNew(i); return true } if (o >= REB) { hint(fr_(9, 0)); return false }
    if (tool === 'g_edit') { editWin(o, i); return true }
    if (sel < 0 || !S.alive[sel]) { sel = o; hint(nm(o) + ' · ' + fr_(9, 1), 1); sfx('click', .5); return true } if (sel === o) return true; const a = sel; sel = -1;
    if (tool === 'g_link') { setAl(a, o, 1e8); S.tru[a * K + o] = S.tru[o * K + a] = 0; toast('🤝 ' + nm(a) + ' + ' + nm(o), a); for (const c of [a, o]) if (S.cap[c] >= 0) burst(P[S.cap[c]].x, P[S.cap[c]].y, '#8fd0ff', 20); sfx('magic', .5) } else if (tool === 'g_swap') swapL(a, o); else mergeL(a, o);
    hint(fr_(9, 0), 1); return true };
  useTool = (i, first) => { if (isGod() && tool !== 'hand' && tool !== 'ally') { if (tool !== 'g_edit' && !((tool === 'war' || tool === 'paint' || PAIR[tool]) && sel < 0)) shot(); if (tool === 'war' && first && sel >= 0 && S.gx && (S.gx.r.lock || S.gx.r.war)) S.gx.r.lock = S.gx.r.war = 0 } u0(i, first) };
  chaos = () => { if (isGod()) shot(); c0() } }
fx.addEventListener('pointerdown', fresh, true);

/* ───────── E WINDOWS ───────── */
const seg = (k, l, on) => `<div class="sg" data-q="${k}">${l.map((s, i) => `<button data-i="${i}" class="${i === on ? 'on' : ''}">${s}</button>`).join('')}</div>`, xN = v => '×' + (v === .5 ? '½' : v);
const segs = f => { for (const b of document.querySelectorAll('#modal .sg button')) b.onclick = () => { const g = b.parentNode; for (const e of g.children) e.classList.toggle('on', e === b); sfx('click', .4); f(g.dataset.q, +b.dataset.i, b) } };
function paused() { const sp = S.speed; setSpeed(0); return () => setSpeed(sp) }
function ruleWin() {
  if (!isGod() || open('#modal')) return; const back = paused(), r = S.gx.r; fresh(); let did = 0;
  const B = [[t('close'), back, 1], [fr_(9, 6), () => { shot(); S.gx.r = freshGx().r; back() }]]; if (S.me >= 0) B.push([fr_(8, 7), () => { S.me = -1; S.lost = false; back(); uiAll() }]);
  modal(fr_(1, 1), `<div class="gx">${RUL.map((q, i) => `<b>${fr_(2, i)}</b>${seg(q[0], q[1].map((v, j) => q[3] ? fr_(q[3], j) : xN(v)), q[1].indexOf(r[q[0]]))}`).join('')}</div>`, B);
  $('#modal .box').classList.add('wide'); segs((k, i) => { if (!did) { did = 1; fresh(); shot() } S.gx.r[k] = RUL.find(q => q[0] === k)[1][i]; if (k === 'luck') luckT = 1 })
}
function editWin(c, i) {
  if (open('#modal')) return; const back = paused(), sk = [.5, 1, 1.5, 2.5], g = S.gx; let did = 0; const first = () => { if (!did) { did = 1; fresh(); shot() } }, act = f => () => { first(); f(); back(); uiAll() }, tot = () => fmt(FR ? F.pool[c] : st.tr[c]);
  modal(flagImg(c) + ' ' + esc(nm(c)), `<div class="gx"><b><input type="color" value="${C[c].col}" aria-label="${t('gbr')[3]}"></b><input class="gn" maxlength="24" aria-label="${t('mkn')}">
<b>${fr_(8, 0)} <em>${tot()}</em></b>${seg('tr', ['0', '×½', '×2', '×10'], -1)}<b>${fr_(8, 1)}</b>${seg('sk', sk.map(xN), sk.reduce((b, v, j) => Math.abs(v - SK[c]) < Math.abs(sk[b] - SK[c]) ? j : b, 0))}<b>${fr_(8, 2)}</b>${seg('im', ['✕', '✓'], g.im[c] ? 1 : 0)}<b>${fr_(8, 3)}</b>${seg('zz', ['✕', '✓'], g.zz[c] ? 1 : 0)}<b>${fr_(8, 8)}</b><div class="sg bs">${BF.map((k, j) => `<button data-b="${j}" class="${bon(c, j) ? 'on' : ''}"><img src="${A.icons[GIC[k]]}" alt="">${gNm('g_' + k)}</button>`).join('')}</div></div>`,
    [[t('close'), () => { back(); uiAll() }, 1], [fr_(8, 4), act(() => setCap(c, i))], [fr_(8, 6), act(() => possess(c))], [fr_(8, 5), act(() => wipeOut(c))]]);
  $('#modal .box').classList.add('wide'); const n = $('#modal .gn'); n.value = nm(c); n.onchange = () => { const v = n.value.trim(); if (v && v !== nm(c)) { first(); edit1(c, { n: v }) } }; $('#modal input[type=color]').onchange = e => { first(); edit1(c, { c: e.target.value }) };
  segs((k, v, b) => { if (b.dataset.b) return; first(); if (k === 'tr') { b.classList.remove('on'); const m = [0, .5, 2, 10][v]; if (FR) { F.pool[c] = Math.min(1e6, F.pool[c] * m); syncTr(); freeStats() } else { for (const j of landsOf(c)) S.tr[j] = Math.min(1e5, S.tr[j] * m); stats() } $('#modal .gx em').textContent = tot() } else if (k === 'sk') SK[c] = sk[v]; else if (v) g_()[k][c] = 1; else delete g_()[k][c] }); function g_() { return S.gx }
  for (const b of document.querySelectorAll('#modal .bs button')) b.onclick = () => { first(); const k = c * 8 + +b.dataset.b, on = !bon(c, +b.dataset.b); S.bf[k] = on ? S.t + gLast(90) : 0; b.classList.toggle('on', on); sfx('click', .4) }
}
function spawnWin(paint) {           // every country of every year
  if (!isGod() || open('#modal')) return; const back = paused(); let q = ''; const l = A.ros.filter(r => r[0] !== '?').map(r => [r, (rosNm(r) + ' ' + r[0] + ' ' + r[1] + ' ' + rosYr(r[5])).toLowerCase()]);
  modal(fr_(1, 3), `<input class="gn" aria-label="${ct(4, 0)}" placeholder="${ct(4, 0)}">${paint ? '' : `<div class="gx"><b>${fr_(9, 5)}</b>${seg('n', ['S', 'M', 'L', 'XL'], spawnN)}</div>`}<div class="wl"></div>`, [[t('close'), () => { back(); setTool('hand') }]]); $('#modal .box').classList.add('wide'); segs((k, i) => spawnN = i);
  const draw = () => { const g = $('#modal .wl'), f = l.filter(e => e[1].includes(q)); g.replaceChildren(...f.slice(0, 60).map(([r]) => { const b = document.createElement('button'); b.innerHTML = `<img src="${rosFlag(r)}" alt=""><b>${esc(rosNm(r))}</b><span>${rosYr(r[5])}</span>`; b.onclick = () => { show('#modal', 0); back(); sfx('click', .4); newC = r; if (paint) paintNew(); else { tool = 'g_spawn'; sel = -1; uiTools(); hint(rosNm(r) + ' · ' + fr_(9, 2), 1) } }; return b })) };
  const n = $('#modal .gn'); n.oninput = () => { q = n.value.trim().toLowerCase(); draw() }; draw()
}
function paintNew() { const c = slotAny(); if (c < 0) return; fresh(); shot(); putRos(c, newC); tool = 'paint'; sel = c; hint(t('pp2')(nm(c)), 1); uiTools() }

/* ───────── F BUTTONS + KEYS ───────── */
gCat = 4;
{ const s0 = setTool, c0 = castKey, o0 = onKey, u0 = uiTools, v0 = uiSpeed;
  setTool = k => { if (isGod()) { if (k === 'g_undo') { undo(); return } if (k === 'g_rule') { ruleWin(); return } if (k === 'g_spawn') { spawnWin(); return } } s0(k); if (isGod() && (k === 'g_edit' || PAIR[k])) hint(fr_(9, 0), 1) };
  castKey = k => { if (!isGod() || !k.startsWith('g_') || !FK.includes(k.slice(2))) return c0(k); const i = ptr && !ptr.touch ? hov : -1; if (k === 'g_undo' || k === 'g_rule' || k === 'g_spawn') { setTool(k); return } if (PAIR[k]) { if (tool !== k) setTool(k); if (i >= 0) useTool(i, true); return } c0(k) };
  onKey = e => {
    if (isGod() && open('#modal') && document.querySelector('#modal .gx, #modal .gn') && e.code === 'Escape') { e.preventDefault(); const b = $('#modal .big') || $('#modal .row button'); b.click(); return }   // Esc only closes, never deletes
    if (isGod() && !replaying && !open('#modal') && e.target.tagName !== 'INPUT') { const c = e.code; if (!e.repeat) fresh();
      if ((e.ctrlKey || e.metaKey) && c === 'KeyZ') { e.preventDefault(); if (!e.repeat) undo(); return }
      if (!e.ctrlKey && !e.metaKey && !e.altKey) { if (c === 'Backslash') { if (!e.repeat) setGCat(4); return } if (e.shiftKey) { for (const k in FKEY) if (FKEY[k][1] === c) { e.preventDefault(); if (!e.repeat) castKey('g_' + k); return } const g = c.startsWith('Key') && GKEY[c[3]]; if (g && !e.repeat && RAPID['g_' + g]) { castKey('g_' + g); rk = { k: 'g_' + g, c, t: .5, i: hov }; return } } } }
    o0(e) };
  uiTools = () => { u0(); if (!isGod() || tool !== 'paint') return; const b = document.createElement('button'); b.textContent = '＋ ' + fr_(1, 3); b.onclick = () => spawnWin(true); $('#gbr').append(b) };
  uiSpeed = () => { v0(); if (S.mode !== 'god') return; const b = document.createElement('button'); b.textContent = '8x'; b.setAttribute('aria-label', '8x'); b.className = S.speed === 8 ? 'on' : ''; b.onclick = () => { setSpeed(8); sfx('click', .4) }; $('#speed').append(b) } }

/* ───────── G SAVE ───────── */
{ const s0 = save, l0 = loadSave;
  save = () => { const on = S.on && !replaying && S.gx && S.mode === 'god'; s0(); if (!on || !store.save) return; const sk = {}, bf = []; for (let c = 0; c < REB; c++) { if (S.alive[c]) sk[c] = +SK[c].toFixed(3); for (let k = 0; k < 6; k++) if (bon(c, k)) bf.push([c * 8 + k, Math.round(S.bf[c * 8 + k] - S.t)]) } store.save.gx = { ...S.gx, sk, bf }; saveStore() };
  removeEventListener('pagehide', s0); addEventListener('pagehide', save);
  loadSave = () => { const v = store.save && store.save.gx; l0(); if (!v || !S.on || S.mode !== 'god') return; const { sk, bf, ...g } = v; S.gx = Object.assign(freshGx(), g);
    for (const c in g.id) { const q = g.id[c]; if (q.ros) { const r = rosOf(q.ros); if (r) { const w = ['war', 'al', 'tru'].map(k => S[k].slice()), im = g.im[c], zz = g.zz[c]; putRos(+c, r); ['war', 'al', 'tru'].forEach((k, j) => S[k] = w[j]); if (im) S.gx.im[c] = im; if (zz) S.gx.zz[c] = zz } } if (q.n || q.c) { S.gx.id[c] = q; edit1(+c, q) } }
    for (const c in sk) SK[c] = sk[c]; for (const [k, d] of bf) S.bf[k] = S.t + d; uiAll() } }
Object.assign(G, { undo, undoL, shot, swapL, mergeL, wipeOut, setCap, putRos, placeNew, ruleWin, editWin, spawnWin, newGame, step, useTool, setTool, castKey, onKey, uiAll, setGCat });
