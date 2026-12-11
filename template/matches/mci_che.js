// Manchester City vs Chelsea — Premier League 2026-27, 15. hafta, 12 Dec 2026, 20:30 TSİ (17:30 GMT), Etihad Stadyumu
// Kaynaklar: mancity.com (maç önü: saat, Alonso'nun daha direkt oyunu; Maresca basın toplantısı: "Chelsea'nin momentumu var", "farklı şekillerde oynuyorlar"),
// Sports Mole (form, eksikler, 11'ler, H2H: City son 10 lig maçında 7G 3B; City son 14 maçın 13'ünde gol yedi; Chelsea 6 deplasmanın 4'ünü kaybetti; Caicedo'nun Liverpool'a korner golü),
// SI (11'ler: Dias geri dönüyor, Doku solda, Semenyo sakatlıktan döndü; Chelsea'de Emegha seçeneği), Khel Now (11'ler, Kovačić şüpheli),
// dongqiudi/BBC (Alonso basın toplantısı: Lacroix kadroda, James ve Hato birkaç hafta yok, João Pedro gelecek hafta), Squawka (City %60 / %20 / %20, 4-2-3-1'ler),
// footballwebpages (puan durumu 14. hafta: Arsenal 31, City 27, Chelsea 22), Reuters/TimesLIVE (Brentford 1-1: 88. dk savunma hatası), Opta Analyst (Barça 2-1 City),
// CaughtOffside (City savunma çizgisini yükseltirse arkası; top kazanınca Palmer'a hızlı pas)
// NOT: Resmî 11'ler maçtan 1 saat önce açıklanır; 11'ler 3 basın kaynağının pozisyon bazında çoğunluğudur (City: Dias/Khusanov, Chelsea: Welbeck/Emegha şüpheli).
window.M = {
  theme: {
    acc: '#C6FF3D', danger: '#FFB020',
    h: { code: 'MCI', name: 'MAN CITY', col: '#6CABDD', colD: '#2E6A9E', ink: '#0B1E3A', textCol: '#8CC8F0', stripe: '#FFFFFF', logo: 'mci',
      tok: ['#C4E3F8', '#6CABDD', '#3C7DB3'], tokRim: '#0B1E3A', tagBar: '#6CABDD', run: '#9BD0F5', trail: '#8CC8F0',
      intro: ['#3C7DB3', '#6CABDD'], introText: '#0B1E3A', card: ['#2E6A9E', '#0B1E3A'], glow: '#BFE0F7',
      shirt: '#6CABDD', shirtD: '#3C7DB3', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: '#0B1E3A' },
    a: { code: 'CHE', name: 'CHELSEA', col: '#034694', colD: '#022A5C', ink: '#FFFFFF', textCol: '#5C95FF', stripe: '#FFFFFF', logo: 'che',
      tok: ['#6E9BEA', '#0A4FB0', '#022A5C'], tokRim: '#FFFFFF', tagBar: '#0A4FB0', run: '#7FA8FF', trail: '#5C95FF',
      intro: ['#011E45', '#0A4FB0'], introText: '#FFFFFF', card: ['#0A3A7A', '#061428'], glow: '#9DBDFF',
      shirt: '#0A4FB0', shirtD: '#01224D', trim: '#FFFFFF', numCol: '#FFFFFF', numStroke: null }
  },
  compLogo: 'lig_pl',
  hud: { comp: 'PREMIER LİG · 15. HAFTA' },
  intro: { hSmall: '', hBig: 'MAN CITY', aSmall: '', aBig: 'CHELSEA', strip: 'PREMIER LİG · 15. HAFTA',
    date: '12 ARALIK 2026 · 20:30 TSİ', venue: 'ETİHAD STADYUMU · MANCHESTER' },
  players: {
    don: ['DONNARUMMA', 'h'], nun: ['NUNES', 'h'], dia: ['DIAS', 'h'], gue: ['GUÉHI', 'h'], gva: ['GVARDIOL', 'h'],
    and: ['ANDERSON', 'h'], bou: ['BOUADDI', 'h'], sem: ['SEMENYO', 'h'], enz: ['E. FERNÁNDEZ', 'h'], dok: ['DOKU', 'h'], haa: ['HAALAND', 'h'],
    mar: ['MARTÍNEZ', 'a'], pst: ['PALESTRA', 'a'], ach: ['ACHEAMPONG', 'a'], col: ['COLWILL', 'a'], cha: ['CHAVARRÍA', 'a'],
    lav: ['LAVIA', 'a'], cai: ['CAICEDO', 'a'], net: ['NETO', 'a'], plm: ['PALMER', 'a'], rog: ['ROGERS', 'a'], wel: ['WELBECK', 'a']
  },
  context: { rows: [], chips: [], footer: '', caption: '' },
  lineup: {
    formH: 'MAN CITY · 4-2-3-1', formA: 'CHELSEA · 4-2-3-1',
    kickoff: {
      don: [.5, .95], nun: [.84, .80], dia: [.62, .85], gue: [.38, .85], gva: [.16, .80], and: [.40, .70], bou: [.60, .70],
      sem: [.84, .60], enz: [.5, .62], dok: [.16, .60], haa: [.5, .545],
      mar: [.5, .05], pst: [.16, .20], ach: [.38, .15], col: [.62, .15], cha: [.84, .20], lav: [.40, .30], cai: [.60, .30],
      net: [.16, .40], plm: [.5, .38], rog: [.84, .40], wel: [.5, .455]
    },
    caption: ''
  },
  cards: [],
  scen: [],
  pred: {
    probLabel: 'SQUAWKA TAHMİNİ', probs: [{ label: 'CITY', v: 60, side: 'h' }, { label: 'X', v: 20 }, { label: 'CHELSEA', v: 20, side: 'a' }],
    main: { tag: 'ANA SENARYO', score: '2 – 1', text: '' },
    alt: { tag: 'ALTERNATİF', score: '2 – 2', text: '' },
    breakLabel: '', breakMin: null
  }
};

// ---- Senaryo 1: Blok kayması — City sağda yüklenir, Chelsea'nin 4-4-2 bloğu kayar, çapraz topla Doku solda Palestra ile bire bir
M.scen.push({
  base: { don: [.5, .92], gue: [.38, .64], dia: [.60, .64], nun: [.80, .56], gva: [.40, .54], and: [.56, .54], bou: [.68, .44], enz: [.44, .40], sem: [.90, .36], dok: [.08, .38], haa: [.52, .27],
    mar: [.5, .05], pst: [.22, .22], ach: [.40, .20], col: [.60, .20], cha: [.78, .22], net: [.20, .36], lav: [.42, .36], cai: [.60, .36], rog: [.80, .36], plm: [.46, .46], wel: [.56, .48] },
  moves: [[0.2, 1.2, 'pst', [.36, .22]], [0.2, 1.2, 'ach', [.52, .20]], [0.2, 1.2, 'col', [.68, .20]], [0.2, 1.2, 'cha', [.84, .24]],
    [0.2, 1.2, 'net', [.38, .36]], [0.2, 1.2, 'lav', [.56, .36]], [0.2, 1.2, 'cai', [.70, .38]], [0.2, 1.2, 'rog', [.88, .38]],
    [0.3, 1.2, 'plm', [.58, .46]], [0.3, 1.2, 'wel', [.66, .50]], [0.3, 1.1, 'bou', [.72, .42]], [0.4, 1.2, 'enz', [.56, .34]],
    [1.6, 2.4, 'pst', [.22, .26]], [1.6, 2.4, 'net', [.24, .40]], [1.4, 2.4, 'dok', [.08, .34]], [2.4, 3.1, 'dok', [.16, .20]], [2.4, 3.1, 'pst', [.20, .22]],
    [2.0, 3.0, 'haa', [.44, .14]], [2.0, 3.0, 'ach', [.44, .12]]],
  ball: [[0, 'and'], [0.5, 'bou'], [1.65, 'bou'], [2.35, 'dok', { h: 4 }], [3.1, 'dok'], [3.4, [.40, .14]]],
  bands: [[0, 9, ['pst', 'ach', 'col', 'cha'], 'danger', 'DÖRTLÜ SAVUNMA'], [0, 9, ['net', 'lav', 'cai', 'rog'], 'danger']],
  runs: [['dok', 2.4, 3.1, 'drib'], ['haa', 2.0, 3.0, 'run'], ['enz', 0.4, 1.2, 'run']],
  hls: [[0.4, 1.7, 'bou'], [1.4, 9, 'dok'], [1.6, 9, 'pst']],
  goldAfter: 1.7,
  cam: [[0, { x: .58, y: .40, dist: 86, el: 62, yaw: 0 }], [1.3, { x: .50, y: .36, dist: 96, el: 62, yaw: 0 }], [2.4, { x: .26, y: .30, dist: 72, el: 56, yaw: 0 }], [8.5, { x: .24, y: .24, dist: 68, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 1 · BLOK KAYMASI', title: 'BİR KANADA KAY, DOKU BİRE BİR'
});
// ---- Senaryo 2: Ara bölge — Caicedo Anderson'a prese çıkar, arkasında Enzo Fernández topla buluşur, Haaland stoperleri iter
M.scen.push({
  base: { don: [.5, .92], gue: [.36, .70], dia: [.62, .70], nun: [.84, .62], gva: [.20, .60], and: [.50, .58], bou: [.64, .50], enz: [.48, .42], sem: [.88, .36], dok: [.10, .36], haa: [.50, .26],
    mar: [.5, .05], pst: [.20, .22], ach: [.42, .20], col: [.58, .20], cha: [.80, .22], net: [.18, .40], lav: [.40, .38], cai: [.58, .38], rog: [.82, .40], plm: [.44, .50], wel: [.58, .52] },
  moves: [[0.3, 1.1, 'cai', [.52, .53]], [0.4, 1.2, 'enz', [.58, .40]], [0.5, 1.2, 'lav', [.38, .40]], [0.6, 1.3, 'haa', [.52, .22]],
    [1.3, 2.0, 'enz', [.58, .31]], [1.5, 2.2, 'ach', [.52, .26]], [1.5, 2.2, 'col', [.62, .22]], [1.8, 2.6, 'haa', [.40, .12]]],
  ball: [[0, 'gue'], [0.5, 'and'], [1.1, 'and'], [1.35, 'enz'], [2.1, 'enz'], [2.55, 'haa'], [2.7, 'haa']],
  bands: [[0, 9, ['net', 'lav', 'cai', 'rog'], 'danger', 'ORTA SAHA HATTI'], [0, 9, ['pst', 'ach', 'col', 'cha'], 'w']],
  runs: [['cai', 0.3, 1.1, 'run'], ['enz', 1.3, 2.0, 'drib'], ['haa', 1.8, 2.6, 'run']],
  hls: [[0.3, 1.4, 'cai'], [0.4, 9, 'enz'], [1.8, 9, 'haa']],
  goldAfter: 1.4,
  cam: [[0, { x: .52, y: .48, dist: 80, el: 60, yaw: 0 }], [1.2, { x: .54, y: .44, dist: 80, el: 60, yaw: 0 }], [2.2, { x: .50, y: .28, dist: 70, el: 56, yaw: 0 }], [8.5, { x: .48, y: .24, dist: 68, el: 54, yaw: 0 }]],
  kicker: 'VARYASYON 2 · ARA BÖLGE', title: 'CAICEDO ÇIKAR, ENZO GİRER'
});
// ---- Senaryo 3: Chelsea'nin yolu — geçiş. City top kaybeder, Nunes hücumda; Palmer döner, Rogers sağ bekin arkasına, Welbeck stoperleri bağlar
M.scen.push({
  base: { don: [.5, .90], gue: [.38, .56], dia: [.60, .56], nun: [.82, .44], gva: [.40, .46], and: [.54, .44], bou: [.64, .32], enz: [.42, .28], sem: [.86, .24], dok: [.12, .26], haa: [.50, .18],
    mar: [.5, .04], pst: [.20, .16], ach: [.42, .13], col: [.58, .13], cha: [.80, .18], net: [.20, .32], lav: [.44, .28], cai: [.60, .32], rog: [.84, .32], plm: [.46, .40], wel: [.58, .42] },
  moves: [[0.0, 0.3, 'cai', [.63, .33]], [0.9, 1.7, 'plm', [.50, .52]], [0.8, 2.4, 'rog', [.84, .70]], [0.8, 2.4, 'wel', [.60, .76]], [1.0, 2.4, 'net', [.30, .66]],
    [1.0, 2.5, 'dia', [.62, .72]], [1.0, 2.5, 'gue', [.46, .72]], [1.1, 2.7, 'nun', [.80, .60]], [1.0, 2.2, 'gva', [.46, .56]], [2.6, 3.0, 'don', [.56, .88]]],
  ball: [[0, 'bou'], [0.3, 'cai'], [0.55, 'cai'], [0.95, 'plm'], [1.8, 'plm'], [2.45, 'rog', { h: 2 }], [2.8, 'rog']],
  bands: [[0, 9, ['gue', 'dia', 'nun'], 'w', 'CITY SAVUNMASI']],
  runs: [['rog', 0.8, 2.4, 'run'], ['wel', 0.8, 2.4, 'run'], ['plm', 0.9, 1.7, 'drib'], ['nun', 1.1, 2.7, 'run']],
  hls: [[0, 0.9, 'cai'], [0.6, 2.0, 'plm'], [0.8, 9, 'rog'], [1.0, 9, 'nun']],
  goldAfter: 1.0,
  cam: [[0, { x: .56, y: .40, dist: 78, el: 58, yaw: 0 }], [1.0, { x: .62, y: .52, dist: 82, el: 58, yaw: 0 }], [2.2, { x: .68, y: .66, dist: 70, el: 54, yaw: 0 }], [8.5, { x: .68, y: .70, dist: 68, el: 52, yaw: 0 }]],
  kicker: "VARYASYON 3 · CHELSEA'NİN YOLU", title: "NUNES'İN ARKASI"
});

// ================= v3 reels kurgusu =================
M.reel = {
  speed: .55, teleSlow: 2.2,   // saha içi anlatım yavaş ve anlaşılır (hesap sahibinin isteği, 11.12)
  tag: 'PREMIER LİG · 15. HAFTA · 12 ARALIK 20:30',
  handle: '@demiralpgoals',
  cover: { top: 'PREMIER LİG', sub: '15. HAFTA' },
  table: { kicker: 'PREMIER LİG', head: 'PUAN DURUMU · 14 HAFTA SONRA',
    list: [1, 2, 3, 4, 5, 6, 7],
    rows: [{ pos: 2, side: 'h', name: 'Man City', pts: 27 }, { pos: 7, side: 'a', name: 'Chelsea', pts: 22 }],
    note: "Lider Arsenal 31 puan. Chelsea son iki lig maçını kazandı: Palace 2-1, Liverpool 3-0 (footballwebpages, Sports Mole)." },
  stats: [
    { big: '13/14', kick: 'CITY · SON 14 MAÇ', line: "City tüm kulvarlarda son 14 maçın 13'ünde gol yedi.", src: 'Kaynak: Sports Mole', side: 'h' },
    { big: '7G 3B', kick: "CITY · CHELSEA'YE KARŞI SON 10 LİG MAÇI", line: "City, Chelsea'ye karşı son 10 lig maçında yenilmedi.", src: 'Kaynak: Sports Mole', side: 'h' },
    { big: '4/6', kick: 'CHELSEA · LİG DEPLASMANI', line: "Chelsea bu sezon 6 lig deplasmanının 4'ünü kaybetti.", src: 'Kaynak: Sports Mole', side: 'a' }
  ],
  shape: {
    beats: 32,
    kicker: "OLASI 11'LER", head: '4-2-3-1 KARŞISINDA 4-2-3-1',
    missing: [{ pid: 'pst', lab: 'REECE JAMES YOK', ly: -74, lx: 120 }, { pid: 'wel', lab: 'JOÃO PEDRO YOK', ly: 74, lx: 170 }, { pid: 'bou', lab: 'KOVAČIĆ ŞÜPHELİ', ly: 70, lx: 150 }],
    note: "Resmî 11'ler henüz açıklanmadı; basının çoğunluk tahmini (Sports Mole, SI, Khel Now). Şüpheli: City'de Dias/Khusanov, Chelsea'de Welbeck/Emegha.",
    // maç içi tahmini yerleşim: City topla üçlü kurar (Gvardiol içeri, Nunes stoper hattında), kanatlar çizgide; Chelsea 4-4-2 orta blok, Palmer Welbeck'in yanında
    inGame: {
      at: (11 * 60 / 124), kicker: 'MAÇ İÇİ YERLEŞİM', head: 'CITY TOPLA, CHELSEA BLOKTA', camY: .46, dist: 124, el: 56,
      pos: {
        don: [.5, .90], gue: [.36, .64], dia: [.60, .64], nun: [.80, .60], gva: [.42, .52], and: [.56, .54],
        bou: [.64, .40], enz: [.40, .40], dok: [.06, .34], sem: [.94, .34], haa: [.50, .27],
        mar: [.5, .05], pst: [.22, .21], ach: [.40, .19], col: [.60, .19], cha: [.78, .21],
        net: [.20, .34], lav: [.42, .33], cai: [.60, .33], rog: [.80, .34], plm: [.46, .46], wel: [.56, .48]
      },
      bands: [[['gue', 'dia', 'nun'], 'w', 'ÜÇLÜ KURULUM'], [['pst', 'ach', 'col', 'cha'], 'danger', '4-4-2 ORTA BLOK'], [['net', 'lav', 'cai', 'rog'], 'danger']],
      measure: { a: ['pst', 'ach', 'col', 'cha'], h: ['gue', 'dia', 'nun'], x: .97, lab: 'SAVUNMALAR ARASI {m} M', lx: -150, ly: -250 },
      draw: [
        { k: 'arrow', a: [.16, .78], b: [.40, .54], c: 'acc', at: .6, d: .3, lab: 'BEK İÇERİ', lx: -40, ly: 70 },
        { k: 'arrow', a: [.16, .58], b: [.07, .36], c: 'acc', at: 1.0, d: .3, lab: 'ÇİZGİDE', lx: 60, ly: 40 }
      ]
    }
  },
  verdictHead: 'CITY KAZANIR',
  altShort: "City son 14 maçın 13'ünde gol yedi; Chelsea geçişte Palmer ile skoru bulursa maç 2-2 biter."
};
Object.assign(M.scen[0], { side: 'h', kicker2: 'MAN CITY', head: 'BİR KANADA KAY, DOKU BİRE BİR', result: 'BİRE BİR',
  freeze: { at: 1.3, lead: 0, beats: 8, pad: 4, focus: ['bou', 'dok', 'pst', 'cai'],
    note: "Chelsea'nin 4-4-2 bloğu topun olduğu kanada kayıyor. Reece James yok; genç Palestra, Doku ile yalnız kalıyor.",
    draw: [
      { k: 'arrow', a: [.42, .30], b: [.60, .30], c: 'w', at: 0, d: .4, lab: 'BLOK KAYIYOR', ly: -70 },
      { k: 'zone', pts: [[.02, .26], [.26, .26], [.26, .46], [.02, .46]], c: 'acc', at: .5, d: .35, lab: 'BOŞ KANAT', lx: 130, ly: 120 },
      { k: 'arrow', a: 'bou', b: [.08, .36], c: 'acc', bend: .15, at: 1.0, d: .45, dash: true, lab: 'ÇAPRAZ TOP', lx: 150, ly: -70 }
    ] } });
Object.assign(M.scen[1], { side: 'h', kicker2: 'MAN CITY', head: 'CAICEDO ÇIKAR, ENZO GİRER', result: 'BOŞ ADAM',
  freeze: { at: 1.15, lead: 0, beats: 8, pad: 6, focus: ['cai', 'and', 'enz', 'haa'],
    note: "Caicedo, Liverpool'a karşı 16 savunma katkısı yaptı (Sports Mole). Prese çıktığında arkası boşalıyor.",
    draw: [
      { k: 'arrow', a: [.58, .40], b: 'cai', c: 'w', at: 0, d: .35, lab: 'PRESE ÇIKAR', lx: 230, ly: 30 },
      { k: 'circle', a: [.58, .40], r: 6, c: 'acc', at: .5, d: .35, lab: 'ARA BÖLGE', lx: -190, ly: -90 },
      { k: 'arrow', a: 'and', b: 'enz', c: 'acc', bend: .1, at: .95, d: .35, dash: true },
      { k: 'arrow', a: 'haa', b: [.52, .18], c: 'w', at: 1.3, d: .3, lab: 'STOPERLERİ İTER', lx: -200, ly: 60 }
    ] } });
Object.assign(M.scen[2], { side: 'a', kicker2: 'CHELSEA', head: "NUNES'İN ARKASI", result: 'TEHLİKE',
  freeze: { at: 1.0, lead: 0, beats: 8, pad: 5, focus: ['cai', 'plm', 'rog', 'nun'],
    note: "City son 14 maçın 13'ünde gol yedi (Sports Mole). Çizgi yüksekken top kaybı = açık arka alan.",
    draw: [
      { k: 'circle', a: [.82, .66], r: 9, c: 'danger', at: 0, d: .35, lab: "NUNES'İN ARKASI", lx: -190, ly: 130 },
      { k: 'arrow', a: 'rog', b: [.84, .68], c: 'danger', bend: .05, at: .5, d: .4 },
      { k: 'arrow', a: 'wel', b: [.60, .74], c: 'w', bend: -.05, at: 1.0, d: .35, lab: 'STOPERİ BAĞLAR', lx: -170, ly: 40 }
    ] } });

// ---- Seslendirme (v3 sahne adları; görünen{okunan}; isimlerin okunuşu ../voice/lexicon.json)
M.voMood = {};
M.vo = {
  cover: "Premier Lig'de dev maç: Maresca, eski takımı Chelsea'yi ağırlıyor.",
  table: "City yirmi yedi puanla ikinci, Chelsea yirmi iki puanla yedinci. Lider Arsenal dört puan önde.",
  stat1: "Ama City son on dört maçın on üçünde gol yedi.",
  stat2: "Yine de Chelsea'ye karşı son on lig maçında hiç yenilmedi.",
  stat3: "Chelsea ise bu sezon altı deplasmanın dördünü kaybetti.",
  shape: "Kâğıt üstünde iki takım da dört iki üç bir. Chelsea'de Reece James ve João Pedro yok. Ama topla oyunda City üçlü kurar: Gvardiol içeri girer, Doku ve Semenyo çizgiye açılır. Chelsea ise dört dört ikilik orta bloka çekilir.",
  s1: "Birinci yol blok kayması. City sağ tarafa yüklenir, Chelsea'nin bütün bloğu o kanada kayar. Karşı kanat boşalır: tek bir çapraz topla Doku, genç Palestra ile bire bir kalır.",
  s2: "İkinci yol ara bölge. Caicedo prese çıkıp Anderson'a gittiğinde arkasında boşluk açılır. Enzo Fernández tam orada topla buluşur, Haaland da stoperleri geriye iter.",
  s3: "Chelsea'nin yolu ise geçiş. City topu kaybettiğinde Nunes hücumda kalır. Palmer hemen döner, Rogers sağ bekin arkasına koşar ve City geriye koşmak zorunda kalır.",
  verdict: "Benim tahminim iki bir City. Ama City yine gol yerse ve Palmer geçişi bulursa, maç iki ikiye gider.",
  cta: "Sen ne diyorsun? Skorunu yorumlara yaz!"
};
