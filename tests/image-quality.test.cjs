const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function setup(sizes) {
  const calls = [];
  class Image {
    set src(url) {
      calls.push(url);
      const size = sizes[url];
      if (size === 'timeout') return;
      queueMicrotask(() => {
        if (!size) return this.onerror?.();
        [this.naturalWidth, this.naturalHeight] = size;
        this.onload?.();
      });
    }
  }
  const context = vm.createContext({ Image, setTimeout, clearTimeout, Date });
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, '../src/content/image-quality.js'), 'utf8'),
    context,
  );
  return { rank: context.InstaAudioImageQuality.rank, calls };
}

const item = (url, width = 0, height = 0) => ({ url, kind: 'image', width, height });

test('unknown high-resolution image outranks known 150px thumbnail; actual size overrides metadata', async () => {
  const app = setup({ small: [150, 150], hd: [1080, 1080], medium: [640, 640] });
  const ranked = await app.rank([item('small', 9999, 9999), item('hd'), item('medium')]);
  assert.equal(ranked.map((image) => image.url).join(','), 'hd,medium,small');
  assert.equal(ranked[0].width, 1080);
  assert.equal(ranked[2].width, 150);
  assert.equal(
    ranked.every((image) => image.measured),
    true,
  );
});

test('broken and timed-out URLs cannot displace a successfully measured image', async () => {
  const app = setup({ valid: [300, 300], stalled: 'timeout' });
  const ranked = await app.rank(
    [item('broken', 9000, 9000), item('stalled', 4000, 4000), item('valid')],
    { timeout: 25 },
  );
  assert.equal(ranked[0].url, 'valid');
  assert.equal(ranked[0].available, true);
  assert.equal(ranked[1].measured, false);
  assert.equal(ranked[2].available, false);
});

test('reopening reuses successful measurements and retries failed images', async () => {
  const app = setup({ valid: [640, 640] });
  await app.rank([item('valid'), item('broken')]);
  await app.rank([item('valid'), item('broken')]);
  assert.equal(app.calls.filter((url) => url === 'valid').length, 1);
  assert.equal(app.calls.filter((url) => url === 'broken').length, 2);
});
