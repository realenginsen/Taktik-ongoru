// Manchester City vs Hull City — Premier League 2026-27, 16. hafta, 19 Dec 2026, 18:00 TSİ (15:00 GMT), Etihad Stadyumu
// Kaynaklar: mancity.com (maç önü: saat, Jakirović'in "sağlam temel, organizasyon" vurgusu; Maresca basın toplantısı 18.12),
// Sports Mole (City 11: Khusanov sağ bek, Dias–Guéhi, Anderson–Bouaddi, Ndiaye; Kovačić sakat), SI (Maresca: "Kovačić dışında herkes hazır"; Ndiaye),
// Rotowire (City 11: Ndiaye/Semenyo çelişkili; Hull 5-3-2: Tzolakis; Coyle, Ajayi, Egan, Mendy; Slater, Gourna-Douath, Crooks; Thomas, Ansah; tahmin 2-0),
// The False 9 (City: Semenyo, Cherki ihtimali; Hull: Norton-Cuffy sol kanat bek, Giles baldır sakatlığı 26 Ara'da döner; Jakirović: "Oynayabilirsek rekabet ederiz, şansımız var"),
// Khel Now (Hull 5-4-1, form, tahmin 3-1), Fantasy Football Scout (Jakirović basın toplantısı 17.12: McBurnie 3-4 hafta yok, Giles yok, Belloumi kadroda),
// Yahoo/CityXtra (H2H 16G 8B 6M, Hull 15 maçta 24 puan & 6 gol yememe), footballwebpages (15. hafta sonrası puan tablosu; City 20, Hull 14 gol yedi),
// The Football Xtra (Hull %32,1 topla oynama ligin en düşüğü; City iç sahada ilk 30 dk'da 6 gol yedi — Sports Mole; Hull orta blok + direkt kontra),
// 101GreatGoals (Hull 2-0 Spurs: Gourna-Douath top kazanımı → Crooks ortası, McBurnie penaltı), NBC/Yahoo (Hull 5-4 alçak blok, top kanada gidince "6-3"; Ajayi 1,93),
// DAZN (Tzolakis 66 kurtarış, %82; Hull kontrada Thomas, Belloumi), The Analyst (City 3-3 Chelsea: Chelsea'nin 2 golü duran toptan).
// NOT: Resmî 11'ler maçtan 1 saat önce açıklanır; 11'ler 5 basın kaynağının pozisyon bazında çoğunluğudur. Şüpheli: City sağ kanat Ndiaye/Semenyo, Hull sol kanat bek Norton-Cuffy.
window.M = {
  theme: {
    acc: '#C6FF3D', danger: '#FF3D6E',
    h: { code: 'MCI', name: 'MAN CITY', col: '#6CABDD', colD: '#2E6A9E', ink: '#0B1E3A', textCol: '#8CC8F0', stripe: '#FFFFFF', logo: 'mci',
      tok: ['#C4E3F8', '#6CABDD', '#3C7DB3'], tokRim: '#0B1E3A', tagBar: '#6CABDD', run: '#9BD0F5', trail: '#8CC8F0',
      intro: ['#3C7DB3', '#6CABDD'], introText: '#0B1E3A', card: ['#2E6A9E', '#0B1E3A'], glow: '#BFE0F7',
      shirt: '#6CABDD', shirtD: '#3C7DB3', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#0B1E3A' },
    a: { code: 'HUL', name: 'HULL CITY', col: '#F5A12D', colD: '#8A5508', ink: '#111111', textCol: '#FFB84D', stripe: '#111111', logo: 'hul',
      tok: ['#FFC872', '#F5A12D', '#A86A10'], tokRim: '#111111', tagBar: '#F5A12D', run: '#FFC266', trail: '#FFB84D',
      intro: ['#1A1206', '#F5A12D'], introText: '#FFFFFF', card: ['#A86A10', '#1A1206'], glow: '#FFD699',
      shirt: '#F5A12D', shirtD: '#A86A10', trim: '#111111', numCol: '#111111', numStroke: null }
  },
  compLogo: 'lig_pl',
  hud: { comp: 'PREMIER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'MAN CITY', aSmall: '', aBig: 'HULL CITY', strip: 'PREMIER LİG · 16. HAFTA',
    date: '19 ARALIK 2026 · 18:00 TSİ', venue: 'ETİHAD STADYUMU · MANCHESTER' },
  players: {
    don: ['DONNARUMMA', 'h'], khu: ['KHUSANOV', 'h'], dia: ['DIAS', 'h'], gue: ['GUÉHI', 'h'], gva: ['GVARDIOL', 'h'],
    and: ['ANDERSON', 'h'], bou: ['BOUADDI', 'h'], ndi: ['NDIAYE', 'h'], enz: ['E. FERNÁNDEZ', 'h'], dok: ['DOKU', 'h'], haa: ['HAALAND', 'h'],
    tzo: ['TZOLAKIS', 'a'], coy: ['COYLE', 'a'], aja: ['AJAYI', 'a'], ega: ['EGAN', 'a'], men: ['MENDY', 'a'], nor: ['NORTON-CUFFY', 'a'],
    sla: ['SLATER', 'a'], gou: ['GOURNA-DOUATH', 'a'], cro: ['CROOKS', 'a'], tho: ['S. THOMAS', 'a'], ans: ['ANSAH', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'MAN CITY · 4-2-3-1', formA: 'HULL CITY · 5-3-2',
    kickoff: {
      don: [.5, .95], khu: [.84, .80], dia: [.62, .85], gue: [.38, .85], gva: [.16, .80], and: [.40, .70], bou: [.60, .70],
      ndi: [.84, .60], enz: [.5, .62], dok: [.16, .60], haa: [.5, .545],
      tzo: [.5, .05], coy: [.12, .24], aja: [.31, .16], ega: [.5, .14], men: [.69, .16], nor: [.88, .24],
      sla: [.30, .32], gou: [.5, .30], cro: [.70, .32], tho: [.40, .44], ans: [.58, .455]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNLERİ', consensus: 'ROTOWIRE 2-0 · KHEL NOW 3-1',
    main: { tag: 'ANA SENARYO', score: '2 – 0', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Blok kayması — City sağa yüklenir, Hull'ın 5-4-1'i topun kanadına kayar (6-3), çapraz topla Doku solda Coyle ile bire bir
M.scen.push({
  base: { don: [.5, .90], gue: [.32, .60], dia: [.50, .62], khu: [.70, .58], gva: [.42, .48], and: [.58, .48], bou: [.68, .34], enz: [.40, .32], ndi: [.92, .28], dok: [.06, .30], haa: [.52, .21],
    tzo: [.5, .04], coy: [.14, .16], aja: [.32, .13], ega: [.50, .12], men: [.68, .13], nor: [.86, .16], sla: [.30, .26], gou: [.46, .25], cro: [.62, .26], tho: [.80, .27], ans: [.50, .40] },
  moves: [[0.2, 1.2, 'coy', [.30, .15]], [0.2, 1.2, 'aja', [.44, .13]], [0.2, 1.2, 'ega', [.58, .12]], [0.2, 1.2, 'men', [.72, .13]], [0.2, 1.2, 'nor', [.88, .20]],
    [0.2, 1.2, 'sla', [.48, .26]], [0.2, 1.2, 'gou', [.62, .25]], [0.2, 1.2, 'cro', [.74, .27]], [0.2, 1.2, 'tho', [.84, .24]], [0.3, 1.2, 'ans', [.62, .40]],
    [0.3, 1.1, 'bou', [.76, .30]], [0.3, 1.2, 'khu', [.80, .44]], [0.4, 1.2, 'enz', [.54, .30]],
    [1.6, 2.4, 'coy', [.18, .20]], [1.6, 2.4, 'sla', [.34, .24]], [1.4, 2.4, 'dok', [.06, .26]], [2.4, 3.1, 'dok', [.14, .17]], [2.4, 3.1, 'coy', [.17, .17]],
    [2.0, 3.0, 'haa', [.40, .10]], [2.0, 3.0, 'aja', [.40, .09]]],
  ball: [[0, 'and'], [0.5, 'bou'], [1.65, 'bou'], [2.35, 'dok', { h: 4 }], [3.1, 'dok']],
  bands: [[0, 9, ['coy', 'aja', 'ega', 'men', 'nor'], 'danger', 'BEŞLİ SAVUNMA'], [0, 9, ['sla', 'gou', 'cro', 'tho'], 'danger']],
  runs: [['dok', 2.4, 3.1, 'drib'], ['haa', 2.0, 3.0, 'run'], ['bou', 0.3, 1.1, 'run']],
  hls: [[0.4, 1.7, 'bou'], [1.4, 9, 'dok'], [1.6, 9, 'coy']],
  goldAfter: 1.7,
  cam: [[0, { x: .58, y: .36, dist: 86, el: 62, yaw: 0 }], [1.3, { x: .50, y: .30, dist: 96, el: 62, yaw: 0 }], [2.4, { x: .24, y: .24, dist: 72, el: 56, yaw: 0 }], [8.5, { x: .22, y: .20, dist: 68, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BLOK KAYMASI', title: 'BİR KANADA KAY, DOKU BİRE BİR'
});
// ---- Senaryo 2: Kanal koşusu — Doku Coyle'u çizgide tutar, Enzo Fernández bek–stoper arasına koşar, yerden geri pas: penaltı noktasında Bouaddi
M.scen.push({
  base: { don: [.5, .90], gue: [.32, .58], dia: [.50, .60], khu: [.70, .56], gva: [.30, .44], and: [.52, .48], bou: [.60, .32], enz: [.36, .30], ndi: [.92, .26], dok: [.06, .27], haa: [.52, .19],
    tzo: [.5, .04], coy: [.12, .16], aja: [.30, .13], ega: [.48, .12], men: [.66, .13], nor: [.86, .16], sla: [.28, .26], gou: [.44, .25], cro: [.60, .26], tho: [.78, .27], ans: [.48, .40] },
  moves: [[0.2, 0.9, 'dok', [.05, .20]], [0.3, 1.0, 'coy', [.09, .18]], [0.4, 1.0, 'sla', [.20, .30]], [0.5, 1.5, 'enz', [.22, .10]], [0.9, 1.7, 'aja', [.26, .10]],
    [1.2, 2.2, 'bou', [.42, .15]], [1.2, 2.2, 'haa', [.52, .07]], [1.4, 2.2, 'ega', [.50, .07]], [1.4, 2.2, 'men', [.58, .09]], [1.3, 2.2, 'gou', [.44, .22]], [1.4, 2.2, 'sla', [.30, .22]]],
  ball: [[0, 'and'], [0.4, 'gva'], [1.2, 'gva'], [1.55, 'enz'], [1.9, 'enz'], [2.3, 'bou'], [2.5, 'bou']],
  bands: [[0, 9, ['coy', 'aja', 'ega', 'men', 'nor'], 'danger', 'BEŞLİ SAVUNMA'], [0, 9, ['sla', 'gou', 'cro', 'tho'], 'w']],
  runs: [['enz', 0.5, 1.5, 'run'], ['bou', 1.2, 2.2, 'run'], ['haa', 1.2, 2.2, 'run']],
  hls: [[0.2, 1.2, 'dok'], [0.3, 1.4, 'coy'], [0.5, 9, 'enz'], [1.9, 9, 'bou']],
  goldAfter: 1.5,
  cam: [[0, { x: .34, y: .32, dist: 80, el: 60, yaw: 0 }], [1.2, { x: .28, y: .24, dist: 78, el: 60, yaw: 0 }], [2.2, { x: .36, y: .16, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .38, y: .14, dist: 68, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · KANAL KOŞUSU', title: 'ORTA DEĞİL, YERDEN GERİ PAS'
});
// ---- Senaryo 3: Hull'ın yolu — geçiş. Gourna-Douath topu kazanır, Ansah sırtı dönük tutar, Thomas Khusanov'un arkasına
M.scen.push({
  base: { don: [.5, .88], gue: [.32, .54], dia: [.50, .56], khu: [.70, .52], gva: [.42, .42], and: [.58, .42], bou: [.64, .26], enz: [.38, .24], dok: [.08, .22], ndi: [.90, .22], haa: [.52, .14],
    tzo: [.5, .04], coy: [.14, .14], aja: [.32, .12], ega: [.50, .11], men: [.68, .12], nor: [.86, .14], sla: [.34, .22], gou: [.58, .22], cro: [.74, .24], tho: [.84, .30], ans: [.52, .36] },
  moves: [[0.0, 0.3, 'gou', [.62, .25]], [0.2, 0.8, 'ans', [.58, .42]], [0.8, 2.2, 'tho', [.82, .66]], [2.2, 2.7, 'tho', [.74, .74]], [1.0, 2.4, 'cro', [.66, .56]],
    [1.0, 2.5, 'khu', [.76, .68]], [1.0, 2.5, 'dia', [.56, .72]], [1.0, 2.5, 'gue', [.40, .70]], [1.0, 2.3, 'and', [.60, .56]], [0.9, 2.0, 'bou', [.66, .40]], [2.5, 2.9, 'don', [.56, .86]]],
  ball: [[0, 'bou'], [0.3, 'gou'], [0.55, 'gou'], [0.85, 'ans'], [1.2, 'ans'], [2.0, 'tho', { h: 2 }], [2.7, 'tho']],
  bands: [[0, 9, ['gue', 'dia', 'khu'], 'w', 'CITY ÜÇLÜSÜ']],
  runs: [['tho', 0.8, 2.2, 'run'], ['tho', 2.2, 2.7, 'drib'], ['khu', 1.0, 2.5, 'run'], ['cro', 1.0, 2.4, 'run']],
  hls: [[0, 0.9, 'gou'], [0.6, 1.6, 'ans'], [0.8, 9, 'tho'], [1.0, 9, 'khu']],
  goldAfter: 1.0,
  cam: [[0, { x: .58, y: .34, dist: 80, el: 58, yaw: 0 }], [1.0, { x: .66, y: .48, dist: 84, el: 58, yaw: 0 }], [2.2, { x: .70, y: .64, dist: 72, el: 54, yaw: 0 }], [8.5, { x: .70, y: .68, dist: 68, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · HULL'IN YOLU", title: "KHUSANOV'UN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'PREMIER LİG · 16. HAFTA · 19 ARALIK 18:00',
  handle: '@demiralpgoals',
  cover: { top: 'PREMIER LİG', sub: '16. HAFTA' },
  table: { kicker: 'PREMIER LİG', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6, 7],
    rows: [{ pos: 2, side: 'h', name: 'MAN CITY', pts: 28 }, { pos: 6, side: 'a', name: 'HULL CITY', pts: 24 }],
    note: "Lider Arsenal 34 puan. Hull son 5 lig maçında 4 galibiyet aldı, Spurs'ü 2-0 yendi (footballwebpages, Rotowire)." },
  stats: [
    { big: '%32', kick: 'HULL · TOPLA OYNAMA', line: "Hull ligde en az topla oynayan takım. Spurs'ü %20 topla 2-0 yendi.", src: 'Kaynak: The Football Xtra, The False 9', side: 'a' },
    { big: '66', kick: 'TZOLAKIS · KURTARIŞ', line: 'Hull kalecisi 66 kurtarışla ligin zirvesinde, kurtarış oranı %82.', src: 'Kaynak: DAZN', side: 'a' },
    { big: '20', kick: 'CITY · 15 MAÇTA YEDİĞİ GOL', line: 'İlk yedinin en çok gol yiyen takımı City.', src: 'Kaynak: footballwebpages puan tablosu', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 5-3-2',
    missing: [{ pid: 'ans', lab: 'McBURNIE YOK', ly: -74, lx: 170 }, { pid: 'nor', lab: 'GILES YOK', ly: 74, lx: -120 }, { pid: 'bou', lab: 'KOVAČIĆ YOK', ly: 70, lx: 150 }],
    note: "Resmî 11'ler henüz açıklanmadı; 5 basın kaynağının çoğunluk tahmini. Şüpheli: City'de Ndiaye/Semenyo, Hull'da Norton-Cuffy.",
    // maç içi tahmini yerleşim: City topla 3-2-5 (Gvardiol orta sahaya, Bouaddi–Enzo yarı alanlarda, Doku–Ndiaye çizgide); Hull 5-4-1 alçak blok, Ansah tek
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'CITY 3-2-5, HULL 5-4-1 ALÇAK BLOK', camY: .38, dist: 124, el: 56,
      pos: {
        don: [.5, .84], gue: [.30, .57], dia: [.50, .59], khu: [.70, .57], gva: [.42, .46], and: [.58, .46],
        enz: [.36, .30], bou: [.64, .30], dok: [.05, .25], ndi: [.93, .25], haa: [.59, .20],
        tzo: [.5, .04], coy: [.12, .15], aja: [.31, .13], ega: [.5, .12], men: [.69, .13], nor: [.88, .15],
        sla: [.30, .25], gou: [.46, .24], cro: [.62, .25], tho: [.80, .26], ans: [.50, .38]
      },
      bands: [[['gue', 'dia', 'khu'], 'w', 'ÜÇLÜ KURULUM'], [['coy', 'aja', 'ega', 'men', 'nor'], 'danger'], [['sla', 'gou', 'cro', 'tho'], 'danger']],
      measure: { a: ['aja', 'ega', 'men'], h: ['gue', 'dia', 'khu'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -190, ly: 20 },
      draw: [
        { k: 'arrow', a: [.20, .64], b: [.40, .49], c: 'acc', at: .6, d: .3, lab: 'BEK İÇERİ', lx: -120, ly: 230 },
        { k: 'arrow', a: [.16, .52], b: [.06, .28], c: 'acc', at: 1.0, d: .3, lab: 'ÇİZGİDE', lx: 70, ly: 40 }
      ]
    }
  },
  verdictHead: 'CITY KAZANIR',
  altShort: "Hull geçişte ya da duran topta ilk golü bulursa, Tzolakis'li blok skoru 1-1'de tutar."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'MAN CITY', head: 'BİR KANADA KAY, DOKU BİRE BİR', result: 'BİRE BİR',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 4, focus: ['bou', 'dok', 'coy', 'tho'],
    note: "Top kanada gidince Hull'ın 5-4'ü 6-3'e döner, en yakın oyuncu savunmaya iner (NBC Sports). Bütün blok kayınca karşı kanat boşalır.",
    draw: [
      { k: 'arrow', a: [.40, .25], b: [.60, .25], c: 'w', at: 0, d: .4, lab: 'BLOK KAYIYOR', ly: -70 },
      { k: 'zone', pts: [[.02, .14], [.24, .14], [.24, .36], [.02, .36]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', lx: 130, ly: 130 },
      { k: 'arrow', a: 'bou', b: [.08, .28], c: 'acc', bend: .15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 150, ly: -70 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'MAN CITY', head: 'ORTA DEĞİL, YERDEN GERİ PAS', result: 'BOŞ ADAM',
  freeze: { at: 1.2, lead: 0, beats: 8, pad: 6, focus: ['dok', 'coy', 'enz', 'aja'],
    note: "Hull'ın stoperleri uzun: Ajayi 1,93, Mendy 1,88 (NBC Sports). Havadan orta yerine bek–stoper arasındaki kanal ve geri pas.",
    draw: [
      { k: 'arrow', a: [.12, .16], b: 'dok', c: 'w', at: 0, d: .35, lab: 'BEKİ TUTAR', lx: -10, ly: 120 },
      { k: 'circle', a: [.21, .12], r: 6, c: 'acc', at: .5, d: .35, lab: 'KANAL', lx: 150, ly: -90 },
      { k: 'arrow', a: 'gva', b: [.22, .11], c: 'acc', bend: .1, at: .95, d: .35, dash: true },
      { k: 'arrow', a: [.24, .10], b: [.42, .15], c: 'acc', bend: -.1, at: 1.35, d: .35, dash: true, lab: 'GERİ PAS', lx: 150, ly: 80 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'HULL CITY', head: "KHUSANOV'UN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.0, lead: 0, beats: 8, pad: 5, focus: ['gou', 'ans', 'tho', 'khu'],
    note: "City iç sahada ilk 30 dakikada 6 gol yedi (Sports Mole). Hull'ın Spurs'e attığı ilk gol de top kazanımından geldi.",
    draw: [
      { k: 'circle', a: [.80, .64], r: 9, c: 'danger', at: 0, d: .35, lab: "KHUSANOV'UN ARKASI", lx: -270, ly: 140 },
      { k: 'arrow', a: 'tho', b: [.82, .64], c: 'danger', bend: .05, at: .5, d: .4 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan}; isimlerin okunuşu ../voice/lexicon.json)
M.voMood = {};
M.vo = {
  cover: "Premier Lig'de sürpriz konuk: Hull{Hal} City, Etihad'a geliyor.",
  table: "City yirmi sekiz puanla ikinci. Hull{Hal} ise yirmi dört puanla altıncı; arada sadece dört puan var.",
  stat1: "Hull{Hal} ligde en az topla oynayan takım: maç başı yüzde otuz iki.",
  stat2: "Kalecileri Tzolakis{Tsolakis}, altmış altı kurtarışla ligin zirvesinde.",
  stat3: "City ise on beş maçta yirmi gol yedi; ilk yedinin en kötüsü.",
  shape: "Kâğıt üstünde City dört iki üç bir, Hull{Hal} beş üç iki. Hull'da{Hal'da} golcü McBurnie{Makbörni} sakat. Ama sahada City üçlü kurar: Gvardiol orta sahaya girer, Doku ve Ndiaye{Ndiyaye} çizgiye açılır. Hull{Hal} ise beş dört bire, ceza sahasının önüne çekilir.",
  s1: "Birinci yol blok kayması. Top kanada gidince Hull'ın{Hal'ın} en yakın oyuncusu savunmaya iner, bütün blok o tarafa kayar. Karşı kanat boşalır: tek çapraz topla Doku, Coyle{Koyl} ile bire bir kalır.",
  s2: "İkinci yol kanal koşusu. Hull'ın{Hal'ın} stoperleri uzun boylu, havadan orta işe yaramaz. Doku beki çizgide tutar, Enzo Fernández bek ile stoper arasına koşar. Oradan yerden geri pas: Bouaddi{Buaddi} penaltı noktasında boş.",
  s3: "Hull'ın{Hal'ın} yolu ise geçiş. Orta saha topu kazanır, forvet Ansah{Ansa} topu saklar. Sorba Thomas{Tomas}, Khusanov'un{Husanov'un} arkasına koşar ve City geriye koşmak zorunda kalır.",
  verdict: "Benim tahminim iki sıfır City. Ama ilk golü Hull{Hal} bulursa, maç bir bire gider.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
