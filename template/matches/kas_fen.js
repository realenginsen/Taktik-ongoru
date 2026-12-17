// Kasımpaşa vs Fenerbahçe — Trendyol Süper Lig 2026-27, 16. hafta, 18 Dec 2026, 20:00 TSİ, Recep Tayyip Erdoğan Stadyumu
// Sources: Milli Gazete & Timeturk (tarih/saat, 16. hafta programı), Memurlar.net (15. hafta sonu puan tablosu: FB 5. 27 +24, Kasımpaşa 6. 27 +7),
// Mynet (17.12: Kasımpaşa eksikleri Kerem Demirbay cezalı, Gianniotis hasta, Çörekçi/Frimpong/Mouanga sakat; FB Asensio, Oosterwolde, Mert Hakan sakat,
// Lukaku şüpheli; Kasımpaşa iç saha 7 maç 2G 5B 0M; FB deplasman 3G 3B 2M), Haberler.com/İHA (17.12: FB son 14 maçta Kasımpaşa'ya yenilmedi 12G 2B;
// Lukaku antrenmanda; Škriniar–Greenwood–Semedo kart sınırında), Yeni Şafak (17.12: Asensio ve Mert Hakan yok, Lukaku dönebilir),
// NTV Spor (FB 3-1 TS ilk 11 ve goller: Škriniar korner kafası, Muriqi ve Greenwood Brown'ın soldan ortaları, Oğuz'un presi; Salah golü Ederson'un pas hatası),
// NTV Spor (Kasımpaşa 1-1 Göztepe: Winck'in sağdan ortasına Diarra arka direkte kafa; Göztepe golü 88' duran top), Bursa Hakimiyet (Erzurum 0-1 Kasımpaşa,
// Hajradinović sol çaprazdan), Politikam/beIN/FotMob (Erzurum maçı Kasımpaşa 11'i), DHA & Aksiyon (Meral: son 20 dk geri çekildik, boşlukları kullanmalıyız),
// TheyScored (Schreuder'in 4-2-3-1'i, yüksek bekler, Winck bindirmeleri, Benedyczak hava topu), RatingBet (iki takım 4-2-3-1 muhtemel), FotMob (Benedyczak 9 gol).
// NOT: Muhtemel 11'ler resmî olarak açıklanmadı. Kasımpaşa: son 11 + Winck/Arous dönüşü (Erzurum'da cezalıydı), Kerem yerine Mendes–Baldursson ikilisi,
// kalede Ali Emre (Gianniotis hasta). FB: TS maçındaki 11 (NTV Spor); Lukaku dönerse Muriqi yerine oynayabilir.
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#FF4FD8',
    h: { code: 'KAS', name: 'KASIMPAŞA', col: '#2F5BC4', colD: '#13265A', ink: '#FFFFFF', textCol: '#8FB2FF', stripe: '#FFFFFF', logo: 'kas',
      tok: ['#A9C4FF', '#2F5BC4', '#1A3577'], tokRim: '#FFFFFF', tagBar: '#2F5BC4', run: '#9FBCFF', trail: '#8FB2FF',
      intro: ['#13265A', '#2F5BC4'], introText: '#FFFFFF', card: ['#2F5BC4', '#0B1736'], glow: '#B9CFFF',
      shirt: '#1E3F8F', shirtD: '#13265A', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null },
    a: { code: 'FB', name: 'FENERBAHÇE', col: '#FFE600', colD: '#0F1B4C', ink: '#0F1B4C', textCol: '#FFE600', stripe: '#0F1B4C', logo: 'fb',
      tok: ['#FFF6A0', '#FFE600', '#C9B400'], tokRim: '#0F1B4C', tagBar: '#FFE600', run: '#FFF06A', trail: '#FFE600',
      intro: ['#0F1B4C', '#1C2E78'], introText: '#FFE600', card: ['#1C2E78', '#0A1030'], glow: '#FFF27A',
      shirt: '#FFE600', shirtD: '#B8A500', stripes: 'rgba(15,27,76,.95)', trim: '#0F1B4C', numCol: '#FFFFFF', numStroke: '#0F1B4C' }
  },
  compLogo: 'lig_sl',
  hud: { comp: 'SÜPER LİG · 16. HAFTA' },
  intro: { hSmall: '', hBig: 'KASIMPAŞA', aSmall: '', aBig: 'FENERBAHÇE', strip: 'TRENDYOL SÜPER LİG · 16. HAFTA',
    date: '18 ARALIK 2026 · 20:00 TSİ', venue: 'RECEP TAYYİP ERDOĞAN STADYUMU · KASIMPAŞA' },
  players: {
    ali: ['ALİ EMRE', 'h'], win: ['WINCK', 'h'], aro: ['AROUS', 'h'], ili: ['ILIE', 'h'], kar: ['AYBERK', 'h'], bal: ['BALDURSSON', 'h'],
    men: ['MENDES', 'h'], rak: ['RAK-SAKYI', 'h'], haj: ['HAJRADINOVIĆ', 'h'], dia: ['DIARRA', 'h'], ben: ['BENEDYCZAK', 'h'],
    ede: ['EDERSON', 'a'], sem: ['SEMEDO', 'a'], skr: ['ŠKRINIAR', 'a'], ake: ['AKÉ', 'a'], bro: ['BROWN', 'a'], kan: ['KANTÉ', 'a'],
    gue: ['GUENDOUZI', 'a'], irf: ['İRFAN CAN', 'a'], gre: ['GREENWOOD', 'a'], mur: ['MURIQI', 'a'], ogu: ['OĞUZ', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'KASIMPAŞA · 4-2-3-1', formA: 'FENERBAHÇE · 4-3-3',
    kickoff: {
      ali: [.5, .95], win: [.86, .78], aro: [.62, .86], ili: [.38, .86], kar: [.14, .78], bal: [.40, .70], men: [.60, .70],
      rak: [.84, .58], haj: [.5, .61], dia: [.16, .58], ben: [.5, .54],
      ede: [.5, .05], sem: [.14, .20], skr: [.38, .15], ake: [.62, .15], bro: [.86, .20], kan: [.5, .28], gue: [.36, .35], irf: [.64, .35],
      gre: [.18, .43], mur: [.5, .45], ogu: [.82, .43]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SON 5 MAÇ · TÜM KULVARLAR', consensus: 'FB 3G 2B · KASIMPAŞA 3G 1B 1M',
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: '' },
    alt: { tag: 'ALTERNATİF', score: '1 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Sol koridorda 2'ye 1 — Oğuz içeri, Winck takip eder; Brown bindirir, Rak-Sakyi geri dönmezse orta serbest; arka direkte Greenwood
M.scen.push({
  base: { ede: [.5, .12], skr: [.40, .42], ake: [.60, .42], sem: [.22, .46], kan: [.5, .50], gue: [.38, .60], irf: [.62, .60], ogu: [.80, .66], bro: [.88, .54], gre: [.22, .72], mur: [.5, .78],
    ali: [.5, .97], win: [.80, .82], aro: [.62, .86], ili: [.42, .86], kar: [.22, .84], men: [.58, .74], bal: [.42, .74], dia: [.22, .70], haj: [.52, .64], rak: [.80, .62], ben: [.50, .54] },
  moves: [[0.2, 1.0, 'ogu', [.70, .76]], [0.3, 1.1, 'win', [.73, .80]], [0.3, 1.4, 'bro', [.90, .82]], [0.3, 1.2, 'rak', [.82, .64]], [0.4, 1.2, 'men', [.64, .76]],
    [1.45, 2.0, 'bro', [.90, .93]], [1.4, 2.2, 'mur', [.58, .91]], [1.5, 2.2, 'aro', [.61, .92]], [1.5, 2.3, 'ili', [.50, .92]],
    [1.4, 2.4, 'gre', [.36, .93]], [1.7, 2.5, 'kar', [.30, .90]], [1.2, 2.2, 'win', [.80, .88]], [2.4, 2.8, 'ali', [.46, .97]]],
  ball: [[0, 'irf'], [0.35, 'ogu'], [1.1, 'ogu'], [1.45, 'bro'], [2.0, 'bro'], [2.45, 'gre', { h: 3 }], [2.6, 'gre'], [2.85, [.45, 1.005], { h: .6 }]],
  bands: [[0, 9, ['kar', 'ili', 'aro', 'win'], 'danger', 'KASIMPAŞA DÖRTLÜSÜ'], [0, 9, ['dia', 'bal', 'men', 'rak'], 'w']],
  runs: [['ogu', 0.2, 1.0, 'run'], ['bro', 0.3, 1.4, 'run'], ['bro', 1.45, 2.0, 'drib'], ['gre', 1.4, 2.4, 'run']],
  hls: [[0.2, 1.2, 'ogu'], [0.3, 1.5, 'win'], [0.3, 9, 'bro'], [1.8, 9, 'gre']],
  goldAfter: 1.5,
  cam: [[0, { x: .70, y: .72, dist: 84, el: 62, yaw: 0 }], [1.3, { x: .74, y: .80, dist: 88, el: 60, yaw: 0 }], [2.4, { x: .60, y: .86, dist: 74, el: 56, yaw: 0 }], [8.5, { x: .56, y: .88, dist: 70, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 1 · BİNDİRME", title: "SOL KORİDORDA 2'YE 1"
});
// ---- Senaryo 2: Ön alan presi — Kerem Demirbay yok; Muriqi yay çizerek Ilie'yi tek tarafa iter, Guendouzi Baldursson'a kilitlenir, top orada kazanılır
M.scen.push({
  base: { ali: [.5, .95], ili: [.34, .90], aro: [.66, .90], kar: [.12, .80], win: [.88, .80], bal: [.44, .78], men: [.58, .76], haj: [.52, .64], dia: [.18, .64], rak: [.82, .62], ben: [.5, .54],
    mur: [.5, .74], gre: [.24, .70], ogu: [.76, .70], gue: [.42, .66], irf: [.60, .66], kan: [.5, .58], sem: [.18, .56], bro: [.84, .56], skr: [.40, .46], ake: [.60, .46], ede: [.5, .16] },
  moves: [[0.3, 1.0, 'mur', [.42, .85]], [0.4, 1.1, 'gre', [.16, .78]], [0.4, 1.2, 'gue', [.44, .73]], [0.5, 1.2, 'kan', [.54, .70]], [0.5, 1.2, 'irf', [.62, .72]],
    [0.6, 1.3, 'ogu', [.66, .80]], [1.0, 1.4, 'ili', [.36, .88]], [1.4, 1.6, 'gue', [.45, .77]], [1.6, 2.1, 'mur', [.48, .88]], [1.7, 2.2, 'aro', [.56, .91]], [2.0, 2.4, 'ali', [.49, .96]]],
  ball: [[0, 'ali'], [0.35, 'ili', { h: .3 }], [1.05, 'ili'], [1.35, 'bal'], [1.55, 'gue'], [1.75, 'gue'], [2.05, 'mur'], [2.15, 'mur'], [2.45, [.47, 1.005], { h: .5 }]],
  bands: [[0, 9, ['gre', 'mur', 'ogu'], 'acc', 'ÖN ALAN PRESİ'], [0, 9, ['kar', 'ili', 'aro', 'win'], 'w']],
  runs: [['mur', 0.3, 1.0, 'run'], ['gue', 0.4, 1.2, 'run'], ['gre', 0.4, 1.1, 'run'], ['mur', 1.6, 2.1, 'run']],
  hls: [[0.3, 1.2, 'mur'], [0.4, 1.6, 'gue'], [0.4, 1.4, 'bal'], [1.6, 9, 'mur']],
  goldAfter: 1.55,
  cam: [[0, { x: .46, y: .78, dist: 80, el: 62, yaw: 0 }], [1.2, { x: .44, y: .80, dist: 78, el: 60, yaw: 0 }], [2.2, { x: .48, y: .86, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .48, y: .88, dist: 70, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · PRES', title: 'KEREM YOK, KURULUM KIRILIR'
});
// ---- Senaryo 3: Kasımpaşa'nın yolu — top kaybı, Brown önde; Hajradinović döner, Rak-Sakyi Brown'ın arkasına, Benedyczak ön direk, Diarra arka direk
M.scen.push({
  base: { ede: [.5, .10], skr: [.40, .40], ake: [.60, .40], sem: [.20, .44], kan: [.5, .52], gue: [.40, .62], irf: [.62, .64], ogu: [.74, .74], bro: [.90, .70], gre: [.22, .74], mur: [.5, .80],
    ali: [.5, .96], win: [.80, .84], aro: [.60, .87], ili: [.42, .87], kar: [.22, .84], men: [.66, .70], bal: [.44, .74], haj: [.50, .66], dia: [.22, .68], rak: [.82, .62], ben: [.50, .56] },
  moves: [[0.0, 0.3, 'men', [.64, .66]], [0.6, 2.0, 'rak', [.86, .30]], [0.6, 2.2, 'bro', [.88, .42]], [0.8, 2.4, 'ben', [.56, .14]], [1.0, 2.4, 'skr', [.52, .13]],
    [0.8, 2.6, 'dia', [.36, .12]], [1.2, 2.6, 'sem', [.30, .18]], [1.2, 2.2, 'ake', [.74, .30]], [0.4, 1.2, 'kan', [.56, .58]], [2.6, 2.9, 'ede', [.46, .06]]],
  ball: [[0, 'irf'], [0.3, 'men'], [0.55, 'men'], [0.8, 'haj'], [1.05, 'haj'], [2.0, 'rak', { h: 1.2 }], [2.3, 'rak'], [2.65, 'dia', { h: 2.2 }], [2.75, 'dia'], [3.0, [.47, -.005], { h: .5 }]],
  bands: [[0, 9, ['sem', 'skr', 'ake', 'bro'], 'w', 'FB SAVUNMASI']],
  runs: [['rak', 0.6, 2.0, 'run'], ['ben', 0.8, 2.4, 'run'], ['dia', 0.8, 2.6, 'run']],
  hls: [[0, 0.8, 'men'], [0.6, 1.4, 'haj'], [0.6, 9, 'rak'], [0.6, 2.2, 'bro'], [2.4, 9, 'dia']],
  goldAfter: 1.1,
  cam: [[0, { x: .62, y: .64, dist: 78, el: 58, yaw: 0 }], [1.1, { x: .70, y: .46, dist: 82, el: 58, yaw: 0 }], [2.2, { x: .62, y: .24, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .52, y: .18, dist: 68, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · KASIMPAŞA'NIN KAPISI", title: "BROWN'IN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER LİG · 16. HAFTA · 18 ARALIK 20:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER LİG', sub: '16. HAFTA' },
  hook: {   // RL.hook.keep yok → açılış sahnesi kapalı
    scen: 0, t0: 0, freezeAt: (6 * 60 / 124), beats: 12, every: 2,
    lines: ['OĞUZ İÇERİ', 'BROWN DIŞARI', "2'YE 1"],
    cam: [[0, { x: .70, y: .72, dist: 86, el: 62, yaw: -4 }]],
    focus: ['ogu', 'bro', 'win'], draw: []
  },
  table: { kicker: 'TRENDYOL SÜPER LİG', head: 'PUAN DURUMU · 15 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6, 7],
    rows: [{ pos: 5, side: 'a', name: 'Fenerbahçe', pts: 27 }, { pos: 6, side: 'h', name: 'Kasımpaşa', pts: 27 }],
    note: 'İki takım da 27 puanda; Fenerbahçe averajla önde. Lider Galatasaray 38 puan (Memurlar.net).' },
  stats: [
    { big: '14', kick: "FB · KASIMPAŞA'YA KARŞI SERİ", line: "Fenerbahçe, Kasımpaşa'ya son 14 maçta yenilmedi (12G 2B).", src: 'Kaynak: Haberler.com / İHA, 17.12.2026', side: 'a' },
    { big: '0', kick: 'KASIMPAŞA · İÇ SAHADA YENİLGİ', line: 'Kasımpaşa ligde evinde 7 maçta 2 galibiyet, 5 beraberlik aldı.', src: 'Kaynak: Mynet, 17.12.2026', side: 'h' },
    { big: '2', kick: 'BROWN · TS MAÇINDA ASİST', line: "FB'nin TS'ye attığı 3 golün 2'si Brown'ın soldan ortasından geldi.", src: 'Kaynak: NTV Spor, FB 3-1 TS', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 4-3-3',
    missing: [{ pid: 'men', lab: 'KEREM CEZALI', ly: 70, lx: 150 }, { pid: 'mur', lab: 'LUKAKU DÖNEBİLİR', ly: -70, lx: -170 }, { pid: 'ake', lab: 'OOSTERWOLDE YOK', ly: 64, lx: 190 }],
    note: "Muhtemel 11'ler henüz açıklanmadı. Kasımpaşa'da Kerem cezalı, Gianniotis hasta; FB'de Asensio, Mert Hakan yok.",
    // maç içi tahmini yerleşim: FB topa sahip, Semedo geride üçlü kurulum, Brown kanatta yüksek, Oğuz içeride; Kasımpaşa 4-4-1-1 orta-alçak blok, Rak-Sakyi kontra için yukarıda
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'TOP FENER\'DE, KONTRA KASIMPAŞA\'DA', camY: .62, dist: 118, el: 56,
      pos: {
        ede: [.5, .16], sem: [.24, .40], skr: [.42, .38], ake: [.62, .40], bro: [.92, .68],
        kan: [.5, .50], gue: [.36, .60], irf: [.60, .62], ogu: [.72, .76], gre: [.18, .74], mur: [.48, .82],
        ali: [.5, .97], kar: [.22, .86], ili: [.42, .88], aro: [.60, .88], win: [.78, .85],
        dia: [.22, .74], bal: [.42, .76], men: [.58, .76], rak: [.82, .64], haj: [.50, .66], ben: [.46, .56]
      },
      bands: [[['sem', 'skr', 'ake'], 'w', 'ÜÇLÜ KURULUM'], [['kar', 'ili', 'aro', 'win'], 'danger', '4-4-1-1'], [['dia', 'bal', 'men'], 'danger']],
      measure: { a: ['sem', 'skr', 'ake'], h: ['ili', 'aro'], x: .04, lab: 'SAVUNMALAR ARASI {m} M', lx: 150, ly: -120 },
      draw: [
        { k: 'arrow', a: [.88, .48], b: [.92, .64], c: 'acc', at: .6, d: .3 },
        { k: 'arrow', a: [.82, .62], b: [.73, .74], c: 'acc', at: 1.0, d: .3, lab: 'OĞUZ İÇERİ', lx: -40, ly: 70 },
        { k: 'circle', a: 'rak', r: 5, c: 'danger', at: 1.4, d: .3, lab: 'KONTRA BEKLER', lx: 40, ly: -80 }
      ]
    }
  },
  verdictHead: 'FENERBAHÇE KAZANIR',
  altShort: "Erken gol gelmez ve Kasımpaşa Brown'ın arkasını bulursa, evinde yenilmeyen ev sahibi 1-1'i tutar."
};
Object.assign(M.scen[0], { side: 'a', kicker2: 'FENERBAHÇE', head: "SOL KORİDORDA 2'YE 1", result: 'BOŞ KORİDOR',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['ogu', 'win', 'bro', 'rak'],
    note: "Winck Oğuz'u takip ederse Brown'ın koridoru açılır. FB, TS'ye 2 golü Brown'ın ortalarıyla attı (NTV Spor).",
    draw: [
      { k: 'arrow', a: [.80, .66], b: [.70, .76], c: 'w', at: 0, d: .35, lab: 'OĞUZ İÇERİ', lx: -110, ly: -50 },
      { k: 'zone', pts: [[.84, .78], [.98, .78], [.98, .95], [.84, .95]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KORİDOR', lx: -80, ly: 130 },
      { k: 'arrow', a: 'bro', b: [.90, .92], c: 'acc', at: 1.0, d: .4, dash: true, lab: 'BİNDİRME', lx: 0, ly: -60 }
    ] } });
Object.assign(M.scen[1], { side: 'a', kicker2: 'FENERBAHÇE', head: 'KEREM YOK, KURULUM KIRILIR', result: 'TOP KAZANIMI',
  freeze: { at: 1.25, lead: 0, beats: 8, pad: 5, focus: ['mur', 'ili', 'gue', 'bal'],
    note: "Oyun kurucu Kerem Demirbay cezalı (Mynet). FB'nin TS'ye 3. golü presle kazanılan toptan geldi (NTV Spor).",
    draw: [
      { k: 'arrow', a: [.5, .74], b: [.42, .85], c: 'w', bend: .2, at: 0, d: .4, lab: 'YAY ÇİZEREK PRES', lx: 230, ly: 60 },
      { k: 'circle', a: 'bal', r: 5, c: 'acc', at: .5, d: .35, lab: 'TUZAK', lx: -170, ly: -40 },
      { k: 'arrow', a: 'gue', b: 'bal', c: 'acc', at: .9, d: .3, dash: true }
    ] } });
Object.assign(M.scen[2], { side: 'h', kicker2: 'KASIMPAŞA', head: "BROWN'IN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.1, lead: 0, beats: 8, pad: 5, focus: ['haj', 'rak', 'bro', 'ake'],
    note: "Brown önde kalırsa arkası boş. Diarra, Göztepe'ye arka direkte kafayla attı (NTV Spor); Benedyczak 9 gol (FotMob).",
    draw: [
      { k: 'circle', a: [.86, .32], r: 9, c: 'danger', at: 0, d: .35, lab: "BROWN'IN ARKASI", lx: -190, ly: 40 },
      { k: 'arrow', a: 'haj', b: [.86, .32], c: 'danger', bend: -.1, at: .5, d: .4, dash: true },
      { k: 'arrow', a: 'dia', b: [.36, .12], c: 'w', bend: .05, at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "Süper Lig'de on altıncı hafta: Kasımpaşa, Fenerbahçe'yi ağırlıyor.",
  table: "İki takım da yirmi yedi puanda. Fenerbahçe beşinci, Kasımpaşa altıncı.",
  stat1: "Fenerbahçe, Kasımpaşa'ya karşı son on dört maçta yenilmedi.",
  stat2: "Ama Kasımpaşa bu sezon ligde evinde hiç kaybetmedi.",
  stat3: "Brown{Bravn}, Trabzonspor'a karşı soldan iki asist yaptı.",
  shape: "Muhtemel on birler henüz açıklanmadı. Kasımpaşa dört iki üç bir; Kerem Demirbay cezalı. Fenerbahçe dört üç üç; Asensio{Asensiyo} yok, Lukaku dönebilir. Sahada top Fenerbahçe'de olur: Semedo geride kalır, Brown{Bravn} kanada çıkar, Oğuz içeri kayar. Kasımpaşa dört dört bir bire çekilir, Rak-Sakyi{Raksaki} kontra için yukarıda bekler.",
  s1: "Birinci yol sol koridorda ikiye bir. Oğuz içeri girince Winck{Vink} onu takip eder. Brown{Bravn} boşalan koridordan bindirir; Rak-Sakyi{Raksaki} geri dönmezse ortayı kimse engelleyemez. Arka direkte Greenwood{Grinvud} bekler.",
  s2: "İkinci yol ön alan presi. Kerem Demirbay yokken Kasımpaşa'nın oyun kuruluşu zayıflar. Muriqi{Muriçi} yay çizerek stoperi tek tarafa iter, Guendouzi{Gendozi} Baldursson'a{Baldırsona} yapışır. Top orada kazanılırsa kale çok yakın.",
  s3: "Kasımpaşa'nın yolu ise geçiş. Fenerbahçe top kaybederse Brown'ın{Bravnın} arkası boş kalır. Hajradinović{Hayradinoviç} döner, Rak-Sakyi{Raksaki} o boşluğa koşar; Benedyczak{Benediçak} ön direğe, Diarra{Diyara} arka direğe gider.",
  verdict: "Benim tahminim iki bir Fenerbahçe. Ama Fenerbahçe erken bulamaz ve Kasımpaşa geçişleri kullanırsa, bir bir biter.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
