// Fenerbahçe vs Trabzonspor — Trendyol Süper Lig 2026-27, 15. hafta, 13 Dec 2026, 19:00 TSİ, Chobani Stadyumu (Şükrü Saracoğlu), Kadıköy
// Sources: Taka61 (12.12, TS muhtemel 11, hakem, Reis'le 9 galibiyet), Dokuz Eylül/Ajanslar (12.12, iki 11, sezon/iç saha/deplasman istatistikleri,
// son 5 maç, H2H, Belözoğlu cezalı, Asensio–Oosterwolde yok), 12punto (12.12, 11'ler, Salah sol uyluk gerilmesi, Greenwood 9 / Muriqi 7 gol,
// FB son 5 resmî maçta TS'yi yendi), Türkiye Gazetesi/TRT Spor (11.12, FB 11), Karar (11.12, iki 11; Salah yoksa Melih–Fabinho–Ozan üçlüsü),
// Fotomaç & NTV Spor (12.12, TS kamp kadrosu: Salah listede; Dju, Batagov, Okay yok), Politikam (14. hafta puan durumu),
// Haberkenti (LASK 2-2 FB golleri: Brown'ın soldan getirdiği toplar; TS 2-0 Jablonec), Politikam (İBFK 2-2 FB: Oğuz'un ortası, Nene),
// Daily Sabah (TS 4-0 GS: Salah'ın uzaklaştırılan topla arkaya koşusu), Fanatik EN (TS 3-0 Çorum: sağ kanattan rahat çıkış), beIN (Reis: 8 maçtır gol yemedik)
// NOT: Muhtemel 11'ler resmî değil; Salah'ın durumu maç günü netleşecek. Salah oynamazsa Melih Kabasakal girer, Muçi–Saviolo kanatlara geçer (Karar).
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#FF4FD8',
    h: { code: 'FB', name: 'FENERBAHÇE', col: '#FFE600', colD: '#0F1B4C', ink: '#0F1B4C', textCol: '#FFE600', stripe: '#0F1B4C', logo: 'fb',
      tok: ['#FFF6A0', '#FFE600', '#C9B400'], tokRim: '#0F1B4C', tagBar: '#FFE600', run: '#FFF06A', trail: '#FFE600',
      intro: ['#0F1B4C', '#1C2E78'], introText: '#FFE600', card: ['#1C2E78', '#0A1030'], glow: '#FFF27A',
      shirt: '#FFE600', shirtD: '#B8A500', stripes: 'rgba(15,27,76,.95)', trim: '#0F1B4C', numCol: '#FFFFFF', numStroke: '#0F1B4C' },
    a: { code: 'TS', name: 'TRABZONSPOR', col: '#2A6FD6', colD: '#123A78', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#7A1E3A', logo: 'ts',
      tok: ['#8DBBFF', '#2A6FD6', '#15418A'], tokRim: '#FFFFFF', tagBar: '#2A6FD6', run: '#7FB0FF', trail: '#6FA8FF',
      intro: ['#7A1E3A', '#2A6FD6'], introText: '#FFFFFF', card: ['#1E4F9E', '#0B1F45'], glow: '#9CC4FF',
      shirt: '#2A6FD6', shirtD: '#15418A', trim: '#7A1E3A', numCol: '#FFFFFF', numStroke: '#7A1E3A' }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 15. HAFTA' },
  intro: { hSmall: '', hBig: 'FENERBAHÇE', aSmall: '', aBig: 'TRABZONSPOR', strip: 'TRENDYOL SÜPER LİG · 15. HAFTA',
    date: '13 ARALIK 2026 · 19:00 TSİ', venue: 'CHOBANI STADYUMU · KADIKÖY' },
  players: {
    ede: ['EDERSON', 'h'], sem: ['SEMEDO', 'h'], skr: ['ŠKRINIAR', 'h'], ake: ['AKÉ', 'h'], bro: ['BROWN', 'h'], kan: ['KANTÉ', 'h'],
    ism: ['İSMAİL', 'h'], irf: ['İRFAN CAN', 'h'], gre: ['GREENWOOD', 'h'], ogu: ['OĞUZ', 'h'], mur: ['MURIQI', 'h'],
    ona: ['ONANA', 'a'], pin: ['PINA', 'a'], nwa: ['NWAIWU', 'a'], sav: ['SAVIĆ', 'a'], cab: ['CABRAL', 'a'], fab: ['FABINHO', 'a'],
    ozt: ['OZAN', 'a'], sal: ['SALAH', 'a'], muc: ['MUÇİ', 'a'], svl: ['SAVIOLO', 'a'], onu: ['ONUACHU', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'FENERBAHÇE · 4-3-3', formA: 'TRABZONSPOR · 4-2-3-1',
    kickoff: {
      ede: [.5, .95], sem: [.86, .78], skr: [.62, .86], ake: [.38, .86], bro: [.14, .78], kan: [.5, .72], ism: [.64, .64], irf: [.36, .62],
      gre: [.84, .54], ogu: [.16, .54], mur: [.5, .52],
      ona: [.5, .05], pin: [.14, .20], nwa: [.38, .15], sav: [.62, .15], cab: [.86, .20], fab: [.40, .30], ozt: [.60, .30],
      sal: [.18, .40], muc: [.5, .38], svl: [.82, .40], onu: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 5 LİG MAÇI', consensus: 'TS 5G (9-0) · FB 2G 2B 1M (13-6)',
    main: { tag: 'ANA SENARYO', score: '1 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Sol kanatta bindirme — Oğuz içeri, Pina takip eder; Brown dış koridordan çizgiye, Muriqi ön direk, Greenwood arka direk
M.scen.push({
  base: { ede: [.5, .90], skr: [.62, .64], ake: [.38, .64], kan: [.5, .56], ism: [.60, .44], irf: [.36, .42], bro: [.12, .50], ogu: [.20, .34], gre: [.70, .32], mur: [.5, .26], sem: [.86, .46],
    ona: [.5, .05], pin: [.22, .22], nwa: [.42, .17], sav: [.56, .17], cab: [.74, .19], fab: [.40, .30], ozt: [.56, .30], muc: [.28, .32], svl: [.74, .32], onu: [.5, .46], sal: [.22, .48] },
  moves: [[0.2, 1.0, 'ogu', [.30, .26]], [0.3, 1.1, 'pin', [.30, .21]], [0.3, 1.1, 'muc', [.34, .30]], [0.3, 1.3, 'bro', [.10, .21]],
    [1.45, 2.0, 'bro', [.10, .12]], [1.4, 2.2, 'mur', [.42, .09]], [1.4, 2.2, 'nwa', [.40, .11]], [1.4, 2.2, 'sav', [.50, .10]],
    [1.4, 2.4, 'gre', [.64, .08]], [1.7, 2.5, 'cab', [.70, .12]], [1.4, 2.4, 'ism', [.52, .22]], [1.2, 2.0, 'fab', [.44, .24]]],
  ball: [[0, 'irf'], [0.3, 'ogu'], [1.15, 'ogu'], [1.45, 'bro'], [2.0, 'bro'], [2.45, 'gre', { h: 3 }], [2.6, 'gre'], [2.85, [.54, -.005], { h: .6 }]],
  bands: [[0, 9, ['pin', 'nwa', 'sav', 'cab'], 'danger', 'TS DÖRTLÜSÜ'], [0, 9, ['muc', 'fab', 'ozt', 'svl'], 'w']],
  runs: [['bro', 0.3, 1.3, 'run'], ['bro', 1.45, 2.0, 'drib'], ['ogu', 0.2, 1.0, 'drib'], ['mur', 1.4, 2.2, 'run'], ['gre', 1.4, 2.4, 'run']],
  hls: [[0.2, 1.3, 'ogu'], [0.3, 1.4, 'pin'], [0.3, 9, 'bro'], [1.6, 9, 'gre']],
  goldAfter: 1.45,
  cam: [[0, { x: .30, y: .34, dist: 80, el: 60, yaw: 0 }], [1.3, { x: .38, y: .24, dist: 92, el: 60, yaw: 0 }], [2.2, { x: .44, y: .16, dist: 80, el: 56, yaw: 0 }], [8.5, { x: .46, y: .14, dist: 78, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BİNDİRME', title: 'OĞUZ İÇERİ, BROWN DIŞARI'
});
// ---- Senaryo 2: Ara bölge — İrfan Can geriye gelir, Fabinho takip eder; Greenwood sağdan içeri kat eder, Semedo Cabral'ı çiviler
M.scen.push({
  base: { ede: [.5, .90], skr: [.64, .64], ake: [.36, .64], kan: [.5, .56], ism: [.60, .46], irf: [.42, .40], gre: [.82, .34], sem: [.88, .50], bro: [.12, .46], ogu: [.20, .30], mur: [.5, .24],
    ona: [.5, .05], pin: [.22, .20], nwa: [.42, .17], sav: [.58, .17], cab: [.76, .20], fab: [.46, .30], ozt: [.60, .30], muc: [.30, .32], svl: [.78, .32], onu: [.5, .46], sal: [.22, .48] },
  moves: [[0.2, 0.9, 'irf', [.44, .48]], [0.3, 1.0, 'fab', [.46, .40]], [0.4, 1.0, 'sem', [.90, .30]], [0.5, 1.1, 'cab', [.80, .23]],
    [0.6, 1.3, 'gre', [.60, .29]], [0.6, 1.2, 'ozt', [.66, .30]], [1.4, 2.0, 'gre', [.56, .19]], [1.5, 2.0, 'sav', [.55, .15]], [1.5, 2.1, 'mur', [.44, .12]], [1.5, 2.1, 'nwa', [.44, .14]]],
  ball: [[0, 'kan'], [0.4, 'ism'], [1.0, 'ism'], [1.35, 'gre'], [2.0, 'gre'], [2.3, [.52, -.005], { h: .5 }]],
  bands: [[0, 9, ['fab', 'ozt'], 'danger', 'FABINHO – OZAN'], [0, 9, ['pin', 'nwa', 'sav', 'cab'], 'w']],
  runs: [['irf', 0.2, 0.9, 'run'], ['gre', 0.6, 1.3, 'run'], ['gre', 1.4, 2.0, 'drib'], ['sem', 0.4, 1.0, 'run']],
  hls: [[0.2, 1.2, 'irf'], [0.3, 1.3, 'fab'], [0.4, 1.4, 'ism'], [0.6, 9, 'gre']],
  goldAfter: 1.35,
  cam: [[0, { x: .58, y: .40, dist: 78, el: 60, yaw: 0 }], [1.2, { x: .58, y: .34, dist: 78, el: 60, yaw: 0 }], [2.0, { x: .54, y: .20, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .52, y: .16, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ARA BÖLGE', title: 'FABINHO ÇIKAR, GREENWOOD GİRER'
});
// ---- Senaryo 3: Trabzonspor'un yolu — geçiş: Ozan topu kapar, Muçi taşır, Salah Brown'ın arkasına koşar, Onuachu Aké'yi çiviler
M.scen.push({
  base: { ede: [.5, .90], skr: [.62, .62], ake: [.40, .62], kan: [.5, .52], ism: [.58, .40], irf: [.40, .36], bro: [.12, .30], ogu: [.24, .28], gre: [.70, .30], mur: [.5, .22], sem: [.84, .44],
    ona: [.5, .05], pin: [.22, .20], nwa: [.42, .16], sav: [.56, .16], cab: [.74, .20], fab: [.46, .30], ozt: [.58, .34], muc: [.34, .30], svl: [.74, .32], onu: [.5, .44], sal: [.20, .46] },
  moves: [[0.0, 0.3, 'ozt', [.58, .38]], [0.6, 2.0, 'sal', [.18, .78]], [2.0, 2.4, 'sal', [.26, .84]], [0.7, 1.5, 'muc', [.36, .52]],
    [0.8, 2.0, 'onu', [.46, .76]], [0.8, 2.0, 'ake', [.44, .77]], [0.8, 2.0, 'skr', [.56, .76]], [0.6, 2.3, 'bro', [.15, .58]],
    [0.6, 1.5, 'kan', [.42, .50]], [0.8, 2.0, 'svl', [.70, .62]], [2.4, 2.7, 'ede', [.48, .92]]],
  ball: [[0, 'ism'], [0.3, 'ozt'], [0.55, 'ozt'], [0.8, 'muc'], [1.55, 'muc'], [2.0, 'sal', { h: 1 }], [2.4, 'sal'], [2.7, [.47, 1.005], { h: .5 }]],
  bands: [[0, 9, ['bro', 'ogu', 'irf', 'ism'], 'w', 'FB ÖNDE'], [0, 9, ['skr', 'ake'], 'danger']],
  runs: [['sal', 0.6, 2.0, 'run'], ['sal', 2.0, 2.4, 'drib'], ['muc', 0.7, 1.5, 'drib'], ['onu', 0.8, 2.0, 'run'], ['bro', 0.6, 2.3, 'run']],
  hls: [[0, 0.8, 'ozt'], [0.7, 1.7, 'muc'], [0.6, 9, 'sal'], [0.6, 2.3, 'bro']],
  goldAfter: 0.8,
  cam: [[0, { x: .44, y: .40, dist: 80, el: 60, yaw: 0 }], [1.0, { x: .34, y: .56, dist: 86, el: 60, yaw: 0 }], [2.0, { x: .30, y: .72, dist: 74, el: 56, yaw: 0 }], [8.5, { x: .34, y: .82, dist: 70, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 3 · TS'NİN KAPISI", title: "BROWN'IN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER LİG · 15. HAFTA · 13 ARALIK 19:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '15. HAFTA · DERBİ' },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 14 HAFTA SONRA',
    list: [1, 2, 3, 4, 5],
    rows: [{ pos: 2, side: 'a', name: 'Trabzonspor', pts: 34 }, { pos: 5, side: 'h', name: 'Fenerbahçe', pts: 24 }],
    note: "Trabzonspor liderin 1 puan gerisinde; Fenerbahçe 10 puan geride (Politikam, 14. hafta tablosu)." },
  stats: [
    { big: '9/9', kick: 'REIS DÖNEMİ · LİG MAÇLARI', line: 'Reis geldiğinden beri ligde 9 maçta 9 galibiyet: 22 attı, 3 yedi.', src: 'Kaynak: Dokuz Eylül (Ajanslar), 12 Aralık', side: 'a' },
    { big: '3,33', kick: 'FB · İÇ SAHADA MAÇ BAŞI GOL', line: "Ligin en golcüsü Fenerbahçe: 36 gol; Kadıköy'de 6 maçta 20 gol.", src: 'Kaynak: Dokuz Eylül (Ajanslar), 12punto', side: 'h' },
    { big: '5', kick: 'FB · TS İLE SON 5 RESMÎ MAÇ', line: "Fenerbahçe, Trabzonspor'la son 5 resmî maçın hepsini kazandı.", src: 'Kaynak: 12punto, Dokuz Eylül', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-3-3 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'sal', lab: 'SALAH ŞÜPHELİ', ly: -74, lx: 0 }, { pid: 'irf', lab: 'ASENSIO YOK', ly: 84, lx: 40 }],
    note: "Muhtemel 11'ler henüz açıklanmadı (basın tahmini). Salah sol uyluk gerilmesiyle şüpheli; oynamazsa Melih girer, Muçi ve Saviolo kanada geçer. Belözoğlu cezalı, kulübede yok.",
    // maç içi tahmini yerleşim: FB topa sahip, bekler kanatta yüksek, Greenwood–Oğuz iç koridorda; TS 4-4-1-1 orta-alçak blok, Salah yukarıda bekler
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'FENER TOPLA, TRABZON GEÇİŞTE', camY: .40, dist: 108, el: 56,
      pos: {
        ede: [.5, .88], skr: [.64, .66], ake: [.36, .66], kan: [.5, .58], sem: [.88, .48], bro: [.12, .50], ism: [.60, .44], irf: [.38, .42],
        gre: [.68, .32], ogu: [.28, .30], mur: [.5, .24],
        ona: [.5, .05], pin: [.30, .18], nwa: [.44, .16], sav: [.56, .16], cab: [.70, .18], muc: [.30, .30], fab: [.46, .28], ozt: [.60, .29], svl: [.76, .30],
        onu: [.52, .44], sal: [.20, .50]
      },
      bands: [[['cab', 'sav', 'nwa', 'pin'], 'danger'], [['muc', 'fab', 'ozt', 'svl'], 'danger'], [['skr', 'kan', 'ake'], 'w']],
      measure: { a: ['nwa', 'sav'], h: ['skr', 'ake'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -210, ly: 420 },
      draw: [
        { k: 'arrow', a: [.86, .62], b: [.88, .50], c: 'acc', at: .6, d: .3, lab: 'BEKLER YÜKSEKTE', lx: -150, ly: -60 },
        { k: 'arrow', a: [.20, .42], b: [.20, .50], c: 'danger', at: 1.0, d: .3, lab: 'SALAH YUKARIDA', lx: -20, ly: 280 }
      ]
    }
  },
  verdictHead: 'PUANLAR PAYLAŞILIR',
  altShort: "Salah oynar ve Brown'ın arkası açık kalırsa, Trabzonspor'un geçişleri skoru 1-2'ye taşır."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'FENERBAHÇE', head: 'OĞUZ İÇERİ, BROWN DIŞARI', result: 'ARKA DİREK BOŞ',
  freeze: { at: 1.4, lead: 0, beats: 8, pad: 5, focus: ['ogu', 'pin', 'bro', 'gre'],
    note: "LASK'ta iki gol de Brown'ın soldan getirdiği toplardan geldi; Başakşehir'de 2-2'yi Oğuz'un ortası getirdi (Haberkenti, Politikam).",
    draw: [
      { k: 'arrow', a: [.20, .34], b: [.30, .26], c: 'w', at: 0, d: .35, lab: 'PINA TAKİP EDER', lx: 170, ly: 180 },
      { k: 'circle', a: [.10, .20], r: 7, c: 'acc', at: .5, d: .35, lab: 'BOŞ KORİDOR', lx: 60, ly: -40 },
      { k: 'arrow', a: 'mur', b: [.42, .09], c: 'w', at: .9, d: .35 },
      { k: 'zone', pts: [[.58, .03], [.76, .03], [.76, .14], [.58, .14]], c: 'acc', at: 1.2, d: .35, lab: 'ARKA DİREK', ly: 110 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'FENERBAHÇE', head: 'FABINHO ÇIKAR, GREENWOOD GİRER', result: 'BOŞ ADAM',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['irf', 'fab', 'gre', 'ism'],
    note: "Greenwood 9 lig golüyle Fenerbahçe'nin golcüsü (12punto). TS'nin ortasında Fabinho–Ozan ikilisi var; biri öne çıkarsa arkası boşalır.",
    draw: [
      { k: 'arrow', a: [.46, .30], b: 'fab', c: 'w', at: 0, d: .35, lab: 'FABINHO ÇIKAR', lx: -110, ly: 40 },
      { k: 'circle', a: [.58, .30], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', lx: 120, ly: -110 },
      { k: 'arrow', a: 'ism', b: 'gre', c: 'acc', bend: .1, at: .9, d: .35, dash: true },
      { k: 'arrow', a: [.88, .46], b: 'sem', c: 'w', at: 1.2, d: .3, lab: 'CABRAL ÇİVİLİ', lx: -120, ly: 120 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'TRABZONSPOR', head: "BROWN'IN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 5, focus: ['muc', 'sal', 'bro', 'onu'],
    note: "TS, GS'yi 4-0 yendiği maçta uzaklaştırılan topla Salah'ın arkaya koşusundan gol buldu (Daily Sabah). FB, LASK'ta iki kez öne geçip 2-2 kaldı.",
    draw: [
      { k: 'circle', a: [.16, .70], r: 9, c: 'danger', at: 0, d: .35, lab: "BROWN'IN ARKASI", lx: 60, ly: 330 },
      { k: 'arrow', a: 'muc', b: [.18, .74], c: 'danger', bend: .08, at: .5, d: .4, dash: true },
      { k: 'arrow', a: 'onu', b: [.46, .76], c: 'w', at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de dev derbi: Fenerbahçe, Trabzonspor'u ağırlıyor.",
  table: "Trabzonspor otuz dört puanla ikinci, liderin bir puan gerisinde. Fenerbahçe yirmi dört puanla beşinci.",
  stat1: "Reis{Rays} geldiğinden beri Trabzonspor ligde dokuzda dokuz yaptı.",
  stat2: "Fenerbahçe ise Kadıköy'de maç başına üçten fazla gol atıyor.",
  stat3: "Ve son beş resmî maçın beşini de Fenerbahçe kazandı.",
  shape: "Muhtemel on birler henüz açıklanmadı. Fenerbahçe dört üç üç, Trabzonspor dört iki üç bir; Salah şüpheli, Asensio yok, Emre Belözoğlu cezalı. Sahada Fenerbahçe topa sahip olur: bekler kanada çıkar, Greenwood{Grinvud} ve Oğuz içeri kayar. Trabzonspor dörtlü blokla geride bekler, Salah ise yukarıda kalır.",
  s1: "Birinci yol sol kanatta bindirme. Oğuz içeri girer, Pina onu takip eder. Brown{Bravn} boşalan koridordan çizgiye iner. Muriqi{Muriçi} stoperleri ön direğe çeker, arka direkte Greenwood{Grinvud} bekler.",
  s2: "İkinci yol ara bölge. İrfan Can geriye gelir, Fabinho{Fabinyo} peşinden çıkar. Arkasında boşluk açılır; Greenwood{Grinvud} sağdan içeri kat eder ve yüzünü kaleye döner.",
  s3: "Trabzonspor'un yolu ise geçiş. Fenerbahçe top kaybederse Brown{Bravn} yukarıda kalır. Muçi topu taşır, Salah o boşluğa koşar; Onuachu{Onuaçu} da Aké'yi{Akeyi} çiviler.",
  verdict: "Benim tahminim bir bir. Ama Salah oynar ve Brown'ın{Bravnın} arkası açık kalırsa, Trabzonspor iki bir kazanır.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
