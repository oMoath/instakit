// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  const SOURCE = 'instaaudio-muxer';
  const runtime = globalThis.InstaAudioRuntime;
  const origin = runtime.getURL('').replace(/\/$/, '');
  let frame, ready;
  const jobs = new Map();
  function ensure() {
    if (ready) return ready;
    ready = new Promise((resolve, reject) => {
      frame = document.createElement('iframe');
      frame.hidden = true;
      frame.setAttribute('aria-hidden', 'true');
      frame.src = `${runtime.getURL('src/muxer/muxer-frame.html')}#${encodeURIComponent(location.origin)}`;
      const timer = setTimeout(() => {
        window.removeEventListener('message', onReady);
        frame.remove();
        ready = null;
        reject(new Error('The local video assembler couldn’t start.'));
      }, 15000);
      const onReady = (event) => {
        if (
          event.source !== frame.contentWindow ||
          event.origin !== origin ||
          event.data?.source !== SOURCE ||
          event.data.type !== 'ready'
        )
          return;
        clearTimeout(timer);
        window.removeEventListener('message', onReady);
        resolve();
      };
      window.addEventListener('message', onReady);
      document.documentElement.append(frame);
    });
    return ready;
  }
  window.addEventListener('message', (event) => {
    if (
      !frame ||
      event.source !== frame.contentWindow ||
      event.origin !== origin ||
      event.data?.source !== SOURCE
    )
      return;
    const job = jobs.get(event.data.requestId);
    if (!job) return;
    if (event.data.type === 'progress') {
      job.progress?.(event.data.stage, event.data.percent);
      return;
    }
    jobs.delete(event.data.requestId);
    clearTimeout(job.timer);
    if (event.data.type === 'result' && event.data.blob instanceof Blob)
      job.resolve(event.data.blob);
    else
      job.reject(
        new Error(event.data.message || 'Couldn’t assemble this video. Choose another quality.'),
      );
  });
  async function assemble(item, progress) {
    if (
      !globalThis.InstaAudioDownloadCore.allowed(item.url) ||
      (item.audioUrl && !globalThis.InstaAudioDownloadCore.allowed(item.audioUrl))
    )
      throw new Error('Unsupported media source.');
    await ensure();
    const requestId = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        jobs.delete(requestId);
        reject(new Error('Video assembly timed out. Try a smaller version.'));
      }, 180000);
      jobs.set(requestId, { resolve, reject, progress, timer });
      frame.contentWindow.postMessage(
        {
          source: SOURCE,
          type: 'mux',
          requestId,
          videoUrl: item.url,
          audioUrl: item.audioUrl || null,
        },
        origin,
      );
    });
  }
  globalThis.InstaAudioAssembler = { assemble };
})();
