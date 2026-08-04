import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const entry of ['index.html', 'src', 'manifest.webmanifest', 'sw.js', 'icons', 'screenshots', 'PHONE_INSTALL_README.txt']) {
  const source = path.join(root, entry);
  if (fs.existsSync(source)) fs.cpSync(source, path.join(dist, entry), { recursive: true });
}
console.log('Built installable static app in dist/');
