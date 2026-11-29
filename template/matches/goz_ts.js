// Göztepe vs Trabzonspor — Trendyol Süper Lig 2026-27, 13. hafta, 30 Nov 2026, 19:00 TSİ, Gürsel Aksel, İzmir
// Sources: Ajansspor, Karar, yirmidort.tv, DHA (Son Mühür/Gazetem İzmir), Sports Mole, Fanatik, Hürriyet, Fotomaç, Mynet, NTV, UEFA squad list, TFF
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#FF4FD8',
    h: { code: 'GÖZ', name: 'GÖZTEPE', col: '#FFC72C', colD: '#9E1020', ink: '#7A0C18', textCol: '#FFD24A', stripe: '#D2122E',
      tok: ['#FFE48A', '#FFC72C', '#B88A10'], tokRim: '#D2122E', tagBar: '#FFC72C', run: '#FFDA60', trail: '#FFD24A',
      intro: ['#D2122E', '#7A0C18'], introText: '#FFD24A', card: ['#B30F26', '#3E060D'], glow: '#FFE38A',
      shirt: '#FFC72C', shirtD: '#C99A12', trim: '#D2122E', numCol: '#D2122E', numStroke: null },
    a: { code: 'TS', name: 'TRABZONSPOR', col: '#2A6FD6', colD: '#123A78', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#7A1E3A',
      tok: ['#8DBBFF', '#2A6FD6', '#15418A'], tokRim: '#FFFFFF', tagBar: '#2A6FD6', run: '#7FB0FF', trail: '#6FA8FF',
      intro: ['#7A1E3A', '#2A6FD6'], introText: '#FFFFFF', card: ['#1E4F9E', '#0B1F45'], glow: '#9CC4FF',
      shirt: '#2A6FD6', shirtD: '#15418A', trim: '#7A1E3A', numCol: '#FFFFFF', numStroke: '#7A1E3A' }
  },
  hud: { comp: 'SÜPER LİG · 13. HAFTA' },
  intro: { hSmall: '', hBig: 'GÖZTEPE', aSmall: '', aBig: 'TRABZONSPOR', strip: 'TRENDYOL SÜPER LİG · 13. HAFTA',
    date: '30 KASIM 2026 · 19:00 TSİ', venue: 'GÜRSEL AKSEL STADYUMU · İZMİR' },
  players: {
    ard: ['ARDA', 'h'], tah: ['TAHA', 'h'], son: ['SONKO', 'h'], bok: ['BOKELE', 'h'], aok: ['ARDA OKAN', 'h'], rha: ['RHALDNEY', 'h'],
    mir: ['MIROSHI', 'h'], ako: ['AKONNOR', 'h'], ant: ['ANTUNES', 'h'], jua: ['JUAN', 'h'], arm: ['ARMSTRONG', 'h'],
    ona: ['ONANA', 'a'], pin: ['PINA', 'a'], nwa: ['NWAIWU', 'a'], svc: ['SAVIĆ', 'a'], esk: ['ESKİHELLAÇ', 'a'], fab: ['FABINHO', 'a'],
    ozt: ['OZAN', 'a'], sal: ['SALAH', 'a'], muc: ['MUÇİ', 'a'], sav: ['SAVIOLO', 'a'], onu: ['ONUACHU', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 10, a: 2, hw: .2, aw: 1, suffix: '.' },
      { label: 'PUAN', h: 18, a: 28, hw: .64, aw: 1 },
      { label: 'YEDİĞİ GOL', h: 19, a: 8, hw: 1, aw: .42 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Deplasmanda 4G 2B 1M; evinde 5 maçta yalnızca 1 galibiyet' },
      { side: 'a', title: 'FORM', body: 'Ligde üst üste 7 galibiyet, 18-3 averaj; ligin en az gol yiyeni' },
      { side: 'h', title: 'EKSİKLER', body: 'Henrique, Furkan Bayır, Sabra yok; Ogün Bayrak şüpheli' },
      { side: 'a', title: 'EKSİKLER', body: 'Okay, Batagov, Aral, Franculino sakat; Savić ve Muçi döndü' }
    ],
    footer: 'LİGDE 33. RANDEVU · TS 14G · 12B · GÖZ 6G',
    caption: "Trabzonspor kazanırsa 2021-22 şampiyonluk sezonundaki 8 maçlık lig serisini yakalayacak. Göztepe gollerini en çok 80-89. dakikalarda buluyor."
  },
  lineup: {
    formH: 'GÖZTEPE · 3-4-1-2', formA: 'TRABZONSPOR · 4-2-3-1',
    kickoff: {
      ard: [.5, .95], tah: [.68, .85], son: [.5, .86], bok: [.32, .85], aok: [.86, .70], rha: [.60, .73], mir: [.40, .73], ako: [.14, .70],
      ant: [.5, .63], jua: [.40, .55], arm: [.60, .55],
      ona: [.5, .05], pin: [.16, .20], nwa: [.38, .15], svc: [.62, .15], esk: [.84, .20], fab: [.40, .29], ozt: [.60, .29],
      sal: [.18, .40], muc: [.5, .38], sav: [.82, .40], onu: [.5, .46]
    },
    caption: "Şüpheli: Göztepe'de Juan'ın yanında Armstrong (3 kaynak) ya da Janderson (DHA), stoperde Sonko/Godoi. Trabzonspor'da Savić'in yanında Nwaiwu ya da Cenk Özkacar."
  },
  cards: [
    { name: 'SALAH', side: 'a', role: 'TRABZONSPOR · SAĞ KANAT', line: "Ligde 9 gol, 3 asist. Akonnor'la eşleşmesi maçın anahtarı.",
      fig: { shirtName: 'SALAH', num: '10', skin: '#A8714E', skinD: '#85553A', hair: '#1A1410', hairL: '#33281F', hairCover: .36, curly: true } },
    { name: 'ONUACHU', side: 'a', role: 'TRABZONSPOR · FORVET', line: 'Ortaların hedefi; Eyüpspor karşısında iki kafa fırsatı buldu.',
      fig: { shirtName: 'ONUACHU', num: '30', skin: '#4A3022', skinD: '#352117', hair: '#0E0C0B', hairL: '#211D1A', hairCover: .30 } },
    { name: 'JUAN', side: 'h', role: 'GÖZTEPE · FORVET', line: "Takımın golcüsü: ligde 7 gol, 2 asist. Başakşehir'e de o attı.",
      fig: { shirtName: 'JUAN', num: '9', skin: '#8A5A3C', skinD: '#6A432C', hair: '#14100D', hairL: '#2A221C', hairCover: .32 } },
    { name: 'ANTUNES', side: 'h', role: 'GÖZTEPE · 10 NUMARA', line: 'Forvetlerin arkasında oyun kurucu; Fabinho ile çizgiler arası düello.',
      fig: { shirtName: 'ANTUNES', num: '8', skin: '#EBC6A8', skinD: '#C99E80', hair: '#3A2A1E', hairL: '#5A4330', hairCover: .38 } }
  ],
  cardsCaption: "Reis: 'Her sakatlık başka bir oyuncu için fırsat.' Henrique'nin yokluğunda Göztepe'nin gol yükü Juan'da, bağlantı Antunes'te.",
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ: TRABZONSPOR FAVORİ', consensus: 'SPORTS MOLE 1-2 · OPTA OLASILIĞI YOK',
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: "Trabzonspor ligin en sağlam savunmasıyla (8 gol) geliyor; Göztepe ise evinde 5 maçta 9 gol yedi. Kilidi Pina–Salah kanadından gelen ortalar açar." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Göztepe gollerini en çok 80-89. dakikalarda buluyor; Fenerbahçe'yi de son dakikalarda duran topla devirdi. Oyun geç saatlere dengede kalırsa puan bölüşülür." },
    breakLabel: 'KIRILMA NOKTASI: SON 15 DAKİKA', breakMin: 78
  }
};

// ---- Scenario 1: TS right flank — Salah cuts inside dragging Akonnor, Pina overlaps, Onuachu pulls to near post, Ozan Tufan arrives late
M.scen.push({
  base: { sal: [.20, .64], pin: [.12, .54], muc: [.40, .64], ozt: [.58, .60], fab: [.36, .55], onu: [.50, .76], sav: [.78, .70], esk: [.84, .46], nwa: [.38, .32], svc: [.62, .32], ona: [.5, .06],
    ako: [.18, .78], bok: [.34, .84], son: [.50, .85], tah: [.66, .84], aok: [.82, .79], rha: [.56, .71], mir: [.42, .70], ant: [.50, .60], jua: [.50, .47], arm: [.64, .50], ard: [.5, .97] },
  moves: [[0.6, 1.6, 'sal', [.30, .74]], [0.7, 1.6, 'ako', [.27, .77]], [0.6, 2.0, 'pin', [.08, .86]], [0.9, 2.1, 'mir', [.37, .70]],
    [1.8, 2.8, 'onu', [.42, .905]], [1.9, 2.8, 'son', [.45, .89]], [1.6, 2.9, 'ozt', [.57, .90]], [1.8, 3.0, 'rha', [.57, .83]], [3.0, 3.4, 'ard', [.46, .97]]],
  ball: [[0, 'sal'], [1.6, 'sal'], [2.05, 'pin'], [2.5, 'pin'], [3.0, 'ozt', { h: 2.0 }], [3.4, [.55, 1.005], { h: .8 }]],
  lines: [[0.2, 1.6, ['ako', 'bok', 'son', 'tah', 'aok'], 'GÖZTEPE BEŞLİ SAVUNMA']],
  zones: [[1.4, 2.8, [.09, .85, 'acc'], .06, .05, 'KANAT ARKASI'], [2.4, 3.8, [.57, .90, 'acc'], .06, .035, 'GEÇ KOŞU']],
  runs: [['sal', 0.6, 1.6, 'drib'], ['pin', 0.6, 2.0, 'run'], ['onu', 1.8, 2.8, 'run'], ['ozt', 1.6, 2.9, 'run']],
  hls: [[0, 1.8, 'sal'], [0.7, 1.8, 'ako'], [1.6, 2.8, 'pin'], [1.8, 2.9, 'onu'], [2.6, 9, 'ozt']],
  goldAfter: 3.0,
  flashes: [[1.7, 2.6, 'BİNDİRME', 'acc', "SALAH AKONNOR'U İÇERİ ÇEKİYOR"], [3.5, 5.3, 'ARKADAN GELEN', 'acc', 'ONUACHU ÇEKER, OZAN VURUR']],
  cam: [[0, { x: .28, y: .66, dist: 70, el: 56, yaw: 4 }], [1.6, { x: .26, y: .76, dist: 62, el: 54, yaw: 4 }], [2.8, { x: .42, y: .84, dist: 56, el: 52, yaw: 0 }], [8.5, { x: .44, y: .84, dist: 62, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 1 · KANAT VE ORTA', title: 'PINA ORTALAR, OZAN GELİR',
  cap: "Trabzonspor, Eyüpspor'u 5. dakikada Pina'nın sağdan ortasında Ozan Tufan'ın kafasıyla yendi. Onuachu stoperleri ön direğe çekince arkadan gelen koşu boş kalıyor."
});

// ---- Scenario 2: Göztepe set piece — corner from the right, Bokele attacks the near post
M.scen.push({
  base: { ant: [.985, .005], jua: [.46, .15], arm: [.56, .17], bok: [.40, .18], son: [.50, .20], tah: [.62, .19], aok: [.72, .30], rha: [.50, .33], mir: [.36, .40], ako: [.20, .44], ard: [.5, .90],
    ona: [.5, .02], nwa: [.43, .085], svc: [.51, .07], onu: [.50, .125], ozt: [.62, .11], fab: [.40, .12], pin: [.30, .10], esk: [.68, .06], muc: [.48, .25], sal: [.30, .50], sav: [.70, .42] },
  moves: [[0.8, 2.0, 'bok', [.585, .065]], [0.9, 2.0, 'ozt', [.63, .095]], [0.8, 2.0, 'jua', [.48, .075]], [0.9, 2.0, 'son', [.52, .10]],
    [0.9, 2.0, 'tah', [.66, .13]], [2.0, 2.6, 'ona', [.56, .02]]],
  ball: [[0, 'ant'], [1.3, 'ant'], [2.1, [.585, .065], { h: 3.0 }], [2.15, 'bok'], [2.55, [.46, -.005], { h: .9 }]],
  zones: [[1.4, 3.6, [.585, .065, 'danger'], .05, .03, 'ÖN DİREK']],
  runs: [['bok', 0.8, 2.0, 'run'], ['jua', 0.8, 2.0, 'run'], ['son', 0.9, 2.0, 'run']],
  hls: [[0, 1.4, 'ant'], [0.8, 9, 'bok'], [0.9, 2.2, 'ozt']],
  goldAfter: 2.15,
  flashes: [[2.7, 4.5, 'DURAN TOP', 'danger', 'ÖN DİREKTE KAFA']],
  cam: [[0, { x: .70, y: .12, dist: 58, el: 54, yaw: 6 }], [1.4, { x: .58, y: .10, dist: 50, el: 54, yaw: 2 }], [2.4, { x: .52, y: .09, dist: 46, el: 52, yaw: 0 }], [8.5, { x: .52, y: .09, dist: 50, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · GÖZTEPE'NİN SİLAHI", title: 'ÖN DİREK KORNERİ',
  cap: "Göztepe, Kadıköy'de 78. dakikada sağdan kullanılan kornerde ön direk kafasıyla kazandı. Henrique yokken o koşuyu stoperler üstlenebilir; Trabzonspor'un tek açığı duran top anları."
});

// ---- Scenario 3: Göztepe transition — Miroshi wins it, Antunes turns between the lines, through ball for Juan behind Savić
M.scen.push({
  base: { nwa: [.38, .36], svc: [.62, .36], pin: [.14, .55], esk: [.86, .55], fab: [.46, .50], ozt: [.56, .58], muc: [.44, .66], sal: [.22, .70], sav: [.78, .70], onu: [.50, .76], ona: [.5, .08],
    ard: [.5, .95], bok: [.34, .82], son: [.50, .84], tah: [.66, .82], ako: [.18, .76], aok: [.82, .76], rha: [.58, .68], mir: [.50, .62], ant: [.46, .50], jua: [.58, .42], arm: [.34, .44] },
  moves: [[0.3, 0.9, 'mir', [.55, .595]], [0.6, 1.3, 'ant', [.50, .45]], [1.4, 2.0, 'ant', [.50, .39]], [1.0, 2.0, 'fab', [.47, .43]],
    [1.6, 2.7, 'jua', [.64, .20]], [1.8, 2.8, 'svc', [.60, .245]], [1.9, 2.8, 'nwa', [.48, .23]], [2.7, 3.1, 'jua', [.60, .14]], [2.6, 3.1, 'ona', [.54, .10]],
    [1.4, 2.8, 'arm', [.40, .24]]],
  ball: [[0, 'ozt'], [0.6, 'ozt'], [0.9, 'mir'], [1.4, 'ant'], [2.0, 'ant'], [2.7, 'jua'], [3.1, 'jua'], [3.5, [.45, -.005], { h: .6 }]],
  lines: [[0.0, 1.6, ['nwa', 'svc'], 'TS STOPERLERİ ÖNDE']],
  zones: [[0.9, 2.0, [.50, .44, 'danger'], .08, .04, 'ÇİZGİLER ARASI'], [2.0, 3.2, [.64, .21, 'danger'], .07, .05, 'SAVUNMA ARKASI']],
  runs: [['ant', 1.4, 2.0, 'drib'], ['jua', 1.6, 2.7, 'run'], ['jua', 2.7, 3.1, 'drib'], ['arm', 1.4, 2.8, 'run']],
  hls: [[0.3, 1.2, 'mir'], [1.0, 2.2, 'ant'], [1.6, 9, 'jua'], [1.8, 2.8, 'svc']],
  goldAfter: 2.7,
  flashes: [[1.1, 2.0, 'TOP KAZANIMI', 'danger', 'MIROSHI → ANTUNES'], [3.4, 5.2, 'DERİNE PAS', 'danger', "JUAN SAVIĆ'İN ARKASINDA"]],
  cam: [[0, { x: .50, y: .56, dist: 66, el: 56, yaw: 0 }], [1.4, { x: .52, y: .42, dist: 62, el: 54, yaw: 0 }], [2.6, { x: .56, y: .24, dist: 58, el: 52, yaw: 0 }], [8.5, { x: .54, y: .20, dist: 62, el: 52, yaw: 0 }]],
  kicker: "SENARYO 3 · GÖZTEPE'NİN YOLU", title: 'GEÇİŞTE ANTUNES → JUAN',
  cap: "Göztepe 18 puanının 14'ünü deplasmanda topladı: alan bulunca tehlikeli bir geçiş takımı. Trabzonspor bekleri yükselince Antunes'ün dönüşü ve Juan'ın derin koşusu tek fırsat."
});
