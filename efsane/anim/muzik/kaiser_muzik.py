"""MEĞER · Kaiser için özgün müzik: "Kaiser Sambası" (sinsi pizzicato + bossa gitar + samba vurmalıları)
Tamamen özgün beste, telif/atıf gerekmez. Üretim: python3 kaiser_muzik.py → kaiser_samba.mid → fluidsynth (FluidR3_GM) → kaiser_samba.wav
"""
import mido, subprocess, random
random.seed(7)
BPM = 112; TPB = 480; BAR = TPB * 4; E = TPB // 2; S = TPB // 4
mid = mido.MidiFile(ticks_per_beat=TPB)
tracks = {}
def tr(name, ch, prog, vol=100, pan=64):
    t = mido.MidiTrack(); mid.tracks.append(t)
    t.append(mido.MetaMessage('track_name', name=name))
    if ch != 9: t.append(mido.Message('program_change', channel=ch, program=prog, time=0))
    t.append(mido.Message('control_change', channel=ch, control=7, value=vol, time=0))
    t.append(mido.Message('control_change', channel=ch, control=10, value=pan, time=0))
    t.append(mido.Message('control_change', channel=ch, control=91, value=40, time=0))  # reverb
    tracks[name] = (t, ch, [])
    return name
def note(name, start, dur, pitch, vel):
    tracks[name][2].append((start, 1, pitch, vel)); tracks[name][2].append((start + max(1, dur), 0, pitch, 0))
def flush():
    for name, (t, ch, ev) in tracks.items():
        ev.sort(key=lambda e: (e[0], e[1])); now = 0
        for at, on, p, v in ev:
            t.append(mido.Message('note_on' if on else 'note_off', channel=ch, note=p, velocity=v, time=at - now)); now = at

tr('pizz', 0, 45, 92, 50); tr('gtr', 1, 24, 88, 80); tr('bass', 2, 32, 105, 64)
tr('clar', 3, 71, 92, 70); tr('flute', 4, 73, 78, 56); tr('perc', 9, 0, 100, 64)
N = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'Bb': 10, 'B': 11}
def p(n, o): return 12 * (o + 1) + N[n]
CH = {'Dm': ['D', 'F', 'A', 'C'], 'Gm': ['G', 'Bb', 'D', 'F'], 'A7': ['A', 'C#', 'E', 'G'], 'G7': ['G', 'B', 'D', 'F'],
      'Cmaj7': ['C', 'E', 'G', 'B'], 'F': ['F', 'A', 'C', 'E'], 'D7': ['D', 'F#', 'A', 'C'], 'C7': ['C', 'E', 'G', 'Bb'], 'Bb': ['Bb', 'D', 'F', 'A']}
PA = ['Dm', 'Dm', 'Gm', 'A7']; PB = ['Dm', 'G7', 'Cmaj7', 'A7']; PC = ['F', 'D7', 'Gm', 'C7']; PD = ['Bb', 'A7', 'Dm', 'A7']
# bölümler: (akor dizisi, katmanlar)
FORM = [(PA, 'pz sh st'), (PA, 'pz sh st bs'), (PB, 'pz gt bs sh st cl'), (PB, 'pz gt bs sh st cl'),
        (PA, 'pz gt bs sh cu'), (PC, 'pz gt bs sh su ag tb fl'), (PC, 'gt bs sh su ag tb cl'), (PD, 'pz gt bs sh su cl'),
        (PA, 'pz sh st'), (PB, 'pz gt bs sh st cl'), (PC, 'pz gt bs sh su ag tb fl'), (PD, 'pz gt bs sh su ag cl'),
        (PA, 'pz gt bs sh cu'), (PB, 'pz gt bs sh st cl'), (PC, 'gt bs sh su ag tb fl cl'), (PD, 'pz gt bs sh su cl')]
MOTIF = [(0, 'A', 4, 1), (1, 'G#', 4, 1), (2, 'A', 4, 1), (4, 'F', 4, 1), (6, 'D', 4, 2), (9, 'E', 4, 1), (10, 'F', 4, 1), (11, 'E', 4, 1), (12, 'D', 4, 1), (13, 'C#', 4, 3)]
MOTIF2 = [(0, 'D', 5, 1), (2, 'C', 5, 1), (3, 'A', 4, 1), (4, 'Bb', 4, 2), (7, 'A', 4, 1), (8, 'G', 4, 1), (10, 'F', 4, 1), (11, 'E', 4, 1), (12, 'F', 4, 2), (14, 'E', 4, 2)]
FL = [(0, 'A', 5, 2), (3, 'C', 6, 1), (4, 'A', 5, 1), (6, 'F', 5, 2), (10, 'G', 5, 1), (11, 'A', 5, 1), (12, 'E', 5, 4)]
bar = 0
for prog, layers in FORM:
    L = layers.split()
    for k, c in enumerate(prog):
        t0 = bar * BAR; r = CH[c]; root = r[0]
        if 'pz' in L:  # sinsi pizzicato: x . x x . x . x
            pat = [0, 2, 3, 5, 7]; seq = [p(root, 3), p(r[1], 3), p(r[2], 3), p(r[1], 3), p(r[2], 3)]
            for i, s in enumerate(pat): note('pizz', t0 + s * E, E // 2, seq[i] + (12 if k % 2 and i == 4 else 0), 78 + random.randint(-6, 6))
        if 'bs' in L:  # samba bas: 1, (2&), 3, (4&)
            for s, d, n_, v in [(0, E, root, 92), (3, S * 2, r[2], 72), (4, E, root, 88), (7, S * 2, r[2], 70)]:
                note('bass', t0 + s * E, d, p(n_, 2), v)
        if 'gt' in L:  # bossa gitar senkop
            for s in [0, 3, 6, 10, 12]:
                for j, n_ in enumerate(r[1:] + [root]): note('gtr', t0 + s * S, S * 2, p(n_, 4) - (12 if j == 3 else 0), 58 + random.randint(-5, 5))
        if 'cl' in L:
            mot = MOTIF if k % 2 == 0 else MOTIF2
            if (bar % 4) in (0, 2):
                for s, n_, o, d in mot: note('clar', t0 + s * S, d * S, p(n_, o), 82 + random.randint(-6, 4))
        if 'fl' in L and k == 1:
            for s, n_, o, d in FL: note('flute', t0 + s * S, d * S, p(n_, o), 70)
        # vurmalılar
        if 'sh' in L:
            for s in range(16): note('perc', t0 + s * S, S, 70, 38 + (18 if s % 4 == 2 else 0) + random.randint(-5, 5))  # maraka
        if 'st' in L:
            for s in [0, 3, 6, 10, 12]: note('perc', t0 + s * S, S, 37, 62)  # side stick (bossa klave)
        if 'su' in L:
            note('perc', t0, E, 43, 70); note('perc', t0 + 2 * TPB, E, 41, 100)  # surdo yerine yer tomları
            note('perc', t0 + 3 * TPB + E, S, 41, 60)
        if 'ag' in L:
            for s, n_ in [(0, 67), (2, 68), (3, 67), (6, 68), (8, 67), (10, 68), (11, 67), (14, 68)]: note('perc', t0 + s * S, S, n_, 58)
        if 'tb' in L:
            for s in [2, 6, 10, 14]: note('perc', t0 + s * S, S, 54, 46)
        if 'cu' in L and k in (1, 3):
            for s, n_ in [(8, 79), (10, 78), (12, 79), (13, 78)]: note('perc', t0 + s * S, S, n_, 70)  # cuíca
        bar += 1
# son: D minör vuruş
t0 = bar * BAR
for n_ in ['D', 'F', 'A']: note('gtr', t0, TPB * 2, p(n_, 4), 70)
note('bass', t0, TPB * 2, p('D', 2), 100); note('pizz', t0, E, p('D', 3), 90); note('perc', t0, E, 43, 90)
flush()
tempo = mido.MidiTrack(); mid.tracks.insert(0, tempo); tempo.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(BPM)))
mid.save('kaiser_samba.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', '44100', '-F', 'kaiser_samba_raw.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', 'kaiser_samba.mid'], check=True, capture_output=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'kaiser_samba_raw.wav', '-af', 'loudnorm=I=-18:TP=-2', '-ar', '44100', 'kaiser_samba.wav'], check=True)
print('bar', bar, 'süre ~', round((bar + 1) * 4 * 60 / BPM, 1), 'sn')
