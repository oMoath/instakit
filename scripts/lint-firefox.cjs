const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { version } = require('../manifest.json');
const root = path.resolve(__dirname, '..');
const cli = path.join(path.dirname(require.resolve('web-ext')), 'bin/web-ext.js');
const source = path.join(root, 'dist', `instagram-audio-media-tools-${version}`, 'firefox');
const result = spawnSync(
  process.execPath,
  [cli, 'lint', '--source-dir', source, '--warnings-as-errors'],
  { stdio: 'inherit' },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
