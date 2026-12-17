const fs = require('node:fs');
const path = require('node:path');
const { build } = require('esbuild');
const { Script } = require('node:vm');
const { version } = require('../manifest.json');
const config = require('../userscript.config.json');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const output = 'userscript/instagram-audio-media-tools.user.js';

async function buildUserscript() {
  const pageFiles = require('../manifest.json').content_scripts.find(
    (item) => item.world === 'MAIN',
  ).js;
  const pageSource =
    pageFiles.map(read).join('\n;\n') +
    '\n;document.dispatchEvent(new Event("instaaudio:userscript-ready:v1"));';
  const contentFiles = [
    'src/content/ui-styles.js',
    'src/content/ui.js',
    'src/content/image-quality.js',
    'src/content/audio-controls.js',
    'src/content/media-tools.js',
  ];
  const source = `
import gsapModule from './vendor/gsap.min.js';
import { createMuxedBlob } from './src/muxer/muxer-core.mjs';
import { createUserscriptRuntime } from './src/userscript/runtime.mjs';
if (window.top === window.self && /^https:\\/\\/(?:www\\.)?instagram\\.com$/.test(location.origin)) {
  const pageSource = ${JSON.stringify(pageSource)};
  const readyEvent = 'instaaudio:userscript-ready:v1';
  const inject = () => new Promise((resolve, reject) => {
    const timer = setTimeout(() => { document.removeEventListener(readyEvent, done); reject(new Error('Page integration could not start. Reload Instagram and check userscript site access.')); }, 3000);
    const done = () => { clearTimeout(timer); document.removeEventListener(readyEvent, done); resolve(); };
    document.addEventListener(readyEvent, done);
    try {
      const script = GM_addElement(document.documentElement, 'script', { textContent: pageSource });
      if (!script) throw new Error('The userscript manager could not inject the page integration.');
      script.remove();
    } catch (error) { clearTimeout(timer); document.removeEventListener(readyEvent, done); reject(error); }
  });
  function mount() {
    if (document.getElementById('instaaudio-tools')) return;
    // Private namespace: privileged download helpers never become page globals.
    const globalThis = {};
    const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
    ${read('src/shared/media-parser.js')}
    const adapters = createUserscriptRuntime({ version: ${JSON.stringify(version)}, allowed: globalThis.InstaAudioDownloadCore.allowed, assemble: createMuxedBlob, api: { download: GM_download, request: GM_xmlhttpRequest } });
    globalThis.InstaAudioRuntime = adapters.runtime;
    globalThis.InstaAudioAssembler = adapters.assembler;
    ${contentFiles.map(read).join('\n;\n')}
  }
  const waitFor = (test) => new Promise(resolve => {
    if (test()) { resolve(); return; }
    const observer = new MutationObserver(() => { if (test()) { observer.disconnect(); resolve(); } });
    observer.observe(document, { childList: true, subtree: true });
  });
  waitFor(() => document.documentElement).then(inject).then(() => waitFor(() => document.body)).then(mount).catch(error => console.error('[Instagram Audio & Media Tools]', error.message));
}
`;
  const repository = config.repository;
  if (repository && !/^oMoath\/[\w.-]+$/.test(repository))
    throw new Error('Set repository to oMoath/REPOSITORY in userscript.config.json');
  if (!/^[\w./-]+$/.test(config.branch)) throw new Error('Invalid userscript branch');
  const raw = repository
    ? `https://raw.githubusercontent.com/${repository}/${config.branch}/${output}`
    : '';
  const header = [
    '// ==UserScript==',
    '// @name         Instagram Audio & Media Tools',
    '// @namespace    https://github.com/oMoath',
    `// @version      ${version}`,
    '// @description  Loop saved audio, download media, and preview profile photos on Instagram.',
    '// @author       oMoath',
    '// @copyright    2026, oMoath',
    '// @license      MIT (project code); bundled libraries retain their own licenses',
    `// @homepageURL  ${repository ? `https://github.com/${repository}` : 'https://github.com/oMoath'}`,
    ...(raw ? [`// @downloadURL  ${raw}`, `// @updateURL    ${raw}`] : []),
    '// @match        https://www.instagram.com/*',
    '// @match        https://instagram.com/*',
    '// @run-at       document-start',
    '// @noframes',
    '// @sandbox      DOM',
    '// @inject-into  content',
    '// @grant        GM_addElement',
    '// @grant        GM_download',
    '// @grant        GM_xmlhttpRequest',
    '// @connect      cdninstagram.com',
    '// @connect      fbcdn.net',
    '// @connect      instagram.com',
    '// ==/UserScript==',
    '',
  ].join('\n');
  const bundle = await build({
    stdin: { contents: source, resolveDir: root, sourcefile: 'userscript-entry.js' },
    bundle: true,
    format: 'iife',
    target: ['chrome111', 'firefox115'],
    write: false,
    legalComments: 'inline',
    charset: 'utf8',
  });
  const notices = `/*\nBundled licenses and notices:\n${read('LICENSE')}\n${read('vendor/INSTAGRAM-DOWNLOADER-LICENSE.txt')}\n${read('vendor/mp4box/LICENSE')}\n${read('vendor/NOTICE.txt')}\n*/\n`;
  const result = header + notices + bundle.outputFiles[0].text;
  new Script(result, { filename: output });
  const installLink = raw || `${output}?raw=true`;
  const installBlock = `<!-- userscript-install:start -->\n\n[![Install userscript](assets/install-userscript.svg)](${installLink})\n<!-- userscript-install:end -->`;
  const readme = read('README.md');
  const installMarker = /<!-- userscript-install:start -->[\s\S]*?<!-- userscript-install:end -->/;
  if (!installMarker.test(readme)) throw new Error('README userscript install block is missing.');
  const updatedReadme = readme.replace(installMarker, installBlock);
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(path.join(root, output)) || read(output) !== result)
      throw new Error('Userscript is out of date. Run npm run build:userscript.');
    if (readme !== updatedReadme)
      throw new Error('README install link is out of date. Run npm run build:userscript.');
    console.log('Userscript matches source');
  } else {
    fs.mkdirSync(path.join(root, 'userscript'), { recursive: true });
    fs.writeFileSync(path.join(root, output), result);
    if (readme !== updatedReadme) fs.writeFileSync(path.join(root, 'README.md'), updatedReadme);
    console.log(`Userscript: ${output}`);
  }
}
buildUserscript().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
