// Arsenal vs Manchester United — Premier League 2026-27, 16. hafta, 20 Dec 2026, 19:30 TSİ (16:30 GMT), Emirates Stadyumu
// Sources: Sports Mole (18-19.12 önizleme: Arteta / Pochettino, muhtemel 11'ler, sakatlar, form; Arsenal 7 maçtır gol yiyor, evinde yenilmedi 7 maçta 19 puan;
//   United ligin en çok şut çekeni 291 / maç başı 19,4, deplasmanda galibiyet yok; tahmin 3-1), Evening Standard (18.12 Arsenal 11'i, Saka yok, Zubimendi; Arteta "pretty soon"),
// Squawka (19.12 olası 11'ler; puan durumu; Arsenal 25-12, United 19-32; Squawka modeli %73/%17/%11), Premier League News Now (19.12 United 11'i De Ligt, Pochettino alıntıları),
// The People's Person & IANS (18.12 Pochettino basın toplantısı: "zorlu maç", "kazanma fikriyle gitmeliyiz"; United 15 lig maçının hepsinde gol yedi — 1970-71'den beri en uzun seri),
// The Analyst (13.12 Arsenal 4-1 Bournemouth: Bournemouth golü serbest vuruşta boştaki Hill'in kafası; Arsenal 7 maçtır kalesini gole kapatamıyor),
// Flashscore & CaughtOffside (13.12 Palace 2-1 United: Osorio Heaven'ın önüne geçip geri pas, Maguire-Heaven uyumsuz; United 25 şut 2,87 xG), footballwebpages (puan tablosu 14.12).
// NOT: Resmî 11'ler henüz açıklanmadı; pozisyon bazında çoğunluk (Arsenal sağ bek: White 2 / Timber 1; United forvet: Rashford 2 / Zirkzee 1).
// United'da Maguire'nin yanı belirsiz (Sports Mole: Martínez, PLNN: De Ligt, Squawka: Heaven); yalnızca Heaven'ın oynayabileceği kesin (Pochettino) → Heaven.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FBE122',
    h: { code: 'ARS', name: 'ARSENAL', col: '#EF0107', colD: '#8E0A0F', ink: '#FFFFFF', textCol: '#FF5A5F', stripe: '#FFFFFF', logo: 'ars',
      tok: ['#FF8A8A', '#E3131B', '#9B0A0F'], tokRim: '#FFFFFF', tagBar: '#EF0107', run: '#FF6B6B', trail: '#FF4B4B',
      intro: ['#7A0008', '#E3131B'], introText: '#FFFFFF', card: ['#A3101A', '#3A0A10'], glow: '#FF8A8A',
      shirt: '#E3131B', shirtD: '#7E0A10', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null, sleeves: '#F2F2F2' },
    a: { code: 'MUN', name: 'MAN UNITED', col: '#2A2A2A', colD: '#000000', ink: '#FBE122', textCol: '#FBE122', stripe: '#DA291C', logo: 'mun',
      tok: ['#4A4A4A', '#1A1A1A', '#000000'], tokRim: '#FBE122', tagBar: '#DA291C', run: '#FFE866', trail: '#FBE122',
      intro: ['#1A1A1A', '#DA291C'], introText: '#FFFFFF', card: ['#2A2A2A', '#0A0A0A'], glow: '#FFF09A',
      shirt: '#1A1A1A', shirtD: '#000000', trim: '#FBE122', numCol: '#FBE122', numStroke: null }
  },
  compLogo: 'lig_pl',
  hud: { comp: 'PREMIER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'ARSENAL', aSmall: 'MANCHESTER', aBig: 'UNITED', strip: 'PREMIER LİG · 16. HAFTA',
    date: '20 ARALIK 2026 · 19:30 TSİ', venue: 'EMIRATES STADYUMU · LONDRA' },
  players: {
    ray: ['RAYA', 'h'], whi: ['WHITE', 'h'], sli: ['SALIBA', 'h'], gab: ['GABRIEL', 'h'], cal: ['CALAFIORI', 'h'],
    bru: ['GUIMARÃES', 'h'], ric: ['RICE', 'h'], mad: ['MADUEKE', 'h'], ode: ['ØDEGAARD', 'h'], tzo: ['TZOLIS', 'h'], hav: ['HAVERTZ', 'h'],
    lam: ['LAMMENS', 'a'], dal: ['DALOT', 'a'], mag: ['MAGUIRE', 'a'], hea: ['HEAVEN', 'a'], sha: ['SHAW', 'a'],
    san: ['SANTOS', 'a'], tie: ['TIELEMANS', 'a'], mbe: ['MBEUMO', 'a'], fer: ['FERNANDES', 'a'], mou: ['MOUNT', 'a'], ras: ['RASHFORD', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'ARSENAL · 4-2-3-1', formA: 'MAN UNITED · 4-2-3-1',
    kickoff: {
      ray: [.5, .95], whi: [.84, .80], sli: [.62, .85], gab: [.38, .85], cal: [.16, .80], ric: [.40, .72], bru: [.60, .72],
      mad: [.84, .58], ode: [.5, .62], tzo: [.16, .58], hav: [.5, .52],
      lam: [.5, .05], dal: [.16, .20], mag: [.38, .15], hea: [.62, .15], sha: [.84, .20], san: [.40, .30], tie: [.60, .30],
      mbe: [.18, .40], fer: [.5, .38], mou: [.82, .40], ras: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    probLabel: 'SQUAWKA MODELİ',
    probs: [{ label: 'ARS', v: 73, side: 'h' }, { label: 'X', v: 17, side: null }, { label: 'MUN', v: 11, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '3 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Blok kayması — Arsenal sağda yüklenir (White, Ødegaard, Madueke), United'ın 4-4-2'si kayar; çapraz topla Tzolis, Dalot ile 1'e 1
M.scen.push({
  base: { ray: [.5, .82], gab: [.38, .58], sli: [.62, .58], cal: [.34, .47], ric: [.46, .48], bru: [.60, .40], whi: [.78, .44], ode: [.66, .30], mad: [.90, .24], tzo: [.10, .26], hav: [.50, .22],
    lam: [.5, .05], dal: [.22, .20], mag: [.40, .18], hea: [.60, .18], sha: [.80, .20], mbe: [.20, .31], san: [.42, .31], tie: [.58, .31], mou: [.80, .31], fer: [.44, .43], ras: [.56, .45] },
  moves: [[0.2, 1.2, 'dal', [.32, .21]], [0.2, 1.2, 'mag', [.47, .19]], [0.2, 1.2, 'hea', [.65, .19]], [0.2, 1.2, 'sha', [.84, .22]],
    [0.2, 1.2, 'mbe', [.32, .32]], [0.2, 1.2, 'san', [.52, .32]], [0.2, 1.2, 'tie', [.66, .31]], [0.2, 1.2, 'mou', [.84, .34]], [0.3, 1.2, 'fer', [.58, .42]],
    [0.3, 1.0, 'whi', [.82, .38]], [0.5, 1.2, 'ode', [.72, .30]],
    [1.9, 2.8, 'tzo', [.14, .14]], [1.9, 2.6, 'dal', [.20, .17]], [1.9, 2.8, 'hav', [.44, .12]], [1.9, 2.8, 'bru', [.42, .22]], [2.0, 2.8, 'mag', [.40, .14]]],
  ball: [[0, 'ric'], [0.5, 'whi'], [0.9, 'whi'], [1.25, 'ode'], [1.5, 'ode'], [2.0, 'tzo', { h: 4 }], [2.8, 'tzo'], [3.15, 'bru']],
  bands: [[0, 9, ['dal', 'mag', 'hea', 'sha'], 'danger', 'UNITED DÖRTLÜSÜ'], [0, 9, ['mbe', 'san', 'tie', 'mou'], 'danger']],
  runs: [['whi', 0.3, 1.0, 'run'], ['tzo', 1.9, 2.8, 'drib'], ['hav', 1.9, 2.8, 'run'], ['bru', 1.9, 2.8, 'run']],
  hls: [[0.3, 1.3, 'whi'], [1.1, 2.0, 'ode'], [1.6, 9, 'tzo'], [2.9, 9, 'bru']],
  goldAfter: 1.5,
  cam: [[0, { x: .50, y: .30, dist: 98, el: 60, yaw: 0 }], [1.6, { x: .40, y: .26, dist: 92, el: 60, yaw: 0 }], [2.6, { x: .34, y: .20, dist: 76, el: 56, yaw: 0 }], [8.5, { x: .34, y: .20, dist: 76, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BLOK KAYMASI', title: 'SAĞDA YÜKLEN, TZOLIS SOLDA'
});
// ---- Senaryo 2: Forvet düşer, stoper çıkar — Havertz geriye gelir, Heaven onu takip eder; arkasındaki boşluğa Madueke diyagonal koşar
M.scen.push({
  base: { ray: [.5, .82], gab: [.38, .58], sli: [.62, .58], cal: [.34, .47], ric: [.46, .48], bru: [.56, .42], whi: [.80, .42], ode: [.68, .32], mad: [.88, .24], tzo: [.10, .26], hav: [.52, .22],
    lam: [.5, .05], dal: [.22, .20], mag: [.40, .18], hea: [.60, .18], sha: [.80, .20], mbe: [.20, .31], san: [.42, .31], tie: [.58, .31], mou: [.80, .31], fer: [.44, .43], ras: [.56, .45] },
  moves: [[0.2, 0.9, 'hav', [.56, .34]], [0.3, 1.0, 'hea', [.58, .28]], [0.4, 1.0, 'tie', [.54, .36]], [0.4, 1.1, 'ode', [.68, .36]],
    [1.2, 2.2, 'mad', [.62, .12]], [1.4, 2.3, 'sha', [.74, .15]], [1.6, 2.4, 'mag', [.48, .13]], [2.2, 2.6, 'lam', [.56, .07]], [1.3, 2.2, 'hav', [.50, .24]]],
  ball: [[0, 'bru'], [0.9, 'hav'], [1.15, 'hav'], [1.4, 'ode'], [1.65, 'ode'], [2.2, 'mad', { h: .6 }], [2.6, 'mad']],
  bands: [[0, 9, ['dal', 'mag', 'hea', 'sha'], 'danger', 'UNITED DÖRTLÜSÜ'], [0, 9, ['mbe', 'san', 'tie', 'mou'], 'w']],
  runs: [['hav', 0.2, 0.9, 'run'], ['hea', 0.3, 1.0, 'run'], ['mad', 1.2, 2.2, 'run']],
  hls: [[0.2, 1.3, 'hav'], [0.3, 1.6, 'hea'], [1.2, 9, 'mad'], [1.3, 1.9, 'ode']],
  goldAfter: 1.4,
  cam: [[0, { x: .62, y: .30, dist: 86, el: 60, yaw: 0 }], [1.2, { x: .62, y: .26, dist: 82, el: 60, yaw: 0 }], [2.3, { x: .62, y: .18, dist: 74, el: 56, yaw: 0 }], [8.5, { x: .60, y: .18, dist: 74, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · STOPERİ ÇEK', title: 'HAVERTZ GERİ, HEAVEN ÇIKAR'
});
// ---- Senaryo 3: United'ın yolu — geçiş; top kaybı, Fernandes'in derin pası Calafiori'nin boşalttığı koridora, Mbeumo koşar; Rashford ceza sahasına
M.scen.push({
  base: { ray: [.5, .82], gab: [.38, .58], sli: [.62, .58], cal: [.34, .47], ric: [.46, .48], bru: [.60, .40], whi: [.78, .44], ode: [.62, .34], mad: [.90, .24], tzo: [.10, .26], hav: [.50, .22],
    lam: [.5, .05], dal: [.22, .20], mag: [.40, .18], hea: [.60, .18], sha: [.80, .20], mbe: [.20, .31], san: [.50, .32], tie: [.58, .31], mou: [.80, .31], fer: [.44, .43], ras: [.56, .45] },
  moves: [[0.0, 0.4, 'san', [.56, .37]], [0.5, 1.0, 'fer', [.44, .48]], [0.6, 1.7, 'mbe', [.18, .64]], [1.7, 2.3, 'mbe', [.24, .78]],
    [0.8, 1.9, 'cal', [.24, .62]], [1.0, 2.2, 'gab', [.36, .72]], [1.0, 2.4, 'ras', [.50, .76]], [1.0, 2.3, 'sli', [.54, .74]], [1.4, 2.6, 'mou', [.70, .64]], [2.0, 2.5, 'ray', [.47, .90]]],
  ball: [[0, 'ode'], [0.35, 'san'], [0.6, 'san'], [0.95, 'fer'], [1.2, 'fer'], [1.7, 'mbe', { h: .5 }], [2.3, 'mbe'], [2.7, 'ras', { h: .3 }]],
  bands: [[0, 9, ['gab', 'sli'], 'w', 'ARSENAL STOPERLERİ']],
  runs: [['mbe', 0.6, 1.7, 'run'], ['mbe', 1.7, 2.3, 'drib'], ['ras', 1.0, 2.4, 'run'], ['cal', 0.8, 1.9, 'run']],
  hls: [[0, 0.9, 'san'], [0.6, 1.6, 'fer'], [0.6, 9, 'mbe'], [0.8, 2.0, 'cal'], [2.3, 9, 'ras']],
  goldAfter: 1.2,
  cam: [[0, { x: .44, y: .42, dist: 86, el: 60, yaw: 0 }], [1.2, { x: .36, y: .56, dist: 84, el: 58, yaw: 0 }], [2.3, { x: .38, y: .70, dist: 74, el: 54, yaw: 0 }], [8.5, { x: .40, y: .72, dist: 74, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · UNITED'IN YOLU", title: "CALAFIORI'NİN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'PREMIER LİG · 16. HAFTA · 20 ARALIK 19:30',
  handle: '@demiralpgoals',
  cover: { top: 'PREMIER LİG', sub: '16. HAFTA' },
  hook: {
    scen: 0, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['SAĞDA YÜKLEN', 'BLOK KAYAR', 'TZOLIS SOLDA'],
    cam: [[0, { x: .54, y: .32, dist: 96, el: 60, yaw: 0 }]],
    focus: ['ode', 'tzo'], draw: []
  },
  table: { kicker: 'PREMIER LİG', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 17, 18, 19, 20],
    rows: [{ pos: 1, side: 'h', name: 'ARSENAL', pts: 34 }, { pos: 19, side: 'a', name: 'MAN UNITED', pts: 11 }],
    note: 'Arsenal ikinci City\'nin 6 puan önünde. United 2G 5B 8M, averaj -13 (footballwebpages, 14.12).' },
  stats: [
    { big: '0', kick: 'UNITED · GOL YEMEDİĞİ LİG MAÇI', line: 'United ligdeki 15 maçın hepsinde gol yedi: 1970-71\'den beri en uzun seri.', src: 'Kaynak: IANS / Opta, 18.12.2026', side: 'a' },
    { big: '19,4', kick: 'UNITED · MAÇ BAŞI ŞUT', line: 'United ligin en çok şut çeken takımı (291) ama deplasmanda hiç kazanamadı.', src: 'Kaynak: Sports Mole, 19.12.2026', side: 'a' },
    { big: '7', kick: 'ARSENAL · ÜST ÜSTE GOL YEDİĞİ MAÇ', line: 'Arsenal 7 maçtır kalesini gole kapatamıyor; son golü serbest vuruşta boş kalan kafadan yedi.', src: 'Kaynak: The Analyst, 13.12.2026', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'mad', lab: 'SAKA YOK', ly: 70, lx: 0 }, { pid: 'hea', lab: 'BELİRSİZ', ly: -64, lx: 110 }, { pid: 'bru', lab: 'ZUBIMENDI ŞÜPHELİ', ly: 66, lx: 110 }],
    note: "Muhtemel 11'ler henüz açıklanmadı; basın tahminlerinin çoğunluğu. United'da Maguire'nin yanı belirsiz (Heaven / De Ligt / Martínez); Šeško, Yoro, Ugarte, Baleba yok.",
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'ARSENAL RAKİP YARIDA, UNITED 4-4-2', camY: .40, dist: 118, el: 56,
      pos: {
        ray: [.5, .80], gab: [.38, .58], sli: [.62, .58], cal: [.34, .47], ric: [.47, .48], bru: [.60, .40], whi: [.78, .42], ode: [.66, .30], mad: [.90, .24], tzo: [.10, .26], hav: [.50, .22],
        lam: [.5, .05], dal: [.22, .20], mag: [.40, .18], hea: [.60, .18], sha: [.80, .20], mbe: [.20, .31], san: [.42, .31], tie: [.58, .31], mou: [.80, .31], fer: [.44, .43], ras: [.56, .45]
      },
      bands: [[['gab', 'sli'], 'w', 'İKİLİ KURULUM'], [['dal', 'mag', 'hea', 'sha'], 'danger', '4-4-2'], [['mbe', 'san', 'tie', 'mou'], 'danger']],
      measure: { a: ['mag', 'hea'], h: ['gab', 'sli'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -190, ly: -290 },
      draw: [
        { k: 'arrow', a: [.18, .62], b: [.32, .49], c: 'acc', at: .6, d: .3, lab: 'CALAFIORI İÇERİ', lx: -20, ly: 90 },
        { k: 'arrow', a: [.84, .62], b: [.78, .45], c: 'acc', at: 1.0, d: .3, lab: 'WHITE ÖNDE', lx: -60, ly: 90 }
      ]
    }
  },
  verdictHead: 'ARSENAL KAZANIR',
  altShort: "United'ın geçişleri tutar ve Arsenal yine kalesini kapatamazsa, maç 2-2 biter."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'ARSENAL', head: 'SAĞDA YÜKLEN, TZOLIS SOLDA', result: 'BOŞ KANAT',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 5, focus: ['ode', 'whi', 'tzo', 'dal'],
    note: "Pochettino'nun United'ı geride 4-4-2 bekliyor. Arsenal sağa yüklenince bütün blok o tarafa kayıyor; Tzolis solda Dalot ile yalnız kalıyor.",
    draw: [
      { k: 'arrow', a: [.40, .25], b: [.58, .25], c: 'w', at: 0, d: .35, lab: 'BLOK KAYAR', lx: -40, ly: -70 },
      { k: 'zone', pts: [[.03, .10], [.26, .10], [.26, .34], [.03, .34]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', ly: 170, lx: 40 },
      { k: 'arrow', a: 'ode', b: 'tzo', c: 'acc', bend: .15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 120, ly: -90 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'ARSENAL', head: 'HAVERTZ GERİ, HEAVEN ÇIKAR', result: 'ARKASI BOŞ',
  freeze: { at: 1.15, lead: 0, beats: 8, pad: 5, focus: ['hav', 'hea', 'mad', 'ode'],
    note: "Palace'ın 2. golünde Osorio Heaven'ın önüne geçti; Maguire–Heaven ikilisi uyumsuzdu (Flashscore). Havertz düşünce Heaven onu takip ediyor, arkası boşalıyor.",
    draw: [
      { k: 'arrow', a: [.60, .18], b: 'hea', c: 'w', at: 0, d: .35, lab: 'HEAVEN ÇIKAR', lx: 170, ly: -30 },
      { k: 'zone', pts: [[.52, .06], [.76, .06], [.76, .22], [.52, .22]], c: 'acc', at: .45, d: .35, lab: 'ARKASI BOŞ', ly: -110, lx: 0 },
      { k: 'arrow', a: 'mad', b: [.62, .12], c: 'acc', bend: .1, at: .9, d: .4, dash: true }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'MAN UNITED', head: "CALAFIORI'NİN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.2, lead: 0, beats: 8, pad: 5, focus: ['fer', 'mbe', 'cal', 'ras'],
    note: "United maç başı 19,4 şutla ligin zirvesinde (Sports Mole). Calafiori içerideyken sol koridor boş; Fernandes'in derin pasına Mbeumo koşuyor.",
    draw: [
      { k: 'zone', pts: [[.03, .50], [.30, .50], [.30, .76], [.03, .76]], c: 'danger', at: 0, d: .35, lab: "CALAFIORI'NİN ARKASI", ly: 110, lx: 90 },
      { k: 'arrow', a: 'fer', b: [.20, .64], c: 'danger', bend: .1, at: .5, d: .4, dash: true, lab: 'DERİN PAS', lx: 210, ly: -50 },
      { k: 'arrow', a: [.34, .47], b: [.24, .60], c: 'w', at: 1.0, d: .35, lab: 'GEÇ KALIR', lx: 150, ly: 20 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Premier Lig'de on altıncı hafta: lider Arsenal, Manchester United'ı ağırlıyor.",
  table: "Arsenal otuz dört puanla zirvede, United ise on bir puanla on dokuzuncu.",
  stat1: "Manchester United{Mençestır Yunaytıd}, ligde on beş maçın hepsinde gol yedi.",
  stat2: "Ama ligin en çok şut çeken takımı: maç başı on dokuz şut.",
  stat3: "Arsenal da yedi maçtır kalesini gole kapatamıyor.",
  shape: "Kâğıt üstünde iki takım da dört iki üç bir; Saka{Saka} yok. Ama sahada Arsenal rakip yarıya yerleşir: Calafiori{Kalafiyori} içeri kayıp Rice'ın{Rays'ın} yanına girer, White{Vayt} sağda öne çıkar. United ise dört dört ikiyle geride bekler; Fernandes{Fernandeş} Rashford'un{Reşfırd'ın} yanına çıkar.",
  s1: "Birinci yol blok kayması. Arsenal sağ tarafa yüklenir; White{Vayt}, Ødegaard{Ödegard} ve Madueke{Madueke} aynı bölgede. United'ın bütün bloğu o tarafa kayınca sol kanat boşalır. Ødegaard'ın{Ödegard'ın} çapraz topuyla, Tzolis{Tsolis} solda Dalot{Dalo} ile bire bir kalır.",
  s2: "İkinci yol stoperi çekmek. Havertz{Havertz} geriye gelir; Heaven{Hevın} onu takip edip çizgiden çıkar. Arkasında boşluk açılır. Madueke{Madueke} içeriden o boşluğa koşar, Ødegaard{Ödegard} pası çıkarır.",
  s3: "United'ın{Yunaytıd'ın} yolu ise geçiş. Calafiori{Kalafiyori} içerideyken sol koridor boştur. United topu kazanırsa Fernandes{Fernandeş} derin pası atar, Mbeumo{Mbömo} o boşluğa koşar, Rashford{Reşfırd} ceza sahasına girer.",
  verdict: "Benim tahminim üç bir Arsenal. Ama United'ın geçişleri tutar ve Arsenal yine gol yerse, iki iki biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
