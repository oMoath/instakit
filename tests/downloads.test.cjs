const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function setup() {
  let listener;
  const requests = [];
  const chrome = {
    runtime: {
      id: 'extension-id',
      onMessage: {
        addListener(fn) {
          listener = fn;
        },
      },
    },
    downloads: {
      download(options, callback) {
        requests.push(options);
        callback(42);
      },
    },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/background.js'), 'utf8'), {
    chrome,
    URL,
  });
  return {
    requests,
    call(message, sender = { id: 'extension-id', url: 'https://www.instagram.com/p/example/' }) {
      let response;
      listener(message, sender, (value) => (response = value));
      return response;
    },
  };
}

test('allows an Instagram CDN download and sanitizes its filename', () => {
  const app = setup();
  const result = app.call({
    type: 'instaaudio:download',
    url: 'https://scontent.cdninstagram.com/video.mp4?token=signed',
    filename: '../../bad/name.mp4',
  });
  assert.equal(result.ok, true);
  assert.equal(app.requests.length, 1);
  assert.equal(app.requests[0].url, 'https://scontent.cdninstagram.com/video.mp4?token=signed');
  assert.ok(!app.requests[0].filename.slice('Instagram/'.length).includes('/'));
  assert.equal(app.requests[0].saveAs, true);
});

test('rejects unrelated URLs, fake CDN suffixes, credentials, and non-HTTPS URLs', () => {
  const app = setup();
  for (const url of [
    'https://example.com/file.mp4',
    'https://cdninstagram.com.evil.test/a',
    'http://fbcdn.net/a',
    'https://user:password@fbcdn.net/a',
    'file:///C:/Windows/test',
    'blob:https://www.instagram.com/test',
  ]) {
    assert.equal(app.call({ type: 'instaaudio:download', url }).ok, false);
  }
  assert.equal(app.requests.length, 0);
});

test('ignores messages from another extension or a page outside Instagram', () => {
  const app = setup();
  const message = { type: 'instaaudio:download', url: 'https://scontent.fbcdn.net/file.jpg' };
  app.call(message, { id: 'other-extension', url: 'https://www.instagram.com/' });
  app.call(message, { id: 'extension-id', url: 'https://example.com/' });
  assert.equal(app.requests.length, 0);
});

test('assembled media accepts only local Instagram blob URLs and supports explicit batch saves', () => {
  const app = setup();
  const url = 'blob:https://www.instagram.com/00000000-0000-0000-0000-000000000000';
  assert.equal(app.call({ type: 'instaaudio:download', url }).ok, false);
  assert.equal(
    app.call({ type: 'instaaudio:download', url, assembled: true, saveAs: false }).ok,
    true,
  );
  assert.equal(app.requests[0].saveAs, false);
  assert.equal(
    app.call({
      type: 'instaaudio:download',
      url: 'blob:https://evil.test/00000000-0000-0000-0000-000000000000',
      assembled: true,
    }).ok,
    false,
  );
});
