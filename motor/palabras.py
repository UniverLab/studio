"""Word timestamps for each normalized clip of a day (whisper large-v3, CPU).
Usage: <venv python> -I palabras.py <whisper-dir> <norm_dir> <out.json>"""
import sys, json, glob, os
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device='cpu', compute_type='int8', cpu_threads=4)
out = {}
for f in sorted(glob.glob(sys.argv[2] + '/*.wav')):
    seg, _ = m.transcribe(f, language='es', beam_size=5, word_timestamps=True)
    out[os.path.basename(f)] = [[w.word.strip(), round(float(w.start), 3), round(float(w.end), 3)] for s in seg for w in s.words]
json.dump(out, open(sys.argv[3], 'w'), ensure_ascii=False, indent=0)
for k, v in out.items(): print(k, len(v), ' '.join(w[0] for w in v)[:90])
