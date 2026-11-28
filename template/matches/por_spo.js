// FC Porto vs Sporting CP — Liga Portugal Betclic 2026-27, 12. hafta, 29 Nov 2026, 20:30 Lizbon / 23:30 TSİ
// Kaynaklar: Observador, Flashscore.pt, DAZN PT, Diadejogo (muhtemel 11), A Bola / Record / Notícias ao Minuto (basın toplantıları),
// UEFA kadro listeleri (numaralar), Wikipedia 2026-27 Primeira Liga (puan durumu), Observador/A Bola/DN maç raporları, Vavel + ligaportugal.pt (istatistik).
window.M = {
  theme: {
    acc: '#FFB627', danger: '#FF3D8B',
    h: { code: 'POR', name: 'PORTO', col: '#0B4EA2', colD: '#062E66', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#FFFFFF',
      tok: ['#8DB8F5', '#0B4EA2', '#062E66'], tokRim: '#FFFFFF', tagBar: '#0B4EA2', run: '#8DB8F5', trail: '#6FA8FF',
      intro: ['#062E66', '#0B4EA2'], introText: '#FFFFFF', card: ['#0B4EA2', '#041A3D'], glow: '#9CC3FF',
      shirt: '#F4F6FA', shirtD: '#B9C2D0', stripes: 'rgba(11,78,162,.96)', sleeves: '#0B4EA2', trim: '#0B4EA2', numCol: '#E1251B', numStroke: '#FFFFFF' },
    a: { code: 'SCP', name: 'SPORTING', col: '#00875A', colD: '#00563A', ink: '#FFFFFF', textCol: '#3FD69A', stripe: '#FFFFFF',
      tok: ['#7FE0B8', '#00875A', '#00563A'], tokRim: '#FFFFFF', tagBar: '#00875A', run: '#7FE0B8', trail: '#3FD69A',
      intro: ['#00563A', '#00875A'], introText: '#FFFFFF', card: ['#00754E', '#00301F'], glow: '#8CF0C6',
      shirt: '#00875A', shirtD: '#00563A', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#00563A' }
  },
  hud: { comp: 'LIGA PORTUGAL · 12. HAFTA' },
  intro: { hSmall: 'FC', hBig: 'PORTO', aSmall: '', aBig: 'SPORTING', strip: 'LIGA PORTUGAL · 12. HAFTA · O CLÁSSICO',
    date: '29 KASIM 2026 · 23:30 TSİ', venue: 'ESTÁDIO DO DRAGÃO · PORTO' },
  players: {
    dco: ['D. COSTA', 'h'], alb: ['A. COSTA', 'h'], bed: ['BEDNAREK', 'h'], kiw: ['KIWIOR', 'h'], zai: ['ZAIDU', 'h'],
    ros: ['ROSARIO', 'h'], fro: ['FROHOLDT', 'h'], vei: ['VEIGA', 'h'], pep: ['PEPÊ', 'h'], sam: ['SAMU', 'h'], bor: ['BORJA', 'h'],
    kai: ['KAIQUE', 'a'], fre: ['FRESNEDA', 'a'], qua: ['QUARESMA', 'a'], ina: ['INÁCIO', 'a'], max: ['MAXI', 'a'],
    alt: ['ALTIMIRA', 'a'], and: ['ANDERSEN', 'a'], dou: ['DOUMBIA', 'a'], cat: ['CATAMO', 'a'], ira: ['IRANKUNDA', 'a'], sua: ['SUÁREZ', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 1, a: 3, hw: 1, aw: .6, suffix: '.' },
      { label: 'PUAN', h: 33, a: 24, hw: 1, aw: .73 },
      { label: 'YEDİĞİ GOL', h: 5, a: 11, hw: .45, aw: 1 }
    ],
    chips: [
      { side: 'h', title: 'SERİ', body: "Ligde 11'de 11 galibiyet, averaj 27-5. Farioli 12. galibiyet peşinde" },
      { side: 'a', title: 'FORM', body: "Paulo Fonseca'nın 4. maçı. Son 5 maçta yenilgi yok; Man Utd ile 2-2" },
      { side: 'h', title: 'EKSİKLER', body: 'Smalling, Vasco Sousa ve Gabriel Mec yok. Hücumcuların hepsi hazır' },
      { side: 'a', title: 'EKSİKLER', body: 'Ioannidis sakat. Debast ve Nuno Santos döndü ama maç eksiği var' }
    ],
    footer: "SPORTING 2016'DAN BERİ DRAGÃO'DA KAZANAMADI",
    caption: "Lider Porto, üçüncü Sporting'in 9 puan önünde. Şubat'taki Dragão maçı 1-1 bitti; Suárez eşitliği 90+10'da penaltı dönüşünde buldu."
  },
  lineup: {
    formH: 'PORTO · 4-3-3', formA: 'SPORTING · 4-3-3',
    kickoff: {
      dco: [.5, .95], alb: [.84, .80], bed: [.62, .85], kiw: [.38, .85], zai: [.16, .80], ros: [.5, .72], fro: [.34, .65], vei: [.66, .65],
      pep: [.84, .56], sam: [.5, .53], bor: [.16, .56],
      kai: [.5, .05], fre: [.16, .20], qua: [.38, .15], ina: [.62, .15], max: [.84, .20], alt: [.5, .28], and: [.34, .35], dou: [.66, .36],
      cat: [.16, .44], ira: [.84, .44], sua: [.5, .47]
    },
    caption: "Observador, Flashscore, DAZN, Diadejogo çoğunluğu. Şüpheli: forvet Samu/A. Silva, sol kanat Borja/Pietuszewski; Sporting'de kale Kaique/R. Silva, stoper Quaresma/Ba."
  },
  cards: [
    { name: 'GABRI VEIGA', side: 'h', role: 'PORTO · ORTA SAHA', line: "5 gol, 4 asist. Bednarek'in Napoli'ye attığı kafa golü onun kornerinden.",
      fig: { shirtName: 'GABRI VEIGA', num: '10', skin: '#E6BE9E', skinD: '#C29678', hair: '#2E2118', hairL: '#4A3628', hairCover: .48 } },
    { name: 'PEPÊ', side: 'h', role: 'PORTO · SAĞ KANAT', line: "Ligde 6 asistle asist liderlerinden. Karşısında Maxi Araújo olacak.",
      fig: { shirtName: 'PEPÊ', num: '11', skin: '#7A5038', skinD: '#5B3A28', hair: '#120E0C', hairL: '#2A201A', hairCover: .36 } },
    { name: 'SUÁREZ', side: 'a', role: 'SPORTING · SANTRFOR', line: "Ligde 9 gol. Man Utd'ye sağdan gelen ortayı rövaşatayla gole çevirdi.",
      fig: { shirtName: 'SUÁREZ', num: '97', skin: '#B9835C', skinD: '#936343', hair: '#15100D', hairL: '#2E241D', hairCover: .4 } },
    { name: 'G. INÁCIO', side: 'a', role: 'SPORTING · KAPTAN · STOPER', line: "Oyun kurulumu ondan başlıyor; Porto presinin ilk hedefi o.",
      fig: { shirtName: 'INÁCIO', num: '25', skin: '#EAC3A6', skinD: '#C79A7C', hair: '#3A2A1E', hairL: '#57402E', hairCover: .52 } }
  ],
  cardsCaption: "Porto'da Veiga ve Pepê oyunu kuruyor; Sporting'de Suárez bitiriyor, Inácio'nun ilk pası Porto presinin hedefi olacak.",
  scen: [],
  pred: {
    consensusLabel: 'BASIN KONSENSÜSÜ (OBSERVADOR · DAZN)', consensus: 'PORTO FAVORİ · İKİ HOCA DA FAVORİLİĞİ REDDEDİYOR',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: "Porto adam adama presle Sporting'in ilk pasını hedefler, duran topta da ligin en etkilisi. Suárez bir gol bulur ama seri 12 maça, fark 12 puana çıkar." },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: "Sporting son iki Dragão maçında yenilmedi (1-1, 0-0). Fonseca'nın orta saha dörtgeni ilk pres hattını aşarsa Fresneda–Suárez yolu skoru dengeler." },
    breakLabel: "KIRILMA NOKTASI: SPORTING'İN İLK PASI", breakMin: null
  }
};

// ---- Scenario 1: Porto man-to-man press on Sporting's build-up -> Veiga intercepts Inácio's pass
M.scen.push({
  base: { kai: [.5, .04], qua: [.32, .09], ina: [.68, .09], fre: [.10, .20], max: [.90, .20], alt: [.5, .19], and: [.40, .30], dou: [.60, .31], cat: [.14, .40], ira: [.86, .40], sua: [.5, .44],
    sam: [.50, .15], bor: [.26, .19], pep: [.78, .19], fro: [.42, .27], vei: [.58, .27], ros: [.52, .36], alb: [.84, .40], zai: [.16, .40], bed: [.60, .54], kiw: [.40, .54], dco: [.5, .84] },
  moves: [[0.9, 1.7, 'pep', [.72, .115]], [1.0, 1.8, 'sam', [.58, .085]], [1.2, 1.95, 'vei', [.56, .19]], [1.0, 1.9, 'alt', [.50, .17]],
    [2.0, 2.6, 'vei', [.54, .12]], [2.0, 2.9, 'sam', [.46, .07]], [1.9, 2.8, 'qua', [.40, .07]], [2.0, 2.9, 'ina', [.60, .07]], [1.0, 1.9, 'bor', [.22, .14]]],
  ball: [[0, 'kai'], [0.5, 'kai'], [0.95, 'ina'], [1.7, 'ina'], [1.95, [.56, .18]], [2.0, 'vei'], [2.6, 'vei'], [2.95, 'sam'], [3.2, 'sam'], [3.55, [.47, -.005]]],
  zones: [[0.6, 2.2, [.62, .13, 'acc'], .13, .07, 'ADAM ADAMA PRES']],
  runs: [['pep', 0.9, 1.7, 'run'], ['vei', 1.2, 1.95, 'run'], ['vei', 2.0, 2.6, 'drib'], ['sam', 2.0, 2.9, 'run']],
  hls: [[0.9, 2.0, 'pep'], [0.9, 2.0, 'ina'], [1.2, 9, 'vei'], [2.6, 9, 'sam']],
  flashes: [[2.0, 2.8, 'TOP KAZANILDI', 'acc', 'VEIGA ARAYA GİRİYOR'], [3.7, 5.5, 'GOL FIRSATI', 'acc', 'VEIGA → SAMU']],
  cam: [[0, { x: .60, y: .20, dist: 70, el: 56, yaw: 6 }], [1.8, { x: .62, y: .16, dist: 64, el: 52, yaw: 6 }], [3.0, { x: .54, y: .11, dist: 60, el: 50, yaw: 2 }], [8.5, { x: .54, y: .12, dist: 64, el: 52, yaw: 2 }]],
  kicker: "SENARYO 1 · PORTO'NUN SİLAHI", title: 'ADAM ADAMA PRES, KAPILAN TOP',
  cap: "Sporting, Man Utd ile 2-2'de kendi bölgesinde 16 top kaybetti. Fonseca, Porto'nun adam adama presini modern futbolun en zor senaryosu sayıyor: anahtar ilk pası kurtarmak."
});

// ---- Scenario 2: Porto corner — Samu decoy to the near post, Bednarek attacks the space
M.scen.push({
  base: { vei: [.985, .01], sam: [.46, .12], bed: [.56, .16], kiw: [.40, .14], ros: [.62, .10], bor: [.30, .08], pep: [.72, .16], fro: [.52, .24], zai: [.30, .28], alb: [.66, .36], dco: [.5, .90],
    kai: [.50, .025], ina: [.47, .085], qua: [.57, .085], fre: [.38, .065], max: [.66, .045], alt: [.55, .13], and: [.44, .14], dou: [.72, .20], cat: [.22, .24], ira: [.80, .28], sua: [.50, .20] },
  moves: [[0.6, 1.6, 'bed', [.49, .095]], [0.6, 1.6, 'alt', [.535, .115]], [0.6, 1.5, 'sam', [.38, .07]], [0.6, 1.5, 'fre', [.36, .05]], [0.6, 1.5, 'ina', [.43, .06]],
    [0.6, 1.4, 'kiw', [.60, .06]], [0.6, 1.4, 'qua', [.62, .075]], [1.6, 2.2, 'kai', [.46, .015]]],
  ball: [[0, 'vei'], [0.8, 'vei'], [1.7, [.49, .095], { h: 4 }], [1.75, [.49, .095], { h: 2 }], [2.1, [.44, -.005], { h: 1 }]],
  zones: [[0.6, 3.6, [.49, .095, 'acc'], .07, .035]],
  runs: [['bed', 0.6, 1.6, 'run'], ['sam', 0.6, 1.5, 'run']],
  hls: [[0, 1.0, 'vei'], [0.6, 1.8, 'sam'], [0.6, 9, 'bed']],
  flashes: [[0.9, 1.8, 'KORNER', 'acc', 'SAMU YEM KOŞUSU'], [2.3, 4.0, 'KAFA VURUŞU', 'acc', 'BEDNAREK']],
  goldAfter: 2.2,
  cam: [[0, { x: .62, y: .09, dist: 58, el: 58, yaw: 6 }], [1.2, { x: .55, y: .06, dist: 50, el: 56, yaw: 4 }], [2.2, { x: .50, y: .05, dist: 48, el: 56, yaw: 2 }], [8.5, { x: .52, y: .05, dist: 52, el: 56, yaw: 2 }]],
  kicker: 'SENARYO 2 · DURAN TOP', title: 'KORNERDE BOŞALAN ALAN',
  cap: "Porto ligde duran toptan 4 gol attı, hiç yemedi. Napoli'yi 4-1 yendikleri maçta Bednarek ve Kiwior kornerden kafayla skor buldu."
});

// ---- Scenario 3: Sporting's weapon — Catamo holds, Fresneda overlaps past Zaidu, far-post cross to Suárez
M.scen.push({
  base: { sua: [.50, .66], dou: [.46, .56], cat: [.16, .56], ira: [.84, .58], alt: [.54, .42], and: [.40, .44], fre: [.16, .44], max: [.80, .40], ina: [.60, .30], qua: [.40, .30], kai: [.5, .06],
    dco: [.5, .95], zai: [.18, .72], kiw: [.40, .80], bed: [.58, .80], alb: [.80, .74], ros: [.54, .66], fro: [.40, .64], vei: [.62, .54], bor: [.26, .54], sam: [.50, .50], pep: [.76, .55] },
  moves: [[1.2, 1.9, 'zai', [.18, .63]], [1.6, 2.6, 'fre', [.10, .82]], [2.0, 3.0, 'zai', [.14, .76]], [1.6, 2.8, 'bor', [.18, .66]],
    [2.4, 3.5, 'sua', [.66, .88]], [2.4, 3.4, 'alb', [.72, .86]], [2.4, 3.4, 'bed', [.56, .87]], [2.4, 3.4, 'kiw', [.44, .86]], [2.0, 3.2, 'dou', [.40, .80]], [1.2, 2.4, 'ros', [.44, .74]]],
  ball: [[0, 'and'], [0.5, 'and'], [1.0, 'cat'], [1.9, 'cat'], [2.5, [.10, .81]], [2.55, 'fre'], [2.9, 'fre'], [3.5, [.66, .88], { h: 3 }], [3.55, 'sua'], [3.9, [.53, 1.005], { h: 1.2 }]],
  lines: [[0.4, 2.0, ['zai', 'kiw', 'bed', 'alb'], 'PORTO SAVUNMA ÇİZGİSİ']],
  zones: [[2.6, 4.0, [.66, .88, 'danger'], .07, .04, 'ARKA DİREK']],
  runs: [['fre', 1.6, 2.6, 'run'], ['sua', 2.4, 3.5, 'run']],
  hls: [[1.0, 2.5, 'cat'], [1.6, 3.2, 'fre'], [1.2, 3.0, 'zai'], [2.4, 9, 'sua']],
  flashes: [[1.9, 2.7, 'BİNDİRME', 'danger', 'FRESNEDA · ZAIDU ARKASI'], [3.9, 5.7, 'GOL FIRSATI', 'danger', 'FRESNEDA → SUÁREZ']],
  cam: [[0, { x: .32, y: .58, dist: 76, el: 56, yaw: -10 }], [1.6, { x: .26, y: .66, dist: 68, el: 52, yaw: -12 }], [3.0, { x: .42, y: .82, dist: 62, el: 48, yaw: -6 }],
    [4.0, { x: .52, y: .85, dist: 60, el: 48, yaw: -2 }], [8.5, { x: .52, y: .84, dist: 66, el: 50, yaw: -2 }]],
  kicker: "SENARYO 3 · SPORTING'İN SİLAHI", title: 'BİNDİRME VE ARKA DİREK',
  cap: "Suárez, Man Utd'ye karşı sağdan gelen ortayı rövaşatayla gole çevirdi; ligde 9 golü var. Feyenoord da Porto'nun sol kanadında Zaidu'yu sık sık zorladı."
});

// ---- Seslendirme metni (voice.py)
M.vo = {
  intro: 'Dragão\'da dev klasik: Porto, Sporting\'i ağırlıyor.',
  context: 'Porto ligde on bir maçın on birini kazandı. Sporting dokuz puan geride, Fonseca ile yenilmiyor.',
  lineups: 'İki takım da dört üç üçle başlıyor. Porto\'da forvet ve sol kanat şüpheli.',
  cards: 'Veiga ve Pepê bir yanda; Suárez ve kaptan Inácio öbür yanda.',
  s1: 'Porto adam adama basıyor. Sporting\'in ilk pası kesilirse, Veiga araya girer, Samu bitirir.',
  s2: 'Porto duran topta ligin en iyisi. Samu yakın direğe çekiyor, Bednarek boşluğa kafayı vuruyor.',
  s3: 'Sporting\'in yolu sağ kanat. Fresneda bindiriyor, arka direkte Suárez bekliyor.',
  pred: 'Tahminimiz iki-bir Porto. Alternatif bir-bir. Bu bir tahmindir, bahis tavsiyesi değildir.'
};
