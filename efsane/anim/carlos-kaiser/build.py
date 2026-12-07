"""Ses parçalarını böl, zaman çizelgesi + SFX + müzik + miks üret. Çıktı: r/tl.json, mix.wav"""
import json, numpy as np, soundfile as sf
SR = 44100
segs = json.load(open('segs.json'))
groups = json.load(open('groups.json'))
PAUSE = {k: p for k, _, p in segs}
TEXT = {k: t for k, t, _ in segs}
CAP = dict(TEXT)
CAP.update({'s7': 'Soyunma odasında bağırıyor: "No, no, Real Madrid, I\'m not interested!"',
            's10': 'Önce Fransa. Gazélec Ajaccio onu tanıtıyor. Toplar sahada, taraftar heyecanlı.',
            's11': 'Kaiser ne yapıyor? Bütün topları tek tek tribüne şutluyor. Arma öpe öpe.',
            's15': 'Bangu. Takım iki-sıfır geride. Patron emir veriyor: "Kaiser girsin."',
            's16': 'İşte an geldi. Kaiser ısınıyor... ve tribüne dalıyor, taraftarla kavga ediyor.',
            's1': 'Ciddiyim. Botafogo, Flamengo, Fluminense, Vasco... İmza var, forma var, maç yok.',
            's4': 'Doktor şüphelenirse, tanıdık bir dişçi rapor yazıyor: "Dişte iltihap var."',
            's13': 'Arkadaşı yıllar sonra bir detay ekliyor: "Korsika\'ya hiç gitmedi ki."',
            's18': 'Soyunma odasında patrona açıklama: "Başkanım, size hırsız dediler. Dayanamadım."',
            's20': 'Yirmi yıl sonra hayatı belgesel oldu. Adı: "Futbol oynamamış en büyük futbolcu."'})

def load(p):
    x, sr = sf.read(p, dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    n = int(round(len(x) * SR / sr))
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)

def env(x, win=0.02):
    k = int(win * SR); e = np.sqrt(np.convolve(x * x, np.ones(k) / k, 'same')); return e

def trim(x, thr=0.012):
    e = env(x); idx = np.where(e > thr * e.max() / 0.3 if e.max() > 0 else e > 0)[0]
    idx = np.where(e > max(thr, e.max() * 0.04))[0]
    if not len(idx): return x
    a = max(0, idx[0] - int(.03 * SR)); b = min(len(x), idx[-1] + int(.06 * SR))
    return x[a:b]

def silences(x, min_len=0.14):
    e = env(x); thr = max(0.006, e.max() * 0.035); q = e < thr
    out = []; i = 0; n = len(q)
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            if (j - i) / SR >= min_len: out.append(((i + j) / 2 / SR, (j - i) / SR))
            i = j
        else: i += 1
    return out

pieces = {}
for k in ['hook1', 'hook2']: pieces[k] = trim(load(f'seg_{k}.wav'))
ASR = json.load(open('asr.json'))
import difflib
def norm(w): return ''.join(ch for ch in w.lower() if ch.isalnum())
for g, names in groups.items():
    x = load(f'seg_{g}.wav'); L = len(x) / SR
    ws = ASR[g]; wn = [norm(w) for w, _, _ in ws]
    cuts = []; pos = 0
    for n in names[1:]:
        first = [norm(w) for w in TEXT[n].split()[:2]]
        best = None
        for i in range(pos + 1, len(ws)):
            sc = difflib.SequenceMatcher(None, ' '.join(first), ' '.join(wn[i:i + 2])).ratio()
            if best is None or sc > best[0] + 1e-9: best = (sc, i)
        i = best[1]; pos = i
        a = ws[i - 1][2]; b = ws[i][1]
        # aradaki en sessiz nokta
        ia, ib = int(a * SR), max(int(a * SR) + 1, int(b * SR))
        e = env(x)[ia:ib]; c = (ia + int(np.argmin(e))) / SR if len(e) else (a + b) / 2
        cuts.append(c); print(g, n, 'eşleşme', round(best[0], 2), ws[i][0], round(c, 2))
    bounds = [0] + cuts + [L]
    for n, a, b in zip(names, bounds[:-1], bounds[1:]):
        pieces[n] = trim(x[int(a * SR):int(b * SR)])

order = [k for k, _, _ in segs]
t = 0.12; seg_t = {}; scene = {}
voice = []
TITLE = 1.25
for k in order:
    seg_t[k] = [t, t + len(pieces[k]) / SR]
    voice.append((t, pieces[k]))
    t = seg_t[k][1] + PAUSE[k]
    if k == 'hook2':
        scene['title'] = [t - PAUSE[k] + 0.25, None]
        t = scene['title'][0] + TITLE
END_LEN = 2.6
t_end = seg_t['s21'][1] + 0.7
total = t_end + END_LEN
starts = [('hook1', 0.0)]
for k in order[1:]:
    if k == 's1': starts.append(('title', scene['title'][0]))
    starts.append((k, seg_t[k][0] - 0.05))
starts.append(('end', t_end))
scenes = {}
for (n, a), nxt in zip(starts, starts[1:] + [('x', total)]): scenes[n] = [round(a, 3), round(nxt[1], 3)]
print('TOPLAM', round(total, 1), 'sn')

# ---------- SFX ----------
rng = np.random.default_rng(3)
def T(d): return np.arange(int(d * SR)) / SR
def adsr(n, a=.005, r=.1):
    e = np.ones(n); A = max(1, int(a * SR)); R = min(n, int(r * SR)); e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e
def thud(): t_ = T(.35); return (np.sin(2 * np.pi * (90 - 50 * t_) * t_) * np.exp(-t_ * 14) + rng.normal(0, .3, len(t_)) * np.exp(-t_ * 40)) * .9
def scratch():
    t_ = T(.45); f = 300 + 900 * np.abs(np.sin(t_ * 2 * np.pi * 3.2)); ph = np.cumsum(f) / SR
    n = rng.normal(0, 1, len(t_)); return (np.sign(np.sin(2 * np.pi * ph)) * .25 + n * .25) * adsr(len(t_), .005, .08) * .7
def boing(): t_ = T(.6); f = 180 + 260 * np.exp(-t_ * 5) * (1 + .25 * np.sin(2 * np.pi * 14 * t_)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t_ * 4) * .6
def ding(f0=1568): t_ = T(.9); return (np.sin(2 * np.pi * f0 * t_) + .4 * np.sin(2 * np.pi * f0 * 2.01 * t_)) * np.exp(-t_ * 5) * .35
def buzz(): t_ = T(.45); return np.sign(np.sin(2 * np.pi * 110 * t_)) * .18 * adsr(len(t_), .01, .05)
def whoosh(d=.45):
    n = rng.normal(0, 1, int(d * SR)); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2
    y = np.diff(np.concatenate([[0], n])) * .5 + n * .2; return y * e * .35
def ring(d=1.6):
    t_ = T(d); s = np.sin(2 * np.pi * 1400 * t_) * (np.sin(2 * np.pi * 20 * t_) > 0); gate = (t_ % .5) < .32; return s * gate * .2
def pop(): t_ = T(.12); return np.sin(2 * np.pi * (600 + 1800 * np.exp(-t_ * 40)) * t_) * np.exp(-t_ * 30) * .5
def kick(): t_ = T(.18); return (np.sin(2 * np.pi * (140 - 80 * t_ / .18) * t_) * np.exp(-t_ * 20) + rng.normal(0, .5, len(t_)) * np.exp(-t_ * 80)) * .55
def crowd(d=1.8, rise=True):
    n = rng.normal(0, 1, int(d * SR)); y = np.zeros_like(n)
    t_ = T(d)
    for f in (420, 750, 1150):  # ünlü formantları — "ooo"
        ph = np.cumsum(f * (1 + (.25 * t_ / d if rise else 0))) / SR
        y += np.sin(2 * np.pi * ph) * (1 + .3 * np.sin(2 * np.pi * 5 * t_))
    y = y * .08 + n * .05; return y * np.sin(np.linspace(0, np.pi, len(y))) * .9
def whistle(): t_ = T(.7); f = 2900 + 120 * np.sign(np.sin(2 * np.pi * 28 * t_)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * adsr(len(t_), .01, .1) * .22
def shutter(): t_ = T(.15); return rng.normal(0, 1, len(t_)) * (np.exp(-t_ * 60) + np.exp(-np.maximum(0, t_ - .07) * 60) * (t_ > .07)) * .4
def tick(d):
    out = np.zeros(int(d * SR))
    for k in np.arange(0, d, .5):
        i = int(k * SR); s = np.sin(2 * np.pi * (3000 if int(k * 2) % 2 else 2200) * T(.03)) * np.exp(-T(.03) * 120) * .4; out[i:i + len(s)] += s[:len(out) - i]
    return out
def rimshot():
    out = np.zeros(int(1.3 * SR))
    for k, f in [(0, 180), (.18, 150)]:
        s = np.sin(2 * np.pi * f * T(.2)) * np.exp(-T(.2) * 18) * .6 + rng.normal(0, .3, int(.2 * SR)) * np.exp(-T(.2) * 30); i = int(k * SR); out[i:i + len(s)] += s
    c = rng.normal(0, 1, int(.9 * SR)); c = np.diff(np.concatenate([[0], c])) * np.exp(-T(.9) * 5) * .25; i = int(.36 * SR); out[i:i + len(c)] += c
    return out
def clap(): t_ = T(.2); return rng.normal(0, 1, len(t_)) * np.exp(-t_ * 35) * .45

sfx = []
def at(name, frac, fn):
    a, b = scenes[name]; sfx.append((a + frac * (b - a), fn))
at('hook2', .55, thud); sfx.append((seg_t['hook2'][1] + .05, scratch()))
at('title', 0, whoosh); at('title', .3, pop)
at('s1', .55, ding); at('s1', .7, lambda: ding(1760)); at('s1', .85, buzz)
at('s2', .78, boing); at('s3', .02, whoosh)
at('s4', .35, whoosh); at('s4', .8, thud); sfx.append((seg_t['s5'][1] + .05, ding(2093)))
sfx.append((scenes['s6'][0] + .5 * (scenes['s6'][1] - scenes['s6'][0]), ring(1.4)))
for f in (.05, .33, .61): at('s8', f, thud)
sfx.append((scenes['s8'][1] - .45, scratch()))
sfx.append((scenes['s9'][0] + .2, tick(scenes['s9'][1] - scenes['s9'][0] - .3)))
at('s10', .02, whoosh)
d11 = scenes['s11'][1] - scenes['s11'][0]
for i in range(8): sfx.append((scenes['s11'][0] + i * d11 / 8, kick()))
at('s11', .72, pop); at('s12', .05, boing)
at('s13', .1, shutter); at('s14', .15, thud); at('s14', .55, thud); sfx.append((seg_t['s14'][1] + .05, scratch()))
at('s15', .1, lambda: crowd(1.6, False)); at('s16', .55, lambda: crowd(2.2, True))
at('s17', .02, whistle); at('s17', .08, thud)
at('s19', .45, thud); sfx.append((seg_t['s19'][1] + .35, rimshot()))
at('s20', .1, clap); at('s21', .25, thud); sfx.append((seg_t['s21'][1] + .15, rimshot())); at('end', 0, pop); at('end', .15, pop)

N = int(total * SR) + SR
V = np.zeros(N, np.float32); F = np.zeros(N, np.float32)
for t0, x in voice:
    i = int(t0 * SR); x = x / (np.abs(x).max() + 1e-9) * .92; V[i:i + len(x)] += x
for t0, x in sfx:
    if callable(x): x = x()
    i = int(t0 * SR); F[i:i + len(x)] += x[:N - i].astype(np.float32)

# ---------- müzik: hoplayan sentez döngüsü (112 bpm) ----------
bpm = 112; beat = 60 / bpm
M = np.zeros(N, np.float32)
prog = [48, 43, 45, 41]  # C G Am F (MIDI kök)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def pluck(f, d, a=.3):
    t_ = T(d); return (np.sin(2 * np.pi * f * t_) + .5 * np.sin(2 * np.pi * 2 * f * t_) + .25 * np.sin(2 * np.pi * 3 * f * t_)) * np.exp(-t_ * 9) * a
mute = [(seg_t['s19'][1] + .05, seg_t['s20'][0] - .1), (t_end - .05, total)]  # dorukta sus; finalde ayrı çalar
tb = 0.0; bar = 0
while tb < total:
    root = prog[bar % 4]
    for b in range(4):
        tt = tb + b * beat
        if any(a <= tt < z for a, z in mute): continue
        i = int(tt * SR)
        bs = pluck(note(root - 12 + (7 if b % 2 else 0)), beat * .9, .5)
        M[i:i + len(bs)] += bs[:N - i]
        for off in (.5,):
            j = int((tt + off * beat) * SR)
            for iv in (12, 16, 19):
                ch = pluck(note(root + iv + (9 if root == 45 and iv == 16 else 0) * 0), beat * .4, .09)
                M[j:j + len(ch)] += ch[:N - j]
        hh = rng.normal(0, 1, int(.04 * SR)) * np.exp(-T(.04) * 90) * .06
        j = int((tt + .5 * beat) * SR); M[j:j + len(hh)] += hh[:N - j]
    tb += 4 * beat; bar += 1
# final jingle
for k, m in enumerate([60, 64, 67, 72]):
    x = pluck(note(m), .5, .35); i = int((t_end + .1 + k * .13) * SR); M[i:i + len(x)] += x
act = (np.abs(V) > .02).astype(np.float32); k = int(.3 * SR); act = np.clip(np.convolve(act, np.ones(k) / k, 'same') * 3, 0, 1)
duck = 10 ** ((-9 * act) / 20)
mix = V * 1.0 + F * .8 + M * .5 * duck
mix = np.tanh(mix * 1.1) * .9
mix = mix[:int(total * SR)]
sf.write('mix.wav', np.stack([mix, mix], 1), SR)
json.dump({'scenes': scenes, 'segs': {k: [round(a, 3), round(b, 3)] for k, (a, b) in seg_t.items()}, 'captions': CAP, 'total': round(total, 3)}, open('r/tl.json', 'w'), ensure_ascii=False)
print('ok', {k: round(v[1] - v[0], 2) for k, v in scenes.items()})
