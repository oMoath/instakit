// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  const Core = globalThis.InstaAudioDownloadCore;
  const pending = new Map();
  async function readJSON(response) {
    const text = await response.text();
    if (text.length > 8 * 1024 * 1024)
      throw new Error(
        'Instagram returned too much media data. Open the post directly and try again.',
      );
    return JSON.parse(text.replace(/^for\s*\(;;\);\s*/, ''));
  }

  function loadedMedia(element) {
    const found = [];
    let nearest = null;
    const seen = new Set();
    for (
      let target = element, level = 0;
      target && target !== document.body && level < 10;
      target = target.parentElement, level++
    ) {
      for (const key of Object.keys(target).filter(
        (key) => key.startsWith('__reactProps$') || key.startsWith('__reactFiber$'),
      )) {
        let fiber = target[key];
        for (let step = 0; fiber && step < 25; fiber = fiber.return, step++) {
          if (seen.has(fiber)) break;
          seen.add(fiber);
          const values = Core.collect(fiber.memoizedProps || fiber.pendingProps || fiber);
          if (!nearest && values.length === 1 && values[0].items.length === 1) nearest = values[0];
          found.push(...values);
          if (
            fiber.stateNode instanceof Element &&
            fiber.stateNode.matches('article,[role="dialog"]')
          )
            break;
          if (!key.startsWith('__reactFiber$')) break;
        }
      }
      if (target.matches('article,[role="dialog"]')) break;
    }
    return { found, nearest };
  }

  async function info(id) {
    if (!/^\d{1,30}$/.test(id)) return null;
    if (pending.has(id)) return pending.get(id);
    const promise = (async () => {
      const response = await fetch(`/api/v1/media/${id}/info/`, {
        method: 'GET',
        credentials: 'same-origin',
        signal: AbortSignal.timeout(12000),
        headers: { 'X-IG-App-ID': '936619743392459', 'X-Requested-With': 'XMLHttpRequest' },
      });
      if (!response.ok) {
        const error = new Error(
          response.status === 429
            ? 'Instagram is limiting requests. Try again later.'
            : [401, 403].includes(response.status)
              ? 'Instagram didn’t allow this media request. Refresh the page and check your sign-in.'
              : `Media lookup failed (${response.status}).`,
        );
        error.status = response.status;
        throw error;
      }
      try {
        return await readJSON(response);
      } catch {
        throw new Error('Instagram didn’t return media data. Refresh the page and try again.');
      }
    })();
    pending.set(id, promise);
    try {
      return await promise;
    } finally {
      pending.delete(id);
    }
  }

  function pageToken() {
    for (const script of document.scripts) {
      if (script.textContent.length > 8 * 1024 * 1024) continue;
      const match =
        script.textContent.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/) ||
        script.textContent.match(/"dtsg":\s*\{\s*"token":"([^"]+)"/);
      if (match) return match[1];
    }
    return '';
  }

  async function graphPost(code, token) {
    // On-demand exact-post lookup, adapted from the linked downloader. Session
    // tokens stay in the page world and are sent only back to Instagram.
    const csrf =
      document.cookie
        .split(';')
        .map((item) => item.trim())
        .find((item) => item.startsWith('csrftoken='))
        ?.slice(10) || '';
    const response = await fetch('/api/graphql', {
      method: 'POST',
      credentials: 'same-origin',
      signal: AbortSignal.timeout(12000),
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-IG-App-ID': '936619743392459',
        'X-FB-Friendly-Name': 'PolarisPostActionLoadPostQueryShortcodeQuery',
        ...(csrf ? { 'X-CSRFToken': csrf } : {}),
      },
      body: new URLSearchParams({
        fb_dtsg: token,
        fb_api_caller_class: 'RelayModern',
        fb_api_req_friendly_name: 'PolarisPostActionLoadPostQueryShortcodeQuery',
        doc_id: '40696356010007768',
        variables: JSON.stringify({
          shortcode: code,
          __relay_internal__pv__PolarisLinksInMediaEnabledrelayprovider: true,
          __relay_internal__pv__PolarisMultiCaptionCarouselEnabledrelayprovider: false,
        }),
        server_timestamps: 'true',
      }),
    });
    if ([401, 403, 429].includes(response.status)) {
      const error = new Error(
        response.status === 429
          ? 'Instagram is limiting requests. Try again later.'
          : 'Instagram didn’t allow this media request. Refresh the page and check your sign-in.',
      );
      error.status = response.status;
      throw error;
    }
    if (!response.ok) return null;
    try {
      return await readJSON(response);
    } catch {
      return null;
    }
  }

  document.addEventListener('instaaudio:resolve:v1', async (event) => {
    let request;
    try {
      request = JSON.parse(event.detail);
    } catch {
      return;
    }
    if (!/^[a-z0-9-]{1,80}$/i.test(request.requestId || '')) return;
    const element = document.querySelector(`[data-instaaudio-resolve="${request.requestId}"]`);
    if (!element || !element.matches('img,video')) return;
    const context = {
      code: /^[A-Za-z0-9_-]{1,40}$/.test(request.code || '') ? request.code : '',
      id: /^\d{1,30}$/.test(request.id || '') ? request.id : '',
      src: element.currentSrc || element.src || '',
      poster:
        element.poster || (element.tagName === 'IMG' ? element.currentSrc || element.src : ''),
    };
    let expectedKind = element.tagName === 'VIDEO' ? 'video' : '';
    const usable = (post) =>
      post &&
      !post.incomplete &&
      (!expectedKind ||
        post.items.some((item) => item.kind === expectedKind && item.variants.length));
    const reply = (result) =>
      document.dispatchEvent(
        new CustomEvent('instaaudio:resolved:v1', {
          detail: JSON.stringify({ requestId: request.requestId, kind: expectedKind, ...result }),
        }),
      );
    try {
      const { found: loaded, nearest } = loadedMedia(element);
      const available = [...loaded, ...(globalThis.InstaAudioGetLoadedPosts?.() || [])];
      const active =
        loaded.find(
          (post) =>
            post.items.length === 1 &&
            (context.id
              ? Core.matches(post, context)
              : Core.sameURL(post.items[0].poster, element.poster) || Core.matches(post, context)),
        ) || nearest;
      const lookup = { ...context, id: context.id || Core.shortcodeID(context.code) };
      const exact = available.filter((post) => Core.matches(post, lookup));
      // A thumbnail snapshot may arrive before the video URLs. For a single
      // post, explicit video metadata is stronger evidence than that snapshot.
      if (
        !expectedKind &&
        !exact.some((post) => post.expectedCount > 1) &&
        exact.some((post) => post.items.length === 1 && post.items[0].kind === 'video')
      )
        expectedKind = 'video';
      const match = (
        exact.length
          ? exact
          : available.filter(
              (post) =>
                !context.code &&
                !context.id &&
                active &&
                post.items.some(
                  (item) => item.id && Core.baseID(item.id) === Core.baseID(active.id),
                ),
            )
      ).sort((a, b) => Number(usable(b)) - Number(usable(a)) || b.items.length - a.items.length)[0];
      if (!expectedKind && match?.items.length === 1 && match.items[0].kind === 'video')
        expectedKind = 'video';
      if (usable(match)) {
        const activeId =
          active &&
          match.items.some((item) => Core.baseID(item.id) === Core.baseID(active.items[0]?.id))
            ? active.items[0].id
            : context.id;
        reply({ ok: true, post: match, activeId });
        return;
      }
      // Without a DOM permalink, a directly attached React media object is
      // still tied to this exact player; never pick arbitrary page metadata.
      if (!context.code && !context.id && usable(nearest)) {
        reply({ ok: true, post: nearest, activeId: nearest.items[0].id });
        return;
      }
      const id = context.id || Core.shortcodeID(context.code);
      const token = context.code ? pageToken() : '';
      if (!id && !token && !match?.id) {
        reply({
          ok: false,
          error: 'Couldn’t identify this media. Open the post or story directly and try again.',
        });
        return;
      }
      const graph = token ? await graphPost(context.code, token) : null;
      const graphResult =
        graph &&
        Core.collect(graph)
          .filter((post) => Core.matches(post, { ...context, id }))
          .sort((a, b) => b.items.length - a.items.length)[0];
      if (usable(graphResult)) {
        reply({ ok: true, post: graphResult, activeId: context.id || '' });
        return;
      }
      const json = await info(Core.baseID(match?.id || graphResult?.id || id));
      const posts = Core.collect(json);
      const post = posts
        .filter((post) => Core.matches(post, { ...context, id: id || Core.baseID(match?.id) }))
        .sort(
          (a, b) => Number(usable(b)) - Number(usable(a)) || b.items.length - a.items.length,
        )[0];
      const result = [post, graphResult, match].find(
        (candidate) =>
          candidate &&
          (!expectedKind ||
            candidate.items.some((item) => item.kind === expectedKind && item.variants.length)),
      );
      reply(
        result
          ? { ok: true, post: result, activeId: context.id || '' }
          : { ok: false, error: 'Instagram returned no downloadable files for this media.' },
      );
    } catch (error) {
      reply({
        ok: false,
        error: error.name === 'TimeoutError' ? 'Media lookup timed out. Try again.' : error.message,
      });
    }
  });
})();
