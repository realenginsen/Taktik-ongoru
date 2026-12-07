// Trabzonspor vs Arca Çorum FK — Trendyol Süper Lig 2026-27, 14. hafta, 6 Dec 2026, 19:00 TSİ, Papara Park, Trabzon
// Sources: Evrensel, Sabah, Habertürk Yerel (saat/hakem/rekabet), Sports Mole & Afrik-Foot (muhtemel 11, form, istatistik), Haber61 (Özkaçar),
// GZT, Karadeniz Gazete, Mynet (eksikler, iç saha/deplasman verisi), Sporx & Çorum Haber (Çorum eksikleri/kart), Fanatik (GÖZ-TS 0-1 raporu),
// corumfk.com.tr (ÇOR-KOC 0-1: 4-4-2, forma numaraları, %65 top, 0 net pozisyon)
window.M = {
  theme: {
    acc: '#2EE6A0', danger: '#FFC21A',
    h: { code: 'TS', name: 'TRABZONSPOR', col: '#2A6FD6', colD: '#123A78', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#7A1E3A',
      tok: ['#8DBBFF', '#2A6FD6', '#15418A'], tokRim: '#FFFFFF', tagBar: '#2A6FD6', run: '#7FB0FF', trail: '#6FA8FF',
      intro: ['#7A1E3A', '#2A6FD6'], introText: '#FFFFFF', card: ['#1E4F9E', '#0B1F45'], glow: '#9CC4FF',
      shirt: '#2A6FD6', shirtD: '#15418A', trim: '#7A1E3A', numCol: '#FFFFFF', numStroke: '#7A1E3A' },
    a: { code: 'ÇOR', name: 'ÇORUM FK', col: '#D3122C', colD: '#6E0814', ink: '#FFFFFF', textCol: '#FF5A6A', stripe: '#111111',
      tok: ['#FF8A96', '#D3122C', '#7A0A18'], tokRim: '#111111', tagBar: '#D3122C', run: '#FF7A88', trail: '#FF5A6A',
      intro: ['#141414', '#A80E22'], introText: '#FFFFFF', card: ['#A80E22', '#2A0408'], glow: '#FF9AA6',
      shirt: '#D3122C', shirtD: '#8E0B1C', trim: '#111111', numCol: '#FFFFFF', numStroke: '#111111' }
  },
  hud: { comp: 'SÜPER LİG · 14. HAFTA' },
  intro: { hSmall: '', hBig: 'TRABZONSPOR', aSmall: 'ARCA', aBig: 'ÇORUM FK', strip: 'TRENDYOL SÜPER LİG · 14. HAFTA',
    date: '6 ARALIK 2026 · 19:00 TSİ', venue: 'PAPARA PARK · TRABZON' },
  players: {
    ona: ['ONANA', 'h'], pin: ['PINA', 'h'], nwa: ['NWAIWU', 'h'], ozk: ['ÖZKAÇAR', 'h'], cab: ['CABRAL', 'h'], fab: ['FABINHO', 'h'],
    ozt: ['OZAN', 'h'], sal: ['SALAH', 'h'], muc: ['MUÇİ', 'h'], sav: ['SAVIOLO', 'h'], onu: ['ONUACHU', 'h'],
    fel: ['FELIPE', 'a'], pen: ['PENETRA', 'a'], soy: ['SÖYÜNCÜ', 'a'], saa: ['SAATÇI', 'a'], bor: ['BORZA', 'a'], fre: ['FREDY', 'a'],
    ram: ['RAMADANI', 'a'], kar: ['KARLSBAKK', 'a'], kyz: ['KYZIRIDIS', 'a'], mah: ['MAHMIĆ', 'a'], rmz: ['RAMÍREZ', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 2, a: 11, hw: .18, aw: 1, suffix: '.' },
      { label: 'PUAN', h: 31, a: 16, hw: 1, aw: .52 },
      { label: 'YEDİĞİ GOL', h: 8, a: 26, hw: .31, aw: 1 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: "Reis'le ligde 8'de 8; iç sahada 6 maçta 6 galibiyet, 16-1 averaj" },
      { side: 'a', title: 'FORM', body: 'Son 3 lig maçında 3 yenilgi, 10 gol yedi; deplasmanda maç başı 2.43 gol atıyor' },
      { side: 'h', title: 'EKSİKLER', body: 'Savić cezalı; Okay, Aral, Batagov sakat; Folcarelli şüpheli' },
      { side: 'a', title: 'EKSİKLER', body: 'Diomandé cezalı; Cengiz Ünder, Smolčić, Berat, Sazdağı sakat' }
    ],
    footer: 'LİGDE İLK RANDEVU · KUPADA 3 MAÇ, 3 TS GALİBİYETİ',
    caption: "Trabzonspor kazanırsa Thomas Reis'le üst üste 9. lig galibiyetine ulaşır. Süper Lig'deki ilk sezonunu oynayan Çorum, Kocaelispor karşısında %65 topla oynadı ama tek net pozisyon bulamadı."
  },
  lineup: {
    formH: 'TRABZONSPOR · 4-2-3-1', formA: 'ÇORUM FK · 4-4-2',
    kickoff: {
      ona: [.5, .95], pin: [.84, .80], nwa: [.62, .85], ozk: [.38, .85], cab: [.16, .80], fab: [.40, .71], ozt: [.60, .71],
      sal: [.82, .60], muc: [.5, .62], sav: [.18, .60], onu: [.5, .53],
      fel: [.5, .05], pen: [.16, .20], soy: [.38, .15], saa: [.62, .15], bor: [.84, .20], fre: [.18, .32], ram: [.40, .30],
      kar: [.60, .30], kyz: [.82, .32], mah: [.40, .44], rmz: [.60, .44]
    },
    caption: "Şüpheli: Savić'in yerine Cenk Özkaçar (Sports Mole, Haber61) ya da Samet Akaydın (Afrik-Foot). Çorum'da Mahmić yerine Gürpüz (Sports Mole); cezalı Diomandé'nin yerine Karlsbakk bekleniyor."
  },
  cards: [
    { name: 'SALAH', side: 'h', role: 'TRABZONSPOR · SAĞ KANAT', line: "Ligde 9 gol, 4 asist. Göztepe'de Muçi'nin golünü o hazırladı.",
      fig: { shirtName: 'SALAH', num: '10', skin: '#A8714E', skinD: '#85553A', hair: '#1A1410', hairL: '#33281F', hairCover: .40, curly: true } },
    { name: 'ONUACHU', side: 'h', role: 'TRABZONSPOR · FORVET', line: 'Geçen sezon 22 lig golü; stoperleri ceza sahasında üstüne çekiyor.',
      fig: { shirtName: 'ONUACHU', num: '30', skin: '#4A3022', skinD: '#352117', hair: '#0E0C0B', hairL: '#211D1A', hairCover: .30 } },
    { name: 'RAMÍREZ', side: 'a', role: 'ÇORUM FK · FORVET', line: "Ligde 7 gol; Çorum'un gol yükünü taşıyan isim.",
      fig: { shirtName: 'RAMÍREZ', num: '19', skin: '#B98563', skinD: '#966648', hair: '#16110D', hairL: '#2E241C', hairCover: .36 } },
    { name: 'KYZIRIDIS', side: 'a', role: 'ÇORUM FK · SOL KANAT', line: "4 gol, 4 asist. Pina'nın arkasındaki alan onun hedefi.",
      fig: { shirtName: 'KYZIRIDIS', num: '89', skin: '#E2B896', skinD: '#BF9374', hair: '#2A1E16', hairL: '#46342A', hairCover: .40 } }
  ],
  cardsCaption: "Trabzonspor'un iki kozu sağ kanat ve ceza sahası; Çorum'un umudu Ramírez'in bitiriciliği ve Kyziridis'in son pası. Cengiz Ünder'in yokluğu Kyziridis'e daha çok yük bindiriyor.",
  scen: [],
  pred: {
    consensusLabel: 'BASIN TAHMİNİ: TRABZONSPOR FAVORİ', consensus: 'SPORTS MOLE 3-1 · AFRIK-FOOT 3-0 · OPTA OLASILIĞI YOK',
    main: { tag: 'ANA SENARYO', score: '2 – 0', text: "Trabzonspor iç sahada 6 maçta yalnızca 1 gol yedi ve 16 golünün 10'unu ilk yarıda attı. Erken gol Çorum'un top sahipliğini kısırlaştırır; ikinci gol Salah'ın sağ kanadından gelir." },
    alt: { tag: 'ALTERNATİF', score: '2 – 1', text: "Çorum deplasmandaki 17 golünün 11'ini ikinci yarıda attı. Savić'siz yeni stoper ikilisinin arkasına Ramírez'in derin koşusu tutarsa son bölüm gerilir." },
    breakLabel: 'KIRILMA NOKTASI: İLK YARI', breakMin: 45
  }
};

// ---- Scenario 1: TS right side — Salah beats Borza on the outside, Onuachu drags both CBs to the near post, ground cut-back for Muçi (GÖZ-TS 47')
M.scen.push({
  base: { sal: [.80, .34], pin: [.88, .46], muc: [.52, .36], onu: [.50, .26], sav: [.22, .30], ozt: [.58, .48], fab: [.42, .55], nwa: [.62, .66], ozk: [.38, .66], cab: [.14, .50], ona: [.5, .93],
    bor: [.80, .24], kyz: [.86, .36], saa: [.60, .18], soy: [.42, .18], pen: [.22, .22], kar: [.58, .30], ram: [.44, .30], fre: [.26, .32], mah: [.46, .46], rmz: [.60, .52], fel: [.5, .03] },
  moves: [[0.3, 1.2, 'pin', [.90, .28]], [0.3, 1.2, 'kyz', [.88, .30]], [0.6, 1.8, 'sal', [.76, .14]], [0.7, 1.8, 'bor', [.73, .17]],
    [1.0, 2.0, 'onu', [.58, .08]], [1.1, 2.1, 'saa', [.58, .10]], [1.1, 2.1, 'soy', [.52, .09]],
    [1.2, 2.3, 'muc', [.48, .15]], [1.3, 2.4, 'kar', [.56, .22]], [1.0, 2.2, 'sav', [.32, .14]], [1.2, 2.3, 'pen', [.34, .12]], [2.4, 2.8, 'fel', [.52, .03]]],
  ball: [[0, 'sal'], [1.8, 'sal'], [2.3, 'muc'], [2.5, 'muc'], [2.85, [.46, -.005], { h: .4 }]],
  lines: [[0.1, 1.4, ['pen', 'soy', 'saa', 'bor'], 'ÇORUM DÖRTLÜ SAVUNMA']],
  zones: [[0.8, 2.0, [.76, .15, 'acc'], .06, .05, 'BORZA 1E1'], [1.8, 3.2, [.48, .15, 'acc'], .06, .035, 'PENALTI NOKTASI']],
  runs: [['sal', 0.6, 1.8, 'drib'], ['pin', 0.3, 1.2, 'run'], ['onu', 1.0, 2.0, 'run'], ['muc', 1.2, 2.3, 'run']],
  hls: [[0, 1.9, 'sal'], [0.7, 1.9, 'bor'], [1.0, 2.2, 'onu'], [1.8, 9, 'muc']],
  goldAfter: 1.8,
  flashes: [[1.9, 2.8, 'GERİ PAS', 'acc', 'SALAH ÇİZGİYE İNİYOR'], [3.1, 5.0, 'BOŞ KOŞU', 'acc', 'ONUACHU ÇEKER, MUÇİ BİTİRİR']],
  cam: [[0, { x: .70, y: .30, dist: 68, el: 56, yaw: -4 }], [1.6, { x: .64, y: .10, dist: 62, el: 54, yaw: -4 }], [2.6, { x: .54, y: .03, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .52, y: .02, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 1 · CEZA SAHASI İÇİ', title: 'SALAH İNER, MUÇİ GELİR',
  cap: "Trabzonspor, Göztepe'yi 47. dakikada Salah'ın sağdan yerden geri pasında Muçi'nin golüyle yendi. Borza bire birde yalnız kalırsa Onuachu'nun ön direğe çektiği stoperlerin önü boşalıyor."
});

// ---- Scenario 2: Çorum behind the line — Savić suspended; Mahmić drops, Kyziridis slides it into Ramírez's run behind Özkaçar
M.scen.push({
  base: { ona: [.5, .94], pin: [.80, .70], nwa: [.60, .74], ozk: [.40, .74], cab: [.18, .70], fab: [.46, .60], ozt: [.62, .58], muc: [.50, .46], sal: [.80, .44], sav: [.22, .46], onu: [.52, .38],
    fel: [.5, .06], kyz: [.76, .52], mah: [.50, .56], rmz: [.44, .62], ram: [.50, .44], kar: [.62, .46], fre: [.24, .54], bor: [.86, .40], pen: [.16, .38], soy: [.40, .26], saa: [.60, .26] },
  moves: [[0.2, 1.0, 'mah', [.54, .52]], [0.3, 1.0, 'fab', [.47, .58]], [0.8, 1.4, 'kyz', [.70, .56]], [0.9, 1.6, 'pin', [.74, .60]],
    [1.2, 2.4, 'rmz', [.36, .84]], [1.4, 2.5, 'ozk', [.40, .84]], [1.5, 2.5, 'nwa', [.50, .82]], [2.4, 2.8, 'rmz', [.42, .90]], [2.3, 2.8, 'ona', [.47, .92]],
    [1.2, 2.6, 'fre', [.26, .74]]],
  ball: [[0, 'ram'], [0.5, 'ram'], [0.85, 'mah'], [1.1, 'mah'], [1.45, 'kyz'], [1.7, 'kyz'], [2.4, 'rmz'], [2.8, 'rmz'], [3.2, [.55, 1.005], { h: .5 }]],
  lines: [[0.0, 1.8, ['cab', 'ozk', 'nwa', 'pin'], 'YENİ STOPER İKİLİSİ']],
  zones: [[0.6, 1.6, [.54, .53, 'danger'], .07, .04, 'MAHMIĆ DÜŞÜYOR'], [1.6, 3.0, [.38, .84, 'danger'], .07, .05, 'SAVUNMA ARKASI']],
  runs: [['mah', 0.2, 1.0, 'run'], ['rmz', 1.2, 2.4, 'run'], ['rmz', 2.4, 2.8, 'drib'], ['fre', 1.2, 2.6, 'run']],
  hls: [[0.2, 1.4, 'mah'], [0.9, 2.0, 'kyz'], [1.2, 9, 'rmz'], [1.4, 2.6, 'ozk']],
  goldAfter: 2.4,
  flashes: [[1.0, 1.9, 'DUVAR PAS', 'danger', 'MAHMIĆ → KYZIRIDIS'], [3.3, 5.1, 'DERİN KOŞU', 'danger', "RAMÍREZ ÖZKAÇAR'IN ARKASINDA"]],
  cam: [[0, { x: .56, y: .34, dist: 70, el: 56, yaw: 0 }], [1.4, { x: .50, y: .54, dist: 64, el: 54, yaw: 0 }], [2.5, { x: .44, y: .82, dist: 58, el: 52, yaw: 0 }], [8.5, { x: .46, y: .84, dist: 62, el: 52, yaw: 0 }]],
  kicker: "SENARYO 2 · ÇORUM'UN YOLU", title: 'RAMÍREZ ÇİZGİNİN ARKASINDA',
  cap: "Trabzonspor ligin en az gol yiyen takımı (8), ama Savić cezalı. Çorum deplasmanda maç başı 2.43 gol atıyor; Mahmić'in duvar pasıyla Ramírez'in derin koşusu yeni ikiliyi sınar."
});

// ---- Scenario 3: TS press on Çorum's build-up — Onuachu curves onto Söyüncü, forced pass into Ramadani, Ozan steps in, Muçi releases Saviolo
M.scen.push({
  base: { fel: [.50, .04], soy: [.34, .12], saa: [.66, .12], pen: [.12, .24], bor: [.88, .24], ram: [.46, .26], kar: [.60, .30], fre: [.22, .36], kyz: [.80, .38], mah: [.44, .46], rmz: [.60, .48],
    onu: [.52, .18], muc: [.40, .30], sav: [.20, .26], sal: [.80, .26], ozt: [.54, .36], fab: [.44, .44], cab: [.18, .50], pin: [.84, .52], ozk: [.40, .62], nwa: [.60, .62], ona: [.5, .93] },
  moves: [[0.2, 0.9, 'soy', [.32, .10]], [0.5, 1.4, 'onu', [.36, .14]], [0.6, 1.4, 'sav', [.18, .22]], [1.1, 1.6, 'ram', [.42, .24]],
    [1.3, 1.8, 'ozt', [.44, .26]], [1.8, 2.6, 'muc', [.36, .18]], [1.9, 2.9, 'sav', [.34, .08]], [2.0, 2.8, 'pen', [.26, .10]], [2.0, 2.8, 'saa', [.50, .08]],
    [2.9, 3.3, 'fel', [.40, .04]]],
  ball: [[0, 'fel'], [0.4, 'fel'], [0.9, 'soy'], [1.4, 'soy'], [1.75, 'ozt'], [2.1, 'ozt'], [2.5, 'muc'], [2.65, 'muc'], [3.0, 'sav'], [3.15, 'sav'], [3.45, [.47, -.005], { h: .5 }]],
  zones: [[0.6, 1.8, [.38, .15, 'acc'], .08, .05, 'PRES TUZAĞI'], [1.7, 2.6, [.44, .26, 'acc'], .06, .04, 'TOP KAZANIMI']],
  runs: [['onu', 0.5, 1.4, 'run'], ['ozt', 1.3, 1.8, 'run'], ['muc', 1.8, 2.6, 'drib'], ['sav', 1.9, 2.9, 'run']],
  hls: [[0.4, 1.6, 'soy'], [0.5, 1.6, 'onu'], [1.3, 2.3, 'ozt'], [2.0, 2.8, 'muc'], [2.6, 9, 'sav']],
  goldAfter: 1.75,
  flashes: [[1.8, 2.7, 'PRES', 'acc', 'OZAN ARAYA GİRİYOR'], [3.5, 5.3, 'ERKEN GOL', 'acc', 'MUÇİ → SAVIOLO']],
  cam: [[0, { x: .44, y: .10, dist: 64, el: 56, yaw: 0 }], [1.6, { x: .42, y: .12, dist: 60, el: 54, yaw: 0 }], [2.8, { x: .40, y: .00, dist: 60, el: 52, yaw: 0 }], [8.5, { x: .42, y: -.01, dist: 64, el: 52, yaw: 0 }]],
  kicker: 'SENARYO 3 · PRES KIRILMASI', title: 'ÇORUM GERİDEN KURARKEN',
  cap: "Çorum geriden kısa pasla kuruyor: Kocaelispor maçında 572 pas, %65 top. Söyüncü'ye yön veren pres, Ramadani'ye giden pası kesilebilir kılıyor."
});

// ---- Seslendirme (görünen{okunan}) + kanca
M.hook = { top: 'SERİ 9 OLUR MU?', sub: 'REİS’İN TRABZONSPOR’U ÇORUM’A KARŞI' };
M.vo = {
  intro: "Trabzonspor dokuzuncu galibiyetini kovalıyor. Peki Çorum bu seriyi bozabilir mi?",
  context: "Reis'le{Raysla} ligde 8'de{sekizde} 8{sekiz}, iç sahada altı maçta tek gol. Çorum ise son üç maçta on gol yedi, ama deplasmanda gol atmayı biliyor.",
  lineups: "Trabzonspor 4-2-3-1{dört iki üç bir}, Çorum 4-4-2{dört dört iki}. Savić{Saviç} cezalı, yerine Özkaçar bekleniyor.",
  cards: "Gözler dört isimde. Salah ve Onuachu{Onuaçu} bir yanda, Ramírez{Ramirez} ve Kyziridis{Kiziridis} diğer yanda.",
  s1: "İlk senaryo sağ kanat. Salah, Borza'yı bire birde geçer. Onuachu{Onuaçu} stoperleri ön direğe çeker ve Muçi'nin önü bomboş kalır.",
  s2: "Ama Çorum'un da silahı var. Mahmić{Mahmiç} duvar pası verir, Ramírez{Ramirez} yeni stoper ikilisinin arkasına sızar.",
  s3: "Üçüncü senaryo pres. Çorum geriden kurarken Onuachu{Onuaçu} yön verir, Ozan topu kapar ve Muçi, Saviolo'yu golle buluşturur.",
  pred: "Benim tahminim 2-0{iki sıfır} Trabzonspor. Ama Çorum ikinci yarıda gol bulursa 2-1{iki bir} biter. Sen ne diyorsun? Skorunu yorumlara yaz!"
};
