"""Sound design of a piece, synthesized on the CPU with a fixed seed (no samples, no GPU).
Renders two stems: `cama` (soft pad + sparse music box) and `sfx` (events tied to
the animation), then two mixes: full, and voice + sfx for TikTok.
Usage: sonido.py <piece dir>   (reads tiempos.json, sonido.json and voz.wav there; writes audio/)"""
import sys, json, subprocess
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
import os
SR = 48000; R = sys.argv[1]; D = f'{R}/audio'; os.makedirs(D, exist_ok=True)
T = json.load(open(f'{R}/tiempos.json')); CUE = json.load(open(f'{R}/sonido.json')); TOTAL = T['total'] + 0.0
N = int(TOTAL * SR); rng = np.random.default_rng(CUE['semilla'])
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, kind, f, o=2): return sosfilt(butter(o, np.array(f) / (SR / 2), kind, output='sos'), x, axis=0)
def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i)
    if n <= 0: return
    a = (pan + 1) * np.pi / 4
    if x.ndim == 1: x = np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.2
    buf[i:i + n] += g * x[:n]
def bell(m, dur=2.6, bright=1.0):
    """Music-box tine: a few inharmonic partials, fast attack, long soft tail."""
    t = np.arange(int(dur * SR)) / SR; f = hz(m); y = 0
    for r, a, d in ((1, 1, 1.0), (2.01, .28 * bright, .55), (3.93, .17 * bright, .28), (6.4, .07 * bright, .12)): y = y + a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / (d * dur * .33))
    return y * np.minimum(1, t / .003) * np.minimum(1, (dur - t) / .2)
def pad(ms, dur, att=2.2, rel=2.8):
    t = np.arange(int(dur * SR)) / SR; out = np.zeros((len(t), 2))
    for m in ms:
        for c in (0, 1):
            for det in (-4.5, 0, 5.2):
                f = hz(m + (det + (c - .5) * 2.4) / 100); ph = rng.random() * 6.28
                out[:, c] += (np.sin(2 * np.pi * f * t + ph) + .22 * np.sin(4 * np.pi * f * t + ph * 2) + .07 * np.sin(6 * np.pi * f * t)) * (1 + .12 * np.sin(2 * np.pi * (.07 + .05 * rng.random()) * t + ph))
    env = np.minimum(1, t / att) * np.minimum(1, np.maximum(0, dur - t) / rel); return out * (env ** 1.4)[:, None] / (3 * len(ms))
def noise(dur, lo, hi): return filt(rng.standard_normal((int(dur * SR), 2)), 'bandpass', [lo, hi])
def swell(dur, lo, hi, peak=.5, curve=2):  # airy breath that rises and falls
    x = noise(dur, lo, hi); u = np.linspace(0, 1, len(x)); e = np.where(u < peak, (u / peak) ** curve, ((1 - u) / (1 - peak)) ** 1.5); return x * e[:, None]
def box(x, w):  # running mean; a direct convolution took minutes on tracks with near-zero tails
    c = np.cumsum(np.pad(x, (w // 2 + 1, w - w // 2 - 1))); return (np.concatenate([c[w:], []]) - c[:-w])[:len(x)] / w
def room(x, rt=2.4, wet=.35):
    n = int(rt * SR); ir = rng.standard_normal((n, 2)) * np.exp(-6.9 * np.arange(n) / n)[:, None]; ir = filt(filt(ir, 'lowpass', 5200), 'highpass', 220); ir /= np.sqrt((ir ** 2).sum(0))
    w = np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in (0, 1)], 1); return x + wet * w
bed, sfx = np.zeros((N, 2)), np.zeros((N, 2))
for t, dur, ms, g in CUE['acordes']: add(bed, pad(ms, dur), t, .19 * g)
for t, m, g in CUE['caja']: add(bed, bell(m, 3.0, .7), t, .040 * g, pan=float(rng.uniform(-.45, .45)))
bed = filt(filt(bed, 'lowpass', 3400), 'highpass', 70); bed = room(bed, 3.2, .5)
for e in CUE['sfx']:
    k, t, g = e['k'], e['t'], e.get('g', 1.0)
    if k == 'chispa':  # Christmas sparkle: light high bells scattered over the Narradora's line
        n = int(e['dur'] * 3.1)
        for j in range(n): add(sfx, bell(int(rng.choice([86, 88, 90, 93, 95, 98, 100])), 1.5, .5), t + e['dur'] * (j + rng.random() * .8) / n, .019 * g * float(rng.uniform(.5, 1)), pan=float(rng.uniform(-.8, .8)))
    elif k == 'nota': add(sfx, bell(e['m'], e.get('dur', 2.4), 1), t, .10 * g, pan=e.get('pan', 0))
    elif k == 'polvo': add(sfx, swell(e['dur'], 1800, 7500, .3), t, .030 * g)
    elif k == 'viento': add(sfx, swell(e['dur'], 180, 1100, e.get('peak', .6)), t, .060 * g)
    elif k == 'trazo': add(sfx, swell(e['dur'], 2600, 6200, .5, 1), t, .014 * g)  # pen on paper
    elif k == 'latido':
        for o, a in ((0, 1), (.23, .7)):
            q = np.arange(int(.35 * SR)) / SR; add(sfx, np.sin(2 * np.pi * (52 * q + 5 * (1 - np.exp(-q * 30)) / 3)) * np.exp(-q * 13) * np.minimum(1, q / .006), t + o, .26 * a * g)
    elif k == 'grave':
        q = np.arange(int(e['dur'] * SR)) / SR; add(sfx, np.sin(2 * np.pi * hz(e['m']) * q) * np.sin(np.pi * np.minimum(1, q / e['dur'])) ** 2, t, .13 * g)
sfx = room(sfx, 2.0, .42)
fade = np.ones(N); k = int(1.3 * SR); fade[-k:] = np.linspace(1, 0, k) ** 1.5; bed *= fade[:, None]
v, r = sf.read(f'{R}/voz.wav'); tmp = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{R}/voz.wav', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
v = np.frombuffer(tmp, np.float32).astype(float); v = np.pad(v, (0, max(0, N - len(v))))[:N]; voz = np.stack([v, v], 1)
# duck the bed and effects a little under the voice
e = np.abs(v); w = int(.18 * SR); e = np.sqrt(np.maximum(0, box(e ** 2, w))); duck = 1 - .42 * np.clip(e / .06, 0, 1); w2 = int(.25 * SR); duck = box(duck, w2)[:, None]
def out(x, name):
    sf.write(f'{D}/tmp.wav', x, SR, subtype='FLOAT')
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{D}/tmp.wav', '-af', 'loudnorm=I=-14:TP=-1.5:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex('{'):m.rindex('}') + 1]); g = -14 - float(j['input_i'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/tmp.wav', '-af', f'volume={g}dB,alimiter=limit=0.80:level=false:attack=3:release=60', '-ar', '48000', '-c:a', 'pcm_s16le', f'{D}/{name}.wav'], check=True)
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{D}/{name}.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.splitlines()
    print(name, [l.strip() for l in m if l.strip().startswith(('I:', 'Peak:'))][-2:])
def lufs(x):
    sf.write(f'{D}/tmp.wav', x, SR, subtype='FLOAT'); m = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{D}/tmp.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; return [l for l in m.splitlines() if 'I:' in l][-1].split()[1]
print('voz', lufs(voz), 'cama', lufs(bed * duck), 'sfx', lufs(sfx * duck))
out(voz + bed * duck + sfx * duck, 'mezcla'); out(voz + sfx * duck, 'mezcla-tiktok')
sf.write(f'{D}/cama.wav', bed, SR); sf.write(f'{D}/sfx.wav', sfx, SR); subprocess.run(['rm', '-f', f'{D}/tmp.wav'])
