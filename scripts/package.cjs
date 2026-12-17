const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

require('./check.cjs');
const root = path.resolve(__dirname, '..');
const { version } = require('../manifest.json');
const { manifestFor } = require('./manifests.cjs');
const dist = path.resolve(root, 'dist');
const release = path.resolve(dist, `instagram-audio-media-tools-${version}`);

assert.equal(path.dirname(dist), root);
assert.equal(path.dirname(release), dist);
assert.ok(/^instagram-audio-media-tools-\d+\.\d+\.\d+$/.test(path.basename(release)));
// Only this version's generated directory is replaced.
fs.rmSync(release, { recursive: true, force: true });
fs.mkdirSync(release, { recursive: true });
for (const entry of [
  'manifest.json',
  'src',
  'vendor',
  'userscript',
  'assets',
  'README.md',
  'LICENSE',
]) {
  fs.cpSync(path.join(root, entry), path.join(release, entry), { recursive: true });
}
console.log(`Unpacked extension: ${path.relative(root, release)}`);

for (const target of ['chromium', 'firefox']) {
  const output = path.join(release, target);
  fs.mkdirSync(output, { recursive: true });
  for (const entry of ['src', 'vendor', 'LICENSE']) {
    fs.cpSync(path.join(root, entry), path.join(output, entry), { recursive: true });
  }
  fs.writeFileSync(
    path.join(output, 'manifest.json'),
    JSON.stringify(manifestFor(target), null, 2) + '\n',
  );
  console.log(`${target}: ${path.relative(root, output)}`);
}
