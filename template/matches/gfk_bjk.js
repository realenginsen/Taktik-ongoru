// Gaziantep FK vs Beşiktaş — Trendyol Süper Lig 2026-27, 15. hafta, 14 Dec 2026, 20:00 TSİ, Gaziantep Stadyumu (hakem Mehmet Türkmen)
// Sources: AA (13.12: tarih/saat/stat/hakem, GFK 14 maçta 2G 2B 10M 8 puan, son 9 maç yenilgi, evinde galibiyet yok; BJK 9G 2B 3M 29 puan; rekabet),
// DHA (13.12: BJK'nin 3 lig yenilgisinin üçü de deplasmanda; Leverkusen 4-0; Vlahović & Murillo idmanda; Trossard cezalı, Agbadou & Ndidi yok;
//   Gaziantep deplasmanında 7 maçta 1G 3B 3M), Ajansspor (13.12 16:39 muhtemel 11'ler, GFK sakat: Fuat, Tobiasz, Stewart), Habertürk (13.12 kamp kadrosu),
// TRT Spor via Star/Türkiye Gazetesi/Duhuliye (12.12 BJK muhtemel 11: Murillo ve Vlahović şüpheli; olmazlarsa Taylan / Oh),
// Haberler.com (11.12 muhtemel 11'ler), DHA & Fanatik (Konyaspor 2-0 GFK: 11, goller — 52' sağdan orta kafa, 90+3' ara pas sonrası şut; Camara sakatlandı),
// Aydınlık (1.12: son 8 maçta 3 attı 17 yedi; evde 7 maçta 2B 5M, 4-13), Habertürk/AA (11.12 Volkan Demirel: "kazanmamız gereken maç", "skor almak istiyoruz"),
// Haberkenti (BJK 6-2 Samsunspor gol detayları: Bayo'nun 1. golü savunma arkasına pas, 2. golü Salih'in kısa pas kaybı; Miretti'nin 2 golü ceza yayından),
// Duhuliye/Neo Spor Semih Sezerli (17.10: Italiano'da savunma çizgisi çok yüksek, bekler hücumda içeri kayıp ikinci forvet oluyor, güçlü pres),
// Medya Siyah Beyaz (31.07: yüksek hat arkada geniş alan bırakıyor; pres sonrası ilk pas zayıfsa rakibe geçiş fırsatı), Sporx (güncel puan tablosu).
// NOT: Resmî 11'ler henüz açıklanmadı; 11'ler basın tahminlerinin pozisyon bazında çoğunluğu. Vlahović ve Murillo şüpheli; Camara (GFK) Konya'da sakatlandı.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FFB020',
    h: { code: 'GFK', name: 'GAZİANTEP FK', col: '#C8102E', colD: '#5E0614', ink: '#FFFFFF', textCol: '#FF5A6E', stripe: '#111111', logo: 'gfk',
      tok: ['#FF6B7D', '#C8102E', '#6E0717'], tokRim: '#111111', tagBar: '#C8102E', run: '#FF7A8A', trail: '#FF5A6E',
      intro: ['#7A0A1A', '#C8102E'], introText: '#FFFFFF', card: ['#A00D25', '#2A0309'], glow: '#FF9AA6',
      shirt: '#C8102E', shirtD: '#6E0717', trim: '#111111', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'BJK', name: 'BEŞİKTAŞ', col: '#4A4A4A', colD: '#000000', ink: '#FFFFFF', textCol: '#FFFFFF', stripe: '#FFFFFF', logo: 'bjk',
      tok: ['#5A5A5A', '#1A1A1A', '#000000'], tokRim: '#FFFFFF', tagBar: '#FFFFFF', run: '#E8E8E8', trail: '#FFFFFF',
      intro: ['#141414', '#2B2B2B'], introText: '#FFFFFF', card: ['#3A3A3A', '#0A0A0A'], glow: '#FFFFFF',
      shirt: '#151515', shirtD: '#000000', stripes: 'rgba(245,245,245,.92)', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#111111' }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 15. HAFTA' },
  intro: { hSmall: '', hBig: 'GAZİANTEP FK', aSmall: '', aBig: 'BEŞİKTAŞ', strip: 'TRENDYOL SÜPER LİG · 15. HAFTA',
    date: '14 ARALIK 2026 · 20:00 TSİ', venue: 'GAZİANTEP STADYUMU' },
  players: {
    ata: ['ATABERK', 'h'], sor: ['SORESCU', 'h'], ard: ['ARDA', 'h'], abe: ['ABENA', 'h'], efe: ['EFE', 'h'], ogu: ['OGÜN', 'h'],
    mel: ['MELEKE', 'h'], gid: ['GİDADO', 'h'], koz: ['KOZŁOWSKI', 'h'], han: ['HANSEN', 'h'], hal: ['HALİL', 'h'],
    nub: ['NÜBEL', 'a'], mur: ['MURILLO', 'a'], dja: ['DJALÓ', 'a'], emi: ['EMİRHAN', 'a'], oua: ['OUATTARA', 'a'], sal: ['SALİH', 'a'],
    ola: ['OLAITAN', 'a'], kok: ['KÖKÇÜ', 'a'], cer: ['ČERNÝ', 'a'], ilh: ['İLHAN', 'a'], oh: ['OH', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'GAZİANTEP FK · 4-2-3-1', formA: 'BEŞİKTAŞ · 4-3-3',
    kickoff: {
      ata: [.5, .95], sor: [.84, .80], ard: [.62, .85], abe: [.38, .85], efe: [.16, .80], ogu: [.40, .72], mel: [.60, .72],
      gid: [.82, .60], koz: [.5, .63], han: [.18, .60], hal: [.5, .54],
      nub: [.5, .05], mur: [.16, .20], dja: [.38, .15], emi: [.62, .15], oua: [.84, .20], sal: [.5, .25],
      ola: [.36, .32], kok: [.64, .32], cer: [.18, .40], ilh: [.82, .40], oh: [.5, .45]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'FORM', consensus: 'GFK SON 9 LİG MAÇI 9M · BJK 9G 2B 3M',
    main: { tag: 'ANA SENARYO', score: '0 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Sağ kanatta bindirme — Černý içeri sürer, Efe'yi çeker; Murillo dışından bindirir, arka direk boş
M.scen.push({
  base: { mur: [.14, .56], cer: [.12, .68], ola: [.34, .64], sal: [.48, .50], kok: [.62, .60], ilh: [.80, .70], oh: [.52, .76], oua: [.88, .58], dja: [.36, .40], emi: [.62, .40], nub: [.5, .12],
    efe: [.16, .84], abe: [.38, .88], ard: [.58, .88], sor: [.80, .84], han: [.20, .76], ogu: [.40, .78], mel: [.58, .78], gid: [.78, .76], koz: [.50, .70], hal: [.52, .58], ata: [.5, .97] },
  moves: [[0.3, 1.3, 'cer', [.26, .76]], [0.4, 1.3, 'efe', [.26, .83]], [0.4, 1.3, 'han', [.28, .76]], [0.5, 1.3, 'ogu', [.36, .80]],
    [0.5, 1.8, 'mur', [.10, .84]], [1.3, 2.3, 'oh', [.44, .90]], [1.3, 2.4, 'ilh', [.64, .91]], [1.4, 2.3, 'abe', [.42, .90]], [1.4, 2.4, 'ard', [.52, .90]],
    [1.6, 2.5, 'sor', [.74, .88]], [1.2, 2.2, 'ola', [.30, .76]], [2.5, 2.9, 'ata', [.54, .96]]],
  ball: [[0, 'ola'], [0.3, 'cer'], [1.3, 'cer'], [1.75, 'mur'], [2.05, 'mur'], [2.6, 'ilh', { h: 3.2 }], [2.75, 'ilh'], [3.05, [.55, 1.005], { h: .5 }]],
  bands: [[0, 9, ['efe', 'abe', 'ard', 'sor'], 'danger', 'DÖRTLÜ SAVUNMA'], [0, 9, ['han', 'ogu', 'mel', 'gid'], 'danger']],
  runs: [['cer', 0.3, 1.3, 'drib'], ['mur', 0.5, 1.8, 'run'], ['ilh', 1.3, 2.4, 'run'], ['oh', 1.3, 2.3, 'run']],
  hls: [[0.2, 1.4, 'cer'], [0.5, 2.1, 'mur'], [0.4, 1.4, 'efe'], [1.9, 9, 'ilh']],
  goldAfter: 1.7,
  cam: [[0, { x: .30, y: .70, dist: 80, el: 60, yaw: 0 }], [1.3, { x: .38, y: .78, dist: 84, el: 60, yaw: 0 }], [2.2, { x: .42, y: .84, dist: 78, el: 56, yaw: 0 }], [8.5, { x: .44, y: .86, dist: 74, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BİNDİRME', title: 'ČERNÝ İÇERİ, MURILLO DIŞARI'
});
// ---- Senaryo 2: Çizgiler arası — Meleke Salih'e çıkar, Ogün Olaitan'a kayar; iki pivotun arası açılır, Kökçü yüzünü döner
M.scen.push({
  base: { sal: [.50, .54], kok: [.62, .64], ola: [.36, .66], ilh: [.84, .70], cer: [.14, .70], oh: [.50, .80], mur: [.20, .58], oua: [.84, .58], dja: [.36, .42], emi: [.62, .42], nub: [.5, .12],
    efe: [.18, .86], abe: [.40, .88], ard: [.60, .88], sor: [.82, .86], han: [.20, .76], ogu: [.42, .77], mel: [.58, .77], gid: [.80, .76], koz: [.52, .68], hal: [.50, .58], ata: [.5, .97] },
  moves: [[0.2, 1.0, 'mel', [.52, .64]], [0.3, 1.1, 'ogu', [.36, .72]], [0.4, 1.2, 'koz', [.46, .60]], [0.5, 1.3, 'kok', [.52, .75]],
    [1.5, 2.4, 'oh', [.60, .91]], [1.5, 2.3, 'ard', [.56, .86]], [1.6, 2.4, 'sor', [.74, .88]], [1.4, 2.3, 'ilh', [.76, .84]], [2.4, 2.8, 'ata', [.56, .96]]],
  ball: [[0, 'sal'], [0.9, 'sal'], [1.25, 'kok'], [1.7, 'kok'], [2.3, 'oh'], [2.5, 'oh'], [2.8, [.56, 1.005], { h: .4 }]],
  bands: [[0, 9, ['han', 'ogu', 'mel', 'gid'], 'danger', 'ORTA SAHA DÖRTLÜSÜ'], [0, 9, ['efe', 'abe', 'ard', 'sor'], 'w']],
  runs: [['kok', 0.5, 1.3, 'run'], ['oh', 1.5, 2.4, 'run'], ['mel', 0.2, 1.0, 'run']],
  hls: [[0, 1.0, 'sal'], [0.2, 1.3, 'mel'], [0.3, 1.3, 'ogu'], [0.5, 2.0, 'kok'], [1.9, 9, 'oh']],
  goldAfter: 1.3,
  cam: [[0, { x: .50, y: .68, dist: 78, el: 60, yaw: 0 }], [1.3, { x: .50, y: .74, dist: 78, el: 60, yaw: 0 }], [2.3, { x: .56, y: .84, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .56, y: .86, dist: 70, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ÇİZGİLER ARASI', title: 'İKİ PİVOT AYRILIRSA KÖKÇÜ'
});
// ---- Senaryo 3: Gaziantep'in yolu — yüksek hatta kısa pas kaybı, Murillo'nun arkasına Hansen
M.scen.push({
  base: { sal: [.48, .30], dja: [.34, .22], emi: [.64, .22], mur: [.14, .42], oua: [.86, .40], kok: [.62, .40], ola: [.38, .42], cer: [.14, .56], ilh: [.82, .55], oh: [.50, .60], nub: [.5, .06],
    hal: [.50, .40], koz: [.58, .46], han: [.22, .52], gid: [.80, .54], ogu: [.42, .58], mel: [.60, .60], efe: [.18, .72], abe: [.40, .76], ard: [.60, .76], sor: [.82, .72], ata: [.5, .95] },
  moves: [[0.0, 0.45, 'hal', [.48, .33]], [0.0, 0.45, 'koz', [.52, .34]], [0.5, 1.6, 'han', [.14, .20]], [0.6, 1.8, 'hal', [.44, .12]],
    [0.7, 1.8, 'dja', [.24, .18]], [0.8, 1.8, 'mur', [.16, .32]], [0.9, 1.9, 'emi', [.50, .14]], [0.6, 1.5, 'sal', [.42, .26]], [1.9, 2.2, 'nub', [.44, .06]]],
  ball: [[0, 'dja'], [0.3, 'sal'], [0.5, 'koz'], [0.75, 'koz'], [1.55, 'han', { h: 1.2 }], [1.75, 'han'], [2.05, 'hal', { h: .6 }], [2.15, 'hal'], [2.4, [.47, -.005], { h: .5 }]],
  bands: [[0, 9, ['mur', 'dja', 'emi', 'oua'], 'w', 'YÜKSEK HAT']],
  runs: [['han', 0.5, 1.6, 'run'], ['hal', 0.6, 1.8, 'run'], ['mur', 0.8, 1.8, 'run']],
  hls: [[0, 0.6, 'sal'], [0.3, 1.0, 'koz'], [0.5, 2.0, 'han'], [0.6, 9, 'hal'], [0.8, 1.8, 'mur']],
  goldAfter: 0.9,
  cam: [[0, { x: .40, y: .38, dist: 76, el: 58, yaw: 0 }], [0.9, { x: .32, y: .32, dist: 80, el: 58, yaw: 0 }], [1.8, { x: .34, y: .22, dist: 68, el: 54, yaw: 0 }], [8.5, { x: .40, y: .16, dist: 68, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · GAZİANTEP'İN YOLU", title: "YÜKSEK HATTIN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'SÜPER LİG · 15. HAFTA · 14 ARALIK 20:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '15. HAFTA' },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU',
    list: [1, 2, 3, 4, 5, 16, 17, 18],
    rows: [{ pos: 4, side: 'a', name: 'Beşiktaş', pts: 29 }, { pos: 17, side: 'h', name: 'Gaziantep FK', pts: 8 }],
    note: "Beşiktaş 14 maçta 29 puanla 4. sırada; Gaziantep FK 8 puanla 17. sırada ve üst üste 9 lig maçını kaybetti (AA)." },
  stats: [
    { big: '3-19', kick: 'GAZİANTEP · SON 9 LİG MAÇI', line: 'Üst üste 9 yenilgi: bu sürede 3 gol attı, 19 gol yedi.', src: 'Kaynak: Aydınlık (son 8 maç 3-17), DHA (Konyaspor 2-0)', side: 'h' },
    { big: '0', kick: 'GAZİANTEP · EVDE GALİBİYET', line: 'Sahasında 7 lig maçında galibiyet yok: 2 beraberlik, 5 yenilgi.', src: 'Kaynak: Aydınlık, AA', side: 'h' },
    { big: '3/3', kick: 'BEŞİKTAŞ · LİGDEKİ YENİLGİLER', line: "Beşiktaş'ın ligdeki 3 yenilgisinin üçü de deplasmanda geldi.", src: 'Kaynak: DHA', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 4-3-3',
    missing: [{ pid: 'ilh', lab: 'TROSSARD CEZALI', ly: 74, lx: -150 }, { pid: 'oh', lab: 'VLAHOVIĆ ŞÜPHELİ', ly: 74, lx: 150 }, { pid: 'mur', lab: 'ŞÜPHELİ', ly: -70, lx: 60 }, { pid: 'han', lab: 'CAMARA SAKAT', ly: 70, lx: 120 }],
    note: "Muhtemel 11'ler henüz açıklanmadı; basın tahminlerinin çoğunluğu. BJK'de Agbadou ve Ndidi yok; Vlahović oynarsa Oh'un yerine, Murillo yetişmezse sağ bekte değişiklik.",
    // maç içi tahmini yerleşim: BJK savunma çizgisi orta sahada, Murillo içeri kayar (ikinci forvet), kanatlar açık; Gaziantep 4-4-1-1 kendi yarısında
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'YÜKSEK HAT, ALÇAK BLOK', camY: .62, dist: 118, el: 56,
      pos: {
        nub: [.5, .22], dja: [.33, .44], emi: [.67, .44], sal: [.50, .52], mur: [.30, .64], oua: [.90, .66],
        kok: [.60, .62], ola: [.42, .70], cer: [.10, .73], ilh: [.68, .77], oh: [.50, .82],
        ata: [.5, .97], sor: [.80, .86], ard: [.60, .89], abe: [.41, .89], efe: [.20, .86],
        gid: [.80, .78], mel: [.58, .79], ogu: [.42, .79], han: [.20, .78], koz: [.50, .71], hal: [.52, .58]
      },
      bands: [[['dja', 'sal', 'emi'], 'w', 'YÜKSEK HAT'], [['efe', 'abe', 'ard', 'sor'], 'danger', '4-4-1-1'], [['han', 'ogu', 'mel', 'gid'], 'danger']],
      measure: { a: ['dja', 'emi'], h: ['abe', 'ard'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -200, ly: -330 },
      draw: [
        { k: 'arrow', a: [.16, .52], b: [.28, .62], c: 'acc', at: .6, d: .3, lab: 'BEK İÇERİ', lx: -40, ly: -70 },
        { k: 'arrow', a: [.20, .66], b: [.10, .72], c: 'acc', at: 1.0, d: .3, lab: 'KANAT AÇIK', lx: 40, ly: 90 }
      ]
    }
  },
  verdictHead: 'BEŞİKTAŞ KAZANIR',
  altShort: "İlk yarı golsüz geçer ve Gaziantep yüksek hattın arkasını bir kez bulursa maç 1-1'e döner."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'BEŞİKTAŞ', head: 'ČERNÝ İÇERİ, MURILLO DIŞARI', result: 'ARKA DİREK',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 4, focus: ['cer', 'mur', 'efe', 'ilh'],
    note: "Gaziantep, Konya'da ilk golü sağdan gelen ortaya kafayla yedi (DHA). Černý içeri sürünce Efe onunla gider, Murillo'nun koridoru açılır.",
    draw: [
      { k: 'arrow', a: [.14, .70], b: [.26, .76], c: 'w', at: 0, d: .35, lab: 'İÇERİ SÜRER', lx: 120, ly: -90 },
      { k: 'zone', pts: [[.02, .74], [.18, .74], [.18, .92], [.02, .92]], c: 'acc', at: .45, d: .35, lab: 'BİNDİRME', lx: 110, ly: 130 },
      { k: 'circle', a: [.64, .91], r: 6, c: 'acc', at: .9, d: .35, lab: 'ARKA DİREK', lx: -90, ly: -120 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'BEŞİKTAŞ', head: 'İKİ PİVOT AYRILIRSA KÖKÇÜ', result: 'BOŞ ADAM',
  freeze: { at: 1.25, lead: 0, beats: 8, pad: 6, focus: ['mel', 'ogu', 'kok', 'oh'],
    note: "Samsunspor'a karşı Miretti'nin 2 golü ceza yayı civarından geldi (Haberkenti). Pivotlar ayrılınca çizgiler arasında yüzünü dönen oyuncu şut ya da ara pas bulur.",
    draw: [
      { k: 'arrow', a: [.58, .77], b: 'mel', c: 'w', at: 0, d: .35, lab: 'ÖNE ÇIKAR', lx: -190, ly: -50 },
      { k: 'circle', a: [.52, .75], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', lx: 170, ly: 90 },
      { k: 'arrow', a: 'kok', b: [.60, .91], c: 'acc', bend: .1, at: .95, d: .4, dash: true }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'GAZİANTEP FK', head: 'YÜKSEK HATTIN ARKASI', result: 'TEHLİKE',
  freeze: { at: 0.8, lead: 0, beats: 8, pad: 4, focus: ['sal', 'koz', 'han', 'mur'],
    note: "Samsunspor'un iki golü de buradan: savunma arkasına pas ve Salih'in kısa pas kaybı (Haberkenti). Italiano'da hat yüksek, bek hücumda (Neo Spor).",
    draw: [
      { k: 'circle', a: [.48, .32], r: 5, c: 'danger', at: 0, d: .35, lab: 'PAS KAYBI', lx: 40, ly: 150 },
      { k: 'zone', pts: [[.04, .14], [.28, .14], [.28, .34], [.04, .34]], c: 'danger', at: .45, d: .35, lab: "MURILLO'NUN ARKASI", lx: 190, ly: -40 },
      { k: 'arrow', a: 'koz', b: [.14, .20], c: 'danger', bend: -.12, at: .9, d: .4, dash: true }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on beşinci hafta: Gaziantep, Beşiktaş'ı ağırlıyor.",
  table: "Beşiktaş yirmi dokuz puanla dördüncü, Gaziantep sekiz puanla on yedinci sırada.",
  stat1: "Gaziantep üst üste dokuz maç kaybetti; üç gol attı, on dokuz yedi.",
  stat2: "Bu sezon kendi sahasında hâlâ kazanamadı.",
  stat3: "Ama Beşiktaş'ın üç yenilgisinin üçü de deplasmanda.",
  shape: "Trossard{Trosar} cezalı, Vlahović{Vlahoviç} şüpheli; forvette Oh{O} bekleniyor. Sahada Beşiktaş savunma çizgisini orta sahaya taşır. Murillo{Murilyo} içeri kayar, Černý{Çerni} kanatta açık kalır. Gaziantep ise dört dört bir bir ile kendi yarısına çekilir.",
  s1: "Birinci yol bindirme. Černý{Çerni} topla içeri sürer, Efe onunla birlikte içeri gelir. Murillo{Murilyo} dışarıdan bindirir ve koridor boş kalır. Gaziantep Konya'da da sağdan gelen ortaya teslim oldu; arka direk tehlikeli.",
  s2: "İkinci yol çizgiler arası. Meleke öne çıkıp Salih'e baskı yaparsa, iki ön libero birbirinden ayrılır. Kökçü tam aradaki boşlukta yüzünü kaleye döner ve Oh{O} savunma arkasına koşar.",
  s3: "Gaziantep'in yolu ise pas kaybı. Beşiktaş'ın hattı yüksek, sağ bek hücumda. Salih'in kısa pası kesilirse Hansen{Hansın} Murillo'nun{Murilyonun} arkasına koşar, Halil ceza sahasına girer.",
  verdict: "Benim tahminim iki sıfır Beşiktaş. Ama ilk yarı golsüz geçer ve Gaziantep bir kez arkaya sızarsa, bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
