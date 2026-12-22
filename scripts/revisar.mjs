// What must never enter this repository, and what must always work: no audio or video, nothing personal,
// every piece of the catalogue has its folder and links, and every published scene draws.
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
const bad = [];
const files = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).trim().split('\n');
const personal = /\/home\/[a-z]|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{16}|AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|@gmail\.com/;
for (const f of files) {
  if (/\.(wav|mp3|m4a|flac|ogg|mp4|mov|webm)$/i.test(f)) bad.push(`${f}: audio or video`);
  if (statSync(f).size > 3e6) bad.push(`${f}: more than 3 MB`);
  if (/\.(png|jpg|ttf)$/.test(f) || f === 'scripts/revisar.mjs') continue;
  readFileSync(f, 'utf8').split('\n').forEach((l, i) => personal.test(l) && bad.push(`${f}:${i + 1}: personal path, address or key`));
}
for (const p of JSON.parse(readFileSync('catalogo.json', 'utf8'))) {
  if (!existsSync(join(p.carpeta, 'README.md'))) bad.push(`${p.slug}: no README`);
  if (!Object.keys(p.publicaciones).length) bad.push(`${p.slug}: not published anywhere`);
}
const dias = readdirSync('piezas/novena/motor').map((f) => f.match(/^dia(\d)\.js$/)?.[1]).filter(Boolean), out = mkdtempSync(join(tmpdir(), 'studio-'));
const draw = promisify(execFile), queue = [...dias];
await Promise.all([1, 2, 3].map(async () => {
  for (let d; (d = queue.shift()); ) try {
    await draw('node', ['piezas/novena/motor/grabar.mjs', d, '1x1', '5,40', '0', join(out, d)], { timeout: 60000 });
    for (const f of readdirSync(join(out, d))) if (statSync(join(out, d, f)).size < 20000) bad.push(`día ${d}: ${f} is almost empty`);
  } catch (e) { bad.push(`día ${d}: does not draw. ${String(e.stderr || e).slice(0, 300)}`); }
}));
console.log(bad.length ? bad.join('\n') : `${files.length} files clean, ${dias.length} scenes draw`);
process.exit(bad.length ? 1 : 0);
