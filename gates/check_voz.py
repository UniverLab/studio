#!/usr/bin/env python3
"""Pronunciation gate: does the voice say what the script says?

Two independent listeners transcribe every clip. A word of the script that BOTH miss is a suspect: it goes
to the report with what each one heard and the second where it happens. Exit 1 when there are suspects.
One listener alone is not enough: a large model repairs bad words, so the small ones are used on purpose.

BLIND SPOT, measured on 2026-12-15: a clip that really says "nijilismo" is heard as "nihilismo" by both. Every
listener repairs a known word said with one wrong sound. So the text is checked too: cosyvoice may read a silent
h between vowels as a jota, and a word like that must be written without it unless it is in H_SEGURAS.

Usage: check_voz.py <clips.json> [--ok accepted.txt]
  clips.json: [{"wav": "path.wav", "text": "what it must say"}]
  accepted.txt: words the owner already heard and accepted, one per line
Run with a Python that has faster-whisper (e.g. ~/.facet/envs/kokoro/*/venv/bin/python -I)."""
import difflib, json, re, sys, unicodedata
NUM = {str(i): w for i, w in enumerate('cero uno dos tres cuatro cinco seis siete ocho nueve diez'.split())}
U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
def letras(n):
    if n < 30: return U[n]
    if n < 100: d = 'treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split()[n // 10 - 3]; return d + (' y ' + U[n % 10] if n % 10 else '')
    if n < 1000: c = 'ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split()[n // 100 - 1]; return 'cien' if n == 100 else c + (' ' + letras(n % 100) if n % 100 else '')
    if n < 10000: return ('mil' if n < 2000 else U[n // 1000] + ' mil') + (' ' + letras(n % 1000) if n % 1000 else '')
    return str(n)
def habla(t):  # the listeners write digits and signs where the voice said words
    return re.sub(r'\d+', lambda m: letras(int(m.group(0))), re.sub(r'\s*%', ' por ciento', t))
ATONAS = set('a al de del e el en la las le les lo los me o que se si su te tu un y'.split())  # swallowed by both listeners: a warning
def norm(w):
    w = ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn')
    w = re.sub(r'[^a-z0-9]', '', w); w = NUM.get(w, w)
    # same sound in Latin American Spanish, different spelling: not an error
    w = re.sub(r'(?<!c)h', '', w).replace('ll', 'y').replace('z', 's').replace('v', 'b'); w = re.sub(r'c(?=[ei])', 's', w)
    return re.sub(r'(.)\1+', r'\1', w)
# words with a silent h between vowels that the cloned voice says well (measured on the Novena)
H_SEGURAS = {'ahora', 'ahi', 'rehusar'}
def h_riesgosa(w):
    w = ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn')
    w = re.sub(r'[^a-z]', '', w); return bool(re.search(r'[aeiou]h[aeiou]', w)) and w not in H_SEGURAS
def misses(script, heard):
    out = {}; S, H = [norm(w) for w in script], [norm(w) for w in heard]
    for op, a, b, x, y in difflib.SequenceMatcher(None, S, H, autojunk=False).get_opcodes():
        if op == 'equal' or ''.join(S[a:b]) == ''.join(H[x:y]): continue  # same letters, split differently
        for k in range(a, b): out[k] = ' '.join(heard[x:y]) or '(nada)'
    return out
def main():
    from faster_whisper import WhisperModel
    clips = json.load(open(sys.argv[1])); ok = set()
    if '--ok' in sys.argv: ok = {norm(l) for l in open(sys.argv[sys.argv.index('--ok') + 1]) if l.strip()}
    M = {m: WhisperModel(m, device='cpu', compute_type='int8', cpu_threads=4) for m in ('small', 'medium')}; bad = 0
    for c in clips:
        words = c['text'].split(); found = []
        for w in words:
            if h_riesgosa(w) and norm(w) not in ok: bad += 1; print(f"RIESGO {c['wav']} «{w}»: h entre vocales, escribirla sin h para la voz", flush=True)
        for m, W in M.items():
            seg = list(W.transcribe(c['wav'], language=c.get('language', 'es'), beam_size=5)[0]); found.append(misses(words, habla(' '.join(s.text for s in seg)).split()))
        for k in sorted(set(found[0]) & set(found[1])):
            if norm(words[k]) in ok: continue
            if norm(words[k]) in ATONAS and found[0][k] == found[1][k] == '(nada)': print(f"aviso {c['wav']} «{words[k]}» (palabra {k + 1}): ninguno la oyó", flush=True); continue
            bad += 1; print(f"SOSPECHA {c['wav']} «{words[k]}» (palabra {k + 1}): small oyó «{found[0][k]}», medium oyó «{found[1][k]}»", flush=True)
    print(f'{len(clips)} clips, {bad} palabras sospechosas'); sys.exit(1 if bad else 0)
if __name__ == '__main__': main()
