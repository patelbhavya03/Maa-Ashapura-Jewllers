// Renders each picture in headless Chrome and saves it to src/assets. Needs `npm run dev` running.
// Usage: node artwork/render.mjs [shot ...]     CHROME_PATH overrides the browser.
import {execFile} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shots = process.argv.length > 2 ? process.argv.slice(2) : ['hero', 'phone', 'ring', 'mark', 'plain', 'rope', 'kada', 'beads', 'cut'];
const one = (shot) => new Promise((done) => {
  const dir = mkdtempSync(join(tmpdir(), 'bangles-'));
  execFile(chrome, ['--headless=new', '--enable-unsafe-swiftshader', '--virtual-time-budget=20000', `--user-data-dir=${dir}`, '--dump-dom', `http://localhost:5173/artwork/render.html?shot=${shot}`], {maxBuffer: 1 << 28, timeout: 90000}, (err, html = '') => {
    const m = /data:image\/webp;base64,([^<]+)/.exec(html);
    if (m) { const b = Buffer.from(m[1], 'base64'); writeFileSync(`src/assets/${shot}.webp`, b); console.log(shot, Math.round(b.length / 1024) + ' kB'); }
    else { console.error(shot, 'FAILED', err?.message.slice(0, 200) ?? html.slice(0, 300)); process.exitCode = 1; }
    try { rmSync(dir, {recursive: true, force: true}); } catch {}
    done();
  });
});
for (let i = 0; i < shots.length; i += 3) await Promise.all(shots.slice(i, i + 3).map(one));
