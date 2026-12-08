"""Kaiser v3 (fotoğraf sahneli) — seg_<chunk>.wav + asr.json -> tl.json + mix.wav
Kullanım: python3 asr3.py && python3 build3.py   (kaiser3/ içinde)"""
import json, difflib, os, subprocess, numpy as np, soundfile as sf
SR = 44100
IMGP = '../carlos-kaiser/kaynak/kolaj/'
R, Y, G, B = '#EE4266', '#FFD23F', '#3BCEAC', '#3A86FF'
# (ad, parça, ilk kelimeler (okunan), sonra duraklama, altyazı, cfg)
SC = [
 ('hook1', 'A', 'bu adam', .2, 'Bu adam on yıldan fazla profesyonel futbolcu oldu.',
  dict(img='01_kanca', top=['10+ YIL', '#fff', 150], sub=['PROFESYONEL FUTBOLCU', R, 84], kb=[1, 1.1, .45, .5, .5, .45])),
 ('hook2', 'A', 'küçük bir', .45, 'Küçük bir sorun var: Kral hiç futbol oynamadı.',
  dict(img='01_kanca', top=['10+ YIL', '#fff', 150], sub=['PROFESYONEL FUTBOLCU', R, 84], kb=[1.1, 1.35, .5, .45, .45, .35],
       stamps=[['0 MAÇ', 560, 1340, 190, 'red', .5, -.2]])),
 ('title', None, None, 0, '', dict(img='00_portre', top=['CARLOS KAISER', Y, 150], sub=['"HİÇ OYNAMAYAN YILDIZ"', '#fff', 76], kb=[1.05, 1.15, .2, .5, .22, .45])),
 ('kulup', 'B', 'bak ciddiyim', 0, 'Bak, ciddiyim. Botafogo, Flamengo, Fluminense, Vasco... İmza var, forma var, maç var... maç yok. Oh mis!',
  dict(img='02_imza', kb=[1, 1.15, .5, .5, .5, .4], stamps=[['İMZA ✓', 230, 1390, 80, 'grn', .45, -.08], ['FORMA ✓', 560, 1390, 80, 'grn', .6, .06], ['MAÇ ✗', 880, 1390, 80, 'red', .8, -.1]])),
 ('lakap', 'B', 'lakabı bile', .6, 'Lakabı bile tartışmalı. Kendisi diyor ki: "Beckenbauer\'e benzediğim için Kaiser." Arkadaşı diyor ki: "Kaiser birasının şişesine benzediği için."',
  dict(img='03_lakap', ar=1.92, top=['KAISER NEREDEN?', '#fff', 110], kb=[1, 1.05, .5, .5, .5, .5], stamps=[['BECKENBAUER?', 290, 1390, 66, 'blu', .3, -.08], ['BİRA ŞİŞESİ?', 790, 1390, 66, 'yel', .72, .08]])),
 ('sakat', 'C', 'yöntem basit', 0, 'Yöntem basit. İmzayı atıyor, ilk antrenmanda arka adalesini tutuyor: "Ah, oram buram sendromu!" Hop amcam, sakat. Haftalarca sakat.',
  dict(img='04_sakatlik', kb=[1, 1.3, .5, .5, .35, .5], stamps=[['SAKAT', 540, 1390, 150, 'red', .72, -.12]])),
 ('disci', 'C', 'doktor şüphelenirse', .6, 'Doktor şüphelenirse, tanıdık bir dişçi rapor yazıyor: dişte iltihap. Dişi yüzünden oynayamayan tek forvet.',
  dict(img='05_disci', kb=[1, 1.25, .5, .5, .45, .4], stamps=[['RAPOR: DİŞTE İLTİHAP', 540, 1390, 70, 'blu', .45, -.05]])),
 ('telefon', 'D', 'bir de', 0, 'Bir de telefonu var. Kocaman bir cep telefonu. Soyunma odasında yüksek sesle İngilizce pazarlık yapıyor. Ama telefon oyuncak.',
  dict(img='06_telefon', kb=[1, 1.3, .5, .5, .5, .35], stamps=[['OYUNCAK', 540, 1390, 140, 'red', .82, -.15]])),
 ('doktor', 'D', 'tek sorun', .55, 'Tek sorun: kulübün doktoru gerçekten İngilizce biliyor.',
  dict(img='07_doktor', kb=[1.1, 1.35, .3, .45, .25, .4])),
 ('sictin', 'D', 'şimdi sıçtın', .3, 'Şimdi sıçtın Kaiser. Nanay.',
  dict(img='07_doktor', kb=[1.4, 1.8, .8, .45, .82, .4], stamps=[['NANAY', 540, 1390, 170, 'red', .45, -.15]])),
 ('dongu', 'D', 'ama en', .4, 'Ama en iyisi Bangu\'daki olay. Şimdi ona geliyorum.',
  dict(img='11_bangu', top=['EN İYİSİ: BANGU', Y, 120], kb=[1, 1.1, .5, .5, .5, .5], stamps=[['BİRAZDAN…', 540, 1390, 110, 'yel', .55, -.06]])),
 ('fransa', 'E', 'önce fransa', 0, 'Önce Fransa. Gazélec Ajaccio onu tanıtıyor. Toplar sahada, taraftar heyecanlı. Kaiser ne yapıyor? Bütün topları tek tek tribüne şutluyor. Armayı öpe öpe.',
  dict(img='08_toplar', top=['FRANSA', '#fff', 150], sub=['KORSİKA', Y, 90], kb=[1, 1.2, .5, .5, .45, .45])),
 ('top', 'E', 'derken aa', 0, 'Derken... aa, ne oldu? Antrenman yapacak top kalmadı.',
  dict(img='08_toplar', kb=[1.4, 1.7, .5, .8, .5, .85], stamps=[['TOP: 0', 540, 1390, 170, 'red', .5, -.12]])),
 ('korsika', 'E', 'ajaksiyoda dört', 0, 'Ajaccio\'da dört yıl oynamış arkadaşı yıllar sonra bir detay ekliyor: "Adam Korsika\'ya hiç gitmedi ki." Fotoğraflar Rio\'da bir sahada çekilmiş.',
  dict(img='09_sahte_cekim', kb=[1, 1.2, .5, .5, .55, .4], stamps=[['ÇEKİM YERİ: RİO', 540, 1390, 100, 'red', .78, -.1]])),
 ('kart', 'E', 'lisans kartı', .7, 'Lisans kartı da sahte.',
  dict(img='10_sahte_kart', kb=[1.1, 1.4, .4, .55, .3, .55], stamps=[['SAHTE', 540, 1390, 180, 'red', .35, -.18]])),
 ('bangu', 'F', 'gel gelelim', 0, 'Gel gelelim Bangu\'ya. Takım iki-sıfır geride. Kulübün patronu teknik direktöre emir veriyor: "Kaiser girsin."',
  dict(img='11_bangu', score=1, kb=[1, 1.3, .5, .5, .5, .4])),
 ('isinma', 'F', 'işte o', 0, 'İşte o an geldi. Kaiser baba ısınıyor... ama dur, nereye lan? Abooo!',
  dict(img='12_isinma', kb=[1, 1.35, .5, .5, .45, .45])),
 ('dalis', 'F', 'tribüne dalıyor', 0, 'Tribüne dalıyor, taraftarla kavga ediyor. Hop, paket!',
  dict(img='13_dalis', kb=[1.05, 1.25, .5, .5, .45, .4])),
 ('kirmizi', 'F', 'kırmızı kart', 0, 'Kırmızı kart. Oyuna girmeden, yallah.',
  dict(img='14_kirmizi', top=['KIRMIZI KART', '#fff', 140], sub=['OYUNA GİRMEDEN', Y, 90], kb=[1, 1.2, .5, .5, .45, .45])),
 ('af', 'F', 'patrona açıklama', 2.0, 'Patrona açıklama yapıyor: "Ağam, size hırsız dediler. Dayanamadım." Patron duygulanıyor. Sözleşmeyi altı ay uzatıyor.',
  dict(img='15_af', kb=[1, 1.25, .5, .5, .35, .45], stamps=[['+6 AY SÖZLEŞME', 540, 1390, 100, 'grn', .85, -.08]])),
 ('belgesel', 'G', 'yıllar sonra', 0, 'Yıllar sonra hayatı belgesel oldu. Adı: "Futbol oynamamış en büyük futbolcu."',
  dict(img='16_belgesel', top=['BELGESEL', Y, 130], kb=[1, 1.15, .5, .5, .5, .45])),
 ('son', 'G', 'belgeselde bile', .7, 'Belgeselde bile oynamıyor. Banker Bilo halt etmiş.',
  dict(img='16_belgesel', kb=[1.25, 1.6, .5, .45, .55, .4], stamps=[['BELGESELDE BİLE OYNAMIYOR', 540, 1390, 64, 'red', .15, -.06]])),
]
MODE = os.environ.get('MODE', 'cizgi')     # cizgi = kod animasyonu, foto = görseller
# çizgi: sahne -> parçalar [çizim fonksiyonu, başlangıç kelimesi|0, seçenekler], kamera [kelime|oran, zoom, x, y, sarsıntı], damgalar
CART = {
 'hook1': dict(parts=[['hook1', 0]], cam=[[0, 1, .5, .5, 0], ['profesyonel', 1.1, .5, .45, 0]]),
 'hook2': dict(parts=[['hook2', 0]], cam=[[0, 1, .5, .5, 0], ['oynamadı', 1.2, .5, .5, 1]]),
 'kulup': dict(parts=[['s1', 0]], cam=[[0, 1, .5, .5, 0], ['oh', 1.2, .5, .55, 1]]),
 'lakap': dict(parts=[['lakap', 0]], cam=[[0, 1, .5, .5, 0], ['birasının', 1.3, .72, .55, 1]]),
 'sakat': dict(parts=[['s2', 0, {'dmul': 1.28}], ['s2', 'ah', {'off': .78, 'noWhip': 1}], ['s3', 'haftalarca']],
               cam=[[0, 1, .5, .5, 0], ['ah', 1.2, .6, .5, 1], ['haftalarca', 1, .5, .5, 0]]),
 'disci': dict(parts=[['s4', 0], ['s5', 'dişi']], cam=[[0, 1, .5, .5, 0], ['dişte', 1.2, .5, .68, 0], ['dişi', 1, .5, .5, 1]]),
 'telefon': dict(parts=[['s6', 0], ['s7', 'soyunma'], ['s8', 'oyuncak']], cam=[[0, 1, .5, .5, 0], ['oyuncak', 1.1, .5, .45, 1]]),
 'doktor': dict(parts=[['doktor', 0]], cam=[[0, 1, .5, .5, 0], ['ingilizce', 1.3, .4, .35, 1]]),
 'sictin': dict(parts=[['sictin', 0]], cam=[[0, 1, .5, .5, 1], ['nanay', 1.25, .5, .4, 1]], stamps=[['NANAY', 540, 330, 190, 'red', 'nanay', -.12]]),
 'dongu': dict(parts=[['s9', 0]], cam=[[0, 1, .5, .5, 0]]),
 'fransa': dict(parts=[['s10', 0], ['s11', 'bütün']], cam=[[0, 1, .5, .5, 0], ['armayı', 1.3, .35, .5, 0]]),
 'top': dict(parts=[['s12', 0]], cam=[[0, 1, .5, .5, 0], ['kalmadı', 1.25, .5, .5, 1]]),
 'korsika': dict(parts=[['s13', 0], ['s14', 'fotoğraflar']], cam=[[0, 1, .5, .5, 0], ['adam', 1.2, .5, .72, 0], ['fotoğraflar', 1, .5, .5, 1]]),
 'kart': dict(parts=[['kart', 0]], cam=[[0, 1, .5, .5, 0], ['sahte', 1.15, .5, .6, 1]]),
 'bangu': dict(parts=[['s15', 0]], cam=[[0, 1, .5, .5, 0], ['girsin', 1.2, .55, .4, 1]]),
 'isinma': dict(parts=[['s16', 0, {'dmul': 2.2}]], cam=[[0, 1, .5, .5, 0], ['abooo', 1.3, .5, .55, 1]]),
 'dalis': dict(parts=[['s16', 0, {'dmul': 2.2, 'off': .55}]], cam=[[0, 1, .5, .5, 1], ['hop', 1.2, .5, .35, 1]]),
 'kirmizi': dict(parts=[['s17', 0]], cam=[[0, 1, .5, .5, 1]]),
 'af': dict(parts=[['s18', 0], ['s19', 'patron']], cam=[[0, 1, .5, .5, 0], ['ağam', 1.2, .6, .3, 0], ['patron', 1, .5, .5, 0], ['sözleşmeyi', 1.15, .6, .5, 1]]),
 'belgesel': dict(parts=[['s20', 0]], cam=[[0, 1, .5, .5, 0], ['futbol', 1.15, .5, .5, 0]]),
 'son': dict(parts=[['s21', 0]], cam=[[0, 1, .5, .5, 0], ['banker', 1.2, .5, .6, 1]]),
}
FULL = os.environ.get('CARD') is None and MODE == 'foto'
# çekim listesi: [kelime ya da oran, zoom, odak x, odak y, sarsıntı]
SHOTS = {
 'hook1': [[0, 1, .45, .5, 0], ['profesyonel', 1.25, .45, .4, 0]],
 'hook2': [[0, 1.1, .45, .45, 0], ['oynamadı', 1.7, .45, .33, 1]],
 'title': [[0, 1, .22, .45, 0]],
 'kulup': [[0, 1, .55, .5, 0], ['forma', 1.3, .55, .4, 0], ['oh', 1.75, .55, .33, 1]],
 'lakap': [[0, 1, .25, .5, 0], ['arkadaşı', 1, .75, .5, 0], ['birasının', 1.5, .88, .45, 1]],
 'sakat': [[0, 1, .4, .5, 0], ['ah', 1.55, .4, .33, 1], ['haftalarca', 1.15, .45, .5, 0]],
 'disci': [[0, 1, .3, .5, 0], ['dişte', 1.4, .45, .38, 0], ['dişi', 1.35, .75, .45, 1]],
 'telefon': [[0, 1, .4, .5, 0], ['soyunma', 1.3, .4, .35, 0], ['oyuncak', 1.8, .42, .42, 1]],
 'doktor': [[0, 1, .25, .45, 0], ['ingilizce', 1.5, .25, .38, 1]],
 'sictin': [[0, 1.6, .8, .42, 1], ['nanay', 2.0, .8, .4, 1]],
 'dongu': [[0, 1, .6, .5, 0], ['şimdi', 1.4, .6, .38, 0]],
 'fransa': [[0, 1, .2, .5, 0], ['toplar', 1, .6, .5, 0], ['bütün', 1.35, .2, .5, 1], ['armayı', 1.7, .2, .38, 0]],
 'top': [[0, 1.2, .45, .75, 0], ['kalmadı', 1.8, .45, .85, 1]],
 'korsika': [[0, 1, .75, .5, 0], ['adam', 1.4, .75, .42, 0], ['fotoğraflar', 1, .25, .5, 1]],
 'kart': [[0, 1.2, .4, .55, 0], ['sahte', 1.8, .42, .55, 1]],
 'bangu': [[0, 1, .6, .5, 0], ['kulübün', 1.3, .6, .4, 0], ['girsin', 1.7, .45, .45, 1]],
 'isinma': [[0, 1, .5, .5, 0], ['ama', 1.3, .5, .4, 0], ['abooo', 1.8, .5, .35, 1]],
 'dalis': [[0, 1, .35, .5, 1], ['hop', 1.5, .35, .4, 1]],
 'kirmizi': [[0, 1, .3, .4, 1], ['oyuna', 1, .7, .45, 0], ['yallah', 1.5, .7, .4, 1]],
 'af': [[0, 1, .35, .5, 0], ['ağam', 1.3, .8, .45, 0], ['patron', 1.4, .35, .4, 0], ['sözleşmeyi', 1, .5, .5, 1]],
 'belgesel': [[0, 1, .55, .5, 0], ['futbol', 1.3, .55, .4, 0]],
 'son': [[0, 1.4, .55, .4, 0], ['banker', 1.9, .55, .38, 1]],
}
RUMOR = ['fransa', 'top', 'bangu', 'isinma', 'dalis', 'kirmizi', 'af']

def load(p):
    x, sr = sf.read(p, dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    n = int(round(len(x) * SR / sr))
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
def env(x, win=0.02):
    k = int(win * SR); return np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same'))
def trim(x):
    e = env(x); idx = np.where(e > max(0.012, e.max() * 0.04))[0]
    if not len(idx): return x, 0
    a = max(0, idx[0] - int(.03 * SR)); return x[a:min(len(x), idx[-1] + int(.08 * SR))], a / SR
def norm(w): return ''.join(ch for ch in w.lower() if ch.isalnum())
TR = str.maketrans('çğıöşüâî', 'cgiosuai')
def an(w): return norm(w).translate(TR)
def same(a, b): return difflib.SequenceMatcher(None, an(a), an(b)).ratio()

import os, subprocess
TEMPO = float(os.environ.get('TEMPO', '1.03'))
REC = os.environ.get('REC')          # kullanıcının tek parça kaydı (varsa TTS parçaları yerine)
pieces = {}; pwords = {}             # sahne -> ses, sahne -> [(kelime, sahne-içi zaman)]
def take(name, x, a, b, ws):
    y, off = trim(x[int(a * SR):int(b * SR)]); pieces[name] = y
    pwords[name] = [(w, s - a - off) for w, s, e in ws if a <= s < b]
def cut_between(x, ws, i):
    a = ws[i - 1][2] if i > 0 else max(0, ws[i][1] - .3); b = ws[i][1]
    ia, ib = int(a * SR), max(int(a * SR) + 1, int(b * SR)); e = env(x)[ia:ib]
    return (ia + int(np.argmin(e))) / SR if len(e) else (a + b) / 2
def find(ws, first, lo, hi=None):
    """first kelimelerine benzeyen tüm başlangıç indeksleri (skor>=.72)"""
    hi = len(ws) if hi is None else hi; out = []
    for i in range(lo, hi):
        sc = same(' '.join(first), ' '.join(w for w, _, _ in ws[i:i + len(first)]))
        if sc >= .72: out.append((i, sc))
    return out
if REC:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', REC, '-ac', '1', '-ar', str(SR), '-af', f'highpass=f=70,atempo={TEMPO},loudnorm=I=-16:TP=-1.5', 'rec.wav'], check=True)
    if not os.path.exists('asr_rec.json') or os.environ.get('REASR'):
        from faster_whisper import WhisperModel
        y16 = load('rec.wav'); y16 = np.interp(np.linspace(0, len(y16) - 1, int(len(y16) * 16000 / SR)), np.arange(len(y16)), y16).astype(np.float32)
        m = WhisperModel('small', device='cpu', compute_type='int8')
        sg, _ = m.transcribe(y16, language='tr', word_timestamps=True, beam_size=3)
        json.dump([(w.word.strip(), w.start, w.end) for s in sg for w in s.words], open('asr_rec.json', 'w'), ensure_ascii=False)
    ws = json.load(open('asr_rec.json')); x = load('rec.wav'); L = len(x) / SR
    spoken = [s for s in SC if s[1]]; starts = []; lo = 0
    for k, s in enumerate(spoken):
        c = find(ws, s[2].split(), lo)
        if not c: raise SystemExit(f'BULUNAMADI: {s[0]} ({s[2]})')
        i = c[0][0]
        if k + 1 < len(spoken):          # tekrar okunduysa: bir sonraki sahneden önceki SON okumayı al
            nx = find(ws, spoken[k + 1][2].split(), i + 1)
            if nx:
                again = [j for j, _ in c if j < nx[0][0]]
                if again and again[-1] != i: print('TEKRAR OKUMA:', s[0], '-> son okuma alındı'); i = again[-1]
        starts.append(i); lo = i + 1; print(s[0], 'başlangıç', ws[i][0], round(ws[i][1], 2))
    cuts = [cut_between(x, ws, i) for i in starts] + [ws[-1][2] + .3]
    for s, a, b in zip(spoken, cuts, cuts[1:]): take(s[0], x, a, min(b, L), ws)
else:
    ASR = json.load(open('asr.json'))
    ASR = {g: [[w, s / TEMPO, e / TEMPO] for w, s, e in ws] for g, ws in ASR.items()}
    for g in ASR:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'seg_{g}.wav', '-af', f'atempo={TEMPO}', f'segt_{g}.wav'], check=True)
    for ch in sorted({c for _, c, *_ in SC if c}):
        names = [s for s in SC if s[1] == ch]
        x = load(f'segt_{ch}.wav'); L = len(x) / SR; ws = ASR[ch]
        cuts = [0]; pos = 0
        for s in names[1:]:
            c = find(ws, s[2].split(), pos + 1) or [(max(range(pos + 1, len(ws)), key=lambda i: same(s[2], ' '.join(w for w, _, _ in ws[i:i + 2]))), 0)]
            i = c[0][0]; pos = i; cuts.append(cut_between(x, ws, i)); print(ch, s[0], ws[i][0], round(cuts[-1], 2))
        cuts.append(L)
        for s, a, b in zip(names, cuts, cuts[1:]): take(s[0], x, a, b, ws)

TITLE, END_LEN = 1.4, 2.8
t = .15; seg_t = {}; scenes = {}; voice = []
for name, ch, _, pause, cap, cfg in SC:
    if name == 'title':
        scenes['title'] = [t, t + TITLE]; t += TITLE; continue
    st = max(0, t - .05); seg_t[name] = [t, t + len(pieces[name]) / SR]; voice.append((t, pieces[name]))
    t = seg_t[name][1] + pause + .12; scenes[name] = [st, None]
order = [s[0] for s in SC] + ['end']
t_end = t + .2; total = t_end + END_LEN; scenes['end'] = [t_end, total]
for a, b in zip(order, order[1:]): scenes[a][1] = scenes[b][0]
scenes['hook1'][0] = 0.0
scenes = {k: [round(v[0], 3), round(v[1], 3)] for k, v in scenes.items()}
print('TOPLAM', round(total, 1), 'sn')

# ---- SFX + müzik: eski build.py'deki üreteçler ----
src = open('../carlos-kaiser/build.py', encoding='utf8').read()
exec(src[src.index('# ---------- SFX ----------'):src.index('sfx = []')])
sfx = []
def at(n, f, fn): a, b = scenes[n]; sfx.append((a + f * (b - a), fn))
def after(n, d, fn): sfx.append((seg_t[n][1] + d, fn))
at('hook2', .5, thud); after('hook2', .05, scratch)
at('title', 0, whoosh); at('title', .25, pop)
at('kulup', .45, lambda: ding(1568)); at('kulup', .6, lambda: ding(1760)); at('kulup', .8, buzz)
at('lakap', .3, pop); at('lakap', .72, pop); after('lakap', .1, rimshot)
at('sakat', .45, boing); at('sakat', .72, thud)
at('disci', .45, pop); after('disci', .05, scratch)
at('telefon', .3, lambda: ring(1.2)); at('telefon', .82, thud)
after('doktor', .05, scratch); at('sictin', .45, thud)
at('dongu', .02, whoosh); sfx.append((scenes['dongu'][0] + .6, lambda: tick(scenes['dongu'][1] - scenes['dongu'][0] - .8)))
at('fransa', .02, whoosh); d = scenes['fransa'][1] - scenes['fransa'][0]
for i in range(6): sfx.append((scenes['fransa'][0] + d * (.55 + i * .07), kick))
at('top', .5, boing); at('korsika', .15, shutter); at('korsika', .78, thud)
at('kart', .35, thud); after('kart', .1, lambda: crowd(1.6, True))
at('bangu', .1, lambda: crowd(1.6, False)); at('isinma', .7, lambda: crowd(2.0, True))
at('dalis', .05, thud); at('dalis', .35, thud)
at('kirmizi', .02, whistle); at('kirmizi', .08, thud)
at('af', .85, ding); after('af', .3, rimshot)
at('belgesel', .1, clap); at('son', .15, thud); after('son', .1, rimshot); at('end', 0, pop); at('end', .15, pop)

N = int(total * SR) + SR
V = np.zeros(N, np.float32); F = np.zeros(N, np.float32)
for t0, x in voice:
    i = int(t0 * SR); x = x / (np.abs(x).max() + 1e-9) * .92; V[i:i + len(x)] += x
for t0, x in sfx:
    if callable(x): x = x()
    i = int(t0 * SR); F[i:i + len(x)] += x[:N - i].astype(np.float32)
bpm = 112; beat = 60 / bpm; M = np.zeros(N, np.float32); prog = [48, 43, 45, 41]
def note(m): return 440 * 2 ** ((m - 69) / 12)
def pluck(f, d, a=.3):
    t_ = T(d); return (np.sin(2 * np.pi * f * t_) + .5 * np.sin(2 * np.pi * 2 * f * t_) + .25 * np.sin(2 * np.pi * 3 * f * t_)) * np.exp(-t_ * 9) * a
mute = [(seg_t['af'][1] + .05, seg_t['belgesel'][0] - .1), (t_end - .05, total)]
tb = 0.0; bar = 0
while tb < total:
    root = prog[bar % 4]
    for b_ in range(4):
        tt = tb + b_ * beat
        if any(a <= tt < z for a, z in mute): continue
        i = int(tt * SR); bs = pluck(note(root - 12 + (7 if b_ % 2 else 0)), beat * .9, .5); M[i:i + len(bs)] += bs[:N - i]
        j = int((tt + .5 * beat) * SR)
        for iv in (12, 16, 19):
            c_ = pluck(note(root + iv), beat * .4, .09); M[j:j + len(c_)] += c_[:N - j]
        hh = rng.normal(0, 1, int(.04 * SR)) * np.exp(-T(.04) * 90) * .06; M[j:j + len(hh)] += hh[:N - j]
    tb += 4 * beat; bar += 1
for k, m in enumerate([60, 64, 67, 72]):
    x = pluck(note(m), .5, .35); i = int((t_end + .1 + k * .13) * SR); M[i:i + len(x)] += x
act = (np.abs(V) > .02).astype(np.float32); k = int(.3 * SR); act = np.clip(np.convolve(act, np.ones(k) / k, 'same') * 3, 0, 1)
mix = V + F * .8 + M * .5 * 10 ** ((-9 * act) / 20)
mix = (np.tanh(mix * 1.1) * .9)[:int(total * SR)]
sf.write('mix.wav', np.stack([mix, mix], 1), SR)
cfg = {s[0]: dict(s[5]) for s in SC}
def wtime(name, key, after=0.0):
    """sahne içinde key ile başlayan kelimenin sahne başına göre zamanı"""
    if name not in pwords: return None
    off = seg_t[name][0] - scenes[name][0]
    for w, t_ in pwords[name]:
        tt = t_ + off
        if tt >= after - 1e-6 and (an(w).startswith(an(key)[:4]) or same(w, key) >= .75): return tt
    return None
for name, sh in SHOTS.items():
    d = scenes[name][1] - scenes[name][0]; out = []; last = 0.0
    for key, z, fx, fy, shk in sh:
        t0 = key * d if not isinstance(key, str) else wtime(name, key, last + .05)
        if t0 is None: print('ÇEKİM KELİMESİ YOK:', name, key); continue
        last = t0; out.append(dict(t0=round(t0, 3), z=z, fx=fx, fy=fy, sh=shk))
    cfg[name]['shots'] = out
if MODE == 'cizgi':
    cfg = {}
    for name, c in CART.items():
        d = scenes[name][1] - scenes[name][0]; parts = []; last = -1.0
        for p in c['parts']:
            fn, key = p[0], p[1]; opt = p[2] if len(p) > 2 else {}
            t0 = key * d if not isinstance(key, str) else wtime(name, key, last + .05)
            if t0 is None: print('PARÇA KELİMESİ YOK:', name, key); continue
            last = t0; parts.append(dict(fn=fn, t0=round(t0, 3), **opt))
        cam = []; last = -1.0
        for key, z, fx, fy, shk in c.get('cam', []):
            t0 = key * d if not isinstance(key, str) else wtime(name, key, last + .05)
            if t0 is None: print('KAMERA KELİMESİ YOK:', name, key); continue
            last = t0; cam.append(dict(t0=round(t0, 3), z=z, fx=fx, fy=fy, sh=shk))
        cfg[name] = dict(parts=parts, cam=cam, stamps=[list(x) for x in c.get('stamps', [])])
for name, c in cfg.items():          # damga zamanı kelimeyle verilebilir
    d = scenes[name][1] - scenes[name][0]
    for st in c.get('stamps', []):
        if isinstance(st[5], str):
            tt = wtime(name, st[5]); st[5] = round(tt / d, 3) if tt is not None else .5
imgs = {c['img']: IMGP + c['img'] + '.jpg' for c in cfg.values() if 'img' in c}
imgs.update({c['img'] + '_bg': IMGP + c['img'] + '_bg.jpg' for c in cfg.values() if 'img' in c})
# hareketli klip: kaynak/klip/<görsel adı>.mp4 varsa o sahne klibi kullanır (kare kare, 30 fps)
CLIPD = '../carlos-kaiser/kaynak/klip/'; clips = {}
for name, c in cfg.items():
    if 'img' not in c: continue
    mp4 = CLIPD + c['img'] + '.mp4'
    if not os.path.exists(mp4): continue
    fd = CLIPD + c['img'] + '/'
    if not os.path.isdir(fd):
        os.makedirs(fd); subprocess.run(['ffmpeg', '-v', 'error', '-i', mp4, '-vf', 'fps=30,scale=-2:1440', '-q:v', '3', fd + '%04d.jpg'], check=True)
    n = len([f for f in os.listdir(fd) if f.endswith('.jpg')]); c['clip'] = c['img']; clips[c['img']] = n
    imgs.update({f"{c['img']}#{i}": f"{fd}{i + 1:04d}.jpg" for i in range(n)})
    print('KLİP:', name, n, 'kare')
json.dump({'scenes': scenes, 'segs': {k: [round(a, 3), round(b, 3)] for k, (a, b) in seg_t.items()},
           'captions': {s[0]: s[4] for s in SC if s[1]}, 'total': round(total, 3), 'cfg': cfg, 'imgs': imgs, 'rumor': RUMOR, 'full': FULL, 'whip': MODE == 'cizgi', 'clips': clips, 'wt': {k: [[w, round(t_ + seg_t[k][0], 3)] for w, t_ in v] for k, v in pwords.items()}},
          open('tl.json', 'w'), ensure_ascii=False)
print('ok', {k: round(v[1] - v[0], 2) for k, v in scenes.items()})
