// Inter vs Lazio — EA SPORTS FC Supercoppa Italiana 2026 (39. Süper Kupa) FİNALİ, tek maç, 22 Dec 2026, 21:00 CET = 23:00 TSİ, San Siro (Milano)
// Kaynaklar: inter.it (tarih/saat/stat, format: 90 dk + 2x15 uzatma + penaltı), LaPresse (Inter lig+kupa şampiyonu, Lazio kupa finalisti),
// Tuttosport (Coppa Italia finali 13.05.2026 Lazio 0-2 Inter), DAZN / TMW (16. hafta puan durumu: Lazio 42, Inter 37, Milan 35),
// Muhtemel 11'ler: Calciomercato, Fanpage, Goal.it, Sky Sport Italia, SportMediaset, LaLazioSiamoNoi (pozisyon bazında çoğunluk; Bisseck/Pavard, Zielinski/Çalhanoğlu, Belahyane/Rovella şüpheli),
// SportMediaset (Inter: Carlos Augusto tek eksik), LLSN (Lazio: Sutalo yok, Doekhi büyük ihtimalle yok, Dele-Bashiru & Pedraza şüpheli),
// UltimoUomo / ZonaLazio (Gattuso Lazio'su: adam adama agresif pres, çok yüksek savunma çizgisi, oyun kurarken bir orta saha stoperlerin arasına iner, Frattesi ceza sahasına 5. adam),
// ANSA 18.12 (Lecce 1-5 Inter: Dimarco ara pası → Barella; Lautaro'nun indirdiği topa Barella arkadan; Esposito'nun presi → Thuram),
// Corriere dello Sport (Inter son 4 maçta 10 gol yedi; Lazio top-5 ligde tek yenilmeyen; Inter Lazio'ya karşı son 10 maçta 8G 2B),
// DAZN (Inter ilk 15 dakikada 6 gol yedi — Serie A'da en kötü; Akanji'nin geri pası Frosinone golü), FC Inter 1908 (Chivu: "Lazio yenilecek takım haline geliyor... ritmi ve yoğunluğu artırmalıyız"),
// InterNews24 (Gattuso: "Inter'le kendimizi kıyaslayamayız... daha güçlü olduklarını bilerek oynayacağız").
// NOT: Resmî 11'ler maçtan ~1 saat önce açıklanır; maç öncesi basın toplantısı metinleri (21.12) henüz yayımlanmamıştı.
window.M = {
  theme: {
    acc: '#FFC531', danger: '#FF4FA3',
    h: { code: 'INT', name: 'INTER', col: '#0B4DB8', colD: '#061F4F', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#111111', logo: 'int',
      tok: ['#4F8BEA', '#0B4DB8', '#06265C'], tokRim: '#111111', tagBar: '#0B4DB8', run: '#7FB0FF', trail: '#5C98F5',
      intro: ['#061F4F', '#0B4DB8'], introText: '#FFFFFF', card: ['#0B4DB8', '#03122E'], glow: '#9CC2FF',
      shirt: '#0B4DB8', shirtD: '#06265C', trim: '#111111', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'LAZ', name: 'LAZIO', col: '#7EC8F0', colD: '#1D5C86', ink: '#0B2545', textCol: '#9AD8FF', stripe: '#FFFFFF', logo: 'laz',
      tok: ['#E2F4FF', '#9AD6F6', '#4E9FCB'], tokRim: '#FFFFFF', tagBar: '#3E8DB8', run: '#BDE6FF', trail: '#A8DCFF',
      intro: ['#1D5C86', '#7EC8F0'], introText: '#FFFFFF', card: ['#2E78A8', '#0B2030'], glow: '#BFE6FF',
      shirt: '#86CDF2', shirtD: '#4A98C4', trim: '#FFFFFF', numCol: '#0B2545', numStroke: null }
  },
  compLogo: 'lig_supercoppa',
  hud: { comp: 'SÜPER KUPA · FİNAL' },
  intro: { hSmall: 'FC', hBig: 'INTER', aSmall: 'SS', aBig: 'LAZIO', strip: 'İTALYA SÜPER KUPASI · FİNAL',
    date: '22 ARALIK 2026 · 23:00 TSİ', venue: 'SAN SIRO · MİLANO' },
  players: {
    prd: ['PROVEDEL', 'h'], bis: ['BISSECK', 'h'], aka: ['AKANJI', 'h'], bas: ['BASTONI', 'h'], spe: ['SPENCE', 'h'],
    bar: ['BARELLA', 'h'], zie: ['ZIELIŃSKI', 'h'], suc: ['SUČIĆ', 'h'], dim: ['DIMARCO', 'h'], lau: ['LAUTARO', 'h'], thu: ['THURAM', 'h'],
    man: ['MANDAS', 'a'], flo: ['FLORIANI', 'a'], lei: ['D. LEITE', 'a'], prv: ['PROVSTGAARD', 'a'], tav: ['N. TAVARES', 'a'],
    fra: ['FRATTESI', 'a'], bel: ['BELAHYANE', 'a'], tay: ['TAYLOR', 'a'], isa: ['ISAKSEN', 'a'], nos: ['NOSLIN', 'a'], zac: ['ZACCAGNI', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'INTER · 3-5-2', formA: 'LAZIO · 4-3-3',
    kickoff: {
      prd: [.5, .95], bis: [.68, .86], aka: [.5, .88], bas: [.32, .86], spe: [.88, .70], bar: [.66, .69], zie: [.5, .73], suc: [.34, .69], dim: [.12, .70],
      lau: [.40, .55], thu: [.60, .55],
      man: [.5, .05], flo: [.16, .20], lei: [.38, .15], prv: [.62, .15], tav: [.84, .20], fra: [.34, .32], bel: [.5, .28], tay: [.66, .32],
      isa: [.18, .44], nos: [.5, .45], zac: [.82, .44]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 5 MAÇ', consensus: 'INTER 2G 2B 1M · LAZIO 4G 1B',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Varyasyon 1: Pres kırılması — Lazio adam adama basar, Lautaro geri gelir, Leite takip eder; Bastoni çizginin arkasına, Thuram boşalan alana
M.scen.push({
  base: { prd: [.5, .95], bis: [.70, .84], aka: [.5, .86], bas: [.30, .84], zie: [.5, .72], bar: [.66, .64], suc: [.36, .64], spe: [.90, .58], dim: [.10, .58], lau: [.42, .44], thu: [.60, .42],
    man: [.5, .12], lei: [.42, .38], prv: [.60, .38], flo: [.14, .48], tav: [.86, .48], bel: [.50, .66], fra: [.38, .60], tay: [.64, .60], isa: [.30, .77], nos: [.50, .79], zac: [.70, .77] },
  moves: [[0.2, 1.0, 'isa', [.30, .81]], [0.2, 1.0, 'nos', [.50, .83]], [0.2, 1.0, 'zac', [.68, .81]], [0.3, 1.1, 'bel', [.50, .70]],
    [0.4, 1.4, 'lau', [.44, .56]], [0.5, 1.4, 'lei', [.44, .51]], [1.4, 2.6, 'thu', [.46, .22]], [1.6, 2.6, 'prv', [.52, .25]],
    [1.4, 2.4, 'flo', [.20, .40]], [2.4, 2.9, 'man', [.48, .16]]],
  ball: [[0, 'aka'], [0.5, 'aka'], [0.9, 'bas'], [1.4, 'bas'], [2.35, 'thu', { h: 6 }], [2.7, 'thu']],
  bands: [[0, 9, ['flo', 'lei', 'prv', 'tav'], 'danger', 'YÜKSEK ÇİZGİ'], [0, 9, ['isa', 'nos', 'zac'], 'danger', 'ADAM ADAMA PRES']],
  runs: [['lau', 0.4, 1.4, 'run'], ['thu', 1.4, 2.6, 'run'], ['isa', 0.2, 1.0, 'run']],
  hls: [[0.2, 1.4, 'bas'], [0.4, 2.0, 'lau'], [0.5, 2.0, 'lei'], [1.4, 9, 'thu']],
  goldAfter: 1.4,
  cam: [[0, { x: .5, y: .70, dist: 100, el: 62, yaw: 0 }], [1.3, { x: .46, y: .62, dist: 120, el: 62, yaw: 0 }], [2.4, { x: .46, y: .40, dist: 98, el: 58, yaw: 0 }], [8.5, { x: .46, y: .36, dist: 92, el: 56, yaw: 0 }]],
  kicker: 'VARYASYON 1 · PRES KIRILMASI', title: 'LAUTARO GELİR, THURAM KOŞAR'
});
// ---- Varyasyon 2: Blok kayması — Inter sağda Barella+Spence ile yüklenir, Lazio'nun dörtlüsü kayar; çapraz topla Dimarco yalnız, Barella geç koşu
M.scen.push({
  base: { prd: [.5, .93], bis: [.70, .64], aka: [.5, .68], bas: [.30, .64], zie: [.52, .54], suc: [.40, .44], bar: [.70, .40], spe: [.88, .40], dim: [.12, .36], lau: [.44, .28], thu: [.64, .26],
    man: [.5, .05], flo: [.18, .24], lei: [.42, .20], prv: [.60, .20], tav: [.84, .24], fra: [.38, .34], bel: [.52, .32], tay: [.66, .34], isa: [.22, .42], nos: [.50, .48], zac: [.78, .42] },
  moves: [[0.2, 1.2, 'flo', [.30, .24]], [0.2, 1.2, 'lei', [.48, .20]], [0.2, 1.2, 'prv', [.64, .19]], [0.2, 1.2, 'tav', [.86, .27]],
    [0.3, 1.2, 'fra', [.50, .34]], [0.3, 1.2, 'bel', [.60, .32]], [0.3, 1.2, 'tay', [.72, .36]], [0.3, 1.2, 'isa', [.36, .42]], [0.3, 1.2, 'zac', [.84, .40]],
    [0.3, 1.1, 'bar', [.76, .34]], [0.3, 1.1, 'spe', [.90, .33]], [0.8, 1.4, 'zie', [.50, .50]],
    [1.9, 2.7, 'dim', [.10, .20]], [1.7, 2.9, 'bar', [.52, .13]], [2.1, 2.9, 'flo', [.18, .22]], [2.2, 2.9, 'lei', [.40, .16]]],
  ball: [[0, 'zie'], [0.4, 'bar'], [0.9, 'spe'], [1.15, 'bar'], [1.4, 'zie'], [1.6, 'zie'], [2.2, 'dim', { h: 6 }], [2.7, 'dim'], [3.0, 'bar', { h: .4 }]],
  bands: [[0, 9, ['flo', 'lei', 'prv', 'tav'], 'danger', 'DÖRTLÜ KAYAR'], [0, 9, ['fra', 'bel', 'tay'], 'danger']],
  runs: [['bar', 1.7, 2.9, 'run'], ['dim', 1.9, 2.7, 'drib'], ['bar', 0.3, 1.1, 'run']],
  hls: [[0.3, 1.4, 'bar'], [0.9, 1.4, 'spe'], [1.4, 2.3, 'zie'], [1.6, 9, 'dim'], [2.4, 9, 'bar']],
  goldAfter: 1.6,
  cam: [[0, { x: .62, y: .36, dist: 92, el: 62, yaw: 0 }], [1.3, { x: .50, y: .32, dist: 98, el: 62, yaw: 0 }], [2.3, { x: .30, y: .24, dist: 78, el: 58, yaw: 0 }], [8.5, { x: .32, y: .20, dist: 74, el: 56, yaw: 0 }]],
  kicker: 'VARYASYON 2 · BLOK KAYMASI', title: 'SAĞDA YÜKLEN, DİMARCO SOLDA'
});
// ---- Varyasyon 3: Lazio'nun yolu — pres + top kaybı; Akanji'nin pasını Zaccagni keser, Frattesi ceza sahasına 5. adam olarak dalar
M.scen.push({
  base: { prd: [.5, .95], bis: [.72, .84], aka: [.5, .86], bas: [.28, .84], zie: [.5, .72], bar: [.66, .62], suc: [.36, .62], spe: [.90, .56], dim: [.10, .56], lau: [.42, .46], thu: [.60, .44],
    man: [.5, .12], lei: [.42, .38], prv: [.60, .38], flo: [.12, .48], tav: [.86, .48], fra: [.38, .60], bel: [.50, .64], tay: [.64, .58], isa: [.30, .76], nos: [.50, .78], zac: [.70, .76] },
  moves: [[0.2, 0.8, 'nos', [.52, .83]], [0.3, 0.95, 'zac', [.66, .82]], [0.2, 0.8, 'isa', [.32, .80]],
    [1.1, 2.0, 'zac', [.64, .90]], [0.9, 2.2, 'fra', [.46, .90]], [1.0, 2.0, 'nos', [.54, .92]], [1.0, 2.2, 'bar', [.58, .78]], [1.0, 2.2, 'suc', [.42, .76]],
    [1.2, 2.0, 'bis', [.70, .90]], [1.2, 2.0, 'aka', [.54, .92]], [1.0, 2.2, 'tay', [.66, .74]]],
  ball: [[0, 'zie'], [0.45, 'aka'], [0.8, 'aka'], [1.0, [.64, .84]], [1.1, 'zac'], [1.95, 'zac'], [2.25, 'fra'], [2.5, 'fra']],
  bands: [[0, 9, ['bis', 'aka', 'bas'], 'w', 'INTER ÜÇLÜSÜ'], [0, 9, ['isa', 'nos', 'zac'], 'danger', 'PRES']],
  runs: [['fra', 0.9, 2.2, 'run'], ['zac', 1.1, 2.0, 'drib'], ['nos', 0.2, 0.8, 'run']],
  hls: [[0.3, 1.2, 'aka'], [0.3, 9, 'zac'], [0.9, 9, 'fra']],
  goldAfter: 1.1,
  cam: [[0, { x: .52, y: .76, dist: 86, el: 60, yaw: 0 }], [1.1, { x: .58, y: .82, dist: 80, el: 60, yaw: 0 }], [2.2, { x: .54, y: .86, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .52, y: .86, dist: 68, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 3 · LAZIO'NUN YOLU", title: 'PRES, TOP KAYBI, FRATTESI'
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER KUPA FİNALİ · 22 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER KUPA', sub: 'FİNAL' },
  table: { kicker: 'SERIE A', head: 'PUAN DURUMU · 16 HAFTA SONRA',
    list: [1, 2, 3],
    rows: [{ pos: 1, side: 'a', name: 'LAZIO', pts: 42 }, { pos: 2, side: 'h', name: 'INTER', pts: 37 }],
    note: 'Lazio ligde 13G 3B ile yenilgisiz; Inter 48 golle ligin en golcü takımı ama 25 gol yedi (DAZN, Lega Serie A).' },
  stats: [
    { big: '10', kick: 'INTER · SON 4 MAÇTA YEDİĞİ GOL', line: "Torino 3-3, Frosinone 4-4, Dortmund 2-1, Lecce 1-5.", src: 'Kaynak: Corriere dello Sport, FotMob', side: 'h' },
    { big: '8G 2B', kick: "INTER · LAZIO'YA KARŞI SON 10 MAÇ", line: "Mayıstaki kupa finalinde de Inter 2-0 kazandı.", src: 'Kaynak: Corriere dello Sport, Tuttosport', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "MUHTEMEL 11'LER", head: '3-5-2 KARŞISINDA 4-3-3',
    missing: [{ pid: 'dim', lab: 'C. AUGUSTO SAKAT', ly: 74, lx: 60 }, { pid: 'lei', lab: 'DOEKHI ŞÜPHELİ', ly: -74, lx: -60 }, { pid: 'prv', lab: 'SUTALO YOK', ly: -74, lx: 80 }, { pid: 'bel', lab: 'ROVELLA?', ly: 66, lx: 0 }],
    note: "Resmî 11'ler maçtan ~1 saat önce açıklanır. Calciomercato, Fanpage, Goal, Sky Italia tahminlerinin çoğunluğu. Şüpheli: Bisseck/Pavard, Zielinski/Çalhanoğlu, Belahyane/Rovella.",
    // maç içi yerleşim: Lazio adam adama basar, dörtlü savunma orta sahaya yakın (Gattuso'nun yüksek çizgisi); Inter üçlü çıkar, kanat bekleri en önde ve geniş
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'LAZIO BASAR, ARKASI BOŞ KALIR', camY: .56, dist: 120, el: 56,
      pos: {
        prd: [.5, .94], bis: [.74, .83], aka: [.5, .86], bas: [.26, .84], zie: [.5, .70], bar: [.66, .58], suc: [.36, .60], spe: [.90, .56], dim: [.07, .60],
        lau: [.33, .37], thu: [.67, .37],
        man: [.5, .13], lei: [.43, .41], prv: [.57, .41], flo: [.16, .50], tav: [.86, .49], fra: [.38, .63], bel: [.50, .66], tay: [.64, .58],
        isa: [.35, .74], nos: [.50, .79], zac: [.68, .75]
      },
      bands: [[['bas', 'aka', 'bis'], 'w', 'ÜÇLÜ ÇIKIŞ'], [['isa', 'nos', 'zac'], 'danger', 'ADAM ADAMA PRES'], [['flo', 'lei', 'prv', 'tav'], 'danger', 'YÜKSEK ÇİZGİ']],
      measure: { a: ['lei', 'prv'], h: ['bas', 'aka', 'bis'], x: .985, lab: 'SAVUNMALAR ARASI {m} M', lx: -190, ly: -150 },
      draw: [
        { k: 'zone', pts: [[.38, .19], [.62, .19], [.62, .32], [.38, .32]], c: 'acc', at: .6, d: .35, lab: 'ÇİZGİNİN ARKASI', ly: -70 },
        { k: 'arrow', a: [.18, .64], b: [.08, .60], c: 'acc', at: 1.0, d: .3, lab: 'GENİŞ', lx: 40, ly: 90 }
      ]
    }
  },
  verdictHead: "KUPA INTER'İN",
  altShort: "Lazio'nun presi ilk dakikalarda gol getirirse (Inter ilk 15 dakikada 6 gol yedi) kupa 1-2 ile Roma'ya gider."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'INTER', head: 'LAUTARO GELİR, THURAM KOŞAR', result: 'BOŞ ALAN',
  freeze: { at: 1.35, lead: 0, beats: 8, pad: 0, focus: ['lau', 'lei', 'bas', 'thu'],
    note: "Gattuso'nun Lazio'su adam adama basıyor ve çizgiyi çok yukarıda tutuyor (UltimoUomo). Stoper Lautaro'yu takip ederse arkası boşalır.",
    draw: [
      { k: 'arrow', a: [.42, .40], b: 'lei', c: 'w', at: 0, d: .4, lab: 'LEITE TAKİP EDER', lx: -200, ly: 40 },
      { k: 'zone', pts: [[.34, .18], [.62, .18], [.62, .34], [.34, .34]], c: 'acc', at: .5, d: .35, lab: 'BOŞALAN ALAN', lx: 300, ly: 30 },
      { k: 'arrow', a: 'bas', b: [.46, .24], c: 'acc', bend: .12, at: 1.0, d: .45, dash: true, lab: 'ÇİZGİ ARKASI', lx: -170, ly: 10 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'INTER', head: 'SAĞDA YÜKLEN, DIMARCO SOLDA', result: 'BOŞ KANAT',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 0, focus: ['bar', 'spe', 'zie', 'dim'],
    note: "Lecce'ye 5-1'de Dimarco'nun ara pası ve Barella'nın arkadan koşusu gol getirdi (ANSA). Lazio'nun dörtlüsü topa kayınca sol koridor boşalıyor.",
    draw: [
      { k: 'arrow', a: [.40, .29], b: [.58, .29], c: 'w', at: 0, d: .4, lab: 'BLOK KAYAR', lx: 40, ly: 90 },
      { k: 'zone', pts: [[.02, .14], [.22, .14], [.22, .40], [.02, .40]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', lx: 120, ly: -130 },
      { k: 'arrow', a: 'zie', b: 'dim', c: 'acc', bend: -.15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 60, ly: 130 },
      { k: 'arrow', a: 'bar', b: [.52, .13], c: 'w', bend: .08, at: 1.5, d: .35, lab: 'GEÇ KOŞU', lx: 150, ly: -20 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'LAZIO', head: 'PRES, TOP KAYBI, FRATTESI', result: 'TEHLİKE',
  freeze: { at: 1.15, lead: 0, beats: 8, pad: 0, focus: ['aka', 'zac', 'fra', 'nos'],
    note: "Inter ilk 15 dakikada 6 gol yedi, Akanji'nin geri pası Frosinone'ye gol verdi (DAZN). Frattesi bu sezon 6 gol attı.",
    draw: [
      { k: 'circle', a: [.64, .84], r: 6, c: 'danger', at: 0, d: .35, lab: 'TOP KAYBI', lx: 170, ly: -60 },
      { k: 'arrow', a: 'fra', b: [.46, .90], c: 'danger', bend: .08, at: .5, d: .45, dash: true, lab: 'FRATTESI DALAR', lx: -40, ly: -40 },
      { k: 'arrow', a: 'zac', b: [.64, .90], c: 'w', at: 1.0, d: .35 }
    ] } });

// Süre 90 sn'ye çekmek için: 'Lazio top-5 ligde tek yenilmeyen' kartı ve iki cümle çıkarıldı, anlatım %6 hızlandırıldı (atempo 1.06), pad 0.
// ---- Seslendirme (v3 sahne adları; görünen{okunan}; taktik dizilişler ve skorlar altyazıda RAKAMLA)
M.vo = {
  cover: "İtalya Süper Kupası'nda final: Inter{İnter} ile yenilmeyen Lazio{Latsiyo}.",
  table: "Lazio{Latsiyo} 42{kırk iki} puanla lider ve ligde hiç kaybetmedi. Inter{İnter} beş puan geride.",
  stat1: "Ama Inter{İnter} son dört maçta 10{on} gol yedi.",
  stat2: "Yine de son on maçta Lazio'ya{Latsiyoya} hiç kaybetmedi.",
  shape: "Inter{İnter} 3-5-2{üç beş iki}, Lazio{Latsiyo} 4-3-3{dört üç üç} ile çıkacak. Sahada Lazio{Latsiyo} adam adama basar ve savunma çizgisini orta sahaya kadar çıkarır. Inter{İnter} üçlüyle çıkar, kanat bekleri en önde ve geniş durur. Lazio'nun{Latsiyonun} savunma arkasında koca bir alan kalır.",
  s1: "Birinci yol pres kırılması. Lautaro orta sahaya geri gelir, Leite{Leyte} de peşinden çıkar. Arkada açılan boşluğa Bastoni uzun topu atar, Thuram{Türam} o alana koşar.",
  s2: "İkinci yol blok kayması. Inter{İnter} sağda Barella ve Spence{Spens} ile yüklenir. Lazio'nun{Latsiyonun} dörtlüsü topa doğru kayınca sol kanat boşalır. Çapraz topla Dimarco{Dimarko} yalnız kalır, Barella arkadan ceza sahasına koşar.",
  s3: "Lazio'nun{Latsiyonun} yolu ise Inter'in{İnterin} geriden oyun kurması. Baskı altında Akanji{Akanci} topu kaybederse Zaccagni{Zakanyi} kaleye döner. Frattesi{Fratesi} eski takımına karşı ceza sahasına dalar.",
  verdict: "Benim tahminim 2-1{iki bir} Inter{İnter}. Ama Lazio{Latsiyo} ilk dakikalarda presle gol bulursa, kupa 1-2{bir iki} ile Roma'ya gider.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
