import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'dist', 'pages');
const copy = ['index.html', 'css', 'js', 'assets', 'favicon.svg'];
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
for (const item of copy) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) continue;
  const dst = path.join(outDir, item);
  fs.cpSync(src, dst, {
    recursive: true,
    filter: (p) => {
      const name = path.basename(p);
      return name !== 'source' && name !== 'preview.png' && name !== 'manifest.md';
    }
  });
}
console.log('Pages dist ready:', outDir);
