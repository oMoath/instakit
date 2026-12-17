const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const scope = vm.createContext({ URL });
vm.runInContext(
  fs.readFileSync(path.join(__dirname, '../src/shared/media-parser.js'), 'utf8'),
  scope,
);
const allowed = scope.InstaAudioDownloadCore.allowed;

async function runtime(api, assemble = () => {}) {
  const { createUserscriptRuntime } = await import('../src/userscript/runtime.mjs');
  return createUserscriptRuntime({ version: '1.0.0', allowed, assemble, api });
}

test('userscript download validates sources, sanitizes names and forwards manager settings', async () => {
  let request;
  const app = await runtime({
    download: (options) => {
      request = options;
      options.onload();
    },
  });
  assert.equal((await app.runtime.download({ url: 'https://evil.test/video.mp4' })).ok, false);
  assert.equal(request, undefined);
  const result = await app.runtime.download({
    url: 'https://scontent.cdninstagram.com/video.mp4',
    filename: '../../bad/name.mp4',
    saveAs: false,
  });
  assert.equal(result.ok, true);
  assert.equal(request.name, '_.._bad_name.mp4');
  assert.equal(request.saveAs, false);
});

test('userscript reports disabled downloads without retrying', async () => {
  let calls = 0;
  const app = await runtime({
    download: (options) => {
      calls++;
      options.onerror({ error: 'not_enabled' });
    },
  });
  const result = await app.runtime.download({ url: 'https://scontent.cdninstagram.com/video.mp4' });
  assert.equal(result.ok, false);
  assert.match(result.error, /Enable downloads/);
  assert.equal(calls, 1);
});

test('userscript fetches assembly tracks anonymously and rejects redirects and oversized responses', async () => {
  for (const failure of ['redirect', 'large', 'denied', null]) {
    let request;
    const app = await runtime(
      {
        request: (options) => {
          request = options;
          queueMicrotask(() =>
            failure === 'large'
              ? options.onprogress({ loaded: 301 * 1024 * 1024, total: 0 })
              : options.onload({
                  finalUrl: failure === 'redirect' ? 'https://evil.test/track' : options.url,
                  status: failure === 'denied' ? 403 : 200,
                  response: vm.runInNewContext('new ArrayBuffer(2)'),
                }),
          );
          return { abort() {} };
        },
      },
      async (video, audio, progress, fetchTrack) => fetchTrack(video),
    );
    const work = app.assembler.assemble(
      { url: 'https://scontent.cdninstagram.com/video.mp4' },
      () => {},
    );
    if (failure)
      await assert.rejects(
        work,
        failure === 'redirect' ? /redirect/ : failure === 'large' ? /too large/ : /403/,
      );
    else assert.equal((await work).status, 200);
    assert.equal(request.anonymous, true);
    assert.equal(request.responseType, 'arraybuffer');
  }
});
