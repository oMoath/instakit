// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  // Observe media metadata already delivered to this page. No extra requests,
  // private API calls, credentials, or persistent account data are involved.
  const cache = new Map();
  const posts = new Map();
  globalThis.InstaAudioGetLoadedPosts = () => [...posts.values()];
  const MAX_TEXT = 8 * 1024 * 1024;
  let timer;
  const allowed = (value) => {
    try {
      const url = new URL(value);
      return (
        url.protocol === 'https:' &&
        ['cdninstagram.com', 'fbcdn.net', 'instagram.com'].some(
          (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),
        )
      );
    } catch {
      return false;
    }
  };

  function variants(items, kind) {
    return (Array.isArray(items) ? items : [])
      .slice(0, 30)
      .filter((item) => item && allowed(item.url || item.src))
      .map((item) => ({
        url: item.url || item.src,
        kind,
        width: Number(item.width || item.config_width) || 0,
        height: Number(item.height || item.config_height) || 0,
      }));
  }

  function publish() {
    clearTimeout(timer);
    timer = setTimeout(
      () =>
        document.dispatchEvent(
          new CustomEvent('instaaudio:catalog:v1', {
            detail: JSON.stringify([...cache.values()]),
          }),
        ),
      100,
    );
  }

  function remember(record) {
    const key = `${record.type}:${record.id || record.code || record.username || record.variants[0]?.url}`;
    if (!record.variants.length) return;
    const previous = cache.get(key);
    if (previous)
      record.variants = [
        ...new Map(
          [...previous.variants, ...record.variants].map((item) => [item.url, item]),
        ).values(),
      ].slice(0, 40);
    cache.delete(key);
    cache.set(key, record);
    while (cache.size > 200) cache.delete(cache.keys().next().value);
  }

  function inspect(root) {
    for (const post of globalThis.InstaAudioDownloadCore.collect(root)) {
      const key = post.id || post.code || post.items[0]?.variants[0]?.url;
      const previous = posts.get(key);
      // Repeated thumbnail-only responses must not downgrade a resolved video.
      if (
        previous &&
        previous.items.some((item) => item.kind === 'video') &&
        !post.items.some((item) => item.kind === 'video') &&
        previous.expectedCount === post.expectedCount
      )
        continue;
      if (
        previous &&
        !previous.incomplete &&
        post.incomplete &&
        previous.items.length === post.items.length &&
        previous.items.every(
          (item, index) => item.id === post.items[index].id && item.kind === post.items[index].kind,
        )
      )
        continue;
      posts.delete(key);
      posts.set(key, post);
      while (posts.size > 200) posts.delete(posts.keys().next().value);
    }
    const stack = [root];
    let visited = 0;
    while (stack.length && visited++ < 60000) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue;
      if (Array.isArray(node)) {
        stack.push(...node.slice(0, 1000));
        continue;
      }
      const video = variants(node.video_versions, 'video');
      if (allowed(node.video_url))
        video.push({
          url: node.video_url,
          kind: 'video',
          width: Number(node.dimensions?.width) || 0,
          height: Number(node.dimensions?.height) || 0,
        });
      const images = variants(node.image_versions2?.candidates || node.display_resources, 'image');
      if (allowed(node.display_url))
        images.push({
          url: node.display_url,
          kind: 'image',
          width: Number(node.dimensions?.width) || 0,
          height: Number(node.dimensions?.height) || 0,
        });
      const id = String(node.pk || node.id || '').slice(0, 100);
      const code = String(node.code || node.shortcode || '').slice(0, 80);
      // Keep video posters separate from video download choices.
      if (video.length || images.length)
        remember({ type: 'media', id, code, variants: [...video, ...images] });
      const avatar = variants(node.hd_profile_pic_versions, 'image');
      for (const item of [node.hd_profile_pic_url_info]) {
        if (item && allowed(item.url))
          avatar.push({
            url: item.url,
            kind: 'image',
            width: Number(item.width) || 0,
            height: Number(item.height) || 0,
          });
      }
      for (const url of [node.profile_pic_url_hd, node.profile_pic_url]) {
        if (allowed(url)) avatar.push({ url, kind: 'image', width: 0, height: 0 });
      }
      if (node.username && avatar.length)
        remember({
          type: 'profile',
          username: String(node.username).slice(0, 80),
          id,
          variants: avatar,
        });
      for (const value of Object.values(node))
        if (value && typeof value === 'object') stack.push(value);
    }
    publish();
  }

  function parse(text) {
    if (typeof text !== 'string' || text.length > MAX_TEXT) return;
    try {
      inspect(JSON.parse(text.replace(/^for\s*\(;;\);\s*/, '')));
    } catch {
      /* not JSON */
    }
  }

  const originalFetch = window.fetch;
  window.fetch = function (...args) {
    const promise = Reflect.apply(originalFetch, this, args);
    promise.then(
      (response) => {
        try {
          const url = new URL(response.url, location.href);
          if (
            url.origin !== location.origin ||
            !response.headers.get('content-type')?.includes('json')
          )
            return;
          const size = Number(response.headers.get('content-length'));
          if (size > MAX_TEXT) return;
          response
            .clone()
            .text()
            .then(parse)
            .catch(() => {});
        } catch {
          /* retain original fetch behavior */
        }
      },
      () => {},
    );
    return promise;
  };

  const send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (...args) {
    this.addEventListener(
      'load',
      () => {
        try {
          if (new URL(this.responseURL, location.href).origin !== location.origin) return;
          if (!this.getResponseHeader('content-type')?.includes('json')) return;
          if (this.responseType === 'json') inspect(this.response);
          else if (!this.responseType || this.responseType === 'text') parse(this.responseText);
        } catch {
          /* ignore unrelated responses */
        }
      },
      { once: true },
    );
    return Reflect.apply(send, this, args);
  };

  const scanned = new WeakSet();
  function scanScripts() {
    for (const script of document.querySelectorAll('script[type="application/json"]')) {
      if (scanned.has(script)) continue;
      scanned.add(script);
      parse(script.textContent);
    }
  }
  document.addEventListener('instaaudio:catalog-request:v1', () => {
    scanScripts();
    publish();
  });
  document.addEventListener('DOMContentLoaded', scanScripts, { once: true });
})();
