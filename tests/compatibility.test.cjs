const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { manifestFor } = require('../scripts/manifests.cjs');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('Firefox and Chromium packages use the appropriate background implementation', () => {
  const firefox = manifestFor('firefox');
  const chromium = manifestFor('chromium');
  assert.deepEqual(firefox.background.scripts, ['src/background.js']);
  assert.equal(firefox.background.service_worker, undefined);
  assert.equal(firefox.minimum_chrome_version, undefined);
  assert.equal(firefox.browser_specific_settings.gecko.strict_min_version, '140.0');
  assert.equal(firefox.browser_specific_settings.gecko_android.strict_min_version, '142.0');
  assert.deepEqual(firefox.content_scripts, chromium.content_scripts);
  assert.equal(chromium.background.service_worker, 'src/background.js');
  assert.equal(require('../manifest.json').background.service_worker, 'src/background.js');
});

test('content runtime uses either browser or chrome APIs without mixing extension URL schemes', async () => {
  for (const namespace of ['browser', 'chrome']) {
    let message;
    const scheme = namespace === 'browser' ? 'moz-extension' : 'chrome-extension';
    const context = {
      [namespace]: {
        runtime: {
          getManifest: () => ({ version: '1.0.0' }),
          getURL: (file) => `${scheme}://extension-id/${file}`,
          sendMessage: async (value) => {
            message = value;
            return { ok: true };
          },
        },
      },
    };
    vm.runInNewContext(read('src/content/extension-runtime.js'), context);
    assert.equal(
      context.InstaAudioRuntime.getURL('src/muxer/muxer-frame.html'),
      `${scheme}://extension-id/src/muxer/muxer-frame.html`,
    );
    assert.equal(
      (
        await context.InstaAudioRuntime.download({
          url: 'https://scontent.cdninstagram.com/video.mp4',
        })
      ).ok,
      true,
    );
    assert.equal(message.type, 'instaaudio:download');
  }
});

test('Firefox Promise downloads return success and failure through the message channel', async () => {
  for (const fail of [false, true]) {
    let listener;
    let saved;
    const browser = {
      runtime: {
        id: 'extension-id',
        onMessage: {
          addListener: (fn) => {
            listener = fn;
          },
        },
      },
      downloads: {
        download: async (options) => {
          saved = options;
          if (fail) throw new Error('Save canceled');
          return 42;
        },
      },
    };
    vm.runInNewContext(read('src/background.js'), { browser, URL });
    const reply = await new Promise((resolve) => {
      const keepOpen = listener(
        {
          type: 'instaaudio:download',
          url: 'https://scontent.cdninstagram.com/video.mp4',
          filename: 'clip.mp4',
        },
        { id: 'extension-id', url: 'https://www.instagram.com/p/example/' },
        resolve,
      );
      assert.equal(keepOpen, true);
    });
    assert.equal(reply.ok, !fail);
    assert.equal(saved.filename, 'Instagram/clip.mp4');
    if (fail) assert.equal(reply.error, 'Save canceled');
    else assert.equal(reply.id, 42);
  }
});
