// Galatasaray vs Corendon Alanyaspor — Trendyol Süper Lig 2026-27, 16. hafta, 19 Dec 2026, 19:00 TSİ, RAMS Park, İstanbul. Hakem: Atilla Karaoğlan.
// Sources: Timeturk (16. hafta programı), Akdeniz Gerçek & Alanya Postası (tarih/saat/stat, Alanya eksikleri: Yusuf Özdemir, İbrahim Kaya sakat;
// Aliti ve Maestro 3 sarı kart), Türkiye Gazetesi 18.12 (hakem; GS ligde 9 maç yenilmez 8G 1B, iç sahada 43 maç yenilmez 35G 8B; Alanya 9 maçtır
// galibiyetsiz 2B 7M, son galibiyet 6. hafta Çorum 1-2), Akşam (AA) 18.12 (GS ligin en çok kafa golü atan takımı: 7; Alanya en çok kafa golü yiyen: 7,
// Eyüp ile; Sallai, Barış Alper ceza sınırında), Sporx 18.12 (Osimhen, Leão sakat), Memurlar.net (15. hafta puan durumu: GS 38, Alanya 13, Samsunspor 13),
// Akdeniz Manşet (Alanya 1-2 Samsunspor ilk 11 ve goller: Sekongo sekme, Bayo savunma arkasına atılan topla; Makouta uzaktan),
// Muhtemel 11 — GS: TRT Spor/Star 17.12, Akşam 17.12, Türkiye Gazetesi 17.12 (Sallai sağ bek, Deniz Gül forvet) çoğunluk; Fotomaç & A Spor 18.12
// (Singo sağ bek, Sallai kanat, Barış Alper forvet) şüpheli olarak yazıldı. beIN Sports 27.11 (Uğur Uçar: "Sistemi değiştirmeye çalışıyoruz").
// Batrakov'un korner kullanımı: önceki GS dosyaları (Samsunspor ve AEK maçlarında kornerinden gol).
// NOT: Alanyaspor'un muhtemel 11'i açıklanmadı; son maç (Samsunspor) 11'i kullanıldı, diziliş (4-2-3-1) tahminimizdir.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FF4FD8',
    h: { code: 'GS', name: 'GALATASARAY', col: '#FDB912', colD: '#A90432', ink: '#7A0322', textCol: '#FFC72E', stripe: '#A90432', logo: 'gs',
      tok: ['#FFE07A', '#FDB912', '#B8820A'], tokRim: '#A90432', tagBar: '#FDB912', run: '#FFD35A', trail: '#FFC72E',
      intro: ['#A90432', '#5E0219'], introText: '#FFC72E', card: ['#A90432', '#3E0110'], glow: '#FFE07A',
      shirt: '#FDB912', shirtD: '#C98A06', trim: '#A90432', numCol: '#A90432', numStroke: null },
    a: { code: 'ALA', name: 'ALANYASPOR', col: '#F47A20', colD: '#0E6B3A', ink: '#FFFFFF', textCol: '#FFA65C', stripe: '#0E6B3A', logo: 'ala',
      tok: ['#FFB27A', '#F47A20', '#B5520F'], tokRim: '#0E6B3A', tagBar: '#F47A20', run: '#FFB07A', trail: '#FFA65C',
      intro: ['#0E6B3A', '#F47A20'], introText: '#FFFFFF', card: ['#E06A12', '#3A1A05'], glow: '#FFC79A',
      shirt: '#F47A20', shirtD: '#B5520F', trim: '#0E6B3A', numCol: '#FFFFFF', numStroke: '#0E6B3A' }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'GALATASARAY', aSmall: 'CORENDON', aBig: 'ALANYASPOR', strip: 'TRENDYOL SÜPER LİG · 16. HAFTA',
    date: '19 ARALIK 2026 · 19:00 TSİ', venue: 'RAMS PARK · İSTANBUL' },
  players: {
    ugu: ['UĞURCAN', 'h'], sal: ['SALLAI', 'h'], san: ['SÁNCHEZ', 'h'], abd: ['ABDÜLKERİM', 'h'], jak: ['JAKOBS', 'h'],
    tor: ['TORREIRA', 'h'], sar: ['SARA', 'h'], yun: ['YUNUS', 'h'], bat: ['BATRAKOV', 'h'], bar: ['BARIŞ ALPER', 'h'], den: ['DENİZ GÜL', 'h'],
    vic: ['VICTOR', 'a'], had: ['HADERGJONAJ', 'a'], bed: ['BEDİRHAN', 'a'], fat: ['FATİH AKSOY', 'a'], ali: ['ALITI', 'a'],
    mae: ['MAESTRO', 'a'], bag: ['BARAN ALİ', 'a'], rua: ['RUAN', 'a'], hag: ['HAGİ', 'a'], ard: ['ARDA', 'a'], hwa: ['HWANG', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'GALATASARAY · 4-2-3-1', formA: 'ALANYASPOR · 4-2-3-1',
    kickoff: {
      ugu: [.5, .95], sal: [.84, .80], san: [.62, .85], abd: [.38, .85], jak: [.16, .80], tor: [.42, .70], sar: [.58, .70],
      yun: [.84, .60], bat: [.5, .62], bar: [.16, .60], den: [.5, .53],
      vic: [.5, .05], had: [.16, .20], bed: [.38, .15], fat: [.62, .15], ali: [.84, .20], mae: [.42, .30], bag: [.58, .30],
      rua: [.18, .40], hag: [.5, .38], ard: [.82, .40], hwa: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'FORM · TÜRKİYE GAZETESİ', consensus: 'GS LİGDE 9 MAÇ YENİLMEZ (8G 1B) · ALANYA 9 MAÇ GALİBİYETSİZ (2B 7M)',
    main: { tag: 'ANA SENARYO', score: '3 – 0', text: '' },
    alt: { tag: 'ALTERNATİF', score: '2 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Bindirme — Yunus içeri, Aliti takip eder; Sallai dışarıdan bindirir, çizgiden geriye kesme, Batrakov ceza sahası içinde
M.scen.push({
  base: { sal: [.86, .40], yun: [.80, .26], sar: [.62, .36], bat: [.44, .26], den: [.52, .17], bar: [.14, .26], tor: [.50, .46], abd: [.42, .56], san: [.64, .56], jak: [.24, .52], ugu: [.5, .84],
    vic: [.5, .03], had: [.22, .12], bed: [.42, .11], fat: [.58, .11], ali: [.80, .14], ard: [.80, .27], bag: [.60, .24], mae: [.44, .24], rua: [.24, .24], hag: [.52, .34], hwa: [.56, .44] },
  moves: [[0.2, 1.0, 'yun', [.70, .20]], [0.3, 1.1, 'ali', [.72, .15]], [0.3, 1.1, 'bag', [.64, .22]], [0.4, 1.6, 'sal', [.92, .14]],
    [1.6, 2.2, 'sal', [.90, .05]], [1.5, 2.3, 'den', [.58, .06]], [1.6, 2.3, 'fat', [.60, .07]], [1.5, 2.3, 'bed', [.50, .07]],
    [1.4, 2.4, 'bat', [.54, .12]], [1.7, 2.4, 'mae', [.46, .16]], [1.6, 2.4, 'ali', [.80, .08]], [2.4, 2.8, 'vic', [.54, .03]]],
  ball: [[0, 'sar'], [0.35, 'yun'], [1.3, 'yun'], [1.6, 'sal'], [2.2, 'sal'], [2.55, 'bat'], [2.75, 'bat'], [3.0, [.53, -.005], { h: .5 }]],
  bands: [[0, 9, ['had', 'bed', 'fat', 'ali'], 'danger', 'ALANYA DÖRTLÜSÜ'], [0, 9, ['rua', 'mae', 'bag', 'ard'], 'w']],
  runs: [['yun', 0.2, 1.0, 'run'], ['sal', 0.4, 1.6, 'run'], ['sal', 1.6, 2.2, 'drib'], ['bat', 1.4, 2.4, 'run'], ['den', 1.5, 2.3, 'run']],
  hls: [[0.2, 1.3, 'yun'], [0.3, 1.5, 'ali'], [0.4, 9, 'sal'], [1.9, 9, 'bat']],
  goldAfter: 1.6,
  cam: [[0, { x: .70, y: .20, dist: 84, el: 62, yaw: 0 }], [1.3, { x: .74, y: .14, dist: 86, el: 60, yaw: 0 }], [2.3, { x: .64, y: .08, dist: 72, el: 56, yaw: 0 }], [8.5, { x: .60, y: .06, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BİNDİRME', title: 'YUNUS İÇERİ, SALLAI DIŞARI'
});
// ---- Senaryo 2: Duran top — Batrakov'un sağdan kornerinde Abdülkerim ön direğe, Sánchez arka bölgede, Barış Alper kaleciyi perdeler
M.scen.push({
  base: { bat: [.985, .01], abd: [.44, .17], san: [.58, .18], bar: [.46, .09], den: [.54, .11], sar: [.66, .22], yun: [.72, .16], tor: [.50, .30], sal: [.80, .38], jak: [.28, .44], ugu: [.5, .82],
    vic: [.5, .02], hag: [.60, .03], had: [.42, .06], bed: [.50, .08], fat: [.58, .08], ali: [.38, .10], mae: [.47, .12], bag: [.56, .13], rua: [.36, .22], ard: [.64, .26], hwa: [.52, .40] },
  moves: [[0.3, 1.2, 'abd', [.58, .07]], [0.4, 1.2, 'san', [.48, .12]], [0.3, 1.0, 'bar', [.50, .04]], [0.5, 1.3, 'den', [.42, .07]],
    [0.6, 1.3, 'fat', [.60, .09]], [0.6, 1.3, 'bed', [.48, .10]], [0.5, 1.2, 'mae', [.46, .13]], [1.2, 1.8, 'sar', [.56, .20]]],
  ball: [[0, 'bat'], [1.0, 'bat'], [1.75, 'abd', { h: 3.5 }], [1.9, 'abd', { h: 2.4 }], [2.25, [.49, -.005], { h: 1.2 }]],
  bands: [[0, 9, ['had', 'bed', 'fat', 'ali', 'mae', 'bag'], 'danger', 'ALAN SAVUNMASI']],
  runs: [['abd', 0.3, 1.2, 'run'], ['san', 0.4, 1.2, 'run'], ['den', 0.5, 1.3, 'run']],
  hls: [[0, 1.0, 'bat'], [0.3, 9, 'abd'], [0.4, 9, 'san'], [0.3, 1.4, 'bar']],
  goldAfter: 1.2,
  cam: [[0, { x: .60, y: .02, dist: 58, el: 66, yaw: 0 }], [1.0, { x: .56, y: .02, dist: 54, el: 64, yaw: 0 }], [2.0, { x: .54, y: .01, dist: 62, el: 56, yaw: 0 }], [8.5, { x: .54, y: .01, dist: 64, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · DURAN TOP', title: 'BATRAKOV KORNERİ, ÖN DİREK'
});
// ---- Senaryo 3: Alanya'nın yolu — top kaybı, Sallai yukarıda; Hagi döner, Arda sağ bekin arkasındaki koridora koşar, Hwang Sánchez'i bağlar
M.scen.push({
  base: { sal: [.90, .24], yun: [.72, .22], bat: [.44, .24], den: [.52, .14], bar: [.14, .26], sar: [.60, .30], tor: [.50, .40], jak: [.26, .52], abd: [.44, .55], san: [.64, .55], ugu: [.5, .82],
    mae: [.60, .27], hag: [.54, .36], hwa: [.56, .46], ard: [.80, .28], rua: [.24, .27], bag: [.46, .22], ali: [.80, .14], had: [.22, .12], bed: [.42, .11], fat: [.58, .11], vic: [.5, .03] },
  moves: [[0.0, 0.3, 'mae', [.60, .29]], [0.3, 0.8, 'hag', [.56, .42]], [0.5, 2.0, 'ard', [.86, .62]], [0.6, 1.6, 'hwa', [.60, .58]], [0.7, 1.6, 'san', [.62, .60]],
    [0.9, 2.2, 'sal', [.86, .44]], [0.6, 1.6, 'tor', [.54, .46]], [2.0, 2.6, 'ard', [.76, .70]], [1.8, 2.6, 'abd', [.56, .66]], [2.3, 2.8, 'ugu', [.54, .86]]],
  ball: [[0, 'sar'], [0.25, 'mae'], [0.45, 'mae'], [0.75, 'hag'], [1.35, 'hag'], [1.95, 'ard', { h: 1.5 }], [2.6, 'ard']],
  bands: [[0, 9, ['jak', 'abd', 'san'], 'w', 'GS ÜÇLÜSÜ']],
  runs: [['ard', 0.5, 2.0, 'run'], ['ard', 2.0, 2.6, 'drib'], ['hwa', 0.6, 1.6, 'run'], ['sal', 0.9, 2.2, 'run']],
  hls: [[0, 0.6, 'mae'], [0.4, 1.6, 'hag'], [0.5, 9, 'ard'], [0.9, 2.4, 'sal']],
  goldAfter: 1.0,
  cam: [[0, { x: .62, y: .34, dist: 80, el: 58, yaw: 0 }], [1.1, { x: .70, y: .46, dist: 84, el: 58, yaw: 0 }], [2.2, { x: .74, y: .62, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .72, y: .66, dist: 70, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · ALANYA'NIN YOLU", title: "SALLAI'NİN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER LİG · 16. HAFTA · 19 ARALIK 19:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '16. HAFTA' },
  hook: {   // RL.hook.keep yok → açılış sahnesi kapalı
    scen: 0, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['YUNUS İÇERİ', 'SALLAI DIŞARI', 'BOŞ KORİDOR'],
    cam: [[0, { x: .70, y: .26, dist: 86, el: 62, yaw: -4 }]],
    focus: ['yun', 'sal', 'ali'], draw: []
  },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 14, 15, 16, 17, 18],
    rows: [{ pos: 1, side: 'h', name: 'Galatasaray', pts: 38 }, { pos: 15, side: 'a', name: 'Alanyaspor', pts: 13 }],
    note: 'Alanyaspor, 16. sıradaki Samsunspor ile aynı puanda (13). İkinci Trabzonspor 34 puan (Memurlar.net).' },
  stats: [
    { big: '43', kick: 'GS · İÇ SAHADA YENİLMEZLİK', line: 'Galatasaray ligde evinde 43 maçtır yenilmiyor: 35 galibiyet, 8 beraberlik.', src: 'Kaynak: Türkiye Gazetesi / Akşam (AA), 18.12.2026', side: 'h' },
    { big: '9', kick: 'ALANYASPOR · GALİBİYETSİZ SERİ', line: 'Alanyaspor ligde son 9 maçta kazanamadı: 2 beraberlik, 7 yenilgi.', src: 'Kaynak: Türkiye Gazetesi, 18.12.2026', side: 'a' },
    { big: '7', kick: 'KAFA GOLÜ · İKİ TARAFTA DA ZİRVE', line: 'GS ligin en çok kafa golü atanı (7), Alanya en çok yiyeni (7).', src: 'Kaynak: Akşam (AA), 18.12.2026', side: 'h' }
  ],
  shape: {
    beats: 32,   // anlatım + yerleşimi izleme payı
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'den', lab: 'OSİMHEN, LEÃO YOK', ly: 74, lx: -150 }, { pid: 'sal', lab: 'CEZA SINIRINDA', ly: 70, lx: -60 }, { pid: 'ali', lab: 'CEZA SINIRINDA', ly: -70, lx: -60 }],
    note: "Muhtemel 11'ler henüz açıklanmadı. GS: basının çoğunluğu; şüpheli: sağ bekte Singo, forvette Barış Alper. Alanya: son maç 11'i, diziliş tahminimiz.",
    // maç içi tahmini yerleşim: GS rakip yarıda; Jakobs geride kalıp Sánchez–Abdülkerim ile üçlü kurar, Torreira önlerinde tek pivot,
    // Sallai sağda en uçta, Yunus ve Batrakov yarım alanlarda; Alanya 4-4-1-1 alçak blok, Hagi–Hwang kontra için önde
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'OYUN ALANYA YARISINDA', camY: .30, dist: 100, el: 60,
      pos: {
        ugu: [.5, .80], jak: [.26, .56], abd: [.46, .59], san: [.66, .56], tor: [.44, .46], sar: [.62, .38],
        sal: [.93, .22], yun: [.70, .19], bat: [.36, .19], bar: [.08, .22], den: [.52, .13],
        vic: [.5, .03], had: [.20, .10], bed: [.40, .09], fat: [.60, .09], ali: [.80, .11],
        rua: [.22, .27], mae: [.44, .27], bag: [.60, .27], ard: [.80, .28], hag: [.52, .36], hwa: [.62, .44]
      },
      bands: [[['jak', 'abd', 'san'], 'w', 'ÜÇLÜ KURULUM'], [['had', 'bed', 'fat', 'ali'], 'danger', '4-4-1-1'], [['rua', 'mae', 'bag', 'ard'], 'danger']],
      measure: { a: ['bed', 'fat'], h: ['jak', 'abd', 'san'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -200, ly: 250 },
      draw: [
        { k: 'arrow', a: [.86, .34], b: [.93, .24], c: 'acc', at: .6, d: .3, lab: 'SALLAI UÇTA', lx: -60, ly: 110 },
        { k: 'arrow', a: [.80, .24], b: [.72, .20], c: 'acc', at: 1.0, d: .3 },
        { k: 'circle', a: 'hwa', r: 5, c: 'danger', at: 1.4, d: .3, lab: 'KONTRA BEKLER', lx: 20, ly: 100 }
      ]
    }
  },
  verdictHead: 'GALATASARAY KAZANIR',
  altShort: "Erken gol gelmez ve Alanya geçişte Sallai'nin arkasını bulursa skor 2-1'e döner."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'GALATASARAY', head: 'YUNUS İÇERİ, SALLAI DIŞARI', result: 'BOŞ KORİDOR',
  freeze: { at: 1.35, lead: 0, beats: 8, pad: 5, focus: ['yun', 'ali', 'sal', 'bat'],
    note: "Sallai kanat oyuncusu olarak sağ bekte; Yunus içeri kayınca Alanya'nın sol beki onu takip ederse çizgi boş kalır.",
    draw: [
      { k: 'arrow', a: [.80, .26], b: [.71, .20], c: 'w', at: 0, d: .35, lab: 'YUNUS İÇERİ', lx: -90, ly: 80 },
      { k: 'zone', pts: [[.84, .03], [.98, .03], [.98, .22], [.84, .22]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KORİDOR', lx: -120, ly: -60 },
      { k: 'arrow', a: 'sal', b: [.91, .10], c: 'acc', bend: .1, at: 1.0, d: .45, dash: true, lab: 'BİNDİRME', lx: -110, ly: 90 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'GALATASARAY', head: 'BATRAKOV KORNERİ, ÖN DİREK', result: 'HAVA TOPU',
  freeze: { at: 1.1, lead: 0, beats: 8, pad: 5, focus: ['bat', 'abd', 'san', 'bar'],
    note: 'GS ligde en çok kafa golü atan takım (7); Alanya en çok kafa golü yiyenlerden (7). Kaynak: Akşam (AA).',
    draw: [
      { k: 'circle', a: [.58, .07], r: 5, c: 'acc', at: 0, d: .35, lab: 'ÖN DİREK', lx: 170, ly: -80 },
      { k: 'arrow', a: 'bat', b: [.58, .07], c: 'acc', bend: -.2, at: .5, d: .45, dash: true },
      { k: 'arrow', a: [.58, .18], b: [.49, .12], c: 'w', at: 1.0, d: .35, lab: 'İKİNCİ TOP', lx: -170, ly: 110 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'ALANYASPOR', head: "SALLAI'NİN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['hag', 'ard', 'sal', 'hwa'],
    note: "Sallai yukarıdayken sağ bekin arkası boş. Sallai 3 sarı kartla ceza sınırında; geri dönüşte sert müdahaleden kaçınabilir (Akşam).",
    draw: [
      { k: 'zone', pts: [[.76, .48], [.98, .48], [.98, .70], [.76, .70]], c: 'danger', at: 0, d: .35, lab: "SALLAI'NİN ARKASI", lx: -150, ly: -150 },
      { k: 'arrow', a: 'hag', b: [.86, .62], c: 'danger', bend: -.12, at: .5, d: .45, dash: true },
      { k: 'arrow', a: 'hwa', b: [.60, .60], c: 'w', at: 1.0, d: .35, lab: 'SÁNCHEZ BAĞLANIR', lx: -150, ly: 80 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on altıncı hafta: lider Galatasaray, Alanyaspor'u ağırlıyor.",
  table: "Galatasaray otuz sekiz puanla zirvede. Alanyaspor on üç puanla düşme hattının hemen üstünde.",
  stat1: "Galatasaray ligde evinde tam kırk üç maçtır yenilmiyor.",
  stat2: "Alanyaspor ise dokuz maçtır kazanamıyor.",
  stat3: "Ligin en çok kafa golü atanı, en çok kafa golü yiyenle karşılaşıyor.",
  shape: "Kâğıt üstünde iki takım da dört iki üç bir. Osimhen{Osimen} ve Leão{Leao} yok, forvette Deniz Gül bekleniyor. Ama sahada Galatasaray rakip yarıya yerleşir: Jakobs{Yakobs} geride kalıp üçlü kurar, Sallai{Salay} sağda en uca çıkar, Yunus içeri kayar. Alanyaspor dört dört bir bire çekilir; Hagi ile Hwang{Hvang} kontra bekler.",
  s1: "Birinci yol bindirme. Yunus içeri girince, Alanya'nın sol beki de onunla gelir. Sallai{Salay} dışarıdan bindirir ve sağ koridor boşalır. Çizgiye inen Sallai{Salay}, geriye kesme pasla Batrakov'u bulur.",
  s2: "İkinci yol duran top. Galatasaray ligde yedi kafa golüyle zirvede, Alanyaspor da tam yedi kafa golü yedi. Batrakov'un kornerinde Abdülkerim ön direğe koşar, Sánchez{Sançez} ikinci topu bekler.",
  s3: "Alanyaspor'un yolu ise geçiş. Top kaybında Sallai{Salay} yukarıda kalırsa sağ bekin arkası boşalır. Hagi döner, Arda o koridora koşar, Hwang{Hvang} da Sánchez'i{Sançezi} bağlar. Üstelik Sallai{Salay} ceza sınırında.",
  verdict: "Benim tahminim üç sıfır Galatasaray. Ama erken gol gelmezse ve Alanya kontradan bulursa, maç iki bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
