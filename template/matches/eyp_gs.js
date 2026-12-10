// Eyüpspor vs Galatasaray — Trendyol Süper Lig 2026-27, 15. hafta, 12 Dec 2026, 19:00 TSİ, Kasımpaşa Recep Tayyip Erdoğan Stadyumu (TFF 9 Aralık'ta statı değiştirdi)
// Sources: Milli Gazete (tarih, saat, yeni stat), New Göktürk / Sporx fikstür verisi (Eyüp son 10: 1G 1B 8M, 7-24; son 5 iç saha yenilgi; GS son 10: 8G 2B),
// Duhuliye (14. hafta puan tablosu: GS 1. 35, Eyüp 18. 4), DHA (Gençlerbirliği 0-0 Eyüpspor ilk 11, Pintor kırmızı), NTV Spor (Eyüp 10 hafta sonra puan),
// İHA & Aksiyon (Dalcı: beşli savunma, bek kanatçıyı takip, 8'ler ikili sıkıştırma, stoper kademesi), Habertürk/Mynet (Sánchez sarı kart cezalısı),
// Yeniçağ (AEK 3-3 GS: 11, Torreira'nın Batrakov kornerinden golü), FotMob (Eyüp kadro/numara, Yiğit Demir sakat), Fotomaç (Osimhen, Leão sakat)
// NOT: Maç öncesi muhtemel 11'ler henüz yayımlanmadı (10 Aralık); 11'ler son maç kadroları + ceza/sakatlık bilgisiyle kuruldu. Paylaşımdan önce yenilenecek.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#9BFF3C',
    h: { code: 'EYP', name: 'EYÜPSPOR', col: '#5B2C83', colD: '#2E1544', ink: '#FFD23F', textCol: '#C79BFF', stripe: '#FFD23F', logo: 'eyp',
      tok: ['#9B6BD1', '#5B2C83', '#341A4C'], tokRim: '#FFD23F', tagBar: '#5B2C83', run: '#C79BFF', trail: '#B488F0',
      intro: ['#2E1544', '#5B2C83'], introText: '#FFD23F', card: ['#5B2C83', '#1A0C28'], glow: '#D6B8FF',
      shirt: '#5B2C83', shirtD: '#341A4C', trim: '#FFD23F', numCol: '#FFD23F', numStroke: null },
    a: { code: 'GS', name: 'GALATASARAY', col: '#B5112E', colD: '#5C0716', ink: '#FFFFFF', textCol: '#FF5C75', stripe: '#FDB912', logo: 'gs',
      tok: ['#FF6B83', '#B5112E', '#6E0A1C'], tokRim: '#FDB912', tagBar: '#B5112E', run: '#FF7A90', trail: '#FF5C75',
      intro: ['#8E0D24', '#FDB912'], introText: '#FFFFFF', card: ['#8E0D24', '#2A0409'], glow: '#FF9AAB',
      shirt: '#B5112E', shirtD: '#6E0A1C', trim: '#FDB912', numCol: '#FDB912', numStroke: null }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 15. HAFTA' },
  intro: { hSmall: '', hBig: 'EYÜPSPOR', aSmall: '', aBig: 'GALATASARAY', strip: 'TRENDYOL SÜPER LİG · 15. HAFTA',
    date: '12 ARALIK 2026 · 19:00 TSİ', venue: 'RECEP TAYYİP ERDOĞAN STADYUMU · KASIMPAŞA' },
  players: {
    emr: ['EMRE BİLGİN', 'h'], cos: ['COSTA', 'h'], jul: ['JULES', 'h'], yig: ['YİĞİT DEMİR', 'h'], any: ['ANIL YAŞAR', 'h'], met: ['METE DEMİR', 'h'],
    yao: ['YAO', 'h'], tas: ['TAŞKIN İLTER', 'h'], ham: ['HAMZA AKMAN', 'h'], sad: ['SADIA', 'h'], yus: ['YUSUF BARASI', 'h'],
    ugu: ['UĞURCAN', 'a'], sin: ['SINGO', 'a'], kaa: ['KAAN AYHAN', 'a'], abd: ['ABDÜLKERİM', 'a'], jak: ['JAKOBS', 'a'], tor: ['TORREIRA', 'a'],
    lem: ['LEMINA', 'a'], sal: ['SALLAI', 'a'], bat: ['BATRAKOV', 'a'], yun: ['YUNUS', 'a'], bar: ['BARIŞ ALPER', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'EYÜPSPOR · 5-3-2', formA: 'GALATASARAY · 4-2-3-1',
    kickoff: {
      emr: [.5, .95], cos: [.88, .72], jul: [.66, .85], yig: [.5, .87], any: [.34, .85], met: [.12, .72], yao: [.62, .68], tas: [.5, .70], ham: [.38, .68],
      sad: [.40, .54], yus: [.60, .54],
      ugu: [.5, .05], sin: [.16, .20], kaa: [.38, .15], abd: [.62, .15], jak: [.84, .20], tor: [.40, .30], lem: [.60, .30],
      sal: [.18, .40], bat: [.5, .38], yun: [.82, .40], bar: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 10 MAÇ', consensus: 'GS 8G 2B · EYÜPSPOR 1G 1B 8M (7-24)',
    main: { tag: 'ANA SENARYO', score: '0 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: GS sol kanat — kanat bek Yunus'u içeri takip eder, Jakobs bindirir, geri pas Batrakov'a
M.scen.push({
  base: { yun: [.80, .62], cos: [.84, .68], jak: [.84, .50], bat: [.56, .58], bar: [.50, .74], sal: [.20, .66], lem: [.56, .46], tor: [.44, .44], sin: [.16, .48], abd: [.62, .30], kaa: [.40, .30], ugu: [.5, .06],
    jul: [.66, .84], yig: [.50, .86], any: [.34, .84], met: [.14, .74], yao: [.64, .72], tas: [.50, .74], ham: [.38, .72], sad: [.42, .60], yus: [.58, .58], emr: [.5, .96] },
  moves: [[0.2, 1.0, 'yun', [.68, .70]], [0.3, 1.1, 'cos', [.71, .74]], [0.4, 1.6, 'jak', [.88, .86]], [1.0, 2.2, 'bar', [.52, .88]], [1.1, 2.2, 'yig', [.52, .90]],
    [1.2, 2.3, 'bat', [.56, .80]], [1.2, 2.3, 'yao', [.64, .80]], [1.9, 2.4, 'jul', [.78, .88]], [2.4, 2.8, 'emr', [.52, .96]]],
  ball: [[0, 'lem'], [0.4, 'bat'], [0.9, 'bat'], [1.6, 'jak'], [1.9, 'jak'], [2.3, 'bat'], [2.45, 'bat'], [2.75, [.53, 1.005], { h: .4 }]],
  runs: [['jak', 0.4, 1.6, 'run'], ['yun', 0.2, 1.0, 'run'], ['bat', 1.2, 2.3, 'run']],
  hls: [[0.2, 1.4, 'yun'], [0.3, 1.4, 'cos'], [0.4, 2.0, 'jak'], [1.9, 9, 'bat']],
  goldAfter: 1.6,
  cam: [[0, { x: .66, y: .62, dist: 68, el: 56, yaw: 4 }], [1.1, { x: .70, y: .74, dist: 72, el: 55, yaw: 4 }], [2.2, { x: .60, y: .84, dist: 62, el: 54, yaw: 0 }], [8.5, { x: .56, y: .88, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 1 · SOL KANAT', title: 'BEK İÇERİ, JAKOBS ARKAYA'
});
// ---- Senaryo 2: GS duran top — Batrakov korner, Abdülkerim perde, Torreira ön direk (AEK maçındaki gol)
M.scen.push({
  base: { bat: [.985, .992], tor: [.56, .80], lem: [.46, .80], abd: [.40, .84], bar: [.52, .86], kaa: [.60, .84], yun: [.70, .74], sal: [.30, .76], jak: [.62, .62], sin: [.40, .56], ugu: [.5, .06],
    emr: [.5, .97], jul: [.56, .90], yig: [.48, .90], any: [.42, .92], tas: [.52, .86], yao: [.60, .88], ham: [.40, .86], cos: [.70, .96], met: [.30, .94], yus: [.50, .70], sad: [.62, .64] },
  moves: [[0.3, 1.1, 'tor', [.58, .915]], [0.3, 1.0, 'bar', [.46, .92]], [0.3, 1.0, 'abd', [.52, .885]], [0.4, 1.1, 'jul', [.555, .92]], [0.5, 1.1, 'yig', [.47, .92]], [0.6, 1.2, 'emr', [.53, .97]]],
  ball: [[0, 'bat'], [0.5, 'bat'], [1.15, 'tor', { h: 3.0 }], [1.25, 'tor'], [1.5, [.47, 1.005], { h: .6 }]],
  runs: [['tor', 0.3, 1.1, 'run'], ['bar', 0.3, 1.0, 'run']],
  hls: [[0, 1.0, 'bat'], [0.3, 9, 'tor'], [0.3, 1.2, 'abd']],
  goldAfter: 0.5,
  cam: [[0, { x: .72, y: .86, dist: 62, el: 52, yaw: 10 }], [0.8, { x: .62, y: .88, dist: 60, el: 52, yaw: 6 }], [1.5, { x: .54, y: .92, dist: 56, el: 50, yaw: 0 }], [8.5, { x: .52, y: .92, dist: 60, el: 50, yaw: 0 }]],
  kicker: 'SENARYO 2 · DURAN TOP', title: 'BATRAKOV ATAR, TORREIRA VURUR'
});
// ---- Senaryo 3: Eyüpspor kontrası — Taşkın keser, uzun top, Yusuf Barası Sánchez'siz stoper ikilisinin arkasında
M.scen.push({
  base: { kaa: [.40, .42], abd: [.60, .42], sin: [.14, .50], jak: [.86, .50], tor: [.44, .58], lem: [.58, .58], bat: [.50, .68], yun: [.78, .70], sal: [.22, .70], bar: [.50, .78], ugu: [.5, .10],
    tas: [.50, .72], ham: [.40, .74], yao: [.62, .74], yus: [.58, .50], sad: [.42, .52], cos: [.86, .80], met: [.14, .80], jul: [.66, .86], yig: [.5, .88], any: [.34, .86], emr: [.5, .96] },
  moves: [[0.0, 0.3, 'tas', [.50, .70]], [0.6, 1.8, 'yus', [.56, .22]], [0.7, 1.9, 'kaa', [.50, .26]], [0.7, 1.9, 'abd', [.60, .28]], [0.8, 1.6, 'ugu', [.52, .12]],
    [1.8, 2.2, 'yus', [.53, .14]], [0.6, 1.8, 'sad', [.42, .34]]],
  ball: [[0, 'bat'], [0.3, 'tas'], [0.6, 'tas'], [1.65, 'yus', { h: 4 }], [2.0, 'yus'], [2.3, [.47, -.005], { h: .4 }]],
  runs: [['yus', 0.6, 1.8, 'run'], ['yus', 1.8, 2.2, 'drib'], ['sad', 0.6, 1.8, 'run']],
  hls: [[0, 0.9, 'tas'], [0.6, 9, 'yus'], [0.7, 2.0, 'kaa']],
  goldAfter: 1.65,
  cam: [[0, { x: .50, y: .66, dist: 68, el: 56, yaw: 0 }], [0.7, { x: .52, y: .48, dist: 74, el: 55, yaw: 0 }], [1.8, { x: .52, y: .30, dist: 62, el: 54, yaw: 0 }], [8.5, { x: .50, y: .22, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 3 · EYÜP'ÜN YOLU", title: 'UZUN TOP'
});

// ================= v3 reels kurgusu =================
M.reel = {
  tag: 'SÜPER LİG · 15. HAFTA · 12 ARALIK 19:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '15. HAFTA' },
  hook: {
    scen: 1, t0: 0, freezeAt: (5 * 60 / 124), beats: 12, every: 1.6,
    lines: ['LİDER', 'SONUNCUNUN', 'KAPISINDA'],
    cam: [[0, { x: .64, y: .60, dist: 62, el: 46, yaw: -8 }], [(5 * 60 / 124), { x: .70, y: .76, dist: 72, el: 46, yaw: -4 }], [(12 * 60 / 124), { x: .70, y: .78, dist: 70, el: 48, yaw: 0 }]],
    focus: ['yun', 'cos', 'jak'],
    draw: [
      { k: 'circle', a: [.86, .84], r: 7, c: 'acc', at: 0, d: .35, lab: 'BEŞLİ SAVUNMANIN AÇIĞI', ly: -10, lx: -330 },
      { k: 'arrow', a: 'jak', b: [.88, .86], c: 'acc', bend: .08, at: .5, d: .4 }
    ]
  },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 14 HAFTA SONRA',
    list: [1, 2, 3, 16, 17, 18],
    rows: [{ pos: 1, side: 'a', name: 'Galatasaray', pts: 35 }, { pos: 18, side: 'h', name: 'Eyüpspor', pts: 4 }],
    note: "Eyüpspor geçen hafta Gençlerbirliği deplasmanında 0-0 ile 10 hafta sonra ilk puanını aldı (NTV Spor)." },
  stats: [
    { big: '35 – 4', kick: 'LİDER VE SONUNCU', line: 'Galatasaray 35 puanla lider, Eyüpspor 4 puanla son sırada.', src: 'Kaynak: 14. hafta puan tablosu', side: 'a' },
    { big: '0/5', kick: 'EYÜPSPOR · SON 5 İÇ SAHA', line: 'Eyüpspor son 5 iç saha maçının hepsini kaybetti.', src: 'Kaynak: New Göktürk (Sporx verisi)', side: 'h' },
    { big: '10', kick: 'GALATASARAY · YENİLMEZLİK', line: 'Galatasaray son 10 maçta yenilmedi: 8 galibiyet, 2 beraberlik.', src: 'Kaynak: New Göktürk (Sporx verisi)', side: 'a' }
  ],
  shape: {
    kicker: "OLASI 11'LER", head: 'BEŞLİ SAVUNMA KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'kaa', lab: 'SÁNCHEZ CEZALI', ly: -74, lx: 0 }, { pid: 'bar', lab: 'OSİMHEN YOK', ly: 74, lx: -150 }, { pid: 'yig', lab: 'SAKATLIK ŞÜPHESİ', ly: -74, lx: 150 }],
    note: "Muhtemel 11'ler henüz açıklanmadı: son maç kadroları esas alındı. GS'de Sánchez'in yerine Kaan Ayhan tahminimizdir. Eyüp'te Pintor kırmızı kart cezalı."
  },
  verdictHead: 'GALATASARAY KAZANIR',
  altShort: "Eyüpspor son 10 maçta 7 gol attı; bir kontra tutarsa skor 1-2 olur."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'GALATASARAY', head: 'BEK İÇERİ, JAKOBS ARKAYA', result: 'GOL',
  freeze: { at: 1.1, lead: 0, beats: 8, focus: ['yun', 'cos', 'jak', 'bat'],
    note: "Dalcı: beşli savunmada bek, rakip kanatçıyı takip ediyor (İHA). Yunus içeri girerse arkası Jakobs'un koridoru.",
    draw: [
      { k: 'arrow', a: [.84, .68], b: 'cos', c: 'w', at: 0, d: .35, lab: "YUNUS'U TAKİP", lx: -210, ly: -60 },
      { k: 'circle', a: [.86, .84], r: 7, c: 'acc', at: .45, d: .35, lab: 'BOŞ KORİDOR', ly: 120, lx: -60 },
      { k: 'arrow', a: 'jak', b: [.88, .86], c: 'acc', bend: .08, at: .9, d: .4 },
      { k: 'arrow', a: 'bat', b: [.88, .86], c: 'w', bend: -.1, at: 1.3, d: .35, dash: true }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'GALATASARAY', head: 'BATRAKOV ATAR, TORREIRA VURUR', result: 'GOL',
  freeze: { at: 0.75, lead: 0, beats: 8, focus: ['bat', 'tor', 'abd'],
    note: "GS, AEK'ye karşı Batrakov'un kornerinde Torreira'nın kafasıyla gol buldu (Yeniçağ). Eyüpspor son 10 maçta 24 gol yedi.",
    draw: [
      { k: 'arrow', a: 'bat', b: [.58, .915], c: 'w', bend: -.15, at: 0, d: .45, dash: true, lab: 'KORNER', lx: 170, ly: 60 },
      { k: 'circle', a: 'abd', r: 3.5, c: 'w', at: .5, d: .3, lab: 'PERDE', ly: -70, lx: -60 },
      { k: 'arrow', a: 'tor', b: [.58, .915], c: 'acc', bend: .15, at: .9, d: .35, lab: 'ÖN DİREK', lx: 110, ly: 30 }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'EYÜPSPOR', head: 'UZUN TOP, YUSUF BARASI', result: 'GOL',
  freeze: { at: 0.7, lead: 0, beats: 8, focus: ['tas', 'yus', 'kaa', 'abd'],
    note: "Davinson Sánchez sarı kart cezalısı (Habertürk). GS'nin yeni stoper ikilisi uzun topla sınanabilir.",
    draw: [
      { k: 'circle', a: [.53, .26], r: 9, c: 'danger', at: 0, d: .35, lab: 'STOPERLERİN ARKASI', ly: -110, lx: -120 },
      { k: 'arrow', a: 'yus', b: [.56, .22], c: 'danger', bend: .06, at: .5, d: .4 },
      { k: 'arrow', a: 'tas', b: [.56, .22], c: 'w', bend: -.1, at: .95, d: .45, dash: true }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on beşinci hafta: Eyüpspor, lider Galatasaray'ı ağırlıyor.",
  hook: "Lider, sonuncunun kapısında. Ama beşli savunmanın bir açığı var, tam burada.",
  table: "Galatasaray otuz beş puanla zirvede, Eyüpspor dört puanla son sırada.",
  stat1: "Aradaki fark tam otuz bir puan.",
  stat2: "Eyüpspor, son beş iç saha maçının hepsini kaybetti.",
  stat3: "Galatasaray ise on maçtır yenilmiyor.",
  shape: "Eyüpspor beşli savunmayla, Galatasaray dört iki üç birle. Sánchez{Sançez} cezalı, Osimhen{Osimen} yok.",
  s1: "İlk senaryo sol kanat. Kanat bek Yunus'u içeri takip eder, Jakobs{Yakobs} arkaya bindirir ve Batrakov ceza sahası önünde vurur.",
  s2: "İkinci senaryo duran top. Batrakov korneri açar, Abdülkerim perde yapar, Torreira{Toreyra} ön direkte kafayı vurur.",
  s3: "Ama Eyüpspor'un da bir silahı var: uzun top. Yusuf Barası, Sánchez'siz{Sançezsiz} stoper ikilisinin arkasına koşar.",
  verdict: "Benim tahminim iki sıfır Galatasaray. Ama Eyüpspor bir kontra bulursa iki bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
