'use strict';
/* EMPIRES REDRAWN part 2 — A text  B upgrade cards  C diplomacy  D buildings  E new god powers  F make a nation  G missions  H unit + city pictures
   game.js calls these; both files share the same names. */

/* ───────── A TEXT ───────── */
Object.assign(TXT.th, {
  fort: 'ป้อม', factory: 'โรงงาน', ally: 'การทูต', nuke: 'นิวเคลียร์', zombie: 'ซอมบี้', wave: 'สึนามิ', tornado: 'พายุ', nation: 'สร้างชาติ',
  lvl: n => `เลเวล ${n}!`, pickcard: 'เลือกการ์ด 1 ใบ', frenzy: 'บุกเดือด!', built: 'มีอยู่แล้ว', mine: 'สร้างได้แค่แคว้นตัวเอง', dipp: 'คลิกประเทศที่จะคุยด้วย', sea: 'ต้องอยู่ใกล้ทะเล',
  chance: 'โอกาส', offer: 'ขอเป็นพันธมิตร', tribute: 'ขู่เอาทหาร', askp: 'ขอสงบศึก', leave: 'เลิกคบดีๆ', back: 'กลับ', betray: 'หักหลัง!', close: 'ปิด', yes: 'ตกลง', no: 'ไม่เอา',
  relA: 'พันธมิตร', relW: 'กำลังรบกัน', relT: 'สงบศึก', relN: 'เฉยๆ', str: 'กำลังทหาร', nowal: n => `เป็นพันธมิตรกับ ${n} แล้ว`, refuse: n => `${n} ปฏิเสธ`, angry: n => `${n} โกรธ ประกาศสงคราม!`, gave: (n, k) => `${n} ยอมส่งทหาร ${k}`, wants: n => `${n} ขอเป็นพันธมิตร`, bme: n => `${n} หักหลังคุณ!`, bth: n => `คุณหักหลัง ${n}! ป้อมปราการมันอ่อนลงชั่วคราว`, left: n => `${n} เลิกเป็นพันธมิตร`, wait: 'เพิ่งคุยไป รอก่อน', full: 'มีพันธมิตรได้ 3 ประเทศ', coal: 'ทั้งโลกรวมหัวต้านคุณ!',
  warn: 'กดหักหลัง = บุกตอนเขาไม่ทันตั้งตัว แต่ประเทศอื่นจะไว้ใจคุณน้อยลง', zout: 'ซอมบี้ระบาด!', found: n => `ก่อตั้ง ${n}!`, mk: 'สร้างประเทศของคุณ', mkb: '✚ สร้างเอง', mkn: 'ชื่อประเทศ', place: 'คลิกแคว้นที่จะตั้งประเทศ', next: 'ต่อไป',
  q: ['ยึดแคว้นข้างๆ 1 แคว้น', 'คลิกแคว้นตัวเองเพื่อรวมทัพ', 'ยึดติดกัน 3 แคว้น (กดค้างบุกรัว)', 'สร้างป้อม 1 หลัง (ชี้แคว้นตัวเอง กด R)', 'หาพันธมิตร 1 ประเทศ (ชี้ประเทศ กด T)', 'ส่งเรือไปบุก 1 ครั้ง (คลิกแคว้นริมทะเลฝั่งตรงข้าม)', 'ตีเมืองหลวงให้แตก', 'ล้มทั้งประเทศ 1 ประเทศ', 'ครอง 10% ของแผนที่', 'ครอง 25%', 'ครอง 40%', 'ครอง 60% = ชนะ!'], qd: 'สำเร็จ! +20 พลัง', qh: 'ภารกิจ',
  cards: { atk: ['ดาบคม', 'บุกแรงขึ้น 15%'], grow: ['ข้าวปลาอุดม', 'ทหารเกิดเร็วขึ้น 20%'], def: ['กำแพงเหล็ก', 'ป้องกันแน่นขึ้น 20%'], spd: ['เดินทัพไว', 'ทัพเคลื่อนเร็วขึ้น 25%'], pow: ['พลังล้น', 'พลังฟื้นเร็วขึ้น 60%'], loot: ['ปล้นคลัง', 'ยึดแล้วได้ทหารเพิ่ม 2 เท่า'], sea: ['เจ้าทะเล', 'บุกทางเรือแรงขึ้น 40%'], siege: ['นักทลายป้อม', 'ภูเขากับป้อมศัตรูกันได้น้อยลง'], vamp: ['เกณฑ์เชลย', 'ชนะแล้วได้ทหารศัตรู 25%'], chain: ['สายฟ้าแลบ', 'ยึดแล้วมีโอกาส 20% บุกแคว้นถัดไปเองฟรี'], now: ['ระดมพล', 'ทุกแคว้นได้ทหารทันที'], wall: ['ตั้งค่ายไว', 'แคว้นที่เพิ่งยึดได้โล่ 8 วิ'], crate: ['ส่งเสบียง', 'กล่องเสบียงมาบ่อยและใหญ่ขึ้น'] }
});
TXT.th.back = 'กลับ';
Object.assign(TXT.en, {
  fort: 'Fort', factory: 'Factory', ally: 'Talks', nuke: 'Nuke', zombie: 'Zombies', wave: 'Tsunami', tornado: 'Tornado', nation: 'New nation',
  lvl: n => `Level ${n}!`, pickcard: 'Pick one card', frenzy: 'Frenzy!', built: 'Already built', mine: 'Only on your own land', dipp: 'Click a country to talk to', sea: 'Must be near the sea',
  chance: 'Chance', offer: 'Offer alliance', tribute: 'Demand troops', askp: 'Ask for peace', leave: 'End alliance', betray: 'Betray!', close: 'Close', yes: 'Accept', no: 'Refuse',
  relA: 'Ally', relW: 'At war', relT: 'Truce', relN: 'Neutral', str: 'Army', nowal: n => `Allied with ${n}`, refuse: n => `${n} refused`, angry: n => `${n} is furious and declares war!`, gave: (n, k) => `${n} hands over ${k} troops`, wants: n => `${n} wants an alliance`, bme: n => `${n} betrayed you!`, bth: n => `You betrayed ${n}! Its defences are down for a moment`, left: n => `${n} left the alliance`, wait: 'Too soon, wait a bit', full: 'Three allies at most', coal: 'The world unites against you!',
  warn: 'Betray = strike while they are not ready, but others will trust you less', zout: 'Zombie outbreak!', found: n => `${n} is founded!`, mk: 'Make your own country', mkb: '✚ Make my own', mkn: 'Country name', place: 'Click where to found it', next: 'Next',
  q: ['Take 1 province next to you', 'Click your own land to gather troops', 'Take 3 in a row (hold to keep attacking)', 'Build a fort (point at your land, press R)', 'Get an ally (point at a country, press T)', 'Send a fleet (click a coast across the sea)', 'Take an enemy capital', 'Destroy a whole country', 'Hold 10% of the map', 'Hold 25%', 'Hold 40%', 'Hold 60% = you win!'], qd: 'Done! +20 power', qh: 'Mission',
  cards: { atk: ['Sharp blades', 'Attacks 15% stronger'], grow: ['Good harvest', 'Troops grow 20% faster'], def: ['Iron wall', 'Defence 20% stronger'], spd: ['Fast march', 'Armies move 25% faster'], pow: ['Overflow', 'Power recovers 60% faster'], loot: ['Plunder', 'Double troops for each capture'], sea: ['Sea lords', 'Sea attacks 40% stronger'], siege: ['Siege crew', 'Mountains and forts protect enemies less'], vamp: ['Conscription', 'Winners recruit 25% of the enemy'], chain: ['Lightning war', '20% chance each capture attacks onward for free'], now: ['Mobilise', 'Troops for every province now'], wall: ['Quick camp', 'New land is shielded for 8 s'], crate: ['Supply trains', 'Bigger crates, more often'] }
});

/* ───────── B UPGRADE CARDS ───────── */
const CARDS = { atk: ['crossed-swords', 3], grow: ['wheat', 3], def: ['wall', 3], spd: ['fast', 3], pow: ['bolt', 2], loot: ['chest', 2], sea: ['anchor', 2], siege: ['cannon', 1], vamp: ['skull', 1, 1], chain: ['bolt', 2, 1], now: ['medal', 9, 1], wall: ['broken-shield', 1], crate: ['present', 1] };
const cd = k => S.mode === 'play' && S.cards ? S.cards[k] | 0 : 0;
const lvNeed = l => 2 + Math.round(l * 1.4);
const frenzy = () => S.fr > S.t;
const atkMul = (o, sea) => bAtk(o) * (o === S.me ? SK[o] * (1 + .15 * cd('atk') + (sea ? .4 * cd('sea') : 0)) * (frenzy() ? 1.25 : 1) : (o === ZOM ? 1.25 : SK[o]) * (isP() ? df().aiA : 1));
function gainXp() { if (S.mode !== 'play' || S.won) return; if (++S.xp >= lvNeed(S.lv)) { S.xp = 0; S.lv++; S.pend++; offerCards() } }
function offerCards() {
  if (S.pick || S.pend <= 0) return; const pool = Object.keys(CARDS).filter(k => cd(k) < CARDS[k][1] && (S.lv > 2 || !CARDS[k][2])), r = [];
  while (r.length < 3 && pool.length) r.push(pool.splice(Math.random() * pool.length | 0, 1)[0]);
  S.pend--; if (!r.length) return; S.pick = r; setTimeout(uiCards, 380);
}
function takeCard(n) {
  const k = S.pick && S.pick[n]; if (!k) return; S.cards[k] = (S.cards[k] | 0) + 1; S.pick = null; show('#cards', 0);
  if (k === 'now') for (let i = 0; i < N; i++) if (S.own[i] === S.me) { S.tr[i] += CAP[i] * .6 + 6; burst(P[i].x, P[i].y, '#ffe08a', 8) }
  sfx('level', .5); if (S.cap[S.me] >= 0) { const p = P[S.cap[S.me]]; rings.push({ x: p.x, y: p.y, u: 0, r: 200, c: '#ffd76a' }) } offerCards();
}
let cardAt = 0;
function uiCards() {
  if (!S.pick || !S.on) return; cardAt = performance.now(); drag = null; sfx('card', .6); sfx('bell', .3);
  const b = $('#cards'); b.innerHTML = `<h2>${t('lvl')(S.lv + 1)}</h2><p>${t('pickcard')}</p><div class="cards"></div>`;
  S.pick.forEach((k, n) => { const e = document.createElement('button'), q = t('cards')[k], c = CARDS[k]; e.className = 'ucard' + (c[2] ? ' rare' : ''); e.dataset.k = n + 1; e.style.animationDelay = n * .09 + 's'; e.innerHTML = `<img src="${A.icons[k === 'siege' && ERA.y < 1450 ? 'siege-ram' : c[0]]}" alt=""><b>${q[0]}</b><span>${q[1]}</span><i>${c[1] < 9 ? '●'.repeat(cd(k) + 1) + '○'.repeat(c[1] - cd(k) - 1) : ''}</i>`; e.onclick = () => { if (performance.now() - cardAt > 350) takeCard(n) }; b.lastChild.append(e) });
  show('#cards', 1);
}
function onCapture(i, o, d) {        // called for every province the player takes
  gainXp(); if (cd('wall')) S.sh[i] = S.t + 8;
  if (S.combo > 0 && S.combo % 5 === 0) { S.fr = S.t + 6; banner(t('frenzy')); sfx('horn', .5, 1.25); shake(6) }
  if (!FR && cd('chain') && Math.random() < .2 * cd('chain')) { let b = null, bv = 0; for (const l of LINK[i]) { const e = S.own[l.q]; if (e === S.me || isAl(S.me, e) || !atWar(S.me, e)) continue; const v = 1 / (1 + S.tr[l.q]); if (v > bv) { bv = v; b = l } } if (b) { const n = 8 + CAP[i] * .35; S.tr[i] += n; send(i, b, n); floatTxt(P[i].x, P[i].y, '⚡', '#ffe08a') } }
}

/* ───────── C DIPLOMACY ───────── */
const isAl = (a, b) => a !== b && S.al[a * K + b] > S.t;
const alliesOf = c => { const r = []; for (let d = 0; d < REB; d++) if (S.alive[d] && isAl(c, d)) r.push(d); return r };
function setAl(a, b, dur) { S.al[a * K + b] = S.al[b * K + a] = dur ? S.t + dur : 0; if (dur) S.war[a * K + b] = S.war[b * K + a] = 0 }
const hasCommon = (a, b) => { for (let d = 0; d < REB; d++) if (S.alive[d] && atWar(a, d) && atWar(b, d)) return true; return false };
const liveN = () => Math.max(1, N - st.n[NOB]);   // provinces that can be owned at all
const share = () => S.me >= 0 ? st.n[S.me] / liveN() : 0;
const chances = c => { const q = st.tr[c] / (st.tr[S.me] + 1), r = S.rep * .25; return { ally: clamp(.5 + (hasCommon(S.me, c) ? .3 : 0) + (q < .8 ? .2 : q > 2 ? -.25 : 0) - r - (share() > .3 ? .35 : 0), .03, .95), trib: clamp(.85 - q * .8, .02, .9), peace: clamp(.6 - q * .15 - r + clamp(warAge(c) / 300, 0, .35), .1, .9) } };
function callAllies(a, b) { for (const [x, y] of [[a, b], [b, a]]) for (const g of alliesOf(x)) if (g !== y && g !== S.me && !isAl(g, y) && !atWar(g, y)) S.war[g * K + y] = S.war[y * K + g] = S.t + 60 }
function betray(a, b) { setAl(a, b, 0); S.stun[b] = S.t + 12; declare(a, b, 90, true); sfx('betray', .8); shake(6) }
function dipUpdate(dt) {
  if (S.rep > 0) S.rep = Math.max(0, S.rep - dt / 120); if (S.mode !== 'play' || S.me < 0 || S.lost) return;
  if (!S.coal && share() > df().unit && !S.won) {
    S.coal = 1; banner(t('coal')); sfx('horn', .8, .8); sfx('gong', .6); shake(8);
    const l = C.map((_, c) => c).filter(c => c < REB && c !== S.me && S.alive[c]).sort((a, b) => st.n[b] - st.n[a]).slice(0, 6);
    for (const c of l) { if (isAl(S.me, c) && Math.random() < .5) { setAl(S.me, c, 0); toast(t('left')(nm(c)), c) } if (!isAl(S.me, c)) declare(S.me, c, 200) } for (const c of l) for (const d of l) if (c < d) setAl(c, d, 200);
  }
  if (S.t > S.tOffer) { S.tOffer = S.t + rnd(40, 70); if (!S.offer && alliesOf(S.me).length < 3 && S.rep < 1.5 && share() < .35) { const nb = new Set(); for (let i = 0; i < N; i++) if (S.own[i] === S.me) for (const l of LINK[i]) nb.add(S.own[l.q]); const l = [...nb].filter(c => c < REB && c !== S.me && !isAl(S.me, c) && (hasCommon(S.me, c) || Math.random() < .4)); if (l.length) { S.offer = { c: pick(l), end: S.t + 14 }; uiOffer(); sfx('bell', .4) } } }
  if (S.offer && (S.t > S.offer.end || !S.alive[S.offer.c])) { S.offer = null; uiOffer() }
}
function makeAlly(c) { setAl(S.me, c, 1e7); S.f.ally = 1; toast(t('nowal')(nm(c)), c); sfx('magic', .5); if (S.cap[c] >= 0) { const p = P[S.cap[c]]; rings.push({ x: p.x, y: p.y, u: 0, r: 120, c: '#8fd0ff' }) } }
function uiOffer() { const b = $('#offer'); show('#offer', !!S.offer); if (!S.offer) return; const c = S.offer.c; b.innerHTML = `${flagImg(c)}<span>${esc(t('wants')(nm(c)))}</span>`; for (const [s, k, f] of [[t('yes'), 'big', () => makeAlly(c)], [t('no'), 'pill', () => { }]]) { const e = document.createElement('button'); e.textContent = s; e.className = k; e.dataset.k = k === 'big' ? 'Y' : 'N'; e.onclick = () => { S.offer = null; uiOffer(); sfx('click', .4); f() }; b.append(e) } }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function openDip(c) {
  if (c >= REB || c === S.me || S.me < 0 || !S.alive[c]) return; const al = isAl(S.me, c), w = atWar(S.me, c), tr = inTruce(S.me, c), h = chances(c), pc = v => ` (${Math.round(v * 100)}%)`, cool = S.dt[c] > S.t;
  const sp = S.speed || 1; setSpeed(0); const go = f => () => { setSpeed(sp); f && f(); uiTools() }, B = [];
  const roll = (v, yes, no) => go(() => { if (S.dt[c] > S.t) { hint(t('wait')); return } S.dt[c] = S.t + 18; Math.random() < v ? yes() : no() });
  if (al) { B.push([t('betray'), go(() => { S.rep++; betray(S.me, c); toast(t('bth')(nm(c)), c); for (const g of alliesOf(S.me)) if (Math.random() < .4) { setAl(S.me, g, 0); toast(t('left')(nm(g)), g) } }), 1], [t('leave'), go(() => { setAl(S.me, c, 0); S.tru[S.me * K + c] = S.tru[c * K + S.me] = S.t + 20; toast(t('left')(nm(c)), c) })]) }
  else if (!cool) {
    if (alliesOf(S.me).length < 3) B.push([t('offer') + pc(h.ally), roll(h.ally, () => makeAlly(c), () => { toast(t('refuse')(nm(c)), c); sfx('err', .5) }), 1]);
    if (w) B.push([t('askp') + pc(h.peace), roll(h.peace, () => { S.war[S.me * K + c] = S.war[c * K + S.me] = 0; S.tru[S.me * K + c] = S.tru[c * K + S.me] = S.t + 45; toast(t('peace')(nm(c)), c); sfx('magic', .5) }, () => { toast(t('refuse')(nm(c)), c); sfx('err', .5) })]);
    B.push([t('tribute') + pc(h.trib), roll(h.trib, () => { let k = 0; for (let i = 0; i < N; i++) if (S.own[i] === c) { const v = S.tr[i] * .35; S.tr[i] -= v; k += v } if (S.cap[S.me] >= 0) { S.tr[S.cap[S.me]] += k; floatTxt(P[S.cap[S.me]].x, P[S.cap[S.me]].y, '+' + fmt(k), '#ffe08a') } toast(t('gave')(nm(c), fmt(k)), c); sfx('coin', .7) }, () => { toast(t('angry')(nm(c)), c); declare(c, S.me, 100) })]);
  }
  if (!al && !w) B.unshift([wt(0), go(() => warAsk(c))]);
  B.push([wt(19), go(() => openWars())], [t('close'), go()]);
  modal(flagImg(c) + ' ' + esc(nm(c)), `${al ? '🤝 ' + t('relA') : w ? '⚔ ' + t('relW') : tr ? '🕊 ' + t('relT') : t('relN')} · ${FR ? szTxt(st.n[c]) : st.n[c] + ' ' + t('prov')} · ${skTxt(c)} · ${t('str')} ${fmt(st.tr[c])} : ${fmt(st.tr[S.me])}${al ? '<br>' + t('warn') : cool ? '<br>' + t('wait') : ''}`, B);
}
function thinkDip(c, nb) {           // computer countries make friends and stab backs
  if (S.me >= 0 && S.mode === 'play' && isAl(c, S.me) && S.t > 120 && Math.random() < .0022 * (share() > .3 ? 2.5 : 1) * (st.tr[c] > st.tr[S.me] * 1.2 ? 2 : .6)) { betray(c, S.me); S.stun[S.me] = 0; banner(t('bme')(nm(c)), c); return }
  if (Math.random() < .012) for (const d of nb) if (d < REB && d !== S.me && !isAl(c, d) && !atWar(c, d) && hasCommon(c, d)) { setAl(c, d, rnd(60, 140)); break }
}

/* ───────── D BUILDINGS (1 fort, 2 factory) ───────── */
function build(i, k) { S.bl[i] = k; const p = P[i]; burst(p.x, p.y, '#ffe9c0', 12); rings.push({ x: p.x, y: p.y, u: 0, r: 46, c: k === 1 ? '#9fd8ff' : '#ffc46a' }); sfx('build', .6); if (S.own[i] === S.me) S.f[k === 1 ? 'fort' : 'state'] = 1; if (FR) fcaps() }
function thinkBuild(c) { if (Math.random() > .005 * Math.min(4, 1 + st.n[c] / 3.5)) return; const l = []; let n = 0; for (let i = 0; i < N; i++) if (S.own[i] === c) { if (S.bl[i]) n++; else l.push(i) } if (!l.length || n > st.n[c] / 4) return; const f = l.filter(i => LINK[i].some(q => S.own[q.q] !== c)); if (f.length && Math.random() < .6) S.bl[pick(f)] = 1; else S.bl[pick(l)] = 2 }

/* ───────── E NEW POWERS ───────── */
const nukes = [], twist = [], fire = [], shock = { x: 0, y: 0, r: 0, a: 0 }, flood = { x: 0, y: 0, t: 99, R: 0, F: 0 }; let slowT = 0;
function boomRing(x0, y0, a) { shock.x = x0; shock.y = y0; shock.r = 0; shock.a = a }
function launch(i) { const p = P[i], s = S.me >= 0 && S.cap[S.me] >= 0 && S.cap[S.me] !== i ? P[S.cap[S.me]] : { x: p.x < M.w / 2 ? p.x + 900 : p.x - 900, y: p.y + 300 }; nukes.push({ x0: s.x, y0: s.y, x: p.x, y: p.y, u: 0, i }); sfx('send2', .7, .45); sfx('horn', .5, .7) }
function fireball(x0, y0, n, sp, r) { if (fire.length > 500) return; for (let k = 0; k < n; k++) { const a = rnd(6.283), v = Math.sqrt(Math.random()) * sp; fire.push({ x: x0 + Math.cos(a) * v * .15, y: y0 + Math.sin(a) * v * .15, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, t: rnd(.4, 1), r: rnd(r * .5, r) }) } }
function nukeHit(i) {
  const p = P[i], o1 = new Set([i]), o2 = new Set(); for (const l of LINK[i]) if (!l.sea) o1.add(l.q); for (const j of o1) for (const l of LINK[j]) if (!l.sea && !o1.has(l.q)) o2.add(l.q);
  for (const j of o1) { S.tr[j] *= j === i ? .02 : .2; S.bl[j] = 0; S.rad[j] = S.t + (j === i ? 40 : 18) } for (const j of o2) S.tr[j] *= .6;
  shake(26); slowT = .5; sfx('nuke', 1); sfx('boom', .9); battle += 6; boomRing(p.x, p.y, 34); flashes.push({ x: p.x, y: p.y, t: 1.1, big: 1 });
  for (const [r, u] of [[330, 0], [240, -.2], [150, -.4]]) rings.push({ x: p.x, y: p.y, u, r, c: '#ffe2b0' }); fireball(p.x, p.y, 60, 90, 30);
  for (let k = 0; k < 70; k++) { const cap = k > 26, a = rnd(6.28), d = Math.sqrt(Math.random()) * (cap ? 46 : 9); smoke.push({ x: p.x + Math.cos(a) * d, y: p.y + (cap ? -78 + Math.sin(a) * d * .42 : -rnd(0, 78)), vx: Math.cos(a) * (cap ? 13 : 3), vy: -rnd(8, 17), t: rnd(2.6, 5), r: rnd(9, cap ? 23 : 14), hot: 1 }) }
  scars.push({ x: p.x, y: p.y, t: 60, r: Math.min(85, p.r * 2.2) });
}
function seaNear(px, py, max) { for (let r = 0; r < max; r += 4) for (let a = 0; a < 6.28; a += Math.max(.12, 3 / (r + 1))) { const X = px + Math.cos(a) * r | 0, Y = py + Math.sin(a) * r | 0; if (X > 0 && Y > 0 && X < M.w && Y < M.h && !landData[Y * M.w + X]) return [X, Y] } return null }
let coastal = null;
function tsunami(i) {
  const p = P[i], s = seaNear(p.x, p.y, 190); if (!s) return false; if (!coastal) coastal = P.map(q => !!seaNear(q.x, q.y, q.r * 1.25 + 8));
  Object.assign(flood, { x: s[0], y: s[1], t: 0 }); sfx('wave', .9); sfx('far', .5, .7); shake(9);
  setTimeout(() => { if (!S.on) return; sfx('splash', .7, .7); for (let j = 0; j < N; j++) if (coastal[j] && Math.hypot(P[j].x - s[0], P[j].y - s[1]) < 300 + P[j].r * .4) { S.tr[j] *= .25; S.bl[j] = 0; burst(P[j].x, P[j].y, '#bfe8ff', 14); floatTxt(P[j].x, P[j].y, '🌊', '#fff') } }, 1100); return true
}
function zombies(i) { const l = [i, ...LINK[i].filter(l => !l.sea).map(l => l.q).slice(0, 2)]; for (const j of l) { S.tr[j] = CAP[j] + 45; capture(j, ZOM, P[i].x, P[i].y, true) } burst(P[i].x, P[i].y, '#8fe04a', 26); sfx('zom1', .8); banner(t('zout')) }
function spin(i) { twist.push({ x: P[i].x, y: P[i].y, i, to: i, n: 9, t: 0 }); sfx('wind', .8) }
function powersTick(dt) {            // moving disasters, drawn over the map
  if (shock.a > .2) { shock.r += dt * 420; shock.a *= Math.pow(.16, dt) } else shock.a = 0;
  if (flood.t < 6) { flood.t += dt; const u = flood.t, e = u < 1.4 ? u / 1.4 : u < 2.6 ? 1 : Math.max(0, 1 - (u - 2.6) / 3.2); flood.R = 90 + Math.min(1, u / 1.2) * 240; flood.F = 78 * e * e * (3 - 2 * e) } else flood.F = 0;
  for (let k = nukes.length - 1; k >= 0; k--) {
    const m = nukes[k]; m.u += dt / 1.5; if (m.u >= 1) { nukes.splice(k, 1); nukeHit(m.i); continue }
    const at = u => [m.x0 + (m.x - m.x0) * u, m.y0 + (m.y - m.y0) * u - Math.sin(u * Math.PI) * (160 + Math.hypot(m.x - m.x0, m.y - m.y0) * .28)], a = at(m.u), b = at(m.u - .02), an = Math.atan2(a[1] - b[1], a[0] - b[0]);
    smoke.push({ x: a[0], y: a[1], vx: rnd(-4, 4), vy: rnd(-4, 4), t: 1.3, r: 5, w: 1 }); fire.push({ x: a[0], y: a[1], vx: 0, vy: 0, t: .25, r: 9 });
    const q = 1 - m.u; x.strokeStyle = '#ff5a3c'; x.lineWidth = 2.5; x.beginPath(); x.arc(sx(m.x), sy(m.y), 14 + q * 60, 0, 7); x.stroke();
    x.save(); x.translate(sx(a[0]), sy(a[1])); x.rotate(an); const z = clamp(cam.z, .7, 1.5); x.scale(z, z); x.fillStyle = '#e9edf2'; x.beginPath(); x.moveTo(17, 0); x.quadraticCurveTo(10, -5, 2, -5); x.lineTo(-13, -5); x.lineTo(-13, 5); x.lineTo(2, 5); x.quadraticCurveTo(10, 5, 17, 0); x.fill(); x.fillStyle = '#d8402c'; x.fillRect(-2, -5, 4, 10); x.beginPath(); x.moveTo(-8, -5); x.lineTo(-16, -11); x.lineTo(-14, 0); x.lineTo(-16, 11); x.lineTo(-8, 5); x.fill(); x.restore()
  }
  for (let k = twist.length - 1; k >= 0; k--) {
    const w = twist[k], q = P[w.to], d = Math.hypot(q.x - w.x, q.y - w.y); w.t += dt; if (d < 5) { S.tr[w.to] *= .5; if (Math.random() < .5) S.bl[w.to] = 0; burst(q.x, q.y, '#d8d2c4', 12); if (S.me >= 0 || k === 0) sfx('wind', .45, rnd(.8, 1.1), .3, q); if (--w.n <= 0) { twist.splice(k, 1); continue } const l = LINK[w.to].filter(e => !e.sea && e.q !== w.i); w.i = w.to; w.to = l.length ? pick(l).q : w.to; if (!l.length) w.n = 0 } else { const v = Math.min(d, dt * 75) / d; w.x += (q.x - w.x) * v; w.y += (q.y - w.y) * v }
    const z = Math.max(.55, cam.z), X = sx(w.x), Y = sy(w.y); x.lineWidth = 4 * z; for (let j = 0; j < 11; j++) { const h = j * 8 * z, r = (5 + j * 3.4) * z, a = w.t * (11 - j * .5) + j; x.strokeStyle = `rgba(${200 - j * 6},${196 - j * 6},${186 - j * 5},${.8 - j * .035})`; x.beginPath(); x.ellipse(X + Math.sin(w.t * 3 + j * .5) * j * 1.6 * z, Y - h, r, r * .32, 0, a, a + 4.6); x.stroke() }
    if (Math.random() < .5) smoke.push({ x: w.x + rnd(-8, 8), y: w.y, vx: rnd(-20, 20), vy: rnd(-10, 0), t: .8, r: 5, w: 1 })
  }
  x.globalCompositeOperation = 'lighter'; for (let k = fire.length - 1; k >= 0; k--) { const f = fire[k]; f.t -= dt; if (f.t <= 0) { fire[k] = fire[fire.length - 1]; fire.pop(); continue } const d = Math.pow(.1, dt); f.vx *= d; f.vy *= d; f.x += f.vx * dt; f.y += f.vy * dt; const r = f.r * (1.3 - f.t * .4) * Math.max(.5, cam.z); x.globalAlpha = Math.min(1, f.t * 1.6); x.drawImage(FIRE, sx(f.x) - r, sy(f.y) - r, r * 2, r * 2) } x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
}
function newTool(i) {                // returns true when the power was used
  const o = S.own[i];
  if (tool === 'fort' || tool === 'factory') { const k = tool === 'fort' ? 1 : 2; if (S.mode === 'play' && o !== S.me) { hint(t('mine')); return false } if (S.bl[i] === k) { hint(t('built')); return false } build(i, k); return true }
  if (tool === 'nuke') { yearOf() >= 1945 ? launch(i) : siege(i); return true } if (tool === 'zombie') { zombies(i); return true } if (tool === 'tornado') { spin(i); return true }
  if (tool === 'wave') { if (!tsunami(i)) { hint(t('sea')); return false } return true }
  return null
}

/* ───────── F MAKE A NATION ───────── */
const NAMES = { th: ['อาณาจักรแมว', 'สหพันธ์ส้มตำ', 'จักรวรรดิดาวเหนือ', 'ราชอาณาจักรหมูกระทะ', 'สาธารณรัฐเมฆา', 'แคว้นมังกรไฟ', 'นครพายุ', 'อาณาจักรหมาป่า', 'สหภาพชานม', 'ดินแดนตะวัน'], en: ['Cat Kingdom', 'Noodle Union', 'North Star Empire', 'Grill Republic', 'Cloudland', 'Fire Dragons', 'Storm City', 'Wolf Realm', 'Milk Tea League', 'Sunland'] };
const COLS = ['#ff4d4d', '#ff8c2e', '#ffd23e', '#6fd44b', '#1fb58f', '#33b8ff', '#4166f5', '#9b59ff', '#ff5fb7', '#f3efe4', '#5a4634', '#3b4252'];
function slotSet(c, d) { const o = C[c]; o.th = o.en = d.n; o.col = d.c; SK[c] = 1.15; o.rgb = hex(d.c); o.d = d; const v = document.createElement('canvas'); v.width = 80; v.height = 56; const g = v.getContext('2d'); g.fillStyle = d.c; g.fillRect(0, 0, 80, 56); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, 80, 9); g.fillRect(0, 47, 80, 9); const w = document.createElement('canvas'); w.width = w.height = 36; const y = w.getContext('2d'); y.drawImage(IMG[d.e], 0, 0, 36, 36); if (['#f3efe4', '#ffd23e'].includes(d.c)) { y.globalCompositeOperation = 'source-in'; y.fillStyle = '#2a2018'; y.fillRect(0, 0, 36, 36) } g.drawImage(w, 22, 10); FLAG[o.id] = roundFlag(v); A.flags[o.id] = v.toDataURL(); for (const k in SPR) if (k.endsWith('_' + c)) delete SPR[k] }
const freeSlot = () => { for (let c = NAT; c < REB; c++) if (!S.on || !S.alive[c]) return c; return -1 };
function maker(done) {
  const d = { n: pick(NAMES[lang] || NAMES.en), c: pick(COLS), e: 'e' + (1 + rnd(8) | 0) }; modal(t('mk'), '<div class="mk"><div class="r"><input maxlength="18"><button class="pill" aria-label="random">🎲</button></div><div class="sw"></div><div class="em"></div></div>', [[t('next'), () => { d.n = d.n.trim() || pick(NAMES[lang] || NAMES.en); done(d) }, 1], [t('back'), () => { if (!S.on) startPick(); else setTool('hand') }]]);
  const b = $('#modal .mk'), inp = b.querySelector('input'); inp.value = d.n; inp.setAttribute('aria-label', t('mkn')); inp.oninput = () => d.n = inp.value; b.querySelector('.r button').onclick = () => { inp.value = d.n = pick(NAMES[lang] || NAMES.en); sfx('click', .4) };
  const draw = () => { b.querySelector('.sw').replaceChildren(...COLS.map(c => { const e = document.createElement('button'); e.style.background = c; e.setAttribute('aria-label', c); e.className = d.c === c ? 'on' : ''; e.onclick = () => { d.c = c; sfx('click', .4); draw() }; return e })); b.querySelector('.em').replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8].map(n => { const e = document.createElement('button'); e.innerHTML = `<img src="${A.icons['e' + n]}" alt="">`; e.style.background = d.e === 'e' + n ? d.c : ''; e.className = d.e === 'e' + n ? 'on' : ''; e.onclick = () => { d.e = 'e' + n; sfx('click', .4); draw() }; return e })) }; draw()
}
function foundNation(c, i, n) {      // province i plus land neighbours become the new country
  const got = [i]; for (let k = 0; k < got.length && got.length < n; k++) for (const l of LINK[got[k]]) if (!l.sea && !got.includes(l.q) && got.length < n && S.cap[S.own[l.q]] !== l.q) got.push(l.q);
  S.alive[c] = true; S.cap[c] = i; for (const j of got) { S.tr[j] = Math.max(S.tr[j], CAP[j]); capture(j, c, P[i].x, P[i].y, true) } S.cap[c] = i; stats(); banner(t('found')(nm(c)), c); sfx('gong', .5); fireworks(P[i].x, P[i].y)
}
let placing = null;
function makeMine() { maker(d => { const c = NAT; slotSet(c, d); placing = c; show('#pick', 0); hint(t('place'), 1) }) }
function placeMine(i) { const c = placing; placing = null; newGame('play', c); foundNation(c, i, 3); S.tr[i] += 55; S.hist = [S.own.slice()]; enter(); fly(P[i].x, P[i].y, .95); hint(t(FR ? 'fh1' : 'h1')) }
function godNation() { const c = freeSlot(); if (c < 0) { setTool('hand'); return } maker(d => { slotSet(c, d); S.mk = c; hint(t('place'), 1) }) }

/* ───────── G MISSIONS ───────── */
const Q = [() => S.caps >= 1, () => FR ? S.f.fort || S.f.state : S.f.gather, () => S.f.c3, () => FR ? S.f.state : S.f.fort, () => S.f.ally, () => S.f.sail || !myPort(), () => S.f.capk, () => S.f.kill, () => share() >= .1, () => share() >= .25, () => share() >= .4, () => S.won];
function quests() { if (S.mode !== 'play' || S.lost || S.q >= Q.length) return; if (Q[S.q]()) { S.q++; S.mana = Math.min(100, S.mana + 20); sfx('coin', .6, 1.2); const b = $('#quest'); b.classList.remove('ok'); void b.offsetWidth; b.classList.add('ok'); if (S.q === 4 && !S.offer) S.tOffer = Math.min(S.tOffer, S.t + 4) } }
function uiQuest() { show('#quest', S.mode === 'play' && S.q < Q.length); if (S.mode !== 'play' || S.q >= Q.length) return; $('#quest').innerHTML = `<b>${t('qh')} ${S.q + 1}/${Q.length}</b><span>${qTxt(S.q)}</span><i style="width:${S.xp / lvNeed(S.lv) * 100}%"></i><u>LV ${S.lv + 1}</u>` }

/* ───────── H UNIT + CITY PICTURES (drawn once, then reused) ───────── */
const SPR = {}, cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
const FIRE = cvs(64, 64); { const g = FIRE.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,236,170,.95)'); q.addColorStop(.3, 'rgba(255,150,50,.75)'); q.addColorStop(.65, 'rgba(210,50,15,.3)'); q.addColorStop(1, 'rgba(120,20,5,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64) }
const PUFFW = cvs(64, 64); { const g = PUFFW.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(225,220,210,.8)'); q.addColorStop(1, 'rgba(225,220,210,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64) }
const mixc = (h, k) => { const c = hex(h).map(v => Math.round(255 * (k > 0 ? v + (1 - v) * k : v * (1 + k)))); return `rgb(${c})` };
const rr = (g, a, b, w, h, r) => { g.beginPath(); g.roundRect(a, b, w, h, r); g.fill() };
function tankS(c) { const k = 'tank_' + c; if (SPR[k]) return SPR[k]; const v = cvs(96, 96), g = v.getContext('2d'), m = C[c].col; g.fillStyle = c === S.me ? '#fff' : '#0a0e16'; rr(g, 14, 20, 60, 56, 9); g.fillStyle = '#2b2b2e'; rr(g, 17, 23, 54, 14, 5); rr(g, 17, 59, 54, 14, 5); g.fillStyle = '#55555a'; for (let i = 0; i < 7; i++) { g.fillRect(20 + i * 7.4, 24, 3, 12); g.fillRect(20 + i * 7.4, 60, 3, 12) } g.fillStyle = mixc(m, -.12); rr(g, 19, 33, 50, 30, 5); g.fillStyle = mixc(m, .22); rr(g, 22, 35, 42, 11, 4); g.fillStyle = '#0a0e16'; g.fillRect(50, 43, 39, 10); g.fillStyle = mixc(m, .1); g.fillRect(50, 45, 37, 6); g.fillStyle = '#0a0e16'; g.beginPath(); g.arc(44, 48, 15, 0, 7); g.fill(); g.fillStyle = mixc(m, .3); g.beginPath(); g.arc(44, 48, 13, 0, 7); g.fill(); g.fillStyle = mixc(m, -.1); g.beginPath(); g.arc(42, 50, 6, 0, 7); g.fill(); return SPR[k] = v }
function shipS(c) { const k = 'ship_' + c; if (SPR[k]) return SPR[k]; const v = cvs(112, 64), g = v.getContext('2d'), m = C[c].col, hull = (d) => { g.beginPath(); g.moveTo(8 - d, 18 - d); g.lineTo(70, 16 - d); g.quadraticCurveTo(96, 20 - d, 106 + d, 32); g.quadraticCurveTo(96, 44 + d, 70, 48 + d); g.lineTo(8 - d, 46 + d); g.closePath(); g.fill() }; g.fillStyle = c === S.me ? '#fff' : '#0a0e16'; hull(3); g.fillStyle = mixc(m, -.25); hull(0); g.fillStyle = '#b9a98a'; g.beginPath(); g.moveTo(14, 23); g.lineTo(70, 21); g.quadraticCurveTo(88, 25, 97, 32); g.quadraticCurveTo(88, 39, 70, 43); g.lineTo(14, 41); g.fill(); g.fillStyle = mixc(m, .15); rr(g, 28, 24, 26, 16, 4); g.fillStyle = mixc(m, .5); rr(g, 34, 27, 12, 10, 3); g.fillStyle = '#23262c'; for (const a of [18, 66]) { g.beginPath(); g.arc(a, 32, 5.5, 0, 7); g.fill(); g.fillRect(a, 30.5, 15, 3) } return SPR[k] = v }
const hcv = (w, h) => { const v = cvs(w * 2.5, h * 2.5); v.getContext('2d').scale(2.5, 2.5); return v };   // sharp when zoomed in
function cityS(sz, cap) { const k = 'city' + sz + cap; if (SPR[k]) return SPR[k]; const v = hcv(120, 84), g = v.getContext('2d'); let s = sz * 7 + 3 + cap; const R = () => (s = s * 16807 % 2147483647) / 2147483647; const L = []; for (let i = 0; i < 5 + sz * 5; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * (14 + sz * 9); L.push([60 + Math.cos(a) * d * 1.25, 52 + Math.sin(a) * d * .55, 7 + R() * 5, 6 + R() * (6 + sz * 5) * (1.3 - d / (24 + sz * 9))]) } L.sort((a, b) => a[1] - b[1]); g.fillStyle = 'rgba(0,0,0,.28)'; for (const [a, b, w, h] of L) { g.beginPath(); g.ellipse(a + w * .7, b + 1, w * .9, 4, 0, 0, 7); g.fill() } for (const [a, b, w, h] of L) { const roof = ['#c8583c', '#b5482f', '#8d97a5', '#d9a25a'][R() * 4 | 0]; g.fillStyle = '#efe4cd'; g.fillRect(a - w / 2, b - h, w * .55, h); g.fillStyle = '#bba988'; g.fillRect(a - w / 2 + w * .55, b - h, w * .45, h); g.fillStyle = roof; g.beginPath(); g.moveTo(a - w / 2 - 1, b - h); g.lineTo(a, b - h - w * .55); g.lineTo(a + w / 2 + 1, b - h); g.fill(); if (h > 10) { g.fillStyle = '#5b6b80'; g.fillRect(a - w * .3, b - h + 3, 1.6, 2); g.fillRect(a - w * .3, b - h + 7, 1.6, 2) } } return SPR[k] = v }
function bldS(k0) { const k = 'bld' + k0; if (SPR[k]) return SPR[k]; const v = hcv(72, 72), g = v.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(40, 60, 28, 8, 0, 0, 7); g.fill(); if (k0 === 1) { const tw = (a, b, w, h) => { g.fillStyle = '#c9c2b2'; g.fillRect(a, b, w * .6, h); g.fillStyle = '#8f897c'; g.fillRect(a + w * .6, b, w * .4, h); g.fillStyle = '#e4ddcc'; for (let i = 0; i < 3; i++) g.fillRect(a - 1 + i * (w + 2) / 2.7, b - 5, w / 4, 6) }; g.fillStyle = '#a9a293'; g.fillRect(16, 36, 40, 24); g.fillStyle = '#d6cfbe'; for (let i = 0; i < 5; i++) g.fillRect(17 + i * 8, 32, 5, 5); tw(8, 24, 14, 37); tw(50, 24, 14, 37); g.fillStyle = '#4a3322'; g.beginPath(); g.arc(36, 52, 7, Math.PI, 0); g.lineTo(43, 60); g.lineTo(29, 60); g.fill(); g.strokeStyle = '#4a3322'; g.lineWidth = 2; g.beginPath(); g.moveTo(36, 32); g.lineTo(36, 10); g.stroke(); g.fillStyle = '#d8402c'; g.beginPath(); g.moveTo(37, 10); g.lineTo(52, 15); g.lineTo(37, 20); g.fill() } else { g.fillStyle = '#a8553c'; g.fillRect(10, 38, 50, 22); g.fillStyle = '#7f3d2b'; g.fillRect(44, 38, 16, 22); g.fillStyle = '#5d6873'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(10 + i * 12, 38); g.lineTo(10 + i * 12, 28); g.lineTo(22 + i * 12, 38); g.fill() } g.fillStyle = '#c56a4d'; g.fillRect(48, 14, 8, 26); g.fillStyle = '#efe4cd'; g.fillRect(48, 18, 8, 4); g.fillStyle = '#ffd76a'; for (let i = 0; i < 4; i++) g.fillRect(14 + i * 8, 45, 5, 6) } return SPR[k] = v }
const GLOW = {}; function glow(c) { if (GLOW[c]) return GLOW[c]; const v = cvs(24, 24), g = v.getContext('2d'), q = g.createRadialGradient(12, 12, 0, 12, 12, 12); q.addColorStop(0, '#fff'); q.addColorStop(.25, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 24, 24); return GLOW[c] = v }
function towns() {                   // little cities, forts and factories on the map
  if (cam.z < .55) return; const al = clamp((cam.z - .55) * 5, 0, 1);
  const GP = gaps(); for (let i = 0; i < N; i++) { const p = P[i], a = sx(p.x), b = sy(p.y); if (a < -60 || b < -60 || a > W + 60 || b > H + 60 || p.r * cam.z < 20) continue; const cp = S.cap[S.own[i]] === i, sz = clamp((CAP[i] - 14) / 12 | 0, 0, 3), s = cityK(clamp(cam.z, .6, 1.7) * (cp ? .8 : .64), GP[i], 0); if (!s) continue; x.globalAlpha = al * (S.rad[i] > S.t ? .3 : .95); x.drawImage(cityE(i, sz, cp ? 1 : 0), a - 60 * s, b - 32 * s, 120 * s, 84 * s); x.globalAlpha = 1 }
}
function builds() { for (let i = 0; i < N; i++) if (S.bl[i]) { const p = P[i], a = sx(p.x), b = sy(p.y); if (a < -40 || b < -40 || a > W + 40 || b > H + 40 || cam.z < .42) continue; const s = clamp(36 * cam.z, 19, 50), X = a + s * .75, Y = b - s * .55; x.drawImage(bldE(S.bl[i]), X - s / 2, Y - s / 2, s, s); if (S.bl[i] === 2 && ERA.y >= 1800 && Math.random() < .03) smoke.push({ x: p.x + (s * .95) / cam.z, y: p.y - s / cam.z, vx: 5, vy: -9, t: 1.3, r: 2.5, w: 1 }) } }

/* ───────── I KEYBOARD: the mouse only picks and takes land, keys do the rest at the pointed province ───────── */
Object.assign(TXT.th, { keys: 'ปุ่มทั้งหมด', keysx: 'ซ่อนปุ่ม', kh: 'ชี้เมาส์ที่แคว้น แล้วกดปุ่ม', point: 'ชี้เมาส์ที่แคว้นก่อน', ks: [['WASD', 'เลื่อนแผนที่'], ['+ −', 'ซูม'], ['Space', 'หยุด / เล่น'], ['4 5 6', 'ความเร็ว'], ['H', 'ไปเมืองหลวง'], ['U', 'ไปชายแดนที่น่าตี'], ['M', 'เสียง'], ['Esc', 'เมนู / ยกเลิก']] });
Object.assign(TXT.en, { keys: 'All keys', keysx: 'Hide keys', kh: 'Point at a province, then press a key', point: 'Point at a province first', ks: [['WASD', 'Move map'], ['+ −', 'Zoom'], ['Space', 'Pause'], ['4 5 6', 'Speed'], ['H', 'Capital'], ['U', 'Best front'], ['M', 'Sound'], ['Esc', 'Menu / cancel']] });
const KEYOF = { ally: 'T', troops: 'Q', shield: 'E', fort: 'R', factory: 'F', plague: 'Z', rebel: 'X', meteor: 'C', nuke: 'V', dice: 'G', zombie: 'B', wave: 'N', tornado: 'J', dove: 'K', war: 'L', paint: 'P', nation: 'O' };
const held = new Set(), open = q => !$(q).classList.contains('hide');
function castKey(k) {
  if (!toolList().some(e => e[0] === k)) return;
  if (k === 'dice') { uiTools(); [...$('#tools').children].pop().click(); return }
  if (k === 'nation') { setTool(k); return }
  const i = ptr && !ptr.touch ? hov : -1;
  if (k === 'war' || k === 'paint') { if (tool !== k) setTool(k); else if (k === 'paint') sel = -1; if (i >= 0) useTool(i, true); return }  // these two need two picks
  if (FR && k === 'ally') { openDip(hovC); return } if (i < 0) { hint(t('point')); sfx('err', .4); return }
  tool = k; useTool(i, true); tool = 'hand'; uiTools();
}
function onKey(e) {
  if (e.target.tagName === 'INPUT') { if (e.code === 'Enter') { const b = $('#modal .big'); b && b.click() } return }
  if (e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code, n = /^(Digit|Numpad)[1-9]$/.test(c) ? +c.slice(-1) : 0, L = c.startsWith('Key') ? c[3] : ''; keyShift = e.shiftKey;
  if (['Space', 'Tab', 'Enter'].includes(c) || c.startsWith('Arrow')) e.preventDefault(); audioOn();
  if (/^(Key[WASD]|Arrow|Equal|Minus|NumpadAdd|NumpadSubtract)/.test(c)) held.add(c); if (e.repeat) return;
  const press = q => { const b = document.querySelector(q); if (b) b.click(); return !!b };
  if (showKey(c, n)) return;
  if (S.pick) { if (n) takeCard(n - 1); return }
  if (open('#modal')) { if (n) press(`#modal [data-k="${n}"]`); else if (c === 'Enter') press('#modal .big'); else if (c === 'Escape' && S.on && !S.lost) { const b = [...document.querySelectorAll('#modal .row button')]; ($('#modal h2').textContent === 'Empires Redrawn' ? b[0] : b[b.length - 1]).click() } return }
  if (open('#regs')) { regKey(c, n); return }
  if (open('#eras')) { eraKey(c, n); return }
  if (open('#menu')) { if (n === 1) $('#mPlay').click(); if (n === 2) $('#mGod').click(); if (n === 3 && open('#mCont')) $('#mCont').click(); return }
  if (L === 'M') { muteT(); return }
  if (picking > -2) { if (c === 'Enter' && !press('#pick .big')) { hint(t(placing === null ? 'pickno' : 'place'), 1); sfx('err', .5) } if (L === 'R' && placing === null) choose(randC()); if (c === 'Escape') placing !== null ? startPick() : eraMenu('play'); return }
  if (!S.on || replaying) return;
  if (S.offer && (L === 'Y' || L === 'N')) { press(`#offer [data-k="${L}"]`); return }
  if (c === 'Space') setSpeed(S.speed ? 0 : 1); else if (c === 'Tab') toggleKeys(); else if (c === 'Escape') tool !== 'hand' ? setTool('hand') : $('#bMenu').click(); else if (L === 'H') $('#bHome').click(); else if (L === 'U') $('#bFront').click();
  else if (n >= 1 && n <= 3) { ratio = [.25, .5, 1][n - 1]; sfx('click', .4); uiTools() } else if (n >= 4 && n <= 6) { setSpeed([1, 2, 4][n - 4]); sfx('click', .4) }
  else for (const k in KEYOF) if (KEYOF[k] === L) { castKey(k); if (RAPID[k]) rk = { k, c, t: .32, i: hov } }
}
function keyMove(dt) {               // hold WASD / arrows to move, + - to zoom
  if (!held.size || S.pick || open('#modal') || open('#menu') || open('#eras') || open('#regs')) return; const h = (...k) => k.some(q => held.has(q)) ? 1 : 0, v = 750 * dt / cam.z, a = h('KeyD', 'ArrowRight') - h('KeyA', 'ArrowLeft'), b = h('KeyS', 'ArrowDown') - h('KeyW', 'ArrowUp'), z = h('Equal', 'NumpadAdd') - h('Minus', 'NumpadSubtract');
  if (!a && !b && !z) return; cam.go = 0; cam.x += a * v; cam.y += b * v; cam.z *= Math.exp(z * dt * 1.6); clampCam(); if (ptr && !ptr.touch && !drag) hov = near(...world({ clientX: ptr.x, clientY: ptr.y }));
}
function toggleKeys() { store.keys = !store.keys; saveStore(); sfx('click', .4); uiKeys() }
function uiKeys() {
  const o = !!store.keys, m = TOOLS.find(k => k[0] === tool); $('#bottom').classList.toggle('open', o);
  $('#keyb').innerHTML = o ? `<kbd>Tab</kbd>${t('keysx')}` : `${tn(tool)}${tool === 'hand' ? ' ' + ratio * 100 + '%' : ''}<i></i><kbd>Tab</kbd>${t('keys')}`; $('#keyb').onclick = toggleKeys;
  $('#keyl').innerHTML = `<span>${t('kh')}</span>` + t('ks').map(([k, s]) => `<span><kbd>${k}</kbd>${s}</span>`).join('');
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && e.detail) b.blur() });

window.G = { onKey, castKey, get hov() { return hov }, set hov(v) { hov = v; ptr = { touch: false, x: 0, y: 0 } }, get tool() { return tool }, get ratio() { return ratio }, get sel() { return sel }, takeCard, share, flood, shock, build, openDip, slotSet, foundNation, placeMine, NAT, ZOM, REB, uiTick, FLAG, chances, makeAlly, betray, uiCards, uiOffer, toMenu, startPick, maker, makeMine, uiAll, get bufs() { return bufs }, mus, audioOn, save, TU, S, st, step, newGame, TXT, useTool, begin, clickProv, C, P, LINK, N, K, attack, sources, defMul, atWar, render, cam, fly, setTool, stats };
