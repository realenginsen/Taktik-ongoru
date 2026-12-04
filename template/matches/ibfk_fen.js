// RAMS Başakşehir vs Fenerbahçe — Trendyol Süper Lig 2026-27, 14. hafta, 5 Dec 2026, 19:00 TSİ, Fatih Terim Stadyumu, İstanbul
// Sources: Malatya Söz (fikstür), GZT / Haberler.com (eksikler, H2H), Fotomaç (hakem, form, puan), Karar (FB muhtemel 11),
// Statz.ai (muhtemel 11'ler, olasılık, son 5 maç), Fanatik / Kamu3 (Eyüpspor 1-5 Başakşehir kadro + goller),
// NTV (Fenerbahçe 3-0 Erzurumspor kadro + goller), UEFA.com kadro (FB numaraları), FotMob + Starting11 (Başakşehir numaraları)
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#FF3D8B',
    h: { code: 'İBFK', name: 'BAŞAKŞEHİR', col: '#F26A1B', colD: '#0E1E45', ink: '#0E1E45', textCol: '#FF8A3D', stripe: '#0E1E45',
      tok: ['#FFA36A', '#F26A1B', '#A8460C'], tokRim: '#0E1E45', tagBar: '#F26A1B', run: '#FF9A55', trail: '#FF8A3D',
      intro: ['#F26A1B', '#B04A0E'], introText: '#0E1E45', card: ['#8A3A0C', '#2A1206'], glow: '#FFB07A',
      shirt: '#F26A1B', shirtD: '#A8460C', trim: '#0E1E45', numCol: '#0E1E45', numStroke: null },
    a: { code: 'FB', name: 'FENERBAHÇE', col: '#FFE600', colD: '#0F1B4C', ink: '#0F1B4C', textCol: '#FFE600', stripe: '#0F1B4C',
      tok: ['#FFF6A0', '#FFE600', '#C9B400'], tokRim: '#0F1B4C', tagBar: '#FFE600', run: '#FFF06A', trail: '#FFE600',
      intro: ['#0F1B4C', '#1C2E78'], introText: '#FFE600', card: ['#1C2E78', '#0A1030'], glow: '#FFF27A',
      shirt: '#FFE600', shirtD: '#B8A500', stripes: 'rgba(15,27,76,.95)', trim: '#0F1B4C', numCol: '#FFFFFF', numStroke: '#0F1B4C' }
  },
  hud: { comp: 'SÜPER LİG · 14. HAFTA' },
  intro: { hSmall: 'RAMS', hBig: 'BAŞAKŞEHİR', aSmall: '', aBig: 'FENERBAHÇE', strip: 'TRENDYOL SÜPER LİG · 14. HAFTA',
    date: '5 ARALIK 2026 · 19:00 TSİ', venue: 'FATİH TERİM STADYUMU · İSTANBUL' },
  players: {
    mse: ['ŞENGEZER', 'h'], kar: ['KARBOWNIK', 'h'], bul: ['ONUR BULUT', 'h'], opo: ['OPOKU', 'h'], kha: ['KHAREBASHVILI', 'h'],
    kem: ['KEMEN', 'h'], kal: ['KAŁUZIŃSKI', 'h'], ols: ['OLSEN', 'h'], sho: ['SHOMURODOV', 'h'], brn: ['BRNIĆ', 'h'], ber: ['BERTUĞ', 'h'],
    ede: ['EDERSON', 'a'], sem: ['SEMEDO', 'a'], skr: ['ŠKRINIAR', 'a'], bro: ['BROWN', 'a'], lev: ['LEVENT', 'a'],
    ism: ['İSMAİL', 'a'], kan: ['KANTÉ', 'a'], gre: ['GREENWOOD', 'a'], ogu: ['OĞUZ', 'a'], ker: ['KEREM', 'a'], mur: ['MURIQI', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 6, a: 5, hw: .83, aw: 1, suffix: '.' },
      { label: 'PUAN', h: 23, a: 23, hw: 1, aw: 1 },
      { label: 'SON 5 MAÇTA GOL', h: 16, a: 12, hw: 1, aw: .75 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: "Ligde üst üste 4 galibiyet. Son maçta Eyüpspor'u deplasmanda 5-1 yendi" },
      { side: 'a', title: 'FORM', body: 'Emre Belözoğlu ile 4 maçta 3G 1B. Üç galibiyette de gol yemedi' },
      { side: 'h', title: 'EKSİKLER', body: 'Ba, Operi, Hamza Güreler, Emin Bayram ve Fayzullaev yok. Savunma yeniden kuruluyor' },
      { side: 'a', title: 'EKSİKLER', body: 'Tek eksik Asensio. Aké ve Oppong antrenmana döndü' }
    ],
    footer: 'SON 8 LİG KARŞILAŞMASI · FENERBAHÇE 7 GALİBİYET · 1 BERABERLİK',
    caption: "İki takım da 23 puanda. Başakşehir Fenerbahçe'yi en son Şubat 2022'de yendi; o gün takımın başında bugün Fenerbahçe'yi çalıştıran Emre Belözoğlu vardı."
  },
  lineup: {
    formH: 'BAŞAKŞEHİR · 4-2-3-1', formA: 'FENERBAHÇE · 4-2-3-1',
    kickoff: {
      mse: [.5, .95], kar: [.84, .80], bul: [.62, .85], opo: [.38, .85], kha: [.16, .80], kem: [.40, .70], kal: [.60, .70],
      ols: [.84, .60], sho: [.5, .65], brn: [.16, .60], ber: [.5, .555],
      ede: [.5, .05], sem: [.16, .20], skr: [.38, .15], bro: [.62, .15], lev: [.84, .20], kan: [.40, .30], ism: [.60, .30],
      gre: [.16, .40], ogu: [.5, .38], ker: [.84, .40], mur: [.5, .45]
    },
    caption: "Statz, Karar, Fanatik ve NTV çoğunluğu. Şüpheli: FB'de stoper (Brown/Oppong), sol kanat (Kerem/İrfan Can); İBFK'de sağ kanat (Olsen/Višća), forvet (Bertuğ/Bozok)."
  },
  cards: [
    { name: 'GREENWOOD', side: 'a', role: 'FENERBAHÇE · SAĞ KANAT', line: "Erzurumspor'a 1 gol, 2 asist yaptı. Duran topların sahibi.",
      fig: { shirtName: 'GREENWOOD', num: '11', skin: '#B9835C', skinD: '#936343', hair: '#1A1310', hairL: '#33261D', hairCover: .44 } },
    { name: 'ŠKRINIAR', side: 'a', role: 'FENERBAHÇE · STOPER', line: "Erzurumspor'a Greenwood'un kornerinden kafayla attı.",
      fig: { shirtName: 'SKRINIAR', num: '37', skin: '#E8C2A4', skinD: '#C49A7C', hair: '#3A2A1E', hairL: '#5A4430', hairCover: .5 } },
    { name: 'KHAREBASHVILI', side: 'h', role: 'BAŞAKŞEHİR · SOL BEK', line: "Eyüpspor'a karşı iki golün ortasını yaptı. Hücuma çok çıkıyor.",
      fig: { shirtName: 'KHAREBASHVILI', num: '38', skin: '#E6BE9E', skinD: '#C29676', hair: '#2A1E16', hairL: '#45332A', hairCover: .5 } },
    { name: 'OLSEN', side: 'h', role: 'BAŞAKŞEHİR · SAĞ KANAT', line: "Eyüpspor'a arka direkte ilk vuruşla gol attı.",
      fig: { shirtName: 'SKOV OLSEN', num: '70', skin: '#EBC8AC', skinD: '#C8A084', hair: '#B08A5A', hairL: '#D2AE7A', hairCover: .46 } }
  ],
  cardsCaption: "Fenerbahçe'de Greenwood–Škriniar duran top hattı, Başakşehir'de Kharebashvili'nin ortaları ve arka direkte Olsen maçın kaderini belirleyebilir.",
  scen: [],
  pred: {
    probLabel: 'STATZ MODELİ · KAZANMA OLASILIĞI',
    probs: [{ label: 'İBFK', v: 34, side: 'h' }, { label: 'X', v: 24, side: null }, { label: 'FB', v: 43, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '1 – 2', text: "Eksiklerle yeniden kurulan Başakşehir savunması, Kharebashvili'nin arkasında ve Greenwood'un duran toplarında zorlanır. Başakşehir sol kanat ortalarıyla bir gol bulur ama yetmez." },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: "Başakşehir son 5 maçta 16 gol attı ve 4 maçtır kazanıyor. İlk yarıda gol bulursa Fenerbahçe'nin gol yememe serisi biter, puanlar paylaşılır." },
    breakLabel: 'KIRILMA NOKTASI: İLK 30 DAKİKA', breakMin: 30
  }
};

// ---- Scenario 1: FB key — turnover while Kharebashvili is high, Greenwood attacks the space behind him and cuts inside
M.scen.push({
  base: { mse: [.5, .95], opo: [.40, .72], bul: [.62, .72], kar: [.84, .50], kha: [.18, .50], kem: [.44, .56], kal: [.58, .52], brn: [.20, .38], sho: [.50, .42], ols: [.80, .36], ber: [.50, .30],
    ede: [.5, .05], sem: [.20, .30], skr: [.38, .22], bro: [.60, .22], lev: [.80, .30], kan: [.44, .46], ism: [.58, .40], gre: [.14, .60], ogu: [.50, .58], ker: [.82, .58], mur: [.52, .64] },
  moves: [[0.4, 0.9, 'kan', [.47, .48]], [1.0, 1.9, 'gre', [.16, .66]], [2.0, 3.0, 'gre', [.30, .82]], [1.2, 3.0, 'kha', [.23, .74]],
    [1.6, 3.0, 'opo', [.35, .80]], [1.4, 3.0, 'mur', [.54, .86]], [1.4, 3.0, 'ogu', [.44, .74]], [1.6, 3.0, 'bul', [.56, .84]],
    [3.0, 3.4, 'mse', [.47, .96]], [1.0, 2.4, 'kem', [.40, .66]]],
  ball: [[0, 'sho'], [0.5, 'sho'], [0.9, 'kan'], [1.3, 'kan'], [1.9, 'gre'], [3.0, 'gre'], [3.4, [.57, 1.005], { h: 1.2 }]],
  lines: [[0.2, 1.8, ['kha', 'opo', 'bul', 'kar'], 'BAŞAKŞEHİR SAVUNMA ÇİZGİSİ']],
  zones: [[1.0, 2.6, [.18, .70, 'acc'], .10, .07, 'BEK ARKASI']],
  runs: [['kan', 0.4, 0.9, 'run'], ['gre', 1.0, 1.9, 'run'], ['gre', 2.0, 3.0, 'drib'], ['mur', 1.4, 3.0, 'run']],
  hls: [[0.4, 1.6, 'kan'], [1.0, 9, 'gre'], [1.2, 3.0, 'kha']],
  goldAfter: 1.3,
  flashes: [[0.9, 1.8, 'TOP KAPILDI', 'acc', 'KANTÉ ARAYA GİRDİ'], [3.5, 5.3, 'ŞUT FIRSATI', 'acc', 'GREENWOOD İÇE KAT EDİYOR']],
  cam: [[0, { x: .40, y: .50, dist: 76, el: 56, yaw: -6 }], [1.6, { x: .28, y: .66, dist: 64, el: 52, yaw: -8 }], [2.8, { x: .38, y: .82, dist: 56, el: 48, yaw: -4 }], [8.5, { x: .40, y: .82, dist: 62, el: 50, yaw: -4 }]],
  kicker: "SENARYO 1 · FENERBAHÇE'NİN ANAHTARI", title: 'KHAREBASHVILI\'NİN ARKASI',
  cap: "Başakşehir'in sol beki Kharebashvili hücuma çok çıkıyor. Orta sahada top kapılırsa arkasındaki boşluk, Erzurumspor'a 1 gol 2 asistle oynayan Greenwood'un alanı."
});

// ---- Scenario 2: FB weapon — Greenwood corner, Škriniar attacks the near post vs a makeshift centre-back pairing
M.scen.push({
  base: { gre: [.015, .99], skr: [.42, .82], mur: [.54, .82], bro: [.30, .84], ogu: [.28, .72], ker: [.70, .80], ism: [.62, .74], kan: [.50, .66], sem: [.76, .62], lev: [.24, .60], ede: [.5, .10],
    mse: [.5, .975], bul: [.46, .90], opo: [.58, .90], kar: [.38, .965], kha: [.70, .955], kem: [.54, .87], kal: [.74, .90], sho: [.20, .90], brn: [.18, .82], ols: [.70, .70], ber: [.50, .60] },
  moves: [[0.8, 2.0, 'skr', [.44, .93]], [1.0, 2.0, 'bul', [.50, .945]], [0.8, 2.0, 'mur', [.62, .94]], [1.0, 2.0, 'opo', [.61, .925]],
    [0.9, 2.0, 'bro', [.32, .91]], [1.0, 2.0, 'kem', [.55, .895]], [2.2, 2.6, 'mse', [.52, .97]]],
  ball: [[0, 'gre'], [1.4, 'gre'], [2.2, [.44, .93], { h: 3.2 }], [2.35, [.44, .93]], [2.75, [.47, 1.005], { h: .3 }]],
  zones: [[0.4, 4.0, [.44, .93, 'acc'], .06, .035, 'ÖN DİREK']],
  runs: [['skr', 0.8, 2.0, 'run'], ['mur', 0.8, 2.0, 'run'], ['bro', 0.9, 2.0, 'run']],
  hls: [[0, 1.6, 'gre'], [1.0, 9, 'skr']],
  goldAfter: 1.2,
  flashes: [[2.9, 4.6, 'DURAN TOP', 'acc', 'GREENWOOD → ŠKRINIAR']],
  cam: [[0, { x: .28, y: .88, dist: 60, el: 50, yaw: -10 }], [1.6, { x: .44, y: .90, dist: 52, el: 50, yaw: -4 }], [2.6, { x: .48, y: .91, dist: 54, el: 54, yaw: 0 }], [8.5, { x: .48, y: .90, dist: 58, el: 54, yaw: 0 }]],
  kicker: "SENARYO 2 · FENERBAHÇE'NİN SİLAHI", title: 'KORNER VE ÖN DİREK',
  cap: "Škriniar, Erzurumspor'a Greenwood'un kornerinden kafayla attı. Ba, Hamza Güreler ve Emin Bayram sakat; Başakşehir stoperde doğal stoper olmayan Onur Bulut'la oynuyor."
});

// ---- Scenario 3: Başakşehir weapon — Kemen long ball to Kharebashvili, first-time cross, Olsen at the far post
M.scen.push({
  base: { mse: [.5, .94], opo: [.40, .70], bul: [.62, .70], kar: [.86, .48], kha: [.14, .42], kem: [.44, .52], kal: [.58, .56], brn: [.24, .30], sho: [.54, .40], ols: [.80, .32], ber: [.48, .22],
    ede: [.5, .04], sem: [.22, .20], skr: [.40, .14], bro: [.56, .14], lev: [.76, .20], kan: [.38, .34], ism: [.62, .30], gre: [.20, .44], ogu: [.50, .46], ker: [.80, .46], mur: [.52, .58] },
  moves: [[0.6, 1.6, 'kha', [.10, .22]], [0.6, 1.4, 'brn', [.30, .22]], [0.8, 1.6, 'sem', [.26, .19]], [1.2, 2.2, 'ber', [.48, .115]],
    [1.4, 2.2, 'skr', [.39, .085]], [1.2, 2.4, 'ols', [.64, .10]], [1.6, 2.4, 'lev', [.76, .16]], [2.4, 2.7, 'ede', [.53, .05]], [0.6, 1.6, 'gre', [.18, .38]]],
  ball: [[0, 'kem'], [0.6, 'kem'], [1.6, 'kha', { h: 3 }], [1.8, 'kha'], [2.4, [.64, .10], { h: 2.2 }], [2.45, 'ols'], [2.8, [.46, -.005], { h: .4 }]],
  lines: [[0.2, 1.8, ['sem', 'skr', 'bro', 'lev'], 'FENERBAHÇE SAVUNMA ÇİZGİSİ']],
  zones: [[1.6, 2.8, [.64, .10, 'danger'], .08, .045]],
  runs: [['kha', 0.6, 1.6, 'run'], ['ber', 1.2, 2.2, 'run'], ['ols', 1.2, 2.4, 'run']],
  hls: [[0, 1.0, 'kem'], [0.6, 2.4, 'kha'], [1.2, 9, 'ols']],
  goldAfter: 0.5,
  flashes: [[1.0, 1.8, 'UZUN PAS', 'danger', 'KEMEN → KHAREBASHVILI'], [2.9, 4.7, 'GOL FIRSATI', 'danger', 'ARKA DİREKTE OLSEN']],
  cam: [[0, { x: .36, y: .40, dist: 74, el: 56, yaw: -6 }], [1.4, { x: .30, y: .24, dist: 64, el: 52, yaw: -6 }], [2.3, { x: .52, y: .14, dist: 60, el: 50, yaw: 0 }], [8.5, { x: .52, y: .14, dist: 64, el: 52, yaw: 0 }]],
  kicker: "SENARYO 3 · BAŞAKŞEHİR'İN SİLAHI", title: 'SOL KANATTAN ARKA DİREĞE',
  cap: "Başakşehir, Eyüpspor'a attığı 5 golün ikisini Kharebashvili'nin sol kanat ortalarıyla buldu; biri Kemen'in uzun pasıyla başlayıp arka direkte Olsen'le bitti. Greenwood geri dönmezse Semedo iki kişiye kalır."
});
