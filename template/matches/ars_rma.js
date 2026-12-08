// Arsenal vs Real Madrid — UEFA Şampiyonlar Ligi 2026-27, lig aşaması 6. hafta, 9 Dec 2026, 23:00 TSİ (20:00 GMT), Emirates Stadium, Londra
// Sources: RotoWire, ESPN, Sports Mole (önizleme, 11'ler, H2H, Arsenal'in en az gol yiyen takım olması), FútbolFantasy, ESPN Deportes, The 4th Official (11'ler),
// UEFA kadro listesi + football.london + The Objective (forma numaraları), Mundiario & Vavel ES (Mbappé, Konaté durumu),
// Opta Analyst (Mourinho'nun Real'i: hızlı hücum şutu, PPDA; süper bilgisayar %), Arseblog (Brentford 1-1: Hincapié bindirme + geri pas),
// Sky Sports / 101GreatGoals (Tottenham 1-1: Rice frikiği, Gabriel kafası), Vavel (Athletic 1-1: Laporte korner golü), Wikipedia (Real sezonu, puan durumu), guriball + nigfooty (puan durumu)
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#B48CFF',
    h: { code: 'ARS', name: 'ARSENAL', col: '#EF0107', colD: '#7A0004', ink: '#FFFFFF', textCol: '#FF5A5F', stripe: '#FFFFFF', logo: 'ars',
      tok: ['#FF6B6E', '#EF0107', '#8A0004'], tokRim: '#FFFFFF', tagBar: '#EF0107', run: '#FF8A8D', trail: '#FF5A5F',
      intro: ['#9C0005', '#EF0107'], introText: '#FFFFFF', card: ['#B00005', '#2A0003'], glow: '#FF8A8D',
      shirt: '#EF0107', shirtD: '#9C0005', sleeves: '#F4F4F4', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'RMA', name: 'REAL MADRID', col: '#F4F4F4', colD: '#9AA3B8', ink: '#0B1E3A', textCol: '#FEBE10', stripe: '#FEBE10', logo: 'rma',
      tok: ['#FFFFFF', '#E3E6EE', '#9AA3B8'], tokRim: '#0B1E3A', tagBar: '#FEBE10', run: '#C9D3FF', trail: '#E3E6EE',
      intro: ['#0B1E3A', '#2E4677'], introText: '#FFFFFF', card: ['#2E4677', '#0B1E3A'], glow: '#FEDC7A',
      shirt: '#F4F4F4', shirtD: '#BFC5D4', trim: '#FEBE10', numCol: '#0B1E3A', numStroke: null }
  },
  compLogo: 'lig_ucl',
  hud: { comp: 'ŞAMPİYONLAR LİGİ · 6. HAFTA' },
  intro: { hSmall: '', hBig: 'ARSENAL', aSmall: '', aBig: 'REAL MADRID', strip: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI · 6. HAFTA',
    date: '9 ARALIK 2026 · 23:00 TSİ', venue: 'EMIRATES STADYUMU · LONDRA' },
  players: {
    ray: ['RAYA', 'h'], tim: ['TIMBER', 'h'], kon: ['KONSA', 'h'], gab: ['GABRIEL', 'h'], hin: ['HINCAPIÉ', 'h'], ric: ['RICE', 'h'],
    lsk: ['LEWIS-SKELLY', 'h'], mad: ['MADUEKE', 'h'], ode: ['ØDEGAARD', 'h'], tzo: ['TZOLIS', 'h'], gyo: ['GYÖKERES', 'h'],
    cou: ['COURTOIS', 'a'], val: ['VALVERDE', 'a'], rud: ['RÜDIGER', 'a'], hui: ['HUIJSEN', 'a'], cuc: ['CUCURELLA', 'a'], tch: ['TCHOUAMÉNI', 'a'],
    cam: ['CAMAVINGA', 'a'], gul: ['GÜLER', 'a'], bel: ['BELLINGHAM', 'a'], vin: ['VINÍCIUS', 'a'], mba: ['MBAPPÉ', 'a']
  },
  context: {
    rows: [
      { label: 'ŞL SIRASI', h: 7, a: 1, hw: 1, aw: .15, suffix: '.' },
      { label: 'PUAN', h: 11, a: 15, hw: .73, aw: 1 },
      { label: "ŞL'DE YEDİĞİ GOL", h: 4, a: 8, hw: .5, aw: 1 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Tüm kulvarlarda son 5 maç: 5 beraberlik' },
      { side: 'a', title: 'FORM', body: 'Son 5 maç: 3 galibiyet, 1 beraberlik, 1 yenilgi' },
      { side: 'h', title: 'EKSİKLER', body: 'Saka ve Zubimendi yok' },
      { side: 'a', title: 'EKSİKLER', body: 'Rodrygo, Asencio yok; Mbappé, Konaté şüpheli' }
    ],
    footer: 'REAL, ARSENAL\'İ RESMÎ MAÇTA HİÇ YENEMEDİ',
    caption: ''
  },
  lineup: {
    formH: 'ARSENAL · 4-2-3-1', formA: 'REAL MADRID · 4-2-3-1',
    kickoff: {
      ray: [.5, .95], tim: [.84, .80], kon: [.62, .85], gab: [.38, .85], hin: [.16, .80], ric: [.40, .71], lsk: [.60, .71],
      mad: [.82, .60], ode: [.5, .62], tzo: [.18, .60], gyo: [.5, .53],
      cou: [.5, .05], val: [.16, .20], rud: [.38, .15], hui: [.62, .15], cuc: [.84, .20], tch: [.40, .30], cam: [.60, .30],
      gul: [.18, .40], bel: [.5, .38], vin: [.82, .40], mba: [.5, .47]
    },
    caption: "Belirsiz: Arsenal'de stoper Konsa/Saliba, orta saha Lewis-Skelly/B. Guimarães; Real'de Camavinga/Bernardo. Mbappé oynamazsa Vinícius forvete, Diomande sola."
  },
  cards: [
    { name: 'RICE', side: 'h', role: 'ARSENAL · ORTA SAHA', line: "2025'te Real'e iki frikik golü attı.",
      fig: { shirtName: 'RICE', num: '41', skin: '#EBC3A2', skinD: '#C79C7C', hair: '#4A3524', hairL: '#6B4F37', hairCover: .44 } },
    { name: 'MBAPPÉ', side: 'a', role: 'REAL MADRID · FORVET', line: "ŞL'de 76 gol; bir gol daha atarsa Messi'ye eşit.",
      fig: { shirtName: 'MBAPPÉ', num: '10', skin: '#6B4632', skinD: '#4E3224', hair: '#141010', hairL: '#2A2220', hairCover: .12 } }
  ],
  cardsCaption: '',
  scen: [],
  pred: {
    probLabel: 'OPTA SÜPER BİLGİSAYARI · KAZANMA OLASILIĞI',
    probs: [{ label: 'ARS', v: 43, side: 'h' }, { label: 'X', v: 24.3, side: null }, { label: 'RMA', v: 32.7, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: "Real ŞL'deki 5 maçın hepsinde gol yedi, Arsenal ise turnuvada en az gol yiyen takım. Duran top ve sol koridor Arsenal'e iki gol getirir; Real geçişte bir kez cevap verir." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Arsenal son 5 maçını berabere bitirdi; Sports Mole da 1-1 bekliyor. Real geçişte bir kez sızar, Arsenal yine bir puanla kalır." },
    breakLabel: 'KIRILMA NOKTASI: ARSENAL\'İN TOP KAYBI SONRASI', breakMin: null
  }
};

// ---- Senaryo 1: Arsenal duran top — Rice'ın soldan korneri, Gabriel ön direğe koşar, Gyökeres perde yapar (Tottenham'a karşı Rice frikiği → Gabriel kafası; Real, Athletic'e kornerden gol yedi)
M.scen.push({
  base: { ric: [.005, .005], gab: [.64, .17], kon: [.56, .19], gyo: [.48, .12], ode: [.30, .22], tzo: [.26, .13], mad: [.70, .20], hin: [.30, .40], lsk: [.50, .38], tim: [.72, .46], ray: [.5, .90],
    cou: [.5, .03], val: [.42, .05], rud: [.47, .09], hui: [.57, .08], cuc: [.62, .05], tch: [.52, .13], cam: [.40, .12], bel: [.58, .15], gul: [.30, .08], vin: [.70, .30], mba: [.55, .42] },
  moves: [[0.3, 1.3, 'gab', [.44, .06]], [0.45, 1.3, 'rud', [.48, .075]], [0.35, 1.2, 'gyo', [.53, .07]], [0.4, 1.3, 'kon', [.60, .07]], [0.4, 1.3, 'hui', [.58, .07]],
    [0.5, 1.3, 'tzo', [.34, .07]], [0.5, 1.4, 'mad', [.66, .10]], [1.2, 1.5, 'cou', [.49, .03]]],
  ball: [[0, 'ric'], [0.5, 'ric'], [1.3, 'gab', { h: 3.2 }], [1.32, 'gab'], [1.6, [.48, -.005], { h: .9 }]],
  zones: [], lines: [], runs: [['gab', 0.3, 1.3, 'run'], ['gyo', 0.35, 1.2, 'run'], ['kon', 0.4, 1.3, 'run']],
  hls: [[0, 1.0, 'ric'], [0.2, 9, 'gab']],
  flashes: [],
  cam: [[0, { x: .28, y: .20, dist: 70, el: 54, yaw: -16 }], [1.2, { x: .42, y: .16, dist: 60, el: 52, yaw: -8 }], [8.5, { x: .45, y: .15, dist: 62, el: 52, yaw: -4 }]],
  kicker: 'SENARYO 1 · DURAN TOP', title: 'RICE ORTALAR, GABRIEL VURUR', cap: ''
});

// ---- Senaryo 2: Real geçişi — Ødegaard'ın top kaybı, Tchouaméni kapar, Bellingham ileri taşır, Vinícius Timber'ın arkasına (Opta: 2005-06'dan beri en çok hızlı hücum şutu)
M.scen.push({
  base: { ode: [.50, .38], gyo: [.50, .26], mad: [.80, .28], tzo: [.22, .28], tim: [.84, .42], hin: [.16, .44], ric: [.44, .50], lsk: [.60, .48], kon: [.62, .62], gab: [.38, .62], ray: [.5, .90],
    tch: [.48, .35], bel: [.46, .50], vin: [.80, .46], mba: [.52, .56], gul: [.20, .44], cam: [.58, .32], val: [.18, .28], rud: [.40, .20], hui: [.60, .20], cuc: [.84, .30], cou: [.5, .05] },
  moves: [[0.1, 0.3, 'tch', [.49, .37]], [0.3, 1.2, 'ode', [.50, .44]], [0.4, 0.95, 'bel', [.48, .54]], [0.8, 2.0, 'vin', [.70, .82]], [2.0, 2.4, 'vin', [.64, .88]],
    [0.9, 2.2, 'mba', [.50, .80]], [0.9, 2.2, 'tim', [.75, .76]], [1.0, 2.2, 'kon', [.60, .80]], [1.0, 2.2, 'gab', [.46, .80]], [2.0, 2.4, 'ray', [.57, .92]],
    [1.0, 2.0, 'ric', [.50, .64]]],
  ball: [[0, 'ode'], [0.3, 'tch'], [0.6, 'tch'], [0.95, 'bel'], [1.2, 'bel'], [2.0, 'vin'], [2.4, 'vin'], [2.8, [.53, 1.005], { h: .4 }]],
  zones: [], lines: [], runs: [['vin', 0.8, 2.0, 'run'], ['vin', 2.0, 2.4, 'drib'], ['mba', 0.9, 2.2, 'run']],
  hls: [[0, 1.0, 'tch'], [0.6, 1.6, 'bel'], [0.8, 9, 'vin']],
  flashes: [],
  cam: [[0, { x: .55, y: .42, dist: 66, el: 56, yaw: 0 }], [1.1, { x: .60, y: .64, dist: 68, el: 54, yaw: 0 }], [2.3, { x: .58, y: .80, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .56, y: .84, dist: 62, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · REAL'İN YOLU", title: 'TOP KAYBI, TEK PAS, VINÍCIUS', cap: ''
});

// ---- Senaryo 3: Arsenal sol koridor — Valverde sağ bekte; Tzolis içeri sürer, Valverde'yi çeker, Hincapié bindirir, geri pas Ødegaard (Brentford 1-1: Hincapié bindirme + geri pas)
M.scen.push({
  base: { ric: [.42, .48], tzo: [.22, .32], hin: [.16, .48], ode: [.48, .34], gyo: [.50, .22], mad: [.80, .26], lsk: [.58, .46], tim: [.84, .44], kon: [.62, .62], gab: [.38, .62], ray: [.5, .92],
    val: [.18, .22], gul: [.24, .38], rud: [.40, .14], hui: [.58, .14], cuc: [.82, .18], tch: [.46, .28], cam: [.58, .30], bel: [.50, .42], vin: [.80, .40], mba: [.52, .52], cou: [.5, .04] },
  moves: [[0.5, 1.3, 'tzo', [.31, .24]], [0.6, 1.4, 'val', [.28, .20]], [0.6, 1.9, 'hin', [.12, .10]], [1.2, 2.2, 'gyo', [.46, .06]], [1.3, 2.2, 'rud', [.44, .07]],
    [1.3, 2.2, 'hui', [.52, .07]], [1.4, 2.4, 'ode', [.42, .15]], [1.4, 2.4, 'tch', [.47, .20]], [2.2, 2.6, 'cou', [.46, .04]], [0.8, 1.8, 'gul', [.22, .30]]],
  ball: [[0, 'ric'], [0.45, 'tzo'], [1.3, 'tzo'], [1.85, 'hin'], [2.1, 'hin'], [2.45, 'ode'], [2.6, 'ode'], [2.95, [.53, -.005], { h: .5 }]],
  zones: [], lines: [], runs: [['tzo', 0.5, 1.3, 'drib'], ['hin', 0.6, 1.9, 'run'], ['ode', 1.4, 2.4, 'run'], ['gyo', 1.2, 2.2, 'run']],
  hls: [[0.3, 1.6, 'tzo'], [0.5, 1.6, 'val'], [0.8, 2.2, 'hin'], [2.1, 9, 'ode']],
  flashes: [],
  cam: [[0, { x: .30, y: .32, dist: 68, el: 56, yaw: -6 }], [1.4, { x: .26, y: .18, dist: 62, el: 54, yaw: -6 }], [2.5, { x: .40, y: .10, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .44, y: .08, dist: 62, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · SOL KORİDOR', title: 'VALVERDE İÇERİ, HINCAPIÉ ARKAYA', cap: ''
});

// ================= v3 reels kurgusu (engine3.js) =================
M.reel = {
  tag: 'ŞL · 6. HAFTA · 9 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'ŞAMPİYONLAR LİGİ', sub: 'LİG AŞAMASI · 6. HAFTA' },
  hook: {
    scen: 2, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ["MOURİNHO'NUN", 'SİLAHI:', 'GEÇİŞ'],
    cam: [[0, { x: .58, y: .50, dist: 62, el: 44, yaw: -12 }], [(6 * 60 / 124), { x: .64, y: .80, dist: 64, el: 44, yaw: -6 }], [(12 * 60 / 124), { x: .64, y: .82, dist: 62, el: 46, yaw: 0 }]],
    focus: ['bel', 'vin', 'tim'],
    draw: [
      { k: 'circle', a: [.75, .72], r: 8, c: 'danger', at: 0, d: .35, lab: "TIMBER'IN ARKASI", ly: 110, lx: -280 },
      { k: 'arrow', a: 'vin', b: [.71, .82], c: 'danger', bend: .08, at: .45, d: .35 },
      { k: 'arrow', a: 'bel', b: [.70, .80], c: 'w', bend: -.12, at: .85, d: .35, dash: true }
    ]
  },
  table: { kicker: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI', head: 'PUAN DURUMU · 5 MAÇ SONRA', slots: 10,
    rows: [{ pos: 1, side: 'a', name: 'Real Madrid', pts: 15 }, { pos: 7, side: 'h', name: 'Arsenal', pts: 11 }],
    cut: { after: 8, lab: 'İLK 8 DOĞRUDAN SON 16' },
    note: "Real 5 maçta 18 gol attı ama her maçta gol yedi. Arsenal 4 golle turnuvanın en az gol yiyen takımı (Sports Mole, Wikipedia)." },
  stats: [
    { big: '0', kick: "REAL MADRID · ARSENAL'E KARŞI", line: "Real, Arsenal'i resmî maçta hiç yenemedi: 4 maç, 3 Arsenal galibiyeti, 1 beraberlik.", src: 'Kaynak: Sports Mole, RotoWire', side: 'a' },
    { big: '5', kick: 'ARSENAL · ÜST ÜSTE BERABERLİK', line: 'Arsenal tüm kulvarlarda son 5 maçını berabere bitirdi.', src: 'Kaynak: ESPN', side: 'h' },
    { big: '2,0', kick: 'REAL · MAÇ BAŞI HIZLI HÜCUM ŞUTU', line: "Mourinho'nun Real'i 2005-06'dan beri en çok hızlı hücum şutunu çekiyor.", src: 'Kaynak: Opta Analyst', side: 'a' }
  ],
  shape: {
    kicker: "MUHTEMEL 11'LER", head: 'SAKA YOK, MBAPPÉ ŞÜPHELİ',
    missing: [{ pid: 'mad', lab: 'SAKA YOK', ly: 80, lx: 0 }, { pid: 'mba', lab: 'MBAPPÉ ŞÜPHELİ', ly: -20, lx: 250 }],
    note: "Zubimendi de yok. Belirsiz: stoper Konsa/Saliba, orta saha Lewis-Skelly/Guimarães; Real'de Camavinga/Bernardo. Mbappé oynamazsa Vinícius forvete, Diomande sola (FútbolFantasy)."
  },
  duel: {
    kicker: 'İKİ SİLAH', head: 'FRİKİK USTASI VE GOL MAKİNESİ', beats: 9,
    h: { name: 'Rice', big: '2', line: "2025'te Real'e frikikten attığı gol", fig: M.cards[0].fig },
    a: { name: 'Mbappé', big: '76', line: "ŞL golü; 1 gol daha Messi'ye eşit", fig: M.cards[1].fig },
    src: 'Kaynak: RotoWire, ESPN'
  },
  verdictHead: 'ARSENAL KAZANIR',
  altShort: 'Arsenal son 5 maçını berabere bitirdi. Real geçişte bir kez sızarsa 1-1.'
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'ARSENAL', head: 'RICE ORTALAR, GABRIEL VURUR', result: 'GOL',
  freeze: { at: .5, lead: 0, beats: 8, focus: ['ric', 'gab', 'rud'],
    note: "Spurs'e karşı Rice'ın frikiğini Gabriel kafayla gole çevirdi. Real ise son maçında Athletic'e kornerden gol yedi (Sky Sports, Vavel).",
    draw: [
      { k: 'zone', pts: [[.40, .03], [.50, .03], [.50, .09], [.40, .09]], c: 'acc', at: 0, d: .35, lab: 'ÖN DİREK', ly: -70 },
      { k: 'arrow', a: 'gab', b: [.45, .065], c: 'acc', bend: .15, at: .45, d: .4 },
      { k: 'arrow', a: 'gyo', b: [.53, .07], c: 'w', bend: -.1, at: .9, d: .35, lab: 'PERDE', lx: 160, ly: 90 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'REAL MADRID', head: 'TOP KAYBI, TEK PAS, VINÍCIUS', result: 'GOL',
  freeze: { at: 1.0, lead: 0, beats: 8, focus: ['bel', 'vin', 'tim'],
    note: "Opta: Mourinho'nun Real'i maç başı 2,0 hızlı hücum şutu çekiyor. Arsenal, Brentford'da top kaybından 2 pasla gol yedi (Arseblog).",
    draw: [
      { k: 'circle', a: [.75, .72], r: 8, c: 'danger', at: 0, d: .35, lab: "TIMBER'IN ARKASI", ly: 110, lx: -280 },
      { k: 'arrow', a: 'vin', b: [.71, .82], c: 'danger', bend: .08, at: .45, d: .4 },
      { k: 'arrow', a: 'bel', b: [.70, .80], c: 'w', bend: -.12, at: .9, d: .4, dash: true }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'ARSENAL', head: 'VALVERDE İÇERİ, HINCAPIÉ ARKAYA', result: 'GOL',
  freeze: { at: 1.3, lead: 0, beats: 8, focus: ['tzo', 'val', 'hin', 'ode'],
    note: "Real'de orta saha oyuncusu Valverde sağ bekte. Arsenal, Brentford'daki golünü Hincapié'nin bindirip geri pas vermesiyle buldu (Arseblog).",
    draw: [
      { k: 'arrow', a: [.19, .22], b: 'val', c: 'w', at: 0, d: .3, lab: 'İÇERİ ÇEKİLİR', lx: 190, ly: -30 },
      { k: 'circle', a: [.12, .13], r: 6, c: 'acc', at: .4, d: .35, lab: 'BOŞ KORİDOR', ly: 80, lx: 120 },
      { k: 'arrow', a: 'hin', b: [.12, .10], c: 'acc', bend: .1, at: .8, d: .35 },
      { k: 'zone', pts: [[.37, .12], [.50, .12], [.50, .18], [.37, .18]], c: 'acc', at: 1.2, d: .3, lab: 'GERİ PAS', ly: 70 }
    ] } });

// ---- Seslendirme (sahne adları v3: cover, hook, table, stat1.., shape, s1.., duel, verdict, cta) — görünen{okunan}; yabancı isimler voice/lexicon.json'dan
M.vo = {
  cover: "Arsenal, Real Madrid'i ağırlıyor. Dev maçın şifresi burada!",
  hook: "Mourinho'nun Real'i topu bırakıp geçişte vuruyor. Arsenal'in korkusu tam olarak bu alan.",
  table: "Real on beş puanla zirvede. Arsenal on bir puanla yedinci, ilk sekizin sınırında.",
  stat1: "Real Madrid, Arsenal'i resmî maçta hiç yenemedi.",
  stat2: "Arsenal ise son beş maçını berabere bitirdi.",
  stat3: "Real maç başına iki hızlı hücum şutu çekiyor. Son yirmi yılın en yükseği.",
  shape: "Saka ve Zubimendi yok. Mbappé şüpheli, oynamazsa Vinícius forvete geçer.",
  s1: "Arsenal'in kozu duran top. Rice ortalar, Gabriel ön direğe koşar. Real son maçında da kornerden gol yedi.",
  s2: "Real'in silahı geçiş. Top kaybı, Bellingham, tek pas ve Vinícius Timber'ın arkasında.",
  s3: "Üçüncü senaryo sol kanat. Valverde sağ bekte. Tzolis{Tsolis} içeri girer, Hincapié bindirir, geri pas Ødegaard'a.",
  duel: "Bir yanda frikik ustası Rice, diğer yanda Messi'nin rekoruna bir gol uzaktaki Mbappé.",
  verdict: "Benim tahminim 2-1{iki bir} Arsenal. Real bu sezon Avrupa'da her maçta gol yedi. Ama Arsenal yine berabere kalırsa skor 1-1{bir bir}.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
