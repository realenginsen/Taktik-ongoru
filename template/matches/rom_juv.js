// AS Roma vs Juventus — Serie A 2026-27, 16. hafta, 19 Dec 2026, 20:45 CET = 22:45 TSİ, Stadio Olimpico
// Kaynaklar: Juventus.com (anticipi/posticipi: 16. hafta, 19.12 20:45), Sky Sport Italia 18.12 (probabili: Roma 3-4-2-1 Svilar; Balerdi, Ndicka, Hermoso;
// Lulli, Cristante, Koné, Rensch; Soulé, Mora; Malen — Gasperini cezalı, Gritti kulübede; Wesley & Molina yok. Juve 3-4-3 Vicario; Kalulu, Bremer, Lucumí;
// Çelik, McKennie, Koopmeiners, Cambiaso; Nico González, Woltemade, Kolo Muani), TMW 18.12 (Roma: Ghilardi sağ kanat, Dybala/Mora; Juve 3-4-2-1 Kolo Muani + N. González),
// Tuttosport 18.12 (Roma: Ghilardi, Cristante, Koné, Lulli; Soulé, Mora; Juve 3-4-2-1: Kolo Muani, Alajbegovic; Woltemade), SOS Fanta 18.12 (Hermoso %100 değil,
// Koulierakis hazır; Alajbegovic N. González'in hafif önünde; Yıldız gece rahatsızlandı), TuttoJuve 18.12 (Bremer → Malen; Çelik & Cambiaso kanatlarda genişlik, "Roma kanatlarda zayıf";
// Koopmeiners oyun kurar, McKennie dinamizm; Locatelli, Thuram sakat), Sky Italia (Gasperini basın toplantısı 18.12: "Juve güçlü, büyük hücum potansiyeli";
// Hermoso maç günü kontrol; Rensch kadroda), Juve News / Tuttomercatoweb (Spalletti basın toplantısı yapmadı), Il Fatto Quotidiano (Lazio 2-1 Roma: Koné'nin hatalı pasından
// Noslin golü; Malen Cristante'nin sağ ortasından kafa golü; Svilar'ın geç çıkışı penaltı), Sky Sport (Juventus 1-2 Monza: 35' Woltemade; 77' korner, ön direkte uzatma,
// arka direkte Touré; 87' Cutrone hızlı kontra → Gatti kendi kalesine), Affaritaliani (15. hafta puan durumu: Lazio 39, Inter 34, Milan 34, Roma 33, Como 32, Frosinone 27, Juventus 24),
// DAZN (Roma Mart 2023'ten beri Juve'yi yenemedi; Molina sağ arka adale yırtığı ~3 hafta, Wesley kas sakatlığı; Juve'de Locatelli, Thuram, Cabal, Grabara sakat).
// NOT: Resmî 11'ler maçtan ~1 saat önce açıklanır; burada basın tahminlerinin pozisyon bazında çoğunluğu kullanıldı. Şüpheli: Hermoso/Koulierakis, Mora/Dybala, Alajbegovic/N. González.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#B26BFF',
    h: { code: 'ROM', name: 'ROMA', col: '#8E1F2F', colD: '#4A0E18', ink: '#F0BC42', textCol: '#FF6A7D', stripe: '#F0BC42', logo: 'rom',
      tok: ['#C2394F', '#8E1F2F', '#5A0E1A'], tokRim: '#F0BC42', tagBar: '#8E1F2F', run: '#FF8A9A', trail: '#FF5A6E',
      intro: ['#7A1222', '#F0BC42'], introText: '#FFFFFF', card: ['#7A1222', '#2A0A10'], glow: '#FF9AA8',
      shirt: '#8E1F2F', shirtD: '#5A0E1A', trim: '#F0BC42', numCol: '#F0BC42', numStroke: null },
    a: { code: 'JUV', name: 'JUVENTUS', col: '#F2F2F2', colD: '#9A9A9A', ink: '#111111', textCol: '#FFFFFF', stripe: '#111111', logo: 'juv',
      tok: ['#FFFFFF', '#DADADA', '#9A9A9A'], tokRim: '#111111', tagBar: '#2A2A2A', run: '#FFFFFF', trail: '#E8E8E8',
      intro: ['#141414', '#3A3A3A'], introText: '#FFFFFF', card: ['#3A3A3A', '#0A0A0A'], glow: '#FFFFFF',
      shirt: '#F4F4F4', shirtD: '#BDBDBD', stripes: 'rgba(17,17,17,.92)', trim: '#111111', numCol: '#111111', numStroke: '#FFFFFF' }
  },
  compLogo: 'lig_seriea',
  hud: { comp: 'SERIE A · 16. HAFTA' },
  intro: { hSmall: 'AS', hBig: 'ROMA', aSmall: '', aBig: 'JUVENTUS', strip: 'SERIE A · 16. HAFTA',
    date: '19 ARALIK 2026 · 22:45 TSİ', venue: 'STADIO OLIMPICO · ROMA' },
  players: {
    svi: ['SVILAR', 'h'], bal: ['BALERDI', 'h'], ndi: ["N'DICKA", 'h'], her: ['HERMOSO', 'h'], ghi: ['GHILARDI', 'h'], cri: ['CRISTANTE', 'h'],
    kon: ['KONÉ', 'h'], lul: ['LULLI', 'h'], sou: ['SOULÉ', 'h'], mor: ['R. MORA', 'h'], mal: ['MALEN', 'h'],
    vic: ['VICARIO', 'a'], kal: ['KALULU', 'a'], bre: ['BREMER', 'a'], luc: ['LUCUMÍ', 'a'], cel: ['ÇELİK', 'a'], mck: ['McKENNIE', 'a'],
    koo: ['KOOPMEINERS', 'a'], cam: ['CAMBIASO', 'a'], ala: ['ALAJBEGOVIĆ', 'a'], kmu: ['KOLO MUANI', 'a'], wol: ['WOLTEMADE', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'ROMA · 3-4-2-1', formA: 'JUVENTUS · 3-4-2-1',
    kickoff: {
      svi: [.5, .95], bal: [.68, .85], ndi: [.5, .87], her: [.32, .85], ghi: [.88, .70], cri: [.58, .71], kon: [.42, .71], lul: [.12, .70],
      sou: [.66, .57], mor: [.34, .57], mal: [.5, .51],
      vic: [.5, .05], kal: [.32, .15], bre: [.5, .13], luc: [.68, .15], cel: [.12, .30], mck: [.42, .29], koo: [.58, .29], cam: [.88, .30],
      ala: [.34, .41], kmu: [.66, .41], wol: [.5, .46]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'PUAN DURUMU · 15 HAFTA SONRA', consensus: 'ROMA 4. · 33 PUAN  —  JUVENTUS 7. · 24 PUAN',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1 (Roma): Çizgiler arası — Soulé Juve'nin 5-4-1 bloğunda çizgi arasına düşer, Lucumí peşinden çıkar, Malen arkadaki kanala koşar
M.scen.push({
  base: { vic: [.5, .06], cel: [.14, .22], kal: [.34, .19], bre: [.5, .18], luc: [.66, .19], cam: [.86, .22], ala: [.24, .34], mck: [.42, .33], koo: [.58, .33], kmu: [.76, .36], wol: [.5, .48],
    svi: [.5, .92], her: [.30, .64], ndi: [.5, .66], bal: [.70, .64], lul: [.10, .38], ghi: [.88, .50], kon: [.44, .50], cri: [.58, .50], mor: [.36, .34], sou: [.70, .40], mal: [.50, .24] },
  moves: [[0.2, 1.0, 'sou', [.64, .28]], [0.5, 1.2, 'luc', [.64, .25]], [0.4, 1.2, 'koo', [.60, .35]], [0.3, 1.1, 'cri', [.58, .44]],
    [1.2, 2.3, 'mal', [.70, .12]], [1.3, 2.4, 'bre', [.62, .15]], [1.3, 2.2, 'cam', [.80, .18]], [1.3, 2.3, 'mor', [.44, .18]], [2.3, 2.7, 'vic', [.56, .06]]],
  ball: [[0, 'cri'], [0.9, 'cri'], [1.2, 'sou'], [1.5, 'sou'], [2.1, 'mal'], [2.6, 'mal']],
  bands: [[0, 9, ['cel', 'kal', 'bre', 'luc', 'cam'], 'w', 'BEŞLİ SAVUNMA'], [0, 9, ['ala', 'mck', 'koo', 'kmu'], 'danger', 'DÖRTLÜ ORTA SAHA']],
  runs: [['sou', 0.2, 1.0, 'run'], ['mal', 1.2, 2.3, 'run'], ['mor', 1.3, 2.3, 'run']],
  hls: [[0.2, 1.6, 'sou'], [0.5, 1.6, 'luc'], [1.1, 9, 'mal']],
  goldAfter: 1.3,
  cam: [[0, { x: .56, y: .34, dist: 80, el: 60, yaw: 0 }], [1.3, { x: .62, y: .28, dist: 78, el: 58, yaw: 0 }], [2.3, { x: .64, y: .18, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .62, y: .18, dist: 70, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 1 · ÇİZGİLER ARASI', title: 'SOULÉ DÜŞER, LUCUMÍ ÇIKAR'
});
// ---- Senaryo 2 (Roma): Duran top — Juve Monza'ya kornerden ön direk uzatma + arka direk golü yedi; N'Dicka ön direkte uzatır, Hermoso arka direğe
M.scen.push({
  base: { vic: [.5, .02], bre: [.53, .07], kal: [.46, .07], luc: [.59, .08], mck: [.44, .11], koo: [.54, .11], cel: [.40, .06], cam: [.62, .05], ala: [.66, .13], kmu: [.50, .22], wol: [.42, .30],
    sou: [.985, .005], ndi: [.57, .16], bal: [.48, .15], her: [.38, .17], mal: [.52, .12], cri: [.64, .18], ghi: [.74, .22], kon: [.50, .32], lul: [.28, .26], mor: [.34, .21], svi: [.5, .90] },
  moves: [[0.3, 1.1, 'ndi', [.58, .06]], [0.3, 1.1, 'bre', [.57, .075]], [0.3, 1.1, 'bal', [.48, .08]], [0.3, 1.1, 'mal', [.52, .09]],
    [0.6, 1.5, 'her', [.39, .06]], [0.9, 1.6, 'cel', [.42, .04]], [1.5, 2.0, 'vic', [.45, .03]]],
  ball: [[0, 'sou'], [0.9, 'sou'], [1.25, 'ndi', { h: 3 }], [1.4, 'ndi', { h: 2.4 }], [1.75, 'her', { h: 1.2 }], [2.0, 'her']],
  bands: [[0, 9, ['cel', 'kal', 'bre', 'luc', 'cam'], 'w', 'JUVE CEZA SAHASI']],
  runs: [['ndi', 0.3, 1.1, 'run'], ['her', 0.6, 1.5, 'run'], ['mal', 0.3, 1.1, 'run']],
  hls: [[0.3, 1.6, 'ndi'], [0.6, 9, 'her'], [0.9, 2.0, 'cel']],
  goldAfter: 1.2,
  cam: [[0, { x: .62, y: .12, dist: 70, el: 60, yaw: 0 }], [1.2, { x: .50, y: .09, dist: 52, el: 56, yaw: 0 }], [8.5, { x: .48, y: .09, dist: 50, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · DURAN TOP', title: 'ÖN DİREK UZATIR, ARKA DİREK'
});
// ---- Senaryo 3 (Juve'nin yolu): Pres kırılması — Roma adam adama basar, Ghilardi Cambiaso'ya çıkar; Koopmeiners baskıyı kırar, Kolo Muani Ghilardi'nin arkasına
M.scen.push({
  base: { vic: [.5, .05], kal: [.30, .14], bre: [.5, .12], luc: [.70, .14], cel: [.10, .28], cam: [.88, .30], mck: [.40, .30], koo: [.58, .28], ala: [.32, .42], kmu: [.70, .44], wol: [.50, .48],
    mal: [.50, .20], sou: [.68, .21], mor: [.32, .21], kon: [.42, .35], cri: [.58, .35], ghi: [.84, .40], lul: [.14, .38], her: [.32, .56], ndi: [.5, .58], bal: [.68, .56], svi: [.5, .93] },
  moves: [[0.2, 1.0, 'ghi', [.86, .33]], [0.2, 0.9, 'mal', [.52, .15]], [0.4, 1.0, 'koo', [.56, .22]], [0.4, 1.1, 'cri', [.57, .27]],
    [1.1, 2.6, 'kmu', [.88, .66]], [1.25, 2.6, 'bal', [.80, .64]], [1.3, 2.6, 'wol', [.52, .70]], [1.35, 2.6, 'ndi', [.50, .72]],
    [1.4, 2.6, 'ala', [.36, .68]], [1.45, 2.6, 'her', [.38, .70]], [1.3, 2.4, 'ghi', [.84, .46]]],
  ball: [[0, 'bre'], [0.8, 'bre'], [1.1, 'koo'], [1.35, 'koo'], [2.2, 'kmu', { h: 3 }], [2.6, 'kmu']],
  bands: [[0, 9, ['her', 'ndi', 'bal'], 'danger', 'ÜÇE ÜÇ'], [0, 9, ['lul', 'kon', 'cri', 'ghi'], 'w', 'ADAM ADAMA PRES']],
  runs: [['kmu', 1.1, 2.6, 'run'], ['wol', 1.3, 2.6, 'run'], ['ghi', 0.2, 1.0, 'run']],
  hls: [[0.2, 1.6, 'ghi'], [0.4, 1.6, 'koo'], [1.1, 9, 'kmu'], [1.25, 9, 'bal']],
  goldAfter: 1.35,
  cam: [[0, { x: .58, y: .28, dist: 84, el: 60, yaw: 0 }], [1.35, { x: .68, y: .46, dist: 100, el: 60, yaw: 0 }], [2.4, { x: .70, y: .58, dist: 78, el: 56, yaw: 0 }], [8.5, { x: .66, y: .62, dist: 76, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 3 · JUVE'NİN YOLU", title: "GHILARDI'NİN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SERIE A · 16. HAFTA · 19 ARALIK 22:45',
  handle: '@demiralpgoals',
  cover: { top: 'SERIE A', sub: '16. HAFTA' },
  hook: {
    scen: 2, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['ROMA BASAR', 'GHILARDI ÇIKAR', 'ARKASI BOŞ'],
    cam: [[0, { x: .58, y: .28, dist: 84, el: 60, yaw: 0 }]], focus: ['ghi', 'koo', 'kmu'], draw: []
  },
  table: { kicker: 'SERIE A', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6, 7],
    rows: [{ pos: 4, side: 'h', name: 'Roma', pts: 33 }, { pos: 7, side: 'a', name: 'Juventus', pts: 24 }],
    note: 'Lazio 39 puanla lider. Roma derbide 2-1 kaybetti; Juventus evinde Monza\'ya 1-2 yenildi (Affaritaliani).' },
  stats: [
    { big: 'MART 2023', kick: "ROMA'NIN JUVE'Yİ SON YENDİĞİ TARİH", line: "Roma, Mart 2023'ten beri Juventus'u yenemedi.", src: 'Kaynak: DAZN', side: 'h' },
    { big: '1-0 → 1-2', kick: 'JUVENTUS · MONZA MAÇI', line: "Juve öndeydi; önce kornerden arka direkte, sonra kontrada gol yedi.", src: 'Kaynak: Sky Sport Italia', side: 'a' },
    { big: '2', kick: 'ROMA · EKSİK KANAT BEKİ', line: 'Wesley ve Molina sakat; sağda stoper kökenli Ghilardi oynayacak.', src: 'Kaynak: Sky Sport Italia, TMW, Tuttosport', side: 'h' }
  ],
  shape: {
    beats: 32,   // anlatım + yerleşimi izleme payı
    kicker: "OLASI 11'LER", head: 'İKİ TAKIM DA 3-4-2-1',
    missing: [{ pid: 'ghi', lab: 'WESLEY · MOLINA YOK', ly: 74, lx: -120 }, { pid: 'her', lab: 'ŞÜPHELİ', ly: 74, lx: 0 }, { pid: 'mor', lab: 'DYBALA YEDEK?', ly: -74, lx: -40 }, { pid: 'koo', lab: 'LOCATELLİ · THURAM YOK', ly: -74, lx: 140 }],
    note: "Resmî 11'ler henüz açıklanmadı; Sky Italia, TMW, Tuttosport ve SOS Fanta tahminlerinin çoğunluğu. Şüpheli: Hermoso/Koulierakis, Mora/Dybala, Alajbegović/N. González. Gasperini cezalı.",
    // maç içi yerleşim: Roma topa sahip, üçlü savunma orta sahaya; Lulli solda en önde, Ghilardi sağda geride; Juve 5-4-1 orta-alçak blok, Kolo Muani kontra için önde
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'ROMA TOPLA, JUVE 5-4-1', camY: .48, dist: 118, el: 56,
      pos: {
        svi: [.5, .90], her: [.30, .66], ndi: [.5, .68], bal: [.70, .66], lul: [.10, .40], ghi: [.86, .56], kon: [.44, .52], cri: [.58, .54],
        mor: [.36, .38], sou: [.66, .38], mal: [.52, .30],
        vic: [.5, .07], cel: [.14, .24], kal: [.34, .21], bre: [.5, .20], luc: [.66, .21], cam: [.86, .24],
        ala: [.24, .36], mck: [.42, .35], koo: [.58, .35], kmu: [.74, .42], wol: [.52, .48]
      },
      bands: [[['her', 'ndi', 'bal'], 'w', 'ÜÇLÜ ÖNDE'], [['cel', 'kal', 'bre', 'luc', 'cam'], 'danger', '5-4-1'], [['ala', 'mck', 'koo', 'kmu'], 'danger']],
      measure: { a: ['kal', 'bre', 'luc'], h: ['her', 'ndi', 'bal'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -120, ly: 420 },
      draw: [
        { k: 'arrow', a: [.12, .62], b: [.10, .44], c: 'acc', at: .6, d: .3, lab: 'LULLİ ÖNDE', lx: 60, ly: 110 },
        { k: 'arrow', a: [.88, .48], b: [.86, .54], c: 'acc', at: 1.0, d: .3, lab: 'GHILARDI GERİDE', lx: -60, ly: 150 }
      ]
    }
  },
  verdictHead: 'ROMA KAZANIR',
  altShort: "Roma pres yaparken top kaybeder ve Kolo Muani Ghilardi'nin arkasını bulursa maç 1-1 biter."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'ROMA', head: 'SOULÉ DÜŞER, LUCUMÍ ÇIKAR', result: 'BOŞ KANAL',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['sou', 'luc', 'mal', 'bre'],
    note: "Juve'nin beşli savunmasında stoper, çizgi arasına düşen oyuncuya çıkarsa arkasında kanal açılır. Bremer'in görevi Malen'i tutmak (TuttoJuve).",
    draw: [
      { k: 'circle', a: [.64, .28], r: 6, c: 'acc', at: 0, d: .35, lab: 'ÇİZGİ ARASI', lx: 200, ly: 130 },
      { k: 'arrow', a: [.66, .19], b: 'luc', c: 'w', at: .45, d: .35, lab: 'LUCUMÍ ÇIKAR', lx: -250, ly: 90 },
      { k: 'zone', pts: [[.60, .06], [.80, .06], [.80, .17], [.60, .17]], c: 'acc', at: .9, d: .35, lab: 'BOŞ KANAL', lx: 80, ly: -110 },
      { k: 'arrow', a: 'mal', b: [.70, .12], c: 'acc', bend: -.1, at: 1.3, d: .45, dash: true }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'ROMA', head: 'ÖN DİREK UZATIR, ARKA DİREK', result: 'ARKA DİREK',
  freeze: { at: 1.2, lead: 0, beats: 8, pad: 5, focus: ['ndi', 'her', 'cel', 'bre'],
    note: "Monza'nın 77. dakikadaki golü: kornerden ön direkte uzatılan top, arka direkte Touré (Sky Sport). Juve bu sezon 5 korner golü attı ama bu kez yedi.",
    draw: [
      { k: 'circle', a: [.58, .06], r: 5, c: 'acc', at: 0, d: .35, lab: 'ÖN DİREK', lx: 190, ly: 150 },
      { k: 'arrow', a: [.58, .06], b: [.39, .06], c: 'acc', bend: -.12, at: .5, d: .45, dash: true, lab: 'UZATMA', lx: 0, ly: 230 },
      { k: 'circle', a: [.39, .06], r: 6, c: 'acc', at: 1.0, d: .35, lab: 'ARKA DİREK', lx: -170, ly: 150 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'JUVENTUS', head: "GHILARDI'NİN ARKASI", result: 'ÜÇE ÜÇ',
  freeze: { at: 1.35, lead: 0, beats: 8, pad: 5, focus: ['koo', 'ghi', 'kmu', 'bal'],
    note: "Roma derbide Koné'nin hatalı pasıyla gol yedi (Il Fatto). Sağda doğal bek yok; Ghilardi bir stoper. Monza'nın galibiyet golü de hızlı kontradan geldi.",
    draw: [
      { k: 'arrow', a: [.84, .40], b: 'ghi', c: 'w', at: 0, d: .35, lab: 'GHILARDI ÇIKAR', lx: -60, ly: -130 },
      { k: 'zone', pts: [[.74, .44], [.98, .44], [.98, .68], [.74, .68]], c: 'danger', at: .5, d: .35, lab: 'ARKASI BOŞ', lx: 0, ly: 0 },
      { k: 'arrow', a: 'koo', b: [.86, .62], c: 'danger', bend: .12, at: 1.0, d: .45, dash: true, lab: 'TEK PAS', lx: -170, ly: 40 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Serie{Seri} A'da dev maç: Roma, Juventus'u{Yuventusu} ağırlıyor.",
  table: "Roma otuz üç puanla dördüncü; Juventus{Yuventus} dokuz puan geride, yedinci sırada.",
  stat1: "Roma, Mart iki bin yirmi üçten beri Juventus'u{Yuventusu} yenemedi.",
  stat2: "Juventus{Yuventus} geçen hafta Monza'ya öndeyken iki gol yedi.",
  stat3: "Roma'da iki kanat beki yok: Wesley{Vesli} ve Molina.",
  shape: "Kâğıt üstünde iki takım da üç dört iki bir. Gasperini{Gasperini} cezalı, tribünde; Hermoso{Ermoso} şüpheli. Sahada Roma topa sahip olur: üçlü savunma orta sahaya çıkar, Lulli{Luli} solda en öne koşar, stoper kökenli Ghilardi{Gilardi} sağda geride kalır. Juventus{Yuventus} beşli savunmaya yaslanır; Kolo Muani kontra için önde bekler.",
  s1: "Birinci yol çizgiler arası. Soulé{Sule}, Juventus'un{Yuventusun} orta sahasıyla savunması arasına düşer. Lucumí{Lukumi} onu takip etmek için çıkarsa arkasında bir kanal açılır. Malen tam o kanala koşar.",
  s2: "İkinci yol duran top. Juventus{Yuventus}, Monza'ya kornerden, ön direkte uzatılan topla arka direkte gol yedi. Roma aynı yolu dener: N'Dicka{Endika} ön direkte uzatır, Hermoso{Ermoso} arka direğe koşar.",
  s3: "Juventus'un{Yuventusun} yolu pres kırılması. Roma adam adama basar; Ghilardi{Gilardi}, Cambiaso'ya{Kambiasoya} çıkınca arkası boşalır. Koopmeiners{Kopmayners} baskıyı tek pasla kırarsa Kolo Muani o boşluğa koşar, Roma'nın üçlüsü üçe üç kalır.",
  verdict: "Benim tahminim iki bir Roma. Ama Roma pres yaparken top kaybeder ve Juventus{Yuventus} kontrayı bulursa, bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
