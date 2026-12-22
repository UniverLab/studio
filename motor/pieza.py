#!/usr/bin/env python3
"""One command per step for a narrated drawn piece. A piece is piezas/<slug>/ with two files by hand:
pieza.json (script, sound cues, post copy) and escena.js (the drawing). Everything else is generated.

  pieza.py voz <slug>        record the clips whose text changed, normalize, pronunciation gate
  pieza.py tiempos <slug>    word times, voice track, datos.js and sonido.json
  pieza.py hoja <slug> [t,t,...]   contact sheets of 24 moments in both formats -> hojas/
  pieza.py sonido <slug>     bed and effects tied to words -> audio/mezcla.wav
  pieza.py video <slug>      render 1x1 and 9x16 with the mix -> video/
  pieza.py revisar <slug>    machine gates on the finished files (length, loudness, formats, text rules)
  pieza.py empaquetar <slug> salida/<slug>/<network>/, always en_espera
  pieza.py aprobar <slug>    only after the owner said yes to the finished piece
  pieza.py borrador <slug>   fake even word times, to draw before the voice exists"""
import sys, json, os, re, subprocess, shutil, unicodedata, difflib, random, datetime as dt
from pathlib import Path
M = Path(__file__).resolve().parent; S = M.parent; HOME = Path.home()
PY = str(HOME / '.facet/envs/kokoro/0.2.0/venv/bin/python'); WHISPER = str(HOME / '.facet/models/direct/faster-whisper-large-v3-transcribe')
ENV = {**os.environ, 'FACET_REGISTRY': str(S.parent / 'facetmedia-registry')}
LEAD, GAP, TAIL, SR = 1.2, .42, 1.8, 24000
VOCES = json.loads(os.environ.get('VOCES', '{}'))  # {"nombre": "id del perfil de voz"}
TAM = {'1x1': (1080, 1080), '9x16': (1080, 1920), '16x9': (1920, 1080)}
fmts = lambda P: P.get('formatos', ['1x1', '9x16'])
NETS = {'linkedin-member': '1x1', 'x': '1x1', 'bluesky': '1x1', 'youtube': '9x16', 'tiktok': '9x16'}
sh = lambda *a, **k: subprocess.run([str(x) for x in a], check=k.pop('check', True), **k)
norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
load = lambda D: json.loads((D / 'pieza.json').read_text())
nombre = lambda i, c: f'{i + 1:02d}-{c[0]}'

def voz(D, P):
    V = D / 'voz'; V.mkdir(exist_ok=True); H = V / 'hechas.json'; done = json.loads(H.read_text()) if H.exists() else {}
    vid, model = VOCES[P.get('voz', 'jheison')], 'cosyvoice'; todo = [(nombre(i, c), c[1]) for i, c in enumerate(P['clips']) if done.get(nombre(i, c)) != c[1] or not (V / f'{nombre(i, c)}.wav').exists()]
    def guarda(n, t): done[n] = t; H.write_text(json.dumps(done, ensure_ascii=False, indent=1))
    # facet's own gate aborts the whole batch at the first suspect, so it is told to accept and the gate below judges
    while todo:
        o = f'capability = "voicestudio.clone"\n[inputs]\nvoice = "{vid}"\nmodel = "{model}"\nlanguage = "es"\naccepted-words = {json.dumps(sorted({w for _, t in todo for w in re.findall(r"[^\\W_]+", t)}), ensure_ascii=False)}\n' + ''.join(f'[[inputs.clip]]\nname = "{n}"\ntext = {json.dumps(t, ensure_ascii=False)}\n' for n, t in todo)
        (V / 'grabar.toml').write_text(o); r = sh('facet', '--json', 'run', 'voicestudio.clone', 'grabar.toml', cwd=V, env=ENV, capture_output=True, text=True, check=False)
        if not r.returncode: [guarda(n, t) for n, t in todo]; break
        # one suspect clip aborts the batch: keep every take already made (the gate below judges them) and go on
        tmp = sorted(V.glob('.facet-tmp*'), key=lambda f: f.stat().st_mtime); got = {f.stem: f for f in tmp[-1].glob('*.wav')} if tmp else {}
        for n, t in todo:
            if n in got: shutil.copy(got[n], V / f'{n}.wav'); guarda(n, t)
        for f in tmp: shutil.rmtree(f)
        left = [x for x in todo if x[0] not in got]
        if len(left) == len(todo): sys.exit((r.stdout + r.stderr)[-1500:])
        todo = left
    names = {nombre(i, c) for i, c in enumerate(P['clips'])}; N = D / 'voz-norm'; shutil.rmtree(N, ignore_errors=True)
    for f in V.glob('*.wav'):
        if f.stem not in names: f.unlink()
    sh('python3', S / 'voz-jheison/normalizar_voz.py', V, N, capture_output=True)
    (V / 'puerta.json').write_text(json.dumps([{'wav': str(N / f'{nombre(i, c)}.wav'), 'text': c[1]} for i, c in enumerate(P['clips'])], ensure_ascii=False))
    ok = D / 'voz-aceptada.txt'; r = sh(PY, '-I', S / 'gates/check_voz.py', V / 'puerta.json', *(['--ok', ok] if ok.exists() else []), capture_output=True, text=True, check=False); print(r.stdout.strip()[-3000:] or r.stderr[-1500:])
    sh(PY, '-I', M / 'palabras.py', WHISPER, N, D / 'palabras.json', capture_output=True); return r.returncode

def align(S_, heard, total):
    sm = difflib.SequenceMatcher(None, [norm(w) for w in S_], [norm(h[0]) for h in heard], autojunk=False); T = [None] * len(S_)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): T[a + k] = [heard[b + k][1], heard[b + k][2]]
    i = 0
    while i < len(S_):
        if T[i]: i += 1; continue
        j = i
        while j < len(S_) and not T[j]: j += 1
        lo = T[i - 1][1] if i else 0; hi = T[j][0] if j < len(S_) else total; L = [len(w) for w in S_[i:j]]; acc = 0
        for k in range(i, j): a0 = lo + (hi - lo) * acc / sum(L); acc += L[k - i]; T[k] = [a0, lo + (hi - lo) * acc / sum(L)]
        i = j
    return T

def tiempos(D, P, fake=False):
    H = {} if fake else json.loads((D / 'palabras.json').read_text()); t = P.get('entrada', LEAD); clips, track = [], []
    if not fake: import numpy as np, soundfile as sf; track = [np.zeros(int(t * SR))]
    pant = P.get('pantalla', {})
    for i, c in enumerate(P['clips']):
        W = c[1].split(); f = D / 'voz-norm' / f'{nombre(i, c)}.wav'
        if fake: d = sum(.13 + .055 * len(w) + (.25 if w[-1] in '.,:;?' else 0) for w in W); T = align(W, [], d)
        else:
            y = np.frombuffer(sh('ffmpeg', '-v', 'error', '-i', f, '-ar', SR, '-ac', 1, '-f', 'f32le', '-', capture_output=True).stdout, np.float32); d = len(y) / SR; T = align(W, H[f.name], d); gap = c[2] if len(c) > 2 else GAP; track += [y, np.zeros(int(gap * SR))]
        gap = c[2] if len(c) > 2 else GAP
        sc = [re.sub('|'.join(map(re.escape, pant)), lambda m: pant[m.group(0)], w) if pant else w for w in W]
        clips.append({'name': c[0], 'who': 'u', 'start': round(t, 3), 'dur': round(d, 3), 'words': [{'w': w, 'a': round(a + t, 3), 'b': round(b + t, 3)} for w, (a, b) in zip(sc, T)]}); t += d + gap
    tail = P.get('salida', TAIL); total = t + tail
    if not fake: track.append(np.zeros(int(tail * SR))); v = np.concatenate(track); sf.write(D / 'voz.wav', v, SR, subtype='PCM_16'); total = len(v) / SR
    T = {'total': round(total, 3), 'clips': clips}; (D / 'tiempos.json').write_text(json.dumps(T, ensure_ascii=False, indent=0))
    pub = {k: P.get(k, '') for k in ('slug', 'nombre', 'rotulo', 'tema', 'capitulos', 'medios')}; (D / 'datos.js').write_text('window.PIEZA=' + json.dumps(pub, ensure_ascii=False) + ';window.TIEMPOS=' + json.dumps(T, ensure_ascii=False) + ';')
    cues(D, P, T); print(f'total {total:.1f} s'); [print(f"{c['start']:6.2f} {c['name']:11s} " + ' '.join(f"{w['w']}@{w['a']:.1f}" for w in c['words'])) for c in clips]

def ancla(T, a):
    if isinstance(a, (int, float)): return a if a >= 0 else T['total'] + a
    c, *r = a.split(':'); C = next(x for x in T['clips'] if x['name'] == c)
    if not r: return C['start']
    m = [w for w in C['words'] if norm(w['w']) == norm(r[0])]
    if not m: sys.exit(f'sonido: no existe «{r[0]}» en {c}')
    return m[int(r[1]) if len(r) > 1 else 0]['a']

PROG = {'calma': [[50, 57, 62, 66], [47, 54, 62, 66], [43, 50, 59, 66], [45, 52, 61, 64], [50, 57, 64, 69], [42, 49, 57, 61], [43, 50, 59, 62], [45, 52, 59, 64]],
        'noche': [[45, 52, 60, 64], [41, 48, 57, 64], [38, 50, 57, 65], [40, 47, 56, 62], [45, 52, 59, 60], [43, 50, 58, 62], [41, 53, 57, 60], [40, 52, 55, 59]]}
def cues(D, P, T):
    sem = P.get('semilla', 11); R = random.Random(sem); tot = T['total']; pr = PROG[P.get('musica', 'calma')]; A, box, t, i = [], [], 0.0, 0
    while t < tot - 5: A.append([round(t, 2), 8.3, pr[i % 8], 1.0]); t += 6.4; i += 1
    A.append([max(0, round(tot - 8.8, 2)), 8.8, pr[0], 1.1])
    for t0, d, ch, g in A[:-1]:
        for o in (1.2, 3.1, 4.9):
            tt = t0 + o + R.uniform(-.25, .25)
            if 4 < tt < tot - 4 and R.random() < .75: box.append([round(tt, 2), R.choice(ch[1:]) + R.choice([12, 12, 24]), 1])
    E = [{'k': k, 't': round(ancla(T, a) + off, 3), **o} for k, a, off, o in P.get('sonido', [])]
    (D / 'sonido.json').write_text(json.dumps({'semilla': sem, 'acordes': A, 'caja': box, 'sfx': E}))

def hoja(D, P, ts=None):
    T = json.loads((D / 'tiempos.json').read_text()); tot = T['total']; H = D / 'hojas'; shutil.rmtree(H, ignore_errors=True); H.mkdir()
    ts = ts or ','.join(f'{.4 + (tot - .8) * k / 23:.2f}' for k in range(24))
    j = [subprocess.Popen(['node', str(M / 'grabar.mjs'), P['slug'], f, ts, '0', str(H / f)]) for f in fmts(P)]
    if any([p.wait() for p in j]): sys.exit('la escena falla')
    n = len(ts.split(','))
    for f in fmts(P): c, w = {'1x1': (6, 330), '9x16': (8, 250), '16x9': (4, 500)}[f]; sh('python3', M / 'hoja.py', H / f / '*.png', H / f'{f}.jpg', min(c, n), w)

def video(D, P, partes=2):
    """Render every format in parallel slices (each frame is a pure function of its time) and add the mix."""
    n = int(json.loads((D / 'tiempos.json').read_text())['total'] * 30); O = D / 'video'; O.mkdir(exist_ok=True); F = fmts(P); k = max(partes, 4 // len(F)); j = []
    cut = [round(n * i / k) for i in range(k + 1)]
    for f in F:
        for i in range(k): j.append(subprocess.Popen(['nice', '-n', '10', 'node', str(M / 'grabar.mjs'), P['slug'], f, f'{cut[i] / 30:.6f}', f'{cut[i + 1] / 30:.6f}', str(O / f'{f}-{i}.mp4')]))
    if any([p.wait() for p in j]): sys.exit('render falló')
    for f in F:
        (O / 'l.txt').write_text(''.join(f"file '{f}-{i}.mp4'\n" for i in range(k)))
        sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', O / 'l.txt', '-i', D / 'audio/mezcla.wav', '-map', '0:v', '-map', '1:a', '-t', n / 30, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', O / f'{P["slug"]}-{f}.mp4')
        for i in range(k): (O / f'{f}-{i}.mp4').unlink()
    (O / 'l.txt').unlink()

def probe(v):
    j = json.loads(sh('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', v, capture_output=True).stdout)
    e = sh('ffmpeg', '-hide_banner', '-i', v, '-af', 'ebur128=peak=true', '-f', 'null', '-', capture_output=True, text=True).stderr.splitlines(); g = lambda k: float([l for l in e if l.strip().startswith(k)][-1].split()[1])
    return {'duration_s': round(float(j['format']['duration']), 2), 'size_bytes': int(j['format']['size']), 'streams': [{k: s.get(k) for k in ('codec_name', 'width', 'height', 'pix_fmt', 'sample_rate', 'r_frame_rate')} for s in j['streams']], 'loudness': {'integrated_lufs': g('I:'), 'true_peak_dbtp': g('Peak:')}}

def revisar(D, P):
    bad = []; X = P.get('textos', {})
    for f in fmts(P):
        w, h = TAM[f]
        m = probe(D / 'video' / f'{P["slug"]}-{f}.mp4'); v, L = m['streams'][0], m['loudness']; print(f, m['duration_s'], 's', L)
        if (v['width'], v['height']) != (w, h) or v['pix_fmt'] != 'yuv420p': bad.append(f'{f}: formato {v}')
        if abs(L['integrated_lufs'] + 14) > 1 or L['true_peak_dbtp'] > -1: bad.append(f'{f}: volumen {L}')
        if f == '1x1' and m['duration_s'] > 140 and 'x' in X: bad.append('X acepta 140 s')
    url = re.compile(r'https?://|\b[\w-]+\.(org|com|dev|io|app)\b')
    for k, p in enumerate(X.get('x', [])):
        if url.search(p): bad.append(f'x {k + 1}: lleva enlace o dominio')
        if len(p) > 280: bad.append(f'x {k + 1}: {len(p)} caracteres')
    for k, p in enumerate(X.get('bluesky', [])):
        if len(p) > 300: bad.append(f'bluesky {k + 1}: {len(p)} caracteres')
    if len(X.get('linkedin-member', '')) > 3000: bad.append('linkedin: más de 3000')
    if 'youtube' in X and len(X['youtube'][0]) > 100: bad.append('youtube: título de más de 100')
    print('\n'.join(['FALLA ' + b for b in bad]) or 'puertas en verde'); return 1 if bad else 0

def empaquetar(D, P):
    A = S / 'salida' / P['slug']; X = P['textos']; q = lambda s: json.dumps(s, ensure_ascii=False); now = dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'); T = json.loads((D / 'tiempos.json').read_text())
    if 'capitulos' in P and 'youtube' in X:  # YouTube wants the first chapter at 0:00
        L = [(0 if i == 0 else int(ancla(T, c)), t) for i, (c, t) in enumerate(P['capitulos'])]
        X['youtube'][1] = X['youtube'][1].replace('{capitulos}', '\n'.join(f'{a // 60}:{a % 60:02d} {t}' for a, t in L))
    for n, f in NETS.items():
        if n not in X: continue
        if f not in fmts(P): f = fmts(P)[0]
        d = A / n; pub = d / 'publicacion'; pub.mkdir(parents=True, exist_ok=True); v = d / f'{n}.mp4'; shutil.copy(D / 'video' / f'{P["slug"]}-{f}.mp4', v); loc = f'../{n}.mp4'
        if n in ('youtube', 'tiktok'): shutil.copy(v, pub / f'{n}.mp4'); loc = f'{n}.mp4'
        if n == 'linkedin-member': o = f'capability = "linkedin-member.post"\n\n[inputs]\ntext = {q(X[n])}\nvideo = "{loc}"\nvideo-title = {q(P["titulo"])}\n'
        elif n == 'x': o = 'capability = "x.post"\n' + ''.join(f'\n[[inputs.posts]]\ntext = {q(p)}\n' + (f'video = "{loc}"\n' if i == 0 else '') for i, p in enumerate(X[n]))
        elif n == 'bluesky': o = 'capability = "bluesky.post"\n' + ''.join(f'\n[[inputs.posts]]\ntext = {q(p)}\nlang = "es"\n' + (f'video = "{loc}"\n' if i == 0 else f'card-url = {q(X["card"][0])}\ncard-title = {q(X["card"][1])}\ncard-description = {q(X["card"][2])}\n') for i, p in enumerate(X[n]))
        elif n == 'youtube': o = f'capability = "youtube.upload"\n\n[inputs]\nvideo = "{loc}"\ntitle = {q(X[n][0])}\ndescription = {q(X[n][1])}\ntags = [{", ".join("{ tag = %s }" % q(x) for x in X[n][2])}]\ncategory = "28"\nprivacy = "public"\nmade-for-kids = false\nnotify-subscribers = true\n'
        else: o = f'capability = "tiktok.post"\n\n[inputs]\ncaption = {q(X[n])}\nvideo = "{loc}"\n'
        (pub / f'{n}.toml').write_text(o); sh('ffmpeg', '-v', 'error', '-y', '-ss', ancla(T, P.get('portada', 3)) + .6, '-i', v, '-frames:v', 1, d / 'preview.png'); (d / 'metrics.json').write_text(json.dumps(probe(v), indent=2))
        r = sh('facet', 'run', o.split('"')[1], f'{n}.toml', '--dry-run', cwd=pub, capture_output=True, text=True, env=ENV, check=False); (pub / 'dry-run.log').write_text(r.stdout + r.stderr)
        (d / 'manifest-pieza.json').write_text(json.dumps({'pieza_id': n, 'slug': P['slug'], 'status': 'en_espera', 'approved_for_publish': False, 'networks': [n], 'scheduled_at': P.get('programada'), 'video': f'{n}.mp4', 'preview': 'preview.png', 'metrics': 'metrics.json', 'publicacion_dir': 'publicacion', 'dry_run_log': 'publicacion/dry-run.log', 'publish_blocked': {}, 'prioridad': 2, 'created_at': now, 'notes': 'Assembled by motor/pieza.py; waits for the owner approval.'}, ensure_ascii=False, indent=2)); print(n, 'ensayo', r.returncode)

def aprobar(D, P):
    if not P.get('programada'): sys.exit('falta «programada» en pieza.json')
    now = dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    for f in (S / 'salida' / P['slug']).glob('*/manifest-pieza.json'): m = json.loads(f.read_text()); m.update(status='ready_to_publish', approved_for_publish=True, scheduled_at=P['programada'], approved_at=now, aprobacion=f'El dueño aprobó la pieza ({now}).'); f.write_text(json.dumps(m, ensure_ascii=False, indent=2)); print('aprobada', f.parent.name)

if __name__ == '__main__':
    if len(sys.argv) < 3: sys.exit(__doc__)
    cmd, slug = sys.argv[1:3]; D = S / 'piezas' / slug; P = {**load(D), 'slug': slug}
    if cmd == 'sonido': sh('python3', M / 'sonido.py', D)
    elif cmd == 'borrador': tiempos(D, P, True)
    elif cmd == 'hoja': hoja(D, P, sys.argv[3] if len(sys.argv) > 3 else None)
    else: sys.exit({'voz': voz, 'tiempos': tiempos, 'video': video, 'revisar': revisar, 'empaquetar': empaquetar, 'aprobar': aprobar}[cmd](D, P) or 0)
