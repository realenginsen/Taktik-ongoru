// FC Barcelona vs Atlético de Madrid — La Liga J23 (advanced), 2 Dec 2026, 23:30 TSİ (21:30 CET), Spotify Camp Nou
// Sources: FútbolFantasy, Comuniate, JornadaPerfecta (ES press XIs), SI, The Hard Tackle, The Analyst (Opta), Infobae/EFE (Elche 2-3 ATM), Al Jazeera (ATM 1-2 BAR)
window.M = {
  theme: {
    acc: '#2EE6D6', danger: '#C8FF3D',
    h: { code: 'BAR', name: 'BARCELONA', col: '#1E5BC6', colD: '#0B2A66', ink: '#FFFFFF', textCol: '#6FA8FF', stripe: '#EDBB00',
      tok: ['#4F8BE6', '#1E5BC6', '#0B2A66'], tokRim: '#C8406F', tagBar: '#004D98', run: '#7FB0FF', trail: '#5A9BFF',
      intro: ['#004D98', '#A50044'], introText: '#FFFFFF', card: ['#1F3E78', '#2A0A18'], glow: '#9CC2FF',
      shirt: '#A50044', shirtD: '#5E0027', stripes: 'rgba(0,77,152,.95)', trim: '#EDBB00', numCol: '#EDBB00', numStroke: null },
    a: { code: 'ATM', name: 'ATLÉTICO', col: '#CB3524', colD: '#7E1A10', ink: '#FFFFFF', textCol: '#FF6B5A', stripe: '#272E61',
      tok: ['#FF8A7A', '#CB3524', '#7E1A10'], tokRim: '#FFFFFF', tagBar: '#CB3524', run: '#FF8A7A', trail: '#FF6B5A',
      intro: ['#CB3524', '#272E61'], introText: '#FFFFFF', card: ['#8A2216', '#1A0A0A'], glow: '#FF9A8C',
      shirt: '#F4F4F4', shirtD: '#BDBDC4', stripes: 'rgba(203,53,36,.95)', trim: '#272E61', numCol: '#272E61', numStroke: '#FFFFFF' }
  },
  hud: { comp: 'LA LIGA · 23. HAFTA' },
  intro: { hSmall: '', hBig: 'BARCELONA', aSmall: 'ATLÉTICO', aBig: 'MADRID', strip: 'LA LIGA · 23. HAFTA · ÖNE ÇEKİLEN MAÇ',
    date: '2 ARALIK 2026 · 23:30 TSİ', venue: 'SPOTIFY CAMP NOU · BARSELONA' },
  players: {
    jga: ['J. GARCÍA', 'h'], eri: ['E. GARCÍA', 'h'], cub: ['CUBARSÍ', 'h'], mar: ['G. MARTÍN', 'h'], can: ['CANCELO', 'h'], rod: ['RODRI', 'h'],
    ped: ['PEDRI', 'h'], lam: ['LAMINE YAMAL', 'h'], olm: ['OLMO', 'h'], gor: ['GORDON', 'h'], rap: ['RAPHINHA', 'h'],
    obl: ['OBLAK', 'a'], llo: ['LLORENTE', 'a'], len: ['LE NORMAND', 'a'], han: ['HANCKO', 'a'], gri: ['GRIMALDO', 'a'], gsi: ['G. SIMEONE', 'a'],
    bar: ['BARRIOS', 'a'], kok: ['KOKE', 'a'], bae: ['BAENA', 'a'], lee: ['LEE KANG-IN', 'a'], alv: ['J. ÁLVAREZ', 'a']
  },
  context: {
    rows: [
      { label: 'LİG SIRASI', h: 1, a: 2, hw: 1, aw: .5, suffix: '.' },
      { label: 'LİG PUANI', h: 39, a: 34, hw: 1, aw: .87 },
      { label: 'GALİBİYET (14 MAÇ)', h: 13, a: 11, hw: 1, aw: .85 }
    ],
    chips: [
      { side: 'h', title: 'FORM', body: "Üst üste 6 galibiyet; Dépor'u 5-1 yendi, Raphinha hat-trick" },
      { side: 'a', title: 'FORM', body: 'Üst üste 3 galibiyet; deplasmanda 6 lig maçıdır kazanıyor' },
      { side: 'h', title: 'EKSİKLER', body: 'F. de Jong sakat, Fermín cezalı; Bernal, Bardghji, Espart yok' },
      { side: 'a', title: 'EKSİKLER', body: 'Pubill cezalı; Sørloth ve Lookman yok, Romero hazır değil' }
    ],
    footer: "İLK YARI: ATLÉTICO 1-2 BARÇA (8 KASIM) · 2026'DA 7. KARŞILAŞMA",
    caption: 'Barça son 26 iç saha lig maçında yalnızca 1 kez kaybetti, ama son 10 maçında sadece 1 kez gol yemedi. Atlético kazanırsa fark 2 puana iner.'
  },
  lineup: {
    formH: 'BARCELONA · 4-2-3-1', formA: 'ATLÉTICO · 4-4-2',
    kickoff: {
      jga: [.5, .95], eri: [.84, .80], cub: [.62, .85], mar: [.38, .85], can: [.16, .80], rod: [.60, .70], ped: [.40, .70],
      lam: [.84, .58], olm: [.5, .61], gor: [.16, .58], rap: [.5, .53],
      obl: [.5, .05], llo: [.16, .20], len: [.38, .15], han: [.62, .15], gri: [.84, .20], gsi: [.16, .34], bar: [.40, .32], kok: [.60, .32],
      bae: [.84, .34], lee: [.38, .45], alv: [.62, .45]
    },
    caption: "İspanyol basını Barça'da 4-2-3-1 ve Rodri'nin dönüşünü, Atlético'da 4-4-2 bekliyor. Şüpheli: Barça'da sol kanat (Gordon/Adeyemi) ve sağ bek (Koundé); Atlético'da Le Normand, Koke (Cardoso/Hjulmand) ve Lee."
  },
  cards: [
    { name: 'LAMINE YAMAL', side: 'h', role: 'BARCELONA · SAĞ KANAT', line: "İlk maçta Fermín'in galibiyet golünün pasını verdi. Grimaldo ile düello.",
      fig: { shirtName: 'LAMINE YAMAL', num: '10', skin: '#9A6646', skinD: '#7A4D33', hair: '#121010', hairL: '#2A2220', hairCover: .42, curly: true } },
    { name: 'RAPHINHA', side: 'h', role: 'BARCELONA · SANTRFOR', line: "Sezonda 17 maçta 22 gol. Dépor'a hat-trick yaptı.",
      fig: { shirtName: 'RAPHINHA', num: '11', skin: '#B07A55', skinD: '#8A5C3E', hair: '#1A1310', hairL: '#33261D', hairCover: .44, curly: true } },
    { name: 'J. ÁLVAREZ', side: 'a', role: 'ATLÉTICO · FORVET', line: "Barça'ya karşı 10 maçta 4 gol, 3 asist. İlk maçın asisti onun.",
      fig: { shirtName: 'J. ÁLVAREZ', num: '19', skin: '#E2B796', skinD: '#BF9171', hair: '#3A2A1E', hairL: '#5A4230', hairCover: .44 } },
    { name: 'G. SIMEONE', side: 'a', role: 'ATLÉTICO · SAĞ KANAT', line: "8 Kasım'da 10. dakikada attı; Cancelo o eşleşmede zorlandı.",
      fig: { shirtName: 'G. SIMEONE', num: '20', skin: '#E6BC9C', skinD: '#C2967A', hair: '#2A1E16', hairL: '#4A3628', hairCover: .5 } }
  ],
  cardsCaption: "Barça'da Lamine–Raphinha hattı, Atlético'da Álvarez'in ortaları ve Giuliano'nun arka direk koşuları maçı belirleyebilir.",
  scen: [],
  pred: {
    probLabel: 'OPTA SÜPER BİLGİSAYARI · KAZANMA OLASILIĞI',
    probs: [{ label: 'BAR', v: 63.6, side: 'h' }, { label: 'X', v: 18.4, side: null }, { label: 'ATM', v: 18.0, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: "Rodri–Pedri ikilisi oyunu kontrol eder; Lamine'nin Grimaldo'yu çekmesi Olmo ve Raphinha'ya alan açar. Son 10 maçta yalnızca 1 kez kalesini kapatan Barça, Atlético'ya bir gol verir." },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: "İlk maçta Atlético 10. dakikada öne geçmişti. Pres ya da Giuliano–Cancelo eşleşmesinden erken gol gelirse, 10 lig maçıdır gol atan Atlético puanı Camp Nou'dan çıkarabilir." },
    breakLabel: 'KIRILMA NOKTASI: İLK 15 DAKİKA', breakMin: 15
  }
};

// ---- Scenario 1: Barça — Lamine isolates Grimaldo, Baena doubles, Olmo attacks the full-back/centre-back gap
M.scen.push({
  base: { obl: [.5, .04], llo: [.20, .16], len: [.40, .13], han: [.58, .13], gri: [.78, .17], gsi: [.22, .30], bar: [.42, .28], kok: [.58, .28], bae: [.76, .31], lee: [.40, .43], alv: [.58, .45],
    jga: [.5, .93], eri: [.80, .56], cub: [.62, .68], mar: [.38, .68], can: [.18, .50], rod: [.55, .52], ped: [.42, .46], lam: [.88, .36], olm: [.55, .37], gor: [.12, .24], rap: [.46, .21] },
  moves: [[1.0, 1.8, 'gri', [.85, .29]], [1.0, 1.8, 'bae', [.82, .37]], [1.8, 2.6, 'lam', [.77, .28]], [1.9, 2.7, 'han', [.64, .23]],
    [1.4, 2.6, 'rap', [.38, .10]], [1.4, 2.6, 'len', [.48, .10]], [1.6, 2.8, 'olm', [.71, .13]], [1.8, 2.8, 'kok', [.62, .24]], [3.0, 3.4, 'obl', [.56, .04]]],
  ball: [[0, 'rod'], [0.4, 'rod'], [0.75, 'ped'], [1.0, 'ped'], [1.5, 'lam'], [2.6, 'lam'], [2.9, [.71, .13]], [3.0, 'olm'], [3.2, 'olm'], [3.6, [.54, -.005], { h: .4 }]],
  lines: [[0.2, 1.8, ['llo', 'len', 'han', 'gri'], 'ATLÉTICO SAVUNMA ÇİZGİSİ']],
  zones: [[1.0, 3.0, [.71, .13, 'acc'], .06, .04, 'BOŞLUK']],
  runs: [['lam', 1.8, 2.6, 'drib'], ['olm', 1.6, 2.8, 'run'], ['rap', 1.4, 2.6, 'run']],
  hls: [[1.0, 2.8, 'lam'], [1.0, 2.0, 'gri'], [1.6, 9, 'olm']],
  flashes: [[1.8, 2.7, 'ÇİFT MARKAJ', 'acc', 'GRIMALDO + BAENA → LAMINE'], [3.7, 5.4, 'GOL FIRSATI', 'acc', 'LAMINE → OLMO']],
  cam: [[0, { x: .62, y: .36, dist: 74, el: 54, yaw: 8 }], [1.6, { x: .70, y: .28, dist: 64, el: 50, yaw: 8 }], [2.8, { x: .64, y: .16, dist: 54, el: 46, yaw: 4 }], [8.5, { x: .62, y: .18, dist: 62, el: 48, yaw: 4 }]],
  kicker: "SENARYO 1 · BARÇA'NIN SİLAHI", title: 'LAMINE ÇEKER, OLMO GİRER',
  cap: "Grimaldo formda ama hücuma çıkan bir bek. Lamine'ye Baena da yardıma gelince bek ile stoper arası açılır; cezalı Fermín'in o koşusu bu kez Olmo'da."
});

// ---- Scenario 2: Atlético — Álvarez from the left, Giuliano far post behind Cancelo (replay of 8 Nov, 10')
M.scen.push({
  base: { obl: [.5, .07], llo: [.18, .45], len: [.40, .30], han: [.60, .30], gri: [.88, .54], gsi: [.24, .60], bar: [.40, .50], kok: [.52, .48], bae: [.70, .58], lee: [.50, .66], alv: [.80, .63],
    jga: [.5, .95], eri: [.82, .79], cub: [.60, .84], mar: [.42, .84], can: [.22, .72], rod: [.58, .73], ped: [.44, .69], lam: [.84, .48], olm: [.52, .58], gor: [.20, .50], rap: [.50, .40] },
  moves: [[1.3, 2.4, 'alv', [.85, .79]], [1.3, 2.4, 'eri', [.82, .75]], [1.4, 2.6, 'cub', [.60, .87]], [1.4, 2.6, 'mar', [.49, .89]],
    [1.2, 2.6, 'can', [.33, .82]], [1.3, 2.9, 'gsi', [.37, .885]], [1.4, 2.6, 'lee', [.57, .84]], [1.4, 2.6, 'rod', [.56, .80]], [2.9, 3.3, 'jga', [.45, .95]]],
  ball: [[0, 'kok'], [0.4, 'kok'], [0.8, 'gri'], [1.0, 'gri'], [1.3, 'alv'], [2.4, 'alv'], [2.9, [.37, .885], { h: 2.6 }], [3.05, [.37, .885]], [3.4, [.46, 1.005], { h: .6 }]],
  lines: [[0.2, 1.6, ['can', 'mar', 'cub', 'eri'], 'BARÇA SAVUNMA ÇİZGİSİ']],
  zones: [[0.8, 2.5, [.36, .88, 'danger'], .07, .04, 'ARKA DİREK']],
  runs: [['alv', 1.3, 2.4, 'drib'], ['gsi', 1.3, 2.9, 'run'], ['lee', 1.4, 2.6, 'run']],
  hls: [[1.0, 2.6, 'alv'], [1.3, 9, 'gsi'], [1.2, 2.8, 'can']],
  goldAfter: 1.0,
  flashes: [[1.7, 2.6, 'TOPA BAKIYOR', 'danger', 'CANCELO ARKASINI KAÇIRIYOR'], [3.5, 5.2, 'GOL TEHLİKESİ', 'danger', 'ÁLVAREZ → G. SIMEONE']],
  cam: [[0, { x: .58, y: .66, dist: 74, el: 54, yaw: 6 }], [1.4, { x: .60, y: .76, dist: 64, el: 50, yaw: 4 }], [2.6, { x: .48, y: .84, dist: 54, el: 46, yaw: -4 }], [8.5, { x: .46, y: .84, dist: 62, el: 48, yaw: -4 }]],
  kicker: "SENARYO 2 · ATLÉTICO'NUN KOZU", title: 'SOLDAN ORTA, ARKA DİREK',
  cap: "8 Kasım'daki maçın 10. dakikası: Álvarez soldan ortaladı, Giuliano Simeone arka direkte voleyle attı. Cancelo o eşleşmede zorlandı; Atlético son 10 lig maçının hepsinde gol buldu."
});

// ---- Scenario 3: Atlético press trap on Barça build-up — Barrios jumps Rodri, Álvarez finishes
M.scen.push({
  base: { jga: [.5, .94], cub: [.64, .88], mar: [.36, .88], eri: [.86, .78], can: [.14, .76], rod: [.52, .78], ped: [.38, .70], olm: [.62, .62], lam: [.88, .56], gor: [.12, .56], rap: [.5, .48],
    alv: [.58, .78], lee: [.42, .78], bar: [.50, .67], kok: [.38, .60], gsi: [.18, .67], bae: [.80, .67], llo: [.16, .50], len: [.40, .42], han: [.60, .42], gri: [.86, .52], obl: [.5, .12] },
  moves: [[0.5, 1.4, 'alv', [.60, .85]], [0.5, 1.4, 'lee', [.40, .84]], [0.9, 1.8, 'bar', [.57, .745]], [0.8, 1.6, 'rod', [.47, .775]],
    [0.8, 1.6, 'bae', [.84, .74]], [0.8, 1.6, 'gsi', [.16, .73]], [2.0, 2.6, 'alv', [.55, .86]], [2.0, 2.7, 'cub', [.60, .89]], [2.6, 3.0, 'jga', [.53, .94]]],
  ball: [[0, 'jga'], [0.4, 'jga'], [0.8, 'cub'], [1.5, 'cub'], [1.85, [.55, .755]], [1.9, 'bar'], [2.2, 'bar'], [2.55, 'alv'], [2.8, 'alv'], [3.15, [.45, 1.005], { h: .4 }]],
  zones: [[0.6, 2.2, [.52, .80, 'danger'], .11, .06, 'PRES TUZAĞI']],
  runs: [['alv', 0.5, 1.4, 'run'], ['lee', 0.5, 1.4, 'run'], ['bar', 0.9, 1.8, 'run']],
  hls: [[0.5, 1.6, 'alv'], [0.9, 2.6, 'bar'], [0.8, 2.0, 'rod'], [2.4, 9, 'alv']],
  goldAfter: 1.9,
  flashes: [[1.9, 2.7, 'TOP KAPTIRMA', 'danger', 'BARRIOS ARAYA GİRDİ'], [3.3, 5.0, 'GOL TEHLİKESİ', 'danger', 'BARRIOS → ÁLVAREZ']],
  cam: [[0, { x: .50, y: .78, dist: 68, el: 56, yaw: 0 }], [1.6, { x: .52, y: .80, dist: 58, el: 50, yaw: 2 }], [2.6, { x: .50, y: .88, dist: 52, el: 46, yaw: 0 }], [8.5, { x: .50, y: .86, dist: 60, el: 48, yaw: 0 }]],
  kicker: 'SENARYO 3 · PRES KIRILMASI', title: "RODRI'YE GİDEN PAS",
  cap: "Atlético Elche'yi önde baskıyla hataya zorladı; Lee'nin 7. dakikadaki golü top kaptırmadan geldi. Barça geriden kurarken Rodri'ye giden pas pres tetiği olabilir."
});
