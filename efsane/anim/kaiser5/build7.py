"""Kaiser — MEĞER format v1. Hesap sahibinin tek parça kaydından (REC) çizgi kurgu.
Kullanım (kaiser5/ içinde): REC=../kaiser3/rec4/kayit4.m4a python3 build5.py
Çıktı: tl.json (render.js için) + mix.wav (giriş sesi dahil, 0'dan başlar)
Kurallar: efsane/FORMAT.md — aralar 0,25 sn, espri sonrası 0,6 sn, en çok %5 hız, toplam ≤ 120 sn."""
import json, difflib, os, subprocess, numpy as np, soundfile as sf
SR = 44100
REC = os.environ.get('REC', '../kaiser3/rec4/kayit4.m4a')
GAP, COMIC_GAP, STING, VO0, TITLE, OUTRO = .2, .5, 2.0, 1.5, 0, 2.6
TARGET = 119.6
COMIC = {'yok', 'oynamadı', 'oynamadın', 'bay', 'yak', 'kırmızı', 'adamlık', 'geç', 'no', 'mis', 'şokta', 'an', 'oyuncak'}
# (ad, ilk kelimeler — kaydın ASR yazımıyla, sonra duraklama, altyazı)
SC = [
 ('kq', 'kayser deyince', .25, 'Kaiser deyince aklına ne geliyor?'),
 ('klaut', 'kayser sülaten', .3, 'Kaiserslautern mi? Kuntz? Klose? Ballack?'),
 ('beck', 'bakan be', .3, 'Beckenbauer mi? Der Kaiser. Tamam. Onu da geç.'),
 ('bira', 'birer aferin', .3, 'Bira mı? Aferin. Güzel. Ona sonra döneceğiz.'),
 ('k5a', 'ama bir kayser', .3, 'Ama bir Kaiser daha var.'),
 ('k5b', '10 yıldan', .3, 'On yıldan fazla profesyonel futbolcu. Ve tek bir maç bile oynamadı.'),
 ('kulup', 'boto fogo', .3, 'Botafogo, Flamengo, Fluminense, Vasco. Forma var, fotoğraf var. Ama maç yok.'),
 ('lakap', 'laka bu', .4, 'Lakabı bile tartışmalı. Ama beyefendinin umurunda değil ki. Kendisi: "Beckenbauer\'e benziyordum." Arkadaşı: "Yok, Kaiser birasının şişesine benziyordu" diyor. Her kafadan bir ses.'),
 ('sakat', 'taktik basit', .25, 'Taktik basit. İmzayı at, ilk antrenmanda arka adaleyi tut. "Ah!" Hop, sakatlandım. Haftalarca kadroda yok.'),
 ('disci', 'doktor şüphelenirse', .5, 'Doktor şüphelenirse cebinde bir dişçi var. Al sana: "Dişte iltihap." Dişi yüzünden oynayamayan forvet. Tıp tarihine geçmeli. Tabipler Birliği şokta şu an.'),
 ('telefon', 'bir de telefonu', .25, 'Bir de telefonu var. Takoz gibi. Soyunma odasında bağıra bağıra İngilizce pazarlık yapıyor. Ama amcamın telefonu oyuncak.'),
 ('doktor', 'üstelik kulbün', .5, 'Üstelik kulübün doktoru gerçekten İngilizce biliyor.'),
 ('sictin', 'şimdi sıçtın', .6, 'Şimdi sıçtın Kaiser. Doktor yakaladı. Hadi bay bay.'),
 ('fransa', 'fransaya gidiyor', .25, 'Fransa\'ya gidiyor. Ajaccio\'da tanıtım günü. Kaiser armayı öpüyor ve topları tek tek tribüne şutluyor.'),
 ('top', 'eee ne', .3, 'Eee, ne oldu? Antrenman yapacak top kalmadı.'),
 ('korsika', 'yıllar sonra arkadaşı', .25, 'Yıllar sonra arkadaşı itiraf ediyor: "Adam Korsika\'ya hiç gitmedi ki. Sizin dünyadan haberiniz yok." Fotoğraflar Rio\'da çekilmiş.'),
 ('kart', 'lisans kartı', .6, 'Lisans kartı da sahte. Hadi buyur buradan yak.'),
 ('bangu', 'bangudayız takım', .25, 'Bangu\'dayız. Takım iki sıfır geride. Patron emrediyor: "Kaiser, gir oyuna!"'),
 ('isinma', 'kayser ısınıyor', .2, 'Kaiser ısınıyor, giriyor...'),
 ('dalis', 've direkt', .2, 'Ve direkt tribüne dalıyor. Taraftarla kavga.'),
 ('kirmizi', 'direkt kırmızı', .6, 'Direkt kırmızı.'),
 ('af', 'patronu açıklama', .6, 'Patrona açıklama yapıyor: "Başkanım, size hırsız dediler, dayanamadım." Patronun gözleri doluyor. Hemen yeni sözleşme. İşte feraset. İşte fazilet. İşte adam gibi adamlık.'),
 ('belgesel', 'yıllar sonra hayatı', .25, 'Yıllar sonra hayatı belgesel oldu: "Futbol oynamamış en büyük futbolcu."'),
 ('son', 'adam belgeseldi', .5, 'Adam belgeselde bile oynamıyor.'),
 ('antrenor', 'carlos henrique', .25, 'Carlos Henrique Raposo artık Rio\'da bir spor salonunda antrenör.'),
 ('alo', 'rioya yolu', 0, 'Rio\'ya yolu düşen alo desin.'),
]
ORDER = ['k5b', 'msting', 'kq', 'klaut', 'beck', 'bira', 'k5a', 'kulup', 'lakap', 'sakat', 'disci', 'telefon', 'doktor', 'sictin', 'fransa', 'top', 'korsika', 'kart',
         'bangu', 'isinma', 'dalis', 'kirmizi', 'af', 'belgesel', 'son', 'antrenor', 'alo']
MSTING = 1.0
RUMOR = ['fransa', 'top', 'bangu', 'isinma', 'dalis', 'kirmizi', 'af']
# çizgi sahneler: parçalar [fonksiyon, başlangıç kelimesi|0, seçenek], kamera [kelime|oran, zoom, x, y, sarsıntı], damgalar
CART = {
 'kq': dict(parts=[['kq', 0]], cam=[[0, 1, .5, .45, 0], [.6, 1.12, .5, .42, 0]]),
 'klaut': dict(parts=[['klaut', 0]], cam=[[0, 1, .5, .5, 0], ['no', 1.1, .5, .62, 1]]),
 'beck': dict(parts=[['beck', 0]], cam=[[0, 1, .5, .5, 0], ['der', 1.25, .5, .38, 0], ['geç', 1, .5, .55, 1]]),
 'bira': dict(parts=[['bira', 0]], cam=[[0, 1, .5, .5, 0], ['aferin', 1.15, .45, .45, 1], ['sonra', 1, .55, .55, 0]]),
 'k5': dict(parts=[['hook1', 0], ['hook2', 'tek']], cam=[[0, 1, .5, .5, 0], ['profesyonel', 1.1, .5, .45, 0], ['oynamadı', 1.2, .5, .5, 1]]),
 'kulup': dict(parts=[['title', 0], ['s1', -1.1]], cam=[[0, 1, .5, .5, 0], ['maç', 1.15, .45, .6, 1], ['adam', 1.05, .6, .72, 0]]),
 'lakap': dict(parts=[['lakap', 0]], cam=[[0, 1, .5, .5, 0], ['kendisi', 1.2, .3, .55, 0], ['arkadaşı', 1.2, .72, .55, 0], ['her', 1, .5, .5, 1]]),
 'sakat': dict(parts=[['s2', 0, {'dmul': 1.28}], ['s2', 'ah', {'off': .78, 'noWhip': 1}], ['s3', 'haftalarca']],
               cam=[[0, 1, .5, .5, 0], ['ah', 1.2, .6, .5, 1], ['haftalarca', 1, .5, .5, 0]]),
 'disci': dict(parts=[['s4', 0], ['s5', 'dişi']], cam=[[0, 1, .5, .5, 0], ['dişte', 1.2, .5, .68, 1], ['dişi', 1, .5, .5, 0], ['tabipler', 1.15, .5, .5, 1]]),
 'telefon': dict(parts=[['s6', 0], ['s7', 'soyun'], ['s8', 'ama']], cam=[[0, 1, .5, .5, 0], ['takoz', 1.15, .5, .5, 1], ['ama', 1, .5, .45, 0], ['oyuncak', 1.12, .5, .45, 1]]),
 'doktor': dict(parts=[['doktor', 0]], cam=[[0, 1, .5, .5, 0], ['ingilizce', 1.3, .4, .35, 1]]),
 'sictin': dict(parts=[['sictin', 0]], cam=[[0, 1, .5, .5, 1], ['bay', 1.2, .5, .4, 1]], stamps=[['BAY BAY', 540, 330, 170, 'red', 'bay', -.12]]),
 'fransa': dict(parts=[['s10', 0], ['s11', 'kayser']], cam=[[0, 1, .5, .5, 0], ['armayı', 1.2, .35, .55, 0], ['topları', 1, .5, .5, 0]]),
 'top': dict(parts=[['s12', 0]], cam=[[0, 1, .5, .5, 0], ['kalmadı', 1.25, .5, .5, 1]]),
 'korsika': dict(parts=[['s13', 0], ['s14', 'fotoğraflar']], cam=[[0, 1, .5, .5, 0], ['adam', 1.2, .5, .72, 0], ['fotoğraflar', 1, .5, .5, 1]]),
 'kart': dict(parts=[['kart', 0]], cam=[[0, 1, .5, .5, 0], ['sahte', 1.15, .5, .6, 1], ['yak', 1.08, .5, .5, 0]]),
 'bangu': dict(parts=[['s15', 0]], cam=[[0, 1, .5, .5, 0], ['gir', 1.2, .55, .4, 1]]),
 'isinma': dict(parts=[['s16', 0, {'dmul': 2.4}]], cam=[[0, 1, .5, .5, 0], [.6, 1.1, .5, .55, 0]]),
 'dalis': dict(parts=[['s16', 0, {'dmul': 2.2, 'off': .55}]], cam=[[0, 1, .5, .5, 1], ['kavga', 1.2, .5, .35, 1]]),
 'kirmizi': dict(parts=[['s17', 0]], cam=[[0, 1, .5, .5, 1]]),
 'af': dict(parts=[['s18', 0], ['s19', 'patronun']], cam=[[0, 1, .5, .5, 0], ['başkanım', 1.2, .6, .3, 0], ['patronun', 1, .5, .5, 0], ['hemen', 1.1, .6, .5, 1]],
            stamps=[['FERASET', 300, 640, 100, 'blu', 'ferahset', -.1], ['FAZİLET', 780, 820, 100, 'grn', 'fazilet', .08], ['ADAM GİBİ ADAMLIK', 540, 1010, 84, 'red', 'adam', -.06]]),
 'belgesel': dict(parts=[['s20', 0]], cam=[[0, 1, .5, .5, 0], ['futbol', 1.15, .5, .5, 0]]),
 'son': dict(parts=[['s21', 0]], cam=[[0, 1, .5, .5, 0], ['oynamıyor', 1.15, .5, .6, 1]]),
 'antrenor': dict(parts=[['gym', 0]], cam=[[0, 1, .5, .5, 0], ['antrenör', 1.12, .5, .55, 1]]),
 'alo': dict(parts=[['alo', 0]], cam=[[0, 1, .5, .5, 0], ['alo', 1.15, .5, .45, 1]]),
}

# SPRITE (kullanıcının çizdirdiği karakterler) — varsayılan
SPR = '../carlos-kaiser/sprites2/'
SPRITES = ['k_proud','k_run','k_hurt','k_physio','k_phone','k_sweat','k_kick','k_kiss','k_warm','k_leap','k_shock','k_shrug','r_proud','r_kiss','r_kick','r_shrug',
           'b_proud','b_warm','b_leap','b_shock','old_bench','old_phone','old_wave','old_carpet','old_bored','old_thumb','c_sweat','c_shock','c_wink','c_laugh','fans','leap_fence']
OLD = ['patron_angry','patron_cry','patron_contract','doctor','dentist','referee','beck','trio']
BGS = ['bg_pitch','bg_locker','bg_dentist','bg_corsica','bg_bangu','bg_gym','bg_carpet','bg_brawl']
CART = {
 'k5b': dict(parts=[['z4hook', 0]], cam=[[0, 1, .5, .45, 0], ['oynamadı', 1.04, .5, .5, 1]]),
 'kq': dict(parts=[['kq', 0]], cam=[[0, 1, .5, .45, 0], [.6, 1.1, .5, .42, 0]]),
 'klaut': dict(parts=[['z4klaut', 0]], cam=[[0, 1, .5, .5, 0], ['no', 1.06, .5, .5, 1]]),
 'beck': dict(parts=[['z4beck', 0]], cam=[[0, 1, .5, .5, 0], ['der', 1.12, .5, .42, 0], ['geç', 1, .5, .5, 1]]),
 'bira': dict(parts=[['bira', 0]], cam=[[0, 1, .5, .5, 0], ['aferin', 1.12, .45, .45, 1], ['sonra', 1, .55, .55, 0]]),
 'k5a': dict(parts=[['z4reveal', 0]], cam=[[0, 1, .5, .45, 1]]),
 'kulup': dict(parts=[['z4title', 0], ['z4kulup', -1.5]], cam=[[0, 1, .5, .5, 0], ['maç', 1.05, .5, .5, 1]]),
 'lakap': dict(parts=[['z4lakap', 0]], cam=[[0, 1, .5, .5, 0], ['kendisi', 1.12, .3, .52, 0], ['arkadaşı', 1.12, .72, .52, 0], ['her', 1, .5, .5, 1]]),
 'sakat': dict(parts=[['z4sakat', 0]], cam=[[0, 1, .5, .5, 0], ['ah', 1.15, .55, .45, 1], ['haftalarca', 1, .5, .5, 0]]),
 'disci': dict(parts=[['z4disci', 0]], cam=[[0, 1, .5, .5, 0], ['dişte', 1.12, .65, .42, 1], ['dişi', 1, .5, .5, 0], ['tabipler', 1.08, .6, .5, 1]]),
 'telefon': dict(parts=[['z4tel', 0]], cam=[[0, 1, .5, .5, 0], ['takoz', 1.12, .5, .45, 1], ['ama', 1, .5, .5, 0], ['oyuncak', 1.1, .5, .45, 1]]),
 'doktor': dict(parts=[['z4doktor', 0]], cam=[[0, 1, .5, .5, 0], ['ingilizce', 1.15, .35, .4, 1]]),
 'sictin': dict(parts=[['z4sictin', 0]], cam=[[0, 1, .5, .48, 1], ['bay', 1.08, .5, .45, 1]], stamps=[['BAY BAY', 540, 330, 170, 'red', 'bay', -.12]]),
 'fransa': dict(parts=[['z4fransa', 0]], cam=[[0, 1, .5, .5, 0], ['armayı', 1.12, .5, .45, 0], ['topları', 1, .5, .5, 0]]),
 'top': dict(parts=[['z4top', 0]], cam=[[0, 1, .5, .5, 0], ['kalmadı', 1.15, .5, .42, 1]]),
 'korsika': dict(parts=[['z4korsika', 0]], cam=[[0, 1, .5, .5, 0], ['adam', 1.08, .5, .45, 0], ['fotoğraflar', 1, .5, .5, 1]]),
 'kart': dict(parts=[['z4kart', 0]], cam=[[0, 1, .5, .45, 0], ['sahte', 1.1, .5, .5, 1], ['yak', 1.04, .5, .45, 0]]),
 'bangu': dict(parts=[['z4bangu', 0]], cam=[[0, 1, .5, .5, 0], ['gir', 1.12, .45, .45, 1]]),
 'isinma': dict(parts=[['z4isinma', 0]], cam=[[0, 1, .5, .5, 0], [.6, 1.08, .5, .45, 0]]),
 'dalis': dict(parts=[['z4dalis', 0]], cam=[[0, 1, .5, .5, 1]]),
 'kirmizi': dict(parts=[['z4kirmizi', 0]], cam=[[0, 1.04, .5, .45, 1]]),
 'af': dict(parts=[['z4af', 0]], cam=[[0, 1, .5, .5, 0], ['başkanım', 1.1, .6, .35, 0], ['patronun', 1, .5, .5, 0], ['hemen', 1.06, .5, .5, 1]],
            stamps=[['FERASET', 270, 1060, 96, 'blu', 'ferahset', -.1], ['FAZİLET', 810, 1000, 96, 'grn', 'fazilet', .08], ['ADAM GİBİ ADAMLIK', 540, 1200, 80, 'red', 'adam', -.06]]),
 'belgesel': dict(parts=[['z4belgesel', 0]], cam=[[0, 1, .5, .5, 0], ['futbol', 1.08, .5, .42, 0]]),
 'son': dict(parts=[['z4son', 0]], cam=[[0, 1, .5, .5, 0], ['oynamıyor', 1.1, .5, .5, 1]]),
 'antrenor': dict(parts=[['z4gym', 0]], cam=[[0, 1, .5, .5, 0], ['antrenör', 1.08, .5, .45, 1]]),
 'alo': dict(parts=[['z4alo', 0]], cam=[[0, 1, .5, .5, 0], ['alo', 1.1, .5, .42, 1]]),
}

def load(p):
    x, sr = sf.read(p, dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    n = int(round(len(x) * SR / sr))
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
def env(x, win=0.02):
    k = int(win * SR); return np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same'))
def norm(w): return ''.join(ch for ch in w.lower() if ch.isalnum())
TR = str.maketrans('çğıöşüâî', 'cgiosuai')
def an(w): return norm(w).translate(TR)
def same(a, b): return difflib.SequenceMatcher(None, an(a), an(b)).ratio()

# 1) ASR (orijinal hızda, önbellekli)
if not os.path.exists('asr_rec.json'):
    from faster_whisper import WhisperModel
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', REC, '-ac', '1', '-ar', '16000', 'rec16.wav'], check=True)
    y16, _ = sf.read('rec16.wav', dtype='float32')
    sg, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(y16, language='tr', word_timestamps=True, beam_size=3)
    json.dump([(w.word.strip(), w.start, w.end) for s in sg for w in s.words], open('asr_rec.json', 'w'), ensure_ascii=False)
WS0 = json.load(open('asr_rec.json'))

def build_audio(tempo):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', REC, '-ac', '1', '-ar', str(SR), '-af',
                    f'highpass=f=70,atempo={tempo}', 'rec.wav'], check=True)
    x = load('rec.wav'); x = x / (np.abs(x).max() + 1e-9) * .9; ws = [[w, s / tempo, e / tempo] for w, s, e in WS0]
    # 2) sessizlikleri kısalt (espri sonrası daha uzun) + kelime zamanlarını eşle
    e = env(x); q = e < max(.004, e.max() * .03); runs = []; i = 0; n = len(q)
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            runs.append((i, j)); i = j
        else: i += 1
    keep = []; bp_old = [0.0]; bp_new = [0.0]; pos = 0; out = 0
    for a, b in runs:
        L = (b - a) / SR
        prev = [w for w in ws if w[2] <= a / SR + .05]
        cap = COMIC_GAP if prev and norm(prev[-1][0]) in COMIC else GAP
        if L <= cap or a == 0: continue
        cut_a = a + int(cap / 2 * SR); cut_b = b - int(cap / 2 * SR)
        keep.append(x[pos:cut_a]); out += cut_a - pos; pos = cut_b
        bp_old += [cut_a / SR, cut_b / SR]; bp_new += [out / SR, out / SR]
    keep.append(x[pos:]); out += len(x) - pos; bp_old.append(len(x) / SR); bp_new.append(out / SR)
    y = np.concatenate(keep); mp = lambda t: float(np.interp(t, bp_old, bp_new))
    return y, [[w, mp(s), mp(e)] for w, s, e in ws]

def find(ws, first, lo):
    out = []
    for i in range(lo, len(ws)):
        sc = same(' '.join(first), ' '.join(w for w, _, _ in ws[i:i + len(first)]))
        if sc >= .7: out.append((i, sc))
    return out

def assemble(tempo):
    x, ws = build_audio(tempo)
    spoken = [s for s in SC if s[1]]; starts = []; lo = 0
    for k, s in enumerate(spoken):
        c = find(ws, s[1].split(), lo)
        if not c: raise SystemExit(f'BULUNAMADI: {s[0]} ({s[1]})')
        i = max([cc for cc in c if cc[0] <= c[0][0] + 3], key=lambda cc: cc[1])[0]
        if k + 1 < len(spoken):
            nx = find(ws, spoken[k + 1][1].split(), i + 1)
            if nx:
                again = [j for j, sc in c if j < nx[0][0] and sc >= .92]
                if again and again[-1] != i: print('TEKRAR OKUMA:', s[0]); i = again[-1]
        starts.append(i); lo = i + 1
    def cut(i):
        a = ws[i - 1][2] if i > 0 else max(0, ws[i][1] - .2); b = ws[i][1]
        ia, ib = int(a * SR), max(int(a * SR) + 1, int(b * SR)); e = env(x)[ia:ib]
        return (ia + int(np.argmin(e))) / SR if len(e) else (a + b) / 2
    cuts = [cut(i) for i in starts] + [min(len(x) / SR, ws[-1][2] + .25)]
    pieces, pwords = {}, {}
    for s, a, b in zip(spoken, cuts, cuts[1:]):
        seg = x[int(a * SR):int(b * SR)]; e = env(seg); idx = np.where(e > max(.012, e.max() * .04))[0]
        a2 = idx[0] - int(.03 * SR) if len(idx) else 0; a2 = max(0, a2); b2 = min(len(seg), (idx[-1] + int(.08 * SR)) if len(idx) else len(seg))
        pieces[s[0]] = seg[a2:b2]; pwords[s[0]] = [(w, st - a - a2 / SR) for w, st, en in ws if a <= st < b]
        if s[0] == 'kulup':
            mis = [t_ for w, t_ in pwords['kulup'] if norm(w) == 'mis']
            if mis:
                cut = int((mis[0] - .06) * SR); y = pieces['kulup'][:cut]; e_ = env(y); idx_ = np.where(e_ > max(.012, e_.max() * .04))[0]
                pieces['kulup'] = y[:min(len(y), idx_[-1] + int(.12 * SR))] if len(idx_) else y
                pwords['kulup'] = [(w, t_) for w, t_ in pwords['kulup'] if t_ < mis[0] - .06]
    # zaman çizelgesi (ORDER: kanca → kısa imza → giriş → hikâye)
    PA = {s[0]: s[2] for s in SC}
    t = .2; seg_t = {}; scenes = {}
    for name in ORDER:
        if name == 'msting': scenes['msting'] = [t, t + MSTING]; t += MSTING + .1; continue
        seg_t[name] = [t, t + len(pieces[name]) / SR]
        scenes[name] = [max(0, t - .05), None]
        t = seg_t[name][1] + PA[name] * .8
    o0 = seg_t['alo'][1] + .25; total = o0 + OUTRO
    for a, b_ in zip(ORDER, ORDER[1:]):
        if scenes[a][1] is None: scenes[a][1] = scenes[b_][0]
    scenes['k5b'][0] = 0.0; scenes['alo'][1] = total
    return x, pieces, pwords, seg_t, scenes, total, o0

tempo = 1.0
while True:
    x, pieces, pwords, seg_t, scenes, total, o0 = assemble(tempo)
    print(f'hız {tempo:.2f} → toplam {total:.1f} sn')
    if total <= TARGET or tempo >= 1.05: break
    tempo = round(tempo + .01, 2)
scenes = {k: [round(v[0], 3), round(v[1], 3)] for k, v in scenes.items()}

# ---- SFX + müzik ----
src = open('../carlos-kaiser/build.py', encoding='utf8').read()
exec(src[src.index('# ---------- SFX ----------'):src.index('sfx = []')])
sfx = []
def at(n, f, fn): a, b = scenes[n]; sfx.append((a + f * (b - a), fn))
def after(n, d, fn): sfx.append((seg_t[n][1] + d, fn))
def wabs(n, key):
    for w, t_ in pwords.get(n, []):
        if an(w).startswith(an(key)[:4]): return seg_t[n][0] + t_
    return None
def atw(n, key, fn, fb=.5):
    t0 = wabs(n, key); sfx.append((t0 if t0 is not None else scenes[n][0] + fb * (scenes[n][1] - scenes[n][0]), fn))
# giriş sesi (marka)
def sting_audio():
    y = np.zeros(int(2.0 * SR)); r = np.random.default_rng(1)
    def put(t0, s): i = int(t0 * SR); y[i:i + len(s)] += s[:len(y) - i]
    tt = T(.9); put(0, np.sin(2 * np.pi * np.cumsum(300 + 500 * tt) / SR) * .06 * np.sin(np.pi * tt / .9))
    nn = r.normal(0, 1, int(.5 * SR)); ee = np.sin(np.linspace(0, np.pi, len(nn))) ** 2; put(.8, (np.diff(np.concatenate([[0], nn])) * .5 + nn * .2) * ee * .35)
    tt = T(.15); put(1.28, np.sin(2 * np.pi * (500 + 1600 * np.exp(-tt * 35)) * tt) * np.exp(-tt * 25) * .6)
    put(1.6, din()); return y
def din():
    tt = T(.45); return (np.sin(2 * np.pi * 1568 * tt) + .5 * np.sin(2 * np.pi * 2352 * tt) + .3 * np.sin(2 * np.pi * 3136 * tt)) * np.exp(-tt * 6) * .35
sa = sting_audio()[int(.75 * SR):]; sfx.append((scenes['msting'][0] - .25, sa))
at('kq', .05, pop)
for k in ('kuntz', 'klöze', 'balak'): atw('klaut', k, whoosh)
atw('klaut', 'no', buzz, .85)
atw('beck', 'der', lambda: ding(1319)); atw('beck', 'geç', buzz, .85)
atw('bira', 'aferin', lambda: ding(1760)); atw('bira', 'sonra', pop, .7)
atw('k5b', 'oynamadı', thud, .8); sfx.append((scenes['k5a'][0] + .02, scratch()))
sfx.append((scenes['kulup'][0], whoosh())); sfx.append((scenes['kulup'][0] + .25, pop())); atw('kulup', 'fotoğraf', shutter)
atw('kulup', 'forma', lambda: ding(1568)); atw('kulup', 'fotoğraf', lambda: ding(1760)); atw('kulup', 'maç', buzz, .6)
atw('lakap', 'kendisi', pop); atw('lakap', 'arkadaşı', pop); after('lakap', .05, rimshot)
atw('sakat', 'ah', boing); atw('sakat', 'haftalarca', thud)
atw('disci', 'dişte', pop); after('disci', .05, scratch)
atw('telefon', 'takoz', thud); sfx.append((scenes['telefon'][0] + .6, ring(1.2))); atw('telefon', 'oyuncak', thud, .85)
after('doktor', .05, scratch); atw('sictin', 'bay', thud, .7)
at('fransa', .02, whoosh); d_ = scenes['fransa'][1] - scenes['fransa'][0]
for i in range(6): sfx.append((scenes['fransa'][0] + d_ * (.6 + i * .06), kick))
atw('top', 'kalmadı', boing, .7); at('korsika', .15, shutter); atw('korsika', 'fotoğraflar', thud)
atw('kart', 'sahte', thud, .35); after('kart', .05, lambda: crowd(1.4, True))
at('bangu', .05, lambda: crowd(1.6, False)); at('isinma', .1, lambda: crowd(1.4, False))
at('dalis', .05, whoosh); atw('dalis', 'taraftarla', lambda: crowd(1.4, True)); atw('dalis', 'taraftarla', thud); atw('dalis', 'kavga', thud)
at('kirmizi', .0, whistle); at('kirmizi', .06, thud)
for k in ('ferahset', 'fazilet', 'adam'): atw('af', k, lambda: ding(1568))
at('belgesel', .08, clap); atw('son', 'oynamıyor', thud, .7)
at('antrenor', .1, whistle); sfx.append((scenes['alo'][0] + .3, ring(1.0)))
sfx.append((o0 + .45, din()))

N = int(total * SR) + SR
V = np.zeros(N, np.float32); F = np.zeros(N, np.float32)
for name, (a, b) in seg_t.items():
    p = pieces[name]; i = int(a * SR); V[i:i + len(p)] += p
for t0, s in sfx:
    if callable(s): s = s()
    i = int(t0 * SR); F[i:i + len(s)] += np.asarray(s, np.float32)[:N - i]
M = np.zeros(N, np.float32)
mus = load('../muzik/kaiser_samba.wav'); mus = mus / (np.abs(mus).max() + 1e-9) * .5
L_ = min(len(mus), N); M[:L_] = mus[:L_]
gain = np.ones(N, np.float32)
def silence(a, z, f=.15):
    ia, iz, nf = int(a * SR), int(z * SR), int(f * SR)
    gain[ia:iz] = 0; gain[max(0, ia - nf):ia] = np.minimum(gain[max(0, ia - nf):ia], np.linspace(1, 0, ia - max(0, ia - nf)))
    if iz < N: gain[iz:iz + nf] = np.minimum(gain[iz:iz + nf], np.linspace(0, 1, len(gain[iz:iz + nf])))
silence(scenes['msting'][0] - .05, scenes['msting'][1])            # imza anı: yalnız dın
silence(seg_t['son'][0] - .1, seg_t['son'][1] + .4)                 # dorukta 2 sn sessizlik
silence(o0, total + 1, .3)                                           # bitiş
M *= gain
act = (np.abs(V) > .02).astype(np.float32); k = int(.3 * SR); act = np.clip(np.convolve(act, np.ones(k) / k, 'same') * 3, 0, 1)
mix = V * 1.0 + F * .7 + M * .55 * 10 ** ((-11 * act) / 20)
mix = (np.tanh(mix * 1.05) * .92)[:int(total * SR)]
sf.write('mix_raw.wav', np.stack([mix, mix], 1), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'mix_raw.wav', '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), 'mix.wav'], check=True)

def wtime(name, key, after=-1.0):
    off = seg_t[name][0] - scenes[name][0]
    for w, t_ in pwords.get(name, []):
        tt = t_ + off
        if tt >= after and (an(w).startswith(an(key)[:4]) or same(w, key) >= .75): return tt
    return None
cfg = {}
for name, c in CART.items():
    d = scenes[name][1] - scenes[name][0]
    def resolve(key, last):
        return (-key if key < 0 else key * d) if not isinstance(key, str) else wtime(name, key, last + .05)
    parts = []; last = -1.0
    for p in c['parts']:
        t0 = resolve(p[1], last)
        if t0 is None: print('PARÇA KELİMESİ YOK:', name, p[1]); continue
        last = t0; parts.append(dict(fn=p[0], t0=round(t0, 3), **(p[2] if len(p) > 2 else {})))
    cam = []; last = -1.0
    for key, z, fx, fy, shk in c.get('cam', []):
        t0 = resolve(key, last)
        if t0 is None: print('KAMERA KELİMESİ YOK:', name, key); continue
        last = t0; cam.append(dict(t0=round(t0, 3), z=z, fx=fx, fy=fy, sh=shk))
    st = []
    for s_ in c.get('stamps', []):
        s_ = list(s_)
        if isinstance(s_[5], str):
            tt = wtime(name, s_[5]); s_[5] = round(tt / d, 3) if tt is not None else .5
        st.append(s_)
    cfg[name] = dict(parts=parts, cam=cam, stamps=st)
json.dump({'scenes': scenes, 'segs': {k: [round(a, 3), round(b, 3)] for k, (a, b) in seg_t.items()},
           'captions': {s[0]: s[3] for s in SC if s[1]}, 'total': round(total, 3), 'cfg': cfg, 'rumor': RUMOR,
           'whip': True, 'safe': .85, 'safeY': 125, 'capY': 1440, 'imgs': {**{k: SPR + k + '.png' for k in SPRITES}, **{k: '../carlos-kaiser/sprites/' + k + '.png' for k in OLD},
                    **{k: '../carlos-kaiser/sprites/' + k + '_big.jpg' for k in ['bg_pitch','bg_locker','bg_dentist','bg_corsica','bg_bangu','bg_gym','bg_carpet']}, 'bg_brawl_full': SPR + 'bg_brawl_full.jpg'}, 'logo': True, 'outro': [round(o0, 3), round(total, 3)],
           'wt': {k: [[w, round(t_ + seg_t[k][0], 3)] for w, t_ in v] for k, v in pwords.items()}},
          open('tl.json', 'w'), ensure_ascii=False)
print('TEMPO', tempo, 'TOPLAM', round(total, 2), {k: round(v[1] - v[0], 1) for k, v in scenes.items()})
