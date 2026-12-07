"""v3 ses: vuruşa oturan özgün müzik (124 BPM, ilk karede başlar) + efektler. Donma anlarında müzik boğulur ve 'teyp durması' efekti çalar."""
import json, os, wave
import numpy as np
from music import make_music, lowpass
MATCH = os.environ.get('MATCH')
SR = 44100
rng = np.random.default_rng(11)
def env_noise(d, a, k):
    n = int(d * SR); t = np.arange(n) / SR; return rng.normal(0, 1, n) * np.exp(-t * k) * a
def kick(strong=False):
    n = int(.25 * SR); t = np.arange(n) / SR; f = 140 * np.exp(-t * 18) + 55
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (14 if strong else 22)) * .9 + rng.normal(0, 1, n) * np.exp(-t * 300) * .35) * (1 if strong else .6)
def impact():
    n = int(1.0 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (42 + 70 * np.exp(-t * 9)) * t) * np.exp(-t * 4) + rng.normal(0, 1, n) * np.exp(-t * 30) * .5) * .9
def whoosh(d=.35):
    n = int(d * SR); t = np.arange(n) / SR
    return lowpass(rng.normal(0, 1, n), 2500) * np.sin(np.pi * t / d) ** 2 * 1.4
def tick():
    n = int(.07 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 70) * .3
def tape(d=.45):
    n = int(d * SR); t = np.arange(n) / SR; f = 220 * (1 - t / d) ** 2 + 30
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .18 * (1 - t / d)
def roar(d=2.2):
    n = int(d * SR); t = np.arange(n) / SR
    y = lowpass(rng.normal(0, 1, n), 1800) - lowpass(rng.normal(0, 1, n), 200)
    return y * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .8) * 1.6
def whistle(d=.5):
    n = int(d * SR); t = np.arange(n) / SR; f = 2900 + 120 * np.sin(2 * np.pi * 28 * t)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * rng.normal(0, 1, n)) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .08) * .25
def add(buf, s, t, g=1.0):
    i = int(t * SR)
    if i < 0: s = s[-i:]; i = 0
    if i >= len(buf): return
    m = min(len(s), len(buf) - i); buf[i:i + m] += s[:m] * g

ev = json.load(open(f'audio_events_{MATCH}.json'))
total = ev['total']; n = int(total * SR)
mus = make_music(total, drop_t=0.02, outro_t=total - 3.0, bpm=ev.get('bpm', 124))[:n]
# donmalarda müzik boğulur (alçak geçiren + kısma)
muf = lowpass(mus, 500, 2)
k = np.zeros(n)
for e in ev['ev']:
    if e['type'] == 'freeze':
        i0, i1 = int(e['t'] * SR), int((e['t'] + e.get('d', 1.9)) * SR)
        r = int(.08 * SR); k[i0:i1] = 1
        k[max(0, i0 - r):i0] = np.maximum(k[max(0, i0 - r):i0], np.linspace(0, 1, i0 - max(0, i0 - r)))
k = np.convolve(k, np.ones(int(.05 * SR)) / int(.05 * SR), 'same')
buf = np.zeros(n + SR)
buf[:n] += (mus * (1 - k) + muf * k * .7) * 1.6
for e in ev['ev']:
    ty, t, g = e['type'], e['t'], e.get('g', 1)
    if ty == 'whoosh': add(buf, whoosh(), t - .12, g)
    elif ty == 'impact': add(buf, impact(), t, g * .6)
    elif ty == 'freeze': add(buf, tape(), t, g); add(buf, impact(), t, .45)
    elif ty == 'tick': add(buf, tick(), t, g)
    elif ty == 'kick': add(buf, kick(False), t, g)
    elif ty == 'shot': add(buf, kick(True), t, g)
    elif ty == 'roar': add(buf, roar(e.get('d', 2.2)), t, g * .5)
    elif ty == 'whistle': add(buf, whistle(e.get('d', .5)), t, g)
buf = buf[:n]
fo = int(.6 * SR); buf[-fo:] *= np.linspace(1, 0, fo)
buf = np.tanh(buf / (np.max(np.abs(buf)) + 1e-9) * 1.7) * .9
pcm = (buf * 32767).astype(np.int16)
with wave.open(f'audio_{MATCH}.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.stack([pcm, pcm], 1).tobytes())
print('audio3', round(total, 2))
