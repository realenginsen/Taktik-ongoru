// Inter vs Lazio — Supercoppa Italiana 2026 finali (tek maç), 22 Dec 2026, 21:00 İtalya = 23:00 TSİ, San Siro (Giuseppe Meazza), Milano. Hakem: Guida (Il Giorno)
// Sources: Inter.it (1.10 ve 20.12: tarih/saat/stat), Calcio e Finanza (1.10), Sky Sport (21.12: muhtemel 11'ler; Pavard–Bisseck, Calhanoglu–Zielinski/Stankovic, Thuram–Esposito;
// Lazio'da Šutalo yok, Doekhi son antrenmanda durdu), FantaMaster (21.12: aynı 11'ler, Çalhanoğlu'nun fiziksel durumu belirsiz),
// Fanpage (21.12: Bisseck ve Zielinski ile; Lazio'da Rovella; Lazio 16 haftada 42 puan 13G 3B, Inter 37; Inter geçen Mayıs Coppa finalinde Lazio'yu yendi),
// Il Giorno (21.12: Bisseck, Zielinski, Stankovic; Chivu: "finalde detay farkı yaratır"; Carlos Augusto antrenmanda yok; Lazio Avrupa'nın tek yenilmeyen takımı),
// Inter.it (18.12: Lecce 1-5 Inter, 3 maçlık galibiyetsizlik bitti; Chivu: son iki ayda çok gol yedik, topsuz oyunda daha dengeli olmalıyız; Lazio favori),
// TMW (18.12: Lecce-Inter golleri — Esposito arka direk, Dimarco uzun topu → Barella, Lautaro kafayla Barella'ya; Lecce golü N'Dri'nin Bisseck'i geçmesi),
// Flashscore (Lazio: hibrit 4-3-3, bekler genişlik verip içe kayar, daha dikey; Noslin hareketli 9, 7 gol 5 asist; 15 haftada 34 attı 13 yedi = en iyi savunma, Como ile),
// Opta Analyst (13.12: Lazio 2-1 Roma — Noslin 4', Zaccagni pen. 73'; Lazio 15 maçta 39 puan).
// NOT: Resmî 11'ler açıklanmadı; 11'ler 4 kaynağın çoğunluğu. Sağ stoper Pavard (2) / Bisseck (2); regist Çalhanoğlu (2) / Zielinski (2) — belirsiz, videoda yazılı.
// Lazio armasası logos/ içinde yok → motor rozet çizer.
window.M = {
  theme: {
    acc: '#FFC83D', danger: '#FF4F7A',
    h: { code: 'INT', name: 'INTER', col: '#1C4FC4', colD: '#0A1F55', ink: '#FFFFFF', textCol: '#6F9BFF', stripe: '#0B0B0F', logo: 'int',
      tok: ['#7FA4FF', '#1C4FC4', '#0B2A78'], tokRim: '#0B0B0F', tagBar: '#1C4FC4', run: '#7FA4FF', trail: '#6F9BFF',
      intro: ['#0B0B0F', '#1C4FC4'], introText: '#FFFFFF', card: ['#163E9C', '#050B1F'], glow: '#A9C2FF',
      shirt: '#1C4FC4', shirtD: '#0B2A78', trim: '#0B0B0F', numCol: '#FFFFFF', numStroke: '#0B0B0F', stripes: '#0B0B0F' },
    a: { code: 'LAZ', name: 'LAZIO', col: '#86CFF2', colD: '#2C7FAE', ink: '#0B1F33', textCol: '#9ADBFF', stripe: '#FFFFFF', logo: 'laz',
      tok: ['#D2F0FF', '#86CFF2', '#3D93C4'], tokRim: '#FFFFFF', tagBar: '#5CB6E4', run: '#B8E6FF', trail: '#9ADBFF',
      intro: ['#2C7FAE', '#86CFF2'], introText: '#FFFFFF', card: ['#3D93C4', '#0B2236'], glow: '#C9EEFF',
      shirt: '#86CFF2', shirtD: '#3D93C4', trim: '#FFFFFF', numCol: '#0B1F33', numStroke: '#FFFFFF' }
  },
  hud: { comp: 'İTALYA SÜPER KUPASI · FİNAL' },
  intro: { hSmall: '', hBig: 'INTER', aSmall: '', aBig: 'LAZIO', strip: 'İTALYA SÜPER KUPASI · FİNAL',
    date: '22 ARALIK 2026 · 23:00 TSİ', venue: 'SAN SIRO · MİLANO' },
  players: {
    pro: ['PROVEDEL', 'h'], pav: ['PAVARD', 'h'], aka: ['AKANJI', 'h'], bas: ['BASTONI', 'h'], spe: ['SPENCE', 'h'], bar: ['BARELLA', 'h'],
    cal: ['ÇALHANOĞLU', 'h'], suc: ['SUČIĆ', 'h'], dim: ['DIMARCO', 'h'], lau: ['LAUTARO', 'h'], thu: ['THURAM', 'h'],
    man: ['MANDAS', 'a'], flo: ['FLORIANI', 'a'], lei: ['DIOGO LEITE', 'a'], prv: ['PROVSTGAARD', 'a'], tav: ['TAVARES', 'a'],
    fra: ['FRATTESI', 'a'], bel: ['BELAHYANE', 'a'], tay: ['TAYLOR', 'a'], isa: ['ISAKSEN', 'a'], nos: ['NOSLIN', 'a'], zac: ['ZACCAGNI', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'INTER · 3-5-2', formA: 'LAZIO · 4-3-3',
    kickoff: {
      pro: [.5, .95], bas: [.32, .86], aka: [.5, .88], pav: [.68, .86], dim: [.10, .70], spe: [.90, .70],
      suc: [.34, .70], cal: [.5, .73], bar: [.66, .70], lau: [.42, .56], thu: [.58, .56],
      man: [.5, .05], flo: [.16, .20], lei: [.38, .15], prv: [.62, .15], tav: [.84, .20],
      fra: [.36, .32], bel: [.5, .28], tay: [.64, .32], isa: [.18, .42], nos: [.5, .46], zac: [.82, .42]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    consensusLabel: 'SERIE A · 16 HAFTA', consensus: 'LAZİO 42 PUAN (YENİLGİSİZ) · INTER 37 PUAN',
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '0 – 1', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Bindirme — Dimarco topla içeri kayar, Isaksen onu takip eder; Bastoni dışarıdan bindirir, Floriani iki adam arasında kalır
M.scen.push({
  base: { pro: [.5, .92], aka: [.5, .62], pav: [.72, .58], bas: [.26, .52], cal: [.48, .48], suc: [.34, .36], bar: [.60, .34], dim: [.10, .32], spe: [.92, .30], lau: [.44, .22], thu: [.58, .20],
    man: [.5, .05], flo: [.18, .18], lei: [.40, .15], prv: [.58, .15], tav: [.80, .17], isa: [.14, .30], fra: [.34, .30], bel: [.48, .26], tay: [.62, .30], zac: [.86, .30], nos: [.50, .44] },
  moves: [[0.5, 1.3, 'dim', [.22, .30]], [0.5, 1.3, 'isa', [.22, .27]], [0.6, 1.3, 'fra', [.30, .27]], [0.6, 1.3, 'suc', [.30, .33]],
    [0.7, 2.0, 'bas', [.08, .18]], [1.3, 2.0, 'flo', [.15, .21]],
    [2.0, 2.8, 'lau', [.44, .11]], [2.0, 2.8, 'thu', [.60, .10]], [2.0, 2.8, 'lei', [.42, .12]], [2.0, 2.8, 'prv', [.54, .12]], [2.0, 2.8, 'bar', [.56, .24]]],
  ball: [[0, 'cal'], [0.4, 'dim'], [1.3, 'dim'], [1.9, 'bas'], [2.2, 'bas'], [2.8, 'thu', { h: 3 }]],
  bands: [[0, 9, ['flo', 'lei', 'prv', 'tav'], 'danger'], [0, 9, ['isa', 'fra', 'bel', 'tay', 'zac'], 'danger']],
  runs: [['bas', 0.7, 2.0, 'run'], ['dim', 0.5, 1.3, 'drib'], ['thu', 2.0, 2.8, 'run'], ['lau', 2.0, 2.8, 'run']],
  hls: [[0.4, 1.4, 'dim'], [0.7, 9, 'bas'], [0.5, 2.0, 'isa'], [1.3, 2.2, 'flo'], [2.0, 9, 'thu']],
  goldAfter: 1.9,
  cam: [[0, { x: .34, y: .32, dist: 86, el: 62, yaw: 0 }], [1.3, { x: .32, y: .26, dist: 86, el: 60, yaw: 0 }], [2.2, { x: .36, y: .20, dist: 80, el: 56, yaw: 0 }], [8.5, { x: .40, y: .17, dist: 76, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BİNDİRME', title: 'BASTONİ DIŞARIDAN'
});
// ---- Senaryo 2: Ara bölge — Lautaro düşer, Provstgaard takip eder; Barella stoperin bıraktığı kanala koşar
M.scen.push({
  base: { pro: [.5, .92], bas: [.28, .60], aka: [.5, .64], pav: [.72, .60], cal: [.5, .50], suc: [.36, .38], bar: [.64, .38], dim: [.08, .32], spe: [.92, .32], lau: [.46, .22], thu: [.60, .20],
    man: [.5, .05], flo: [.18, .18], lei: [.40, .15], prv: [.58, .15], tav: [.80, .17], isa: [.14, .30], fra: [.34, .30], bel: [.48, .27], tay: [.62, .30], zac: [.86, .30], nos: [.50, .46] },
  moves: [[0.3, 1.1, 'lau', [.54, .33]], [0.5, 1.2, 'prv', [.56, .26]], [1.0, 1.8, 'thu', [.44, .14]], [1.0, 1.8, 'lei', [.42, .13]],
    [1.0, 2.0, 'bar', [.60, .14]], [1.1, 1.9, 'tav', [.74, .16]], [0.4, 1.0, 'cal', [.52, .46]]],
  ball: [[0, 'aka'], [0.3, 'cal'], [1.0, 'cal'], [1.25, 'lau'], [1.6, 'lau'], [2.0, 'bar', { h: .5 }]],
  bands: [[0, 9, ['isa', 'fra', 'bel', 'tay', 'zac'], 'w'], [0, 9, ['flo', 'lei', 'prv', 'tav'], 'danger', 'DÖRTLÜ SAVUNMA']],
  runs: [['lau', 0.3, 1.1, 'run'], ['prv', 0.5, 1.2, 'run'], ['bar', 1.0, 2.0, 'run'], ['thu', 1.0, 1.8, 'run']],
  hls: [[0.3, 1.6, 'lau'], [0.5, 2.0, 'prv'], [0.3, 1.3, 'cal'], [1.0, 9, 'bar']],
  goldAfter: 1.25,
  cam: [[0, { x: .52, y: .34, dist: 80, el: 60, yaw: 2 }], [1.2, { x: .54, y: .28, dist: 82, el: 60, yaw: 0 }], [2.0, { x: .56, y: .22, dist: 76, el: 56, yaw: 0 }], [8.5, { x: .56, y: .20, dist: 74, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ARA BÖLGE', title: 'LAUTARO DÜŞER, BARELLA GİRER'
});
// ---- Senaryo 3: Lazio'nun yolu — geçiş: Belahyane topu kazanır, Noslin duvar, Isaksen Bastoni'nin arkasına koşar
M.scen.push({
  base: { pro: [.5, .92], bas: [.20, .40], aka: [.5, .60], pav: [.70, .56], cal: [.52, .44], suc: [.36, .34], bar: [.60, .32], dim: [.10, .28], spe: [.90, .30], lau: [.46, .22], thu: [.58, .20],
    man: [.5, .05], flo: [.18, .20], lei: [.40, .16], prv: [.58, .16], tav: [.80, .18], isa: [.16, .34], fra: [.34, .32], bel: [.46, .36], tay: [.62, .32], zac: [.84, .34], nos: [.50, .46] },
  moves: [[0.0, 0.3, 'bel', [.42, .36]], [0.5, 1.0, 'nos', [.48, .52]], [1.4, 2.4, 'nos', [.46, .70]], [0.6, 2.2, 'isa', [.20, .72]], [0.8, 2.4, 'zac', [.66, .70]],
    [1.0, 2.4, 'bas', [.26, .62]], [0.8, 2.4, 'dim', [.14, .50]], [1.0, 2.4, 'aka', [.44, .74]], [1.0, 2.4, 'pav', [.62, .74]], [1.0, 2.0, 'cal', [.46, .56]],
    [2.4, 2.8, 'pro', [.44, .92]]],
  ball: [[0, 'suc'], [0.3, 'bel'], [0.7, 'bel'], [1.0, 'nos'], [1.4, 'nos'], [2.0, 'isa', { h: 1 }], [2.4, 'isa']],
  bands: [[0, 9, ['dim', 'suc', 'bar', 'spe'], 'w'], [0, 9, ['bas', 'aka', 'pav'], 'danger']],
  runs: [['isa', 0.6, 2.2, 'run'], ['zac', 0.8, 2.4, 'run'], ['bas', 1.0, 2.4, 'run'], ['nos', 1.4, 2.4, 'run']],
  hls: [[0, 0.9, 'bel'], [0.7, 1.7, 'nos'], [0.6, 9, 'isa'], [0.8, 2.4, 'bas']],
  goldAfter: 1.0,
  cam: [[0, { x: .40, y: .38, dist: 82, el: 60, yaw: 0 }], [1.0, { x: .34, y: .52, dist: 88, el: 60, yaw: 0 }], [2.0, { x: .30, y: .64, dist: 78, el: 56, yaw: 0 }], [8.5, { x: .32, y: .70, dist: 72, el: 54, yaw: 0 }]],
  kicker: "VARYASYON 3 · LAZİO'NUN KAPISI", title: "BASTONİ'NİN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'SÜPER KUPA FİNALİ · 22 ARALIK 23:00',
  handle: '@demiralpgoals',
  cover: { top: 'SÜPER KUPA', sub: 'FİNAL · SAN SIRO' },
  table: { kicker: 'SERIE A', head: 'PUAN DURUMU · 16 HAFTA SONRA',
    list: [1, 2],
    rows: [{ pos: 1, side: 'a', name: 'Lazio', pts: 42 }, { pos: 2, side: 'h', name: 'Inter', pts: 37 }],
    note: "Lazio 16 maçta 13 galibiyet, 3 beraberlik. Inter geçen Mayıs Coppa Italia finalinde Lazio'yu yenmişti (Fanpage)." },
  stats: [
    { big: '0', kick: 'LAZİO · LİGDE YENİLGİ', line: 'Lazio 16 lig maçında hiç kaybetmedi: 13 galibiyet, 3 beraberlik.', src: 'Kaynak: Fanpage.it, 21 Aralık', side: 'a' },
    { big: '13', kick: 'LAZİO · 15 HAFTADA YEDİĞİ GOL', line: 'Como ile birlikte Serie A’nın en iyi savunması.', src: 'Kaynak: Flashscore', side: 'a' },
    { big: '5-1', kick: 'INTER · LECCE DEPLASMANI', line: 'Inter 3 maçlık galibiyetsizliği Lecce’de bitirdi; Barella 2 gol attı.', src: 'Kaynak: Inter.it, TMW · 18 Aralık', side: 'h' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '3-5-2 KARŞISINDA 4-3-3',
    missing: [{ pid: 'cal', lab: 'ŞÜPHELİ', ly: 74, lx: 0 }, { pid: 'pav', lab: 'PAVARD / BISSECK', ly: 70, lx: 60 }, { pid: 'prv', lab: 'ŠUTALO YOK', ly: -70, lx: 40 }],
    note: "Muhtemel 11'ler henüz açıklanmadı (Sky Sport, Fanpage, FantaMaster, Il Giorno). Çalhanoğlu'nun yerine Zielinski oynayabilir; Lazio'da Šutalo yok, Doekhi şüpheli.",
    // maç içi tahmini yerleşim: Inter topa sahip 3-2-5 / 3-1-6; kanat bekler en önde, Barella–Sučić iç koridorda; Lazio 4-5-1 orta blok, kanatlar kanat bekleri takip eder
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'INTER TOPLA, LAZİO ORTA BLOKTA', camY: .40, dist: 112, el: 56,
      pos: {
        pro: [.5, .90], bas: [.24, .58], aka: [.5, .64], pav: [.76, .58], cal: [.50, .50], suc: [.38, .36], bar: [.62, .36],
        dim: [.08, .30], spe: [.92, .30], lau: [.44, .22], thu: [.58, .20],
        man: [.5, .05], flo: [.20, .17], lei: [.40, .15], prv: [.58, .15], tav: [.80, .17],
        isa: [.12, .30], fra: [.36, .30], bel: [.5, .26], tay: [.64, .30], zac: [.88, .30], nos: [.5, .44]
      },
      bands: [[['bas', 'aka', 'pav'], 'w', 'ÜÇLÜ KURULUM'], [['flo', 'lei', 'prv', 'tav'], 'danger', '4-5-1'], [['isa', 'fra', 'bel', 'tay', 'zac'], 'danger']],
      measure: { a: ['lei', 'prv'], h: ['bas', 'aka', 'pav'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -200, ly: 380 },
      draw: [
        { k: 'arrow', a: [.10, .52], b: [.08, .32], c: 'acc', at: .6, d: .3, lab: 'KANAT BEK EN ÖNDE', lx: 150, ly: 110 },
        { k: 'arrow', a: [.18, .42], b: [.12, .31], c: 'w', at: 1.0, d: .3, lab: 'ISAKSEN GERİ İNER', lx: 230, ly: -150 }
      ]
    }
  },
  verdictHead: 'INTER KAZANIR',
  altShort: "Lazio'nun bloğu dayanır ve geçişte bir kez bulursa kupa Roma'ya gider: 0-1."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'INTER', head: 'BASTONİ DIŞARIDAN', result: 'BOŞ ADAM',
  freeze: { at: 1.4, lead: 0, beats: 8, pad: 5, focus: ['dim', 'bas', 'isa', 'flo'],
    note: "Lazio'da kanatlar savunmada kanat bekleri takip ediyor. Dimarco içeri girince Isaksen onunla gider; Floriani Bastoni ile Dimarco arasında kalır.",
    draw: [
      { k: 'arrow', a: [.12, .32], b: [.22, .30], c: 'w', at: 0, d: .35, lab: 'DIMARCO İÇERİ', lx: 130, ly: 80 },
      { k: 'arrow', a: 'bas', b: [.08, .18], c: 'acc', bend: .12, at: .45, d: .45, dash: true, lab: 'BİNDİRME', lx: 190, ly: 170 },
      { k: 'zone', pts: [[.02, .12], [.15, .12], [.15, .26], [.02, .26]], c: 'acc', at: .95, d: .35, lab: 'BOŞ KORİDOR', lx: 170, ly: -100 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'INTER', head: 'LAUTARO DÜŞER, BARELLA GİRER', result: 'BOŞ ALAN',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 5, focus: ['lau', 'prv', 'bar', 'cal'],
    note: "Inter'in Lecce'deki gollerinden biri Lautaro'nun indirdiği topla Barella'dan geldi (TMW). Chivu: Barella son haftalarda golde çok etkili.",
    draw: [
      { k: 'arrow', a: [.58, .16], b: 'prv', c: 'w', at: 0, d: .35, lab: 'STOPER ÇIKAR', lx: 240, ly: -70 },
      { k: 'circle', a: [.58, .17], r: 6, c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAL', lx: 180, ly: -120 },
      { k: 'arrow', a: 'bar', b: [.60, .15], c: 'acc', bend: -.08, at: .95, d: .4, dash: true, lab: 'BARELLA KOŞUSU', lx: -200, ly: 150 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'LAZIO', head: "BASTONİ'NİN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.4, lead: 0, beats: 8, pad: 5, focus: ['bel', 'nos', 'isa', 'bas'],
    note: "Chivu: \"Son iki ayda çok gol yedik, topsuz oyunda daha dengeli olmalıyız.\" (Inter.it) Lazio'da Noslin hareketli 9: 7 gol, 5 asist (Flashscore).",
    draw: [
      { k: 'circle', a: [.20, .66], r: 9, c: 'danger', at: 0, d: .35, lab: "BASTONİ'NİN ARKASI", lx: 260, ly: 250 },
      { k: 'arrow', a: 'nos', b: [.20, .70], c: 'danger', bend: .08, at: .5, d: .4, dash: true },
      { k: 'arrow', a: 'isa', b: [.20, .72], c: 'w', at: 1.0, d: .35 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan})
M.vo = {
  cover: "İtalya Süper Kupası finali: Inter{İnter}, lider Lazio'yu{Latsiyoyu} ağırlıyor.",
  table: "Lazio{Latsiyo} kırk iki puanla zirvede, Inter{İnter} beş puan geride.",
  stat1: "Lazio{Latsiyo} bu sezon ligde hiç kaybetmedi.",
  stat2: "Ligde en az gol yiyen takım.",
  stat3: "Inter{İnter} ise Lecce'yi{Leçeyi} beş birle geçip toparlandı.",
  shape: "Kâğıt üstünde üç beş ikiye karşı dört üç üç. Ama sahada Inter{İnter} topa sahip olur: Dimarco{Dimarko} ve Spence{Spens} kanatta en öne çıkar, Barella ile Sučić{Suçiç} içeride oynar. Lazio{Latsiyo} dört beş bire yaslanır, Isaksen{İsaksen} ve Zaccagni{Zakanyi} geri iner.",
  s1: "Birinci yol bindirme. Dimarco{Dimarko} topla içeri kayar, Isaksen{İsaksen} onu takip eder. Bastoni dışarıdan bindirir. Floriani iki adamın arasında kalır, sol koridor boşalır.",
  s2: "İkinci yol ara bölge. Lautaro orta sahaya düşer, stoper Provstgaard{Provstgard} onu takip eder. Arkasında bir kanal açılır ve Barella o boşluğa koşar.",
  s3: "Lazio'nun{Latsiyonun} yolu ise geçiş. Bastoni yukarıdayken top kaybedilirse Belahyane{Belahyan} topu kazanır, Noslin duvar olur, Isaksen{İsaksen} Bastoni'nin arkasına koşar.",
  verdict: "Benim tahminim iki bir Inter{İnter}. Ama Lazio{Latsiyo} geçişten erken bulursa kupa Roma'ya gider.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
