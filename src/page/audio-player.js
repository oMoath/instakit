// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';

  const CONFIG = 'instaaudio:config:v1';
  const STATUS = 'instaaudio:status:v1';
  const nativePlay = HTMLMediaElement.prototype.play;
  const isAudioPage = () => /\/saved\/audio(?:\/|$)/i.test(location.pathname);
  let enabled = false;
  let current = null;
  let lastPlayed = null;
  let originalLoop = false;
  let lastStatus = '';

  function status(value) {
    lastStatus = value;
    document.dispatchEvent(new CustomEvent(STATUS, { detail: value }));
  }

  function release() {
    if (current) {
      current.loop = originalLoop;
      current.removeEventListener('ended', onEnded);
    }
    current = null;
  }

  function select(media) {
    if (media === current) return;
    release();
    current = media;
    originalLoop = media.loop;
    media.loop = true;
    // Listen directly as Audio() instances need not be attached to the DOM.
    media.addEventListener('ended', onEnded);
    status('ready');
  }

  function onEnded(event) {
    const media = event.target;
    // The site may reset ended or replace the source in its own handler.
    status('finished');
    // Defer to let the site's own ended handlers finish first.
    queueMicrotask(() => {
      if (!enabled || !isAudioPage() || current !== media || !media.ended) return;
      try {
        media.currentTime = 0;
        const result = nativePlay.call(media);
        result?.catch(() => status('blocked'));
      } catch {
        status('blocked');
      }
    });
  }

  function onPlay(media) {
    lastPlayed = media;
    if (enabled && isAudioPage()) select(media);
  }

  // Instagram can create detached players; DOM observation alone misses them.
  HTMLMediaElement.prototype.play = function (...args) {
    const result = Reflect.apply(nativePlay, this, args);
    onPlay(this);
    return result;
  };

  // Covers autoplay and playback started through native browser controls too.
  document.addEventListener(
    'play',
    (event) => {
      if (event.target instanceof HTMLMediaElement) onPlay(event.target);
    },
    true,
  );

  function reconcile() {
    if (!enabled || !isAudioPage()) {
      release();
      return;
    }
    if (current) {
      current.loop = true;
      return;
    }
    const playing =
      lastPlayed && !lastPlayed.paused && !lastPlayed.ended
        ? lastPlayed
        : [...document.querySelectorAll('audio, video')].find(
            (media) => !media.paused && !media.ended,
          );
    if (playing) select(playing);
  }

  document.addEventListener(CONFIG, (event) => {
    if (event.detail !== 'on' && event.detail !== 'off') return;
    const next = event.detail === 'on';
    if (enabled !== next) {
      enabled = next;
      lastStatus = '';
    }
    reconcile();
    status(enabled ? (current ? lastStatus || 'ready' : 'waiting') : 'off');
  });

  // Instagram navigates between pages without reloading the document.
  setInterval(reconcile, 500);
})();
