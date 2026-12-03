// Galatasaray vs Çaykur Rizespor — Trendyol Süper Lig 2026-27, 14. hafta, 4 Dec 2026, 20:00 TSİ, RAMS Park, İstanbul
// Sources: Karadeniz Gazete (muhtemel 11'ler, hakem), Milliyet Skorer & Sporx (rotasyon, 2–3 Ara), Habervitrini/AA (istatistik, H2H),
// Mynet (form, iç saha/deplasman), CNN Türk / Haberler.com (eksikler), DHA (Rize–Kasımpaşa 3-2, Amed–Rize 0-2, GS–Samsunspor 2-1),
// Politikam (BJK–GS 1-1), Tigris Haber (Rize 11), UEFA.com kadro (GS numaraları), FotMob + Digiturk kadro (Rize numaraları)
window.M = {
  theme: {
    acc: '#B98CFF', danger: '#FF4FD8',
    h: { code: 'GS', name: 'GALATASARAY', col: '#FDB912', colD: '#A90432', ink: '#7A0322', textCol: '#FFC72E', stripe: '#A90432',
      tok: ['#FFE07A', '#FDB912', '#B8820A'], tokRim: '#A90432', tagBar: '#FDB912', run: '#FFD35A', trail: '#FFC72E',
      intro: ['#A90432', '#5E0219'], introText: '#FFC72E', card: ['#A90432', '#3E0110'], glow: '#FFE07A',
      shirt: '#FDB912', shirtD: '#C98A06', trim: '#A90432', numCol: '#A90432', numStroke: null },
    a: { code: 'RİZ', name: 'Ç. RİZESPOR', col: '#0B8A3E', colD: '#06501F', ink: '#FFFFFF', textCol: '#5CE08F', stripe: '#1C4FA0',
      tok: ['#7FE0A6', '#0B8A3E', '#06501F'], tokRim: '#FFFFFF', tagBar: '#0B8A3E', run: '#8FF0B6', trail: '#5CE08F',
      intro: ['#06501F', '#0B8A3E'], introText: '#FFFFFF', card: ['#0B7A38', '#03301A'], glow: '#9CF5C0',
      shirt: '#0B8A3E', shirtD: '#06501F', stripes: 'rgba(28,79,160,.95)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#06501F' }
  },
  hud: { comp: 'SÜPER LİG · 14. HAFTA' },
  intro: { hSmall: '', hBig: 'GALATASARAY', aSmall: 'ÇAYKUR', aBig: 'RİZESPOR', strip: 'TRENDYOL SÜPER LİG · 14. HAFTA',
    date: '4 ARALIK 2026 · 20:00 TSİ', venue: 'RAMS PARK · İSTANBUL' },
  players: {
    ugu: ['UĞURCAN', 'h'], sin: ['SINGO', 'h'], san: ['SÁNCHEZ', 'h'], abd: ['ABDÜLKERİM', 'h'], ere: ['EREN', 'h'],
    lsy: ['UGOCHUKWU', 'h'], tor: ['TORREIRA', 'h'], yun: ['YUNUS', 'h'], bat: ['BATRAKOV', 'h'], sne: ['SANÉ', 'h'], bar: ['BARIŞ ALPER', 'h'],
    zaf: ['ZAFER', 'a'], mit: ['MİTHAT', 'a'], moc: ['MOCSI', 'a'], bak: ['BAKAYOKO', 'a'], ari: ['ARISS', 'a'],
    tay: ['TAYLAN', 'a'], ola: ['OLAWOYIN', 'a'], kut: ['KUTUCU', 'a'], lac: ['LAÇİ', 'a'], meb: ['MEBUDE', 'a'], sow: ['SOWE', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 1, a: 9, hw: 1, aw: .35, suffix: '.' },
      { label: 'PUAN', h: 32, a: 20, hw: 1, aw: .63 },
      { label: 'ATTIĞI GOL', h: 30, a: 18, hw: 1, aw: .6 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Son 9 resmi maçta 8 galibiyet, 1 beraberlik. Ligde evinde 42 maçtır yenilmiyor' },
      { side: 'a', title: 'FORM', body: 'Kupa dahil üst üste 4 galibiyet. Deplasmanda 4G 2B 1M, sadece 5 gol yedi' },
      { side: 'h', title: 'EKSİKLER', body: "Leão yok, Osimhen'in oynaması beklenmiyor, Sallai yedek. Lemina ve Jakobs'a rotasyon" },
      { side: 'a', title: 'EKSİKLER', body: 'Mihaila, Can Bozdoğan ve Taha Şahin sakat' }
    ],
    footer: 'LİGDE 48 MAÇ · GS 34G · 7B · RİZE 7G · SON 8 MAÇ GS',
    caption: "Galatasaray'ın iç saha lig maçlarında ortalama 3,86 gol var; 7 maçın 6'sında iki takım da gol attı. Hakem Ozan Ergün."
  },
  lineup: {
    formH: 'GALATASARAY · 4-2-3-1', formA: 'RİZESPOR · 4-2-3-1',
    kickoff: {
      ugu: [.5, .95], sin: [.84, .80], san: [.62, .85], abd: [.38, .85], ere: [.16, .80], lsy: [.40, .70], tor: [.60, .70],
      yun: [.84, .60], bat: [.5, .62], sne: [.16, .60], bar: [.5, .53],
      zaf: [.5, .05], mit: [.16, .20], moc: [.38, .15], bak: [.62, .15], ari: [.84, .20], tay: [.40, .30], ola: [.60, .30],
      kut: [.16, .40], lac: [.5, .38], meb: [.84, .40], sow: [.5, .47]
    },
    caption: "Karadeniz Gazete, Milliyet ve Sporx'un çoğunluğu. Şüpheli: GS'de Torreira/Sara, sol kanat Sané/Sara, sol bek Eren/Jakobs. Rize'de Taylan/Diakite."
  },
  cards: [
    { name: 'BATRAKOV', side: 'h', role: 'GALATASARAY · 10 NUMARA', line: "Ligde 2 gol, 3 asist. Samsunspor'u yıkan ilk gol onun kornerinden geldi.",
      fig: { shirtName: 'BATRAKOV', num: '83', skin: '#EEC9AE', skinD: '#CDA388', hair: '#6E5034', hairL: '#8E6C4A', hairCover: .36 } },
    { name: 'YUNUS AKGÜN', side: 'h', role: 'GALATASARAY · SAĞ KANAT', line: "Samsunspor'a savunma arkasına atılan uzun topta aşırtma golü attı.",
      fig: { shirtName: 'YUNUS', num: '11', skin: '#E2B898', skinD: '#BE9070', hair: '#1A1310', hairL: '#33261D', hairCover: .42 } },
    { name: 'ALI SOWE', side: 'a', role: 'RİZESPOR · FORVET', line: "Ligde 6 gol. Amed'de iki golü de ceza sahası içinde fırsatçılıkla attı.",
      fig: { shirtName: 'SOWE', num: '9', skin: '#4A2E20', skinD: '#33201A', hair: '#0E0B0A', hairL: '#1E1612', hairCover: .3 } },
    { name: 'QAZIM LAÇİ', side: 'a', role: 'RİZESPOR · 10 NUMARA', line: "4 gol, 1 asist. Kasımpaşa'ya arka direkte attı, kornerle bir gole daha katkı.",
      fig: { shirtName: 'LAÇI', num: '20', skin: '#E6BFA0', skinD: '#C49878', hair: '#2A1E16', hairL: '#45342A', hairCover: .46 } }
  ],
  cardsCaption: "Osimhen yokken Galatasaray'da gol yükü Batrakov–Yunus hattında. Rize'de Sowe bitiriyor, Laçi ceza sahasına geç giriyor.",
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ: GALATASARAY FAVORİ', consensus: 'OPTA OLASILIĞI YOK · SON 8 LİG MAÇINI GS KAZANDI',
    main: { tag: 'ANA SENARYO', score: '3 – 1', text: "Galatasaray evinde maç başına 3,86 gollü maçlar oynuyor. Yunus'un arka koşuları ve önde pres skoru açar; Rize sol kanattan bir gol bulur ama yetmez." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Rize deplasmanda 7 maçta tek kez kaybetti. Rotasyonlu, Osimhen ve Leão'suz Galatasaray'a karşı kanattan erken gol bulursa maç sonuna kadar dengede kalır." },
    breakLabel: 'KIRILMA NOKTASI: İLK 20 DAKİKADA GOL', breakMin: 20
  }
};

// ---- Scenario 1: GS — long ball over Rize's line, Yunus runs behind the left back
M.scen.push({
  base: { zaf: [.5, .04], mit: [.20, .22], moc: [.42, .20], bak: [.58, .20], ari: [.80, .22], tay: [.44, .34], ola: [.58, .36], kut: [.22, .44], lac: [.50, .46], meb: [.80, .44], sow: [.5, .56],
    tor: [.46, .52], lsy: [.60, .58], san: [.60, .70], abd: [.40, .70], sin: [.86, .48], ere: [.14, .50], ugu: [.5, .94], yun: [.78, .27], bat: [.56, .32], sne: [.20, .30], bar: [.48, .25] },
  moves: [[0.4, 1.2, 'bar', [.50, .33]], [0.5, 1.3, 'bak', [.55, .27]], [1.0, 2.3, 'yun', [.66, .10]], [1.3, 2.5, 'ari', [.71, .14]],
    [2.4, 3.0, 'yun', [.59, .065]], [2.5, 3.0, 'zaf', [.52, .09]], [0.6, 1.4, 'ola', [.52, .42]]],
  ball: [[0, 'tor'], [1.3, 'tor'], [2.3, [.66, .10], { h: 4 }], [2.35, 'yun'], [3.0, 'yun'], [3.4, [.50, -.005], { h: 2 }]],
  lines: [[0.2, 1.8, ['mit', 'moc', 'bak', 'ari'], 'RİZE SAVUNMA ÇİZGİSİ']],
  zones: [[0.9, 2.4, [.66, .12, 'acc'], .10, .05, 'ÇİZGİ ARKASI']],
  runs: [['bar', 0.4, 1.2, 'run'], ['yun', 1.0, 2.3, 'run'], ['yun', 2.4, 3.0, 'drib']],
  hls: [[0, 1.6, 'tor'], [0.4, 1.4, 'bar'], [1.0, 9, 'yun']],
  goldAfter: 1.3,
  flashes: [[1.4, 2.3, 'UZUN TOP', 'acc', 'TORREIRA → YUNUS'], [3.5, 5.3, 'GOL FIRSATI', 'acc', 'YUNUS KALECİNİN ÜSTÜNDEN']],
  cam: [[0, { x: .54, y: .38, dist: 74, el: 56, yaw: 2 }], [1.4, { x: .60, y: .24, dist: 66, el: 52, yaw: 4 }], [2.6, { x: .58, y: .12, dist: 56, el: 48, yaw: 2 }], [8.5, { x: .56, y: .12, dist: 60, el: 50, yaw: 2 }]],
  kicker: "SENARYO 1 · GALATASARAY'IN ANAHTARI", title: 'SAVUNMA ARKASINA UZUN TOP',
  cap: "Samsunspor maçında Sara'nın savunma arkasına attığı uzun topu Yunus aşırtmayla gole çevirdi. Barış Alper stoperi öne çekerse Rize'nin sol bek arkası açılır."
});

// ---- Scenario 2: GS high press on Rize's short build-up — Barış Alper cuts the back pass
M.scen.push({
  base: { zaf: [.5, .04], moc: [.30, .09], bak: [.70, .09], mit: [.10, .22], ari: [.90, .22], tay: [.44, .20], ola: [.58, .26], kut: [.24, .36], lac: [.5, .36], meb: [.76, .36], sow: [.5, .48],
    bar: [.50, .17], bat: [.44, .28], yun: [.78, .22], sne: [.26, .20], tor: [.52, .36], lsy: [.62, .40], sin: [.86, .40], ere: [.14, .40], san: [.60, .58], abd: [.40, .58], ugu: [.5, .86] },
  moves: [[0.8, 1.6, 'yun', [.73, .13]], [0.9, 1.7, 'bar', [.59, .085]], [1.0, 1.7, 'lsy', [.64, .28]], [1.0, 1.8, 'sne', [.32, .12]],
    [1.9, 2.4, 'zaf', [.55, .05]], [2.0, 2.7, 'bar', [.46, .055]]],
  ball: [[0, 'zaf'], [0.5, 'zaf'], [1.0, 'bak'], [1.6, 'bak'], [1.9, [.585, .08]], [1.95, 'bar'], [2.7, 'bar'], [3.0, [.47, -.005], { h: .5 }]],
  zones: [[0.6, 2.0, [.66, .10, 'acc'], .14, .06, 'PRES TUZAĞI']],
  runs: [['yun', 0.8, 1.6, 'run'], ['bar', 0.9, 1.7, 'run'], ['bar', 2.0, 2.7, 'drib']],
  hls: [[0.8, 2.0, 'yun'], [0.9, 9, 'bar']],
  goldAfter: 1.9,
  flashes: [[2.0, 2.9, 'TOP KAPILDI', 'acc', 'BARIŞ ALPER GERİ PASI KESTİ'], [3.1, 4.9, 'GOL FIRSATI', 'acc', 'KALECİYLE KARŞI KARŞIYA']],
  cam: [[0, { x: .54, y: .16, dist: 68, el: 58, yaw: 2 }], [1.6, { x: .58, y: .11, dist: 60, el: 56, yaw: 2 }], [2.6, { x: .50, y: .08, dist: 56, el: 54, yaw: 0 }], [8.5, { x: .50, y: .09, dist: 60, el: 54, yaw: 0 }]],
  kicker: 'SENARYO 2 · PRES KIRILMASI', title: 'KALEDEN KISA ÇIKIŞA PRES',
  cap: "Barış Alper derbide Beşiktaş savunmasında kapılan topla 17. dakikada golü attı. Osimhen'siz forvette onun presi, Rize'nin kaleden kısa çıkışını sınayacak."
});

// ---- Scenario 3: Rize — Mebude crosses from the left, Laçi arrives at the back post
M.scen.push({
  base: { ugu: [.5, .95], sin: [.80, .80], san: [.60, .86], abd: [.42, .86], ere: [.20, .80], lsy: [.44, .72], tor: [.58, .72], yun: [.80, .62], bat: [.5, .58], sne: [.20, .58], bar: [.5, .48],
    meb: [.86, .66], ari: [.88, .50], ola: [.64, .60], tay: [.46, .52], lac: [.58, .70], sow: [.50, .78], kut: [.22, .68], moc: [.40, .36], bak: [.60, .36], mit: [.16, .48], zaf: [.5, .06] },
  moves: [[0.4, 1.4, 'meb', [.85, .80]], [0.6, 1.4, 'sin', [.82, .78]], [0.4, 1.4, 'yun', [.82, .70]], [1.0, 2.0, 'sow', [.56, .905]], [1.1, 2.0, 'san', [.58, .92]],
    [0.8, 2.2, 'lac', [.34, .90]], [1.2, 2.0, 'ere', [.30, .85]], [1.0, 2.2, 'kut', [.26, .80]], [1.0, 2.0, 'abd', [.46, .91]], [2.4, 2.8, 'ugu', [.42, .96]]],
  ball: [[0, 'meb'], [1.6, 'meb'], [2.3, [.34, .905], { h: 3 }], [2.35, 'lac'], [2.6, 'lac'], [2.9, [.45, 1.005], { h: .6 }]],
  lines: [[0.2, 1.4, ['ere', 'abd', 'san', 'sin'], 'GS SAVUNMA ÇİZGİSİ']],
  zones: [[1.2, 2.3, [.34, .91, 'danger'], .07, .04, 'ARKA DİREK']],
  runs: [['meb', 0.4, 1.4, 'drib'], ['sow', 1.0, 2.0, 'run'], ['lac', 0.8, 2.2, 'run']],
  hls: [[0, 1.8, 'meb'], [1.0, 2.2, 'sow'], [0.8, 9, 'lac']],
  goldAfter: 1.6,
  flashes: [[1.7, 2.5, 'SOLDAN ORTA', 'danger', 'SOWE ÖN DİREĞE ÇEKİYOR'], [3.0, 4.8, 'GOL FIRSATI', 'danger', 'LAÇİ ARKA DİREKTE']],
  cam: [[0, { x: .70, y: .72, dist: 70, el: 56, yaw: 6 }], [1.4, { x: .64, y: .80, dist: 68, el: 56, yaw: 4 }], [2.4, { x: .44, y: .88, dist: 54, el: 56, yaw: 0 }], [8.5, { x: .44, y: .88, dist: 58, el: 56, yaw: 0 }]],
  kicker: "SENARYO 3 · RİZESPOR'UN SİLAHI", title: 'SOL KANAT, ARKA DİREK',
  cap: "Kasımpaşa'ya Mebude'nin soldan ortasında Laçi arka direkte attı; 90+2'deki galibiyet golü de soldan gelen yerden pasla geldi. Galatasaray evinde 7 maçta 10 gol yedi."
});
