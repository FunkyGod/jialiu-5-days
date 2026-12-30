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

// [adsense-google] Website-only Google AdSense + sitemap assets
{
  const __adsOut = path.resolve(process.cwd(), "dist/pages");
  fs.mkdirSync(__adsOut, { recursive: true });
  fs.writeFileSync(path.join(__adsOut, 'ads.txt'), "google.com, pub-2318476626046237, DIRECT, f08c47fec0942fa0\n");
  fs.writeFileSync(path.join(__adsOut, 'sitemap.xml'), "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://jialiu.funkygod.vip/</loc></url>\n</urlset>\n");
  const __adsIdx = path.join(__adsOut, 'index.html');
  if (fs.existsSync(__adsIdx)) {
    let __adsHtml = fs.readFileSync(__adsIdx, 'utf8');
    if (!__adsHtml.includes('pub-2318476626046237')) {
      __adsHtml = __adsHtml.replace(/<head([^>]*)>/i, '<head$1>\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2318476626046237" crossorigin="anonymous"></script>');
      fs.writeFileSync(__adsIdx, __adsHtml);
    }
  }
}
