// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
/* Media parsing shared by the page resolver and isolated downloader UI. */
globalThis.InstaAudioDownloadCore = (() => {
  'use strict';
  function allowed(url) {
    try {
      const value = new URL(url);
      return (
        value.protocol === 'https:' &&
        !value.username &&
        !value.password &&
        ['instagram.com', 'cdninstagram.com', 'fbcdn.net'].some(
          (domain) => value.hostname === domain || value.hostname.endsWith(`.${domain}`),
        )
      );
    } catch {
      return false;
    }
  }
  function shortcodeID(code) {
    if (!/^[A-Za-z0-9_-]{1,16}$/.test(code)) return '';
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    let value = 0n;
    for (const letter of code) value = value * 64n + BigInt(alphabet.indexOf(letter));
    return value.toString();
  }
  function baseID(value) {
    return String(value || '').split('_')[0];
  }
  function sameURL(a, b) {
    try {
      const first = new URL(a),
        second = new URL(b);
      return first.hostname === second.hostname && first.pathname === second.pathname;
    } catch {
      return false;
    }
  }
  function dedupe(items) {
    const result = new Map();
    for (const item of items) {
      if (!allowed(item.url) || (item.audioUrl && !allowed(item.audioUrl))) continue;
      const key = `${item.mode || 'direct'}:${item.url}:${item.audioUrl || ''}`;
      const previous = result.get(key);
      if (!previous || item.width * item.height > previous.width * previous.height)
        result.set(key, item);
    }
    return [...result.values()].sort(
      (a, b) =>
        b.width * b.height - a.width * a.height ||
        (a.mode === 'direct' ? 0 : 1) - (b.mode === 'direct' ? 0 : 1) ||
        (b.bandwidth || 0) - (a.bandwidth || 0),
    );
  }
  function dimension(value) {
    return Math.min(20000, Math.max(0, Number(value) || 0));
  }
  function direct(items, kind) {
    return (Array.isArray(items) ? items : [])
      .slice(0, 40)
      .map((item) => ({
        kind,
        mode: 'direct',
        url: item.url || item.src || item.progressive_url,
        width: dimension(item.width || item.config_width || item.metadata?.width),
        height: dimension(item.height || item.config_height || item.metadata?.height),
      }))
      .filter((item) => allowed(item.url));
  }
  function dashVersions(manifest, hasAudio) {
    if (typeof manifest !== 'string' || manifest.length > 2 * 1024 * 1024) return [];
    const xml = new DOMParser().parseFromString(manifest, 'application/xml');
    if (
      xml.querySelector('parsererror') ||
      xml.getElementsByTagNameNS('*', 'ContentProtection').length
    )
      return [];
    const representations = [...xml.getElementsByTagNameNS('*', 'Representation')]
      .map((item) => {
        const parent = item.parentElement;
        const get = (key) => item.getAttribute(key) || parent?.getAttribute(key) || '';
        const base = item.getElementsByTagNameNS('*', 'BaseURL')[0];
        return {
          url: base?.textContent.trim(),
          mime: get('mimeType'),
          codec: get('codecs'),
          width: dimension(get('width')),
          height: dimension(get('height')),
          bandwidth: Number(get('bandwidth') || get('FBAvgBitrate')) || 0,
        };
      })
      .filter((item) => allowed(item.url));
    const audio = representations
      .filter((item) => item.mime === 'audio/mp4')
      .sort((a, b) => b.bandwidth - a.bandwidth)[0];
    if (!audio && hasAudio !== false) return [];
    return representations
      .filter((item) => item.mime === 'video/mp4')
      .map((item) => ({
        ...item,
        mode: 'dash',
        kind: 'video',
        audioUrl: audio?.url || null,
        audioCodec: audio?.codec || '',
      }));
  }
  function media(node, inherited = {}) {
    if (!node || typeof node !== 'object') return null;
    const images = direct(node.image_versions2?.candidates || node.display_resources, 'image');
    if (allowed(node.display_url))
      images.push({
        kind: 'image',
        mode: 'direct',
        url: node.display_url,
        width: dimension(node.dimensions?.width),
        height: dimension(node.dimensions?.height),
      });
    const videos = direct(node.video_versions, 'video');
    if (allowed(node.video_url))
      videos.push({
        kind: 'video',
        mode: 'direct',
        url: node.video_url,
        width: dimension(node.dimensions?.width || node.original_width),
        height: dimension(node.dimensions?.height || node.original_height),
      });
    const delivery =
      node.videoDeliveryResponseFragment?.videoDeliveryResponseResult ||
      node.video_delivery_response ||
      node.videoDeliveryResponseResult;
    videos.push(...direct(delivery?.progressive_urls || node.progressive_urls, 'video'));
    const manifest =
      node.video_dash_manifest ||
      node.dash_manifest ||
      delivery?.dash_manifest ||
      delivery?.dash_manifest_xml_string;
    const dash = dashVersions(manifest, node.has_audio);
    const kind =
      Number(node.media_type) === 2 ||
      node.is_video === true ||
      /GraphVideo$/i.test(node.__typename || '') ||
      Number(node.video_duration) > 0 ||
      node.product_type === 'clips' ||
      videos.length ||
      dash.length ||
      delivery ||
      manifest
        ? 'video'
        : 'image';
    const variants = dedupe(kind === 'video' ? [...videos, ...dash] : images);
    // Keep identifiable video records even before Instagram supplies the
    // playable URLs. Their images are covers, not downloadable photo posts.
    if (
      !variants.length &&
      !(kind === 'video' && (node.pk || node.id || node.code || node.shortcode))
    )
      return null;
    return {
      id: String(node.pk || node.id || ''),
      code: String(node.code || node.shortcode || inherited.code || ''),
      kind,
      poster: dedupe(images)[0]?.url || '',
      variants,
    };
  }
  function post(node) {
    if (!node || typeof node !== 'object') return null;
    const code = String(node.code || node.shortcode || '');
    const children =
      node.carousel_media || node.edge_sidecar_to_children?.edges?.map((edge) => edge.node);
    const items = Array.isArray(children)
      ? children
          .slice(0, 40)
          .map((child) => media(child, { code }))
          .filter(Boolean)
      : [media(node)].filter(Boolean);
    if (!items.length) return null;
    const expectedCount = Array.isArray(children) ? children.length : 1;
    return {
      id: String(node.pk || node.id || ''),
      code,
      username: String(node.user?.username || node.owner?.username || ''),
      expectedCount,
      incomplete: items.length !== expectedCount || items.some((item) => !item.variants.length),
      items,
    };
  }
  function walk(root, visit, { limit = 12000, depth = 15 } = {}) {
    const stack = [{ value: root, depth: 0 }],
      seen = new Set();
    while (stack.length && seen.size < limit) {
      const current = stack.pop(),
        value = current.value;
      if (
        !value ||
        typeof value !== 'object' ||
        seen.has(value) ||
        current.depth > depth ||
        value.nodeType ||
        value === globalThis
      )
        continue;
      seen.add(value);
      if (visit(value) === false) continue;
      let entries;
      try {
        entries = Object.entries(value);
      } catch {
        continue;
      }
      for (const [key, child] of entries.slice(0, 1000)) {
        if (['return', 'sibling', 'alternate', 'stateNode', '_owner', 'ref'].includes(key))
          continue;
        if (child && typeof child === 'object')
          stack.push({ value: child, depth: current.depth + 1 });
      }
    }
  }
  function collect(root) {
    const results = [];
    walk(root, (node) => {
      const result = post(node);
      // A recognized media object owns its nested delivery metadata. Walking
      // those wrappers again would create duplicate, anonymous copies.
      if (result) {
        results.push(result);
        return false;
      }
    });
    return results;
  }
  function matches(post, context) {
    return Boolean(
      (context.code && post.code === context.code) ||
      (context.id && baseID(post.id) === baseID(context.id)) ||
      post.items.some(
        (item) =>
          (context.id && baseID(item.id) === baseID(context.id)) ||
          (context.poster && sameURL(item.poster, context.poster)) ||
          item.variants.some((variant) => sameURL(variant.url, context.src)),
      ),
    );
  }
  return {
    allowed,
    shortcodeID,
    baseID,
    sameURL,
    direct,
    dedupe,
    dashVersions,
    media,
    post,
    walk,
    collect,
    matches,
  };
})();
