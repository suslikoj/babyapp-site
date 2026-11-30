import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');

const copyTargets = [
  'index.html',
  '404.html',
  'site.webmanifest',
  'CNAME',
  '_headers',
  'robots.txt',
  'sitemap.xml',
  'assets',
  'eczema',
  'signs',
  'main-suspects',
  'privacy-policy',
  'medical-disclaimer',
  'terms-of-use',
  'zdroje',
  'pruvodce',
  'recepty',
  'o-projektu',
  'cs',
  'en',
];

const requiredAssetFiles = [
  'styles.css',
  'main.js',
  'consent.js',
];

await fs.rm(publicDir, { recursive: true, force: true });
await fs.mkdir(publicDir, { recursive: true });

for (const target of copyTargets) {
  const source = path.join(root, target);
  const destination = path.join(publicDir, target);
  await fs.cp(source, destination, { recursive: true });
}

for (const file of requiredAssetFiles) {
  await fs.access(path.join(publicDir, 'assets', file));
}

console.log(`Prepared ${copyTargets.length} deployment targets in /public`);
