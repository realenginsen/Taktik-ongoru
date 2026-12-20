"""Seslendirme (OmniVoice) — iki adım:

  1) MATCH=<kod> python3 voice.py gen   (render'dan ÖNCE)
     matches/<kod>.js içindeki M.vo metinlerinden sahne sahne anlatım üretir:
       vo_<kod>/<sahne>.wav  +  vo_<kod>.js (window.VO: sahne süreleri + kelime zamanları)
     engine.js bu dosyayı okur: sahne süresi anlatıma göre uzar, altyazı kelime kelime yanar.
  2) MATCH=<kod> python3 voice.py mix   (render.py full + audio.py'den SONRA)
     audio_<kod>.wav üstüne anlatımı bindirir (müzik anlatım sırasında kısılır) -> audio_<kod>_vo.wav

Ses: ../voice/config.json  mode "clone" = ../voice/ref.wav (+ ref.txt) klonu, "design" = tarifle anlatıcı, "off" = kapalı.
Tek sahneyi düzeltmek: VO_ONLY=hook,s3 MATCH=<kod> python3 voice.py gen (diğer sahneler korunur).
Çıkış kodu 2: anlatım kapalı ya da model erişilemedi -> vo_<kod>.js üretilmez, video anlatımsız yapılır.

Metin: M.vo = { intro, context, lineups, cards, s1, s2, .., pred } — ekranda görünen{okunan} yazımı: "2-0{iki sıfır}", "Savić{Saviç}".
"""
import json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
MATCH = os.environ.get('MATCH')
VDIR = os.path.join(HERE, '..', 'voice')
SR = 44100
LEAD = 0.30          # sahne başından anlatıma kadar (engine.js VO_LEAD ile aynı)
GAP = 0.16           # cümleler arası boşluk
SPEED = float(os.environ.get('VO_SPEED', '1.0'))   # >1 hızlandırır (1.08 üstü anlaşılırlığı düşürüyor)
SPEED_SC = [x for x in os.environ.get('VO_SPEED_SCENES', '').split(',') if x]   # VO_SPEED yalnız bu sahnelere (boşsa hepsine)
DUCK_DB = -11.0

def load_match():
    js = ("global.window=global;const fs=require('fs');eval(fs.readFileSync(process.argv[1],'utf8'));"
          "console.log(JSON.stringify({vo:M.vo||{},mood:M.voMood||{}}))")
    return json.loads(subprocess.check_output(['node', '-e', js, os.path.join(HERE, 'matches', MATCH + '.js')]))

def read_wav(p):
    with wave.open(p) as w:
        ch, sr, n = w.getnchannels(), w.getframerate(), w.getnframes()
        x = np.frombuffer(w.readframes(n), np.int16).astype(np.float32) / 32768
    return x.reshape(-1, ch), sr

def write_wav(p, x, sr=SR, ch=1):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(p, 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())

def resample(x, sr_in, sr_out):
    from scipy.signal import resample_poly
    from math import gcd
    g = gcd(sr_in, sr_out)
    return resample_poly(x, sr_out // g, sr_in // g).astype(np.float32)

def atempo(x, f):
    if abs(f - 1) < 1e-3: return x
    a, b = os.path.join(HERE, '_t_in.wav'), os.path.join(HERE, '_t_out.wav')
    write_wav(a, x)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a, '-filter:a', f'atempo={f:.3f}', b], check=True)
    y, _ = read_wav(b); os.remove(a); os.remove(b)
    return y[:, 0]

def trim(x, thr=0.02, pad=0.04):
    env = np.convolve(np.abs(x), np.ones(441) / 441, 'same')
    idx = np.where(env > thr * env.max())[0]
    if not len(idx): return x
    i0, i1 = max(0, idx[0] - int(pad * SR)), min(len(x), idx[-1] + int(pad * SR))
    return x[i0:i1]

def sentences(s):
    parts = re.split(r'(?<=[.!?…])\s+', s.strip())
    return [p for p in parts if p.strip()]

BR = re.compile(r'(\S+?)\{([^}]*)\}')
def disp(s): return BR.sub(r'\1', s)      # ekranda: "Savić{Saviç}" -> Savić
def spk(s): return BR.sub(r'\2', s)       # okunan:  "Savić{Saviç}" -> Saviç

def syll(w):
    return max(1, len(re.findall(r'[aeıioöuüâîûAEIİOÖUÜ]', w)))

def align(words, clip, wmodel):
    """Senaryo kelimelerine (doğru yazım) Whisper zamanlarını karakter oranıyla eşle; yoksa hece oranı."""
    dur = len(clip) / SR
    if wmodel is not None:
        try:
            x16 = resample(clip, SR, 16000)
            segs, _ = wmodel.transcribe(x16, language='tr', word_timestamps=True, beam_size=1)
            ww = [(re.sub(r'\W', '', w.word), w.start, w.end) for s in segs for w in s.words]
            ww = [w for w in ww if w[0]]
            if ww:
                cum, c = [], 0
                for t, s0, e0 in ww: cum.append(c); c += len(t)
                tot_w = c
                sw = [re.sub(r'\W', '', w) or w for w in words]
                tot_s = sum(len(w) for w in sw); pos = 0; out = []
                for w, s in zip(words, sw):
                    p = pos / tot_s * tot_w
                    k = max(i for i in range(len(ww)) if cum[i] <= p) if p >= 0 else 0
                    t0 = ww[k][1] + (p - cum[k]) / max(1, len(ww[k][0])) * (ww[k][2] - ww[k][1])
                    out.append([w, round(float(t0), 3)]); pos += len(s)
                for i in range(len(out)):
                    out[i].append(out[i + 1][1] if i + 1 < len(out) else round(min(dur, ww[-1][2]), 3))
                return out
        except Exception as e:
            print('align fallback', repr(e)[:120])
    sy = [syll(w) for w in words]; tot = sum(sy); t = 0.0; out = []
    for w, s in zip(words, sy):
        d = dur * s / tot; out.append([w, round(t, 3), round(t + d, 3)]); t += d
    return out

MOOD_DEFAULT = {   # sahne -> referans ses (voice/config.json "refs" içindeki ad); yoksa "default"
    'cover': 'enerjik', 'hook': 'enerjik', 'intro': 'enerjik',
    'table': 'analiz', 'context': 'analiz', 'shape': 'analiz', 'lineups': 'analiz', 'cards': 'analiz',
    'duel': 'merak', 'verdict': 'tahmin', 'pred': 'tahmin', 'cta': 'kapanis'}
def mood_of(nm, cfg, over):
    m = over.get(nm) or (cfg.get('scene_mood') or {}).get(nm) or MOOD_DEFAULT.get(nm) or \
        ('analiz' if nm.startswith(('stat', 's')) else 'default')
    return m if m in (cfg.get('refs') or {}) else 'default'

def lexicon(s):
    """voice/lexicon.json: {"words": {"Haaland": "Haland"}, "regex": [["desen", "yerine"]]} — okunuşa uygulanır."""
    p = os.path.join(VDIR, 'lexicon.json')
    if not os.path.exists(p): return s
    L = json.load(open(p, encoding='utf8'))
    for w, r in (L.get('words') or {}).items(): s = re.sub(r'(?<![\wçğıöşüÇĞİÖŞÜ])' + re.escape(w), r, s)
    for pat, r in (L.get('regex') or []): s = re.sub(pat, r, s)
    return s

_BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
_ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan']
def tr_num(n):
    n = int(n)
    if n == 0: return 'sıfır'
    if n >= 1000: return str(n)
    y, r = divmod(n, 100)
    return (('' if y == 1 else _BIR[y]) + 'yüz' if y else '') + _ON[r // 10] + _BIR[r % 10]
def norm(s):
    s = re.sub(r'\d+', lambda m: tr_num(m.group()), s)
    s = s.replace('İ', 'i').replace('I', 'ı').lower()
    return re.sub(r'[^a-zçğıöşüâîû0-9]', '', s)

def qc(text, clip, wmodel):
    """Okunuş metniyle Whisper dökümünü karşılaştır + uzayan/yutulan kelime kontrolü. Puan 0..1 (yüksek iyi)."""
    if wmodel is None: return 1.0, ''
    from difflib import SequenceMatcher
    segs, _ = wmodel.transcribe(resample(clip, SR, 16000), language='tr', word_timestamps=True, beam_size=1)
    ws = [(w.word.strip(), w.start, w.end) for sg in segs for w in sg.words if w.word.strip()]
    hyp = ''.join(w for w, _, _ in ws)
    sim = SequenceMatcher(None, norm(text), norm(hyp)).ratio()
    rates = [(e - st) / syll(w) for w, st, e in ws if e > st]
    bad = ''
    if rates:
        med = float(np.median(rates))
        long_ = [w for w, st, e in ws if (e - st) / syll(w) > max(3.0 * med, .55)]
        if long_: bad = 'uzayan: ' + ','.join(long_)
        sps = sum(syll(w) for w, _, _ in ws) / max(.5, ws[-1][2] - ws[0][1])
        if sps > 8.5: bad += ' çok hızlı %.1f hece/sn' % sps
        if sps < 3.0: bad += ' çok yavaş %.1f hece/sn' % sps
    return sim - (.15 if bad else 0), bad + (' | ' + hyp if sim < .8 or bad else '')

def gen():
    data = load_match(); vo = data['vo']; over = data.get('mood') or {}
    if not vo: sys.exit('matches/%s.js içinde M.vo yok' % MATCH)
    cfg_p = os.path.join(VDIR, 'config.json')
    cfg = json.load(open(cfg_p)) if os.path.exists(cfg_p) else {'mode': 'clone'}
    if cfg.get('mode') == 'off':
        print('VOICE_UNAVAILABLE anlatım kapalı (voice/config.json mode=off)'); sys.exit(2)
    try:
        import torch
        from omnivoice import OmniVoice
        torch.set_num_threads(os.cpu_count() or 2)
        model = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='cpu', dtype=torch.float32)
        prompts = {}
        if cfg.get('mode') == 'design':
            prompts['default'] = dict(instruct=cfg.get('instruct', 'male, middle-aged, low pitch'))
        else:
            refs = dict(cfg.get('refs') or {}); refs.setdefault('default', {'wav': 'ref.wav', 'txt': 'ref.txt'})
            for name, r in refs.items():
                wav, txt = os.path.join(VDIR, r['wav']), os.path.join(VDIR, r.get('txt', ''))
                if not os.path.exists(wav): continue
                rt = open(txt, encoding='utf8').read().strip() if r.get('txt') and os.path.exists(txt) else None
                prompts[name] = dict(voice_clone_prompt=model.create_voice_clone_prompt(ref_audio=wav, ref_text=rt) if rt else model.create_voice_clone_prompt(ref_audio=wav))
            cfg['refs'] = {k: v for k, v in refs.items() if k in prompts}
    except Exception as e:
        print('VOICE_UNAVAILABLE', repr(e)[:400]); sys.exit(2)
    try:
        from faster_whisper import WhisperModel
        wmodel = WhisperModel('small', device='cpu', compute_type='int8')
    except Exception as e:
        print('whisper yok, hece oranıyla hizalanacak', repr(e)[:120]); wmodel = None

    only = [x for x in os.environ.get('VO_ONLY', '').split(',') if x]   # yalnız bu sahneleri yeniden üret (diğerleri korunur)
    if only: vo = {k: v for k, v in vo.items() if k in only}
    items = [(nm, s) for nm, txt in vo.items() if txt and txt.strip() for s in sentences(txt)]
    moods = [mood_of(nm, cfg, over) if cfg.get('mode') != 'design' else 'default' for nm, _ in items]
    spoken = [lexicon(spk(s)) for _, s in items]
    steps = int(os.environ.get('VO_STEPS', '32'))
    batch = int(os.environ.get('VO_BATCH', '4'))
    tries = int(os.environ.get('VO_TRIES', '3'))
    best = [None] * len(items)          # (puan, ses, not)
    todo = list(range(len(items)))
    for attempt in range(tries):
        if not todo: break
        torch.manual_seed(1234 + attempt * 97)
        for mood in sorted(set(moods[i] for i in todo)):
            idx = [i for i in todo if moods[i] == mood]
            for j in range(0, len(idx), batch):
                part = idx[j:j + batch]
                kw = {key: [val] * len(part) for key, val in prompts[mood].items()}
                outs = model.generate(text=[spoken[i] for i in part], language=['tr'] * len(part), num_step=steps, **kw)
                for i, a in zip(part, outs):
                    x = trim(resample(np.asarray(a, np.float32).ravel(), 24000, SR))
                    sc, note = qc(spoken[i], x, wmodel)
                    if best[i] is None or sc > best[i][0]: best[i] = (sc, x, note)
                print(f'deneme {attempt + 1}: {mood} {min(j + batch, len(idx))}/{len(idx)}', flush=True)
        todo = [i for i in range(len(items)) if best[i][0] < .82]
        for i in todo: print(f'  tekrar üretilecek ({best[i][0]:.2f}): {spoken[i]} -> {best[i][2]}', flush=True)
    for i in todo: print(f'UYARI zayıf cümle ({best[i][0]:.2f}): {spoken[i]} -> {best[i][2]}', flush=True)

    os.makedirs(os.path.join(HERE, 'vo_' + MATCH), exist_ok=True)
    out = {}
    for nm in vo:
        segs = [(s, best[k][1]) for k, (n2, s) in enumerate(items) if n2 == nm]
        if not segs: continue
        clip, words, t = [], [], 0.0
        for s, x in segs:
            x = atempo(x, SPEED if (not SPEED_SC or nm in SPEED_SC) else 1.0)
            ws = align(disp(s).split(), x, wmodel)
            words += [[w, round(t0 + t, 3), round(t1 + t, 3)] for w, t0, t1 in ws]
            clip.append(x); clip.append(np.zeros(int(GAP * SR), np.float32)); t += len(x) / SR + GAP
        y = np.concatenate(clip[:-1])
        y = np.tanh(y / (np.max(np.abs(y)) + 1e-9) * 1.4) / np.tanh(1.4) * 0.92   # hafif kompresyon
        write_wav(os.path.join(HERE, 'vo_' + MATCH, nm + '.wav'), y)
        out[nm] = {'dur': round(len(y) / SR, 3), 'words': words}
        print(f'{nm}: {len(y)/SR:.1f}s', flush=True)
    vjs = os.path.join(HERE, f'vo_{MATCH}.js')
    if only and os.path.exists(vjs):
        old = json.loads(open(vjs, encoding='utf8').read().split('=', 1)[1].strip().rstrip(';'))['scenes']
        old.update(out); out = old
    with open(vjs, 'w', encoding='utf8') as f:
        f.write('window.VO = ' + json.dumps({'lead': LEAD, 'scenes': out}, ensure_ascii=False) + ';\n')
    print('voice gen ok')

def mix():
    vjs = os.path.join(HERE, f'vo_{MATCH}.js')
    if not os.path.exists(vjs): print('VOICE_UNAVAILABLE vo dosyası yok'); sys.exit(2)
    ev = json.load(open(os.path.join(HERE, f'audio_events_{MATCH}.json')))
    starts = {d['name']: d['t'] for d in ev['drops']}
    m, sr = read_wav(os.path.join(HERE, f'audio_{MATCH}.wav'))
    n = len(m); voice = np.zeros(n, np.float32)
    for nm, t0 in starts.items():
        p = os.path.join(HERE, 'vo_' + MATCH, nm + '.wav')
        if not os.path.exists(p): continue
        x, _ = read_wav(p); x = x[:, 0]
        i0 = int((t0 + LEAD) * SR); k = min(len(x), n - i0)
        if k > 0: voice[i0:i0 + k] += x[:k]
    act = (np.abs(voice) > 1e-3).astype(np.float32)
    k = int(0.3 * SR); act = np.clip(np.convolve(act, np.ones(k) / k, 'same') * 4, 0, 1)
    k2 = int(0.4 * SR); act = np.convolve(act, np.ones(k2) / k2, 'same')
    g = 10 ** (DUCK_DB * act / 20)
    out = m * g[:, None] + voice[:, None] * 1.0
    out = np.tanh(out * 1.1) * 0.95
    pcm = (np.clip(out, -1, 1) * 32767).astype(np.int16)
    with wave.open(os.path.join(HERE, f'audio_{MATCH}_vo.wav'), 'wb') as w:
        w.setnchannels(m.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())
    print('voice mix ok')

if __name__ == '__main__':
    if not MATCH: sys.exit('MATCH=<kod> gerekli')
    {'gen': gen, 'mix': mix}[sys.argv[1] if len(sys.argv) > 1 else 'gen']()
