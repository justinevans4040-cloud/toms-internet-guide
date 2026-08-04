import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const entry of ['index.html', 'src', 'manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png']) {
  fs.cpSync(path.join(root, entry), path.join(dist, entry), { recursive: true });
}
console.log('Built static app in dist/');
