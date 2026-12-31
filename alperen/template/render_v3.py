# Alperen maç analizi story v3 — editoryal yayın grafiği (1080x1920, 30 fps)
# mac.json şeması v2 ile aynı. Kullanım: python3 render_v3.py mac.json <gorseller_dir> out.mp4 [preview t1 t2 ...]
import json, sys, math, subprocess, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
FD = os.path.join(HERE, 'fonts')
FONTS = {'D': 'BarlowCondensed-Black.ttf', 'DX': 'BarlowCondensed-ExtraBold.ttf', 'DS': 'BarlowCondensed-SemiBold.ttf',
         'DM': 'BarlowCondensed-Medium.ttf', 'M': 'IBMPlexMono-Medium.ttf', 'MS': 'IBMPlexMono-SemiBold.ttf', 'MB': 'IBMPlexMono-Bold.ttf'}
BG = (10, 11, 14); INK = (242, 240, 235); SUB = (132, 137, 148); DIM = (78, 82, 92); HAIR = (44, 47, 56)
RED = (218, 26, 64); MADE = (61, 220, 151); MISS = (255, 94, 94); AMBER = (255, 189, 72); BAR = (64, 68, 80)
L, R = 72, 1008; CWID = R - L
ONRED = INK; SUBN = (200, 200, 205)

cfg = json.load(open(sys.argv[1])); GDIR = sys.argv[2]; OUT = sys.argv[3]
PREVIEW = [float(x) for x in sys.argv[5:]] if len(sys.argv) > 4 and sys.argv[4] == 'preview' else None
BEAT = 60 / cfg.get('bpm', 120); JER = cfg.get('jersey', 'kirmizi')
TEMA = cfg.get('tema', 'acik')          # 'acik' (krem zemin, 31.12.2026 kullanıcı isteği) | 'koyu' (eski siyah)
LIGHT = TEMA == 'acik'
if LIGHT:
    BG = (243, 238, 229); INK = (22, 22, 28); SUB = (98, 100, 110); DIM = (160, 157, 160); HAIR = (212, 205, 194)
    MADE = (14, 150, 96); MISS = (214, 48, 60); AMBER = (190, 112, 0); BAR = (196, 190, 182); ONRED = (255, 255, 255); SUBN = (120, 120, 128)
M = cfg['match']; LN = cfg['line']; INS = cfg['insights']
AWAY = M['away'].lstrip('@'); ATH = M['away'].startswith('@')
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
def pct(v):
    m, a = (int(u) for u in v.split('/')); return m, a, (m / a if a else 0)

# ---------- metin ----------
def tw(s, f, tr=0): return sum(f.getlength(c) for c in s) + tr * max(0, len(s) - 1) if tr else f.getlength(s)
def TT(d, x, y, s, f, fill, a=1., tr=0, an='l', va='m'):
    """izli (letter-spaced) metin; an: l/m/r, va: m (orta) / s (taban)"""
    w = tw(s, f, tr); x0 = x - (w if an == 'r' else w / 2 if an == 'm' else 0)
    anc = 'l' + va
    if not tr: d.text((x0, y), s, font=f, fill=A(fill, a), anchor=anc); return w
    for c in s:
        d.text((x0, y), c, font=f, fill=A(fill, a), anchor=anc); x0 += f.getlength(c) + tr
    return w
_tc = {}
def rev(dst, x, y, s, f, fill, k, an='l', stroke=0, tr=0):
    """maske içinden yükselen metin. y = harf kutusunun tepesi."""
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

# ---------- rozet foto ----------
_ph = {}
def photo(name, size):
    k = (name, size)
    if k in _ph: return _ph[k]
    p = os.path.join(GDIR, f'b_{JER}_{name}.jpg')
    if not os.path.exists(p): p = sorted(glob.glob(os.path.join(GDIR, f'*_{JER}_*{name}.jpg')) or glob.glob(os.path.join(GDIR, f'*{name}*.jpg')))[0]
    im = Image.open(p).convert('RGB'); w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, int((h - s) * .15), (w - s) // 2 + s, int((h - s) * .15) + s)).resize((size * 2, size * 2), Image.LANCZOS)
    m = Image.new('L', (size * 4, size * 4), 0); ImageDraw.Draw(m).ellipse([0, 0, size * 4 - 1, size * 4 - 1], fill=255)
    m = m.resize((size * 2, size * 2), Image.LANCZOS)
    out = Image.new('RGBA', (size * 2 + 12, size * 2 + 12), (0, 0, 0, 0)); d = ImageDraw.Draw(out)
    d.ellipse([0, 0, size * 2 + 11, size * 2 + 11], outline=INK + (255,), width=3)
    out.paste(im, (6, 6), m)
    out = out.resize((size + 6, size + 6), Image.LANCZOS); _ph[k] = out; return out
def badge(dst, name, cx, cy, size, a=1., sc=1.):
    if a <= 0: return
    b = photo(name, size)
    if sc != 1: b = b.resize((max(1, int(b.width * sc)), max(1, int(b.height * sc))), Image.BILINEAR)
    if a < 1: b = b.copy(); b.putalpha(b.getchannel('A').point(lambda v: int(v * a)))
    dst.alpha_composite(b, (int(cx - b.width / 2), int(cy - b.height / 2)))

# ---------- zemin ----------
def make_bg():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    a = np.zeros((H, W, 3), np.float32) + np.array(BG, np.float32)
    g = np.exp(-(((x - 760) / 700) ** 2 + ((y - 520) / 760) ** 2))
    if LIGHT:
        a += g[..., None] * np.array([8, -10, -10])                                                             # hafif sıcak ışık
        v = ((x - 540) / 760) ** 2 + ((y - 960) / 1150) ** 2; a *= (1 - .10 * np.clip(v, 0, 1))[..., None]
        a[(x.astype(int) - L) % 78 == 0] -= 7
    else:
        a += g[..., None] * np.array([26, 6, 12])   # sıcak kırmızı ışık
        v = ((x - 540) / 760) ** 2 + ((y - 960) / 1150) ** 2; a *= (1 - .35 * np.clip(v, 0, 1))[..., None]          # vinyet
        a[(x.astype(int) - L) % 78 == 0] += 3                                                                       # 12 kolon grid
    return Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert('RGBA')
BGI = make_bg()
GRAIN = [Image.fromarray(np.random.default_rng(i).normal(128, 16, (H // 2, W // 2)).clip(0, 255).astype(np.uint8), 'L').resize((W, H)) for i in range(6)]

# ---------- saha ----------
S = 16.6; CX0 = L + (CWID - 50 * S) / 2; CY0 = 590; YMAX = 27
def cp(x, y): return (CX0 + x * S, CY0 + (y + 5.25) * S)
CW, CHt = int(50 * S), int((YMAX + 5.25) * S)
def zone_of(x, y, three=None):
    d = math.hypot(x - 25, y)
    if three is None: three = (abs(x - 25) > 22 and y < 8.95) or d > 23.75
    if three: return 'corner' if abs(x - 25) > 21 and y < 9 else ('left' if x < 17 else 'right' if x > 33 else 'top')
    return 'rim' if d <= 4.5 else ('paint' if d <= 14 and 17 <= x <= 33 else 'mid')
def make_court():
    k = 3; im = Image.new('RGBA', (CW * k, CHt * k), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    def P(x, y): return (x * S * k, (y + 5.25) * S * k)
    lw = 2 * k; col = (60, 60, 70, 170) if LIGHT else (200, 200, 205, 150); soft = (60, 60, 70, 80) if LIGHT else (200, 200, 205, 70)
    d.rectangle([*P(17, -5.25), *P(33, 13.75)], fill=(0, 0, 0, 10) if LIGHT else (255, 255, 255, 10), outline=col, width=lw)
    cx, cy = P(25, 13.75); r = 6 * S * k
    d.arc([cx - r, cy - r, cx + r, cy + r], 0, 180, fill=col, width=lw)
    for a0 in range(180, 360, 12): d.arc([cx - r, cy - r, cx + r, cy + r], a0, a0 + 6, fill=soft, width=lw)
    cx, cy = P(25, 0); r = 4 * S * k; d.arc([cx - r, cy - r, cx + r, cy + r], 0, 180, fill=col, width=lw)
    d.line([*P(3, -5.25), *P(3, 8.95)], fill=col, width=lw); d.line([*P(47, -5.25), *P(47, 8.95)], fill=col, width=lw)
    r = 23.75 * S * k; a0 = math.degrees(math.asin(8.95 / 23.75)); d.arc([cx - r, cy - r, cx + r, cy + r], a0, 180 - a0, fill=col, width=lw)
    d.line([*P(22, -1.25), *P(28, -1.25)], fill=INK + (230,), width=lw + k)
    r = .75 * S * k; d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 140, 60, 255), width=lw)
    d.line([0, 1, CW * k, 1], fill=col, width=lw)                       # dip çizgi
    for xx in (0, CW * k - lw): d.line([xx, 0, xx, CHt * k], fill=soft, width=lw)
    # alt kenarda solan ızgara
    return im.resize((CW, CHt), Image.LANCZOS)
COURT = make_court()
def zone_mask():
    ys, xs = np.mgrid[0:CHt, 0:CW].astype(np.float32)
    fx = xs / S; fy = ys / S - 5.25; d = np.hypot(fx - 25, fy)
    three = ((np.abs(fx - 25) > 22) & (fy < 8.95)) | (d > 23.75)
    z = np.full(fx.shape, 'mid', object)
    z[(d <= 14) & (fx >= 17) & (fx <= 33) & (fy <= 13.75)] = 'paint'; z[d <= 4.5] = 'rim'
    z[three & (fx < 17)] = 'left'; z[three & (fx > 33)] = 'right'; z[three & (fx >= 17) & (fx <= 33)] = 'top'
    z[three & (np.abs(fx - 25) > 21) & (fy < 9)] = 'corner'
    return z
ZM = zone_mask()
def zone_layer():
    Z = cfg['zones']; a = np.zeros((CHt, CW, 4), np.uint8)
    for k, v in Z.items():
        m, n, p = pct(v)
        if n == 0: continue
        c = MADE if p >= .5 else MISS
        a[ZM == k] = c + (int((22 if k in ('top', 'mid', 'left', 'right', 'corner') else 30) + 26 * min(n, 10) / 10),)
    return Image.fromarray(a, 'RGBA')
ZL = zone_layer()
ZNAME = {'rim': 'POTA DİBİ', 'paint': 'BOYALI ALAN', 'mid': 'ORTA MESAFE', 'left': 'ÜÇLÜK · SOL', 'top': 'ÜÇLÜK · ORTA', 'right': 'ÜÇLÜK · SAĞ', 'corner': 'ÜÇLÜK · KÖŞE'}

# ---------- köşedeki Alperen figürü (topla, sürekli) ----------
FIGH = 190; FIGB = 1604; FIGR = R + 6          # yükseklik, taban (alt çizgi), sağ kenar
def _fig():
    j = 'kirmizi' if JER == 'kirmizi' else 'siyah'
    p = os.path.join(GDIR, 'kesik', f'{j}_11_penetre.png')
    if not os.path.exists(p): return None
    im = Image.open(p).convert('RGBA'); w = int(im.width * FIGH / im.height)
    return im.resize((w, FIGH), Image.LANCZOS)
FIG = _fig()
def figure(fr, t):
    if FIG is None: return
    a = eo((t - .7) / .5)
    if a <= 0: return
    ph = (t / BEAT) % 1                                    # her vuruşta bir top sektirme ritmi
    bob = 7 * abs(math.sin(math.pi * ph)); sq = 1 - .02 * (1 - abs(math.sin(math.pi * ph)))
    im = FIG if sq > .999 else FIG.resize((FIG.width, int(FIGH * sq)), Image.BILINEAR)
    if a < 1: im = im.copy(); im.putalpha(im.getchannel('A').point(lambda v: int(v * a)))
    y = int(FIGB - im.height - bob + 40 * (1 - a))
    # zemin gölgesi
    l, d = lay(); cx = FIGR - FIG.width * .5
    d.ellipse([cx - 80 + bob * 2, FIGB - 6, cx + 80 - bob * 2, FIGB + 6], fill=(0, 0, 0, int(110 * a)))
    fr.alpha_composite(l)
    top = Image.new('RGBA', (W, H), (0, 0, 0, 0)); top.alpha_composite(im, (int(FIGR - im.width), y))
    # alt çizginin altında kalan kısım kesilir
    top = top.crop((0, 0, W, FIGB)); fr.alpha_composite(top, (0, 0))
FIGL = (FIGR - FIG.width) if FIG else R               # figürün sol kenarı; alt sağ köşede metin buraya kadar
def TF(d, x, y, s, size, fill, a):
    """içgörü satırı: figürün soluna sığacak şekilde küçülür"""
    mx = FIGL - 30 - x; f = F('MS', size)
    while size > 18 and tw(s, f, 1) > mx: size -= 1; f = F('MS', size)
    TT(d, x, y, s, f, fill, a, 1)

# ---------- sahne çerçevesi ----------
SC = cfg['scenes']; NS = len(SC); ST = {n: a for a, b, n in SC}; EN = {n: b for a, b, n in SC}
def chrome(fr, t):
    a = eo((t - .6) / .5)
    if a <= 0: return
    l, d = lay()
    TT(d, L, 276, 'ALPEREN ŞENGÜN', F('MS', 22), INK, a, 3)
    TT(d, L + tw('ALPEREN ŞENGÜN', F('MS', 22), 3) + 18, 276, '#28', F('MS', 22), RED, a, 3)
    sc = f"{M['home']} {M['hs']}–{M['as']} {AWAY}" if not ATH else f"{AWAY} {M['as']}–{M['hs']} {M['home']}"
    TT(d, R, 276, sc, F('MS', 22), SUB, a, 2, 'r')
    # sahne ilerleme çubuğu
    g = 8; sw = (CWID - g * (NS - 1)) / NS
    for i, (s0, s1, n) in enumerate(SC):
        x = L + i * (sw + g); p = cl((t - s0) / (s1 - s0))
        d.rectangle([x, 304, x + sw, 307], fill=A(HAIR, a))
        if p > 0: d.rectangle([x, 304, x + sw * p, 307], fill=A(RED if p < 1 else INK, a * (1 if p < 1 else .5)))
    # alt bilgi
    d.line([L, 1606, R, 1606], fill=A(HAIR, a), width=2)
    TT(d, L, 1636, '@demiralpgoals', F('MS', 22), INK, a, 1)
    TT(d, R, 1636, f"VERİ: ESPN · {M['date']}", F('M', 20), SUB, a, 2, 'r')
    fr.alpha_composite(l)

def title(dst, t0, t, idx, txt, sub=None, right=None):
    lt = t - t0
    idx = next((i + 1 for i, (a_, b_, n_) in enumerate(SC) if a_ == t0), idx)
    l, d = lay()
    k0 = eo(lt / .3)
    TT(d, L, 372, f'{idx:02d}', F('MB', 24), RED, k0, 2)
    TT(d, L + 52, 372, f'/ {NS:02d}', F('M', 24), DIM, k0, 2)
    d.line([L + 150, 372, L + 150 + (R - L - 150) * eio(lt / .6), 372], fill=A(HAIR, 1), width=2)
    dst.alpha_composite(l)
    rev(dst, L - 4, 398, txt, F('D', 118), INK, (lt - .05) / .45)
    if sub: rev(dst, L, 538, sub, F('M', 24), SUB, (lt - .25) / .4, tr=2)
    if right: right(dst, lt)

def pulse(d, x, y, k, col):
    if 0 < k < 1:
        rr = 16 + 46 * eo(k); d.ellipse([x - rr, y - rr, x + rr, y + rr], outline=A(col, .8 * (1 - k)), width=3)
def marker(d, x, y, made, k, blk=False):
    if k <= 0: return
    s = ebk(k)
    if made:
        r = 13 * s; d.ellipse([x - r, y - r, x + r, y + r], fill=A(MADE, 1), outline=A(BG, 1), width=2)
    else:
        r = 12 * s; d.ellipse([x - r, y - r, x + r, y + r], outline=A(MISS, 1), width=4)
        if blk: d.line([x - r * .7, y + r * .7, x + r * .7, y - r * .7], fill=A(MISS, 1), width=4)

def bar_row(d, y, lab, val, k, hl=None, lw=300, big=56):
    m, n, p = pct(val)
    TT(d, L, y, lab, F('MS', 24), SUB, k, 2)
    TT(d, L + lw, y, val, F('DX', big), INK, k)
    bx0 = L + lw + 170; bx1 = R - 110
    d.rectangle([bx0, y - 3, bx1, y + 3], fill=A(HAIR, k))
    col = hl or (MADE if p >= .5 else MISS if n else DIM)
    if n: d.rectangle([bx0, y - 3, bx0 + (bx1 - bx0) * p * eo(k), y + 3], fill=A(col, 1 if k > 0 else 0))
    TT(d, R, y, f'%{round(100 * p)}' if n else '—', F('MS', 26), col, k, 0, 'r')

# ---------- sahneler ----------
SHOT_T0 = cfg.get('shot_t0', 11.0); SHOT_DT = cfg.get('shot_dt', BEAT); ZT = cfg.get('zone_t', 20.0)

def sc_intro(c, t):
    lt = t; l, d = lay()
    # çizgiler
    gl = eio(lt / .9)
    d.line([L, 560, L + CWID * gl, 560], fill=A(HAIR, 1), width=2)
    d.line([L, 1385, L + CWID * eio((lt - .3) / .9), 1385], fill=A(HAIR, 1), width=2)
    TT(d, L, 596, f"{M['comp']} · {M['date']}", F('MS', 26), RED, eo((lt - .2) / .3), 3)
    TT(d, R, 596, M['venue'], F('M', 24), SUB, eo((lt - .3) / .3), 3, 'r')
    c.alpha_composite(l)
    rev(c, L - 8, 650, 'ALPEREN', F('D', 236), INK, (lt - .3) / .5)
    rev(c, L - 8, 880, 'ŞENGÜN', F('D', 236), INK, (lt - .55) / .5, stroke=3)
    # skor satırı
    l, d = lay(); a = eo((lt - 1.0) / .4)
    win = M['hs'] > M['as']; cnt = eo((lt - 1.0) / 1.1)
    y = 1240
    TT(d, L, y, M['home'], F('DX', 96), INK, a)
    TT(d, 500, y, str(int(M['hs'] * cnt)), F('D', 170), INK if win else SUB, a, 0, 'r')
    TT(d, 580, y, str(int(M['as'] * cnt)), F('D', 170), SUB if win else INK, a, 0, 'l')
    TT(d, R, y, AWAY, F('DX', 96), SUB, a, 0, 'r')
    d.line([524, y, 556, y], fill=A(SUB, a), width=6)
    TT(d, L, 1345, ('GALİBİYET' if win else 'MAĞLUBİYET') + ' · MAÇ SONU', F('MS', 22), MADE if win else MISS, a, 3)
    c.alpha_composite(l)
    # etiket
    l, d = lay(); a3 = eo((lt - 1.6) / .35)
    wv = tw('MAÇ ANALİZİ', F('MB', 34), 6) + 56
    d.rectangle([L, 1430, L + wv * a3, 1500], fill=A(RED, 1 if a3 > 0 else 0))
    if a3 > .6: TT(d, L + 28, 1465, 'MAÇ ANALİZİ', F('MB', 34), ONRED, (a3 - .6) / .4, 6)
    c.alpha_composite(l)

def sc_card(c, t):
    t0 = ST['card']; lt = t - t0
    def right(dst, lt):
        b = cfg.get('card_badge', '')
        if b:
            l, d = lay(); k = eo((lt - 2.4) / .3); f = F('DX', 40); w = tw(b, f, 2) + 36
            d.rectangle([R - w, 420, R - w + w * k, 478], fill=A(RED, 1 if k > 0 else 0))
            if k > .5: TT(d, R - w + 18, 449, b, f, ONRED, (k - .5) * 2, 2)
            dst.alpha_composite(l)
    title(c, t0, t, 2, 'MAÇ KARTI', f"{LN['min']} DAKİKA  ·  ARTI/EKSİ {LN['pm']}", right)
    l, d = lay()
    d.line([L, 600, R, 600], fill=A(HAIR, eo(lt / .4)), width=2)
    d.line([600, 630, 600, 600 + 500 * eio((lt - .2) / .6)], fill=A(HAIR, 1), width=2)
    k1 = eo((lt - .2) / .3)
    TT(d, L, 650, 'SAYI', F('MS', 24), SUB, k1, 3)
    TT(d, L - 6, 1080, str(int(LN['pts'] * eo((lt - .2) / .9))), F('D', 470), INK, k1, 0, 'l', 's')
    for j, (v, lab, sub) in enumerate([(LN['reb'], 'RİBAUND', f"{LN['oreb']} HÜCUM"), (LN['ast'], 'ASİST', f"{LN['to']} TOP KAYBI")]):
        kj = eo((lt - .45 - j * .25) / .3); y = 650 + j * 240
        TT(d, 640, y, lab, F('MS', 24), SUB, kj, 3)
        TT(d, 636, y + 190, str(int(v * eo((lt - .45 - j * .25) / .8))), F('D', 200), INK, kj, 0, 'l', 's')
        TT(d, 820, y + 150, sub, F('M', 22), SUB, kj, 1)
    d.line([L, 1150, R, 1150], fill=A(HAIR, eo((lt - 1.0) / .4)), width=2)
    rows = [('SAHA İÇİ', f"{LN['fgm']}/{LN['fga']}"), ('ÜÇLÜK', f"{LN['tpm']}/{LN['tpa']}"), ('SERBEST ATIŞ', f"{LN['ftm']}/{LN['fta']}")]
    for j, (lab, v) in enumerate(rows):
        bar_row(d, 1205 + j * 90, lab, v, eo((lt - 1.1 - j * .25) / .4), lw=290)
    k5 = eo((lt - 3.2) / .4)
    if cfg.get('card_line'):
        d.rectangle([L, 1478, L + 6, 1530], fill=A(AMBER, k5))
        TF(d, L + 26, 1504, cfg['card_line'], 28, AMBER, k5)
    c.alpha_composite(l)

def sc_map(c, t):
    t0 = ST['map']; lt = t - t0; shots = cfg['shots']
    cur = None
    for i, s in enumerate(shots):
        if t >= SHOT_T0 + i * SHOT_DT: cur = s['q']
    def right(dst, lt):
        l, d = lay(); k = eo((lt - .3) / .3)
        for q in range(1, 5):
            x = R - (4 - q) * 74 - 60; on = cur == q and t < ZT
            TT(d, x + 30, 460, f'Ç{q}', F('MB', 28), INK if on else DIM, k, 0, 'm')
            if on: d.rectangle([x + 6, 482, x + 54, 486], fill=A(RED, 1))
        dst.alpha_composite(l)
    title(c, t0, t, 3, 'ŞUT HARİTASI', f"{len(shots)} ŞUT  ·  ZAMAN SIRASIYLA", right)
    ca = eo((lt - .2) / .5)
    ct = COURT if ca >= 1 else COURT.copy()
    if ca < 1: ct.putalpha(ct.getchannel('A').point(lambda v: int(v * ca)))
    c.alpha_composite(ct, (int(CX0), CY0))
    zk = eo((t - ZT) / .6)
    if zk > 0:
        z = ZL if zk >= 1 else ZL.copy()
        if zk < 1: z.putalpha(z.getchannel('A').point(lambda v: int(v * zk)))
        c.alpha_composite(z, (int(CX0), CY0))
    l, d = lay(); n = made = 0; last = None
    for i, s in enumerate(shots):
        ts = SHOT_T0 + i * SHOT_DT
        if t < ts: continue
        n += 1; made += s['m']; last = s
        x, y = cp(s['x'], min(s['y'], YMAX - .6))
        marker(d, x, y, s['m'], cl((t - ts) / .25), 'BLOK' in s['tip'])
        pulse(d, x, y, (t - ts) / .5, MADE if s['m'] else MISS)
    c.alpha_composite(l)
    l, d = lay(); yb = CY0 + CHt + 40
    if t < ZT:
        k = eo((lt - .6) / .4)
        TT(d, L, yb + 10, 'SAHA İÇİ', F('MS', 22), SUB, k, 3)
        TT(d, L - 3, yb + 130, f'{made}/{n}', F('D', 120), INK, k, 0, 'l', 's')
        tp = [s for s in shots[:n] if s.get('three')]
        TT(d, L + 300, yb + 10, 'ÜÇLÜK', F('MS', 22), SUB, k, 3)
        TT(d, L + 297, yb + 130, f"{sum(s['m'] for s in tp)}/{len(tp)}", F('D', 120), INK, k, 0, 'l', 's')
        d.line([640, yb, 640, yb + 140], fill=A(HAIR, k), width=2)
        if last:
            TT(d, 668, yb + 12, f"Ç{last['q']} · {last['clk']}", F('MS', 22), SUB, k, 2)
            tip = last['tip'].replace(' · BLOK', '')
            TT(d, 666, yb + 66, tip, F('DX', 52 if len(tip) < 15 else 40), INK, k)
            TT(d, 668, yb + 120, f"{last['ft']} FT · " + ('BLOK · ' if 'BLOK' in last['tip'] else '') + ('İSABET' if last['m'] else 'KAÇTI'), F('MS', 24), MADE if last['m'] else MISS, k, 2)
        kl = eo((lt - 1.0) / .4)
        d.ellipse([L, yb + 190, L + 22, yb + 212], fill=A(MADE, kl)); TT(d, L + 34, yb + 201, 'İSABET', F('MS', 22), SUB, kl, 2)
        d.ellipse([L + 190, yb + 190, L + 212, yb + 212], outline=A(MISS, kl), width=4); TT(d, L + 224, yb + 201, 'KAÇAN', F('MS', 22), SUB, kl, 2)
    else:
        Z = cfg['zones']; keys = [k_ for k_ in ['rim', 'paint', 'mid', 'left', 'top', 'right', 'corner'] if k_ in Z and pct(Z[k_])[1] > 0]
        rh = 52 if len(keys) <= 5 else 44
        for j, k_ in enumerate(keys):
            bar_row(d, yb + 12 + j * rh, ZNAME[k_], Z[k_], eo((t - ZT - .2 - j * .18) / .35), lw=300, big=42)
        yi = yb + 12 + len(keys) * rh + 10
        ins = INS['map'][-1:] if len(keys) > 4 else INS['map']
        for j, s in enumerate(ins):
            kj = eo((t - ZT - 2.2 - j * .5) / .4)
            d.rectangle([L, yi + j * 56, L + 6, yi + j * 56 + 40], fill=A(AMBER, kj))
            TF(d, L + 26, yi + j * 56 + 20, s, 26, AMBER, kj)
    c.alpha_composite(l)

def sc_quarters(c, t):
    t0 = ST['quarters']; lt = t - t0; Q = cfg['quarters']
    title(c, t0, t, 4, 'ÇEYREK ÇEYREK', cfg.get('quarters_sub', 'ALPEREN SAYI · SAHA İÇİ'))
    mx = max(q['pts'] for q in Q); top = max(10, math.ceil(mx / 5) * 5)
    base = 1060; hmax = 400; l, d = lay()
    ka = eo(lt / .4)
    for v in range(0, top + 1, 5):
        y = base - hmax * v / top
        d.line([L + 56, y, R, y], fill=A(HAIR, ka), width=1 if v else 2)
        TT(d, L, y, str(v), F('M', 20), DIM, ka)
    cw = (R - L - 56) / 4
    for i, q in enumerate(Q):
        st = .3 + i * BEAT * .5; k = eo((lt - st) / .6); x = L + 56 + i * cw + cw / 2
        h = hmax * q['pts'] / top * k; hl = q['pts'] == mx; bw = 92
        d.rectangle([x - bw / 2, base - h, x + bw / 2, base], fill=A(RED if hl else BAR, cl(k * 4)))
        if k > 0: TT(d, x, base - h - 52, str(int(round(q['pts'] * k))), F('D', 92), INK if hl else SUBN, cl(k * 3), 0, 'm')
    # tablo
    rows = [('', [f"Ç{q['q']}" for q in Q]), ('FG', [q['fg'] for q in Q]), ('HOU', [str(q['team'][0]) for q in Q]), (AWAY, [str(q['team'][1]) for q in Q])]
    for r_, (lab, vals) in enumerate(rows):
        y = base + 50 + r_ * 56; kr = eo((lt - 1.4 - r_ * .15) / .35)
        if r_: d.line([L, y - 28, R, y - 28], fill=A(HAIR, kr), width=1)
        TT(d, L, y, lab, F('MS', 22), SUB, kr, 2)
        for i, v in enumerate(vals):
            x = L + 56 + i * cw + cw / 2
            if r_ >= 2:
                hs, as_ = Q[i]['team']; mine = (r_ == 2) == (hs > as_)
                col = INK if mine and hs != as_ else SUB
                if mine and hs != as_: d.rectangle([x - 40, y + 18, x + 40, y + 21], fill=A(MADE if r_ == 2 else MISS, kr))
                TT(d, x, y, v, F('DX', 44), col, kr, 0, 'm')
            else: TT(d, x, y, v, F('DX' if r_ == 0 else 'MS', 40 if r_ == 0 else 26), INK if r_ == 0 else SUB, kr, 0, 'm')
    for j, s in enumerate(INS['quarters']):
        kj = eo((lt - 3.0 - j * 1.0) / .4); y = 1395 + j * 64
        d.rectangle([L, y, L + 6, y + 42], fill=A(AMBER, kj))
        TF(d, L + 26, y + 21, s, 27, AMBER if j == 0 else INK, kj)
    c.alpha_composite(l)

def sc_ft(c, t):
    t0 = ST['ft']; lt = t - t0; fts = cfg['fts']
    title(c, t0, t, 5, 'SERBEST ATIŞ', f"{len(fts)} ATIŞ  ·  ZAMAN SIRASIYLA")
    l, d = lay()
    n = len(fts); per = min(n, 6); gap = CWID / per; r = min(46, gap * .34)
    for i, (q, clk, m) in enumerate(fts):
        k = cl((lt - .3 - i * BEAT / 2) / .3); cx = L + gap * (i % per) + gap / 2; cy = 700 + (i // per) * 190
        if k <= 0: continue
        s = ebk(k); rr = r * s
        if m: d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=A(MADE, 1))
        else: d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=A(MISS, 1), width=6)
        TT(d, cx, cy + r + 40, f'Ç{q} · {clk}', F('M', 20), SUB, k, 1, 'm')
    yb = 700 + ((n - 1) // per) * 190 + 150
    d.line([L, yb, R, yb], fill=A(HAIR, eo((lt - 1.2) / .4)), width=2)
    ak = eo((lt - 1.4) / .35); FC = MADE if LN['ftm'] / max(1, LN['fta']) >= .75 else MISS
    TT(d, L - 6, yb + 330, f"{LN['ftm']}/{LN['fta']}", F('D', 300), INK, ak, 0, 'l', 's')
    TT(d, R, yb + 120, f"%{round(100 * LN['ftm'] / max(1, LN['fta']))}", F('D', 150), FC, ak, 0, 'r')
    kj = eo((lt - 2.2) / .4); y = yb + 400
    d.rectangle([L, y, L + 6, y + 42], fill=A(AMBER, kj)); TF(d, L + 26, y + 21, INS['ft'], 27, AMBER, kj)
    c.alpha_composite(l)

def sc_play(c, t):
    t0 = ST['play']; lt = t - t0
    title(c, t0, t, 6, cfg.get('play_title', 'OYUN KURUCU PİVOT'), INS['play'][-1] if INS.get('play') else None)
    items = [tuple(x) for x in cfg['play_items']]
    for i, (ph, v, lab, sub) in enumerate(items):
        k = eo((lt - .3 - i * .5) / .35); y = 620 + i * 450
        l, d = lay()
        d.line([L, y, L + CWID * eio((lt - .2 - i * .5) / .5), y], fill=A(HAIR, 1), width=2)
        TT(d, L, y + 44, lab, F('MS', 26), SUB, k, 3)
        TT(d, L - 8, y + 380, str(int(int(v) * eo((lt - .3 - i * .5) / .8))), F('D', 340), INK, k, 0, 'l', 's')
        TT(d, 560, y + 250, sub, F('DX', 64), INK, k)
        c.alpha_composite(l)
        badge(c, ph, R - 80, y + 120, 130, k)

def sc_final(c, t):
    t0 = ST['final']; lt = t - t0; rec = INS['record']
    title(c, t0, t, 7, INS.get('record_title', 'MAÇIN ÖZETİ'))
    rev(c, L - 4, 600, rec[0], F('D', 130 if len(rec[0]) < 16 else 110), INK, (lt - .3) / .45)
    if len(rec) > 1: rev(c, L, 770, rec[1], F('DX', 76), SUB, (lt - .6) / .45)
    if len(rec) > 2:
        l, d = lay(); k = eo((lt - 1.0) / .35); f = F('DX', 70); w = tw(rec[2], f) + 48
        d.rectangle([L, 890, L + w * k, 985], fill=A(RED, 1 if k > 0 else 0))
        if k > .6: TT(d, L + 24, 937, rec[2], f, ONRED, (k - .6) / .4)
        c.alpha_composite(l)
    l, d = lay(); k = eo((lt - 1.8) / .4)
    d.line([L, 1080, R, 1080], fill=A(HAIR, k), width=2)
    stats = [(str(LN['pts']), 'SAYI'), (str(LN['reb']), 'RİBAUND'), (str(LN['ast']), 'ASİST'), (f"{LN['fgm']}/{LN['fga']}", 'SAHA İÇİ')]
    cw = CWID / 4
    for i, (v, lab) in enumerate(stats):
        ki = eo((lt - 1.9 - i * .12) / .35); x = L + i * cw
        if i: d.line([x, 1110, x, 1290], fill=A(HAIR, ki), width=1)
        TT(d, x + (24 if i else 0), 1240, v, F('D', 130 if i < 3 else 100), INK, ki, 0, 'l', 's')
        TT(d, x + (24 if i else 0), 1280, lab, F('MS', 20), SUB, ki, 2)
    k5 = eo((lt - 2.8) / .4)
    TT(d, L, 1420, '@demiralpgoals', F('DX', 64), INK, k5)
    TT(d, L, 1480, 'HER ALPEREN MAÇINDAN SONRA ANALİZ', F('M', 22), SUB, k5, 2)
    c.alpha_composite(l)

FN = {'intro': sc_intro, 'card': sc_card, 'map': sc_map, 'quarters': sc_quarters, 'ft': sc_ft, 'play': sc_play, 'final': sc_final}

def frame(t):
    fr = BGI.copy(); c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for a, b, n in SC:
        if a <= t < b or (n == 'final' and t >= b): cur = (a, b, n); break
    a, b, n = cur; FN[n](c, t)
    # çıkış: içerik sola kayar ve solar
    ex = cl((t - (b - .22)) / .22) if n != 'final' else 0
    if ex > 0:
        c = c.transform(c.size, Image.AFFINE, (1, 0, int(90 * eio(ex)), 0, 1, 0), Image.BILINEAR)
        c.putalpha(c.getchannel('A').point(lambda v: int(v * (1 - eio(ex)))))
    # yavaş kamera itişi
    p = cl((t - a) / (b - a)); s = 1 + .018 * p
    if s > 1.001:
        cw_, ch_ = W / s, H / s; c = c.resize((W, H), Image.BILINEAR, box=((W - cw_) / 2, (H - ch_) * .42, (W + cw_) / 2, (H - ch_) * .42 + ch_))
    fr.alpha_composite(c)
    chrome(fr, t)
    # sahne geçişi (figür şeridin üstünde kalır): kırmızı dikey şerit süpürmesi
    for a_, b_, n_ in SC[1:]:
        dt = t - a_ + .18
        if 0 <= dt < .36:
            x = -200 + (W + 400) * eio(dt / .36); l, d = lay()
            d.rectangle([x - 70, 0, x + 70, H], fill=RED + (235,)); d.rectangle([x - 110, 0, x - 72, H], fill=RED + (90,))
            fr.alpha_composite(l)
    figure(fr, t)
    fo = cl((t - (cfg['dur'] - .8)) / .8)
    if fo > 0: fr.alpha_composite(Image.new('RGBA', (W, H), (0, 0, 0, int(235 * fo))))
    rgb = fr.convert('RGB'); g = GRAIN[int(t * FPS) % 6]
    return Image.blend(rgb, Image.merge('RGB', [g, g, g]), .035)

if PREVIEW:
    os.makedirs('prev3', exist_ok=True)
    for t in PREVIEW: frame(t).save(f'prev3/t{t:05.2f}.jpg', quality=90)
    print('preview ok'); sys.exit()
n = int(cfg['dur'] * FPS)
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for i in range(n):
    p.stdin.write(frame(i / FPS).tobytes())
    if i % 300 == 0: print(i, '/', n, flush=True)
p.stdin.close(); p.wait(); print('video ok', OUT)
