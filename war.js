'use strict';
/* EMPIRES REDRAWN part 8 — wars you choose (after Total War).
   A texts  B who is near  C declaring war, allies, peace  D computer wars  E list of countries */

/* ───────── A TEXTS ───────── */
// 0 declare  1 title  2 not yet  3 their allies  4 call allies  5 broken truce  6 weaker  7 equal  8 stronger  9 asks peace  10 asks help  11 help  12 don't  13 joins  14 won't  15 list title  16 next door  17 no war  18 already in wars  19 all countries  20 skipped
const WTX = {
  en: 'Declare war|Declare war on $1?|Not now|Their allies will join|Call your allies (click to choose)|You are breaking a truce. Others will trust you less.|weaker than you|about equal|stronger than you|$1 asks for peace|$1 is at war with $2 and asks for help|Join the war|Stay out|$1 joins the war|$1 will not come|Wars and talks|next door|At peace|You are already in $1 wars|All countries|Not at war with $1, so it was left alone',
  th: 'ประกาศสงคราม|ประกาศสงครามกับ $1 ไหม?|ยังก่อน|พันธมิตรของเขาจะเข้ามาช่วย|เรียกพันธมิตรเรามาช่วย (คลิกเลือกได้)|ยังอยู่ในช่วงสงบศึก ถ้าบุกตอนนี้คนอื่นจะไว้ใจเราน้อยลง|อ่อนกว่าเรา|พอๆ กับเรา|แกร่งกว่าเรา|$1 ขอสงบศึก|$1 กำลังรบกับ $2 ขอให้เราช่วย|เข้าร่วมรบ|ไม่ยุ่ง|$1 เข้าร่วมสงคราม|$1 ไม่มาช่วย|สงครามและการทูต|อยู่ติดเรา|ไม่ได้รบกัน|ตอนนี้เรารบอยู่ $1 ประเทศแล้ว|ดูทุกประเทศ|ยังไม่ได้รบกับ $1 เลยไม่ยึดตรงนั้น',
  zh: '宣战|要向$1宣战吗？|暂时不|他们的盟友会参战|召集你的盟友（点击选择）|你正在破坏停战，其他国家会更不信任你。|比你弱|势均力敌|比你强|$1请求和平|$1正与$2交战，请求援助|参战|不参与|$1加入战争|$1不会来|战争与外交|相邻|和平|你已经在打$1场战争|所有国家|未与$1交战，没有占领那里',
  es: 'Declarar la guerra|¿Declarar la guerra a $1?|Ahora no|Sus aliados se unirán|Llama a tus aliados (haz clic para elegir)|Rompes una tregua. Los demás confiarán menos en ti.|más débil que tú|parecido|más fuerte que tú|$1 pide la paz|$1 está en guerra con $2 y pide ayuda|Unirse|No entrar|$1 se une a la guerra|$1 no vendrá|Guerras y diplomacia|vecino|En paz|Ya estás en $1 guerras|Todos los países|Sin guerra con $1, esa tierra no se tocó',
  pt: 'Declarar guerra|Declarar guerra a $1?|Agora não|Os aliados deles vão entrar|Chame seus aliados (clique para escolher)|Você está quebrando uma trégua. Os outros confiarão menos em você.|mais fraco que você|parecido|mais forte que você|$1 pede paz|$1 está em guerra com $2 e pede ajuda|Entrar na guerra|Ficar fora|$1 entra na guerra|$1 não virá|Guerras e diplomacia|vizinho|Em paz|Você já está em $1 guerras|Todos os países|Sem guerra com $1, essa terra ficou de fora',
  fr: 'Déclarer la guerre|Déclarer la guerre à $1 ?|Pas maintenant|Ses alliés entreront en guerre|Appelez vos alliés (cliquez pour choisir)|Vous rompez une trêve. Les autres vous feront moins confiance.|plus faible que vous|à égalité|plus fort que vous|$1 demande la paix|$1 est en guerre contre $2 et demande de l’aide|Rejoindre|Rester neutre|$1 entre en guerre|$1 ne viendra pas|Guerres et diplomatie|voisin|En paix|Vous menez déjà $1 guerres|Tous les pays|Pas en guerre avec $1, cette terre est restée intacte',
  de: 'Krieg erklären|$1 den Krieg erklären?|Noch nicht|Ihre Verbündeten greifen ein|Ruf deine Verbündeten (klicken zum Wählen)|Du brichst einen Waffenstillstand. Andere vertrauen dir weniger.|schwächer als du|etwa gleich|stärker als du|$1 bittet um Frieden|$1 ist im Krieg mit $2 und bittet um Hilfe|Mitkämpfen|Raushalten|$1 tritt in den Krieg ein|$1 kommt nicht|Kriege und Diplomatie|Nachbar|Im Frieden|Du führst schon $1 Kriege|Alle Länder|Kein Krieg mit $1, das Land blieb unberührt',
  ru: 'Объявить войну|Объявить войну: $1?|Не сейчас|Их союзники вступят в войну|Позовите союзников (нажмите, чтобы выбрать)|Вы нарушаете перемирие. Вам будут меньше доверять.|слабее вас|примерно равны|сильнее вас|$1 просит мира|$1 воюет против $2 и просит помощи|Вступить|Не вмешиваться|$1 вступает в войну|$1 не придёт|Войны и дипломатия|сосед|Мир|Вы уже ведёте войн: $1|Все страны|Нет войны с $1, эту землю не тронули',
  ja: '宣戦布告|$1に宣戦布告しますか？|まだしない|相手の同盟国が参戦します|同盟国を呼ぶ（クリックで選択）|休戦を破ることになります。他国の信頼が下がります。|自国より弱い|ほぼ互角|自国より強い|$1が和平を求めています|$1が$2と戦争中で、助けを求めています|参戦する|関わらない|$1が参戦|$1は来ません|戦争と外交|隣国|平和|すでに$1か国と戦争中|すべての国|$1とは戦争中でないため、そこは取りません',
  ko: '선전포고|$1에 선전포고할까요?|아직 안 함|상대 동맹이 참전합니다|동맹 부르기 (클릭해서 선택)|휴전을 깨는 것입니다. 다른 나라의 신뢰가 떨어집니다.|우리보다 약함|비슷함|우리보다 강함|$1 평화를 요청합니다|$1 $2 전쟁 중이며 도움을 요청합니다|참전|관여 안 함|$1 참전|$1 오지 않습니다|전쟁과 외교|이웃|평화|이미 $1개국과 전쟁 중|모든 나라|$1 전쟁 중이 아니라 그 땅은 두었습니다',
  id: 'Nyatakan perang|Nyatakan perang pada $1?|Nanti dulu|Sekutu mereka akan ikut|Panggil sekutumu (klik untuk memilih)|Kamu melanggar gencatan senjata. Yang lain jadi kurang percaya.|lebih lemah darimu|kira-kira seimbang|lebih kuat darimu|$1 meminta damai|$1 berperang dengan $2 dan minta bantuan|Ikut perang|Tidak ikut|$1 ikut berperang|$1 tidak datang|Perang dan diplomasi|tetangga|Damai|Kamu sudah dalam $1 perang|Semua negara|Tidak berperang dengan $1, jadi tanah itu dibiarkan'
};
const wt = (i, a, b) => (WTX[lang] || WTX.en).split('|')[i].replace('$1', () => a).replace('$2', () => b);
// added to the lessons about attacking
const WTU = { en: 'If it belongs to a country, choose war first.', th: 'ถ้าเป็นของประเทศอื่น ต้องเลือกประกาศสงครามก่อน', zh: '如果属于别的国家，请先选择宣战。', es: 'Si es de otro país, primero elige la guerra.', pt: 'Se for de outro país, escolha a guerra primeiro.', fr: 'Si elle appartient à un pays, choisissez d’abord la guerre.', de: 'Gehört es einem Land, wähle zuerst Krieg.', ru: 'Если это чужая страна, сначала объявите войну.', ja: '他国の土地なら、先に宣戦を選ぼう。', ko: '다른 나라 땅이면 먼저 선전포고를 고르세요.', id: 'Jika milik negara lain, pilih perang dulu.' };
for (const l in WTU) { const T = TXT[l]; T.tu = T.tu.slice(); for (const i of [2, 4]) T.tu[i] += ' ' + WTU[l] }

/* ───────── B WHO IS NEAR ───────── */
const nearTo = c => { const r = new Set(); if (FR) { for (let d = 0; d < REB; d++) if (d !== c && F.adj[c * K + d]) r.add(d) } else for (let i = 0; i < N; i++) if (S.own[i] === c) for (const l of LINK[i]) { const d = S.own[l.q]; if (d !== c && d < REB) r.add(d) } return r.size || !st.n[NOB] ? r : farFrom(c) };
let myNear = new Set();

/* ───────── C WAR AND PEACE ───────── */
const foesOf = c => { const r = []; for (let d = 0; d < REB; d++) if (d !== c && S.alive[d] && atWar(c, d)) r.push(d); return r };
const warAge = c => S.t - ((S.ws && S.ws[c]) || 0), strOf = c => { const q = st.tr[c] * SK[c] / (st.tr[S.me] * SK[S.me] + 1); return q < .75 ? 6 : q < 1.35 ? 7 : 8 };
const asks = []; let joined = null;
{ const d0 = declare; declare = (a, b, dur, loud) => {
  const mine = a === S.me || b === S.me, was = atWar(a, b); if (mine && a < REB && b < REB) dur = 1e6;   // your wars last until there is peace
  if (loud && !mine && !myNear.has(a) && !myNear.has(b)) loud = false; d0(a, b, dur, loud);
  if (mine && !was && a !== b && a < REB && b < REB) { const c = a === S.me ? b : a; (S.ws || (S.ws = new Float32Array(K)))[c] = S.t; if (b === S.me && isP()) banner(t('waron')(nm(a), nm(b)), a) } } }
function joinWar(g, x1, y) {         // g fights beside x1 against y
  if (g === y || isAl(g, y) || atWar(g, y)) return false; const me = g === S.me || y === S.me; S.war[g * K + y] = S.war[y * K + g] = S.t + (me ? 1e6 : Math.max(60, S.war[x1 * K + y] - S.t)); S.tru[g * K + y] = S.tru[y * K + g] = 0; if (me) (S.ws || (S.ws = new Float32Array(K)))[g === S.me ? y : g] = S.t; if (me || x1 === S.me) toast(wt(13, nm(g)), g); return true
}
callAllies = (a, b) => { for (const [x1, y, p] of [[b, a, .85], [a, b, .4]]) for (const g of alliesOf(x1)) {
  if (g === y || isAl(g, y) || atWar(g, y)) continue; if (g === S.me) { if (isP()) asks.push({ k: 'join', c: x1, d: y, def: x1 === b }); continue }
  if (x1 === S.me && a === S.me) continue;                           // you picked them yourself in the war window
  if (Math.random() < (y === S.me || x1 === S.me ? p : p * .5)) joinWar(g, x1, y) } };   // wars far away stay small
const helpP = (g, c) => clamp(.6 + (hasCommon(S.me, g) ? .2 : 0) - S.rep * .2 - (st.tr[c] > st.tr[g] * 2 ? .25 : 0), .1, .95);
function makePeace(a, b, quiet) { S.war[a * K + b] = S.war[b * K + a] = 0; S.tru[a * K + b] = S.tru[b * K + a] = S.t + 60; if (!quiet) { toast(t('peace')(nm(b)), b); sfx('magic', .5) } }
function goWar(c, sel) {
  if (inTruce(S.me, c)) S.rep += 1; declare(S.me, c, 1e6, true); shake(4);
  for (const g of sel) if (S.alive[g] && isAl(S.me, g)) { if (atWar(g, c)) continue; if (Math.random() < helpP(g, c)) joinWar(g, S.me, c); else toast(wt(14, nm(g)), g) } myWars()
}
function warAsk(c, then) {           // Total War: see who you fight, choose who to call, then decide
  if (c >= REB || c === S.me || S.me < 0 || !S.alive[c] || open('#modal')) return; const sp = S.speed, sel = new Set(), his = alliesOf(c).filter(g => g !== S.me && !isAl(g, S.me)), pals = alliesOf(S.me).filter(g => !isAl(g, c) && !atWar(g, c)), n = foesOf(S.me).length, A1 = st.tr[S.me], B1 = st.tr[c]; setSpeed(0);
  const chip = (g, x1) => `${flagImg(g)}<span>${esc(nm(g))}</span>${x1 || ''}`;
  modal(flagImg(c) + ' ' + esc(wt(1, nm(c))), `<div class="wv"><b>${fmt(A1)}</b><i><u style="width:${A1 / (A1 + B1 + .01) * 100}%;background:${C[S.me].col}"></u><u style="flex:1;background:${C[c].col}"></u></i><b>${fmt(B1)}</b></div><p>${wt(strOf(c))} · ${skTxt(c)}</p>`
    + (inTruce(S.me, c) ? `<p class="bad">${wt(5)}</p>` : '') + (n ? `<p class="bad">${wt(18, n)}</p>` : '')
    + (his.length ? `<p>${wt(3)}</p><div class="wc">${his.map(g => `<em>${chip(g)}</em>`).join('')}</div>` : '')
    + (pals.length ? `<p>${wt(4)}</p><div class="wc">${pals.map(g => `<button data-g="${g}">${chip(g, `<s>${Math.round(helpP(g, c) * 100)}%</s>`)}</button>`).join('')}</div>` : ''),
    [[wt(0), () => { setSpeed(sp); goWar(c, sel); if (then) then() }, 1], [t('ally'), () => { setSpeed(sp); openDip(c) }], [wt(2), () => setSpeed(sp)]]);
  for (const e of document.querySelectorAll('#modal .wc button')) e.onclick = () => { const g = +e.dataset.g; sel.has(g) ? sel.delete(g) : sel.add(g); e.classList.toggle('on'); sfx('click', .4) }
}
// a click or a loop never starts a war by itself
const neutral = o => o >= 0 && o < REB && o !== S.me && S.alive[o] && !isAl(S.me, o) && !atWar(S.me, o), playing = () => S.on && !replaying && !S.pick && tool === 'hand' && S.me >= 0;
{ const c0 = clickProv, t0 = freeTap, g0 = freeGo;
  clickProv = (i, first) => {
    if (FR || !playing()) return c0(i, first); const o = S.own[i];
    if (neutral(o) && (LINK[i].some(l => S.own[l.q] === S.me) || (S.mode === 'play' && sailSrc(S.me, i).length))) { if (first) warAsk(o, () => c0(i, true)); return }
    return c0(i, first) };
  freeTap = (px, py, part = ratio) => { if (open('#modal')) return false; if (playing()) { const o = ownerAt(px, py); if (neutral(o)) { warAsk(o, () => t0(px, py, part)); return false } } return t0(px, py, part) };
  freeGo = (k, part = ratio) => {
    if (open('#modal')) return false; if (!playing()) return g0(k, part); const n = new Map(); let ok = 0;
    for (let r = 0; r < k.h; r += 2) for (let a = 0; a < k.w; a += 2) if (k.m[r * k.w + a]) { const o = F.own[(k.y0 + r) * FW + k.x0 + a] - 1; if (neutral(o)) n.set(o, (n.get(o) || 0) + 1); else if (mayTake(S.me, o)) ok++; }
    const b = [...n].sort((p, q) => q[1] - p[1])[0]; if (b && b[1] > ok) { if (!drag || !drag.held) warAsk(b[0], () => g0(k, part)); return false }
    const r = g0(k, part); if (r && b && (!drag || !drag.held)) hint(wt(20, nm(b[0]))); return r }
}
{ const u0 = uiOffer; uiOffer = () => { const f = S.offer; if (!f || !f.k) { u0(); return } const b = $('#offer'), pe = f.k === 'peace'; show('#offer', 1); b.innerHTML = `${flagImg(f.c)}<span>${esc(pe ? wt(9, nm(f.c)) : wt(10, nm(f.c), nm(f.d)))}</span>`;
  for (const [s, k, y] of [[pe ? t('yes') : wt(11), 'big', 1], [pe ? t('no') : wt(12), 'pill', 0]]) { const e = document.createElement('button'); e.textContent = s; e.className = k; e.dataset.k = y ? 'Y' : 'N'; e.onclick = () => { S.offer = null; uiOffer(); sfx('click', .4); answer(f, y) }; b.append(e) } } }
function answer(f, y) {
  if (f.k === 'peace') { if (y) { if (S.alive[f.c]) makePeace(S.me, f.c) } else (S.no || (S.no = {}))[f.c] = S.t + 45; myWars(); return }
  if (y) { if (S.alive[f.d] && !isAl(S.me, f.d)) { declare(S.me, f.d, 1e6, true); S.rep = Math.max(0, S.rep - .5) } } else if (f.def && isAl(S.me, f.c) && Math.random() < .4) { setAl(S.me, f.c, 0); toast(t('left')(nm(f.c)), f.c) } myWars()   // like Rome II: an ally helps or the alliance may end
}
let tWar = 0;
{ const u0 = dipUpdate; dipUpdate = dt => {
  if (S.offer && S.offer.k && (S.t > S.offer.end || !S.alive[S.offer.c])) { const f = S.offer; S.offer = null; uiOffer(); if (f.k === 'join' && S.alive[f.c]) answer(f, 0) }
  u0(dt); if (S.t < tWar && tWar - S.t < 2) return; tWar = S.t + 1; if (S.me >= 0) myNear = nearTo(S.me);
  for (let a = 0; a < REB; a++) for (let b = a + 1; b < REB; b++) { const w = S.war[a * K + b]; if (w > 0 && w <= S.t) { S.war[a * K + b] = S.war[b * K + a] = 0; if (S.alive[a] && S.alive[b]) makePeace(a, b, true) } }   // computer wars end with a truce
  if (!isP() || S.me < 0 || S.lost) { asks.length = 0; return } if (S.offer) return;
  while (asks.length) { const f = asks.shift(); if (S.alive[f.c] && S.alive[f.d] && isAl(S.me, f.c) && atWar(f.c, f.d) && !atWar(S.me, f.d) && !isAl(S.me, f.d)) { f.end = S.t + 16; S.offer = f; uiOffer(); sfx('bell', .4); return } }
  for (const c of foesOf(S.me)) { const age = warAge(c), k = strOf(c); if (age < 40 || (S.no && S.no[c] > S.t)) continue; if (Math.random() < (myNear.has(c) ? k === 6 ? .02 : k === 7 ? .012 : .005 : .03) * Math.min(2.5, age / 60)) { S.offer = { k: 'peace', c, end: S.t + 16 }; (S.no || (S.no = {}))[c] = S.t + 30; uiOffer(); sfx('bell', .4); return } }
} }

/* ───────── D COMPUTER WARS: one at a time, for a reason, with someone near ───────── */
warThink = (c, nb) => {
  const w = foesOf(c), big = st.n[c] / N > .12; if (w.length > (big ? 1 : 0) || Math.random() > clamp(TU.heat + S.t / 6000, 0, TU.heatMax) * (w.length ? .3 : .8)) return; let b = -1, bs = 0;
  for (const d of FR || ![...nb].some(q => q < REB) ? nearTo(c) : nb) {
    if (d >= REB || !S.alive[d] || inTruce(c, d) || atWar(c, d) || isAl(c, d)) continue;
    if (d === S.me && isP() && (S.t < df().calm || Math.random() > df().hit || foesOf(S.me).length >= [1, 2, 2, 3][S.dif])) continue;
    const s = st.tr[c] * SK[c] / (st.tr[d] * SK[d] + 5) * rnd(.5, 1.5) * (home.some((h, i) => h === c && S.own[i] === d) ? 1.6 : 1); if (s > bs) { bs = s; b = d }   // they want their old land back
  }
  if (b >= 0 && bs > .85) declare(c, b, rnd(70, 150), true)
};

/* ───────── E LIST OF COUNTRIES ───────── */
function openWars() {
  if (!S.on || S.me < 0 || S.pick || open('#modal')) return; const sp = S.speed; setSpeed(0); const nr = nearTo(S.me), v = c => (atWar(S.me, c) ? 8 : 0) + (isAl(S.me, c) ? 4 : 0) + (nr.has(c) ? 2 : 0) + st.n[c] / N, l = []; for (let c = 0; c < REB; c++) if (c !== S.me && S.alive[c]) l.push(c); l.sort((a, b) => v(b) - v(a));
  modal(wt(15), `<div class="wl">${l.map(c => { const w = atWar(S.me, c), al = isAl(S.me, c); return `<button data-c="${c}" class="${w ? 'w' : al ? 'a' : ''}">${flagImg(c)}<b>${esc(nm(c))}</b><span>${w ? '⚔ ' + t('relW') : al ? '🤝 ' + t('relA') : inTruce(S.me, c) ? '🕊 ' + t('relT') : wt(17)}</span><small>${nr.has(c) ? wt(16) + ' · ' : ''}${wt(strOf(c))}</small></button>` }).join('')}</div>`, [[t('close'), () => setSpeed(sp)]]);
  $('#modal .box').classList.add('wide'); for (const e of document.querySelectorAll('#modal .wl button')) e.onclick = () => { show('#modal', 0); setSpeed(sp); sfx('click', .4); openDip(+e.dataset.c) }
}
{ const k0 = castKey; castKey = k => { if (k !== 'ally' || S.me < 0) return k0(k); const c = ptr && !ptr.touch ? FR ? hovC : hov >= 0 ? S.own[hov] : -1 : -1; c >= 0 && c < REB && c !== S.me ? openDip(c) : openWars() } }
{ const s0 = setTool; setTool = k => { if (k === 'ally') { tool = 'hand'; uiTools(); openWars() } else s0(k) } }
let wKey = ''; function myWars() {   // your enemies, always on screen
  if (!S.on) return; const l = S.me < 0 ? [] : foesOf(S.me).sort((a, b) => st.n[b] - st.n[a]), k = S.me + '|' + l + lang + S.lost + ERA.y + S.mode; if (k === wKey) return; wKey = k; show('#wars', S.me >= 0 && !S.lost);
  $('#wars').innerHTML = `<button class="wb"><kbd>T</kbd>${wt(15)}</button>` + l.slice(0, 8).map(c => `<button data-c="${c}" aria-label="${esc(nm(c))}" title="${esc(nm(c))}">⚔${flagImg(c)}</button>`).join('') + (l.length > 8 ? `<span>+${l.length - 8}</span>` : '')
}
$('#wars').onclick = e => { const b = e.target.closest('button'); if (!b || S.pick || open('#modal')) return; b.dataset.c ? openDip(+b.dataset.c) : openWars() }; setInterval(myWars, 400);
Object.assign(G, { warAsk, openWars, goWar, nearTo, foesOf, makePeace, joinWar, asks, castKey: k => castKey(k), clickProv: (i, f) => clickProv(i, f), freeTap: (...a) => freeTap(...a), freeGo: (...a) => freeGo(...a), uiOffer: () => uiOffer(), setTool: k => setTool(k) });
