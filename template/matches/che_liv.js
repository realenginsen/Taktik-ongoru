// Chelsea vs Liverpool — Premier League 2026-27, 14. hafta, 5 Dec 2026, 15:30 TSİ (12:30 GMT), Stamford Bridge
// Kaynaklar: Sports Mole, Opta Analyst, ESPN, Evening Standard (Yahoo), Rotowire, The Hard Tackle, Al Jazeera, Football365, Khel Now,
// liverpoolfc.com / britbrief (Iraola basın toplantısı), readchelsea (Alonso), premierleague.com + chelseafc.com (forma numaraları)
window.M = {
  theme: {
    acc: '#C6FF3D', danger: '#FFB020',
    h: { code: 'CHE', name: 'CHELSEA', col: '#034694', colD: '#022A5C', ink: '#FFFFFF', textCol: '#5C95FF', stripe: '#FFFFFF',
      tok: ['#6E9BEA', '#0A4FB0', '#022A5C'], tokRim: '#FFFFFF', tagBar: '#0A4FB0', run: '#7FA8FF', trail: '#5C95FF',
      intro: ['#011E45', '#0A4FB0'], introText: '#FFFFFF', card: ['#0A3A7A', '#061428'], glow: '#9DBDFF',
      shirt: '#0A4FB0', shirtD: '#01224D', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'LIV', name: 'LIVERPOOL', col: '#C8102E', colD: '#7E0A1C', ink: '#FFFFFF', textCol: '#FF5A6A', stripe: '#F6EB61',
      tok: ['#FF7A88', '#C8102E', '#7E0A1C'], tokRim: '#FFFFFF', tagBar: '#C8102E', run: '#FF8A96', trail: '#FF5A6A',
      intro: ['#C8102E', '#8E0A1F'], introText: '#FFFFFF', card: ['#8E0A1F', '#2A0A10'], glow: '#FF9AA6',
      shirt: '#C8102E', shirtD: '#7E0A1C', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null }
  },
  hud: { comp: 'PREMIER LİG · 14. HAFTA' },
  intro: { hSmall: '', hBig: 'CHELSEA', aSmall: '', aBig: 'LIVERPOOL', strip: 'PREMIER LİG · 14. HAFTA',
    date: '5 ARALIK 2026 · 15:30 TSİ', venue: 'STAMFORD BRIDGE · LONDRA' },
  players: {
    mar: ['MARTÍNEZ', 'h'], ach: ['ACHEAMPONG', 'h'], cai: ['CAICEDO', 'h'], col: ['COLWILL', 'h'], cha: ['CHAVARRÍA', 'h'],
    lav: ['LAVIA', 'h'], hen: ['HENDERSON', 'h'], est: ['ESTÊVÃO', 'h'], pal: ['PALMER', 'h'], rog: ['ROGERS', 'h'], eme: ['EMEGHA', 'h'],
    ali: ['ALISSON', 'a'], ara: ['ARAUJO', 'a'], jac: ['JACQUET', 'a'], vvd: ['VAN DIJK', 'a'], ker: ['KERKEZ', 'a'],
    szo: ['SZOBOSZLAI', 'a'], mac: ['MAC ALLISTER', 'a'], ngu: ['NGUMOHA', 'a'], wir: ['WIRTZ', 'a'], bar: ['BARCOLA', 'a'], isa: ['ISAK', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 8, a: 3, hw: .4, aw: 1, suffix: '.' },
      { label: 'SON 5 LİG MAÇI · GOL', h: 7, a: 10, hw: .7, aw: 1 },
      { label: 'SON 5 LİG MAÇI · YEDİĞİ', h: 9, a: 4, hw: 1, aw: .44 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: "3 maçlık yenilgi serisini Palace'a 90+4 ve 90+6'da bulduğu gollerle 2-1 kazanarak bitirdi" },
      { side: 'a', title: 'FORM', body: 'Ligde 4 maçtır yenilmiyor. 6 deplasmanda 14 puanla ligin en iyi deplasman takımı' },
      { side: 'h', title: 'EKSİKLER', body: 'Reece James, Lacroix, Hato ve Gittens yok. João Pedro şüpheli' },
      { side: 'a', title: 'EKSİKLER', body: 'Gravenberch, Ekitiké ve Bradley yok. Gakpo ve Araujo şüpheli' }
    ],
    footer: "LIVERPOOL, STAMFORD BRIDGE'DEKİ SON 5 LİG MAÇINI KAZANAMADI",
    caption: "Opta'ya göre Liverpool %41,4 ile favori. Ama son iki karşılaşma 1-1 bitti ve iki takım da son lig maçını uzatma dakikalarında kazandı."
  },
  lineup: {
    formH: 'CHELSEA · 4-2-3-1', formA: 'LIVERPOOL · 4-2-3-1',
    kickoff: {
      mar: [.5, .95], ach: [.84, .80], cai: [.62, .85], col: [.38, .85], cha: [.16, .80], lav: [.60, .70], hen: [.40, .70],
      est: [.84, .60], pal: [.5, .62], rog: [.16, .60], eme: [.5, .545],
      ali: [.5, .05], ara: [.16, .20], jac: [.38, .15], vvd: [.62, .15], ker: [.84, .20], szo: [.40, .30], mac: [.60, .30],
      ngu: [.18, .40], wir: [.5, .36], bar: [.82, .40], isa: [.5, .455]
    },
    caption: "6 kaynağın çoğunluğu. Şüpheli: sol kanat Rogers/Neto, forvet Emegha/Welbeck; Liverpool'da sağ bek Araujo/Frimpong. Isak dinlendirilebilir."
  },
  cards: [
    { name: 'ESTÊVÃO', side: 'h', role: 'CHELSEA · SAĞ KANAT', line: "Palace'a 96. dakikada galibiyet golünü attı.",
      fig: { shirtName: 'ESTÊVÃO', num: '41', skin: '#C08A62', skinD: '#9A6A48', hair: '#1A1412', hairL: '#3A2A22', hairCover: .44, curly: true } },
    { name: 'PALMER', side: 'h', role: 'CHELSEA · 10 NUMARA', line: '3 gol, 3 asist, 28 kilit pas. Son 4 lig maçında gol katkısı yok.',
      fig: { shirtName: 'PALMER', num: '10', skin: '#F0CDB2', skinD: '#CFA58A', hair: '#8A5A32', hairL: '#B07A48', hairCover: .46 } },
    { name: 'WIRTZ', side: 'a', role: 'LIVERPOOL · 10 NUMARA', line: 'Son 7 maçta 7 gol. Ligde 5 asist ve 42 kilit pas.',
      fig: { shirtName: 'WIRTZ', num: '7', skin: '#F1CDB4', skinD: '#CFA58A', hair: '#4A3324', hairL: '#6E4E36', hairCover: .48 } },
    { name: 'BARCOLA', side: 'a', role: 'LIVERPOOL · SOL KANAT', line: "Sunderland'e 95. dakikada galibiyet golünü attı.",
      fig: { shirtName: 'BARCOLA', num: '29', skin: '#5A3A28', skinD: '#3F281B', hair: '#0E0B0A', hairL: '#221A16', hairCover: .40, curly: true } }
  ],
  cardsCaption: "Chelsea'de Estêvão ile Palmer, Liverpool'da Wirtz ile Barcola maçın kaderini belirleyebilir.",
  scen: [],
  pred: {
    probLabel: 'OPTA SÜPER BİLGİSAYARI · KAZANMA OLASILIĞI',
    probs: [{ label: 'CHE', v: 33, side: 'h' }, { label: 'X', v: 25.6, side: null }, { label: 'LIV', v: 41.4, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: "Liverpool, Caicedo'nun stopere çekilmesiyle boşalan orta alanda Wirtz'i bulur ve sol kanattan Acheampong'u zorlar. Ligin en golcü ev sahibi Chelsea bir gol bulur, ligin en iyi deplasman takımı farkı yaratır." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Liverpool Stamford Bridge'deki son 5 lig maçını kazanamadı, son iki karşılaşma 1-1 bitti. Chelsea geçişte Kerkez'in arkasını kullanırsa puanlar paylaşılır." },
    breakLabel: 'KIRILMA NOKTASI: SON DAKİKALAR', breakMin: 88
  }
};

// ---- Scenario 1: Wirtz between the lines (Caicedo at CB leaves Henderson–Lavia exposed) -> through ball for Isak
M.scen.push({
  base: { ali: [.5, .08], ara: [.20, .40], jac: [.40, .32], vvd: [.60, .32], ker: [.84, .50], szo: [.42, .52], mac: [.58, .50],
    wir: [.64, .60], ngu: [.18, .64], bar: [.82, .66], isa: [.48, .76],
    mar: [.5, .95], ach: [.80, .81], cai: [.60, .82], col: [.40, .82], cha: [.20, .81], hen: [.42, .66], lav: [.58, .65],
    pal: [.52, .54], est: [.80, .58], rog: [.24, .58], eme: [.50, .44] },
  moves: [[0.5, 1.4, 'wir', [.52, .73]], [0.6, 1.4, 'lav', [.62, .62]], [0.6, 1.4, 'hen', [.40, .62]],
    [1.6, 2.4, 'cai', [.59, .79]], [1.6, 2.4, 'wir', [.52, .75]], [2.0, 3.1, 'isa', [.45, .90]], [2.2, 3.2, 'col', [.37, .88]],
    [2.0, 3.0, 'bar', [.70, .77]], [2.4, 3.4, 'mar', [.47, .93]]],
  ball: [[0, 'mac'], [1.0, 'mac'], [1.5, 'wir'], [2.5, 'wir'], [2.95, [.45, .89]], [3.1, 'isa'], [3.3, 'isa'], [3.65, [.52, 1.005]]],
  lines: [[0.3, 2.4, ['cha', 'col', 'cai', 'ach'], 'CHELSEA SAVUNMA ÇİZGİSİ']],
  zones: [[0.7, 2.6, [.52, .73, 'danger'], .10, .045, 'ÇİZGİLER ARASI']],
  runs: [['wir', 0.5, 1.4, 'run'], ['wir', 1.6, 2.4, 'drib'], ['isa', 2.0, 3.1, 'run']],
  hls: [[0.5, 9, 'wir'], [1.4, 2.6, 'cai'], [2.0, 9, 'isa']],
  flashes: [[1.5, 2.4, 'BOŞ ALAN', 'danger', 'CAICEDO STOPERDE'], [3.7, 5.5, 'GOL FIRSATI', 'danger', 'WIRTZ → ISAK']],
  cam: [[0, { x: .52, y: .64, dist: 78, el: 58, yaw: -6 }], [1.5, { x: .52, y: .72, dist: 66, el: 54, yaw: -4 }], [3.0, { x: .50, y: .82, dist: 62, el: 52, yaw: -2 }], [8.5, { x: .50, y: .83, dist: 66, el: 54, yaw: 0 }]],
  kicker: "SENARYO 1 · LIVERPOOL'UN SİLAHI", title: 'ÇİZGİLER ARASINDA WIRTZ',
  cap: "Caicedo stopere çekilince orta saha Henderson–Lavia'ya kalıyor; Rotowire bunun Wirtz'e alan açacağını yazdı. Isak 7 golle takımın golcüsü."
});

// ---- Scenario 2: Liverpool left flank 2v1 (Barcola + Kerkez) vs makeshift RB Acheampong -> cut-back to Szoboszlai
M.scen.push({
  base: { ali: [.5, .06], ara: [.20, .42], jac: [.40, .34], vvd: [.60, .34], ker: [.86, .58], szo: [.44, .60], mac: [.58, .56],
    wir: [.52, .70], ngu: [.24, .72], bar: [.84, .70], isa: [.46, .80],
    mar: [.5, .95], ach: [.80, .78], cai: [.60, .84], col: [.42, .84], cha: [.22, .80], hen: [.44, .70], lav: [.60, .70],
    est: [.78, .62], pal: [.52, .56], rog: [.24, .60], eme: [.50, .46] },
  moves: [[0.4, 1.2, 'bar', [.74, .74]], [0.6, 1.4, 'ach', [.75, .78]], [0.5, 1.8, 'ker', [.88, .85]], [0.8, 2.0, 'est', [.84, .74]],
    [1.8, 2.3, 'ker', [.86, .90]], [1.4, 2.6, 'szo', [.60, .81]], [1.6, 2.6, 'isa', [.50, .89]], [1.8, 2.6, 'cai', [.58, .90]],
    [1.8, 2.6, 'col', [.46, .91]], [1.6, 2.8, 'lav', [.62, .75]], [1.8, 2.6, 'ach', [.82, .86]], [1.4, 2.6, 'wir', [.70, .82]]],
  ball: [[0, 'bar'], [0.4, 'bar'], [1.2, 'bar'], [1.7, 'ker'], [2.3, 'ker'], [2.7, 'szo'], [2.85, 'szo'], [3.2, [.55, 1.005]]],
  zones: [[0.3, 1.9, [.84, .80, 'danger'], .07, .07, "2'YE 1"], [1.6, 3.6, [.60, .81, 'danger'], .07, .04, 'GERİ PAS ALANI']],
  runs: [['bar', 0.4, 1.2, 'drib'], ['ker', 0.5, 1.8, 'run'], ['szo', 1.4, 2.6, 'run']],
  hls: [[0, 1.8, 'bar'], [0.5, 2.6, 'ker'], [0.4, 2.0, 'ach'], [2.2, 9, 'szo']],
  flashes: [[0.1, 0.8, '2V1', 'danger', 'BARCOLA + KERKEZ'], [3.3, 5.1, 'GOL FIRSATI', 'danger', 'KERKEZ → SZOBOSZLAI']],
  cam: [[0, { x: .72, y: .70, dist: 72, el: 56, yaw: 10 }], [1.6, { x: .74, y: .80, dist: 64, el: 52, yaw: 10 }], [2.8, { x: .64, y: .84, dist: 60, el: 50, yaw: 6 }], [8.5, { x: .62, y: .85, dist: 64, el: 52, yaw: 6 }]],
  kicker: 'SENARYO 2 · KANAT BİNDİRMESİ', title: "SOL KANATTA 2'YE 1",
  cap: "Reece James yok; sağ bekte stoper Acheampong oynuyor. Rotowire, Barcola–Kerkez kanadını Liverpool'un en net yolu olarak gösteriyor."
});

// ---- Scenario 3: Chelsea transition — Lavia wins it, Palmer releases Estêvão into the space behind Kerkez
M.scen.push({
  base: { ali: [.5, .06], ara: [.18, .40], jac: [.40, .32], vvd: [.60, .32], ker: [.84, .70], szo: [.44, .52], mac: [.56, .58],
    wir: [.50, .66], ngu: [.20, .70], bar: [.70, .74], isa: [.48, .78],
    mar: [.5, .95], ach: [.80, .80], cai: [.58, .84], col: [.42, .84], cha: [.20, .80], hen: [.42, .68], lav: [.60, .66],
    pal: [.50, .50], est: [.84, .52], rog: [.22, .56], eme: [.50, .42] },
  moves: [[0.5, 1.0, 'lav', [.57, .61]], [1.0, 1.7, 'pal', [.52, .47]], [1.2, 2.6, 'mac', [.53, .50]], [1.4, 3.6, 'ker', [.84, .50]],
    [2.0, 3.0, 'est', [.80, .30]], [3.0, 3.8, 'est', [.68, .18]], [2.0, 3.4, 'eme', [.45, .23]], [2.4, 3.6, 'vvd', [.76, .27]],
    [2.4, 3.6, 'jac', [.58, .20]], [2.2, 3.4, 'rog', [.30, .30]], [3.4, 4.2, 'ali', [.55, .05]]],
  ball: [[0, 'szo'], [0.55, 'szo'], [0.95, [.57, .61]], [1.0, 'lav'], [1.4, 'lav'], [1.8, 'pal'], [2.1, 'pal'], [2.95, 'est'], [3.8, 'est'], [4.2, [.46, -.005]]],
  zones: [[1.2, 3.2, [.82, .32, 'acc'], .09, .08, "KERKEZ'İN ARKASI"]],
  runs: [['est', 2.0, 3.0, 'run'], ['est', 3.0, 3.8, 'drib'], ['eme', 2.0, 3.4, 'run'], ['ker', 1.4, 3.6, 'run']],
  hls: [[0.5, 1.6, 'lav'], [1.6, 2.4, 'pal'], [2.0, 9, 'est'], [1.4, 3.0, 'ker']],
  flashes: [[1.0, 1.9, 'TOP KAZANILDI', 'acc', 'LAVIA'], [2.4, 3.3, 'GEÇİŞ', 'acc', 'PALMER → ESTÊVÃO'], [4.3, 6.0, 'GOL FIRSATI', 'acc', 'ESTÊVÃO ŞUTU']],
  goldAfter: 4.2,
  cam: [[0, { x: .58, y: .60, dist: 78, el: 58, yaw: 8 }], [1.6, { x: .64, y: .46, dist: 76, el: 56, yaw: 10 }], [3.0, { x: .66, y: .28, dist: 66, el: 54, yaw: 8 }], [8.5, { x: .62, y: .22, dist: 66, el: 54, yaw: 6 }]],
  kicker: "SENARYO 3 · CHELSEA'NİN SİLAHI", title: "GEÇİŞTE KERKEZ'İN ARKASI",
  cap: "Chelsea 7 iç saha maçında 16 golle ligin en golcü ev sahibi. Liverpool bekleri hücuma çıktığında arkada kalan alan Estêvão'nun."
});
