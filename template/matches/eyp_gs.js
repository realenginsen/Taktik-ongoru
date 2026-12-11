// Eyüpspor vs Galatasaray — Trendyol Süper Lig 2026-27, 15. hafta, 12 Dec 2026, 19:00 TSİ, Kasımpaşa Recep Tayyip Erdoğan Stadyumu (TFF 9 Aralık'ta statı değiştirdi)
// Sources: Milli Gazete (tarih, saat, yeni stat), New Göktürk / Sporx fikstür verisi (Eyüp son 10: 1G 1B 8M, 7-24; son 5 iç saha yenilgi; GS son 10: 8G 2B),
// Duhuliye (14. hafta puan tablosu: GS 1. 35, Eyüp 18. 4), DHA (Gençlerbirliği 0-0 Eyüpspor ilk 11, Pintor kırmızı), NTV Spor (Eyüp 10 hafta sonra puan),
// İHA & Aksiyon (Dalcı: beşli savunma, bek kanatçıyı takip, 8'ler ikili sıkıştırma, stoper kademesi), Habertürk/Mynet (Sánchez sarı kart cezalısı),
// Yeniçağ (AEK 3-3 GS: 11, Torreira'nın Batrakov kornerinden golü), FotMob (Eyüp kadro/numara, Yiğit Demir sakat), Fotomaç (Osimhen, Leão sakat)
// NOT: Maç öncesi muhtemel 11'ler henüz yayımlanmadı (10 Aralık); 11'ler son maç kadroları + ceza/sakatlık bilgisiyle kuruldu. Paylaşımdan önce yenilenecek.
// 11.12 18:50 kontrol: Mynet — Eyüp şüpheli Yiğit Demir, Yusuf Barası; Pintor cezalı. Milliyet/Sözcü — Singo sağ bekten çekiliyor, Sallai sağ bek. CNN Türk — GS eksik Osimhen, Leão, Sánchez.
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
    ugu: ['UĞURCAN', 'a'], sal: ['SALLAI', 'a'], sin: ['SINGO', 'a'], abd: ['ABDÜLKERİM', 'a'], ere: ['EREN', 'a'], tor: ['TORREIRA', 'a'],
    sar: ['SARA', 'a'], yun: ['YUNUS', 'a'], bat: ['BATRAKOV', 'a'], bar: ['BARIŞ ALPER', 'a'], den: ['DENİZ GÜL', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'EYÜPSPOR · 5-3-2', formA: 'GALATASARAY · 4-2-3-1',
    kickoff: {
      emr: [.5, .95], cos: [.88, .72], jul: [.66, .85], yig: [.5, .87], any: [.34, .85], met: [.12, .72], yao: [.62, .68], tas: [.5, .70], ham: [.38, .68],
      sad: [.40, .54], yus: [.60, .54],
      ugu: [.5, .05], sal: [.16, .20], sin: [.38, .15], abd: [.62, .15], ere: [.84, .20], tor: [.40, .30], sar: [.60, .30],
      yun: [.18, .40], bat: [.5, .38], bar: [.82, .40], den: [.5, .47]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 10 MAÇ', consensus: 'GS 8G 2B · EYÜPSPOR 1G 1B 8M (7-24)',
    main: { tag: 'ANA SENARYO', score: '0 – 3', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Blok kayması — GS sağda yük bindirir, Eyüp'ün tüm bloğu kayar, çapraz topla karşı kanatta Barış Alper yalnız
M.scen.push({
  base: { sal: [.14, .56], yun: [.20, .62], bat: [.40, .62], sar: [.38, .50], tor: [.52, .46], den: [.52, .76], bar: [.82, .62], ere: [.86, .50], sin: [.40, .32], abd: [.62, .32], ugu: [.5, .06],
    met: [.14, .80], any: [.32, .85], yig: [.5, .87], jul: [.68, .85], cos: [.86, .80], ham: [.36, .72], tas: [.5, .74], yao: [.64, .72], sad: [.42, .58], yus: [.58, .58], emr: [.5, .96] },
  moves: [[0.2, 1.2, 'met', [.14, .78]], [0.2, 1.2, 'any', [.26, .84]], [0.2, 1.2, 'yig', [.40, .86]], [0.2, 1.2, 'jul', [.54, .86]], [0.2, 1.2, 'cos', [.70, .82]],
    [0.2, 1.2, 'ham', [.24, .72]], [0.2, 1.2, 'tas', [.36, .73]], [0.2, 1.2, 'yao', [.50, .72]], [0.2, 1.2, 'sad', [.32, .60]], [0.2, 1.2, 'yus', [.46, .60]],
    [0.3, 1.2, 'sal', [.10, .70]], [0.3, 1.2, 'bat', [.30, .66]], [0.3, 1.2, 'yun', [.18, .68]], [0.5, 1.3, 'sar', [.32, .56]],
    [1.4, 2.4, 'bar', [.86, .72]], [2.4, 3.0, 'bar', [.72, .80]], [2.3, 3.0, 'cos', [.78, .80]], [1.6, 2.6, 'jul', [.62, .86]], [1.6, 2.6, 'yao', [.60, .74]], [1.4, 2.6, 'den', [.56, .88]], [2.9, 3.3, 'emr', [.52, .96]]],
  ball: [[0, 'sar'], [0.4, 'yun'], [1.1, 'yun'], [1.4, 'sar'], [1.6, 'sar'], [2.35, 'bar', { h: 4 }], [3.0, 'bar'], [3.3, [.53, 1.005], { h: .4 }]],
  bands: [[0, 9, ['met', 'any', 'yig', 'jul', 'cos'], 'danger', 'BEŞLİ SAVUNMA'], [0, 9, ['ham', 'tas', 'yao'], 'danger']],
  runs: [['bar', 1.4, 2.4, 'run'], ['bar', 2.4, 3.0, 'drib'], ['sal', 0.3, 1.2, 'run']],
  hls: [[0.3, 1.4, 'yun'], [1.2, 2.4, 'sar'], [1.4, 9, 'bar']],
  goldAfter: 1.6,
  cam: [[0, { x: .44, y: .70, dist: 84, el: 62, yaw: 0 }], [1.3, { x: .56, y: .74, dist: 94, el: 62, yaw: 0 }], [2.4, { x: .64, y: .78, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .60, y: .86, dist: 66, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BLOK KAYMASI', title: 'BİR KANADA KAY, KARŞIDAN VUR'
});
// ---- Senaryo 2: Ara bölge — Eyüp'ün 8 numarası (Yao) kanatta ikili sıkıştırmaya çıkar, Batrakov boşalan alanda
M.scen.push({
  base: { bar: [.84, .62], ere: [.88, .50], bat: [.54, .60], den: [.50, .76], sar: [.58, .48], tor: [.44, .46], yun: [.18, .64], sal: [.14, .50], sin: [.40, .32], abd: [.62, .32], ugu: [.5, .06],
    cos: [.86, .80], jul: [.68, .85], yig: [.5, .87], any: [.32, .85], met: [.14, .80], yao: [.64, .72], tas: [.5, .74], ham: [.36, .72], sad: [.42, .58], yus: [.58, .58], emr: [.5, .96] },
  moves: [[0.2, 0.9, 'bar', [.84, .68]], [0.3, 1.0, 'cos', [.85, .74]], [0.4, 1.1, 'yao', [.78, .70]], [0.6, 1.3, 'bat', [.64, .72]], [0.6, 1.3, 'tas', [.54, .75]],
    [1.4, 2.3, 'den', [.58, .90]], [1.5, 2.3, 'jul', [.64, .90]], [1.5, 2.3, 'yig', [.52, .90]], [2.3, 2.7, 'emr', [.52, .96]]],
  ball: [[0, 'sar'], [0.4, 'bar'], [1.1, 'bar'], [1.4, 'bat'], [1.7, 'bat'], [2.25, 'den'], [2.45, 'den'], [2.75, [.47, 1.005], { h: .4 }]],
  bands: [[0, 9, ['ham', 'tas', 'yao'], 'danger', 'ORTA SAHA ÜÇLÜSÜ'], [0, 9, ['met', 'any', 'yig', 'jul', 'cos'], 'w']],
  runs: [['bat', 0.6, 1.3, 'run'], ['den', 1.4, 2.3, 'run'], ['yao', 0.4, 1.1, 'run']],
  hls: [[0.2, 1.3, 'bar'], [0.4, 1.4, 'yao'], [0.6, 2.0, 'bat'], [1.9, 9, 'den']],
  goldAfter: 1.4,
  cam: [[0, { x: .66, y: .68, dist: 76, el: 60, yaw: 4 }], [1.3, { x: .64, y: .72, dist: 78, el: 60, yaw: 2 }], [2.3, { x: .58, y: .84, dist: 64, el: 54, yaw: 0 }], [8.5, { x: .54, y: .88, dist: 66, el: 52, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ARA BÖLGE', title: "8 NUMARA ÇIKAR, BATRAKOV GİRER"
});
// ---- Senaryo 3: Eyüp'ün tek kapısı — top kaybı, Sallai önde; Mete Demir arkasındaki koridora, Barası ön direğe
M.scen.push({
  base: { sal: [.14, .62], yun: [.22, .70], bat: [.48, .68], den: [.52, .80], bar: [.80, .70], ere: [.86, .56], sar: [.56, .56], tor: [.44, .52], sin: [.40, .38], abd: [.60, .38], ugu: [.5, .06],
    tas: [.48, .72], ham: [.36, .74], yao: [.62, .74], sad: [.42, .60], yus: [.58, .58], met: [.14, .78], cos: [.86, .80], any: [.32, .86], yig: [.5, .88], jul: [.68, .86], emr: [.5, .96] },
  moves: [[0.0, 0.3, 'tas', [.48, .70]], [0.4, 0.9, 'sad', [.40, .54]], [0.5, 2.2, 'met', [.16, .28]], [0.7, 2.2, 'sal', [.20, .40]], [0.8, 2.6, 'yus', [.46, .14]],
    [0.9, 2.6, 'sin', [.42, .14]], [1.0, 2.4, 'abd', [.56, .18]], [2.2, 2.5, 'met', [.18, .22]], [2.6, 2.9, 'ugu', [.47, .06]], [0.6, 1.6, 'tor', [.40, .44]]],
  ball: [[0, 'bat'], [0.3, 'tas'], [0.5, 'tas'], [0.85, 'sad'], [1.1, 'sad'], [2.15, 'met', { h: 2 }], [2.45, 'met'], [2.8, 'yus', { h: 1.8 }], [2.9, 'yus'], [3.15, [.47, -.005], { h: .5 }]],
  bands: [[0, 9, ['sal', 'sin', 'abd', 'ere'], 'w', 'GS SAVUNMASI']],
  runs: [['met', 0.5, 2.2, 'run'], ['yus', 0.8, 2.6, 'run']],
  hls: [[0, 0.9, 'tas'], [0.4, 1.4, 'sad'], [0.5, 2.6, 'met'], [2.4, 9, 'yus'], [0.7, 2.2, 'sal']],
  goldAfter: 1.1,
  cam: [[0, { x: .38, y: .62, dist: 76, el: 58, yaw: 0 }], [1.1, { x: .30, y: .46, dist: 78, el: 58, yaw: 0 }], [2.2, { x: .32, y: .26, dist: 64, el: 54, yaw: 0 }], [8.5, { x: .40, y: .18, dist: 66, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · EYÜP'ÜN KAPISI", title: "SALLAI'NİN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER LİG · 15. HAFTA · 12 ARALIK 19:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '15. HAFTA' },
  hook: {
    scen: 1, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['BEŞLİ SAVUNMA', 'KAYARSA', 'KARŞI KANAT BOŞ'],
    cam: [[0, { x: .44, y: .70, dist: 86, el: 62, yaw: -6 }], [(6 * 60 / 124), { x: .56, y: .74, dist: 94, el: 62, yaw: -2 }], [(12 * 60 / 124), { x: .56, y: .76, dist: 92, el: 62, yaw: 0 }]],
    focus: ['sar', 'bar', 'cos'],
    draw: [
      { k: 'zone', pts: [[.74, .62], [.96, .62], [.96, .82], [.74, .82]], c: 'acc', at: 0, d: .35, lab: 'BOŞ KANAT', ly: -100 },
      { k: 'arrow', a: 'sar', b: [.86, .72], c: 'acc', bend: -.15, at: .5, d: .45, dash: true }
    ]
  },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 14 HAFTA SONRA',
    list: [1, 2, 3, 16, 17, 18],
    rows: [{ pos: 1, side: 'a', name: 'Galatasaray', pts: 35 }, { pos: 18, side: 'h', name: 'Eyüpspor', pts: 4 }],
    note: "Eyüpspor geçen hafta Gençlerbirliği deplasmanında 0-0 ile 10 hafta sonra ilk puanını aldı (NTV Spor)." },
  stats: [
    { big: '1B 7M', kick: 'DALCI DÖNEMİ · 8 LİG MAÇI', line: 'Dalcı göreve geldiğinden beri Eyüpspor 8 lig maçında kazanamadı.', src: 'Kaynak: Eyüpsultan Haber, 14. hafta puan tablosu', side: 'h' },
    { big: '7', kick: 'EYÜPSPOR · SON 10 MAÇTA GOL', line: 'Eyüpspor son 10 maçta sadece 7 gol attı.', src: 'Kaynak: New Göktürk (Sporx verisi)', side: 'h' },
    { big: '4', kick: 'GS · ÖNDEYKEN YEDİĞİ GOL', line: "GS son iki maçında öndeyken 4 gol yedi: Rize'ye 2, AEK'ye 2.", src: 'Kaynak: Doğayı Dinle, Yeniçağ', side: 'a' }
  ],
  shape: {
    beats: 32,   // anlatım + yerleşimi izleme payı
    kicker: "OLASI 11'LER", head: 'BEŞLİ SAVUNMA KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'sin', lab: 'SÁNCHEZ CEZALI', ly: -74, lx: 0 }, { pid: 'den', lab: 'OSİMHEN YOK', ly: 74, lx: -150 }, { pid: 'yig', lab: 'SAKATLIK ŞÜPHESİ', ly: -74, lx: 150 }, { pid: 'yus', lab: 'ŞÜPHELİ', ly: 60, lx: 190 }],
    note: "Muhtemel 11'ler henüz açıklanmadı. GS 11'i tahminimizdir: Sallai sağ bek, Singo stoper, Eren sol bek, Sara orta saha, Barış solda, Deniz forvet. Eyüp'te son maç kadrosu; Pintor cezalı.",
    // maç içi tahmini yerleşim: GS savunma çizgisi orta sahada, Torreira stoperlerin arasında, bekler kanatta, Yunus–Barış içeride; Eyüp 5-3-1-1 geride
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'TEK KALEYE YAKIN BİR OYUN', camY: .62, dist: 118, el: 56,
      pos: {
        ugu: [.5, .17], sin: [.34, .40], tor: [.50, .37], abd: [.66, .40], sal: [.10, .64], ere: [.90, .64],
        sar: [.58, .58], bat: [.45, .63], yun: [.36, .75], bar: [.64, .75], den: [.50, .80],
        emr: [.5, .97], met: [.14, .86], any: [.32, .89], yig: [.5, .90], jul: [.68, .89], cos: [.86, .86],
        ham: [.34, .80], tas: [.5, .81], yao: [.66, .80], sad: [.46, .70], yus: [.54, .59]
      },
      bands: [[['sin', 'tor', 'abd'], 'w', 'ÜÇLÜ KURULUM'], [['met', 'any', 'yig', 'jul', 'cos'], 'danger', '5-3-1-1'], [['ham', 'tas', 'yao'], 'danger']],
      measure: { a: ['sin', 'tor', 'abd'], h: ['any', 'yig', 'jul'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -170, ly: -230 },
      draw: [
        { k: 'arrow', a: [.16, .52], b: [.10, .62], c: 'acc', at: .6, d: .3, lab: 'BEK KANATTA', lx: 60, ly: 90 },
        { k: 'arrow', a: [.24, .72], b: [.35, .75], c: 'acc', at: 1.0, d: .3, lab: 'İÇERİ KAYAR', lx: -20, ly: 60 }
      ]
    }
  },
  verdictHead: 'GALATASARAY KAZANIR',
  altShort: "Erken gol gelmez ve GS öndeyken yine gevşerse, Eyüp'ün kontrası skoru 1-2'ye taşır."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'GALATASARAY', head: 'BİR KANADA KAY, KARŞIDAN VUR', result: 'BOŞ KANAT',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 4, focus: ['sar', 'bar', 'cos', 'yun'],
    note: "Dalcı'nın planında bek kanatçıyı takip ediyor, 8'ler o kanatta ikili sıkıştırıyor (İHA). Bütün blok bir kanada kayınca karşı kanat boşalıyor.",
    draw: [
      { k: 'arrow', a: [.58, .64], b: [.40, .64], c: 'w', at: 0, d: .4, lab: 'BLOK KAYIYOR', ly: -60 },
      { k: 'zone', pts: [[.74, .62], [.96, .62], [.96, .82], [.74, .82]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', ly: -100 },
      { k: 'arrow', a: 'sar', b: [.86, .72], c: 'acc', bend: -.15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 0, ly: -60 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'GALATASARAY', head: '8 NUMARA ÇIKAR, BATRAKOV GİRER', result: 'BOŞ ADAM',
  freeze: { at: 1.25, lead: 0, beats: 8, pad: 6, focus: ['bar', 'yao', 'bat', 'cos'],
    note: "Dalcı: 8'ler kanatta ikili sıkıştırma yapıyor (İHA). 8 numara kanada çıktığında Batrakov'un oynadığı ara bölge boş kalıyor.",
    draw: [
      { k: 'arrow', a: [.64, .72], b: 'yao', c: 'w', at: 0, d: .35, lab: 'İKİLİ SIKIŞTIRMA', lx: 120, ly: -120 },
      { k: 'circle', a: [.64, .72], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', ly: 140, lx: -80 },
      { k: 'arrow', a: 'bar', b: 'bat', c: 'acc', bend: .1, at: .95, d: .35, dash: true },
      { k: 'arrow', a: 'den', b: [.58, .90], c: 'w', at: 1.3, d: .35 }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'EYÜPSPOR', head: "SALLAI'NİN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.1, lead: 0, beats: 8, pad: 4, focus: ['sad', 'met', 'sal', 'yus'],
    note: "Sallai bir kanat oyuncusu olarak sağ bekte; hücuma çıktığında arkası boş kalabilir. GS, Rize'ye karşı öndeyken top kayıplarından 2 gol yedi.",
    draw: [
      { k: 'circle', a: [.16, .32], r: 9, c: 'danger', at: 0, d: .35, lab: "SALLAI'NİN ARKASI", ly: 120, lx: 200 },
      { k: 'arrow', a: 'met', b: [.16, .28], c: 'danger', bend: .06, at: .5, d: .4 },
      { k: 'arrow', a: 'yus', b: [.46, .14], c: 'w', bend: .05, at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on beşinci hafta: Eyüpspor, lider Galatasaray'ı ağırlıyor.",
  table: "Galatasaray otuz beş puanla zirvede, Eyüpspor dört puanla son sırada.",
  stat1: "Dalcı geldiğinden beri Eyüpspor sekiz maçta hiç kazanamadı.",
  stat2: "Son on maçta sadece yedi gol attılar.",
  stat3: "Ama Galatasaray son iki maçında öndeyken dört gol yedi.",
  shape: "Kâğıt üstünde dört iki üç bir; Sánchez{Sançez} cezalı, Osimhen{Osimen} yok. Ama sahada Galatasaray savunma çizgisini orta sahaya taşır: Torreira{Toreyra} stoperlerin arasına düşer, Sallai{Salay} ve Eren kanada çıkar, Yunus ile Barış içeri kayar. Eyüpspor ise beş üç bir bire yaslanır.",
  s1: "Birinci yol blok kayması. Galatasaray sağ tarafa yüklenir; Eyüp'ün bekleri ve sekizleri topun olduğu kanada kayar. Bütün blok o tarafa geçince karşı kanat boşalır. Sara'nın çapraz topuyla Barış Alper sol kanatta tek başına kalır.",
  s2: "İkinci yol ara bölge. Eyüp'ün sekiz numarası kanatta ikili sıkıştırmaya çıktığında, arkasında bir boşluk açılır. Batrakov tam o boşlukta topla buluşur ve yüzünü kaleye döner.",
  s3: "Eyüpspor'un yolu ise top kaybı. Sallai{Salay} hücuma çıktığında sağ bekin arkası boş kalır. Eyüp topu kazanırsa Mete Demir o boşluğa koşar, Barası ön direğe gider.",
  verdict: "Benim tahminim üç sıfır Galatasaray. Ama erken gol gelmezse ve Galatasaray yine gevşerse, iki bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
