// Olympique Lyonnais vs Olympique de Marseille — Ligue 1 2026-27, 14. hafta, 13 Dec 2026, 20:45 CET = 22:45 TSİ, Groupama Stadium (hakem Clément Turpin)
// Sources: Foot Marseille (12.12, muhtemel 11'ler, 8 eksik Lyon, OM son 8 lig maçında 7G, deplasmanda 4 galibiyet), Le Méridional (12.12, muhtemel 11'ler,
// Vicens 4-3-3 + geriden oyun kurma, Lille'ye 5 / Monaco'ya 7 şut, Tolisso 4 asist, Nuamah 4 gol; Genesio basın toplantısı: savunma sağlamlığı, Tolisso, Højbjerg şüpheli),
// Flashscore FR (muhtemel 11'ler, iç saha 4G1B1M 13-6, OM deplasman 4G2M 11-6), footballclubdemarseille / L'Équipe (OM 4-2-3-1, Højbjerg şüpheli),
// Maxifoot (13. hafta puan tablosu; Lyon 1-3 Monaco ve Troyes 1-2 Lyon maç raporları: Monaco'nun 3 golü ortadan, Troyes golü ortadan kafa; Abner oyunda orta sahaya kayıyor;
// OM 1-0 Nice: OM sağdan Weah–Harit ile kuruyor), Sports Mole (form).
// NOT: Resmî 11'ler maç saatinde açıklanır; 11'ler 4 Fransız kaynağın pozisyon bazında çoğunluğudur. OM'de Kondogbia/Højbjerg, Lyon'da Himbert/Boudache şüpheli.
window.M = {
  theme: {
    acc: '#FFD23F', danger: '#9BFF3C',
    h: { code: 'OL', name: 'LYON', col: '#D0202E', colD: '#6E0D16', ink: '#FFFFFF', textCol: '#FF5A66', stripe: '#1B3F94', logo: 'lyo',
      tok: ['#FF7A84', '#D0202E', '#7A0F19'], tokRim: '#FFFFFF', tagBar: '#D0202E', run: '#FF7A84', trail: '#FF5A66',
      intro: ['#1B3F94', '#D0202E'], introText: '#FFFFFF', card: ['#9A1622', '#22070B'], glow: '#FF9AA2',
      shirt: '#FFFFFF', shirtD: '#C9CED6', trim: '#D0202E', numCol: '#1B3F94', numStroke: null },
    a: { code: 'OM', name: 'MARSİLYA', col: '#2BB3E6', colD: '#0E5C80', ink: '#06202E', textCol: '#6FD3FF', stripe: '#FFFFFF', logo: 'om',
      tok: ['#9BE3FF', '#2BB3E6', '#0E6F96'], tokRim: '#FFFFFF', tagBar: '#2BB3E6', run: '#8EDCFF', trail: '#6FD3FF',
      intro: ['#0E5C80', '#2BB3E6'], introText: '#FFFFFF', card: ['#1585B0', '#06202E'], glow: '#BDEBFF',
      shirt: '#2BB3E6', shirtD: '#0E6F96', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null }
  },
  hud: { comp: 'LIGUE 1 · 14. HAFTA' },
  intro: { hSmall: 'OLYMPIQUE', hBig: 'LYON', aSmall: 'OLYMPIQUE DE', aBig: 'MARSİLYA', strip: 'LIGUE 1 · 14. HAFTA · OLYMPICO',
    date: '13 ARALIK 2026 · 22:45 TSİ', venue: 'GROUPAMA STADIUM · LYON' },
  players: {
    gre: ['GREIF', 'h'], ath: ['ATHEKAME', 'h'], bac: ['BACHER', 'h'], nia: ['NIAKHATÉ', 'h'], abn: ['ABNER', 'h'],
    mer: ['MERAH', 'h'], tes: ['TESSMANN', 'h'], tol: ['TOLISSO', 'h'], nua: ['NUAMAH', 'h'], him: ['HIMBERT', 'h'], nak: ['NAKAMURA', 'h'],
    dla: ['DE LANGE', 'a'], wea: ['WEAH', 'a'], ega: ['EGAN-RILEY', 'a'], agu: ['AGUERD', 'a'], gar: ['GARCIA', 'a'],
    nna: ['NNADI', 'a'], kon: ['KONDOGBIA', 'a'], har: ['HARIT', 'a'], abd: ['ABDELLI', 'a'], pai: ['PAIXÃO', 'a'], gou: ['GOUIRI', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'LYON · 4-3-3', formA: 'MARSİLYA · 4-2-3-1',
    kickoff: {
      gre: [.5, .95], ath: [.86, .78], bac: [.62, .85], nia: [.38, .85], abn: [.14, .78], tes: [.5, .71], tol: [.66, .64], mer: [.34, .64],
      nua: [.84, .55], him: [.5, .53], nak: [.16, .55],
      dla: [.5, .05], wea: [.16, .20], ega: [.38, .15], agu: [.62, .15], gar: [.84, .20], nna: [.40, .30], kon: [.60, .30],
      har: [.18, .40], abd: [.5, .38], pai: [.82, .40], gou: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'İÇ SAHA / DEPLASMAN', consensus: 'LYON EVİNDE 4G 1B 1M · OM DIŞARIDA 4G 2M',
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Pres kırılması → geçiş. OM ilk pasa basar; Abner içeride olduğu için Lyon'un sol bek alanı boş; Harit + Weah oraya.
M.scen.push({
  base: { gre: [.5, .94], nia: [.36, .86], bac: [.64, .86], ath: [.86, .80], abn: [.42, .73], tes: [.56, .75], mer: [.34, .60], tol: [.64, .60],
    nak: [.12, .52], nua: [.88, .52], him: [.5, .48],
    gou: [.46, .78], abd: [.58, .72], har: [.26, .64], pai: [.80, .68], nna: [.42, .60], kon: [.58, .62],
    wea: [.16, .46], ega: [.40, .36], agu: [.60, .36], gar: [.84, .44], dla: [.5, .10] },
  moves: [[0.2, 0.9, 'gou', [.39, .83]], [0.2, 0.9, 'abd', [.56, .76]], [0.8, 1.4, 'nna', [.42, .70]], [0.9, 1.4, 'kon', [.52, .70]],
    [1.3, 2.4, 'har', [.14, .80]], [1.3, 2.6, 'wea', [.10, .66]], [1.5, 2.6, 'gou', [.44, .88]], [1.5, 2.4, 'nia', [.30, .86]], [1.6, 2.6, 'abn', [.30, .76]], [1.6, 2.6, 'pai', [.62, .82]]],
  ball: [[0, 'gre'], [0.4, 'nia'], [0.9, 'nia'], [1.2, 'abn'], [1.35, 'nna'], [1.6, 'nna'], [2.25, 'har'], [2.6, 'har'], [2.95, 'gou', { h: .5 }]],
  bands: [[0, 9, ['gou', 'abd'], 'acc', 'İLK PASA PRES'], [0, 9, ['nia', 'bac', 'ath'], 'w']],
  runs: [['har', 1.3, 2.4, 'run'], ['wea', 1.3, 2.6, 'run'], ['gou', 0.2, 0.9, 'run'], ['nna', 0.8, 1.4, 'run']],
  hls: [[0.2, 1.4, 'gou'], [0.8, 1.6, 'nna'], [1.3, 9, 'har'], [1.0, 2.0, 'abn']],
  goldAfter: 1.35,
  cam: [[0, { x: .46, y: .76, dist: 80, el: 60, yaw: 0 }], [1.3, { x: .36, y: .76, dist: 80, el: 60, yaw: 0 }], [2.4, { x: .28, y: .80, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .30, y: .82, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · PRES VE GEÇİŞ', title: 'İLK PASA BAS, BOŞ KANADA KOŞ'
});
// ---- Senaryo 2: Bindirme + arka direk. Paixão içeri kat eder, Athekame takip eder, Garcia bindirir, orta arka direkte Harit'e.
M.scen.push({
  base: { pai: [.84, .62], gar: [.82, .46], gou: [.50, .74], har: [.22, .70], abd: [.54, .62], nna: [.44, .50], kon: [.60, .50], wea: [.20, .50], ega: [.40, .34], agu: [.60, .34], dla: [.5, .10],
    ath: [.84, .74], bac: [.62, .83], nia: [.42, .83], abn: [.20, .77], tes: [.52, .70], tol: [.66, .66], mer: [.38, .66], nak: [.18, .58], nua: [.80, .54], him: [.50, .52], gre: [.5, .95] },
  moves: [[0.2, 1.1, 'pai', [.70, .68]], [0.3, 1.2, 'ath', [.74, .73]], [0.3, 1.3, 'tol', [.70, .62]], [0.4, 1.6, 'gar', [.90, .80]],
    [1.2, 2.2, 'har', [.36, .88]], [1.3, 2.2, 'gou', [.58, .87]], [1.4, 2.2, 'bac', [.60, .88]], [1.4, 2.2, 'nia', [.48, .88]], [1.5, 2.3, 'abn', [.26, .82]], [1.6, 2.3, 'abd', [.56, .74]]],
  ball: [[0, 'pai'], [1.1, 'pai'], [1.45, 'gar'], [1.8, 'gar'], [2.3, 'har', { h: 4 }], [2.5, 'har'], [2.8, [.48, 1.005], { h: .6 }]],
  bands: [[0, 9, ['abn', 'nia', 'bac', 'ath'], 'danger', 'LYON SAVUNMASI']],
  runs: [['pai', 0.2, 1.1, 'drib'], ['gar', 0.4, 1.6, 'run'], ['har', 1.2, 2.2, 'run'], ['gou', 1.3, 2.2, 'run']],
  hls: [[0.2, 1.4, 'pai'], [0.3, 1.4, 'ath'], [0.6, 2.0, 'gar'], [1.6, 9, 'har']],
  goldAfter: 1.45,
  cam: [[0, { x: .70, y: .66, dist: 80, el: 60, yaw: 0 }], [1.2, { x: .62, y: .74, dist: 88, el: 60, yaw: 0 }], [2.2, { x: .56, y: .80, dist: 80, el: 56, yaw: 0 }], [8.5, { x: .54, y: .82, dist: 80, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · BİNDİRME', title: 'İÇERİ KAT, DIŞTAN BİNDİR'
});
// ---- Senaryo 3 (Lyon'un yolu): Ara bölge. Abner içeri → orta sahada sayı üstünlüğü; Kondogbia Abner'e çıkınca arkasında Tolisso boş; Nuamah derine.
M.scen.push({
  base: { gre: [.5, .93], nia: [.36, .80], bac: [.62, .80], ath: [.84, .72], abn: [.16, .70], tes: [.54, .66], tol: [.62, .52], mer: [.38, .52],
    nak: [.10, .42], nua: [.90, .42], him: [.50, .36],
    gou: [.46, .62], abd: [.56, .58], har: [.18, .46], nna: [.42, .44], kon: [.58, .44], pai: [.82, .46],
    wea: [.18, .30], ega: [.40, .28], agu: [.60, .28], gar: [.82, .30], dla: [.5, .08] },
  moves: [[0.2, 1.2, 'abn', [.42, .63]], [0.4, 1.2, 'har', [.22, .54]], [1.1, 1.8, 'kon', [.48, .56]], [1.1, 1.8, 'abd', [.60, .66]],
    [1.3, 2.1, 'tol', [.60, .42]], [2.3, 3.2, 'nua', [.84, .18]], [2.4, 3.2, 'gar', [.86, .24]], [2.4, 3.2, 'him', [.48, .22]]],
  ball: [[0, 'bac'], [0.5, 'bac'], [1.25, 'abn'], [1.7, 'abn'], [2.15, 'tol'], [2.5, 'tol'], [3.15, 'nua']],
  bands: [[0, 9, ['har', 'nna', 'kon', 'pai'], 'w', 'OM ORTA SAHASI'], [0, 9, ['abn', 'tes'], 'acc']],
  runs: [['abn', 0.2, 1.2, 'run'], ['tol', 1.3, 2.1, 'run'], ['nua', 2.3, 3.2, 'run'], ['kon', 1.1, 1.8, 'run']],
  hls: [[0.2, 1.8, 'abn'], [1.0, 2.0, 'kon'], [1.3, 9, 'tol'], [2.4, 9, 'nua']],
  goldAfter: 1.25,
  cam: [[0, { x: .44, y: .62, dist: 82, el: 60, yaw: 0 }], [1.2, { x: .52, y: .58, dist: 82, el: 60, yaw: 0 }], [2.2, { x: .62, y: .46, dist: 82, el: 58, yaw: 0 }], [8.5, { x: .66, y: .34, dist: 80, el: 56, yaw: 0 }]],
  kicker: "VARYASYON 3 · LYON'UN YOLU", title: 'BEK İÇERİ, TOLISSO ARAYA'
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'LIGUE 1 · 14. HAFTA · 13 ARALIK 22:45',
  handle: '@demiralpgoals',
  cover: { top: 'OLYMPICO', sub: 'LIGUE 1 · 14. HAFTA' },
  table: { kicker: 'LIGUE 1', head: 'PUAN DURUMU · 13 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6],
    rows: [{ pos: 2, side: 'a', name: 'Marsilya', pts: 24 }, { pos: 4, side: 'h', name: 'Lyon', pts: 23 }],
    note: 'PSG 32 puanla lider. Marsilya, Paris FC ile 24 puanda; Lyon ve Monaco 23 puanda (Maxifoot).' },
  stats: [
    { big: '7/8', kick: 'MARSİLYA · SON 8 LİG MAÇI', line: 'Marsilya son 8 lig maçının 7’sini kazandı; deplasmanda üst üste 4 galibiyet.', src: 'Kaynak: Foot Marseille, Le Méridional', side: 'a' },
    { big: '8', kick: 'LYON · EKSİK OYUNCU', line: 'Vicens, Openda ve Šulc dahil 8 oyuncudan yoksun.', src: 'Kaynak: Foot Marseille, Le Méridional', side: 'h' },
    { big: '4/4', kick: 'LYON · SON 3 LİG MAÇINDA YENEN GOL', line: 'Monaco ve Troyes maçlarında yenen 4 golün 4’ü de kanattan gelen ortadan.', src: 'Kaynak: Maxifoot maç raporları', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "MUHTEMEL 11'LER", head: '4-3-3 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'him', lab: 'OPENDA YOK', ly: -74, lx: 0 }, { pid: 'mer', lab: 'ŠULC, MORTON YOK', ly: 74, lx: -60 }, { pid: 'kon', lab: 'HØJBJERG ŞÜPHELİ', ly: -70, lx: 120 }, { pid: 'gar', lab: 'EMERSON YOK', ly: 74, lx: -40 }],
    note: "Muhtemel 11'ler (Foot Marseille, Le Méridional, Flashscore, L'Équipe çoğunluğu); resmî 11 maç saatinde. OM'de Kondogbia yerine Højbjerg, Lyon'da Himbert yerine Boudache oynayabilir.",
    // maç içi: topu Lyon tutar; Abner içeri (Tessmann'ın yanına), arkada Bacher–Niakhaté–Athekame üçlüsü, iki kanat genişlikte. OM 4-4-2 orta blok, Gouiri–Abdelli ilk pasa.
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'TOP LYON’DA, ALAN MARSİLYA’DA', camY: .56, dist: 118, el: 56,
      pos: {
        gre: [.5, .93], nia: [.36, .80], bac: [.62, .80], ath: [.84, .74], abn: [.40, .65], tes: [.54, .67], mer: [.36, .50], tol: [.64, .50],
        nak: [.10, .42], nua: [.90, .42], him: [.50, .38],
        dla: [.5, .10], wea: [.18, .30], ega: [.40, .28], agu: [.60, .28], gar: [.82, .30],
        har: [.18, .44], nna: [.42, .42], kon: [.58, .42], pai: [.82, .44], abd: [.46, .58], gou: [.56, .62]
      },
      bands: [[['wea', 'ega', 'agu', 'gar'], 'w', '4-4-2 ORTA BLOK'], [['har', 'nna', 'kon', 'pai'], 'w'], [['nia', 'bac', 'ath'], 'danger', 'ARKADA ÜÇLÜ']],
      measure: { a: ['ega', 'agu'], h: ['nia', 'bac'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -170, ly: -200 },
      draw: [
        { k: 'arrow', a: [.16, .74], b: [.38, .66], c: 'acc', at: .6, d: .35, lab: 'ABNER İÇERİ', lx: -110, ly: 90 },
        { k: 'arrow', a: [.50, .52], b: [.44, .74], c: 'w', at: 1.1, d: .35, dash: true, lab: 'İLK PASA PRES', lx: 200, ly: -60 }
      ]
    }
  },
  verdictHead: 'MARSİLYA KAZANIR',
  altShort: 'Lyon ortaları kapatıp topu tutarsa ve OM’nin geçişlerini keserse skor 1-1’de kalır.'
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'MARSİLYA', head: 'İLK PASA BAS, BOŞ KANADA KOŞ', result: 'BOŞ KANAT',
  freeze: { at: 1.45, lead: 0, beats: 8, pad: 5, focus: ['nna', 'abn', 'har', 'wea'],
    note: "OM ilk pası bozup kontra atmalı (Le Méridional). Abner oyunda orta sahaya kayıyor (Maxifoot); sol bek alanı boş.",
    draw: [
      { k: 'arrow', a: 'gou', b: 'nia', c: 'w', at: 0, d: .35, lab: 'PRES', lx: -90, ly: 40 },
      { k: 'zone', pts: [[.03, .66], [.28, .66], [.28, .90], [.03, .90]], c: 'acc', at: .5, d: .35, lab: 'ABNER’İN BOŞ ALANI', lx: 120, ly: -150 },
      { k: 'arrow', a: 'nna', b: [.14, .80], c: 'acc', bend: .12, at: 1.0, d: .45, dash: true }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'MARSİLYA', head: 'İÇERİ KAT, DIŞTAN BİNDİR', result: 'TEHLİKE',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 5, focus: ['pai', 'ath', 'gar', 'har'],
    note: "Lyon'un son 3 lig maçında yediği 4 golün hepsi kanattan gelen ortadan (Maxifoot). Bindirme Athekame'yi ikiye böler.",
    draw: [
      { k: 'arrow', a: [.84, .62], b: [.70, .68], c: 'w', at: 0, d: .35, lab: 'İÇERİ KAT', lx: -60, ly: -70 },
      { k: 'arrow', a: [.82, .46], b: [.90, .80], c: 'acc', bend: -.1, at: .45, d: .4, lab: 'BİNDİRME', lx: -40, ly: -90 },
      { k: 'circle', a: [.36, .88], r: 6, c: 'danger', at: .95, d: .35, lab: 'ARKA DİREK', lx: 40, ly: -110 },
      { k: 'arrow', a: [.90, .80], b: [.36, .88], c: 'acc', bend: .12, at: 1.3, d: .4, dash: true }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'LYON', head: 'BEK İÇERİ, TOLISSO ARAYA', result: 'BOŞ ADAM',
  freeze: { at: 1.9, lead: 0, beats: 8, pad: 5, focus: ['abn', 'kon', 'tol', 'nua'],
    note: "Vicens geriden oyun kuruyor (Le Méridional). Tolisso 4 asistle Lyon'un en iyisi; Genesio ona adam takibi yapmayacak.",
    draw: [
      { k: 'arrow', a: [.58, .44], b: [.48, .56], c: 'w', at: 0, d: .35, lab: 'KONDOGBIA ÇIKAR', lx: -60, ly: -150 },
      { k: 'circle', a: [.60, .42], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', lx: 150, ly: -60 },
      { k: 'arrow', a: 'abn', b: [.60, .42], c: 'acc', bend: -.08, at: .95, d: .35, dash: true },
      { k: 'arrow', a: [.88, .40], b: [.84, .18], c: 'w', at: 1.3, d: .35, lab: 'NUAMAH DERİNE', lx: -120, ly: 20 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Fransa'da Olympico gecesi: Lyon, Marsilya'yı ağırlıyor.",
  table: "Marsilya yirmi dört puanla ikinci, Lyon bir puan geride dördüncü.",
  stat1: "Marsilya son sekiz lig maçının yedisini kazandı.",
  stat2: "Lyon'da ise sekiz eksik var; Openda ve Šulc yok.",
  stat3: "Ve Lyon'un son maçlarda yediği dört golün dördü de ortadan geldi.",
  shape: "Lyon dört üç üç, Marsilya dört iki üç bir. Ama sahada topu Lyon tutar: sol bek Abner içeri kayar, Tessmann'ın yanına geçer, arkada üç kişi kalır. Marsilya ise dört dört iki orta blokla bekler; Gouiri ve Abdelli ilk pası hedefler.",
  s1: "Birinci yol pres ve geçiş. Marsilya, Lyon'un ilk pasına basar. Abner içeride olduğu için sol bekin yeri boştur. Top kazanılırsa Harit ve Weah o boş kanada koşar.",
  s2: "İkinci yol bindirme. Paixão içeri kat eder, Athekame onu takip eder. Arkasından Garcia bindirir ve orta arka direğe, Harit'e gider. Lyon'un en zayıf olduğu an tam bu.",
  s3: "Lyon'un yolu ise ara bölge. Abner içeri girince orta sahada bir kişi fazla olur. Kondogbia{Kondogbiya} Abner'e çıkarsa arkasında Tolisso boş kalır, döner ve Nuamah çizginin arkasına koşar.",
  verdict: "Benim tahminim iki bir Marsilya. Ama Lyon ortaları kapatıp topu tutarsa, maç bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
