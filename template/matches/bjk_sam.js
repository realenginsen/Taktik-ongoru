// Beşiktaş vs Samsunspor — Trendyol Süper Lig 2026-27, 14. hafta, 6 Dec 2026, 16:00 TSİ, Tüpraş Stadyumu, İstanbul
// Sources: Haberler.com, Van Haber, Güneydoğu Ekspres, Gazete Gerçek, Sports Mole (muhtemel 11'ler); Politikam, Eagle Media, Ege Lobisi (BJK orta saha);
// GZT, Duhuliye, Aksiyon (eksik/kart), Samsun Gazetesi, Samsun Haber, İşçi Haber (SAM eksik), Mynet & Gerçek Taraf (istatistik, xG),
// Sporx/AA (rekabet), DHA (SAM-GB 3-1, GS-SAM 2-1 maç raporları), Habergazetesi (derbi 1-1), fussballtransfers/fotmob (SAM numaraları)
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FFB020',
    h: { code: 'BJK', name: 'BEŞİKTAŞ', col: '#1A1A1A', colD: '#000000', ink: '#FFFFFF', textCol: '#FFFFFF', stripe: '#FFFFFF',
      tok: ['#5A5A5A', '#1A1A1A', '#000000'], tokRim: '#FFFFFF', tagBar: '#FFFFFF', run: '#E8E8E8', trail: '#FFFFFF',
      intro: ['#141414', '#2B2B2B'], introText: '#FFFFFF', card: ['#3A3A3A', '#0A0A0A'], glow: '#FFFFFF',
      shirt: '#151515', shirtD: '#000000', stripes: 'rgba(245,245,245,.92)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#111111' },
    a: { code: 'SAM', name: 'SAMSUNSPOR', col: '#D7141A', colD: '#8B0A10', ink: '#FFFFFF', textCol: '#FF4D55', stripe: '#FFFFFF',
      tok: ['#FF7A7A', '#D7141A', '#8E0A10'], tokRim: '#FFFFFF', tagBar: '#D7141A', run: '#FF6B6B', trail: '#FF4B4B',
      intro: ['#D7141A', '#9A0A10'], introText: '#FFFFFF', card: ['#A3101A', '#3A0A10'], glow: '#FF8A8A',
      shirt: '#D7141A', shirtD: '#7E0A10', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null }
  },
  hud: { comp: 'SÜPER LİG · 14. HAFTA' },
  intro: { hSmall: '', hBig: 'BEŞİKTAŞ', aSmall: '', aBig: 'SAMSUNSPOR', strip: 'TRENDYOL SÜPER LİG · 14. HAFTA',
    date: '6 ARALIK 2026 · 16:00 TSİ', venue: 'TÜPRAŞ STADYUMU · İSTANBUL' },
  players: {
    nub: ['NÜBEL', 'h'], mur: ['MURILLO', 'h'], agb: ['AGBADOU', 'h'], emi: ['EMİRHAN', 'h'], rid: ['RIDVAN', 'h'], sal: ['SALİH', 'h'],
    ola: ['OLAITAN', 'h'], kok: ['KÖKÇÜ', 'h'], cer: ['ČERNÝ', 'h'], vla: ['VLAHOVIĆ', 'h'], tro: ['TROSSARD', 'h'],
    bil: ['BİLAL', 'a'], men: ['MENDES', 'a'], era: ['ERAKOVIĆ', 'a'], dra: ['DRAPIŃSKI', 'a'], tom: ['TÓMASSON', 'a'],
    wat: ['WATT', 'a'], sam: ['SAMED', 'a'], sek: ['SEKONGO', 'a'], sou: ['SOUSA', 'a'], cou: ['COULIBALY', 'a'], bay: ['BAYO', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 3, a: 16, hw: 1, aw: .19, suffix: '.' },
      { label: 'PUAN', h: 26, a: 10, hw: 1, aw: .38 },
      { label: 'EVDE / DEPLASMANDA GOL', h: 18, a: 6, hw: 1, aw: .33 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: 'Evinde ligde 7 maçta 6G 1B, 18-4 averaj; Vlahović 12 gol' },
      { side: 'a', title: 'FORM', body: 'Deplasmanda 6 maçta 5 yenilgi; son 3 lig maçında 2 galibiyet' },
      { side: 'h', title: 'EKSİKLER', body: 'Eksik yok; Murillo, Emirhan, Salih, Trossard kart sınırında' },
      { side: 'a', title: 'EKSİKLER', body: 'Celil Yüksel ve Fatih Kaya yok, Yunus Emre şüpheli' }
    ],
    footer: '67. LİG MAÇI · BJK 35G · 19B · SAM 12G',
    caption: "Beşiktaş, Samsunspor'u evinde en son 2 Ekim 2005'te yendi; sonraki 4 lig maçında 3 beraberlik, 1 yenilgi. Beşiktaş'ı perşembe Leverkusen deplasmanı bekliyor."
  },
  lineup: {
    formH: 'BEŞİKTAŞ · 4-3-3', formA: 'SAMSUNSPOR · 4-2-3-1',
    kickoff: {
      nub: [.5, .95], mur: [.84, .80], agb: [.62, .85], emi: [.38, .85], rid: [.16, .80], sal: [.5, .72], ola: [.65, .64], kok: [.35, .64],
      cer: [.82, .56], vla: [.5, .54], tro: [.18, .56],
      bil: [.5, .05], men: [.16, .20], era: [.38, .15], dra: [.62, .15], tom: [.84, .20], wat: [.40, .29], sam: [.60, .29],
      sek: [.18, .40], sou: [.5, .38], cou: [.82, .40], bay: [.5, .46]
    },
    caption: "Şüpheli: BJK'de orta sahada Olaitan/Ndidi, sol kanatta Trossard/Poku. Samsunspor'da Coulibaly, Sekongo ve Sousa'nın hücum hattındaki yerleri değişebilir."
  },
  cards: [
    { name: 'VLAHOVIĆ', side: 'h', role: 'BEŞİKTAŞ · FORVET', line: "Ligde 12 golle krallık yarışının lideri. Derbide Kökçü'nün pasına vole vurdu.",
      fig: { shirtName: 'VLAHOVIĆ', num: '28', skin: '#E6BFA0', skinD: '#C49878', hair: '#2A1E16', hairL: '#45342A', hairCover: .44, bun: true } },
    { name: 'TROSSARD', side: 'h', role: 'BEŞİKTAŞ · SOL KANAT', line: "Ligde 3 gol, 4 asist. Bir sarı kart görürse Gaziantep deplasmanında yok.",
      fig: { shirtName: 'TROSSARD', num: '19', skin: '#E9C3A6', skinD: '#C79A7B', hair: '#3A2A1E', hairL: '#57412F', hairCover: .38 } },
    { name: 'COULIBALY', side: 'a', role: 'SAMSUNSPOR · KANAT', line: "Son 6 maçta 4 gol, 2 asist. Gençlerbirliği'ne ara pasla bire birde attı.",
      fig: { shirtName: 'COULIBALY', num: '10', skin: '#6B4530', skinD: '#4E3122', hair: '#111010', hairL: '#262220', hairCover: .34 } },
    { name: 'BAYO', side: 'a', role: 'SAMSUNSPOR · FORVET', line: "Son 2 maçta 2 gol. Galatasaray'a Mendes'in sağdan ortasıyla attı.",
      fig: { shirtName: 'BAYO', num: '18', skin: '#5E3E2B', skinD: '#452C1E', hair: '#111010', hairL: '#262220', hairCover: .30 } }
  ],
  cardsCaption: "Sports Mole Vlahović için baldır şüphesi yazdı; Türk basını Beşiktaş'ta eksik olmadığını bildiriyor. Samsunspor'da gol yükü Coulibaly ve Bayo'da.",
  scen: [],
  pred: {
    consensusLabel: 'SPORTS MOLE TAHMİNİ: 3-1 BEŞİKTAŞ', consensus: 'xG · BJK EVDE 2.28 · SAM DEPLASMANDA 0.84',
    main: { tag: 'ANA SENARYO', score: '3 – 1', text: "Beşiktaş evinde ligde 7 maçta 18 gol attı, Samsunspor deplasmanda 6 maçta 13 yedi. Murillo'nun bindirmeleri ve kornerler skoru açar; Samsunspor bir geçişte Coulibaly ile cevap verir." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Samsunspor Dolmabahçe'deki son 4 lig maçında yenilmedi, son ikisi 1-1 bitti. Leverkusen öncesi tempo düşer ve Bayo bir ortayı değerlendirirse seri sürer." },
    breakLabel: 'KIRILMA NOKTASI: İLK 30 DAKİKA', breakMin: 30
  }
};

// ---- Scenario 1: BJK wing — Černý cuts inside, Murillo overlaps to the byline, low cross for Vlahović at the near post
M.scen.push({
  base: { cer: [.84, .30], mur: [.86, .48], kok: [.58, .40], vla: [.50, .22], tro: [.20, .26], ola: [.40, .40], sal: [.5, .55], rid: [.14, .48], agb: [.62, .70], emi: [.38, .70], nub: [.5, .94],
    tom: [.80, .20], dra: [.60, .17], era: [.43, .17], men: [.24, .20], wat: [.46, .30], sam: [.62, .30], cou: [.82, .38], sek: [.24, .36], sou: [.5, .42], bay: [.52, .55], bil: [.5, .04] },
  moves: [[0.9, 1.6, 'cer', [.72, .25]], [0.8, 1.7, 'tom', [.74, .21]], [0.8, 2.2, 'mur', [.88, .09]], [1.0, 2.4, 'cou', [.84, .22]],
    [1.6, 3.0, 'kok', [.56, .21]], [2.2, 3.0, 'vla', [.51, .10]], [2.2, 3.0, 'dra', [.55, .095]], [2.2, 3.0, 'era', [.44, .085]], [3.0, 3.35, 'bil', [.53, .03]]],
  ball: [[0, 'kok'], [0.5, 'kok'], [0.9, 'cer'], [1.6, 'cer'], [2.2, [.88, .09]], [2.25, 'mur'], [2.6, 'mur'], [3.0, [.51, .10]], [3.05, 'vla'], [3.35, [.47, -.005], { h: .6 }]],
  lines: [[0.2, 1.6, ['men', 'era', 'dra', 'tom'], 'SAMSUNSPOR SAVUNMA ÇİZGİSİ']],
  zones: [[1.6, 3.0, [.86, .11, 'acc'], .06, .05, 'BİNDİRME']],
  runs: [['cer', 0.9, 1.6, 'drib'], ['mur', 0.8, 2.2, 'run'], ['vla', 2.2, 3.0, 'run']],
  hls: [[0.9, 2.0, 'cer'], [1.6, 3.0, 'mur'], [2.6, 9, 'vla']],
  goldAfter: 2.6,
  flashes: [[1.9, 2.9, 'BİNDİRME', 'acc', 'MURILLO ÇİZGİYE İNİYOR'], [3.5, 5.3, 'GOL FIRSATI', 'acc', 'VLAHOVIĆ ÖN DİREKTE']],
  cam: [[0, { x: .70, y: .30, dist: 66, el: 54, yaw: 6 }], [1.6, { x: .72, y: .18, dist: 56, el: 52, yaw: 6 }], [2.8, { x: .68, y: .10, dist: 62, el: 50, yaw: 2 }], [8.5, { x: .68, y: .11, dist: 66, el: 50, yaw: 2 }]],
  kicker: "SENARYO 1 · BEŞİKTAŞ'IN SİLAHI", title: 'BİNDİRME VE ARA ORTA',
  cap: "Samsunspor deplasmanda maç başına rakibe 1,99 xG veriyor. Černý içe kat edip Tómasson'u çekerse Murillo'nun bindirmesi çizgide boş kalır."
});

// ---- Scenario 2: BJK set piece — Kökçü in-swinger to the far post, Agbadou heads back across, Vlahović at the six-yard box
M.scen.push({
  base: { kok: [.015, .01], vla: [.46, .12], agb: [.56, .15], emi: [.40, .13], mur: [.64, .19], cer: [.30, .18], ola: [.54, .27], sal: [.44, .32], tro: [.72, .26], rid: [.70, .50], nub: [.5, .92],
    bil: [.5, .025], dra: [.42, .08], era: [.50, .09], men: [.36, .10], tom: [.62, .10], wat: [.51, .14], sam: [.38, .16], sek: [.58, .16], sou: [.50, .21], cou: [.78, .40], bay: [.30, .40] },
  moves: [[0.9, 2.1, 'agb', [.66, .06]], [0.9, 2.1, 'tom', [.68, .08]], [1.0, 2.1, 'emi', [.40, .06]], [1.0, 2.1, 'dra', [.36, .085]],
    [1.8, 2.7, 'vla', [.48, .05]], [1.8, 2.7, 'era', [.43, .08]], [0.9, 2.1, 'bil', [.53, .03]], [2.7, 3.0, 'bil', [.48, .025]]],
  ball: [[0, 'kok'], [1.4, 'kok'], [2.1, [.66, .06], { h: 3.0 }], [2.15, 'agb'], [2.7, [.48, .05], { h: 1.6 }], [2.75, 'vla'], [3.0, [.47, -.005], { h: .4 }]],
  zones: [[1.4, 2.8, [.66, .06, 'acc'], .06, .04, 'ARKA DİREK']],
  runs: [['agb', 0.9, 2.1, 'run'], ['vla', 1.8, 2.7, 'run']],
  hls: [[0, 1.6, 'kok'], [0.9, 2.8, 'agb'], [2.1, 9, 'vla']],
  goldAfter: 2.7,
  flashes: [[1.9, 2.8, 'KAFA PASI', 'acc', 'AGBADOU ARKA DİREKTE'], [3.2, 5.0, 'DURAN TOP', 'acc', 'VLAHOVIĆ ALTIPASTA']],
  cam: [[0, { x: .28, y: .06, dist: 72, el: 56, yaw: -8 }], [1.6, { x: .52, y: .03, dist: 54, el: 54, yaw: -2 }], [2.6, { x: .52, y: .02, dist: 50, el: 52, yaw: 0 }], [8.5, { x: .52, y: .03, dist: 54, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 2 · DURAN TOP', title: 'ARKA DİREK VE KAFA PASI',
  cap: "Samsunspor son iki lig maçında da korner sonrası gol yedi: Galatasaray'a 4. dakikada, Gençlerbirliği'ne 58'de. Beşiktaş evinde maç başına 6 korner kullanıyor."
});

// ---- Scenario 3: Samsunspor's route — Watt beats the high press, Sousa between the lines, Coulibaly runs the Murillo–Agbadou channel
M.scen.push({
  base: { bil: [.5, .05], era: [.38, .14], dra: [.62, .14], men: [.16, .24], tom: [.84, .24], wat: [.50, .23], sam: [.62, .32], sou: [.44, .40], sek: [.30, .44], cou: [.80, .46], bay: [.50, .52],
    vla: [.48, .17], tro: [.24, .24], cer: [.76, .24], kok: [.42, .30], ola: [.62, .30], sal: [.50, .40], mur: [.86, .46], rid: [.16, .44], agb: [.60, .62], emi: [.40, .62], nub: [.5, .93] },
  moves: [[0.6, 1.4, 'kok', [.48, .26]], [0.6, 1.4, 'vla', [.44, .16]], [1.0, 1.9, 'sou', [.46, .48]], [1.4, 2.3, 'sal', [.47, .53]],
    [1.2, 2.4, 'mur', [.84, .56]], [2.2, 2.9, 'cou', [.74, .72]], [2.4, 3.5, 'mur', [.72, .76]], [2.3, 3.5, 'agb', [.62, .80]],
    [2.95, 3.5, 'cou', [.64, .84]], [1.8, 3.3, 'bay', [.50, .86]], [2.4, 3.5, 'emi', [.46, .84]], [3.5, 3.9, 'nub', [.55, .95]]],
  ball: [[0, 'era'], [0.6, 'era'], [1.0, 'wat'], [1.4, 'wat'], [1.9, 'sou'], [2.3, 'sou'], [2.9, [.74, .72]], [2.95, 'cou'], [3.5, 'cou'], [3.9, [.56, 1.005], { h: .6 }]],
  lines: [[1.8, 2.9, ['rid', 'emi', 'agb', 'mur'], 'BJK SAVUNMA ÇİZGİSİ']],
  zones: [[0.8, 1.8, [.48, .22, 'danger'], .08, .05, 'PRES KIRILDI'], [2.2, 3.5, [.72, .71, 'danger'], .07, .05, 'KANAL KOŞUSU']],
  runs: [['sou', 1.0, 1.9, 'run'], ['cou', 2.2, 2.9, 'run'], ['bay', 1.8, 3.3, 'run'], ['cou', 2.95, 3.5, 'drib']],
  hls: [[0.6, 1.8, 'wat'], [1.0, 2.6, 'sou'], [2.2, 9, 'cou'], [2.4, 3.5, 'mur']],
  goldAfter: 2.9,
  flashes: [[1.5, 2.4, 'PRES KIRILDI', 'danger', 'WATT DÖNÜYOR, SOUSA ARADA'], [4.0, 5.6, 'GOL TEHLİKESİ', 'danger', 'COULIBALY KANALDA']],
  cam: [[0, { x: .52, y: .28, dist: 70, el: 56, yaw: 0 }], [1.8, { x: .58, y: .50, dist: 66, el: 54, yaw: 4 }], [3.0, { x: .62, y: .74, dist: 54, el: 52, yaw: 4 }], [8.5, { x: .60, y: .78, dist: 60, el: 52, yaw: 2 }]],
  kicker: "SENARYO 3 · SAMSUNSPOR'UN YOLU", title: 'PRES KIRILIR, KANALA KOŞU',
  cap: "Coulibaly son 6 maçta 4 gol, 2 asist yaptı; Gençlerbirliği'ne ara pasla bire birde attı. Beşiktaş derbide golü orta sahadaki pas hatasından yedi."
});
