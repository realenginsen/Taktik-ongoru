// Lazio vs AS Roma — Serie A 2026-27, 15. hafta, 13 Dec 2026, 12:30 CET = 14:30 TSİ, Stadio Olimpico (Derby della Capitale)
// Kaynaklar: Sky Sport Italia (11.12 probabili: Leite, Pedraza; Roma Lulli-Koné-Cristante-Molina, Soulé-Pisilli; Mancini & Wesley sakat, Dybala/Mora yedek),
// Gianluca Di Marzio (Roma 3-4-2-1 aynı 11; Rensch, Wesley, Pellegrini sakat; Mancini muhtemelen yok), Fantamaster (Lazio 4-3-3, Roma 3-4-2-1; Mancini uzun süre yok),
// Chiamarsibomber (Lazio Doekhi; Dele-Bashiru cezalı, Marusic/Sutalo yok), TMW 9.12 (Floriani, Frattesi, Isaksen kesin; Leite Doekhi'nin önünde; Taylor 11'e),
// The Analyst/Opta (olasılık 29.1/25.8/45.2; Lazio 36 puan yenilgisiz, 15 maçtır gol atıyor; Roma son 2 maç golsüz, derbide son 5 maç 4G 1B),
// Football Italia/Livescore (Lazio 2-2 Atalanta: Krstovic golü Bellanova'nın sağ orta­sından; Zaccagni golü Frattesi→Noslin sağdan yerden orta),
// TMW (Bologna 1-0 Roma: Pobega golü duran top sonrası seken top, Malen penaltı kaçırdı), SOS Fanta 5.12 (Gattuso: Belahyane bazen stoperlerin arasına iner),
// Pagine Romaniste 6/10.12 (Gattuso: "benzer futbol oynuyoruz", "Gasperini bu oyunun mucidi", "okuması kolay maç"), TMW 6.12 (Gattuso: geçmiş derbilerde çok kart).
// Sky Italia puan durumu 11.12: Lazio 36, Roma 33, Inter 33, Milan 33.
// NOT: Resmî 11'ler maç saatinden ~1 saat önce açıklanır; burada basın tahminlerinin pozisyon bazında çoğunluğu kullanıldı.
window.M = {
  theme: {
    acc: '#3BFFB0', danger: '#E040FB',
    h: { code: 'LAZ', name: 'LAZIO', col: '#7EC8F0', colD: '#1D5C86', ink: '#0B2545', textCol: '#9AD8FF', stripe: '#FFFFFF', logo: 'laz',
      tok: ['#CDEBFF', '#7EC8F0', '#3E8DB8'], tokRim: '#FFFFFF', tagBar: '#3E8DB8', run: '#A8DCFF', trail: '#8ED0FA',
      intro: ['#1D5C86', '#7EC8F0'], introText: '#FFFFFF', card: ['#2E78A8', '#0B2030'], glow: '#BFE6FF',
      shirt: '#86CDF2', shirtD: '#4A98C4', trim: '#FFFFFF', numCol: '#0B2545', numStroke: null },
    a: { code: 'ROM', name: 'ROMA', col: '#8E1F2F', colD: '#4A0E18', ink: '#F0BC42', textCol: '#FF6A7D', stripe: '#F0BC42', logo: 'rom',
      tok: ['#C2394F', '#8E1F2F', '#5A0E1A'], tokRim: '#F0BC42', tagBar: '#8E1F2F', run: '#FF8A9A', trail: '#FF5A6E',
      intro: ['#7A1222', '#F0BC42'], introText: '#FFFFFF', card: ['#7A1222', '#2A0A10'], glow: '#FF9AA8',
      shirt: '#8E1F2F', shirtD: '#5A0E1A', trim: '#F0BC42', numCol: '#F0BC42', numStroke: null }
  },
  compLogo: 'lig_seriea',
  hud: { comp: 'SERIE A · 15. HAFTA' },
  intro: { hSmall: 'SS', hBig: 'LAZIO', aSmall: 'AS', aBig: 'ROMA', strip: 'SERIE A · 15. HAFTA · ROMA DERBİSİ',
    date: '13 ARALIK 2026 · 14:30 TSİ', venue: 'STADIO OLIMPICO · ROMA' },
  players: {
    man: ['MANDAS', 'h'], flo: ['FLORIANI', 'h'], lei: ['D. LEITE', 'h'], pro: ['PROVSTGAARD', 'h'], ped: ['PEDRAZA', 'h'],
    fra: ['FRATTESI', 'h'], bel: ['BELAHYANE', 'h'], tay: ['TAYLOR', 'h'], isa: ['ISAKSEN', 'h'], nos: ['NOSLIN', 'h'], zac: ['ZACCAGNI', 'h'],
    svi: ['SVILAR', 'a'], bal: ['BALERDI', 'a'], ndi: ["N'DICKA", 'a'], her: ['HERMOSO', 'a'], mol: ['MOLINA', 'a'], cri: ['CRISTANTE', 'a'],
    kon: ['KONÉ', 'a'], lul: ['LULLI', 'a'], sou: ['SOULÉ', 'a'], pis: ['PISILLI', 'a'], mal: ['MALEN', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'LAZIO · 4-3-3', formA: 'ROMA · 3-4-2-1',
    kickoff: {
      man: [.5, .95], flo: [.84, .80], lei: [.62, .85], pro: [.38, .85], ped: [.16, .80], fra: [.66, .68], bel: [.5, .72], tay: [.34, .68],
      isa: [.82, .55], nos: [.5, .54], zac: [.18, .55],
      svi: [.5, .05], bal: [.30, .15], ndi: [.5, .13], her: [.70, .15], mol: [.10, .30], cri: [.42, .29], kon: [.58, .29], lul: [.90, .30],
      sou: [.34, .40], pis: [.66, .40], mal: [.5, .45]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    probLabel: 'OPTA SÜPER BİLGİSAYARI · KAZANMA OLASILIĞI',
    probs: [{ label: 'LAZ', v: 29.1, side: 'h' }, { label: 'X', v: 25.8, side: null }, { label: 'ROM', v: 45.2, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '1 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Adam adama savunmanın açığı — Noslin geri gelir, N'Dicka peşinden çıkar, Isaksen boşalan merkeze çapraz koşar
M.scen.push({
  base: { man: [.5, .93], lei: [.66, .70], bel: [.5, .66], pro: [.34, .70], flo: [.90, .48], ped: [.12, .56], fra: [.62, .52], tay: [.38, .54],
    isa: [.76, .34], nos: [.50, .30], zac: [.18, .36],
    svi: [.5, .08], bal: [.22, .32], ndi: [.5, .26], her: [.72, .30], mol: [.14, .50], cri: [.60, .47], kon: [.40, .50], lul: [.86, .44],
    sou: [.36, .62], pis: [.64, .63], mal: [.5, .60] },
  moves: [[0.3, 1.3, 'nos', [.52, .44]], [0.4, 1.4, 'ndi', [.52, .38]], [0.3, 1.2, 'mal', [.50, .64]],
    [1.5, 2.8, 'isa', [.58, .17]], [1.6, 2.8, 'her', [.66, .21]], [1.6, 2.8, 'bal', [.38, .21]], [1.5, 2.8, 'zac', [.32, .17]],
    [1.4, 2.6, 'fra', [.62, .40]], [1.5, 2.6, 'cri', [.60, .42]], [2.6, 3.0, 'svi', [.54, .08]]],
  ball: [[0, 'bel'], [0.6, 'bel'], [1.1, 'nos'], [1.5, 'nos'], [2.5, [.58, .175]], [2.6, 'isa'], [3.0, 'isa']],
  bands: [[0, 9, ['bal', 'ndi', 'her'], 'danger', 'ÜÇLÜ SAVUNMA'], [0, 9, ['cri', 'kon'], 'w']],
  runs: [['nos', 0.3, 1.3, 'run'], ['isa', 1.5, 2.8, 'run'], ['zac', 1.5, 2.8, 'run']],
  hls: [[0.3, 1.8, 'nos'], [0.4, 1.8, 'ndi'], [1.4, 9, 'isa']],
  goldAfter: 1.4,
  cam: [[0, { x: .52, y: .42, dist: 82, el: 60, yaw: 0 }], [1.3, { x: .54, y: .34, dist: 80, el: 58, yaw: 0 }], [2.4, { x: .56, y: .24, dist: 68, el: 54, yaw: 0 }], [8.5, { x: .56, y: .22, dist: 68, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 1 · ADAM ADAMA', title: 'NOSLIN GELİR, ORTA BOŞALIR'
});
// ---- Senaryo 2: Sağ kanatta bindirme — Isaksen içeri kat eder, Lulli peşinden kayar, Floriani dış koridordan çizgiye, yerden orta arka direğe
M.scen.push({
  base: { man: [.5, .92], lei: [.64, .66], bel: [.5, .58], pro: [.38, .66], ped: [.16, .52], fra: [.66, .42], tay: [.42, .42],
    isa: [.82, .34], flo: [.84, .50], nos: [.52, .26], zac: [.22, .30],
    svi: [.5, .06], bal: [.36, .22], ndi: [.54, .22], her: [.74, .26], mol: [.16, .32], cri: [.62, .40], kon: [.46, .40], lul: [.84, .38],
    sou: [.36, .52], pis: [.66, .50], mal: [.5, .56] },
  moves: [[0.3, 1.2, 'isa', [.68, .28]], [0.4, 1.2, 'lul', [.73, .34]], [0.5, 1.8, 'flo', [.88, .13]],
    [1.2, 2.0, 'her', [.78, .17]], [1.4, 2.4, 'zac', [.36, .10]], [1.4, 2.3, 'nos', [.54, .10]], [1.5, 2.3, 'ndi', [.52, .09]],
    [1.6, 2.5, 'mol', [.24, .14]], [1.5, 2.3, 'bal', [.42, .09]], [1.4, 2.4, 'fra', [.66, .22]], [2.3, 2.7, 'svi', [.56, .05]]],
  ball: [[0, 'isa'], [1.2, 'isa'], [1.75, 'flo'], [2.1, 'flo'], [2.55, 'zac'], [2.8, 'zac']],
  bands: [[0, 9, ['bal', 'ndi', 'her'], 'w', 'ROMA SAVUNMASI'], [0, 9, ['mol', 'lul'], 'danger']],
  runs: [['isa', 0.3, 1.2, 'drib'], ['flo', 0.5, 1.8, 'run'], ['zac', 1.4, 2.4, 'run'], ['nos', 1.4, 2.3, 'run']],
  hls: [[0.2, 1.4, 'isa'], [0.4, 1.4, 'lul'], [0.5, 2.2, 'flo'], [1.9, 9, 'zac']],
  goldAfter: 1.3,
  cam: [[0, { x: .70, y: .34, dist: 78, el: 60, yaw: 0 }], [1.2, { x: .70, y: .28, dist: 78, el: 58, yaw: 0 }], [2.2, { x: .58, y: .18, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .56, y: .17, dist: 70, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 2 · BİNDİRME', title: 'FLORIANI DIŞARIDAN'
});
// ---- Senaryo 3 (Roma'nın yolu): Zayıf taraf — Soulé içeri girip Pedraza'yı çeker, Zaccagni geri dönmezse Molina sağda boş, Malen stoperlerin arasında
M.scen.push({
  base: { svi: [.5, .05], bal: [.30, .28], ndi: [.5, .24], her: [.70, .28], cri: [.40, .42], kon: [.54, .44], mol: [.10, .46], lul: [.88, .48],
    sou: [.24, .56], pis: [.62, .58], mal: [.50, .66],
    man: [.5, .95], ped: [.18, .66], pro: [.40, .74], lei: [.58, .74], flo: [.82, .68], tay: [.36, .56], bel: [.48, .60], fra: [.64, .54],
    zac: [.18, .40], nos: [.48, .36], isa: [.80, .42] },
  moves: [[0.3, 1.1, 'sou', [.30, .66]], [0.4, 1.2, 'ped', [.27, .70]], [0.4, 1.6, 'mol', [.10, .76]], [0.8, 2.2, 'zac', [.14, .60]],
    [1.4, 2.3, 'mal', [.52, .85]], [1.4, 2.3, 'pro', [.45, .84]], [1.4, 2.3, 'lei', [.58, .84]], [1.4, 2.4, 'pis', [.66, .85]],
    [1.5, 2.4, 'flo', [.74, .80]], [2.3, 2.7, 'man', [.52, .95]]],
  ball: [[0, 'cri'], [0.9, 'cri'], [1.6, 'mol', { h: 3 }], [2.0, 'mol'], [2.5, 'mal', { h: 1.4 }], [2.7, 'mal']],
  bands: [[0, 9, ['ped', 'pro', 'lei', 'flo'], 'w']],
  runs: [['sou', 0.3, 1.1, 'run'], ['mol', 0.4, 1.6, 'run'], ['mal', 1.4, 2.3, 'run'], ['pis', 1.4, 2.4, 'run']],
  hls: [[0.3, 1.4, 'sou'], [0.4, 1.4, 'ped'], [0.4, 9, 'mol'], [1.9, 9, 'mal']],
  goldAfter: 1.2,
  cam: [[0, { x: .32, y: .60, dist: 80, el: 60, yaw: 0 }], [1.2, { x: .30, y: .66, dist: 80, el: 58, yaw: 0 }], [2.2, { x: .40, y: .78, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .42, y: .80, dist: 70, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · ROMA'NIN YOLU", title: 'ZAYIF TARAF: MOLINA'
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'SERIE A · 15. HAFTA · 13 ARALIK 14:30',
  handle: '@demiralpgoals',
  cover: { top: 'ROMA DERBİSİ', sub: '1. LAZIO – 2. ROMA' },
  hook: {
    scen: 0, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['NOSLIN GELİR', "N'DICKA ÇIKAR", 'ORTA BOŞ'],
    cam: [[0, { x: .52, y: .42, dist: 82, el: 60, yaw: 0 }]], focus: ['nos', 'ndi', 'isa'], draw: []
  },
  table: { kicker: 'SERIE A', head: 'PUAN DURUMU · 14 HAFTA SONRA',
    list: [1, 2, 3, 4, 5],
    rows: [{ pos: 1, side: 'h', name: 'Lazio', pts: 36 }, { pos: 2, side: 'a', name: 'Roma', pts: 33 }],
    note: 'İlk kez bir Roma derbisinde 1. ile 2. karşılaşıyor (Gianluca Di Marzio). Roma, Inter ve Milan 33 puanda (Sky Sport Italia).' },
  stats: [
    { big: '15', kick: 'LAZIO · ÜST ÜSTE GOLLÜ MAÇ', line: 'Lazio 15 Serie A maçıdır gol atıyor ve ligde hiç yenilmedi.', src: 'Kaynak: Opta / The Analyst', side: 'h' },
    { big: '0', kick: 'ROMA · SON 2 MAÇTA GOL', line: "Roma, Bologna'ya 1-0 yenildi; Sporting ile 0-0 berabere kaldı.", src: 'Kaynak: The Analyst, TMW', side: 'a' },
    { big: '4G 1B', kick: 'ROMA · LAZIO KARŞISINDA SON 5 MAÇ', line: "Roma, Şubat 2024'ten beri Lazio'ya kaybetmedi.", src: 'Kaynak: Opta / The Analyst', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: 'AYNA DERBİ: İKİ TARAF DA ADAM ADAMA',
    missing: [{ pid: 'tay', lab: 'DELE-BASHIRU CEZALI', ly: 74, lx: -60 }, { pid: 'bal', lab: 'MANCINI SAKAT', ly: -74, lx: -40 }, { pid: 'lul', lab: 'WESLEY SAKAT', ly: -74, lx: -90 }, { pid: 'ped', lab: 'TAVARES ŞÜPHELİ', ly: 74, lx: 90 }],
    note: "Resmî 11'ler henüz açıklanmadı; Sky Italia, Di Marzio, Fantamaster ve TMW tahminlerinin çoğunluğu. Şüpheli: Leite/Doekhi, Pedraza/Tavares, Pisilli/Dybala.",
    // maç içi yerleşim: Lazio topla çıkarken Belahyane stoperlerin arasına iner (Gattuso), Floriani sağda kanada çıkar; Roma adam adama, üçlü savunma Lazio'nun ön üçlüsüne yapışık
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'SAHANIN HER YERİ İKİLİ MÜCADELE', camY: .50, dist: 118, el: 56,
      pos: {
        man: [.5, .93], lei: [.66, .77], bel: [.5, .79], pro: [.34, .77], flo: [.91, .53], ped: [.11, .60], fra: [.64, .52], tay: [.37, .54],
        isa: [.77, .36], nos: [.50, .32], zac: [.15, .39],
        svi: [.5, .10], bal: [.25, .29], ndi: [.50, .25], her: [.72, .28], mol: [.17, .50], cri: [.59, .43], kon: [.42, .45], lul: [.84, .44],
        sou: [.36, .63], pis: [.64, .63], mal: [.50, .65]
      },
      bands: [[['lei', 'bel', 'pro'], 'w', 'ÜÇLÜ ÇIKIŞ'], [['sou', 'mal', 'pis'], 'danger', 'ADAM ADAMA PRES'], [['bal', 'ndi', 'her'], 'danger']],
      measure: { a: ['bal', 'ndi', 'her'], h: ['lei', 'bel', 'pro'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -190, ly: -150 },
      draw: [
        { k: 'arrow', a: [.5, .70], b: [.5, .78], c: 'acc', at: .6, d: .3, lab: 'BELAHYANE İNER', lx: 230, ly: 60 },
        { k: 'arrow', a: [.86, .68], b: [.91, .55], c: 'acc', at: 1.0, d: .3, lab: 'FLORIANI ÇIKAR', lx: -40, ly: 130 }
      ]
    }
  },
  verdictHead: 'PUANLAR PAYLAŞILIR',
  altShort: "Malen, Zaccagni'nin arkasındaki boşlukta bir kez yalnız kalırsa Roma skoru 1-2'ye taşır."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'LAZIO', head: 'NOSLIN GELİR, ORTA BOŞALIR', result: 'BOŞ ALAN',
  freeze: { at: 1.35, lead: 0, beats: 8, pad: 5, focus: ['nos', 'ndi', 'isa', 'her'],
    note: "Roma adam adama savunur; Gattuso: \"Benzer futbol oynuyoruz\" (Pagine Romaniste). Stoper forveti takip ederse orta boşalır.",
    draw: [
      { k: 'arrow', a: [.52, .28], b: 'ndi', c: 'w', at: 0, d: .4, lab: "N'DICKA ÇIKAR", lx: -210, ly: 40 },
      { k: 'zone', pts: [[.42, .12], [.64, .12], [.64, .27], [.42, .27]], c: 'acc', at: .5, d: .35, lab: 'BOŞALAN ORTA', ly: -110 },
      { k: 'arrow', a: 'isa', b: [.58, .18], c: 'acc', bend: .12, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ KOŞU', lx: 170, ly: 30 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'LAZIO', head: 'FLORIANI DIŞARIDAN', result: 'ARKA DİREK',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['isa', 'lul', 'flo', 'zac'],
    note: "Atalanta'ya 2. gol sağdan yerden ortayla geldi: Noslin → Zaccagni (Football Italia). Lulli içeri kayarsa koridor açılır.",
    draw: [
      { k: 'arrow', a: [.80, .33], b: 'isa', c: 'w', at: 0, d: .35, lab: 'İÇERİ KAT', lx: -150, ly: 80 },
      { k: 'zone', pts: [[.80, .06], [.97, .06], [.97, .30], [.80, .30]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KORİDOR', lx: -60, ly: -150 },
      { k: 'arrow', a: 'flo', b: [.88, .14], c: 'acc', bend: -.08, at: 1.0, d: .45, dash: true, lab: 'BİNDİRME', lx: 0, ly: 170 },
      { k: 'circle', a: [.36, .10], r: 6, c: 'acc', at: 1.5, d: .35, lab: 'ARKA DİREK', ly: 110, lx: 40 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'ROMA', head: 'ZAYIF TARAF: MOLINA', result: 'TEHLİKE',
  freeze: { at: 1.2, lead: 0, beats: 8, pad: 5, focus: ['sou', 'ped', 'mol', 'zac'],
    note: "Atalanta, Lazio'ya sağdan Bellanova ortasıyla gol attı (Football Italia). Zaccagni dönmezse Pedraza iki adama tek kalır.",
    draw: [
      { k: 'arrow', a: [.20, .66], b: 'ped', c: 'w', at: 0, d: .35, lab: 'PEDRAZA İÇERİ', lx: 190, ly: 40 },
      { k: 'zone', pts: [[.02, .62], [.20, .62], [.20, .84], [.02, .84]], c: 'danger', at: .5, d: .35, lab: 'BOŞ KANAT', lx: 130, ly: 120 },
      { k: 'arrow', a: 'cri', b: [.10, .74], c: 'danger', bend: .12, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: -10, ly: -270 },
      { k: 'circle', a: [.52, .85], r: 6, c: 'danger', at: 1.5, d: .35, lab: 'İKİ STOPER ARASI', ly: 70, lx: -30 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Serie{Seri} A'da zirve derbisi: lider Lazio{Latsiyo}, Roma'yı ağırlıyor.",
  table: "Lazio{Latsiyo} otuz altı puanla lider ve hiç yenilmedi; Roma üç puan geride.",
  stat1: "Lazio{Latsiyo} on beş maçtır gol atıyor.",
  stat2: "Roma ise son iki maçta gol bulamadı.",
  stat3: "Ama derbide Roma son beş maçta hiç kaybetmedi.",
  shape: "Kâğıt üstünde dört üç üç ile üç dört iki bir. Dele-Bashiru{Dele Başiru} cezalı, Roma'da Mancini{Mançini} ve Wesley{Vesli} sakat. Sahada iki takım da adam adama oynar: Belahyane{Belayan} stoperlerin arasına iner, Floriani sağda kanada çıkar. Roma'nın üçlüsü Lazio'nun{Latsiyonun} forvetlerine yapışır; bütün saha ikili mücadeleye döner.",
  s1: "Birinci yol adam adama savunmanın açığı. Noslin orta sahaya geri gelir, N'Dicka{Endika} peşinden çıkar. Üçlü savunmanın ortası boşalır ve Isaksen{İsaksen} o boşluğa çapraz koşar.",
  s2: "İkinci yol sağ kanatta bindirme. Isaksen{İsaksen} içeri kat eder, Lulli{Luli} onunla birlikte kayar. Floriani dış koridordan çizgiye iner; yerden orta, arka direkte Zaccagni{Zakanyi} bekler.",
  s3: "Roma'nın yolu ise zayıf taraf. Soulé{Sule} içeri girip Pedraza'yı{Pedrasayı} çeker; Zaccagni{Zakanyi} geri dönmezse Molina sağda bomboş kalır. Lazio{Latsiyo}, Atalanta'ya da sağdan gelen ortayla gol yedi; Malen iki stoperin arasında bekler.",
  verdict: "Benim tahminim bir bir. Ama Malen o boşlukta bir kez yalnız kalırsa Roma iki bir kazanır.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
