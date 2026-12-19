// Beşiktaş vs Çaykur Rizespor — Trendyol Süper Lig 2026-27, 16. hafta, 20 Dec 2026, 19:00 TSİ, Tüpraş Stadyumu (hakem Batuhan Kolak)
// Sources: Ajansspor (19.12: tarih/saat/stat/hakem, muhtemel 11'ler, sakat listeleri, BJK 4. 32 puan 10G 2B 3M; Rize 9. 23 puan 7G 2B 6M),
// Akşam (18.12: Italiano'nun muhtemel 11'i — Emirhan/Yasin stoper; 19.12: Trossard & Agbadou yok, Emirhan-Murillo-Salih sarı sınırında,
//   7 maçtır yenilmezlik 5G 2B, Vlahović 14 gol / son 6 maçta 8), Nefes (19.12: 2 eksik, 3 isim sınırda), Oddscalendar (19.12 olası 11'ler: BJK 4-1-4-1, Rize 4-4-2, Yasin),
// Mynet (BJK iç saha 8 maç 7G 1B; Rize deplasman 8 maç 4G 2B 2M; Rize son 5: 4G 1M; Rize sakat: Mihaila, Can, Laçi, Mocsi, Sagnan, Taha; şüpheli Zafer, Olawoyin),
// beIN Sports (13.12 Rize 2-0 Başakşehir ilk 11 ve goller: korner sonrası Borrelli kafası/Sanuç, Emrecan ortası Borrelli), Fotomaç (13.12 gol detayları),
// Haberler.com/DHA (13.12 Recep Uçar: önde baskı, rakibi uzun topa zorlamak, ikinci topları kazanmak; Sagnan 8'de sakatlandı),
// internethaber (14.12 GFK 1-3 BJK: Yasin ortası sonrası seken top Oh, dönen top Oh, Vlahović), Sözcü (16.12 Italiano: "Kazanmamız gerekiyor"),
// Neo Spor / Duhuliye (Italiano: çok yüksek savunma çizgisi, bekler hücumda içeri kayar, güçlü pres), Medya Siyah Beyaz (yüksek hattın arkası).
// NOT: Resmî 11'ler henüz açıklanmadı; 11'ler basın tahminlerinin pozisyon bazında çoğunluğu (BJK stoper: Emirhan 2 kaynak, Yasin 1). Rize'de Olawoyin şüpheli.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FFB020',
    h: { code: 'BJK', name: 'BEŞİKTAŞ', col: '#4A4A4A', colD: '#000000', ink: '#FFFFFF', textCol: '#FFFFFF', stripe: '#FFFFFF', logo: 'bjk',
      tok: ['#5A5A5A', '#1A1A1A', '#000000'], tokRim: '#FFFFFF', tagBar: '#FFFFFF', run: '#E8E8E8', trail: '#FFFFFF',
      intro: ['#141414', '#2B2B2B'], introText: '#FFFFFF', card: ['#3A3A3A', '#0A0A0A'], glow: '#FFFFFF',
      shirt: '#151515', shirtD: '#000000', stripes: 'rgba(245,245,245,.92)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#111111' },
    a: { code: 'RİZE', name: 'Ç. RİZESPOR', col: '#0B8A3E', colD: '#05421D', ink: '#FFFFFF', textCol: '#4CE38A', stripe: '#1E5BC6', logo: 'riz',
      tok: ['#3FD07A', '#0B8A3E', '#05421D'], tokRim: '#1E5BC6', tagBar: '#0B8A3E', run: '#5BEA98', trail: '#4CE38A',
      intro: ['#05421D', '#1E5BC6'], introText: '#FFFFFF', card: ['#0B8A3E', '#02200E'], glow: '#9BF5C0',
      shirt: '#0B8A3E', shirtD: '#05421D', trim: '#1E5BC6', numCol: '#FFFFFF', numStroke: null }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'BEŞİKTAŞ', aSmall: 'ÇAYKUR', aBig: 'RİZESPOR', strip: 'TRENDYOL SÜPER LİG · 16. HAFTA',
    date: '20 ARALIK 2026 · 19:00 TSİ', venue: 'TÜPRAŞ STADYUMU · İSTANBUL' },
  players: {
    nub: ['NÜBEL', 'h'], mur: ['MURILLO', 'h'], dja: ['DJALÓ', 'h'], emi: ['EMİRHAN', 'h'], oua: ['OUATTARA', 'h'], sal: ['SALİH', 'h'],
    ork: ['ORKUN', 'h'], ola: ['OLAITAN', 'h'], cer: ['ČERNÝ', 'h'], ilh: ['İLHAN', 'h'], vla: ['VLAHOVIĆ', 'h'],
    fof: ['FOFANA', 'a'], mit: ['MİTHAT', 'a'], tyy: ['TAYYİP', 'a'], bak: ['BAKAYOKO', 'a'], ari: ['ARISS', 'a'], tan: ['TAYLAN', 'a'],
    dia: ['DIAKITE', 'a'], meb: ['MEBUDE', 'a'], olw: ['OLAWOYIN', 'a'], emr: ['EMRECAN', 'a'], bor: ['BORRELLI', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'BEŞİKTAŞ · 4-1-4-1', formA: 'RİZESPOR · 4-2-3-1',
    kickoff: {
      nub: [.5, .95], mur: [.84, .80], dja: [.62, .85], emi: [.38, .85], oua: [.16, .80], sal: [.5, .73],
      ola: [.36, .64], ork: [.64, .64], ilh: [.16, .58], cer: [.84, .58], vla: [.5, .53],
      fof: [.5, .05], mit: [.16, .20], tyy: [.38, .15], bak: [.62, .15], ari: [.84, .20], tan: [.40, .30], dia: [.60, .30],
      meb: [.18, .40], olw: [.5, .38], emr: [.82, .40], bor: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'FORM', consensus: 'BJK SON 7 LİG MAÇI 5G 2B · RİZE SON 5 MAÇ 4G 1M',
    main: { tag: 'ANA SENARYO', score: '3 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Bek içeri — Murillo orta sahaya girer, Emrecan onu takip eder; Černý kanatta Ariss ile 1'e 1, geri pas Orkun'a
M.scen.push({
  base: { nub: [.5, .86], emi: [.38, .62], dja: [.62, .62], sal: [.48, .50], mur: [.78, .54], oua: [.12, .40], ilh: [.30, .30], ola: [.42, .36], ork: [.62, .32], cer: [.88, .34], vla: [.50, .22],
    fof: [.5, .05], mit: [.20, .20], tyy: [.40, .19], bak: [.60, .19], ari: [.80, .21], meb: [.20, .32], tan: [.42, .33], dia: [.58, .33], emr: [.82, .33], olw: [.50, .43], bor: [.52, .54] },
  moves: [[0.1, 0.9, 'mur', [.64, .47]], [0.3, 1.1, 'emr', [.68, .41]], [0.5, 1.1, 'dia', [.62, .37]],
    [1.3, 2.2, 'cer', [.86, .16]], [1.3, 2.1, 'ari', [.84, .19]], [1.3, 2.2, 'ork', [.64, .24]], [1.3, 2.2, 'vla', [.46, .13]], [1.6, 2.3, 'bak', [.52, .14]], [1.6, 2.3, 'tyy', [.40, .14]],
    [1.5, 2.3, 'tan', [.52, .30]]],
  ball: [[0, 'sal'], [0.6, 'mur'], [1.0, 'mur'], [1.35, 'cer'], [2.2, 'cer'], [2.55, 'ork']],
  bands: [[0, 9, ['mit', 'tyy', 'bak', 'ari'], 'danger', 'RİZE DÖRTLÜSÜ'], [0, 9, ['meb', 'tan', 'dia', 'emr'], 'danger']],
  runs: [['mur', 0.1, 0.9, 'run'], ['cer', 1.3, 2.2, 'drib'], ['vla', 1.3, 2.2, 'run'], ['ork', 1.3, 2.2, 'run']],
  hls: [[0.1, 1.2, 'mur'], [0.3, 1.3, 'emr'], [1.1, 9, 'cer'], [2.2, 9, 'ork']],
  goldAfter: 1.4,
  cam: [[0, { x: .58, y: .38, dist: 94, el: 60, yaw: 0 }], [1.2, { x: .66, y: .32, dist: 84, el: 60, yaw: 0 }], [2.2, { x: .66, y: .24, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .64, y: .22, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · İÇE KAYAN BEK', title: 'BEK İÇERİ, ČERNÝ DIŞARIDA'
});
// ---- Senaryo 2: Pres kırılması — Rize önde baskıya çıkar, Diakite Orkun'a yapışır; Vlahović geriye gelir, Olaitan dönüp hatlar arasında
M.scen.push({
  base: { nub: [.5, .93], emi: [.34, .85], dja: [.66, .85], sal: [.5, .75], mur: [.86, .70], oua: [.14, .70], ola: [.40, .61], ork: [.62, .61], ilh: [.16, .50], cer: [.86, .50], vla: [.50, .45],
    bor: [.56, .78], olw: [.44, .74], meb: [.22, .70], emr: [.78, .70], tan: [.42, .56], dia: [.60, .55], mit: [.20, .40], tyy: [.40, .37], bak: [.60, .37], ari: [.80, .40], fof: [.5, .06] },
  moves: [[0.0, 0.6, 'bor', [.63, .83]], [0.0, 0.6, 'olw', [.48, .77]], [0.1, 0.7, 'emr', [.84, .72]], [0.1, 0.7, 'meb', [.18, .72]],
    [0.2, 0.8, 'dia', [.62, .60]], [0.2, 0.8, 'tan', [.42, .60]], [0.4, 1.1, 'vla', [.54, .50]], [0.7, 1.3, 'bak', [.58, .42]],
    [1.1, 1.6, 'ola', [.46, .52]], [1.6, 2.5, 'ola', [.50, .40]], [1.5, 2.6, 'cer', [.80, .28]], [1.5, 2.6, 'ilh', [.22, .28]], [1.3, 2.3, 'tyy', [.44, .34]], [1.6, 2.6, 'vla', [.56, .30]]],
  ball: [[0, 'nub'], [0.45, 'dja'], [0.8, 'dja'], [1.2, 'vla', { h: 3 }], [1.35, 'vla'], [1.6, 'ola'], [2.5, 'ola'], [2.9, 'cer']],
  bands: [[0, 9, ['bor', 'olw', 'meb', 'emr'], 'danger', 'RİZE PRESİ'], [0, 9, ['mit', 'tyy', 'bak', 'ari'], 'w']],
  runs: [['vla', 0.4, 1.1, 'run'], ['ola', 1.6, 2.5, 'drib'], ['cer', 1.5, 2.6, 'run'], ['ilh', 1.5, 2.6, 'run'], ['dia', 0.2, 0.8, 'run']],
  hls: [[0.2, 1.2, 'dia'], [0.4, 1.6, 'vla'], [1.4, 9, 'ola']],
  goldAfter: 1.3,
  cam: [[0, { x: .54, y: .72, dist: 86, el: 60, yaw: 0 }], [1.2, { x: .52, y: .58, dist: 84, el: 60, yaw: 0 }], [2.4, { x: .52, y: .44, dist: 80, el: 58, yaw: 0 }], [8.5, { x: .52, y: .42, dist: 80, el: 56, yaw: 0 }]],
  kicker: 'VARYASYON 2 · PRES KIRILMASI', title: 'DIAKITE ÇIKAR, ARA BÖLGE AÇILIR'
});
// ---- Senaryo 3: Rize'nin yolu — ikinci top; uzun top Borrelli'ye, indirilen top Murillo'nun boşalttığı koridora Emrecan
M.scen.push({
  base: { nub: [.5, .84], emi: [.38, .58], dja: [.62, .58], mur: [.62, .46], sal: [.48, .48], oua: [.14, .40], ilh: [.30, .30], ola: [.42, .34], ork: [.60, .32], cer: [.86, .30], vla: [.50, .22],
    fof: [.5, .05], mit: [.20, .18], tyy: [.40, .16], bak: [.60, .16], ari: [.80, .18], meb: [.20, .30], tan: [.44, .30], dia: [.58, .30], emr: [.78, .36], olw: [.50, .42], bor: [.52, .50] },
  moves: [[0.3, 0.9, 'bor', [.56, .60]], [0.4, 0.9, 'dja', [.58, .61]], [0.5, 1.7, 'emr', [.84, .72]], [0.9, 1.9, 'mur', [.74, .62]],
    [1.3, 2.2, 'bor', [.50, .80]], [1.3, 2.2, 'emi', [.48, .76]], [1.3, 2.1, 'dja', [.60, .74]], [1.7, 2.3, 'emr', [.82, .80]], [1.2, 2.2, 'olw', [.56, .70]], [2.0, 2.5, 'nub', [.52, .88]]],
  ball: [[0, 'ork'], [0.3, 'dia'], [0.5, 'tan'], [0.6, 'tan'], [1.0, 'bor', { h: 4 }], [1.15, 'bor'], [1.5, 'emr', { h: 1.2 }], [2.3, 'emr'], [2.7, 'bor', { h: 1.6 }]],
  bands: [[0, 9, ['emi', 'dja'], 'w', 'BJK SAVUNMASI']],
  runs: [['emr', 0.5, 1.7, 'run'], ['bor', 1.3, 2.2, 'run'], ['emr', 1.7, 2.3, 'drib'], ['mur', 0.9, 1.9, 'run']],
  hls: [[0.2, 0.9, 'dia'], [0.6, 1.6, 'bor'], [0.5, 9, 'emr'], [0.9, 2.0, 'mur'], [2.3, 9, 'bor']],
  goldAfter: 1.1,
  cam: [[0, { x: .58, y: .42, dist: 84, el: 60, yaw: 0 }], [1.1, { x: .66, y: .60, dist: 80, el: 58, yaw: 0 }], [2.2, { x: .66, y: .74, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .62, y: .78, dist: 70, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · RİZE'NİN YOLU", title: "MURILLO'NUN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'SÜPER LİG · 16. HAFTA · 20 ARALIK 19:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '16. HAFTA' },
  hook: {
    scen: 0, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['BEK İÇERİ', 'KANAT AÇILIR', 'ČERNÝ 1\'E 1'],
    cam: [[0, { x: .62, y: .40, dist: 86, el: 60, yaw: 0 }]],
    focus: ['mur', 'cer'], draw: []
  },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    rows: [{ pos: 4, side: 'h', name: 'Beşiktaş', pts: 32 }, { pos: 9, side: 'a', name: 'Ç. Rizespor', pts: 23 }],
    note: 'Beşiktaş 10G 2B 3M, Rizespor 7G 2B 6M. Lider Galatasaray 38 puan (Ajansspor, 19.12).' },
  stats: [
    { big: '7G 1B', kick: 'BJK · İÇ SAHA · 8 LİG MAÇI', line: 'Beşiktaş bu sezon evinde ligde yenilmedi; 3 yenilginin üçü de deplasmanda.', src: 'Kaynak: Mynet, DHA', side: 'h' },
    { big: '8', kick: 'VLAHOVIĆ · SON 6 MAÇTA GOL', line: 'Vlahović ligde 14 golde; son 6 maçında 8 gol attı.', src: 'Kaynak: Akşam, 19.12.2026', side: 'h' },
    { big: '4G 2B', kick: 'RİZE · DEPLASMAN · 8 MAÇ', line: 'Rizespor deplasmanda 8 maçta sadece 2 kez kaybetti; son 5 maçta 4 galibiyet.', src: 'Kaynak: Mynet', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-1-4-1 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'oua', lab: 'TROSSARD · AGBADOU YOK', ly: 70, lx: 120 }, { pid: 'olw', lab: 'ŞÜPHELİ', ly: -40, lx: 150 }, { pid: 'tyy', lab: 'SAGNAN SAKAT', ly: -70, lx: -120 }],
    note: "Muhtemel 11'ler henüz açıklanmadı; basın tahminlerinin çoğunluğu. BJK'de stoperde Emirhan / Yasin, Rize'de Olawoyin şüpheli. Emirhan, Murillo ve Salih sarı kart sınırında.",
    // maç içi tahmini yerleşim: BJK hattı orta sahada, Murillo içeri (Salih'in yanına), Ouattara solda uca, İlhan içe; Rize 4-4-1-1 orta blok
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'BJK RAKİP YARIDA, RİZE ORTA BLOKTA', camY: .40, dist: 118, el: 56,
      pos: {
        nub: [.5, .80], emi: [.38, .60], dja: [.62, .60], sal: [.47, .49], mur: [.63, .47], oua: [.10, .34], ilh: [.30, .27], ola: [.42, .35], ork: [.62, .31], cer: [.90, .29], vla: [.50, .22],
        fof: [.5, .05], mit: [.20, .20], tyy: [.40, .19], bak: [.60, .19], ari: [.80, .20], meb: [.18, .31], tan: [.42, .32], dia: [.58, .32], emr: [.82, .31], olw: [.50, .42], bor: [.52, .52]
      },
      bands: [[['emi', 'dja'], 'w', 'İKİLİ KURULUM'], [['mit', 'tyy', 'bak', 'ari'], 'danger', '4-4-1-1'], [['meb', 'tan', 'dia', 'emr'], 'danger']],
      measure: { a: ['tyy', 'bak'], h: ['emi', 'dja'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -190, ly: -290 },
      draw: [
        { k: 'arrow', a: [.80, .62], b: [.65, .49], c: 'acc', at: .6, d: .3, lab: 'BEK İÇERİ', lx: 80, ly: 70 },
        { k: 'arrow', a: [.16, .42], b: [.29, .29], c: 'acc', at: 1.0, d: .3, lab: 'İÇE KAYAR', lx: -40, ly: 80 }
      ]
    }
  },
  verdictHead: 'BEŞİKTAŞ KAZANIR',
  altShort: "Rize'nin baskısı ve ikinci top planı tutarsa, Beşiktaş'ın yüksek hattı cezalandırılır ve maç 1-1 biter."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'BEŞİKTAŞ', head: 'BEK İÇERİ, ČERNÝ DIŞARIDA', result: "1'E 1",
  freeze: { at: 1.1, lead: 0, beats: 8, pad: 5, focus: ['mur', 'emr', 'cer', 'ari'],
    note: "Italiano'nun Beşiktaş'ında bekler hücumda içeri kayar (Neo Spor). Murillo orta sahaya girince Rize'nin sol kanadı Emrecan onunla içeri çekilir.",
    draw: [
      { k: 'arrow', a: [.80, .33], b: [.68, .40], c: 'w', at: 0, d: .35, lab: 'EMRECAN İÇERİ', lx: -60, ly: 110 },
      { k: 'zone', pts: [[.74, .12], [.97, .12], [.97, .36], [.74, .36]], c: 'acc', at: .5, d: .35, lab: "KANATTA 1'E 1", ly: -100, lx: -150 },
      { k: 'arrow', a: 'cer', b: [.86, .17], c: 'acc', at: 1.0, d: .35, dash: true },
      { k: 'arrow', a: [.86, .17], b: [.64, .24], c: 'acc', at: 1.3, d: .35, dash: true, lab: 'GERİ PAS', lx: -40, ly: 70 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'BEŞİKTAŞ', head: 'DIAKITE ÇIKAR, ARA BÖLGE AÇILIR', result: 'PRES KIRILDI',
  freeze: { at: 1.2, lead: 0, beats: 8, pad: 5, focus: ['dia', 'vla', 'ola', 'bak'],
    note: "Recep Uçar: rakibi önde baskıyla uzun topa zorlamak istiyoruz (13.12). Diakite Orkun'a çıkınca arkasında boşluk kalıyor; Vlahović oraya düşüyor.",
    draw: [
      { k: 'arrow', a: [.60, .55], b: 'dia', c: 'w', at: 0, d: .35, lab: 'DIAKITE ÇIKAR', lx: 150, ly: -40 },
      { k: 'circle', a: [.52, .49], r: 7, c: 'acc', at: .45, d: .35, lab: 'ARA BÖLGE', lx: -190, ly: 60 },
      { k: 'arrow', a: 'dja', b: 'vla', c: 'acc', bend: .1, at: .9, d: .35, dash: true },
      { k: 'arrow', a: 'vla', b: [.46, .52], c: 'acc', at: 1.3, d: .3, lab: 'DUVAR', lx: -110, ly: 40 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'RİZESPOR', head: "MURILLO'NUN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.15, lead: 0, beats: 8, pad: 5, focus: ['bor', 'emr', 'mur', 'dja'],
    note: "Uçar'ın planı: uzun top ve ikinci top (13.12). Başakşehir'e 2. golü Emrecan'ın pasında Borrelli attı. Murillo içerideyken sağ koridor boş.",
    draw: [
      { k: 'zone', pts: [[.72, .56], [.97, .56], [.97, .82], [.72, .82]], c: 'danger', at: 0, d: .35, lab: "MURILLO'NUN ARKASI", ly: 150, lx: -60 },
      { k: 'arrow', a: 'bor', b: [.80, .70], c: 'danger', bend: -.1, at: .5, d: .35, dash: true, lab: 'İNDİRME', lx: -230, ly: -60 },
      { k: 'arrow', a: [.78, .40], b: [.84, .70], c: 'w', at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on altıncı hafta: Beşiktaş, Rizespor'u ağırlıyor.",
  table: "Beşiktaş otuz iki puanla dördüncü, Rizespor yirmi üç puanla dokuzuncu.",
  stat1: "Beşiktaş bu sezon evinde hiç kaybetmedi: sekiz maçta yedi galibiyet.",
  stat2: "Vlahović{Vlahoviç} son altı maçta sekiz gol attı.",
  stat3: "Ama Rizespor deplasmanda sekiz maçta sadece iki kez kaybetti.",
  shape: "Kâğıt üstünde Beşiktaş dört bir dört bir; Trossard{Trosar} ve Agbadou{Agbadu} yok. Ama sahada Beşiktaş savunma çizgisini orta sahaya taşır: Murillo{Murilyo} içeri kayıp Salih'in yanına girer, Ouattara{Vatara} sola açılır, İlhan içeri kayar. Rizespor ise dört dört bir birle orta blokta bekler.",
  s1: "Birinci yol içe kayan bek. Murillo{Murilyo} orta sahaya girince, Rize'nin sol kanadı Emrecan da onunla içeri çekilir. Kanatta Černý{Çerni}, Ariss{Aris} ile bire bir kalır. Çizgiye inip geri pası Orkun'a çıkarır.",
  s2: "İkinci yol pres kırılması. Recep Uçar önde baskı istiyor; Diakite{Diyakite} Orkun'a çıktığında arkasında boşluk açılır. Vlahović{Vlahoviç} geriye gelip topu duvar yapar, Olaitan{Olaytan} hatların arasında yüzünü kaleye döner.",
  s3: "Rizespor'un yolu ise ikinci top. Uçar'ın planı belli: uzun top, ikinci top. Murillo{Murilyo} içerideyken sağ koridor boştur; Borrelli{Borelli} topu indirir, Emrecan o boşluğa koşar.",
  verdict: "Benim tahminim üç bir Beşiktaş. Ama Rize'nin baskısı tutar ve yüksek hat cezalandırılırsa, bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
