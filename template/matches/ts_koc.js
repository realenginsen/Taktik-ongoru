// Trabzonspor vs Kocaelispor — Trendyol Süper Lig 2026-27, 16. hafta, 21 Dec 2026, 20:00 TSİ, Papara Park (Akyazı), Trabzon. Hakem: Halil Umut Meler
// Puan durumu 20.12 akşamı: BJK 3-0 Rize (Sporx) → GS 39, BJK 35, TS 34, Amed 33, FB 28, Kasımpaşa 28, Kocaeli 27.
// Sources: beIN Sports TR (17.12, 16. hafta programı), Yeni Asır (20.12: TS 2. 34 puan 11-1-3; Kocaeli 27 puan 8-3-4; hakem),
// Ajansspor (20.12: muhtemel 11'ler; TS sakat Batagov, Okay, Salah; cezalı Fabinho; Kocaeli sakat Haidara, Show, Agyei),
// Haber61 (19.12: 11'ler, Reis – İnan, TS iç sahada ligde 7/7, TS son 5: 4G 1M, Kocaeli son 5: 3G 2B),
// Kocaeli TV (19.12 ve 20.12: iki 11; Selçuk İnan sarı kart cezalı, kulübede Volkan Kazak; Tayfur'un cezası bitti),
// Spor41 (20.12: TS 11, sol bekte Mustafa ya da Cabral), A Spor (15.12: Kocaeli 7 maçtır yenilmiyor, 4G 3B),
// Takvim (19.12: puan tablosu, A:Y — TS 32:11, Kocaeli 20:14 → ligin en az gol yiyen iki takımı),
// Cumhuriyet (14.12: Reis — FB 3-1'de kornerden ve ceza sahasında "basit goller"), Milli Gazete (18.12: Kızılyıldız 2-1 TS, öne geçip kaybetti),
// Haberts (20.12: Reis öne geçtikten sonra skoru koruyamamaktan rahatsız), Köroğlu & YSScores (13.12: Kocaeli 2-1 Gençlerbirliği, 4-3-3, Baku 3', Ayé 37').
// NOT: Resmî 11'ler açıklanmadı; 11'ler basın çoğunluğu (4 kaynak). Sol bekte Cabral (3 kaynak) / Mustafa (2). Kocaeli'de Tayfur (3) / Gulliksen (1).
window.M = {
  theme: {
    acc: '#FFC83D', danger: '#FF4F7A',
    h: { code: 'TS', name: 'TRABZONSPOR', col: '#2A6FD6', colD: '#123A78', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#7A1E3A', logo: 'ts',
      tok: ['#8DBBFF', '#2A6FD6', '#15418A'], tokRim: '#FFFFFF', tagBar: '#2A6FD6', run: '#7FB0FF', trail: '#6FA8FF',
      intro: ['#7A1E3A', '#2A6FD6'], introText: '#FFFFFF', card: ['#1E4F9E', '#0B1F45'], glow: '#9CC4FF',
      shirt: '#2A6FD6', shirtD: '#15418A', trim: '#7A1E3A', numCol: '#FFFFFF', numStroke: '#7A1E3A' },
    a: { code: 'KOC', name: 'KOCAELİSPOR', col: '#0E8A3E', colD: '#06381A', ink: '#FFFFFF', textCol: '#4FE08A', stripe: '#111111', logo: 'koc',
      tok: ['#6FE79A', '#0E8A3E', '#06501F'], tokRim: '#111111', tagBar: '#0E8A3E', run: '#6FE79A', trail: '#4FE08A',
      intro: ['#06381A', '#0E8A3E'], introText: '#FFFFFF', card: ['#0E6E33', '#041F0E'], glow: '#9CF5BE',
      shirt: '#0E8A3E', shirtD: '#06501F', trim: '#111111', numCol: '#FFFFFF', numStroke: '#111111' }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'TRABZONSPOR', aSmall: '', aBig: 'KOCAELİSPOR', strip: 'TRENDYOL SÜPER LİG · 16. HAFTA',
    date: '21 ARALIK 2026 · 20:00 TSİ', venue: 'PAPARA PARK · TRABZON' },
  players: {
    ona: ['ONANA', 'h'], pin: ['PINA', 'h'], nwa: ['NWAIWU', 'h'], sav: ['SAVIĆ', 'h'], cab: ['CABRAL', 'h'], fol: ['FOLCARELLI', 'h'],
    ozt: ['OZAN', 'h'], ara: ['ARAL', 'h'], muc: ['MUÇİ', 'h'], svl: ['SAVIOLO', 'h'], onu: ['ONUACHU', 'h'],
    srh: ['SERHAT', 'a'], riv: ['RIVAS', 'a'], mag: ['MAGLICA', 'a'], dij: ['DIJKSTEEL', 'a'], ugk: ['UĞUR KAAN', 'a'], sus: ['SUSOHO', 'a'],
    ber: ['BERKAN', 'a'], tay: ['TAYFUR', 'a'], bak: ['BAKU', 'a'], aye: ['AYÉ', 'a'], sou: ['SOUSA', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'TRABZONSPOR · 4-2-3-1', formA: 'KOCAELİSPOR · 4-3-3',
    kickoff: {
      ona: [.5, .95], pin: [.86, .78], nwa: [.62, .86], sav: [.38, .86], cab: [.14, .78], fol: [.40, .70], ozt: [.60, .70],
      ara: [.18, .58], muc: [.5, .60], svl: [.82, .58], onu: [.5, .52],
      srh: [.5, .05], riv: [.16, .20], mag: [.38, .15], dij: [.62, .15], ugk: [.84, .20], sus: [.5, .28], ber: [.36, .33], tay: [.64, .33],
      bak: [.18, .42], aye: [.5, .46], sou: [.82, .42]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 5 LİG MAÇI', consensus: 'TS 4G 1M · KOCAELİSPOR 3G 2B',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Blok kayması — TS solda yüklenir, Kocaeli'nin 4-5-1'i kayar; Ozan'ın çapraz topuyla Pina sağda yalnız
M.scen.push({
  base: { ona: [.5, .92], nwa: [.40, .64], sav: [.60, .64], fol: [.50, .56], ozt: [.36, .46], cab: [.12, .38], ara: [.20, .28], muc: [.36, .30], svl: [.66, .26], onu: [.50, .20], pin: [.86, .42],
    srh: [.5, .05], riv: [.20, .18], mag: [.40, .15], dij: [.58, .15], ugk: [.78, .18], bak: [.20, .32], ber: [.38, .30], sus: [.50, .26], tay: [.62, .30], sou: [.80, .32], aye: [.48, .44] },
  moves: [[0.2, 1.2, 'riv', [.14, .18]], [0.2, 1.2, 'mag', [.32, .15]], [0.2, 1.2, 'dij', [.46, .15]], [0.2, 1.2, 'ugk', [.62, .17]],
    [0.2, 1.2, 'bak', [.14, .30]], [0.2, 1.2, 'ber', [.26, .30]], [0.2, 1.2, 'sus', [.38, .26]], [0.2, 1.2, 'tay', [.48, .30]], [0.2, 1.2, 'sou', [.64, .32]], [0.3, 1.2, 'aye', [.40, .44]],
    [0.2, 1.0, 'ara', [.14, .24]], [0.2, 1.0, 'cab', [.10, .32]], [0.3, 1.1, 'muc', [.28, .26]],
    [2.3, 3.0, 'pin', [.86, .22]], [2.4, 3.2, 'onu', [.50, .10]], [2.4, 3.2, 'svl', [.62, .09]], [2.4, 3.1, 'ugk', [.74, .19]], [2.5, 3.2, 'dij', [.52, .11]], [2.5, 3.2, 'mag', [.42, .10]]],
  ball: [[0, 'ozt'], [0.35, 'cab'], [1.1, 'cab'], [1.4, 'ozt'], [1.6, 'ozt'], [2.35, 'pin', { h: 4 }], [3.0, 'pin'], [3.4, 'svl', { h: 2.5 }]],
  bands: [[0, 9, ['riv', 'mag', 'dij', 'ugk'], 'danger'], [0, 9, ['bak', 'ber', 'sus', 'tay', 'sou'], 'danger']],
  runs: [['pin', 2.3, 3.0, 'drib'], ['svl', 2.4, 3.2, 'run'], ['onu', 2.4, 3.2, 'run'], ['cab', 0.2, 1.0, 'run']],
  hls: [[0.3, 1.4, 'cab'], [1.2, 2.4, 'ozt'], [1.4, 9, 'pin'], [2.6, 9, 'svl']],
  goldAfter: 1.6,
  cam: [[0, { x: .36, y: .34, dist: 84, el: 62, yaw: 0 }], [1.3, { x: .50, y: .30, dist: 96, el: 62, yaw: 0 }], [2.4, { x: .64, y: .24, dist: 76, el: 56, yaw: 0 }], [8.5, { x: .62, y: .18, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BLOK KAYMASI', title: 'SOLA YÜKLEN, SAĞDAN VUR'
});
// ---- Senaryo 2: Ara bölge — Kocaeli'nin 8'i (Tayfur) Ozan'a basar, Muçi arkasındaki boşlukta; Onuachu iki stoperi çiviler, Saviolo arkaya
M.scen.push({
  base: { ona: [.5, .92], nwa: [.38, .70], sav: [.62, .70], fol: [.44, .58], ozt: [.60, .54], cab: [.10, .40], pin: [.90, .40], ara: [.16, .26], muc: [.50, .36], svl: [.80, .26], onu: [.50, .20],
    srh: [.5, .05], riv: [.18, .18], mag: [.40, .16], dij: [.60, .16], ugk: [.82, .18], bak: [.18, .32], ber: [.38, .34], sus: [.50, .28], tay: [.62, .36], sou: [.82, .34], aye: [.50, .48] },
  moves: [[0.2, 1.0, 'tay', [.60, .48]], [0.5, 1.2, 'muc', [.62, .34]], [0.6, 1.4, 'sus', [.54, .28]], [0.4, 1.0, 'aye', [.46, .54]],
    [1.3, 2.0, 'onu', [.48, .15]], [1.3, 2.0, 'mag', [.44, .14]], [1.3, 2.0, 'dij', [.54, .14]], [1.4, 2.3, 'svl', [.68, .11]], [1.5, 2.3, 'ugk', [.76, .15]], [1.4, 2.2, 'ozt', [.62, .44]]],
  ball: [[0, 'fol'], [0.3, 'ozt'], [1.0, 'ozt'], [1.3, 'muc'], [1.9, 'muc'], [2.4, 'svl', { h: .5 }]],
  bands: [[0, 9, ['ber', 'sus', 'tay'], 'danger', 'ORTA SAHA ÜÇLÜSÜ'], [0, 9, ['riv', 'mag', 'dij', 'ugk'], 'w']],
  runs: [['tay', 0.2, 1.0, 'run'], ['muc', 0.5, 1.2, 'run'], ['svl', 1.4, 2.3, 'run'], ['onu', 1.3, 2.0, 'run']],
  hls: [[0.2, 1.3, 'tay'], [0.3, 1.3, 'ozt'], [0.5, 2.0, 'muc'], [1.4, 9, 'svl'], [1.3, 9, 'onu']],
  goldAfter: 1.3,
  cam: [[0, { x: .56, y: .40, dist: 80, el: 60, yaw: 2 }], [1.2, { x: .56, y: .32, dist: 84, el: 60, yaw: 0 }], [2.0, { x: .56, y: .26, dist: 76, el: 56, yaw: 0 }], [8.5, { x: .56, y: .24, dist: 76, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ARA BÖLGE', title: '8 NUMARA ÇIKAR, MUÇİ GİRER'
});
// ---- Senaryo 3: Kocaeli'nin yolu — geçiş: Berkan topu kazanır, Ayé duvar, Baku Cabral'ın arkasına koşar
M.scen.push({
  base: { ona: [.5, .92], nwa: [.40, .62], sav: [.60, .62], fol: [.50, .52], ozt: [.40, .40], cab: [.12, .30], pin: [.88, .34], ara: [.24, .24], muc: [.42, .27], svl: [.74, .24], onu: [.50, .18],
    srh: [.5, .05], riv: [.20, .16], mag: [.40, .13], dij: [.58, .13], ugk: [.78, .16], bak: [.20, .36], ber: [.38, .31], sus: [.50, .24], tay: [.62, .30], sou: [.78, .34], aye: [.50, .44] },
  moves: [[0.0, 0.3, 'ber', [.40, .33]], [0.6, 2.2, 'bak', [.18, .72]], [2.2, 2.6, 'bak', [.24, .78]], [0.4, 0.9, 'aye', [.46, .50]], [1.5, 2.6, 'aye', [.46, .80]],
    [0.6, 2.4, 'cab', [.16, .60]], [1.1, 2.4, 'nwa', [.40, .76]], [1.1, 2.4, 'sav', [.56, .74]], [0.8, 2.0, 'fol', [.44, .60]], [0.8, 2.0, 'ozt', [.36, .46]],
    [0.8, 2.2, 'sou', [.70, .62]], [2.4, 2.8, 'ona', [.46, .92]]],
  ball: [[0, 'muc'], [0.3, 'ber'], [0.6, 'ber'], [0.95, 'aye'], [1.4, 'aye'], [2.1, 'bak', { h: 1 }], [2.5, 'bak']],
  bands: [[0, 9, ['cab', 'ozt', 'muc', 'pin'], 'w'], [0, 9, ['nwa', 'sav'], 'danger']],
  runs: [['bak', 0.6, 2.2, 'run'], ['bak', 2.2, 2.6, 'drib'], ['aye', 1.5, 2.6, 'run'], ['cab', 0.6, 2.4, 'run']],
  hls: [[0, 0.9, 'ber'], [0.7, 1.7, 'aye'], [0.6, 9, 'bak'], [0.6, 2.4, 'cab']],
  goldAfter: 0.9,
  cam: [[0, { x: .40, y: .36, dist: 80, el: 60, yaw: 0 }], [1.0, { x: .32, y: .50, dist: 86, el: 60, yaw: 0 }], [2.0, { x: .28, y: .66, dist: 76, el: 56, yaw: 0 }], [8.5, { x: .32, y: .76, dist: 70, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 3 · KOCAELİ'NİN KAPISI", title: "CABRAL'IN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER LİG · 16. HAFTA · 21 ARALIK 20:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '16. HAFTA' },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · MAÇ ÖNCESİ',
    list: [1, 2, 3, 4, 5, 6, 7],
    rows: [{ pos: 3, side: 'h', name: 'Trabzonspor', pts: 34 }, { pos: 7, side: 'a', name: 'Kocaelispor', pts: 27 }],
    note: "Beşiktaş Pazar günü Rize'yi 3-0 yenip 35 puanla ikinciliğe yükseldi. Trabzonspor bir maç eksiğiyle üçüncü (Takvim, Sporx)." },
  stats: [
    { big: '7/7', kick: 'TS · İÇ SAHADA LİG MAÇI', line: 'Trabzonspor bu sezon evinde 7 lig maçının 7’sini de kazandı.', src: 'Kaynak: Haber61, 19 Aralık', side: 'h' },
    { big: '7', kick: 'KOCAELİSPOR · YENİLMEZLİK SERİSİ', line: 'Kocaelispor ligde 7 maçtır yenilmiyor: 4 galibiyet, 3 beraberlik.', src: 'Kaynak: A Spor, 15 Aralık', side: 'a' },
    { big: '11 · 14', kick: 'LİGİN EN AZ GOL YİYEN İKİ TAKIMI', line: 'Trabzonspor 15 maçta 11, Kocaelispor 14 gol yedi.', src: 'Kaynak: Takvim, puan durumu', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-3-3 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'ara', lab: 'SALAH SAKAT', ly: 74, lx: 40 }, { pid: 'fol', lab: 'FABINHO CEZALI', ly: 70, lx: -60 }, { pid: 'sus', lab: 'İNAN CEZALI', ly: -70, lx: 0 }],
    note: "Muhtemel 11'ler henüz açıklanmadı (basın tahmini). Sol bekte Cabral ya da Mustafa. Selçuk İnan cezalı; Kocaelispor'u kenardan Volkan Kazak yönetecek.",
    // maç içi tahmini yerleşim: TS topa sahip, Folcarelli stoperlerin arasında, bekler kanatta yüksek, Aral–Saviolo içeride; Kocaeli 4-5-1 orta-alçak blok
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'TRABZON TOPLA, KOCAELİ BLOKTA', camY: .42, dist: 112, el: 56,
      pos: {
        ona: [.5, .90], nwa: [.34, .62], fol: [.50, .60], sav: [.66, .62], cab: [.10, .40], pin: [.90, .40], ozt: [.60, .49],
        muc: [.44, .34], ara: [.28, .26], svl: [.72, .26], onu: [.50, .19],
        srh: [.5, .05], riv: [.18, .16], mag: [.40, .14], dij: [.60, .14], ugk: [.82, .16],
        bak: [.18, .30], ber: [.38, .30], sus: [.50, .24], tay: [.62, .30], sou: [.82, .30], aye: [.44, .44]
      },
      bands: [[['nwa', 'fol', 'sav'], 'w', 'ÜÇLÜ KURULUM'], [['riv', 'mag', 'dij', 'ugk'], 'danger', '4-5-1'], [['bak', 'ber', 'sus', 'tay', 'sou'], 'danger']],
      measure: { a: ['mag', 'dij'], h: ['nwa', 'sav'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -200, ly: 380 },
      draw: [
        { k: 'arrow', a: [.12, .52], b: [.10, .42], c: 'acc', at: .6, d: .3, lab: 'BEK KANATTA', lx: 90, ly: 120 },
        { k: 'arrow', a: [.20, .28], b: [.28, .26], c: 'acc', at: 1.0, d: .3, lab: 'İÇERİ KAYAR', lx: -100, ly: -60 }
      ]
    }
  },
  verdictHead: 'TRABZONSPOR KAZANIR',
  altShort: "Kocaelispor geçişte erken bulur ve Trabzonspor öndeyken yine gevşerse, maç 1-1 biter."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'TRABZONSPOR', head: 'SOLA YÜKLEN, SAĞDAN VUR', result: 'BOŞ KANAT',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['cab', 'ozt', 'pin', 'ugk'],
    note: "Kocaelispor 4-3-3 oynuyor (YSScores); savunmada kanatlar geri iner. Blok topun kanadına kayınca karşı kanat boşalır.",
    draw: [
      { k: 'arrow', a: [.58, .38], b: [.40, .38], c: 'w', at: 0, d: .4, lab: 'BLOK KAYIYOR', ly: 70 },
      { k: 'zone', pts: [[.74, .16], [.97, .16], [.97, .40], [.74, .40]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', ly: -110 },
      { k: 'arrow', a: 'ozt', b: [.86, .34], c: 'acc', bend: -.15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 0, ly: 70 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'TRABZONSPOR', head: '8 NUMARA ÇIKAR, MUÇİ GİRER', result: 'BOŞ ADAM',
  freeze: { at: 1.25, lead: 0, beats: 8, pad: 6, focus: ['tay', 'ozt', 'muc', 'onu'],
    note: "Kocaelispor'da Susoho tek ön libero; bir sekiz öne basınca arkası boşalır. TS'nin Kızılyıldız golü Muçi'den geldi.",
    draw: [
      { k: 'arrow', a: [.62, .36], b: 'tay', c: 'w', at: 0, d: .35, lab: 'SEKİZ ÇIKAR', lx: 210, ly: -30 },
      { k: 'circle', a: [.62, .35], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', lx: 150, ly: -110 },
      { k: 'arrow', a: 'ozt', b: 'muc', c: 'acc', bend: .1, at: .95, d: .35, dash: true },
      { k: 'arrow', a: [.50, .20], b: [.48, .15], c: 'w', at: 1.3, d: .3, lab: 'ONUACHU ÇİVİLER', lx: -190, ly: 70 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'KOCAELİSPOR', head: "CABRAL'IN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 5, focus: ['ber', 'aye', 'bak', 'cab'],
    note: "TS, Fenerbahçe ve Kızılyıldız'a karşı öne geçip kaybetti (Haberts). Kocaelispor son 4 deplasmanında yenilmedi.",
    draw: [
      { k: 'circle', a: [.16, .64], r: 9, c: 'danger', at: 0, d: .35, lab: "CABRAL'IN ARKASI", lx: 200, ly: 230 },
      { k: 'arrow', a: 'aye', b: [.18, .70], c: 'danger', bend: .08, at: .5, d: .4, dash: true },
      { k: 'arrow', a: 'bak', b: [.18, .72], c: 'w', at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on altıncı hafta: Trabzonspor, Kocaelispor'u ağırlıyor.",
  table: "Trabzonspor otuz dört puanla zirve yarışında. Kocaelispor yirmi yedi puanda, yedi puan geride.",
  stat1: "Trabzonspor bu sezon evinde yedi lig maçının yedisini de kazandı.",
  stat2: "Ama Kocaelispor yedi maçtır yenilmiyor.",
  stat3: "Üstelik bunlar ligin en az gol yiyen iki savunması.",
  shape: "Muhtemel on birler henüz açıklanmadı. Trabzonspor dört iki üç bir; Salah sakat, Fabinho{Fabinyo} cezalı. Kocaelispor dört üç üç, Selçuk İnan cezalı. Sahada Trabzonspor topa sahip olur: Folcarelli{Folkareli} stoperlerin arasına düşer, bekler kanada çıkar, Aral ve Saviolo{Saviyolo} içeri kayar. Kocaelispor dört beş bire yaslanır, Ayé{Aye} yukarıda bekler.",
  s1: "Birinci yol blok kayması. Trabzonspor sol tarafa yüklenir, Kocaelispor'un bütün bloğu o kanada kayar. Karşı kanat boşalır. Ozan'ın çapraz topuyla Pina sağda tek başına kalır, Onuachu{Onuaçu} ve Saviolo{Saviyolo} ceza sahasına girer.",
  s2: "İkinci yol ara bölge. Kocaelispor'un sekiz numarası Ozan'a basmaya çıktığında arkasında boşluk açılır. Muçi o boşlukta topla buluşur. Onuachu{Onuaçu} iki stoperi çiviler, Saviolo{Saviyolo} arkaya koşar.",
  s3: "Kocaelispor'un yolu ise geçiş. Trabzonspor top kaybederse Cabral{Kabral} yukarıda kalır. Berkan topu kazanır, Ayé{Aye} duvar olur, Baku o boşluğa koşar. Trabzonspor son iki maçında öne geçip kaybetti.",
  verdict: "Benim tahminim iki bir Trabzonspor. Ama Kocaelispor geçişte erken bulursa, maç bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
