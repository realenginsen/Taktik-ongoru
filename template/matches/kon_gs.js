// TÜMOSAN Konyaspor vs Galatasaray — Turkcell Süper Kupa yarı finali (tek maç), 4 Ocak 2027 Pazartesi 20:30 TSİ, Yeni Adana Stadyumu
// DENEME KURGUSU (hesap sahibinin 2 Ocak isteği: en fazla 60 sn, 1 rakam kartı, 2 varyasyon; paylaşım 3 Ocak akşamı ayrı görevle)
// Kaynaklar: Milli Gazete & anadoludabugun (tarih/saat/stat, Palut Süper Kupa sözleri 23.12), Takvim 02.01.2027 (Osimhen, Leão sakat; Süper Kupa'da yok),
// İstiklal 19.12 (GS–Alanya ilk 11), Aydınlık 19.12 (Torreira golü: Jakobs ortası → Barış Alper → Torreira; GS 13 maç yenilgisiz), Habertürk (Cedric 89', Hadergjonaj korneri,
// arka direk; Lemina bel sakatlığı), Fotomaç/Milliyet 23.12 (GS 7-0 Muşspor), Yeni Asır 30.10 (Konya 0-4 GS: Osimhen serbest vuruştan kafa, Yunus kısa korner sonrası),
// Hürriyet 31.10 (Palut: "iki golü duran toptan yedik", "hız farkı vardı"), haberkenti 19.12 (Konya–Eyüp 1-0 ilk 11, Melih 41'), NTV 05.12 (Muleka arka direkte
// Türüç'ün sağ kanat ortasına kafa), A Haber (16. hafta puan durumu: GS 1. 39, Konya 12. 17), footballwebpages (Konya sonuçları: 16 maçta 14 attı 22 yedi).
// NOT: Muhtemel 11'ler 2 Ocak itibarıyla açıklanmadı; 11'ler son lig maçı kadroları + sakatlık bilgisiyle kuruldu.
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#B388FF',
    h: { code: 'KON', name: 'KONYASPOR', col: '#00833E', colD: '#004D24', ink: '#FFFFFF', textCol: '#5CE08F', stripe: '#FFFFFF', logo: 'kon',
      tok: ['#3FBF72', '#00833E', '#004D24'], tokRim: '#FFFFFF', tagBar: '#00833E', run: '#7BEAA5', trail: '#5CE08F',
      intro: ['#004D24', '#00833E'], introText: '#FFFFFF', card: ['#00833E', '#00240F'], glow: '#A8F5C6',
      shirt: '#00833E', shirtD: '#004D24', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'GS', name: 'GALATASARAY', col: '#B5112E', colD: '#5C0716', ink: '#FFFFFF', textCol: '#FF5C75', stripe: '#FDB912', logo: 'gs',
      tok: ['#FF6B83', '#B5112E', '#6E0A1C'], tokRim: '#FDB912', tagBar: '#B5112E', run: '#FF7A90', trail: '#FF5C75',
      intro: ['#8E0D24', '#FDB912'], introText: '#FFFFFF', card: ['#8E0D24', '#2A0409'], glow: '#FF9AAB',
      shirt: '#B5112E', shirtD: '#6E0A1C', trim: '#FDB912', numCol: '#FDB912', numStroke: null }
  },
  hud: { comp: 'SÜPER KUPA · YARI FİNAL' },
  intro: { hSmall: 'TÜMOSAN', hBig: 'KONYASPOR', aSmall: '', aBig: 'GALATASARAY', strip: 'TURKCELL SÜPER KUPA · YARI FİNAL',
    date: '4 OCAK 2027 · 20:30 TSİ', venue: 'YENİ ADANA STADYUMU' },
  players: {
    bah: ['BAHADIR', 'h'], ahm: ['AHMET OĞUZ', 'h'], ugy: ['UĞURCAN Y.', 'h'], ban: ['BANIYA', 'h'], mas: ['MASUAKU', 'h'],
    tur: ['DENİZ TÜRÜÇ', 'h'], jev: ['JEVTOVIC', 'h'], mel: ['MELİH', 'h'], emi: ['EMİR BARS', 'h'], ens: ['ENİS DESTAN', 'h'], mul: ['MULEKA', 'h'],
    ugu: ['UĞURCAN', 'a'], sal: ['SALLAI', 'a'], abd: ['ABDÜLKERİM', 'a'], dav: ['D. SÁNCHEZ', 'a'], jak: ['JAKOBS', 'a'], tor: ['TORREIRA', 'a'],
    sar: ['SARA', 'a'], yun: ['YUNUS', 'a'], bat: ['BATRAKOV', 'a'], bar: ['BARIŞ ALPER', 'a'], den: ['DENİZ GÜL', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'KONYASPOR · 4-4-2', formA: 'GALATASARAY · 4-2-3-1',
    kickoff: {
      bah: [.5, .95], ahm: [.86, .80], ugy: [.62, .86], ban: [.38, .86], mas: [.14, .80],
      tur: [.84, .66], jev: [.60, .70], mel: [.40, .70], emi: [.16, .66], ens: [.42, .55], mul: [.58, .54],
      ugu: [.5, .05], sal: [.16, .20], abd: [.38, .15], dav: [.62, .15], jak: [.84, .20], tor: [.40, .30], sar: [.60, .30],
      yun: [.18, .40], bat: [.5, .38], bar: [.82, .40], den: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'FORM', consensus: 'GS SON 14 MAÇTA YENİLGİSİZ · KONYA SON 4 MAÇTA 3G',
    main: { tag: 'ANA SENARYO', score: '0 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Varyasyon 1: Sol kanat bindirmesi — Jakobs dıştan, Barış Alper içeri; Konya'nın sağ beki ikisi arasında, ceza yayı boş, Torreira arkadan gelir
M.scen.push({
  base: { ugu: [.5, .16], abd: [.38, .40], dav: [.60, .40], sal: [.16, .52], tor: [.50, .50], sar: [.58, .58], jak: [.86, .64], bar: [.74, .72], bat: [.46, .68], yun: [.30, .72], den: [.50, .80],
    bah: [.5, .97], mas: [.20, .86], ban: [.40, .89], ugy: [.58, .89], ahm: [.78, .86], emi: [.24, .76], mel: [.42, .77], jev: [.58, .77], tur: [.78, .75], ens: [.44, .62], mul: [.56, .60] },
  moves: [[0.3, 1.3, 'bar', [.68, .80]], [0.4, 1.3, 'ahm', [.72, .84]], [0.3, 1.5, 'jak', [.90, .85]], [0.6, 1.6, 'tur', [.84, .78]],
    [0.8, 1.8, 'ugy', [.58, .93]], [0.8, 1.8, 'ban', [.44, .93]], [0.9, 1.9, 'jev', [.62, .86]], [0.9, 1.9, 'mel', [.48, .87]], [1.0, 2.0, 'den', [.46, .90]],
    [0.8, 2.2, 'tor', [.54, .79]], [1.2, 2.2, 'sar', [.62, .72]], [2.5, 2.9, 'bah', [.52, .97]]],
  ball: [[0, 'sar'], [0.35, 'bar'], [1.2, 'bar'], [1.5, 'jak'], [1.7, 'jak'], [2.2, 'tor'], [2.35, 'tor'], [2.8, [.53, 1.005], { h: .4 }]],
  bands: [[0, 9, ['mas', 'ban', 'ugy', 'ahm'], 'danger', 'DÖRTLÜ SAVUNMA'], [0, 9, ['emi', 'mel', 'jev', 'tur'], 'danger']],
  runs: [['jak', 0.3, 1.5, 'run'], ['bar', 0.3, 1.3, 'drib'], ['tor', 0.8, 2.2, 'run']],
  hls: [[0.2, 1.4, 'bar'], [0.4, 9, 'jak'], [1.2, 9, 'tor']],
  goldAfter: 1.6,
  cam: [[0, { x: .68, y: .72, dist: 80, el: 62, yaw: 0 }], [1.5, { x: .68, y: .78, dist: 84, el: 60, yaw: 0 }], [2.2, { x: .58, y: .84, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .56, y: .88, dist: 66, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BİNDİRME', title: 'JAKOBS DIŞTAN, TORREIRA ARKADAN'
});
// ---- Varyasyon 2: Konya'nın yolu — Jakobs hücumdayken arkası; Türüç sağdan ortalar, Muleka arka direkte Sallai ile
M.scen.push({
  base: { ugu: [.5, .06], abd: [.42, .36], dav: [.60, .36], sal: [.22, .40], tor: [.50, .46], sar: [.60, .56], jak: [.86, .62], bar: [.74, .70], bat: [.48, .68], yun: [.30, .70], den: [.52, .78],
    bah: [.5, .95], mas: [.20, .82], ban: [.40, .86], ugy: [.60, .86], ahm: [.78, .82], emi: [.24, .64], mel: [.56, .66], jev: [.44, .72], tur: [.80, .54], ens: [.44, .46], mul: [.56, .44] },
  moves: [[0.4, 1.7, 'tur', [.86, .24]], [0.5, 1.8, 'jak', [.84, .36]], [0.5, 1.9, 'mul', [.34, .12]], [0.6, 1.9, 'ens', [.52, .13]],
    [0.5, 1.8, 'sal', [.31, .14]], [0.5, 1.8, 'abd', [.46, .14]], [0.5, 1.8, 'dav', [.60, .17]], [0.6, 1.8, 'tor', [.54, .30]], [0.6, 1.8, 'emi', [.26, .32]], [2.0, 2.3, 'ugu', [.44, .05]]],
  ball: [[0, 'mel'], [0.4, 'tur'], [1.7, 'tur'], [2.05, 'mul', { h: 3 }], [2.2, 'mul'], [2.5, [.46, -.005], { h: .5 }]],
  bands: [[0, 9, ['sal', 'abd', 'dav'], 'w', 'GS SAVUNMASI']],
  runs: [['tur', 0.4, 1.7, 'drib'], ['mul', 0.5, 1.9, 'run'], ['jak', 0.5, 1.8, 'run']],
  hls: [[0.3, 9, 'tur'], [0.5, 1.8, 'jak'], [1.2, 9, 'mul'], [1.4, 9, 'sal']],
  goldAfter: 1.7,
  cam: [[0, { x: .64, y: .58, dist: 80, el: 58, yaw: 0 }], [1.0, { x: .70, y: .40, dist: 82, el: 58, yaw: 0 }], [1.7, { x: .62, y: .24, dist: 80, el: 54, yaw: 0 }], [8.5, { x: .48, y: .16, dist: 66, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 2 · KONYA'NIN KAPISI", title: 'ARKA DİREKTE MULEKA'
});

// ================= v3 reels kurgusu (60 sn deneme) =================
M.reel = {
  speed: .55, teleSlow: 2.2,
  tag: 'SÜPER KUPA · YARI FİNAL · 4 OCAK 20:30',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER KUPA', sub: 'YARI FİNAL' },
  stats: [
    { big: '0-4', kick: "EKİMDE KONYA'DA · 10. HAFTA", line: "GS ligde Konya'yı 4-0 yendi; ilk iki gol duran toptan geldi.", src: 'Kaynak: Yeni Asır, Hürriyet (İlhan Palut)', side: 'a' }
  ],
  shape: {
    beats: 26,
    kicker: "OLASI 11'LER", head: '4-4-2 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'den', lab: 'OSİMHEN YOK', ly: 74, lx: -150 }, { pid: 'bar', lab: 'LEÃO YOK', ly: -74, lx: 60 }],
    note: "Muhtemel 11'ler henüz açıklanmadı; iki takımda da son lig maçı 11'i. GS'de Osimhen ve Leão sakat, Lemina bel sakatlığı yaşıyor.",
    // maç içi yerleşim: GS çizgiyi orta sahaya taşır, Jakobs sol kanatta yüksek, Yunus ve Barış içeride; Konya 4-4-2 orta-alt blok
    inGame: {
      at: (7 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'GS ÖNDE, KONYA BLOKTA', camY: .62, dist: 118, el: 56,
      pos: {
        ugu: [.5, .18], abd: [.38, .40], dav: [.60, .40], tor: [.50, .46], sal: [.14, .52], jak: [.88, .66],
        sar: [.58, .56], bat: [.48, .66], yun: [.32, .72], bar: [.72, .74], den: [.50, .80],
        bah: [.5, .97], mas: [.20, .86], ban: [.40, .89], ugy: [.58, .89], ahm: [.78, .86],
        emi: [.22, .76], mel: [.42, .77], jev: [.58, .77], tur: [.78, .75], ens: [.44, .63], mul: [.56, .60]
      },
      bands: [[['abd', 'tor', 'dav'], 'w', 'ÇİZGİ ORTADA'], [['mas', 'ban', 'ugy', 'ahm'], 'danger', '4-4-2 BLOK'], [['emi', 'mel', 'jev', 'tur'], 'danger']],
      measure: { a: ['abd', 'dav'], h: ['ban', 'ugy'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -200, ly: -340 },
      draw: [
        { k: 'arrow', a: [.84, .50], b: [.88, .64], c: 'acc', at: .6, d: .3, lab: 'JAKOBS KANATTA', lx: -20, ly: -60 },
        { k: 'arrow', a: [.22, .62], b: [.31, .71], c: 'acc', at: 1.0, d: .3, lab: 'İÇERİ KAYAR', lx: -60, ly: -90 }
      ]
    }
  },
  verdictHead: 'GALATASARAY FİNALE',
  altShort: "İkinci gol gelmez ve GS geç dakikalarda duran top verirse, Konya arka direkten skoru 1-2'ye taşır."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'GALATASARAY', head: 'JAKOBS DIŞTAN, TORREIRA ARKADAN', result: 'BOŞ ADAM',
  freeze: { at: 1.5, lead: 0, beats: 8, pad: 3, focus: ['jak', 'bar', 'ahm', 'tor'],
    note: "Alanya maçındaki gol: Jakobs soldan ortaladı, Barış Alper çevirdi, Torreira arkadan gelip attı (Aydınlık).",
    draw: [
      { k: 'circle', a: 'ahm', r: 5, c: 'danger', at: 0, d: .35, lab: 'İKİ ADAM ARASINDA', lx: 60, ly: 140 },
      { k: 'zone', pts: [[.46, .74], [.64, .74], [.64, .83], [.46, .83]], c: 'acc', at: .5, d: .35, lab: 'CEZA YAYI BOŞ', ly: -160 },
      { k: 'arrow', a: 'jak', b: [.55, .79], c: 'acc', bend: .12, at: 1.0, d: .4, dash: true, lab: 'GERİ PAS', lx: 20, ly: -70 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'KONYASPOR', head: 'ARKA DİREKTE MULEKA', result: 'TEHLİKE',
  freeze: { at: 1.7, lead: 0, beats: 8, pad: 4, focus: ['tur', 'jak', 'mul', 'sal'],
    note: "Muleka, Gaziantep'e karşı Türüç'ün sağdan ortasına arka direkte kafayla gol attı (NTV).",
    draw: [
      { k: 'zone', pts: [[.74, .20], [.96, .20], [.96, .36], [.74, .36]], c: 'danger', at: 0, d: .35, lab: "JAKOBS'UN ARKASI", lx: -130, ly: 120 },
      { k: 'circle', a: [.33, .12], r: 6, c: 'danger', at: .5, d: .35, lab: 'ARKA DİREK', lx: 140, ly: 250 },
      { k: 'arrow', a: 'tur', b: [.34, .12], c: 'danger', bend: -.12, at: 1.0, d: .4, dash: true, lab: 'ORTA', lx: 60, ly: -60 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Kupa yarı finali: Konyaspor ile Galatasaray Adana'da.",
  stat1: "Ekimde Konya'da 4-0{dört sıfır} bitti; iki gol duran toptan.",
  shape: "Sahada Galatasaray çizgiyi orta sahaya taşır; Jakobs{Yakobs} sol kanada çıkar, Yunus içeri kayar. Konya ise 4-4-2{dört dört iki} blokta bekler.",
  s1: "Birinci yol sol kanat. Jakobs{Yakobs} dıştan bindirir, Barış Alper içeri kayar; Konya'nın sağ beki ikisinin arasında kalır. Geri pas ceza yayına, Torreira{Toreyra} arkadan gelir.",
  s2: "Konya'nın yolu arka direk. Jakobs{Yakobs} hücumdayken Türüç sağdan ortalar, Muleka arka direkte Sallai{Salay} ile kafa kafaya kalır.",
  verdict: "Benim tahminim 2-0{iki sıfır} Galatasaray. Ama ikinci gol gelmezse, Konya'nın arka direği skoru 2-1{iki bire} taşır.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
