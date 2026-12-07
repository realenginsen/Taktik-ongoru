// Barcelona vs Manchester City — UEFA Şampiyonlar Ligi 2026-27, lig aşaması 6. hafta, 8 Dec 2026, 23:00 TSİ (21:00 CET), Spotify Camp Nou
// Sources: Sports Mole (form, eksikler, H2H, puan durumu, 11'ler), SI (11'ler, Haaland/Fernández verisi), Madrid-Barcelona.com, RotoWire,
// The False 9, Jornada Perfecta, SOC Blaugrana (muhtemel 11'ler), Jornada Perfecta (Flick basın toplantısı), Premier League News Now (Maresca, Kovačić),
// The Analyst/Opta (süper bilgisayar %, Flick dönemi gol yemediği maçlar, Rodri, Haaland), fcbarcelona.com + uefa.com kadro listesi (forma numaraları),
// UEFA oyuncu istatistiği (Doku)
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#FF7A1A',
    h: { code: 'BAR', name: 'BARCELONA', col: '#A50044', colD: '#4E0020', ink: '#FFFFFF', textCol: '#FF6F9F', stripe: '#EDBB00',
      tok: ['#C8406F', '#A50044', '#5E0027'], tokRim: '#2F7BE0', tagBar: '#004D98', run: '#FF8FB4', trail: '#FF6F9F',
      intro: ['#004D98', '#A50044'], introText: '#FFFFFF', card: ['#1F3E78', '#2A0A18'], glow: '#FF9CC0',
      shirt: '#A50044', shirtD: '#5E0027', stripes: 'rgba(0,77,152,.95)', trim: '#EDBB00', numCol: '#EDBB00', numStroke: null },
    a: { code: 'MCI', name: 'MAN CITY', col: '#6CABDD', colD: '#2E6A9E', ink: '#0B1E3A', textCol: '#8CC8F0', stripe: '#FFFFFF',
      tok: ['#C4E3F8', '#6CABDD', '#3C7DB3'], tokRim: '#0B1E3A', tagBar: '#6CABDD', run: '#9BD0F5', trail: '#8CC8F0',
      intro: ['#3C7DB3', '#6CABDD'], introText: '#0B1E3A', card: ['#2E6A9E', '#0B1E3A'], glow: '#BFE0F7',
      shirt: '#6CABDD', shirtD: '#3C7DB3', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#0B1E3A' }
  },
  hud: { comp: 'ŞAMPİYONLAR LİGİ · 6. HAFTA' },
  intro: { hSmall: '', hBig: 'BARCELONA', aSmall: 'MANCHESTER', aBig: 'CITY', strip: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI · 6. HAFTA',
    date: '8 ARALIK 2026 · 23:00 TSİ', venue: 'SPOTIFY CAMP NOU · BARSELONA' },
  players: {
    jga: ['J. GARCÍA', 'h'], kou: ['KOUNDÉ', 'h'], cub: ['CUBARSÍ', 'h'], eri: ['E. GARCÍA', 'h'], gma: ['G. MARTÍN', 'h'], rod: ['RODRI', 'h'],
    gav: ['GAVI', 'h'], ade: ['ADEYEMI', 'h'], fer: ['FERMÍN', 'h'], gor: ['GORDON', 'h'], rap: ['RAPHINHA', 'h'],
    don: ['DONNARUMMA', 'a'], nun: ['NUNES', 'a'], khu: ['KHUSANOV', 'a'], gue: ['GUÉHI', 'a'], ore: ["O'REILLY", 'a'], and: ['ANDERSON', 'a'],
    bou: ['BOUADDI', 'a'], sem: ['SEMENYO', 'a'], enz: ['E. FERNÁNDEZ', 'a'], dok: ['DOKU', 'a'], haa: ['HAALAND', 'a']
  },
  context: {
    rows: [
      { label: 'ŞL SIRASI', h: 4, a: 8, hw: .5, aw: 1, suffix: '.' },
      { label: "ŞL'DE ATTIĞI GOL", h: 18, a: 14, hw: 1, aw: .78 },
      { label: "ŞL'DE YEDİĞİ GOL", h: 7, a: 9, hw: .78, aw: 1 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Tüm kulvarlarda 8 maçtır kazanıyor; ama bu 8 maçın 7’sinde gol yedi' },
      { side: 'a', title: 'FORM', body: 'Son 7 maçta tek galibiyet; ŞL’de deplasmanda Porto ve Leipzig’i yendi' },
      { side: 'h', title: 'EKSİKLER', body: 'Lamine Yamal, Pedri, De Jong, Espart, Bardghji yok; Christensen şüpheli' },
      { side: 'a', title: 'EKSİKLER', body: 'Kovačić şüpheli (Brentford’da sakatlandı); Semenyo sakatlıktan döndü' }
    ],
    footer: "ŞL'DE 6 MAÇ, 5 BARÇA GALİBİYETİ · CAMP NOU'DA 3'TE 3",
    caption: "Barça 12 puanla 4., City 10 puanla 8. sırada. Rodri yazın ayrıldığı City'ye ilk kez rakip; Haaland ise Barça'yla ilk resmî maçına çıkıyor."
  },
  lineup: {
    formH: 'BARCELONA · 4-2-3-1', formA: 'MAN CITY · 4-2-3-1',
    kickoff: {
      jga: [.5, .95], kou: [.84, .80], cub: [.62, .85], eri: [.38, .85], gma: [.16, .80], rod: [.40, .71], gav: [.60, .71],
      ade: [.82, .60], fer: [.5, .62], gor: [.18, .60], rap: [.5, .53],
      don: [.5, .05], nun: [.16, .20], khu: [.38, .15], gue: [.62, .15], ore: [.84, .20], and: [.40, .30], bou: [.60, .30],
      sem: [.18, .40], enz: [.5, .38], dok: [.82, .40], haa: [.5, .47]
    },
    caption: "Şüpheli: Barça'da sol bek G. Martín ya da Balde, 10 numarada Fermín ya da Olmo. City'de stoperde Khusanov ya da Gvardiol, sağ kanatta Semenyo ya da Ndiaye. 7 kaynağın çoğunluğu."
  },
  cards: [
    { name: 'RAPHINHA', side: 'h', role: 'BARCELONA · FORVET', line: "Sezonda 25 gol. Celta'ya ikinci yarıda iki gol attı.",
      fig: { shirtName: 'RAPHINHA', num: '11', skin: '#B07A55', skinD: '#8A5C3E', hair: '#1A1310', hairL: '#33261D', hairCover: .44, curly: true } },
    { name: 'RODRI', side: 'h', role: 'BARCELONA · ORTA SAHA', line: "ŞL'de 66 maçta yalnızca 9 yenilgi. Eski takımına ilk kez rakip.",
      fig: { shirtName: 'RODRI', num: '16', skin: '#E6BB98', skinD: '#C29573', hair: '#3A2A1E', hairL: '#5A4432', hairCover: .44 } },
    { name: 'HAALAND', side: 'a', role: 'MAN CITY · FORVET', line: "ŞL'de İspanyol takımlarına 12 maçta 11 gol. Barça'yla ilk randevu.",
      fig: { shirtName: 'HAALAND', num: '9', skin: '#F1CDB4', skinD: '#CFA58A', hair: '#D9B86E', hairL: '#F0D89A', hairCover: .5, bun: true } },
    { name: 'DOKU', side: 'a', role: 'MAN CITY · SOL KANAT', line: "ŞL'de 107 dakikada 15 çalım. Hedefi Koundé'nin kanadı.",
      fig: { shirtName: 'DOKU', num: '11', skin: '#5A3A28', skinD: '#3F281B', hair: '#0E0B0A', hairL: '#221A16', hairCover: .36 } }
  ],
  cardsCaption: "Barça'nın kozu Raphinha'nın hareketliliği ve Rodri'nin oyun kurulumu; City'nin umudu Haaland'ın derin koşuları ve Doku'nun bire birleri.",
  scen: [],
  pred: {
    probLabel: 'OPTA SÜPER BİLGİSAYARI · KAZANMA OLASILIĞI',
    probs: [{ label: 'BAR', v: 47.5, side: 'h' }, { label: 'X', v: 22.1, side: null }, { label: 'MCI', v: 30.4, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '3 – 1', text: "Barça ŞL'deki 5 maçın hepsinde en az 2 gol attı; 4 galibiyetini de 3 ve üzeri golle aldı. Raphinha'nın düşmesiyle açılan alanlar City savunmasını dağıtır, Haaland bir gol bulur." },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: "City'nin son 4 Avrupa maçında en az 4 gol çıktı; Barça son 8 maçın 7'sinde gol yedi. Haaland yüksek çizginin arkasını iki kez bulursa puanlar paylaşılır." },
    breakLabel: "KIRILMA NOKTASI: BARÇA'NIN TOP KAYBI SONRASI GEÇİŞ", breakMin: null
  }
};

// ---- Scenario 1: Barça between the lines — Raphinha drops, Guéhi follows him out, Adeyemi attacks the vacated channel (RotoWire key matchup)
M.scen.push({
  base: { rap: [.50, .30], fer: [.46, .40], gav: [.58, .52], rod: [.44, .56], ade: [.84, .34], gor: [.16, .34], kou: [.86, .52], gma: [.14, .52], cub: [.60, .70], eri: [.40, .70], jga: [.5, .94],
    don: [.5, .04], nun: [.14, .18], khu: [.40, .16], gue: [.60, .16], ore: [.84, .18], and: [.42, .32], bou: [.58, .34], sem: [.20, .44], enz: [.50, .46], dok: [.80, .44], haa: [.50, .58] },
  moves: [[0.2, 1.0, 'rap', [.56, .36]], [0.4, 1.2, 'gue', [.57, .29]], [0.5, 1.3, 'bou', [.56, .40]],
    [1.0, 2.0, 'ade', [.64, .13]], [1.1, 2.1, 'ore', [.74, .14]], [1.1, 2.1, 'khu', [.46, .13]], [1.0, 2.2, 'fer', [.42, .20]],
    [2.0, 2.4, 'ade', [.60, .09]], [2.2, 2.6, 'don', [.56, .04]]],
  ball: [[0, 'rod'], [0.6, 'rod'], [1.0, 'rap'], [1.3, 'rap'], [1.9, 'ade'], [2.4, 'ade'], [2.75, [.46, -.005], { h: .4 }]],
  lines: [[0.1, 1.3, ['ore', 'gue', 'khu', 'nun'], 'CITY DÖRTLÜ SAVUNMA']],
  zones: [[0.9, 2.0, [.62, .20, 'acc'], .07, .05, 'BOŞALAN ALAN'], [1.9, 3.0, [.58, .09, 'acc'], .06, .035, 'KALE ÖNÜ']],
  runs: [['rap', 0.2, 1.0, 'run'], ['ade', 1.0, 2.0, 'run'], ['ade', 2.0, 2.4, 'drib'], ['fer', 1.0, 2.2, 'run']],
  hls: [[0.2, 1.4, 'rap'], [0.4, 1.6, 'gue'], [1.0, 9, 'ade']],
  goldAfter: 1.9,
  flashes: [[1.1, 2.0, 'ÇİZGİLER ARASI', 'acc', 'RAPHINHA DÜŞÜYOR'], [2.9, 4.8, 'DERİN KOŞU', 'acc', "ADEYEMI GUÉHI'NİN YERİNDE"]],
  cam: [[0, { x: .54, y: .36, dist: 68, el: 56, yaw: 0 }], [1.4, { x: .58, y: .22, dist: 64, el: 54, yaw: 0 }], [2.5, { x: .54, y: .06, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .52, y: .04, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 1 · ÇİZGİLER ARASI', title: 'RAPHINHA DÜŞER, ADEYEMI DALAR',
  cap: "Raphinha 9 numarada sabit durmuyor. RotoWire'a göre Guéhi ya da Khusanov onu takip ederse Barça'nın hızlı kanatları City savunmasının arkasına koşabilir."
});

// ---- Scenario 2: City transition — Bouaddi wins it off Gavi, Enzo plays it over the high line, Haaland splits Cubarsí and E. García
M.scen.push({
  base: { kou: [.84, .46], gma: [.16, .46], cub: [.60, .58], eri: [.40, .58], rod: [.46, .40], gav: [.60, .34], fer: [.50, .24], ade: [.80, .24], gor: [.20, .24], rap: [.50, .16], jga: [.5, .88],
    enz: [.48, .44], haa: [.52, .54], and: [.40, .30], bou: [.58, .30], sem: [.20, .36], dok: [.80, .36], nun: [.16, .22], khu: [.38, .12], gue: [.62, .12], ore: [.84, .22], don: [.5, .04] },
  moves: [[0.5, 1.0, 'enz', [.48, .47]], [0.6, 1.6, 'rod', [.48, .52]], [0.9, 2.0, 'haa', [.46, .80]], [2.0, 2.4, 'haa', [.47, .84]],
    [1.1, 2.2, 'cub', [.54, .76]], [1.1, 2.2, 'eri', [.40, .76]], [1.8, 2.4, 'jga', [.48, .86]], [1.0, 2.4, 'dok', [.70, .64]], [0.8, 1.8, 'kou', [.78, .62]]],
  ball: [[0, 'gav'], [0.3, 'bou'], [0.6, 'bou'], [0.95, 'enz'], [1.2, 'enz'], [2.0, 'haa'], [2.4, 'haa'], [2.8, [.53, 1.005], { h: .4 }]],
  lines: [[0.0, 1.4, ['gma', 'eri', 'cub', 'kou'], 'BARÇA YÜKSEK ÇİZGİ']],
  zones: [[0.0, 0.9, [.59, .32, 'danger'], .06, .04, 'TOP KAYBI'], [1.2, 2.8, [.47, .76, 'danger'], .07, .06, 'SAVUNMA ARKASI']],
  runs: [['haa', 0.9, 2.0, 'run'], ['haa', 2.0, 2.4, 'drib'], ['dok', 1.0, 2.4, 'run']],
  hls: [[0, 1.0, 'bou'], [0.8, 1.6, 'enz'], [1.0, 9, 'haa']],
  goldAfter: 2.0,
  flashes: [[0.9, 1.8, 'GEÇİŞ', 'danger', 'BOUADDI KAPAR, ENZO ATAR'], [3.0, 4.9, 'ÇİZGİ ARKASI', 'danger', 'HAALAND STOPERLERİN ARASINDA']],
  cam: [[0, { x: .55, y: .40, dist: 66, el: 56, yaw: 0 }], [1.1, { x: .50, y: .64, dist: 68, el: 54, yaw: 0 }], [2.3, { x: .48, y: .78, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .48, y: .82, dist: 62, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · CITY'NİN YOLU", title: 'HAALAND ÇİZGİNİN ARKASINDA',
  cap: "Flick: “City çok hızlı, geçişlere dikkat etmeliyiz.” Barça, Flick döneminde ŞL'deki 31 maçın yalnızca 5'inde gol yemedi (Opta). Yüksek çizginin arkası Haaland'ın alanı."
});

// ---- Scenario 3: City left flank — Doku beats Koundé 1v1, Haaland drags both CBs to the near post, cut-back for Enzo Fernández
M.scen.push({
  base: { dok: [.80, .62], kou: [.82, .70], cub: [.60, .80], eri: [.42, .80], gma: [.18, .76], gav: [.56, .64], rod: [.44, .66], ade: [.76, .52], jga: [.5, .95],
    haa: [.50, .74], enz: [.56, .56], ore: [.86, .48], sem: [.22, .62], bou: [.50, .44], and: [.40, .42], fer: [.50, .50], gor: [.22, .50], rap: [.5, .40],
    nun: [.16, .40], khu: [.38, .28], gue: [.62, .28], don: [.5, .05] },
  moves: [[0.6, 1.9, 'dok', [.80, .89]], [0.7, 1.9, 'kou', [.77, .86]], [1.0, 2.0, 'haa', [.58, .90]], [1.1, 2.1, 'cub', [.58, .87]], [1.1, 2.1, 'eri', [.50, .88]],
    [1.2, 2.4, 'enz', [.50, .83]], [1.3, 2.4, 'gav', [.60, .76]], [0.5, 1.5, 'ade', [.78, .64]], [2.4, 2.8, 'jga', [.52, .95]]],
  ball: [[0, 'ore'], [0.4, 'dok'], [1.9, 'dok'], [2.4, 'enz'], [2.6, 'enz'], [2.95, [.47, 1.005], { h: .4 }]],
  lines: [[0.1, 1.4, ['gma', 'eri', 'cub', 'kou'], 'BARÇA DÖRTLÜ SAVUNMA']],
  zones: [[0.7, 2.0, [.80, .80, 'danger'], .06, .05, 'KOUNDÉ 1E1'], [1.9, 3.1, [.50, .84, 'danger'], .06, .035, 'PENALTI NOKTASI']],
  runs: [['dok', 0.6, 1.9, 'drib'], ['haa', 1.0, 2.0, 'run'], ['enz', 1.2, 2.4, 'run']],
  hls: [[0.3, 2.0, 'dok'], [0.7, 2.0, 'kou'], [1.0, 2.2, 'haa'], [1.9, 9, 'enz']],
  goldAfter: 1.9,
  flashes: [[2.0, 2.9, 'GERİ PAS', 'danger', 'DOKU ÇİZGİYE İNİYOR'], [3.1, 5.0, 'İKİNCİ DALGA', 'danger', 'HAALAND ÇEKER, ENZO GELİR']],
  cam: [[0, { x: .66, y: .76, dist: 70, el: 56, yaw: 4 }], [1.6, { x: .64, y: .84, dist: 64, el: 54, yaw: 4 }], [2.6, { x: .56, y: .88, dist: 62, el: 52, yaw: 0 }], [8.5, { x: .54, y: .90, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · KANAT BİRE BİR', title: 'DOKU İNER, ENZO GELİR',
  cap: "RotoWire'a göre Doku'nun hedefi Koundé. Doku ŞL'de 107 dakikada 15 çalım yaptı (UEFA); Enzo Fernández son 3 maçında 2 gol attı (SI)."
});

// ---- Seslendirme (görünen{okunan}) + kanca
M.hook = { top: "3'TE 3 SÜRER Mİ?", sub: "CITY CAMP NOU'DA HİÇ KAZANAMADI" };
M.vo = {
  intro: "City, Camp{Kemp} Nou'da{Nuda} üçte üç yenildi. Haaland{Haland} bu laneti bozabilir mi?",
  context: "Barça dördüncü, City sekizinci. Barça beş maçta on sekiz gol attı, ama son sekiz maçın yedisinde gol yedi.",
  lineups: "Lamine{Lamin} Yamal ve Pedri yok. Orta sahada Rodri ile Gavi, City'de Anderson ile Bouaddi{Buadi} bekleniyor.",
  cards: "Gözler dört isimde. Raphinha{Rafinya} ve Rodri bir yanda, Haaland{Haland} ve Doku diğer yanda.",
  s1: "İlk senaryo Barça'dan. Raphinha{Rafinya} orta sahaya düşer, Guéhi{Gehi} peşinden gelir ve Adeyemi boşalan alana dalar.",
  s2: "Ama City'nin silahı geçiş. Barça topu kaybeder, Enzo derin pası atar, Haaland{Haland} iki stoperin arasından kaçar.",
  s3: "Üçüncü senaryo sol kanat. Doku, Koundé'yi{Kundeyi} bire birde geçer, çizgiye iner ve Enzo'ya geri pas verir.",
  pred: "Benim tahminim 3-1{üç bir} Barça. Ama Haaland{Haland} çizginin arkasını bulursa 2-2{iki iki} biter. Sen ne diyorsun? Skorunu yorumlara yaz!"
};

// ================= v3 reels kurgusu (engine3.js) =================
M.reel = {
  tag: 'ŞL · 6. HAFTA · 8 ARALIK 23:00',
  cover: { top: 'ŞAMPİYONLAR LİGİ', sub: 'LİG AŞAMASI · 6. HAFTA' },
  table: { kicker: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI', head: 'PUAN DURUMU · 5 MAÇ SONRA', slots: 10,
    rows: [{ pos: 4, side: 'h', name: 'Barcelona', pts: 12 }, { pos: 8, side: 'a', name: 'Man City', pts: 10 }],
    cut: { after: 8, lab: 'İLK 8 DOĞRUDAN SON 16' },
    note: "City; Sporting ve Dortmund'la 10 puanda, averajla 8. sırada. Barça ilk 8'i garantilemeye 4 puan uzakta (Sports Mole)." },
  handle: '@demiralpgoals',
  // ani açılış: Senaryo 2 oynarken iddia, vuruşta donar, Barça çizgisinin arkası ölçülür
  hook: {
    scen: 2, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ["HAALAND'IN", 'BEKLEDİĞİ', 'ALAN BURASI'],
    cam: [[0, { x: .52, y: .56, dist: 60, el: 44, yaw: -14 }], [(6 * 60 / 124), { x: .48, y: .78, dist: 54, el: 44, yaw: -6 }], [(12 * 60 / 124), { x: .48, y: .82, dist: 52, el: 46, yaw: 0 }]],
    focus: ['haa', 'cub', 'eri'],
    draw: [
      { k: 'arrow', a: 'enz', b: [.46, .80], c: 'w', bend: -.12, at: 0, d: .35, dash: true },
      { k: 'circle', a: [.47, .80], r: 8, c: 'danger', at: .4, d: .35, lab: 'STOPERLERİN ARKASI', ly: 90 },
      { k: 'arrow', a: 'haa', b: [.46, .86], c: 'danger', bend: .1, at: .8, d: .35 }
    ]
  },
  stats: [
    { big: '0/3', kick: "MAN CITY · CAMP NOU'DA", line: "City, Barça deplasmanında oynadığı 3 maçın hiçbirini kazanamadı.", src: 'Kaynak: Sports Mole, Opta', side: 'a' },
    { big: '7/8', kick: 'BARCELONA · SON 8 MAÇ', line: "8 maçın hepsini kazandı ama 7'sinde gol yedi.", src: 'Kaynak: RotoWire', side: 'h' }
  ],
  shape: {
    kicker: "MUHTEMEL 11'LER", head: 'İKİ TAKIM DA 4-2-3-1',
    missing: [{ pid: 'ade', lab: 'YAMAL YOK', ly: -78, lx: -10 }, { pid: 'gav', lab: 'PEDRİ YOK', ly: 78, lx: -40 }],
    note: "Belirsiz: Barça'da sol bek G. Martín/Balde, 10 numara Fermín/Olmo; City'de stoper Khusanov/Gvardiol, sağ kanat Semenyo/Ndiaye."
  },
  duel: {
    kicker: 'GOL YARIŞI', head: 'İKİ GOLCÜ, TEK GECE', beats: 9,
    h: { name: 'Raphinha', big: '25', line: 'Bu sezon attığı gol', fig: M.cards[0].fig },
    a: { name: 'Haaland', big: '17', line: 'Bu sezon attığı gol', fig: M.cards[2].fig },
    src: 'Kaynak: Sports Mole'
  },
  verdictHead: 'BARÇA KAZANIR',
  altShort: "City'nin son 4 Avrupa maçında en az 4 gol çıktı. Haaland çizginin arkasını iki kez bulursa 2-2."
};
// senaryo başına donma + telestratör + sonuç damgası
Object.assign(M.scen[0], { side: 'h', kicker2: 'BARÇA', head: 'RAPHINHA DÜŞER, ARKA BOŞALIR', result: 'GOL',
  freeze: { at: 1.2, lead: 0, beats: 8, focus: ['rap', 'gue', 'ade'],
    note: "RotoWire: Guéhi ya da Khusanov, orta sahaya düşen Raphinha'yı takip ederse City savunmasının arkası açılıyor.",
    draw: [
      { k: 'arrow', a: [.60, .16], b: 'gue', c: 'w', at: 0, d: .35, lab: 'TAKİP EDİYOR', lx: 190, ly: 30 },
      { k: 'circle', a: [.62, .19], r: 6, c: 'acc', at: .45, d: .35, lab: 'BOŞ ALAN', ly: -60 },
      { k: 'arrow', a: 'ade', b: [.64, .13], c: 'acc', bend: .18, at: .95, d: .4 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'CITY', head: 'TOP KAYBI, TEK PAS, HAALAND', result: 'GOL',
  freeze: { at: 1.1, lead: 0, beats: 8, focus: ['enz', 'haa'],
    note: "Flick: \"City çok hızlı, geçişlere dikkat etmeliyiz.\" Barça, Flick'le ŞL'deki 31 maçın yalnızca 5'inde gol yemedi (Opta).",
    draw: [
      { k: 'circle', a: [.47, .72], r: 7, c: 'danger', at: 0, d: .35, lab: 'BOŞ ALAN', ly: 95, lx: 230 },
      { k: 'arrow', a: 'enz', b: [.46, .80], c: 'w', bend: -.12, at: .4, d: .4, dash: true },
      { k: 'arrow', a: 'haa', b: [.46, .80], c: 'danger', bend: .1, at: .8, d: .4 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'CITY', head: 'DOKU – KOUNDÉ BİRE BİR', result: 'GOL',
  freeze: { at: .45, lead: 0, beats: 8, focus: ['dok', 'kou', 'haa', 'enz'],
    note: "Doku ŞL'de 107 dakikada 15 çalım yaptı (UEFA). RotoWire'a göre hedefi Koundé'nin kanadı.",
    draw: [
      { k: 'circle', a: 'dok', r: 4, c: 'danger', at: 0, d: .3, lab: '1E1', ly: -64 },
      { k: 'arrow', a: 'dok', b: [.80, .89], c: 'danger', bend: .06, at: .35, d: .35 },
      { k: 'zone', pts: [[.42, .80], [.60, .80], [.60, .88], [.42, .88]], c: 'danger', at: .75, d: .3, lab: 'GERİ PAS ALANI', ly: -80 },
      { k: 'arrow', a: 'haa', b: [.58, .90], c: 'w', bend: -.15, at: 1.1, d: .35, lab: 'STOPERLERİ ÇEKER', lx: -40, ly: 60 }
    ] } });
