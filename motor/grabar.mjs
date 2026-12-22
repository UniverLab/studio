// node grabar.mjs <slug> <1x1|9x16|16x9> <from> <to> <out.mp4|dir> [fps] — dir: stills at the listed times (from = "1,2,3")
import { chromium } from 'playwright';
import { spawn } from 'node:child_process'; import { mkdirSync } from 'node:fs';
const [dia, fmt, a, b, out, fpsA] = process.argv.slice(2), [w, h] = { '1x1': [1080, 1080], '9x16': [1080, 1920], '16x9': [1920, 1080] }[fmt], fps = +(fpsA || 30);
const br = await chromium.launch({ args: ['--allow-file-access-from-files', '--disable-web-security', '--force-color-profile=srgb'] }), pg = await br.newPage({ viewport: { width: w, height: h } });
pg.on('pageerror', (e) => console.error('!', e.stack)); pg.on('console', (m) => console.log('>', m.text()));
await pg.goto(new URL(`./pagina.html?pieza=${dia}&w=${w}&h=${h}`, import.meta.url).href);
await pg.waitForFunction('window.READY||window.FAIL', null, { timeout: 120000 }); const f = await pg.evaluate('window.FAIL'); if (f) { console.error(f); process.exit(1); }
const shot = async (t, o) => { await pg.evaluate((t) => window.render(t), t); const e = await pg.evaluate('window.FAIL'); if (e) throw Error(e); return pg.screenshot(o); };
if (out.endsWith('.mp4')) {
  const ff = spawn('nice', ['-n', '10', 'ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', '-', '-threads', '4', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=in_range=pc:out_range=tv', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n0 = Math.round(+a * fps), n1 = Math.round(+b * fps), t0 = Date.now();
  for (let n = n0; n < n1; n++) { const buf = await shot(n / fps, { type: 'jpeg', quality: 96 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log(`${n1 - n0} cuadros, ${((Date.now() - t0) / (n1 - n0)).toFixed(0)} ms/cuadro`);
} else { mkdirSync(out, { recursive: true }); for (const t of a.split(',')) await shot(+t, { path: `${out}/${fmt}-${(+t).toFixed(1).padStart(5, '0')}.png` }); }
await br.close();
