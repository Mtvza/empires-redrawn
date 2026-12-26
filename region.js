'use strict';
/* EMPIRES REDRAWN part 5 — which part of the world. Every map is its own file in maps/. Another map = the page reloads with that file, then goes on where the player was.
   MAPID is set in index.html, A.regions (names, size, small picture) comes from tools/build.py, windows from tools/regions.py */
const RTX = {
  //    choose            | all  zones  1 continent  2 continents  3 continents  world | med mideast sasia easia seasia wafrica camerica europe asia africa namerica samerica oceania eurasia eurafrica asiaoce americas oldworld world classic
  en: 'Choose a region|All~Zones~One continent~Two continents~Three continents~Whole world|Mediterranean~Middle East~South Asia~East Asia~Southeast Asia~West Africa~Central America & Caribbean~Europe~Asia~Africa~North America~South America~Oceania~Europe + Asia~Europe + Africa~Asia + Oceania~The Americas~Europe + Asia + Africa~The whole world~Europe, North Africa, West & South Asia',
  th: 'เลือกภูมิภาค|ทั้งหมด~โซน~1 ทวีป~2 ทวีป~3 ทวีป~ทั้งโลก|เมดิเตอร์เรเนียน~ตะวันออกกลาง~เอเชียใต้~เอเชียตะวันออก~เอเชียตะวันออกเฉียงใต้~แอฟริกาตะวันตก~อเมริกากลางและแคริบเบียน~ยุโรป~เอเชีย~แอฟริกา~อเมริกาเหนือ~อเมริกาใต้~โอเชียเนีย~ยุโรป + เอเชีย~ยุโรป + แอฟริกา~เอเชีย + โอเชียเนีย~อเมริกาเหนือ + ใต้~ยุโรป + เอเชีย + แอฟริกา~ทั้งโลก~ยุโรป แอฟริกาเหนือ เอเชียตะวันตกและใต้',
  zh: '选择地区|全部~区域~一个大洲~两个大洲~三个大洲~全世界|地中海~中东~南亚~东亚~东南亚~西非~中美洲和加勒比~欧洲~亚洲~非洲~北美洲~南美洲~大洋洲~欧洲 + 亚洲~欧洲 + 非洲~亚洲 + 大洋洲~南北美洲~欧洲 + 亚洲 + 非洲~全世界~欧洲、北非、西亚和南亚',
  es: 'Elige una región|Todas~Zonas~Un continente~Dos continentes~Tres continentes~Mundo entero|Mediterráneo~Oriente Medio~Asia del Sur~Asia Oriental~Sudeste Asiático~África Occidental~Centroamérica y Caribe~Europa~Asia~África~América del Norte~América del Sur~Oceanía~Europa + Asia~Europa + África~Asia + Oceanía~Las Américas~Europa + Asia + África~El mundo entero~Europa, norte de África, Asia occidental y del sur',
  pt: 'Escolha uma região|Todas~Zonas~Um continente~Dois continentes~Três continentes~Mundo inteiro|Mediterrâneo~Oriente Médio~Sul da Ásia~Leste Asiático~Sudeste Asiático~África Ocidental~América Central e Caribe~Europa~Ásia~África~América do Norte~América do Sul~Oceania~Europa + Ásia~Europa + África~Ásia + Oceania~As Américas~Europa + Ásia + África~O mundo inteiro~Europa, norte da África, oeste e sul da Ásia',
  fr: 'Choisissez une région|Toutes~Zones~Un continent~Deux continents~Trois continents~Monde entier|Méditerranée~Moyen-Orient~Asie du Sud~Asie de l’Est~Asie du Sud-Est~Afrique de l’Ouest~Amérique centrale et Caraïbes~Europe~Asie~Afrique~Amérique du Nord~Amérique du Sud~Océanie~Europe + Asie~Europe + Afrique~Asie + Océanie~Les Amériques~Europe + Asie + Afrique~Le monde entier~Europe, Afrique du Nord, Asie de l’Ouest et du Sud',
  de: 'Region wählen|Alle~Zonen~Ein Kontinent~Zwei Kontinente~Drei Kontinente~Ganze Welt|Mittelmeer~Naher Osten~Südasien~Ostasien~Südostasien~Westafrika~Mittelamerika und Karibik~Europa~Asien~Afrika~Nordamerika~Südamerika~Ozeanien~Europa + Asien~Europa + Afrika~Asien + Ozeanien~Nord- und Südamerika~Europa + Asien + Afrika~Die ganze Welt~Europa, Nordafrika, West- und Südasien',
  ru: 'Выберите регион|Все~Зоны~Один континент~Два континента~Три континента~Весь мир|Средиземноморье~Ближний Восток~Южная Азия~Восточная Азия~Юго-Восточная Азия~Западная Африка~Центральная Америка и Карибы~Европа~Азия~Африка~Северная Америка~Южная Америка~Океания~Европа + Азия~Европа + Африка~Азия + Океания~Обе Америки~Европа + Азия + Африка~Весь мир~Европа, Северная Африка, Западная и Южная Азия',
  ja: '地域を選ぶ|すべて~エリア~1大陸~2大陸~3大陸~全世界|地中海~中東~南アジア~東アジア~東南アジア~西アフリカ~中央アメリカとカリブ~ヨーロッパ~アジア~アフリカ~北アメリカ~南アメリカ~オセアニア~ヨーロッパ + アジア~ヨーロッパ + アフリカ~アジア + オセアニア~南北アメリカ~ヨーロッパ + アジア + アフリカ~全世界~ヨーロッパ、北アフリカ、西・南アジア',
  ko: '지역 선택|전체~구역~대륙 1개~대륙 2개~대륙 3개~전 세계|지중해~중동~남아시아~동아시아~동남아시아~서아프리카~중앙아메리카와 카리브~유럽~아시아~아프리카~북아메리카~남아메리카~오세아니아~유럽 + 아시아~유럽 + 아프리카~아시아 + 오세아니아~남북 아메리카~유럽 + 아시아 + 아프리카~전 세계~유럽, 북아프리카, 서아시아와 남아시아',
  id: 'Pilih wilayah|Semua~Zona~Satu benua~Dua benua~Tiga benua~Seluruh dunia|Mediterania~Timur Tengah~Asia Selatan~Asia Timur~Asia Tenggara~Afrika Barat~Amerika Tengah dan Karibia~Eropa~Asia~Afrika~Amerika Utara~Amerika Selatan~Oseania~Eropa + Asia~Eropa + Afrika~Asia + Oseania~Benua Amerika~Eropa + Asia + Afrika~Seluruh dunia~Eropa, Afrika Utara, Asia Barat dan Selatan' };
for (const l in RTX) { const [h, c, n] = RTX[l].split('|'); Object.assign(TXT[l], { regh: h, regc: c.split('~'), regn: n.split('~') }) }
// 15 more regions
const RT2 = {
 "en": "Western Europe~Nordic & Baltic~Balkans & Anatolia~Eastern Europe~Central Asia~North Africa & Sahara~East Africa~Southern Africa~Japan & Korea~Indonesia & Malaya~United States~Andes & South America~Silk Road~Indian Ocean~Atlantic",
 "th": "ยุโรปตะวันตก~นอร์ดิกและบอลติก~บอลข่านและอนาโตเลีย~ยุโรปตะวันออก~เอเชียกลาง~แอฟริกาเหนือและซาฮารา~แอฟริกาตะวันออก~แอฟริกาใต้~ญี่ปุ่นและเกาหลี~หมู่เกาะอินโดนีเซียและมลายู~สหรัฐอเมริกา~แอนดีสและอเมริกาใต้~เส้นทางสายไหม~มหาสมุทรอินเดีย~มหาสมุทรแอตแลนติก",
 "zh": "西欧~北欧与波罗的海~巴尔干与安纳托利亚~东欧~中亚~北非与撒哈拉~东非~南部非洲~日本与朝鲜半岛~印尼与马来~美国~安第斯与南美~丝绸之路~印度洋~大西洋",
 "es": "Europa Occidental~Nórdicos y Báltico~Balcanes y Anatolia~Europa del Este~Asia Central~Norte de África y Sáhara~África Oriental~África Austral~Japón y Corea~Indonesia y Malaya~Estados Unidos~Andes y Sudamérica~Ruta de la Seda~Océano Índico~Atlántico",
 "pt": "Europa Ocidental~Nórdicos e Báltico~Bálcãs e Anatólia~Leste Europeu~Ásia Central~Norte da África e Saara~África Oriental~África Austral~Japão e Coreia~Indonésia e Malaia~Estados Unidos~Andes e América do Sul~Rota da Seda~Oceano Índico~Atlântico",
 "fr": "Europe de l’Ouest~Nordiques et Baltique~Balkans et Anatolie~Europe de l’Est~Asie centrale~Afrique du Nord et Sahara~Afrique de l’Est~Afrique australe~Japon et Corée~Indonésie et Malaisie~États-Unis~Andes et Amérique du Sud~Route de la soie~Océan Indien~Atlantique",
 "de": "Westeuropa~Nordeuropa und Baltikum~Balkan und Anatolien~Osteuropa~Zentralasien~Nordafrika und Sahara~Ostafrika~Südliches Afrika~Japan und Korea~Indonesien und Malaya~Vereinigte Staaten~Anden und Südamerika~Seidenstraße~Indischer Ozean~Atlantik",
 "ru": "Западная Европа~Скандинавия и Балтика~Балканы и Анатолия~Восточная Европа~Средняя Азия~Северная Африка и Сахара~Восточная Африка~Южная Африка (регион)~Япония и Корея~Индонезия и Малайя~США~Анды и Южная Америка~Шёлковый путь~Индийский океан~Атлантика",
 "ja": "西ヨーロッパ~北欧とバルト海~バルカンとアナトリア~東ヨーロッパ~中央アジア~北アフリカとサハラ~東アフリカ~南部アフリカ~日本と朝鮮半島~インドネシアとマラヤ~アメリカ合衆国~アンデスと南米~シルクロード~インド洋~大西洋",
 "ko": "서유럽~북유럽과 발트해~발칸과 아나톨리아~동유럽~중앙아시아~북아프리카와 사하라~동아프리카~남부 아프리카~일본과 한반도~인도네시아와 말라야~미국~안데스와 남미~실크로드~인도양~대서양",
 "id": "Eropa Barat~Nordik dan Baltik~Balkan dan Anatolia~Eropa Timur~Asia Tengah~Afrika Utara dan Sahara~Afrika Timur~Afrika bagian Selatan~Jepang dan Korea~Indonesia dan Malaya~Amerika Serikat~Andes dan Amerika Selatan~Jalur Sutra~Samudra Hindia~Atlantik"
};
for (const l in RT2) TXT[l].regn.push(...RT2[l].split('~'));
const RID = 'med mideast sasia easia seasia wafrica camerica europe asia africa namerica samerica oceania eurasia eurafrica asiaoce americas oldworld world classic weurope nordic balkans eeurope casia nafrica eafrica safrica jpkor nusantara usa andes silkroad indianocean atlantic'.split(' ');
const regName = id => t('regn')[RID.indexOf(id)];
let regMode = 'play', regCat = store.regc | 0, regSel = 0;
{ const d = document.createElement('div'); d.id = 'regs'; d.className = 'screen hide'; document.body.insertBefore(d, $('#pick')) }
let regList = () => A.regions.filter(r => !regCat || r.g === regCat);
function regMenu(mode) { save(); S.on = false; picking = -2; placing = null; regMode = mode; for (const q of ['#menu', '#hud', '#pick', '#modal', '#cards', '#offer', '#eras']) show(q, 0); show('#regs', 1); unhint(); if (!regList().some(r => r.id === MAPID)) regCat = 0; regSel = Math.max(0, regList().findIndex(r => r.id === MAPID)); uiRegs(); sfx('click', .4) }
function uiRegs() {
  const b = $('#regs'), l = regList(); b.innerHTML = `<h2>${t('regh')}</h2><div class="rc">${t('regc').map((s, i) => `<button class="${i === regCat ? 'on' : ''}">${s}</button>`).join('')}<kbd>Tab</kbd></div><div class="rg"></div><div class="row"><button class="pill">${t('back')}</button></div>`;
  b.querySelectorAll('.rc button').forEach((e, i) => e.onclick = () => setCat(i)); b.querySelector('.row button').onclick = () => { show('#regs', 0); toMenu() };
  l.forEach((r, k) => { const v = document.createElement('button'); v.className = 'rcd' + (k === regSel ? ' on' : ''); v.innerHTML = `<img src="${r.th}" alt=""><b>${regName(r.id)}</b><span>${r.n} ${t('prov')} · ${r.c} ${t('nat')}</span>`; v.onclick = () => regGo(r.id); b.querySelector('.rg').append(v) })
}
function setCat(i) { regCat = store.regc = i; saveStore(); regSel = 0; sfx('click', .4); uiRegs() }
const comeBack = what => { sessionStorage.cc1go = what; saveStore(); location.reload() };
function regGo(id) { if (id === MAPID) { show('#regs', 0); eraMenu(regMode); return } store.map = id; show('#load', 1); comeBack(regMode) }
function regKey(c, n) {
  const l = regList(), cols = getComputedStyle($('#regs .rg')).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, KeyD: 1, ArrowLeft: -1, KeyA: -1, ArrowDown: cols, KeyS: cols, ArrowUp: -cols, KeyW: -cols }[c];
  if (d) { regSel = clamp(regSel + d, 0, l.length - 1); sfx('click', .3); document.querySelectorAll('.rcd').forEach((e, k) => { e.classList.toggle('on', k === regSel); if (k === regSel) e.scrollIntoView({ block: 'nearest' }) }) }
  else if (c === 'Tab') setCat((regCat + 1) % t('regc').length); else if (n && n <= t('regc').length) setCat(n - 1); else if (c === 'Enter' || c === 'Space') regGo(l[regSel].id); else if (c === 'Escape') { show('#regs', 0); toMenu() }
}
function regBoot() {                 // after a reload: carry on with what the player had chosen
  const w = sessionStorage.cc1go; delete sessionStorage.cc1go; if (w === 'load') loadSave(); else if (w === 'play' || w === 'god') eraMenu(w)
}
$('#mPlay').onclick = () => { audioOn(); store.tut ? regMenu('play') : tutor(() => regMenu('play')) }; $('#mGod').onclick = () => { audioOn(); regMenu('god') };
Object.assign(G, { regMenu, regGo, setCat, regName, MAPID, regions: A.regions });
