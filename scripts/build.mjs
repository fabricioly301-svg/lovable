import { mkdir, copyFile, cp, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
await mkdir(`${root}dist`, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'robots.txt']) {
  await copyFile(`${root}${file}`, `${root}dist/${file}`);
}
await cp(`${root}assets`, `${root}dist/assets`, { recursive: true });
const html = await readFile(`${root}dist/index.html`, 'utf8');
for (const path of [...html.matchAll(/(?:src|href)="((?:assets\/)[^"]+)"/g)].map(match => match[1])) {
  await readFile(`${root}dist/${path}`);
}
console.log('Build concluído: dist/ — HTML, CSS, JavaScript e imagens locais.');
