const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const manifest = require('../manifest.json');
const metadata = require('../package.json');

assert.equal(manifest.version, metadata.version, 'Package and extension versions differ');
assert.equal(manifest.author, 'oMoath');

function localFile(relative) {
  const file = path.resolve(root, relative);
  assert.ok(file.startsWith(root + path.sep), `Path outside extension: ${relative}`);
  assert.ok(fs.statSync(file).isFile(), `Missing file: ${relative}`);
}

localFile(manifest.background.service_worker);
for (const entry of manifest.content_scripts) {
  for (const file of [...(entry.js || []), ...(entry.css || [])]) localFile(file);
}
for (const entry of manifest.web_accessible_resources) {
  for (const pattern of entry.resources) {
    if (pattern.endsWith('/*')) {
      const folder = path.resolve(root, pattern.slice(0, -2));
      assert.ok(folder.startsWith(root + path.sep) && fs.readdirSync(folder).length);
    } else localFile(pattern);
  }
}
for (const file of [
  'LICENSE',
  'vendor/NOTICE.txt',
  'vendor/INSTAGRAM-DOWNLOADER-LICENSE.txt',
  'vendor/mp4box/LICENSE',
])
  localFile(file);

function checkFolder(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      checkFolder(file);
      continue;
    }
    if (!/\.(?:js|cjs|mjs)$/.test(file)) continue;
    const esm = file.endsWith(`${path.sep}muxer-frame.js`);
    const result = spawnSync(
      process.execPath,
      esm ? ['--input-type=module', '--check'] : ['--check', file],
      {
        input: esm ? fs.readFileSync(file) : undefined,
        encoding: 'utf8',
      },
    );
    assert.equal(result.status, 0, `${path.relative(root, file)}\n${result.stderr}`);
  }
}
for (const directory of ['src', 'scripts', 'tests']) checkFolder(path.join(root, directory));
console.log('Manifest paths, licenses, version and JavaScript syntax checked');
