// Arsenal vs Real Madrid — UEFA Şampiyonlar Ligi 2026-27, lig aşaması 6. hafta, 9 Dec 2026, 23:00 TSİ (20:00 GMT), Emirates Stadium, Londra
// Sources: Sports Mole (form, eksikler, H2H, Mourinho, puanlar, gol yemeyen maç yok, tahmin 1-1), The False 9 (11'ler, Gyökeres neden, Rice duran top, 3,6 gol/maç, 4 gol yedi),
// UEFA.com muhtemel 11'ler, Brit Brief, VAVEL (11'ler, Rice 6 asist, Güler 15 gol katkısı), Jornada Perfecta (Real 11, Valverde sağ bek, Mourinho),
// NBC Sports (puan tablosu: Real 1. 15, Arsenal 7. 11), uefa.com kadro listeleri (forma numaraları)
window.M = {
  theme: {
    acc: '#B7FF3C', danger: '#C77DFF',
    h: { code: 'ARS', name: 'ARSENAL', col: '#E3131B', colD: '#7E0A10', ink: '#FFFFFF', textCol: '#FF5A5F', stripe: '#FFFFFF',
      tok: ['#FF8A8A', '#E3131B', '#9B0A0F'], tokRim: '#FFFFFF', tagBar: '#EF0107', run: '#FF6B6B', trail: '#FF4B4B',
      intro: ['#7A0008', '#E3131B'], introText: '#FFFFFF', card: ['#A3101A', '#3A0A10'], glow: '#FF8A8A',
      shirt: '#E3131B', shirtD: '#7E0A10', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null, sleeves: '#F2F2F2' },
    a: { code: 'RMA', name: 'REAL MADRİD', col: '#F2F2F2', colD: '#9AA3B2', ink: '#0B1E3A', textCol: '#E9EEF6', stripe: '#FEBE10',
      tok: ['#FFFFFF', '#E8EAEE', '#9AA3B2'], tokRim: '#FEBE10', tagBar: '#FEBE10', run: '#FFFFFF', trail: '#E9EEF6',
      intro: ['#C9CED8', '#FFFFFF'], introText: '#0B1E3A', card: ['#3B4A66', '#0B1424'], glow: '#FFE08A',
      shirt: '#F4F4F4', shirtD: '#BFC5CF', trim: '#FEBE10', numCol: '#0B1E3A', numStroke: null }
  },
  hud: { comp: 'ŞAMPİYONLAR LİGİ · 6. HAFTA' },
  intro: { hSmall: '', hBig: 'ARSENAL', aSmall: 'REAL', aBig: 'MADRİD', strip: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI · 6. HAFTA',
    date: '9 ARALIK 2026 · 23:00 TSİ', venue: 'EMIRATES STADYUMU · LONDRA' },
  players: {
    ray: ['RAYA', 'h'], whi: ['WHITE', 'h'], kon: ['KONSA', 'h'], gab: ['GABRIEL', 'h'], hin: ['HINCAPIÉ', 'h'], ric: ['RICE', 'h'],
    lsk: ['LEWIS-SKELLY', 'h'], mad: ['MADUEKE', 'h'], ode: ['ØDEGAARD', 'h'], eze: ['EZE', 'h'], gyo: ['GYÖKERES', 'h'],
    cou: ['COURTOIS', 'a'], val: ['VALVERDE', 'a'], rud: ['RÜDIGER', 'a'], hui: ['HUIJSEN', 'a'], cuc: ['CUCURELLA', 'a'], tch: ['TCHOUAMÉNI', 'a'],
    cam: ['CAMAVINGA', 'a'], gul: ['GÜLER', 'a'], bel: ['BELLINGHAM', 'a'], vin: ['VINÍCIUS', 'a'], mbp: ['MBAPPÉ', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'ARSENAL · 4-2-3-1', formA: 'REAL MADRİD · 4-2-3-1',
    kickoff: {
      ray: [.5, .95], whi: [.84, .80], kon: [.62, .85], gab: [.38, .85], hin: [.16, .80], ric: [.40, .71], lsk: [.60, .71],
      mad: [.82, .60], ode: [.5, .62], eze: [.18, .60], gyo: [.5, .53],
      cou: [.5, .05], val: [.16, .20], rud: [.38, .15], hui: [.62, .15], cuc: [.84, .20], tch: [.40, .30], cam: [.60, .30],
      gul: [.18, .40], bel: [.5, .38], vin: [.82, .40], mbp: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ', consensus: 'SPORTS MOLE 1-1 · THE FALSE 9 1-1',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Arsenal duran top — Rice içe kavisli korner, Konsa perde, Gabriel ön direk
M.scen.push({
  base: { ric: [.985, .008], gab: [.44, .17], kon: [.40, .19], gyo: [.52, .13], ode: [.70, .21], eze: [.30, .22], mad: [.62, .24], lsk: [.56, .33], whi: [.70, .42], hin: [.30, .44], ray: [.5, .90],
    cou: [.5, .03], rud: [.46, .12], hui: [.55, .10], tch: [.58, .15], cam: [.40, .14], bel: [.50, .21], val: [.60, .07], cuc: [.38, .08], vin: [.72, .36], gul: [.64, .05], mbp: [.50, .42] },
  moves: [[0.3, 1.1, 'gab', [.57, .075]], [0.3, 1.0, 'kon', [.49, .125]], [0.3, 1.0, 'gyo', [.46, .06]], [0.4, 1.15, 'rud', [.50, .11]], [0.5, 1.15, 'hui', [.55, .09]], [0.6, 1.2, 'cou', [.53, .03]]],
  ball: [[0, 'ric'], [0.5, 'ric'], [1.15, 'gab', { h: 3.2 }], [1.25, 'gab'], [1.5, [.52, -.005], { h: .7 }]],
  runs: [['gab', 0.3, 1.1, 'run'], ['kon', 0.3, 1.0, 'run']],
  hls: [[0, 1.0, 'ric'], [0.3, 9, 'gab'], [0.3, 1.2, 'kon']],
  goldAfter: 0.5,
  cam: [[0, { x: .66, y: .16, dist: 62, el: 52, yaw: 10 }], [0.8, { x: .58, y: .13, dist: 58, el: 52, yaw: 6 }], [1.5, { x: .54, y: .08, dist: 56, el: 50, yaw: 0 }], [8.5, { x: .52, y: .07, dist: 60, el: 50, yaw: 0 }]],
  kicker: 'SENARYO 1 · DURAN TOP', title: 'RICE ATAR, GABRIEL VURUR'
});
// ---- Senaryo 2: Real geçişi — Tchouaméni kapar, Bellingham taşır, Vinícius White'ın arkasında, Mbappé bitirir
M.scen.push({
  base: { whi: [.84, .52], kon: [.62, .62], gab: [.40, .62], hin: [.18, .52], ric: [.42, .44], lsk: [.58, .42], ode: [.5, .34], mad: [.80, .30], eze: [.22, .30], gyo: [.5, .24], ray: [.5, .93],
    tch: [.44, .40], cam: [.58, .46], bel: [.52, .52], vin: [.82, .50], gul: [.20, .48], mbp: [.50, .58], val: [.14, .30], rud: [.38, .24], hui: [.60, .24], cuc: [.86, .30], cou: [.5, .05] },
  moves: [[0.0, 0.3, 'tch', [.46, .38]], [0.9, 1.4, 'bel', [.54, .62]], [0.8, 2.2, 'vin', [.84, .80]], [0.8, 2.4, 'whi', [.80, .72]], [0.9, 2.9, 'mbp', [.52, .86]],
    [1.0, 2.9, 'kon', [.58, .84]], [1.0, 2.9, 'gab', [.46, .86]], [2.2, 2.6, 'vin', [.80, .86]], [2.9, 3.3, 'ray', [.52, .92]], [0.5, 1.6, 'ric', [.48, .56]]],
  ball: [[0, 'ode'], [0.3, 'tch'], [0.6, 'tch'], [0.9, 'bel'], [1.45, 'bel'], [2.2, 'vin'], [2.6, 'vin'], [3.0, 'mbp'], [3.15, 'mbp'], [3.45, [.47, 1.005], { h: .4 }]],
  runs: [['vin', 0.8, 2.2, 'run'], ['bel', 0.9, 1.4, 'drib'], ['mbp', 0.9, 2.9, 'run']],
  hls: [[0, 1.0, 'tch'], [0.8, 1.6, 'bel'], [0.8, 2.8, 'vin'], [2.5, 9, 'mbp']],
  goldAfter: 2.6,
  cam: [[0, { x: .52, y: .42, dist: 68, el: 56, yaw: 0 }], [1.0, { x: .62, y: .58, dist: 70, el: 55, yaw: 0 }], [2.2, { x: .66, y: .74, dist: 62, el: 54, yaw: 0 }], [3.4, { x: .52, y: .82, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .50, y: .84, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · REAL'İN YOLU", title: 'GEÇİŞ'
});
// ---- Senaryo 3: Arsenal derin koşu — Gyökeres Rüdiger'i çiviler, Ødegaard'dan Eze'ye, Valverde'nin arkası
M.scen.push({
  base: { gyo: [.46, .24], rud: [.40, .20], hui: [.58, .20], val: [.16, .24], cuc: [.82, .24], cou: [.5, .04], tch: [.44, .34], cam: [.58, .34], gul: [.22, .42], bel: [.5, .46], vin: [.80, .44], mbp: [.5, .56],
    ode: [.50, .40], eze: [.18, .36], mad: [.80, .34], ric: [.46, .52], lsk: [.60, .50], hin: [.16, .56], whi: [.84, .56], kon: [.60, .70], gab: [.40, .70], ray: [.5, .94] },
  moves: [[0.2, 1.0, 'gyo', [.47, .19]], [0.3, 1.0, 'rud', [.45, .17]], [0.5, 1.6, 'eze', [.30, .12]], [0.6, 1.6, 'val', [.22, .18]], [0.4, 1.2, 'hin', [.12, .36]],
    [1.6, 2.0, 'eze', [.36, .08]], [1.9, 2.3, 'cou', [.42, .05]], [0.3, 1.2, 'tch', [.46, .38]]],
  ball: [[0, 'ric'], [0.4, 'ode'], [0.95, 'ode'], [1.55, 'eze'], [1.95, 'eze'], [2.25, [.47, -.005], { h: .4 }]],
  runs: [['eze', 0.5, 1.6, 'run'], ['hin', 0.4, 1.2, 'run'], ['eze', 1.6, 2.0, 'drib']],
  hls: [[0.2, 1.4, 'gyo'], [0.4, 1.6, 'ode'], [0.5, 9, 'eze']],
  goldAfter: 0.95,
  cam: [[0, { x: .42, y: .40, dist: 68, el: 56, yaw: 0 }], [0.9, { x: .38, y: .32, dist: 72, el: 55, yaw: 0 }], [1.8, { x: .40, y: .16, dist: 62, el: 54, yaw: 0 }], [8.5, { x: .46, y: .12, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · DERİN KOŞU', title: 'GYÖKERES ÇİVİLER, EZE SIZAR'
});

// ================= v3 reels kurgusu =================
M.reel = {
  tag: 'ŞL · 6. HAFTA · 9 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'ŞAMPİYONLAR LİGİ', sub: 'LİG AŞAMASI · 6. HAFTA' },
  hook: {
    scen: 2, t0: 0, freezeAt: (4 * 60 / 124), beats: 12, every: 1.3,
    lines: ["REAL, ARSENAL'İ", 'HİÇ', 'YENEMEDİ'],
    cam: [[0, { x: .54, y: .46, dist: 62, el: 46, yaw: -10 }], [(4 * 60 / 124), { x: .66, y: .68, dist: 70, el: 46, yaw: -4 }], [(12 * 60 / 124), { x: .66, y: .70, dist: 68, el: 48, yaw: 0 }]],
    focus: ['bel', 'vin', 'whi'],
    draw: [
      { k: 'circle', a: [.80, .68], r: 7.5, c: 'danger', at: 0, d: .35, lab: 'BU KEZ YOLU BU MU?', ly: -10, lx: -330 },
      { k: 'arrow', a: 'vin', b: [.84, .80], c: 'danger', bend: .08, at: .5, d: .4 }
    ]
  },
  table: { kicker: 'ŞAMPİYONLAR LİGİ · LİG AŞAMASI', head: 'PUAN DURUMU · 5 MAÇ SONRA', slots: 9,
    rows: [{ pos: 1, side: 'a', name: 'Real Madrid', pts: 15 }, { pos: 7, side: 'h', name: 'Arsenal', pts: 11 }],
    cuts: [{ after: 8, lab: 'İLK 8 DOĞRUDAN SON 16' }],
    note: "Real 5'te 5 ile lider. Arsenal 3 galibiyet 2 beraberlikle 7. sırada (NBC Sports, Sports Mole)." },
  stats: [
    { big: '15/15', kick: 'REAL MADRİD · ŞL PUANI', line: "Real, ŞL'de 5 maçın 5'ini kazandı ve 18 gol attı.", src: 'Kaynak: Sports Mole', side: 'a' },
    { big: '4', kick: 'ARSENAL · 5 MAÇTA YEDİĞİ GOL', line: "Arsenal ŞL'de 5 maçta yalnızca 4 gol yedi.", src: 'Kaynak: Sports Mole, The False 9', side: 'h' },
    { big: '0', kick: 'REAL · GOL YEMEDİĞİ MAÇ', line: "Real bu sezon ŞL'de kalesini hiç gole kapatamadı.", src: 'Kaynak: Sports Mole', side: 'a' }
  ],
  shape: {
    kicker: "MUHTEMEL 11'LER", head: 'SAKA YOK, MBAPPÉ ŞÜPHELİ',
    missing: [{ pid: 'mad', lab: 'SAKA YOK', ly: 78, lx: -10 }, { pid: 'lsk', lab: 'ZUBİMENDİ YOK', ly: 78, lx: 70 }, { pid: 'mbp', lab: 'ŞÜPHELİ', ly: -74, lx: 0 }],
    note: "Belirsiz: Arsenal'de sağ bek White/Timber, stoper Konsa/Saliba, forvet Gyökeres/Havertz. Real'de Mbappé oynamazsa Vinícius forvete geçer."
  },
  duel: {
    kicker: 'ORTA SAHANIN BEYNİ', head: 'RICE – GÜLER', beats: 9,
    h: { name: 'Rice', big: '6', line: "Premier Lig'de bu sezon 6 asist", fig: { shirtName: 'RICE', num: '41', skin: '#EBC2A4', skinD: '#C99878', hair: '#5A3E28', hairL: '#7E5A3C', hairCover: .5 } },
    a: { name: 'Güler', big: '15', line: '19 maçta 15 gol katkısı', fig: { shirtName: 'GÜLER', num: '15', skin: '#E3B48F', skinD: '#BF9170', hair: '#2A1C14', hairL: '#4A3426', hairCover: .48, curly: true } },
    src: 'Kaynak: VAVEL'
  },
  verdictHead: 'ARSENAL KAZANIR',
  altShort: "İki basın tahmini de 1-1 diyor: Real her ŞL maçında gol yedi ama her maçta da gol attı."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'ARSENAL', head: 'RICE ATAR, GABRIEL VURUR', result: 'GOL',
  freeze: { at: 0.75, lead: 0, beats: 8, focus: ['ric', 'gab', 'kon', 'rud'],
    note: "The False 9'a göre bu maçta duran toplar belirleyici olabilir; Rice'ın topları Arsenal'in kozu.",
    draw: [
      { k: 'arrow', a: 'ric', b: [.57, .075], c: 'w', bend: -.18, at: 0, d: .45, dash: true, lab: 'İÇE KAVİS', lx: -40, ly: -60 },
      { k: 'circle', a: 'kon', r: 3.5, c: 'w', at: .5, d: .3, lab: 'PERDE', ly: 70, lx: -60 },
      { k: 'arrow', a: 'gab', b: [.57, .075], c: 'acc', bend: .15, at: .9, d: .35, lab: 'ÖN DİREK', lx: 90, ly: 50 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'REAL MADRİD', head: "BELLINGHAM TAŞIR, VINÍCIUS KOŞAR", result: 'GOL',
  freeze: { at: 1.0, lead: 0, beats: 8, focus: ['bel', 'vin', 'whi', 'mbp'],
    note: "Real ŞL'de maç başı 3,6 gol atıyor (The False 9). Arsenal son 5 maçının hepsinde gol yedi (Sports Mole).",
    draw: [
      { k: 'circle', a: [.82, .70], r: 9, c: 'danger', at: 0, d: .35, lab: "WHITE'IN ARKASI", ly: 120, lx: -130 },
      { k: 'arrow', a: 'vin', b: [.84, .80], c: 'danger', bend: .08, at: .5, d: .4 },
      { k: 'arrow', a: 'bel', b: [.84, .80], c: 'w', bend: -.12, at: .95, d: .4, dash: true },
      { k: 'arrow', a: 'mbp', b: [.52, .86], c: 'w', bend: .05, at: 1.35, d: .35 }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'ARSENAL', head: 'GYÖKERES ÇİVİLER, EZE SIZAR', result: 'GOL',
  freeze: { at: 0.9, lead: 0, beats: 8, focus: ['gyo', 'rud', 'ode', 'eze', 'val'],
    note: "Gyökeres, Rüdiger ve Huijsen'e karşı önde kalabilen forvet olduğu için seçiliyor (The False 9). Real'de Valverde sağ bekte (Jornada Perfecta).",
    draw: [
      { k: 'circle', a: 'gyo', r: 4, c: 'w', at: 0, d: .3, lab: "RÜDIGER'İ ÇİVİLER", ly: 80, lx: 120 },
      { k: 'zone', pts: [[.24, .10], [.40, .10], [.40, .20], [.24, .20]], c: 'acc', at: .5, d: .3, lab: 'VALVERDE–RÜDIGER ARASI', ly: -80 },
      { k: 'arrow', a: 'eze', b: [.30, .12], c: 'acc', bend: .12, at: .9, d: .4 },
      { k: 'arrow', a: 'ode', b: [.30, .12], c: 'w', bend: -.1, at: 1.3, d: .35, dash: true }
    ] } });

// ---- Seslendirme (görünen{okunan}); v3 sahne adlarıyla
M.vo = {
  cover: "Şampiyonlar Ligi'nde dev randevu: Arsenal, Real Madrid'i ağırlıyor.",
  hook: "Real Madrid, resmî maçlarda Arsenal'i hiç yenemedi. Peki bu gece yolu bu mu?",
  table: "Real beş maçta on beş puanla zirvede. Arsenal on bir puanla yedinci; ilk sekiz doğrudan son on altıya gidiyor.",
  stat1: "Real, Şampiyonlar Ligi'nde beş maçın beşini de kazandı.",
  stat2: "Arsenal ise beş maçta sadece dört gol yedi.",
  stat3: "Ama Real, bu sezon Avrupa'da kalesini bir kez bile gole kapatamadı.",
  shape: "İki takım da dört iki üç bir. Arsenal'de Saka ve Zubimendi{Zubimendi} yok, Real'de Mbappé{Embape} şüpheli.",
  s1: "İlk senaryo duran top. Rice{Rays} içe kavisli ortayı açar, Konsa perde yapar, Gabriel{Gabriyel} ön direkte kafayı vurur.",
  s2: "Ama Real'in silahı geçiş. Tchouaméni{Çuameni} topu kapar, Bellingham{Belingım} taşır, Vinícius{Vinisius} White'ın{Vaytın} arkasına koşar ve Mbappé{Embape} tamamlar.",
  s3: "Üçüncü senaryo derin koşu. Gyökeres{Gyökeres} Rüdiger'i{Rüdigeri} çiviler; Ødegaard'ın{Ödegordın} pasıyla Eze, Valverde'nin arkasından sızar.",
  duel: "Gözler iki pasörde: Rice{Rays} ve Güler.",
  verdict: "Benim tahminim iki bir Arsenal. Ama Real'in hücum gücü bir gol daha bulursa, bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
