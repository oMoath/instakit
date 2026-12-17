// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  const cache = new Map();

  // Cross-origin <img> elements expose their intrinsic size without requiring
  // CORS or reading pixel data. Probe the exact signed URL, never resize it.
  function probe(url, timeout) {
    if (cache.has(url)) return cache.get(url);
    const result = new Promise((resolve) => {
      const image = new Image();
      let finished = false;
      const finish = (size) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        image.onload = image.onerror = null;
        resolve(size);
        if (!size) cache.delete(url);
      };
      const timer = setTimeout(() => finish(null), timeout);
      image.onload = () =>
        finish(
          image.naturalWidth && image.naturalHeight
            ? { width: image.naturalWidth, height: image.naturalHeight }
            : null,
        );
      image.onerror = () => finish(null);
      image.referrerPolicy = 'no-referrer';
      image.src = url;
    });
    cache.set(url, result);
    while (cache.size > 200) cache.delete(cache.keys().next().value);
    return result;
  }

  async function rank(items, { timeout = 6000, concurrency = 4 } = {}) {
    const deadline = Date.now() + timeout;
    const results = new Array(items.length);
    let next = 0;
    async function worker() {
      while (next < items.length) {
        const index = next++;
        const item = items[index];
        const remaining = deadline - Date.now();
        const size = remaining > 0 ? await probe(item.url, Math.min(3500, remaining)) : null;
        results[index] = size
          ? { ...item, ...size, measured: true, available: true }
          : { ...item, measured: false, available: false };
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
    return results.sort(
      (a, b) =>
        Number(b.available) - Number(a.available) || b.width * b.height - a.width * a.height,
    );
  }

  globalThis.InstaAudioImageQuality = { rank };
})();
