# Alperen All-Star oylaması story (v3 tasarım dili, 1080x1920, 30 fps, 40 sn, altyazılı)
# Kullanım: python3 render_oylama.py ../oylama/veri.json <YYYY-MM-DD (TSİ bugün)> ../gorseller out.mp4 [plan.json] [preview t1 t2 ...]
#   plan.json → music.py için (dur, bpm, sections, hits, whoosh). Önizleme kareleri prev_oy/ içine.
import json, sys, math, subprocess, os, datetime as dt
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__)); FD = os.path.join(HERE, 'fonts')
FONTS = {'D': 'BarlowCondensed-Black.ttf', 'DX': 'BarlowCondensed-ExtraBold.ttf', 'DS': 'BarlowCondensed-SemiBold.ttf',
         'M': 'IBMPlexMono-Medium.ttf', 'MS': 'IBMPlexMono-SemiBold.ttf', 'MB': 'IBMPlexMono-Bold.ttf'}
# Phoenix / Valley renkleri (31.12.2026 kullanıcı isteği): mor zemin, turuncu vurgu, gün batımı sarısı; logo yok
BG = (34, 15, 78); INK = (252, 248, 242); SUB = (214, 200, 236); DIM = (150, 128, 196); HAIR = (98, 72, 152)
RED = (240, 98, 28); MADE = (61, 220, 151); AMBER = (255, 194, 46); BAR = (122, 96, 180)
L, R = 72, 1008; CWID = R - L
AYLAR = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN', 'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK']
AYK = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

V = json.load(open(sys.argv[1])); TODAY = dt.date.fromisoformat(sys.argv[2]); GDIR = sys.argv[3]; OUT = sys.argv[4]
rest = sys.argv[5:]; PLAN = None
if rest and rest[0] != 'preview': PLAN = rest[0]; rest = rest[1:]
PREVIEW = [float(x) for x in rest[1:]] if rest and rest[0] == 'preview' else None
BEAT = .5; DUR = 40
SC = [[0, 6, 'intro'], [6, 16, 'rank'], [16, 26, 'how'], [26, 32, 'triple'], [32, 40, 'cta']]
NS = len(SC); ST = {n: a for a, b, n in SC}

def D(s): return dt.date.fromisoformat(s)
def tr_date(d, up=True): return f"{d.day} {(AYLAR if up else AYK)[d.month - 1]}"
def dots(n): return f"{n:,}".replace(',', '.')

# ---------- günün verisi ----------
END = D(V['bitis']); LEFT = (END - TODAY).days
RET = V['donusler'][-1]; LST = RET['liste']; RD = D(RET['tarih'])
ai = next(i for i, r in enumerate(LST) if r[0] == 'ŞENGÜN'); AV = LST[ai][2]; RANK = ai + 1
TRI = [D(x) for x in V['uc_kat_gunleri']]
TODAY3 = TODAY in TRI; NEXT3 = next((d for d in TRI if d > TODAY), None)
if RANK > 5: gap_line = f"Taraftar oylamasında ilk 5'e {dots(LST[4][2] - AV)} oy uzakta."
else: gap_line = f"Taraftar oylamasında şu an ilk 5'te; farkı korumak için her gün oy."
if TODAY3: tri_line = 'Bugün 3 kat oy günü: verdiğin tek oy 3 sayılır!'
elif NEXT3: tri_line = f"Sıradaki 3 kat oy günü {tr_date(NEXT3, False)}: tek oy 3 sayılır."
else: tri_line = 'Starter seçiminde taraftar oyu %50 etkili.'
SUBS = [  # (başla, bitir, altyazı) — sahnelerle eş zamanlı
    (0.6, 6, 'All-Star oylamasında bugün son gün!' if LEFT == 0 else f"All-Star oylamasının bitmesine {LEFT} gün kaldı."),
    (6.3, 11, f"{tr_date(RD, False)} taraftar sonuçları: Alperen Batı'da {RANK}. sırada, {dots(AV)} oy."),
    (11, 16, gap_line),
    (16.3, 21, "Oy vermek için NBA App'i aç ya da NBA.com/vote adresine gir."),
    (21, 26, "Batı'dan 5 oyuncu seç, Alperen Şengün'ü unutma. Günde 1 oy."),
    (26.3, 32, tri_line),
    (32.3, 39.2, f"Her gün oy ver: son gün {tr_date(END, False)}."),
]

_f = {}
def F(k, s):
    if (k, s) not in _f: _f[(k, s)] = ImageFont.truetype(os.path.join(FD, FONTS[k]), s)
    return _f[(k, s)]
def cl(x, a=0., b=1.): return max(a, min(b, x))
def eo(x): x = cl(x); return 1 - (1 - x) ** 3
def eio(x): x = cl(x); return 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2
def ebk(x): x = cl(x); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
def A(c, a): return c + (int(255 * cl(a)),)
def lay(): l = Image.new('RGBA', (W, H), (0, 0, 0, 0)); return l, ImageDraw.Draw(l)
def tw(s, f, tr=0): return sum(f.getlength(c) for c in s) + tr * max(0, len(s) - 1) if tr else f.getlength(s)
def TT(d, x, y, s, f, fill, a=1., tr=0, an='l', va='m'):
    w = tw(s, f, tr); x0 = x - (w if an == 'r' else w / 2 if an == 'm' else 0)
    if not tr: d.text((x0, y), s, font=f, fill=A(fill, a), anchor='l' + va); return w
    for c in s: d.text((x0, y), c, font=f, fill=A(fill, a), anchor='l' + va); x0 += f.getlength(c) + tr
    return w
_tc = {}
def rev(dst, x, y, s, f, fill, k, an='l', stroke=0, tr=0):
    if k <= 0: return
    key = (s, f, fill, stroke, tr)
    if key not in _tc:
        x0, y0, x1, y1 = f.getbbox(s, stroke_width=stroke)
        w = int(tw(s, f, tr) + 2 * stroke + 8); h = y1 - y0 + 8
        im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        if stroke: d.text((stroke + 2 - x0, 4 - y0), s, font=f, fill=BG + (0,), stroke_width=stroke, stroke_fill=fill + (255,))
        elif tr: TT(d, 2 - x0, 4 - y0, s, f, fill, 1, tr, 'l', 'a')
        else: d.text((2 - x0, 4 - y0), s, font=f, fill=fill + (255,))
        _tc[key] = (im, -x0 + 2, -y0 + 4)
    im, ox, oy = _tc[key]; w, h = im.size
    px = x - (w if an == 'r' else w / 2 if an == 'm' else 0) + (ox - 2 if an == 'l' else 0)
    e = eo(k); dy = int((1 - e) * h)
    if h - dy <= 0: return
    dst.alpha_composite(im.crop((0, 0, w, h - dy)), (int(px), int(y + dy)))
def fit(s, k, size, mx):
    f = F(k, size)
    while size > 20 and tw(s, f) > mx: size -= 2; f = F(k, size)
    return f

def make_bg():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    t = y / H; stops = [(0, (30, 13, 70)), (.5, (66, 24, 112)), (.82, (150, 46, 92)), (1, (226, 96, 34))]   # gece moru → gün batımı
    a = np.zeros((H, W, 3), np.float32)
    for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
        m = ((t >= t0) & (t <= t1))[..., None]; u = ((t - t0) / (t1 - t0))[..., None]
        a = np.where(m, np.array(c0, np.float32) * (1 - u) + np.array(c1, np.float32) * u, a)
    g = np.exp(-(((x - 860) / 420) ** 2 + ((y - 420) / 420) ** 2)); a += g[..., None] * np.array([60, 30, -10])   # güneş ışığı
    a[(x.astype(int) - L) % 78 == 0] += 5
    return Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert('RGBA')
BGI = make_bg()
GRAIN = [Image.fromarray(np.random.default_rng(i).normal(128, 16, (H // 2, W // 2)).clip(0, 255).astype(np.uint8), 'L').resize((W, H)) for i in range(6)]

# ---------- köşe figürü (maç story'leriyle aynı) ----------
FIGH = 190; FIGB = 1604; FIGR = R + 6
def _fig():
    p = os.path.join(GDIR, 'kesik', 'kirmizi_11_penetre.png')
    if not os.path.exists(p): return None
    im = Image.open(p).convert('RGBA'); return im.resize((int(im.width * FIGH / im.height), FIGH), Image.LANCZOS)
FIG = _fig(); FIGL = (FIGR - FIG.width) if FIG else R
def figure(fr, t):
    if FIG is None: return
    a = eo((t - .7) / .5)
    if a <= 0: return
    ph = (t / BEAT) % 1; bob = 7 * abs(math.sin(math.pi * ph)); sq = 1 - .02 * (1 - abs(math.sin(math.pi * ph)))
    im = FIG if sq > .999 else FIG.resize((FIG.width, int(FIGH * sq)), Image.BILINEAR)
    if a < 1: im = im.copy(); im.putalpha(im.getchannel('A').point(lambda v: int(v * a)))
    y = int(FIGB - im.height - bob + 40 * (1 - a))
    l, d = lay(); cx = FIGR - FIG.width * .5
    d.ellipse([cx - 80 + bob * 2, FIGB - 6, cx + 80 - bob * 2, FIGB + 6], fill=(0, 0, 0, int(110 * a))); fr.alpha_composite(l)
    top = Image.new('RGBA', (W, H), (0, 0, 0, 0)); top.alpha_composite(im, (int(FIGR - im.width), y))
    fr.alpha_composite(top.crop((0, 0, W, FIGB)), (0, 0))

def chrome(fr, t):
    a = eo((t - .6) / .5)
    if a <= 0: return
    l, d = lay()
    TT(d, L, 276, 'ALPEREN ŞENGÜN', F('MS', 22), INK, a, 3)
    TT(d, L + tw('ALPEREN ŞENGÜN', F('MS', 22), 3) + 18, 276, '#28', F('MS', 22), RED, a, 3)
    TT(d, R, 276, 'ALL-STAR 2027 · OYLAMA', F('MS', 22), SUB, a, 2, 'r')
    g = 8; sw = (CWID - g * (NS - 1)) / NS
    for i, (s0, s1, n) in enumerate(SC):
        x = L + i * (sw + g); p = cl((t - s0) / (s1 - s0))
        d.rectangle([x, 304, x + sw, 307], fill=A(HAIR, a))
        if p > 0: d.rectangle([x, 304, x + sw * p, 307], fill=A(RED if p < 1 else INK, a * (1 if p < 1 else .5)))
    d.line([L, 1606, R, 1606], fill=A(HAIR, a), width=2)
    TT(d, L, 1636, '@demiralpgoals', F('MS', 22), INK, a, 1)
    TT(d, R, 1636, f"VERİ: NBA · {tr_date(TODAY)} {TODAY.year}", F('M', 20), SUB, a, 2, 'r')
    fr.alpha_composite(l)

def title(dst, t0, t, txt, sub=None):
    lt = t - t0; idx = next(i + 1 for i, (a_, b_, n_) in enumerate(SC) if a_ == t0)
    l, d = lay(); k0 = eo(lt / .3)
    TT(d, L, 372, f'{idx:02d}', F('MB', 24), RED, k0, 2); TT(d, L + 52, 372, f'/ {NS:02d}', F('M', 24), DIM, k0, 2)
    d.line([L + 150, 372, L + 150 + (R - L - 150) * eio(lt / .6), 372], fill=A(HAIR, 1), width=2)
    dst.alpha_composite(l)
    rev(dst, L - 4, 398, txt, fit(txt, 'D', 118, CWID), INK, (lt - .05) / .45)
    if sub: rev(dst, L, 538, sub, F('M', 24), SUB, (lt - .25) / .4, tr=2)

# ---------- altyazı ----------
SUBF = F('MS', 30); SUBX0 = L; SUBX1 = FIGL - 24
def wrap(s, f, mx):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if tw(c, f) <= mx or not cur: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]
def subtitle(fr, t):
    for a, b, s in SUBS:
        if a <= t < b: break
    else: return
    k = eo((t - a) / .25) * (1 - eo((t - (b - .2)) / .2))
    lines = wrap(s, SUBF, SUBX1 - SUBX0 - 48)
    # daktilo: karakterler ilk 0,9 sn'de akar
    n = sum(len(x) for x in lines); shown = int(n * cl((t - a) / .9))
    l, d = lay(); lh = 46; h = 30 + lh * len(lines); y0 = 1580 - h
    d.rounded_rectangle([SUBX0, y0, SUBX1, 1580], 10, fill=(22, 8, 44, int(190 * k)))
    d.rectangle([SUBX0, y0, SUBX0 + 6, 1580], fill=A(RED, k))
    c = 0
    for j, ln in enumerate(lines):
        vis = ln[:max(0, shown - c)]; c += len(ln)
        if vis: TT(d, SUBX0 + 28, y0 + 15 + lh * j + lh / 2, vis, SUBF, INK, k)
    fr.alpha_composite(l)

# ---------- sahneler ----------
def sc_intro(c, t):
    lt = t; l, d = lay()
    d.line([L, 560, L + CWID * eio(lt / .9), 560], fill=A(HAIR, 1), width=2)
    TT(d, L, 596, '2027 · PHOENIX', F('MS', 26), RED, eo((lt - .2) / .3), 3)
    TT(d, R, 596, 'TARAFTAR OYLAMASI', F('M', 24), SUB, eo((lt - .3) / .3), 3, 'r')
    c.alpha_composite(l)
    rev(c, L - 8, 336, 'ALL-STAR', fit('ALL-STAR', 'D', 210, CWID + 8), AMBER, (lt - .1) / .5)
    rev(c, L - 8, 640, 'ALPEREN', F('D', 200), INK, (lt - .3) / .5)
    rev(c, L - 8, 836, 'ŞENGÜN', F('D', 200), INK, (lt - .55) / .5, stroke=3)
    l, d = lay(); a = eo((lt - 1.0) / .4); y = 1190
    if LEFT == 0:
        TT(d, L - 6, y + 60, 'SON GÜN', F('D', 200), RED, a, 0, 'l', 's')
    else:
        num = str(max(LEFT, int(LEFT + 30 * (1 - eo((lt - 1.0) / 1.1)))))
        TT(d, L - 6, y + 70, num, F('D', 200), INK, a, 0, 'l', 's')
        x = L + tw(num, F('D', 200)) + 30
        TT(d, x, y - 40, 'GÜN KALDI', F('DX', 70), INK, a)
        TT(d, x, y + 30, f"SON GÜN {tr_date(END)}", F('MS', 26), SUB, a, 3)
    c.alpha_composite(l)
    l, d = lay(); a3 = eo((lt - 1.8) / .35)
    lab = 'BUGÜN 3 KAT OY' if TODAY3 else 'OY VER'
    wv = tw(lab, F('MB', 34), 6) + 56; d.rectangle([L, 1300, L + wv * a3, 1370], fill=A(RED, 1 if a3 > 0 else 0))
    if a3 > .6: TT(d, L + 28, 1335, lab, F('MB', 34), INK, (a3 - .6) / .4, 6)
    c.alpha_composite(l)

def sc_rank(c, t):
    t0 = ST['rank']; lt = t - t0
    title(c, t0, t, f"{RET['konferans']} · İLK {len(LST)}", f"{RET['baslik']} · {tr_date(RD)}")
    l, d = lay(); mx = LST[0][2]; y0 = 640; step = 74; bx0 = L + 420; bx1 = R
    for i, (nm, tm, v) in enumerate(LST):
        k = eo((lt - .4 - i * .12) / .4); y = y0 + i * step; me = i == ai
        if me:
            km = eo((lt - 2.0) / .4); d.rectangle([L - 16, y - 34, R + 8, y + 34], fill=A((112, 40, 78), km))
            d.rectangle([L - 16, y - 34, L - 10, y + 34], fill=A(RED, km))
        TT(d, L, y, f"{i + 1:02d}", F('MB', 24), RED if me else DIM, k, 1)
        TT(d, L + 56, y, nm, fit(nm, 'DX', 46, 250), INK if me else (205, 205, 210), k)
        TT(d, L + 320, y, tm, F('MS', 22), RED if tm == 'HOU' else SUB, k, 2)
        w = (bx1 - bx0 - 150) * v / mx * eo((lt - .5 - i * .12) / .8)
        d.rectangle([bx0, y - 9, bx0 + w, y + 9], fill=A(RED if me else BAR, k))
        TT(d, bx0 + w + 14, y, dots(int(v * eo((lt - .5 - i * .12) / .8))), F('MS', 22), INK if me else SUB, k)
        if i == 4:
            kl = eo((lt - 1.6) / .4); yl = y + step / 2
            for xx in range(L, R, 18): d.line([xx, yl, xx + 9, yl], fill=A(AMBER, kl), width=2)
            TT(d, R, yl + 16, 'İLK 5', F('MB', 18), AMBER, kl, 2, 'r', 'm')
    c.alpha_composite(l)

def sc_how(c, t):
    t0 = ST['how']; lt = t - t0
    title(c, t0, t, 'NASIL OY VERİLİR?', f"{tr_date(D(V['baslangic']))} – {tr_date(END)} · GÜNDE 1 OY")
    l, d = lay()
    for i, s in enumerate(V['nasil']):
        k = eo((lt - .4 - i * .7) / .4); y = 660 + i * 150
        d.line([L, y - 58, L + CWID * eio((lt - .3 - i * .7) / .5), y - 58], fill=A(HAIR, 1), width=2)
        TT(d, L, y + 4, f"{i + 1:02d}", F('D', 92), RED, k)
        TT(d, L + 140, y + 4, s, fit(s, 'DX', 62, R - L - 140), INK, k)
    k = eo((lt - 3.6) / .35); f = F('D', 110); s = 'NBA.COM/VOTE'; w = tw(s, f) + 60
    d.rectangle([L, 1230, L + w * k, 1370], fill=A(RED, 1 if k > 0 else 0))
    if k > .6: TT(d, L + 30, 1300, s, f, INK, (k - .6) / .4)
    c.alpha_composite(l)

def sc_triple(c, t):
    t0 = ST['triple']; lt = t - t0
    title(c, t0, t, '3 KAT OY GÜNLERİ', 'O GÜN VERİLEN TEK OY 3 SAYILIR')
    l, d = lay(); cw = CWID / 3
    for i, dd in enumerate(TRI):
        k = eo((lt - .3 - i * .15) / .35); x = L + (i % 3) * cw; y = 650 + (i // 3) * 170
        past = dd < TODAY; now = dd == TODAY; nxt = dd == NEXT3
        col = RED if now else AMBER if nxt else DIM if past else INK
        d.rectangle([x, y, x + cw - 20, y + 140], outline=A(col, k), width=3 if (now or nxt) else 2)
        if now: d.rectangle([x, y, x + cw - 20, y + 140], fill=A(RED, .9 * k))
        TT(d, x + 22, y + 70, tr_date(dd), F('DX', 56), INK if now else col, k)
        tag = 'BUGÜN' if now else 'SIRADAKİ' if nxt else 'GEÇTİ' if past else ''
        if tag: TT(d, x + 22, y + 118, tag, F('MB', 18), INK if now else col, k, 2)
        if past: d.line([x + 18, y + 70, x + cw - 40, y + 70], fill=A(DIM, k), width=3)
    yb = 1040; kb = eo((lt - 1.6) / .4)
    TT(d, L, yb, "STARTER SEÇİMİ", F('MS', 24), SUB, kb, 3)
    for i, (lab, key) in enumerate([('TARAFTAR', 'taraftar'), ('OYUNCULAR', 'oyuncu'), ('MEDYA', 'medya')]):
        v = V['agirlik'][key]; y = yb + 70 + i * 80; k = eo((lt - 1.8 - i * .2) / .4)
        TT(d, L, y, lab, F('DX', 48), INK if i == 0 else SUB, k)
        x0 = L + 280; x1 = R - 120
        d.rectangle([x0, y - 6, x1, y + 6], fill=A(HAIR, k))
        d.rectangle([x0, y - 6, x0 + (x1 - x0) * v / 100 * eo((lt - 1.9 - i * .2) / .6), y + 6], fill=A(RED if i == 0 else BAR, k))
        TT(d, R, y, f"%{v}", F('DX', 52), RED if i == 0 else SUB, k, 0, 'r')
    c.alpha_composite(l)

def sc_cta(c, t):
    t0 = ST['cta']; lt = t - t0
    rev(c, L - 6, 400, 'BUGÜN', F('D', 210), INK, (lt - .1) / .45)
    rev(c, L - 6, 610, 'OY VER', F('D', 210), RED, (lt - .35) / .45)
    l, d = lay(); k = eo((lt - .9) / .4)
    d.line([L, 870, R, 870], fill=A(HAIR, k), width=2)
    TT(d, L, 940, 'NBA.COM/VOTE', F('D', 96), INK, k)
    TT(d, L, 1030, 'YA DA NBA APP · ÜCRETSİZ NBA ID', F('MS', 26), SUB, k, 2)
    k2 = eo((lt - 1.6) / .4)
    TT(d, L, 1130, 'ALPEREN ŞENGÜN · HOU · BATI', F('DX', 56), INK, k2)
    TT(d, L, 1200, f"ALL-STAR MAÇI {V['mac']}", F('MS', 24), SUB, k2, 2)
    k3 = eo((lt - 2.4) / .4)
    TT(d, L, 1300, '@demiralpgoals', F('DX', 60), INK, k3)
    c.alpha_composite(l)

FN = {'intro': sc_intro, 'rank': sc_rank, 'how': sc_how, 'triple': sc_triple, 'cta': sc_cta}
def frame(t):
    fr = BGI.copy(); c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    cur = next(((a, b, n) for a, b, n in SC if a <= t < b), SC[-1]); a, b, n = cur; FN[n](c, t)
    ex = cl((t - (b - .22)) / .22) if n != 'cta' else 0
    if ex > 0:
        c = c.transform(c.size, Image.AFFINE, (1, 0, int(90 * eio(ex)), 0, 1, 0), Image.BILINEAR)
        c.putalpha(c.getchannel('A').point(lambda v: int(v * (1 - eio(ex)))))
    p = cl((t - a) / (b - a)); s = 1 + .018 * p
    if s > 1.001:
        cw_, ch_ = W / s, H / s; c = c.resize((W, H), Image.BILINEAR, box=((W - cw_) / 2, (H - ch_) * .42, (W + cw_) / 2, (H - ch_) * .42 + ch_))
    fr.alpha_composite(c); chrome(fr, t)
    for a_, b_, n_ in SC[1:]:
        q = t - a_ + .18
        if 0 <= q < .36:
            x = -200 + (W + 400) * eio(q / .36); l, d = lay()
            d.rectangle([x - 70, 0, x + 70, H], fill=RED + (235,)); d.rectangle([x - 110, 0, x - 72, H], fill=RED + (90,)); fr.alpha_composite(l)
    figure(fr, t); subtitle(fr, t)
    fo = cl((t - (DUR - .8)) / .8)
    if fo > 0: fr.alpha_composite(Image.new('RGBA', (W, H), (0, 0, 0, int(235 * fo))))
    rgb = fr.convert('RGB'); g = GRAIN[int(t * FPS) % 6]
    return Image.blend(rgb, Image.merge('RGB', [g, g, g]), .035)

if PLAN:
    json.dump({'dur': DUR, 'bpm': 120, 'sections': [[0, 6, 'intro'], [6, 16, 'groove'], [16, 26, 'full'], [26, 32, 'build'], [32, 38, 'full'], [38, 40, 'outro_tail']],
               'hits': [6, 16, 26, 32], 'whoosh': [16, 26, 32], 'shot_sfx': [],
               'gun': str(TODAY), 'kalan_gun': LEFT, 'sira': RANK, 'oy': AV, 'altyazi': [s for _, _, s in SUBS]}, open(PLAN, 'w'), ensure_ascii=False, indent=1)
if PREVIEW:
    os.makedirs('prev_oy', exist_ok=True)
    for t in PREVIEW: frame(t).save(f'prev_oy/t{t:05.2f}.jpg', quality=90)
    print('preview ok'); sys.exit()
n = int(DUR * FPS)
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for i in range(n):
    p.stdin.write(frame(i / FPS).tobytes())
    if i % 300 == 0: print(i, '/', n, flush=True)
p.stdin.close(); p.wait(); print('video ok', OUT)
