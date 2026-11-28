import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
if (!process.argv[2]) throw new Error('Usage: node tools/build-pages.mjs <output-directory>');
const output = path.resolve(process.argv[2]);
if (output === root) throw new Error('Build output would overwrite the source index.html.');

const html = readFileSync(path.join(root, 'index.html'), 'utf8');
const scriptBlock = html.match(/<!-- scripts:start -->[\s\S]*?<!-- scripts:end -->/);
if (!scriptBlock) throw new Error('Missing script block in index.html.');

const files = Array.from(scriptBlock[0].matchAll(/<script defer src="(assets\/js\/[\w./-]+\.js)"><\/script>/g), (tag) => tag[1]);
if (!files.length) throw new Error('No application scripts found in index.html.');

const bundle = files.map((file) => readFileSync(path.join(root, file), 'utf8')).join('\n;\n');
const version = createHash('sha256').update(bundle).digest('hex').slice(0, 16);
const bundlePath = 'assets/js/site.js';
const script = '<script defer src="' + bundlePath + '?v=' + version + '"></script>';

mkdirSync(output, { recursive: true });
for (const entry of ['assets', 'docs', 'README.md']) {
  cpSync(path.join(root, entry), path.join(output, entry), { recursive: true });
}
writeFileSync(path.join(output, bundlePath), bundle);
writeFileSync(path.join(output, 'index.html'), html.replace(scriptBlock[0], script));
console.log('Packaged ' + files.length + ' scripts in ' + bundlePath + '?v=' + version);
