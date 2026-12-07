// AEK Atina vs Galatasaray — UEFA Şampiyonlar Ligi 2026-27, lig aşaması 6. hafta, 8 Dec 2026, 23:00 TSİ, Allwyn Arena (Agia Sophia), Atina
// Sources: Sports Mole (form, eksikler, puan durumu, deplasman serisi, tahmin 1-2), Fotomaç (iki ayrı haber: muhtemel 11'ler, eksikler, Batrakov 4 gol, AEK %42,8 top),
// NTV Spor (Sallai 1 ay sonra ilk 11, Barış Alper forvet), Gazete Birlik (iki hücum formülü, AEK 11), onsports.gr (GS 4-2-3-1 yerleşim),
// sportal.gr (AEK 11 seçenekleri, Varga), enikos.gr (Nikolić basın toplantısı: merkez savunma sorunu), Ajansspor (Buruk basın toplantısı),
// uefa.com kadro listeleri (forma numaraları), TheSportsDB (AEK Instagram)
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#C77DFF',
    h: { code: 'AEK', name: 'AEK', col: '#F5C400', colD: '#7A6200', ink: '#0B0B0B', textCol: '#FFD84D', stripe: '#111111',
      tok: ['#FFE36B', '#F5C400', '#9C7C00'], tokRim: '#111111', tagBar: '#F5C400', run: '#FFE066', trail: '#FFD84D',
      intro: ['#111111', '#C9A200'], introText: '#FFD84D', card: ['#5E4C00', '#141109'], glow: '#FFE88A',
      shirt: '#F5C400', shirtD: '#9C7C00', trim: '#111111', numCol: '#111111', numStroke: null },
    a: { code: 'GS', name: 'GALATASARAY', col: '#B5112E', colD: '#5C0716', ink: '#FFFFFF', textCol: '#FF5C75', stripe: '#FDB912',
      tok: ['#FF6B83', '#B5112E', '#6E0A1C'], tokRim: '#FDB912', tagBar: '#B5112E', run: '#FF7A90', trail: '#FF5C75',
      intro: ['#8E0D24', '#FDB912'], introText: '#FFFFFF', card: ['#8E0D24', '#2A0409'], glow: '#FF9AAB',
      shirt: '#B5112E', shirtD: '#6E0A1C', trim: '#FDB912', numCol: '#FDB912', numStroke: null }
  },
  hud: { comp: 'ŞAMPİYONLAR LİGİ · 6. HAFTA' },
  intro: { hSmall: '', hBig: 'AEK ATİNA', aSmall: '', aBig: 'GALATASARAY', strip: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI · 6. HAFTA',
    date: '8 ARALIK 2026 · 23:00 TSİ', venue: 'ALLWYN ARENA · ATİNA' },
  players: {
    str: ['STRAKOSHA', 'h'], rot: ['ROTA', 'h'], mou: ['MOUKOUDI', 'h'], rel: ['RELVAS', 'h'], pil: ['PILIOS', 'h'], mar: ['MARIN', 'h'],
    vit: ['VITÁLIS', 'h'], maj: ['MAJER', 'h'], gac: ['GAĆINOVIĆ', 'h'], kut: ['KUTESA', 'h'], jov: ['JOVIĆ', 'h'],
    ugu: ['UĞURCAN', 'a'], sin: ['SINGO', 'a'], san: ['SÁNCHEZ', 'a'], abd: ['ABDÜLKERİM', 'a'], jak: ['JAKOBS', 'a'], tor: ['TORREIRA', 'a'],
    lem: ['LEMINA', 'a'], sal: ['SALLAI', 'a'], bat: ['BATRAKOV', 'a'], yun: ['YUNUS', 'a'], bar: ['BARIŞ ALPER', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'AEK · 4-2-3-1', formA: 'GALATASARAY · 4-2-3-1',
    kickoff: {
      str: [.5, .95], rot: [.84, .80], mou: [.62, .85], rel: [.38, .85], pil: [.16, .80], mar: [.40, .71], vit: [.60, .71],
      maj: [.82, .60], gac: [.5, .62], kut: [.18, .60], jov: [.5, .53],
      ugu: [.5, .05], sin: [.16, .20], san: [.38, .15], abd: [.62, .15], jak: [.84, .20], tor: [.40, .30], lem: [.60, .30],
      sal: [.18, .40], bat: [.5, .38], yun: [.82, .40], bar: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ', consensus: 'SPORTS MOLE: AEK 1-2 GALATASARAY',
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: GS çizgiler arası — Torreira'dan Batrakov'a, Moukoudi çıkar, Barış Alper boşalan merkeze
M.scen.push({
  base: { str: [.5, .95], rot: [.80, .78], mou: [.60, .80], rel: [.42, .80], pil: [.22, .78], mar: [.42, .66], vit: [.58, .66], maj: [.78, .60], gac: [.5, .55], kut: [.22, .60], jov: [.5, .45],
    ugu: [.5, .06], san: [.40, .36], abd: [.60, .36], sin: [.12, .55], jak: [.88, .55], tor: [.44, .50], lem: [.58, .48], bat: [.50, .60], bar: [.50, .74], sal: [.22, .66], yun: [.80, .66] },
  moves: [[0.2, 0.9, 'bat', [.48, .70]], [0.6, 1.4, 'mar', [.46, .70]], [0.7, 1.4, 'mou', [.54, .75]], [0.9, 1.9, 'bar', [.57, .88]], [1.0, 1.9, 'rel', [.50, .86]],
    [1.9, 2.3, 'bar', [.55, .91]], [2.2, 2.6, 'str', [.53, .93]], [0.9, 1.9, 'yun', [.74, .80]], [0.9, 1.9, 'sal', [.28, .80]]],
  ball: [[0, 'tor'], [0.5, 'tor'], [0.9, 'bat'], [1.45, 'bat'], [1.95, 'bar'], [2.3, 'bar'], [2.7, [.47, 1.005], { h: .4 }]],
  runs: [['bar', 0.9, 1.9, 'run'], ['bat', 0.2, 0.9, 'run']],
  hls: [[0.2, 1.6, 'bat'], [0.9, 9, 'bar']],
  goldAfter: 1.45,
  cam: [[0, { x: .5, y: .62, dist: 66, el: 56, yaw: 0 }], [1.2, { x: .5, y: .70, dist: 64, el: 55, yaw: 0 }], [2.5, { x: .52, y: .82, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .52, y: .84, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 1 · ÇİZGİLER ARASI', title: 'BATRAKOV ARADA'
});
// ---- Senaryo 2: AEK kontrası — Vitális keser, Gaćinović uzun oynar, Kutesa Singo'nun arkasında, Jović bitirir
M.scen.push({
  base: { ugu: [.5, .06], sin: [.14, .62], san: [.38, .42], abd: [.62, .42], jak: [.86, .62], tor: [.46, .58], lem: [.60, .56], bat: [.50, .68], yun: [.80, .74], sal: [.22, .74], bar: [.50, .80],
    vit: [.46, .70], mar: [.36, .74], gac: [.50, .56], jov: [.52, .48], kut: [.20, .56], maj: [.80, .56], rot: [.84, .84], mou: [.60, .88], rel: [.40, .88], pil: [.18, .84], str: [.5, .95] },
  moves: [[0.0, 0.3, 'vit', [.48, .69]], [0.5, 1.5, 'tor', [.46, .48]], [0.6, 2.1, 'kut', [.18, .22]], [0.9, 2.4, 'sin', [.20, .34]], [1.2, 2.4, 'gac', [.50, .40]],
    [0.9, 2.9, 'jov', [.48, .12]], [1.0, 2.9, 'san', [.42, .15]], [1.0, 2.9, 'abd', [.58, .17]], [2.1, 2.5, 'kut', [.22, .16]], [1.0, 2.6, 'maj', [.70, .24]], [2.9, 3.3, 'ugu', [.44, .05]]],
  ball: [[0, 'bat'], [0.3, 'vit'], [0.6, 'vit'], [0.9, 'gac'], [1.2, 'gac'], [2.1, 'kut'], [2.5, 'kut'], [2.95, 'jov'], [3.1, 'jov'], [3.4, [.53, -.005], { h: .4 }]],
  runs: [['kut', 0.6, 2.1, 'run'], ['jov', 0.9, 2.9, 'run'], ['kut', 2.1, 2.5, 'drib']],
  hls: [[0, 1.0, 'vit'], [0.8, 1.6, 'gac'], [0.6, 2.6, 'kut'], [2.4, 9, 'jov']],
  goldAfter: 2.5,
  cam: [[0, { x: .45, y: .66, dist: 68, el: 56, yaw: 0 }], [1.0, { x: .38, y: .46, dist: 70, el: 55, yaw: 0 }], [2.2, { x: .36, y: .38, dist: 62, el: 54, yaw: 0 }], [3.4, { x: .46, y: .24, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .48, y: .22, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · AEK'NİN YOLU", title: 'KONTRA'
});
// ---- Senaryo 3: GS sağ kanat üçgeni — Sallai içeri çeker, Singo bindirir, arka direkte Barış Alper
M.scen.push({
  base: { sal: [.18, .70], sin: [.14, .56], bat: [.40, .64], bar: [.48, .74], yun: [.78, .70], lem: [.50, .54], tor: [.42, .50], san: [.40, .36], abd: [.60, .36], jak: [.86, .52], ugu: [.5, .06],
    pil: [.22, .76], kut: [.24, .62], rel: [.40, .82], mou: [.58, .82], rot: [.78, .80], mar: [.42, .70], vit: [.56, .70], maj: [.76, .62], gac: [.5, .58], jov: [.5, .48], str: [.5, .95] },
  moves: [[0.3, 1.2, 'sal', [.26, .76]], [0.5, 1.2, 'pil', [.25, .79]], [0.4, 1.5, 'sin', [.10, .86]], [1.2, 2.4, 'bar', [.60, .90]], [1.2, 2.4, 'yun', [.72, .86]],
    [1.3, 2.3, 'mou', [.56, .88]], [1.3, 2.3, 'rel', [.46, .89]], [1.2, 2.2, 'kut', [.16, .80]], [2.3, 2.7, 'str', [.54, .95]]],
  ball: [[0, 'lem'], [0.3, 'sal'], [1.3, 'sal'], [1.6, 'sin'], [2.0, 'sin'], [2.45, 'bar', { h: 2.2 }], [2.6, 'bar'], [2.85, [.52, 1.005], { h: .6 }]],
  runs: [['sin', 0.4, 1.5, 'run'], ['bar', 1.2, 2.4, 'run']],
  hls: [[0.3, 1.6, 'sal'], [0.4, 2.1, 'sin'], [1.2, 9, 'bar']],
  goldAfter: 2.0,
  cam: [[0, { x: .30, y: .70, dist: 68, el: 56, yaw: -4 }], [1.1, { x: .40, y: .80, dist: 78, el: 54, yaw: -4 }], [2.4, { x: .48, y: .86, dist: 62, el: 52, yaw: 0 }], [8.5, { x: .50, y: .88, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · KANAT ÜÇGENİ', title: 'SALLAI ÇEKER, SINGO BİNDİRİR'
});

// ================= v3 reels kurgusu =================
M.reel = {
  tag: 'ŞL · 6. HAFTA · 8 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'ŞAMPİYONLAR LİGİ', sub: 'LİG AŞAMASI · 6. HAFTA' },
  hook: {
    scen: 1, t0: 0, freezeAt: (4 * 60 / 124), beats: 12, every: 1.5,
    lines: ['NİKOLİĆ BİLE', 'KABUL EDİYOR:', 'MERKEZ AÇIK'],
    cam: [[0, { x: .50, y: .64, dist: 58, el: 44, yaw: -12 }], [(4 * 60 / 124), { x: .50, y: .74, dist: 54, el: 44, yaw: -6 }], [(12 * 60 / 124), { x: .50, y: .76, dist: 52, el: 46, yaw: 0 }]],
    focus: ['bat', 'bar', 'mou', 'rel'],
    draw: [
      { k: 'zone', pts: [[.36, .67], [.64, .67], [.64, .77], [.36, .77]], c: 'acc', at: 0, d: .35, lab: 'ÇİZGİLER ARASI', ly: 0 },
      { k: 'arrow', a: 'bar', b: [.57, .88], c: 'acc', bend: .12, at: .6, d: .4 }
    ]
  },
  table: { kicker: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI', head: 'PUAN DURUMU · 5 MAÇ SONRA',
    list: [8, 9, 14, 24, 25, 31],
    rows: [{ pos: 14, side: 'a', name: 'Galatasaray', pts: 9 }, { pos: 31, side: 'h', name: 'AEK', pts: 3 }],
    cuts: [{ after: 8, lab: 'İLK 8 DOĞRUDAN SON 16' }, { after: 24, lab: 'İLK 24 PLAY-OFF', c: 'danger' }],
    note: "GS son 3 maçını kazandı. AEK son 4 ŞL maçını kaybetti; Nikolić: \"Kazanmak zorundayız\" (Sports Mole, enikos.gr)." },
  stats: [
    { big: '4', kick: 'BATRAKOV · ŞL, 5 MAÇ', line: "Batrakov bu sezon ŞL'de 5 maçta 4 gol attı.", src: 'Kaynak: Fotomaç', side: 'a' },
    { big: '%42,8', kick: 'AEK · TOPA SAHİP OLMA', line: "AEK, ŞL'de topu ortalama %42,8 oranında tutuyor.", src: 'Kaynak: Fotomaç', side: 'h' },
    { big: '1/6', kick: 'GALATASARAY · ŞL DEPLASMANI', line: "GS son 6 ŞL deplasmanının yalnızca 1'ini kazandı.", src: 'Kaynak: Sports Mole', side: 'a' }
  ],
  shape: {
    kicker: "MUHTEMEL 11'LER", head: 'OSİMHEN VE LEÃO YOK',
    missing: [{ pid: 'bar', lab: 'OSİMHEN YOK', ly: 10, lx: -190 }, { pid: 'yun', lab: 'LEÃO YOK', ly: -74, lx: -30 }, { pid: 'vit', lab: 'ARRIAGA YOK', ly: 78, lx: 40 }],
    note: "Belirsiz: GS'de forvet Barış Alper ya da Deniz Gül, sağ kanat Sallai ya da Barış Alper. AEK'te Varga şüpheli; oynarsa Jović'in yanında. Koita cezalı."
  },
  verdictHead: 'GALATASARAY KAZANIR',
  altShort: "GS son 6 ŞL deplasmanının 5'ini kaybetti; AEK kontrayı bir kez tutturursa puanlar paylaşılır."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'GALATASARAY', head: 'BATRAKOV ÇİZGİLER ARASINDA', result: 'GOL',
  freeze: { at: 1.2, lead: 0, beats: 8, focus: ['bat', 'bar', 'mou'],
    note: "Nikolić, merkez ekseninde savunma sorunu yaşadıklarını kabul etti (enikos.gr). Batrakov ŞL'de 5 maçta 4 gol attı (Fotomaç).",
    draw: [
      { k: 'zone', pts: [[.36, .67], [.64, .67], [.64, .77], [.36, .77]], c: 'acc', at: 0, d: .35, lab: 'ÇİZGİLER ARASI', ly: 0 },
      { k: 'arrow', a: [.60, .80], b: 'mou', c: 'w', at: .5, d: .3, lab: 'ÇIKIYOR', lx: 130, ly: 10 },
      { k: 'arrow', a: 'bar', b: [.57, .88], c: 'acc', bend: .12, at: .9, d: .4 },
      { k: 'arrow', a: 'bat', b: [.57, .88], c: 'w', bend: -.1, at: 1.3, d: .35, dash: true }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'AEK', head: "AEK'NİN SİLAHI: KONTRA", result: 'GOL',
  freeze: { at: 1.0, lead: 0, beats: 8, focus: ['gac', 'kut', 'sin', 'jov'],
    note: "AEK topu rakibe bırakan bir takım (%42,8 top, Fotomaç). Singo hücuma çıktığında arkasındaki koridor Kutesa'nın.",
    draw: [
      { k: 'circle', a: [.20, .36], r: 9, c: 'danger', at: 0, d: .35, lab: "SINGO'NUN ARKASI", ly: 110, lx: 150 },
      { k: 'arrow', a: 'kut', b: [.18, .22], c: 'danger', bend: .08, at: .5, d: .4 },
      { k: 'arrow', a: 'gac', b: [.18, .22], c: 'w', bend: -.12, at: .95, d: .4, dash: true },
      { k: 'arrow', a: 'jov', b: [.48, .12], c: 'w', bend: .05, at: 1.35, d: .35 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'GALATASARAY', head: 'SAĞDA ÜÇGEN, ARKA DİREK', result: 'GOL',
  freeze: { at: 1.1, lead: 0, beats: 8, focus: ['sal', 'sin', 'pil', 'bar'],
    note: "Buruk, rakibi genişletip pozisyonları gole çevirmeyi vurguladı (Ajansspor). Sallai bir ay sonra ilk 11'e dönüyor (NTV Spor).",
    draw: [
      { k: 'circle', a: 'pil', r: 4.5, c: 'w', at: 0, d: .3, lab: 'İKİ ARADA', ly: 80, lx: 60 },
      { k: 'arrow', a: 'sin', b: [.10, .86], c: 'acc', bend: .1, at: .45, d: .35, lab: 'BİNDİRME', lx: 20, ly: 60 },
      { k: 'zone', pts: [[.54, .86], [.70, .86], [.70, .95], [.54, .95]], c: 'acc', at: .9, d: .3, lab: 'ARKA DİREK', ly: -70 },
      { k: 'arrow', a: 'bar', b: [.60, .90], c: 'acc', bend: -.1, at: 1.25, d: .35 }
    ] } });
