import { createHash } from 'node:crypto';
import { cpSync, lstatSync, mkdirSync, readFileSync, realpathSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
if (!process.argv[2]) throw new Error('Usage: node tools/build-pages.mjs <output-directory>');
const output = path.resolve(process.argv[2]);
if (output === root || (lstatSync(output, { throwIfNoEntry: false }) && realpathSync(output) === realpathSync(root))) {
  throw new Error('Build output would overwrite the source index.html.');
}

function contentVersion(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 16);
}

function versionedStyleHref(directory, href) {
  const file = path.join(directory, href);
  const css = readFileSync(path.join(root, file), 'utf8');
  // 先给本地导入加版本，再计算当前样式的版本。共享主题变更时，引用它的样式也会换 URL。
  const versionedCSS = css.replace(/(@import\s+url\(")(\.{1,2}\/[\w./-]+\.css)("\))/g,
    (_, before, imported, after) => before + versionedStyleHref(path.dirname(file), imported) + after);
  writeFileSync(path.join(output, file), versionedCSS);
  return href + '?v=' + contentVersion(versionedCSS);
}

function versionStylesheets(html, directory) {
  return html.replace(/(<link rel="stylesheet" href=")([\w./-]+\.css)(")/g,
    (_, before, href, after) => before + versionedStyleHref(directory, href) + after);
}

const html = readFileSync(path.join(root, 'index.html'), 'utf8');
const scriptBlock = html.match(/<!-- scripts:start -->[\s\S]*?<!-- scripts:end -->/);
if (!scriptBlock) throw new Error('Missing script block in index.html.');

const files = Array.from(scriptBlock[0].matchAll(/<script defer src="(assets\/js\/[\w./-]+\.js)"><\/script>/g), (tag) => tag[1]);
if (!files.length) throw new Error('No application scripts found in index.html.');

const bundle = files.map((file) => readFileSync(path.join(root, file), 'utf8')).join('\n;\n');
const version = contentVersion(bundle);
const bundlePath = 'assets/js/site.js';
const script = '<script defer src="' + bundlePath + '?v=' + version + '"></script>';

mkdirSync(output, { recursive: true });
const localAudit = path.join(root, 'docs', 'AUDIT-FIXLIST.md');
const staleAudit = path.join(output, 'docs', path.basename(localAudit));
if (lstatSync(staleAudit, { throwIfNoEntry: false })) {
  if (realpathSync(path.dirname(staleAudit)) === realpathSync(path.dirname(localAudit))) {
    throw new Error('Build output docs would overwrite the source docs.');
  }
  unlinkSync(staleAudit);
}
for (const entry of ['assets', 'docs', 'README.md']) {
  cpSync(path.join(root, entry), path.join(output, entry), {
    recursive: true,
    filter: source => source !== localAudit
  });
}
writeFileSync(path.join(output, bundlePath), bundle);
writeFileSync(path.join(output, 'index.html'), versionStylesheets(html.replace(scriptBlock[0], script), '.'));
console.log('Packaged ' + files.length + ' scripts in ' + bundlePath + '?v=' + version + ' and versioned main stylesheets.');

// 实训独立入口也使用单一版本脚本，避免共享存储层与场景代码混用。
const trainingRoot = path.join(root, 'assets/training');
const trainingHTML = readFileSync(path.join(trainingRoot, 'index.html'), 'utf8');
const trainingBlock = trainingHTML.match(/<!-- training-scripts:start -->[\s\S]*?<!-- training-scripts:end -->/);
if (!trainingBlock) throw new Error('Missing training script block.');
const trainingScripts = Array.from(trainingBlock[0].matchAll(/<script src="([\w./-]+\.js)"><\/script>/g), tag => tag[1]);
const trainingBundle = trainingScripts.map(file => readFileSync(path.resolve(trainingRoot, file), 'utf8')).join('\n;\n');
const trainingVersion = contentVersion(trainingBundle);
writeFileSync(path.join(output, 'assets/training/site.js'), trainingBundle);
writeFileSync(path.join(output, 'assets/training/index.html'), versionStylesheets(
  trainingHTML.replace(trainingBlock[0], '<script src="site.js?v=' + trainingVersion + '"></script>'), 'assets/training'));
console.log('Packaged training scripts and versioned stylesheet.');
