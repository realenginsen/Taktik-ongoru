// Beşiktaş vs Galatasaray — Trendyol Süper Lig 2026-27, 13. hafta, 30 Nov 2026, 21:00 TSİ, Tüpraş Stadyumu, İstanbul
// Sources: A Spor, Fotomaç, Ajansspor, Akşam, GZT, Milli Gazete, Sporx/Milliyet, NTV Spor/TRT Spor, Sabah, Yeni Birlik, Hürriyet,
// Başkent (AA), beIN Sports kadro sayfaları, galatasaray.org, sondakika, iscihaber, milliirade
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FF4FD8',
    h: { code: 'BJK', name: 'BEŞİKTAŞ', col: '#1A1A1A', colD: '#000000', ink: '#FFFFFF', textCol: '#FFFFFF', stripe: '#FFFFFF',
      tok: ['#5A5A5A', '#1A1A1A', '#000000'], tokRim: '#FFFFFF', tagBar: '#FFFFFF', run: '#E8E8E8', trail: '#FFFFFF',
      intro: ['#141414', '#2B2B2B'], introText: '#FFFFFF', card: ['#3A3A3A', '#0A0A0A'], glow: '#FFFFFF',
      shirt: '#151515', shirtD: '#000000', stripes: 'rgba(245,245,245,.92)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#111111' },
    a: { code: 'GS', name: 'GALATASARAY', col: '#FDB912', colD: '#A90432', ink: '#7A0322', textCol: '#FFC72E', stripe: '#A90432',
      tok: ['#FFE07A', '#FDB912', '#B8820A'], tokRim: '#A90432', tagBar: '#FDB912', run: '#FFD35A', trail: '#FFC72E',
      intro: ['#A90432', '#5E0219'], introText: '#FFC72E', card: ['#A90432', '#3E0110'], glow: '#FFE07A',
      shirt: '#FDB912', shirtD: '#C98A06', trim: '#A90432', numCol: '#A90432', numStroke: null }
  },
  hud: { comp: 'SÜPER LİG · 13. HAFTA' },
  intro: { hSmall: '', hBig: 'BEŞİKTAŞ', aSmall: '', aBig: 'GALATASARAY', strip: 'TRENDYOL SÜPER LİG · 13. HAFTA · DERBİ',
    date: '30 KASIM 2026 · 21:00 TSİ', venue: 'TÜPRAŞ STADYUMU · İSTANBUL' },
  players: {
    nub: ['NÜBEL', 'h'], mur: ['MURILLO', 'h'], dja: ['DJALÓ', 'h'], emi: ['EMİRHAN', 'h'], rid: ['RIDVAN', 'h'], sal: ['SALİH', 'h'],
    ola: ['OLAITAN', 'h'], kok: ['KÖKÇÜ', 'h'], cer: ['ČERNÝ', 'h'], vla: ['VLAHOVIĆ', 'h'], tro: ['TROSSARD', 'h'],
    ugu: ['UĞURCAN', 'a'], sin: ['SINGO', 'a'], san: ['SÁNCHEZ', 'a'], abd: ['ABDÜLKERİM', 'a'], jak: ['JAKOBS', 'a'],
    tor: ['TORREIRA', 'a'], lem: ['LEMINA', 'a'], yun: ['YUNUS', 'a'], bat: ['BATRAKOV', 'a'], ere: ['EREN', 'a'], bar: ['BARIŞ ALPER', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 3, a: 1, hw: .33, aw: 1, suffix: '.' },
      { label: 'PUAN', h: 25, a: 31, hw: .81, aw: 1 },
      { label: 'ATTIĞI GOL', h: 27, a: 29, hw: .93, aw: 1 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Evinde ligde 6/6, 17-3 averaj; Vlahović 10 maçta 11 gol' },
      { side: 'a', title: 'FORM', body: 'Üst üste 8 resmi galibiyet; son maçta Aston Villa 1-0' },
      { side: 'h', title: 'EKSİKLER', body: 'Stoperde Agbadou/Djaló şüpheli, Emirhan takipte; Can Keleş yok' },
      { side: 'a', title: 'EKSİKLER', body: 'Leão yok, Osimhen yedekte; Buruk cezalı, kulübede Saraloğlu' }
    ],
    footer: '361. DERBİ · GS 129G · 115B · BJK 116G',
    caption: "Galatasaray Tüpraş Stadyumu'ndaki son iki ziyaretini 1-0 kazandı. Hakem Oğuzhan Çakır ilk kez bu derbiyi yönetiyor; yağmur ve 5°C bekleniyor."
  },
  lineup: {
    formH: 'BEŞİKTAŞ · 4-3-3', formA: 'GALATASARAY · 4-2-3-1',
    kickoff: {
      nub: [.5, .95], mur: [.84, .80], dja: [.62, .85], emi: [.38, .85], rid: [.16, .80], sal: [.5, .72], ola: [.65, .64], kok: [.35, .64],
      cer: [.82, .56], vla: [.5, .54], tro: [.18, .56],
      ugu: [.5, .05], sin: [.16, .20], san: [.38, .15], abd: [.62, .15], jak: [.84, .20], tor: [.40, .29], lem: [.60, .29],
      yun: [.18, .40], bat: [.5, .38], ere: [.82, .40], bar: [.5, .46]
    },
    caption: "Şüpheli: BJK'de stoperde Djaló/Agbadou, solda Rıdvan/Ouattara, sağ kanatta Černý/Poku. GS'de Lemina/Sara, solda Eren/Sané; Osimhen'in yedek başlaması bekleniyor."
  },
  cards: [
    { name: 'VLAHOVIĆ', side: 'h', role: 'BEŞİKTAŞ · FORVET', line: "Ligde 10 maçta 11 gol. Konya'da ikisi de arkaya atılan toplarla geldi.",
      fig: { shirtName: 'VLAHOVIĆ', num: '28', skin: '#E6BFA0', skinD: '#C49878', hair: '#2A1E16', hairL: '#45342A', hairCover: .44, bun: true } },
    { name: 'TROSSARD', side: 'h', role: 'BEŞİKTAŞ · SOL KANAT', line: "Gençlerbirliği'ne 3 asist, Konya'da uzaktan gol. Plan: açılan alana koşu.",
      fig: { shirtName: 'TROSSARD', num: '19', skin: '#E9C3A6', skinD: '#C79A7B', hair: '#3A2A1E', hairL: '#57412F', hairCover: .38 } },
    { name: 'BATRAKOV', side: 'a', role: 'GALATASARAY · 10 NUMARA', line: "Stuttgart'a 2 gol attı; Galatasaray'ın duran top servisçisi.",
      fig: { shirtName: 'BATRAKOV', num: '83', skin: '#EEC9AE', skinD: '#CDA388', hair: '#6E5034', hairL: '#8E6C4A', hairCover: .36 } },
    { name: 'BARIŞ ALPER', side: 'a', role: 'GALATASARAY · FORVET', line: "Osimhen yedekken forvette; Villa'yı yenen düzenin ucu.",
      fig: { shirtName: 'BARIŞ ALPER', num: '53', skin: '#D9AE8C', skinD: '#B48A6A', hair: '#151110', hairL: '#2C2420', hairCover: .34 } }
  ],
  cardsCaption: "Sabah: 'Barış yıpratacak, Osimhen vuracak.' Beşiktaş'ta gol yükü Vlahović'te, Galatasaray'da duran toplar Batrakov'un ayağında.",
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ: HAFİF BEŞİKTAŞ EĞİLİMİ', consensus: 'AHMET ÇAKAR 2-1 BJK · OPTA OLASILIĞI YOK',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: "Beşiktaş evinde ligde 6'da 6 yaptı. Osimhen ve Leão'suz Galatasaray'a karşı Vlahović'in stoperleri çektiği koşular skoru açar; Galatasaray duran toptan bir gol bulur ama yetmez." },
    alt: { tag: 'ALTERNATİF', score: '0 – 1', text: "Galatasaray Dolmabahçe'deki son iki maçını 1-0 aldı, Aston Villa'yı da aynı kompakt düzenle korner sonrası kafayla yendi. Blok tutar ve Osimhen ikinci yarıda girerse tek gol yeter." },
    breakLabel: "KIRILMA NOKTASI: OSIMHEN'İN GİRİŞİ (60'+)", breakMin: 60
  }
};

// ---- Scenario 1: BJK — Vlahović drops and drags Sánchez, Trossard runs into the vacated channel behind
M.scen.push({
  base: { kok: [.42, .46], vla: [.50, .24], tro: [.30, .36], cer: [.84, .32], rid: [.14, .50], ola: [.62, .48], sal: [.5, .58], mur: [.86, .52], dja: [.62, .70], emi: [.38, .70], nub: [.5, .94],
    sin: [.20, .22], san: [.43, .20], abd: [.58, .20], jak: [.80, .22], tor: [.42, .34], lem: [.60, .36], yun: [.20, .44], bat: [.50, .44], ere: [.82, .44], bar: [.52, .54], ugu: [.5, .04] },
  moves: [[0.6, 1.6, 'vla', [.47, .34]], [0.7, 1.7, 'san', [.46, .30]], [1.2, 2.45, 'tro', [.42, .14]], [1.4, 2.6, 'sin', [.30, .19]],
    [1.6, 3.0, 'abd', [.52, .12]], [2.5, 3.2, 'tro', [.46, .08]], [3.0, 3.4, 'ugu', [.47, .045]]],
  ball: [[0, 'kok'], [1.7, 'kok'], [2.45, [.42, .14]], [2.5, 'tro'], [3.2, 'tro'], [3.55, [.54, -.005], { h: .8 }]],
  lines: [[0.2, 1.4, ['sin', 'san', 'abd', 'jak'], 'GS SAVUNMA ÇİZGİSİ']],
  zones: [[1.0, 2.6, [.44, .22, 'acc'], .07, .05, 'BOŞALAN ALAN']],
  runs: [['vla', 0.6, 1.6, 'run'], ['tro', 1.2, 2.45, 'run'], ['tro', 2.5, 3.2, 'drib']],
  hls: [[0, 2.0, 'vla'], [0.6, 2.0, 'san'], [1.2, 9, 'tro']],
  goldAfter: 1.7,
  flashes: [[1.7, 2.7, 'STOPER ÇEKİLDİ', 'acc', "VLAHOVIĆ SÁNCHEZ'İ ÇEKİYOR"], [3.6, 5.4, 'GOL FIRSATI', 'acc', 'TROSSARD ARKAYA SIZIYOR']],
  cam: [[0, { x: .44, y: .34, dist: 70, el: 54, yaw: -4 }], [1.6, { x: .44, y: .24, dist: 60, el: 50, yaw: -4 }], [3.0, { x: .48, y: .14, dist: 52, el: 46, yaw: 0 }], [8.5, { x: .48, y: .15, dist: 58, el: 48, yaw: 0 }]],
  kicker: "SENARYO 1 · BEŞİKTAŞ'IN PLANI", title: 'VLAHOVIĆ ÇEKER, TROSSARD SIZAR',
  cap: "Hürriyet'e göre Italiano'nun planı: Vlahović stoperleri yerinden oynatacak, Trossard açılan alana koşacak. GZT'ye göre derbinin anahtarı savunmanın göbeği."
});

// ---- Scenario 2: GS — corner, Barış Alper decoys at the near post, Abdülkerim attacks the far post
M.scen.push({
  base: { bat: [.015, .99], nub: [.5, .975], emi: [.54, .925], dja: [.44, .93], mur: [.63, .935], rid: [.33, .95], sal: [.50, .885], ola: [.38, .875], kok: [.60, .87], vla: [.47, .905], tro: [.30, .80], cer: [.68, .72],
    abd: [.58, .86], san: [.46, .85], bar: [.38, .86], lem: [.66, .87], jak: [.72, .84], yun: [.28, .84], tor: [.52, .76], ere: [.78, .72], sin: [.50, .56], ugu: [.5, .08] },
  moves: [[0.8, 2.0, 'bar', [.38, .945]], [0.8, 2.0, 'dja', [.445, .955]], [0.9, 2.1, 'abd', [.65, .94]], [1.0, 2.2, 'mur', [.61, .95]],
    [0.9, 2.0, 'san', [.50, .93]], [2.3, 2.6, 'nub', [.56, .98]]],
  ball: [[0, 'bat'], [1.3, 'bat'], [2.2, [.65, .94], { h: 3.0 }], [2.25, 'abd'], [2.6, [.55, 1.005], { h: 1.2 }]],
  zones: [[1.6, 3.2, [.65, .94, 'danger'], .06, .035, 'ARKA DİREK']],
  runs: [['bar', 0.8, 2.0, 'run'], ['abd', 0.9, 2.1, 'run']],
  hls: [[0, 1.4, 'bat'], [0.8, 2.0, 'bar'], [0.9, 9, 'abd']],
  goldAfter: 2.2,
  flashes: [[2.7, 4.6, 'DURAN TOP', 'danger', 'ARKA DİREKTE KAFA']],
  cam: [[0, { x: .22, y: .90, dist: 66, el: 62, yaw: -10 }], [1.6, { x: .50, y: .905, dist: 50, el: 64, yaw: -2 }], [2.6, { x: .56, y: .91, dist: 44, el: 64, yaw: 0 }], [8.5, { x: .56, y: .91, dist: 48, el: 64, yaw: 0 }]],
  kicker: "SENARYO 2 · GALATASARAY'IN SİLAHI", title: 'KORNER, ARKA DİREK',
  cap: "Galatasaray ligde 5 kafa golüyle zirvede, Beşiktaş 5 kafa golü yedi. Aston Villa'yı kornerden kafayla, Samsunspor'u Batrakov'un serbest vuruşuyla yıktı."
});

// ---- Scenario 3: GS high press — Eren and Barış Alper squeeze Djaló, Torreira intercepts the inside pass, Batrakov finishes
M.scen.push({
  base: { nub: [.5, .95], dja: [.66, .88], emi: [.34, .88], mur: [.88, .76], rid: [.12, .76], sal: [.42, .79], ola: [.64, .68], kok: [.36, .68], cer: [.84, .56], vla: [.5, .56], tro: [.16, .56],
    bar: [.50, .84], bat: [.44, .74], yun: [.26, .80], ere: [.78, .78], tor: [.50, .68], lem: [.62, .62], sin: [.18, .60], jak: [.82, .60], san: [.42, .46], abd: [.58, .46], ugu: [.5, .08] },
  moves: [[0.6, 1.4, 'ere', [.71, .85]], [0.6, 1.4, 'bar', [.58, .90]], [1.3, 1.8, 'tor', [.56, .835]], [1.6, 2.4, 'bat', [.47, .85]],
    [2.6, 3.0, 'bat', [.48, .89]], [2.4, 3.1, 'emi', [.43, .90]], [3.0, 3.3, 'nub', [.48, .96]]],
  ball: [[0, 'nub'], [0.5, 'nub'], [1.0, 'dja'], [1.4, 'dja'], [1.8, 'tor'], [2.0, 'tor'], [2.4, 'bat'], [3.0, 'bat'], [3.35, [.45, 1.005], { h: .6 }]],
  zones: [[1.2, 2.4, [.58, .82, 'danger'], .08, .05, 'PRES TUZAĞI']],
  runs: [['ere', 0.6, 1.4, 'run'], ['bar', 0.6, 1.4, 'run'], ['tor', 1.3, 1.8, 'run'], ['bat', 1.6, 2.4, 'run'], ['bat', 2.6, 3.0, 'drib']],
  hls: [[0.6, 2.0, 'ere'], [1.3, 2.6, 'tor'], [1.6, 9, 'bat']],
  goldAfter: 1.8,
  flashes: [[1.9, 2.8, 'TOP KAPTI', 'danger', 'TORREIRA ARAYA GİRDİ'], [3.4, 5.2, 'GOL TEHLİKESİ', 'danger', 'BATRAKOV CEZA SAHASINDA']],
  cam: [[0, { x: .60, y: .82, dist: 64, el: 56, yaw: 4 }], [1.6, { x: .56, y: .82, dist: 54, el: 54, yaw: 2 }], [3.0, { x: .50, y: .86, dist: 48, el: 52, yaw: 0 }], [8.5, { x: .50, y: .86, dist: 54, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · PRES KIRILMASI', title: 'İLK PASTA TOP KAYBI',
  cap: "Galatasaray'ın önde presi Beşiktaş'ın ilk pasını sınayacak. Beşiktaş Celtic'e stoper hatasıyla gol yedi; yağmurlu zeminde geriden kısa oyun risk taşıyor."
});
