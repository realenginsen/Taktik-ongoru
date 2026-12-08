// LASK vs Fenerbahçe — UEFA Şampiyonlar Ligi 2026-27, lig aşaması 6. hafta, 9 Dec 2026, 23:00 TSİ, Raiffeisen Arena (Oberösterreich Arena), Linz
// Sources: Sports Mole (form, eksikler, 11'ler, puanlar, Avusturya rakiplerine karşı seri, ŞL'de üst üste 3 galibiyet yok, LASK 10 gol yedi, tahmin 1-2),
// The Stats Zone (11'ler, LASK maçlarında 4 gol ortalaması), Fotomaç (FB muhtemel 11; Belözoğlu basın toplantısı: LASK agresif, 5 kişiyle ceza sahası, duran top, hedef ilk 24),
// Daily Sabah (LASK 3-5-2, Lang–Adeniran, ilk resmî karşılaşma, puanlar), Milli Gazete (saat, hakem, Asensio, İsmail kart sınırı)
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FF5A3C',
    h: { code: 'LASK', name: 'LASK', col: '#EDEDED', colD: '#8A8A8A', ink: '#111111', textCol: '#FFFFFF', stripe: '#111111', logo: 'lask',
      tok: ['#FFFFFF', '#E6E6E6', '#9A9A9A'], tokRim: '#111111', tagBar: '#111111', run: '#FFFFFF', trail: '#E6E6E6',
      intro: ['#111111', '#3A3A3A'], introText: '#FFFFFF', card: ['#3A3A3A', '#0E0E0E'], glow: '#FFFFFF',
      shirt: '#111111', shirtD: '#000000', stripes: 'rgba(255,255,255,.95)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'FB', name: 'FENERBAHÇE', col: '#14307A', colD: '#0A1A45', ink: '#FFE14D', textCol: '#FFE14D', stripe: '#FFE14D', logo: 'fb',
      tok: ['#4F6FC4', '#14307A', '#0A1A45'], tokRim: '#FFE14D', tagBar: '#FFE14D', run: '#FFE680', trail: '#FFE14D',
      intro: ['#0A1A45', '#F5D20A'], introText: '#FFE14D', card: ['#14307A', '#070F2A'], glow: '#FFE680',
      shirt: '#14307A', shirtD: '#0A1A45', trim: '#FFE14D', numCol: '#FFE14D', numStroke: null }
  },
  compLogo: 'lig_ucl',
  hud: { comp: 'ŞAMPİYONLAR LİGİ · 6. HAFTA' },
  intro: { hSmall: '', hBig: 'LASK', aSmall: '', aBig: 'FENERBAHÇE', strip: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI · 6. HAFTA',
    date: '9 ARALIK 2026 · 23:00 TSİ', venue: 'RAIFFEISEN ARENA · LINZ' },
  players: {
    jun: ['JUNGWIRTH', 'h'], mby: ['MBUYAMBA', 'h'], tor: ['TORNICH', 'h'], fre: ['FRECKLETON', 'h'], jor: ['JØRGENSEN', 'h'], bog: ['BOGARDE', 'h'],
    lju: ['LJUBIČIĆ', 'h'], hor: ['HORVATH', 'h'], dib: ['DIBANGO', 'h'], lan: ['LANG', 'h'], ade: ['ADENIRAN', 'h'],
    ede: ['EDERSON', 'a'], sem: ['SEMEDO', 'a'], skr: ['ŠKRINIAR', 'a'], opp: ['OPPONG', 'a'], bro: ['BROWN', 'a'], kan: ['KANTÉ', 'a'],
    isy: ['İSMAİL', 'a'], ogu: ['OĞUZ', 'a'], gre: ['GREENWOOD', 'a'], ker: ['KEREM', 'a'], mur: ['MURIQI', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'LASK · 3-5-2', formA: 'FENERBAHÇE · 4-2-3-1',
    kickoff: {
      jun: [.5, .95], mby: [.70, .85], tor: [.5, .87], fre: [.30, .85], jor: [.88, .68], bog: [.62, .70], lju: [.5, .74], hor: [.38, .70], dib: [.12, .68],
      lan: [.40, .54], ade: [.60, .54],
      ede: [.5, .05], sem: [.16, .20], skr: [.38, .15], opp: [.62, .15], bro: [.84, .20], kan: [.40, .30], isy: [.60, .30],
      ogu: [.18, .40], gre: [.5, .38], ker: [.82, .40], mur: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ', consensus: 'SPORTS MOLE: LASK 1-2 FENERBAHÇE',
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: LASK kanat bek + ceza sahasına beş kişi (Belözoğlu'nun uyarısı)
M.scen.push({
  base: { jor: [.86, .30], ade: [.58, .22], lan: [.44, .24], dib: [.18, .30], hor: [.40, .36], lju: [.54, .40], bog: [.70, .38], mby: [.70, .56], tor: [.5, .60], fre: [.30, .56], jun: [.5, .95],
    ede: [.5, .03], bro: [.82, .24], opp: [.58, .14], skr: [.44, .14], sem: [.22, .18], kan: [.48, .24], isy: [.60, .26], ker: [.78, .36], ogu: [.24, .36], gre: [.50, .40], mur: [.50, .52] },
  moves: [[0.2, 1.0, 'jor', [.88, .14]], [0.3, 1.0, 'bro', [.85, .17]], [0.6, 1.6, 'ade', [.56, .07]], [0.6, 1.6, 'lan', [.42, .08]], [0.6, 1.7, 'dib', [.28, .09]],
    [0.6, 1.6, 'hor', [.46, .17]], [0.7, 1.6, 'opp', [.55, .08]], [0.7, 1.6, 'skr', [.43, .09]], [0.7, 1.7, 'sem', [.32, .11]], [1.6, 2.0, 'ede', [.46, .04]], [0.6, 1.6, 'kan', [.48, .16]]],
  ball: [[0, 'bog'], [0.3, 'jor'], [1.0, 'jor'], [1.65, 'dib', { h: 2.4 }], [1.8, 'dib'], [2.05, [.47, -.005], { h: .5 }]],
  runs: [['jor', 0.2, 1.0, 'drib'], ['ade', 0.6, 1.6, 'run'], ['lan', 0.6, 1.6, 'run'], ['dib', 0.6, 1.7, 'run'], ['hor', 0.6, 1.6, 'run']],
  hls: [[0.2, 1.4, 'jor'], [0.6, 9, 'dib']],
  goldAfter: 1.0,
  cam: [[0, { x: .66, y: .30, dist: 66, el: 56, yaw: 6 }], [1.0, { x: .60, y: .22, dist: 70, el: 55, yaw: 4 }], [1.8, { x: .50, y: .14, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .48, y: .12, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 1 · LASK'IN YOLU", title: 'BEŞ KİŞİYLE CEZA SAHASINA'
});
// ---- Senaryo 2: Fenerbahçe geçişi — Kanté kapar, Greenwood taşır, Oğuz kanat bekin arkasında, Muriqi bitirir
M.scen.push({
  base: { dib: [.12, .36], jor: [.88, .36], lan: [.42, .30], ade: [.58, .30], hor: [.38, .42], lju: [.50, .46], bog: [.62, .42], fre: [.30, .60], tor: [.5, .62], mby: [.70, .60], jun: [.5, .93],
    kan: [.46, .38], gre: [.52, .50], ogu: [.20, .48], ker: [.80, .48], mur: [.50, .56], isy: [.58, .34], sem: [.20, .22], skr: [.42, .20], opp: [.58, .20], bro: [.80, .22], ede: [.5, .05] },
  moves: [[0.0, 0.3, 'kan', [.44, .40]], [0.8, 1.3, 'gre', [.48, .62]], [0.6, 2.0, 'ogu', [.20, .82]], [0.8, 2.2, 'dib', [.16, .66]], [0.9, 2.4, 'fre', [.26, .78]],
    [0.8, 2.6, 'mur', [.50, .86]], [1.0, 2.6, 'tor', [.45, .86]], [2.0, 2.4, 'ogu', [.24, .88]], [2.6, 3.0, 'jun', [.50, .93]], [0.8, 2.4, 'ker', [.74, .78]]],
  ball: [[0, 'hor'], [0.3, 'kan'], [0.5, 'kan'], [0.8, 'gre'], [1.3, 'gre'], [2.0, 'ogu'], [2.4, 'ogu'], [2.75, 'mur'], [2.9, 'mur'], [3.2, [.53, 1.005], { h: .4 }]],
  runs: [['ogu', 0.6, 2.0, 'run'], ['gre', 0.8, 1.3, 'drib'], ['mur', 0.8, 2.6, 'run']],
  hls: [[0, 0.9, 'kan'], [0.7, 1.6, 'gre'], [0.6, 2.6, 'ogu'], [2.4, 9, 'mur']],
  goldAfter: 2.4,
  cam: [[0, { x: .46, y: .44, dist: 68, el: 56, yaw: 0 }], [1.2, { x: .36, y: .62, dist: 72, el: 55, yaw: 0 }], [2.2, { x: .34, y: .78, dist: 62, el: 54, yaw: 0 }], [3.2, { x: .48, y: .84, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .50, y: .86, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · FENER'İN YOLU", title: 'KANAT BEKİN ARKASI'
});
// ---- Senaryo 3: Fenerbahçe duran top — Greenwood korner, Oppong perde, Muriqi ön direği çeker, Škriniar kafa
M.scen.push({
  base: { gre: [.015, .992], skr: [.40, .80], opp: [.56, .80], mur: [.52, .86], kan: [.46, .74], sem: [.30, .74], isy: [.60, .70], ker: [.68, .82], ogu: [.70, .62], bro: [.60, .52], ede: [.5, .06],
    jun: [.5, .97], tor: [.48, .90], mby: [.56, .90], fre: [.40, .92], lju: [.44, .86], bog: [.58, .84], hor: [.36, .84], dib: [.30, .96], jor: [.66, .90], lan: [.50, .78], ade: [.64, .64] },
  moves: [[0.3, 1.1, 'skr', [.47, .89]], [0.3, 1.0, 'opp', [.50, .86]], [0.3, 1.0, 'mur', [.40, .95]], [0.4, 1.0, 'fre', [.40, .96]], [0.4, 1.1, 'tor', [.50, .915]], [0.6, 1.2, 'jun', [.48, .97]]],
  ball: [[0, 'gre'], [0.5, 'gre'], [1.15, 'skr', { h: 3.0 }], [1.25, 'skr'], [1.5, [.52, 1.005], { h: .6 }]],
  runs: [['skr', 0.3, 1.1, 'run'], ['mur', 0.3, 1.0, 'run']],
  hls: [[0, 1.0, 'gre'], [0.3, 9, 'skr'], [0.3, 1.2, 'opp']],
  goldAfter: 0.5,
  cam: [[0, { x: .30, y: .86, dist: 62, el: 52, yaw: -10 }], [0.8, { x: .40, y: .86, dist: 62, el: 52, yaw: -6 }], [1.5, { x: .48, y: .90, dist: 56, el: 50, yaw: 0 }], [8.5, { x: .50, y: .90, dist: 60, el: 50, yaw: 0 }]],
  kicker: 'SENARYO 3 · DURAN TOP', title: 'GREENWOOD ATAR, ŠKRINIAR VURUR'
});

// ================= v3 reels kurgusu =================
M.reel = {
  tag: 'ŞL · 6. HAFTA · 9 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'ŞAMPİYONLAR LİGİ', sub: 'LİG AŞAMASI · 6. HAFTA' },
  hook: {
    scen: 2, t0: 0, freezeAt: (5 * 60 / 124), beats: 12, every: 1.6,
    lines: ["FENER ŞL'DE", 'HİÇ ÜST ÜSTE', '3 KAZANAMADI'],
    cam: [[0, { x: .46, y: .46, dist: 62, el: 46, yaw: -10 }], [(5 * 60 / 124), { x: .36, y: .70, dist: 70, el: 46, yaw: -4 }], [(12 * 60 / 124), { x: .36, y: .72, dist: 68, el: 48, yaw: 0 }]],
    focus: ['gre', 'ogu', 'dib'],
    draw: [
      { k: 'circle', a: [.20, .74], r: 8, c: 'acc', at: 0, d: .35, lab: 'BU GECE YOLU BU MU?', ly: -10, lx: 330 },
      { k: 'arrow', a: 'ogu', b: [.20, .82], c: 'acc', bend: .08, at: .5, d: .4 }
    ]
  },
  table: { kicker: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI', head: 'PUAN DURUMU · 5 MAÇ SONRA',
    list: [8, 9, 16, 21, 24, 25],
    rows: [{ pos: 16, side: 'a', name: 'Fenerbahçe', pts: 8 }, { pos: 21, side: 'h', name: 'LASK', pts: 6 }],
    cuts: [{ after: 8, lab: 'İLK 8 DOĞRUDAN SON 16' }, { after: 24, lab: 'İLK 24 PLAY-OFF', c: 'danger' }],
    note: "Belözoğlu'nun ilk hedefi ilk 24'te kalmak (Fotomaç). Fenerbahçe tüm kulvarlarda 6 maçtır yenilmiyor (Sports Mole)." },
  stats: [
    { big: '7G 3B', kick: 'FENERBAHÇE · AVUSTURYA RAKİPLERİ', line: 'Fenerbahçe, Avusturya takımlarına karşı 10 maçta hiç kaybetmedi.', src: 'Kaynak: Sports Mole', side: 'a' },
    { big: '10', kick: 'LASK · 5 MAÇTA YEDİĞİ GOL', line: "LASK, ŞL'de 5 maçta 10 gol yedi.", src: 'Kaynak: Sports Mole', side: 'h' },
    { big: '4', kick: 'LASK MAÇLARI · GOL ORTALAMASI', line: "LASK'ın ŞL maçlarında maç başı 4 gol çıktı.", src: 'Kaynak: The Stats Zone', side: 'h' }
  ],
  shape: {
    kicker: "MUHTEMEL 11'LER", head: '3-5-2 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'gre', lab: 'ASENSİO YOK', ly: -74, lx: 0 }, { pid: 'mby', lab: 'ANDRADE YOK', ly: 78, lx: 40 }],
    note: "Belirsiz: FB'de stoper Oppong ya da Aké, sol kanat Kerem ya da İrfan Can. LASK'ta forvet Lang ya da Kalajdzic. İsmail bir sarı kartla cezalı duruma düşer."
  },
  verdictHead: 'FENERBAHÇE KAZANIR',
  altShort: "LASK'ın maçlarında ortalama 4 gol çıkıyor; Belözoğlu da savunmada gelişmeleri gereken yerler olduğunu söyledi. Ceza sahası kalabalığı bir gol bulursa 2-2."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'LASK', head: 'BEŞ KİŞİYLE CEZA SAHASINA', result: 'GOL',
  freeze: { at: 1.0, lead: 0, beats: 8, focus: ['jor', 'ade', 'lan', 'dib', 'hor'],
    note: "Belözoğlu: LASK sahasında çok agresif, bir anda beş oyuncuyla ceza sahasına girebiliyor (Fotomaç).",
    draw: [
      { k: 'zone', pts: [[.30, .04], [.70, .04], [.70, .17], [.30, .17]], c: 'danger', at: 0, d: .35, lab: 'CEZA SAHASINDA 5 KİŞİ', ly: -90 },
      { k: 'arrow', a: 'ade', b: [.56, .07], c: 'w', at: .5, d: .3 },
      { k: 'arrow', a: 'lan', b: [.42, .08], c: 'w', at: .7, d: .3 },
      { k: 'arrow', a: 'dib', b: [.28, .09], c: 'danger', bend: .1, at: .9, d: .35, lab: 'ARKA DİREK', lx: -30, ly: 70 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'FENERBAHÇE', head: 'KANAT BEKİN ARKASI', result: 'GOL',
  freeze: { at: 1.2, lead: 0, beats: 8, focus: ['gre', 'ogu', 'dib', 'mur'],
    note: "3-5-2'de kanat bek önde kalınca stoperin yanı boşalıyor. Belözoğlu: güçlü yönlerimizi LASK'ın zayıf kaldığı alanlarda kullanacağız (Fotomaç).",
    draw: [
      { k: 'circle', a: [.20, .74], r: 8, c: 'acc', at: 0, d: .35, lab: 'KANAT BEKİN ARKASI', ly: -10, lx: 330 },
      { k: 'arrow', a: 'ogu', b: [.20, .82], c: 'acc', bend: .08, at: .5, d: .4 },
      { k: 'arrow', a: 'gre', b: [.20, .82], c: 'w', bend: -.12, at: .95, d: .4, dash: true },
      { k: 'arrow', a: 'mur', b: [.50, .86], c: 'w', bend: .05, at: 1.35, d: .35 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'FENERBAHÇE', head: 'GREENWOOD ATAR, ŠKRINIAR VURUR', result: 'GOL',
  freeze: { at: 0.75, lead: 0, beats: 8, focus: ['gre', 'skr', 'opp', 'mur'],
    note: "Belözoğlu: duran toplarda çalıştığımız noktalar var (Fotomaç). LASK ŞL'de 5 maçta 10 gol yedi (Sports Mole).",
    draw: [
      { k: 'arrow', a: 'gre', b: [.47, .89], c: 'w', bend: .15, at: 0, d: .45, dash: true, lab: 'KORNER', lx: -40, ly: -110 },
      { k: 'circle', a: 'opp', r: 3.5, c: 'w', at: .5, d: .3, lab: 'PERDE', ly: -70, lx: 60 },
      { k: 'arrow', a: 'mur', b: [.40, .95], c: 'w', at: .8, d: .3, lab: 'ÖN DİREĞİ ÇEKER', lx: -150, ly: 40 },
      { k: 'arrow', a: 'skr', b: [.47, .89], c: 'acc', bend: .15, at: 1.1, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan}, yabancı isimler ../voice/lexicon.json)
M.vo = {
  cover: "Şampiyonlar Ligi'nde kritik deplasman: LASK{Lask}, Fenerbahçe'yi ağırlıyor.",
  hook: "Fenerbahçe, Şampiyonlar Ligi'nde hiç üst üste üç maç kazanamadı. Bu gece tarih yazılır mı?",
  table: "Fenerbahçe sekiz puanla on altıncı, LASK{Lask} altı puanla yirmi birinci. İlk yirmi dört, play-off demek.",
  stat1: "Fenerbahçe, Avusturya takımlarına karşı on maçta hiç kaybetmedi.",
  stat2: "LASK{Lask} ise beş maçta on gol yedi.",
  stat3: "Ve LASK'ın{Lask'ın} maçlarında ortalama dört gol çıkıyor.",
  shape: "LASK{Lask} üç beş iki, Fenerbahçe dört iki üç bir. Asensio yok.",
  s1: "İlk senaryo LASK'tan{Lask'tan}. Kanat bek çizgiye iner, ceza sahasına beş kişi dalar. Belözoğlu da tam bunu uyardı.",
  s2: "Ama Fener'in yolu geçiş. Kanté{Kante} topu kapar, Greenwood{Grinvud} taşır, Oğuz kanat bekin arkasına koşar ve Muriqi{Muriçi} bitirir.",
  s3: "Üçüncü senaryo duran top. Greenwood{Grinvud} korneri açar, Oppong perde yapar, Škriniar{Şkriniyar} kafayı vurur.",
  verdict: "Benim tahminim iki bir Fenerbahçe. Ama LASK'ın{Lask'ın} maçlarında gol bol; savunma dağılırsa iki iki biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
