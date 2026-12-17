const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function setup() {
  class CustomEvent extends Event {
    constructor(type, options = {}) {
      super(type);
      this.detail = options.detail;
    }
  }
  class Media extends EventTarget {
    loop = false;
    paused = true;
    ended = false;
    currentTime = 10;
    plays = 0;
    play() {
      this.plays++;
      this.paused = false;
      this.ended = false;
      return Promise.resolve();
    }
  }
  const document = new EventTarget();
  document.querySelectorAll = () => [];
  const location = { pathname: '/someone/saved/audio/' };
  let tick;
  let status;
  document.addEventListener('instaaudio:status:v1', (event) => {
    status = event.detail;
  });
  const context = vm.createContext({
    document,
    location,
    HTMLMediaElement: Media,
    CustomEvent,
    queueMicrotask,
    setInterval(callback) {
      tick = callback;
    },
  });
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, '../src/page/audio-player.js'), 'utf8'),
    context,
  );
  return {
    Media,
    location,
    tick: () => tick(),
    status: () => status,
    enable(value = true) {
      document.dispatchEvent(
        new CustomEvent('instaaudio:config:v1', { detail: value ? 'on' : 'off' }),
      );
    },
  };
}

test('loops detached players, follows a new sound, restores loop on disable', () => {
  const app = setup();
  const first = new app.Media();
  const second = new app.Media();
  app.enable();
  assert.equal(app.status(), 'waiting');
  first.play();
  assert.equal(first.loop, true);
  second.play();
  assert.equal(first.loop, false);
  assert.equal(second.loop, true);
  app.enable(false);
  assert.equal(second.loop, false);
});

test('enabling during playback works and preserves the original loop setting', () => {
  const app = setup();
  const audio = new app.Media();
  audio.loop = true;
  audio.play();
  app.enable();
  assert.equal(app.status(), 'ready');
  app.enable(false);
  assert.equal(audio.loop, true);
});

test('leaving Saved Audio releases the player and ignores feed playback', () => {
  const app = setup();
  const audio = new app.Media();
  app.enable();
  audio.play();
  app.location.pathname = '/';
  app.tick();
  assert.equal(audio.loop, false);
  const feed = new app.Media();
  feed.play();
  assert.equal(feed.loop, false);
});

test('fallback restarts an ended clip, but disable cancels a queued restart', async () => {
  const app = setup();
  const audio = new app.Media();
  app.enable();
  audio.play();
  audio.ended = true;
  audio.dispatchEvent(new Event('ended'));
  await Promise.resolve();
  assert.equal(audio.currentTime, 0);
  assert.equal(audio.plays, 2);
  audio.ended = true;
  audio.dispatchEvent(new Event('ended'));
  app.enable(false);
  await Promise.resolve();
  assert.equal(audio.plays, 2);
});

test('manual pause is respected and switching cancels an old ended event', async () => {
  const app = setup();
  const first = new app.Media();
  const second = new app.Media();
  app.enable();
  first.play();
  first.paused = true;
  app.tick();
  assert.equal(first.plays, 1);
  first.ended = true;
  first.dispatchEvent(new Event('ended'));
  second.play();
  await Promise.resolve();
  assert.equal(first.plays, 1);
  assert.equal(second.loop, true);
});

test('site resetting the loop flag is repaired without resuming a paused clip', () => {
  const app = setup();
  const audio = new app.Media();
  app.enable();
  audio.play();
  audio.loop = false;
  audio.paused = true;
  app.tick();
  assert.equal(audio.loop, true);
  assert.equal(audio.plays, 1);
});
