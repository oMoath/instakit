// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  const UI = globalThis.InstaAudioUI;
  const host = document.createElement('div');
  host.id = 'instaaudio-tools';
  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = UI.styles;
  root.append(style);
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', 'Media download');
  dialog.lang = 'en';
  host.lang = 'en';
  host.dir = 'ltr';
  root.append(dialog);
  document.documentElement.append(host);
  UI.theme(host);
  let catalog = [];
  let badges = [];
  let toastTimer;
  let lastURL = location.href;
  let closing = false;
  let lastFocus;
  let dialogRevision = 0;
  const inlineButtons = new Map();

  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }

  const allowed = globalThis.InstaAudioDownloadCore.allowed;

  function appendCredit() {
    if (dialog.querySelector('.extension-credit')) return;
    const credit = node('footer', null, 'extension-credit');
    const author = node('a', '© 2026 oMoath');
    author.href = 'https://github.com/oMoath';
    author.target = '_blank';
    author.rel = 'noopener noreferrer';
    credit.append(author, node('span', `v${globalThis.InstaAudioRuntime.version}`));
    dialog.append(credit);
  }

  function normalizeVariant(item) {
    if (!item || !allowed(item.url) || !['image', 'video'].includes(item.kind)) return null;
    if (item.mode === 'dash' && item.audioUrl && !allowed(item.audioUrl)) return null;
    return {
      url: item.url,
      kind: item.kind,
      width: Math.max(0, Math.min(20000, Number(item.width) || 0)),
      height: Math.max(0, Math.min(20000, Number(item.height) || 0)),
      mode: item.mode === 'dash' ? 'dash' : 'direct',
      audioUrl: item.mode === 'dash' ? item.audioUrl || null : null,
      codec: String(item.codec || ''),
      bandwidth: Number(item.bandwidth) || 0,
    };
  }

  function unique(items) {
    const byURL = new Map();
    for (const item of items.map(normalizeVariant).filter(Boolean)) {
      const key = `${item.mode}:${item.url}:${item.audioUrl || ''}`;
      const previous = byURL.get(key);
      if (!previous || item.width * item.height > previous.width * previous.height)
        byURL.set(key, item);
    }
    return [...byURL.values()].sort((a, b) => b.width * b.height - a.width * a.height);
  }

  document.addEventListener('instaaudio:catalog:v1', (event) => {
    if (typeof event.detail !== 'string' || event.detail.length > 4 * 1024 * 1024) return;
    try {
      const data = JSON.parse(event.detail);
      if (!Array.isArray(data)) return;
      catalog = data
        .slice(-200)
        .filter((item) => item && Array.isArray(item.variants))
        .map((item) => ({
          type: item.type,
          id: String(item.id || ''),
          code: String(item.code || ''),
          username: String(item.username || ''),
          variants: unique(item.variants.slice(0, 40)),
        }));
    } catch {
      /* ignore malformed page data */
    }
  });

  function requestCatalog() {
    document.dispatchEvent(new CustomEvent('instaaudio:catalog-request:v1'));
  }

  function visible(item) {
    let box = item.getBoundingClientRect();
    if (box.width < 40 || box.height < 40) return false;
    let left = Math.max(0, box.left),
      top = Math.max(0, box.top);
    let right = Math.min(innerWidth, box.right),
      bottom = Math.min(innerHeight, box.bottom);
    if (right - left < 40 || bottom - top < 40) return false;
    for (let parent = item; parent && parent !== document.body; parent = parent.parentElement) {
      const css = getComputedStyle(parent);
      if (css.display === 'none' || css.visibility === 'hidden' || Number(css.opacity) === 0)
        return false;
      if (
        parent !== item &&
        /(hidden|clip|auto|scroll)/.test(`${css.overflowX} ${css.overflowY}`)
      ) {
        box = parent.getBoundingClientRect();
        left = Math.max(left, box.left);
        right = Math.min(right, box.right);
        top = Math.max(top, box.top);
        bottom = Math.min(bottom, box.bottom);
      }
    }
    return right - left >= 40 && bottom - top >= 40;
  }

  function avatar(item) {
    return /profile picture|صورة الملف الشخصي|صورة ملف|صورة شخصية/i.test(item.alt || '');
  }

  function mediaElements() {
    return [...document.querySelectorAll('video, img')]
      .filter((item) => {
        if (item.tagName === 'IMG' && avatar(item)) return false;
        const box = item.getBoundingClientRect();
        return box.width >= 180 && box.height >= 140 && visible(item);
      })
      .filter((item) => item.tagName !== 'IMG' || !item.parentElement?.querySelector('video'));
  }

  function sourceKey(value) {
    try {
      const url = new URL(value);
      return `${url.hostname}${url.pathname}`;
    } catch {
      return value;
    }
  }

  function contextFor(item) {
    const container = item.closest('article, [role="dialog"]') || item.parentElement;
    const link = container?.querySelector('a[href*="/p/"],a[href*="/reel/"],a[href*="/reels/"]');
    const pathname = /^\/(?:p|tv|reel|reels)\/[^/]+/.test(location.pathname)
      ? location.pathname
      : link
        ? new URL(link.href).pathname
        : location.pathname;
    return {
      code: pathname.match(/\/(?:p|tv|reel|reels)\/([^/]+)/)?.[1] || '',
      id: /^\/stories\/highlights\//.test(location.pathname)
        ? ''
        : location.pathname.match(/^\/stories\/[^/]+\/([^/]+)/)?.[1] || '',
    };
  }

  function choices(item) {
    const kind = item.tagName === 'VIDEO' ? 'video' : 'image';
    const result = [];
    const current = item.currentSrc || item.src;
    const width = item.videoWidth || item.naturalWidth || 0;
    const height = item.videoHeight || item.naturalHeight || 0;
    if (allowed(current)) result.push({ url: current, kind, width, height });
    if (kind === 'image') {
      const sets = [
        item.srcset,
        ...[...(item.parentElement?.querySelectorAll('source') || [])].map(
          (source) => source.srcset,
        ),
      ];
      for (const set of sets)
        for (const entry of (set || '').split(/,\s*(?=https?:)/)) {
          const [url, descriptor] = entry.trim().split(/\s+/);
          const pixels = descriptor?.endsWith('w') ? parseFloat(descriptor) : 0;
          const density = descriptor?.endsWith('x') ? parseFloat(descriptor) : 0;
          const w =
            pixels || (density && item.clientWidth ? Math.round(density * item.clientWidth) : 0);
          result.push({
            url,
            kind,
            width: w,
            height: width && height && w ? Math.round((w * height) / width) : 0,
          });
        }
    } else {
      for (const source of item.querySelectorAll('source[src]'))
        result.push({
          url: source.src,
          kind,
          width: Number(source.dataset.width) || 0,
          height: Number(source.dataset.height) || 0,
        });
    }
    if (kind === 'image' && avatar(item)) return unique(result);
    const context = contextFor(item);
    const matching = catalog.filter(
      (record) =>
        record.type === 'media' &&
        ((context.code && record.code === context.code) ||
          (context.id && record.id.split('_')[0] === context.id) ||
          record.variants.some((variant) => sourceKey(variant.url) === sourceKey(current))),
    );
    for (const record of matching)
      result.push(...record.variants.filter((variant) => variant.kind === kind));
    // For a direct post/reel with blob playback, metadata must identify that
    // exact post; never choose an unrelated recently loaded media URL.
    return unique(result);
  }

  function toast(text) {
    const previous = root.querySelector('.toast');
    if (previous) {
      gsap.killTweensOf(previous);
      previous.remove();
    }
    clearTimeout(toastTimer);
    const message = node('div', null, 'toast');
    message.append(UI.icon('check', 18), node('span', text));
    message.setAttribute('role', 'status');
    root.append(message);
    UI.enter(message);
    toastTimer = setTimeout(() => UI.exit(message, () => message.remove()), 3500);
  }

  function close(immediate = false) {
    if (!dialog.open || closing) return;
    dialogRevision++;
    closing = true;
    const finish = () => {
      dialog.close();
      gsap.set(dialog, { clearProps: 'transform,opacity,visibility' });
      closing = false;
      if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
    };
    if (immediate) {
      gsap.killTweensOf(dialog);
      finish();
    } else UI.exit(dialog, finish);
  }

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      close();
  });

  function open(title, { profile = false, subtitle = '' } = {}) {
    dialogRevision++;
    const fresh = !dialog.open;
    if (fresh) lastFocus = root.activeElement || document.activeElement;
    gsap.killTweensOf(dialog);
    closing = false;
    dialog.replaceChildren();
    dialog.className = profile ? 'profile-dialog' : '';
    const header = node('header', null, 'dialog-header');
    const copy = node('div', null, 'header-copy');
    const heading = node('h2', title);
    heading.id = 'instaaudio-dialog-title';
    copy.append(heading);
    if (subtitle) copy.append(node('span', subtitle, 'header-subtitle'));
    const dismiss = node('button', null, 'icon-button close');
    dismiss.setAttribute('aria-label', 'Close');
    dismiss.append(UI.icon('close', 20));
    dismiss.addEventListener('click', () => close());
    header.append(copy, dismiss);
    dialog.append(header);
    dialog.setAttribute('aria-labelledby', heading.id);
    if (fresh) {
      dialog.showModal();
      UI.enter(dialog);
    } else {
      gsap.set(dialog, { clearProps: 'transform,opacity,visibility' });
    }
    dialog.scrollTop = 0;
  }

  function extensionFor(item) {
    if (item.kind === 'video') return 'mp4';
    const match = new URL(item.url).pathname.match(/\.(png|webp|jpe?g|avif)(?:$|\/)/i);
    return match ? match[1].toLowerCase() : 'jpg';
  }

  async function saveVariant(item, label, progress, saveAs = true) {
    const filename = `${label}-${new Date().toISOString().replace(/[:.]/g, '-')}.${extensionFor(item)}`;
    let url = item.url;
    if (item.mode === 'dash') {
      const blob = await globalThis.InstaAudioAssembler.assemble(item, (stage, percent) =>
        progress(`${stage}… ${percent}%`),
      );
      url = URL.createObjectURL(blob);
    }
    try {
      const result = await globalThis.InstaAudioRuntime.download({
        url,
        filename,
        saveAs,
        assembled: item.mode === 'dash',
      });
      if (!result?.ok)
        throw new Error(
          result?.error || 'Couldn’t start the download. Refresh the page and try again.',
        );
      return result;
    } finally {
      // Keep assembled data alive while the browser consumes the blob URL.
      if (url !== item.url) setTimeout(() => URL.revokeObjectURL(url), 120000);
    }
  }

  async function download(item, label, status, button) {
    button.disabled = true;
    status.textContent = 'Choose where to save your file…';
    try {
      await saveVariant(item, label, (text) => {
        status.textContent = text;
      });
      status.textContent = 'Download started. Check your browser’s downloads for progress.';
    } catch (error) {
      status.textContent = /cancel/i.test(error.message) ? 'Download canceled.' : error.message;
    } finally {
      button.disabled = false;
    }
  }

  function showChoices(items, title, label, preview = false, subtitle = '') {
    open(title, { profile: preview, subtitle });
    if (!items.length) {
      const empty = node('div', null, 'empty');
      const symbol = node('div', null, 'empty-symbol');
      symbol.append(UI.icon('download'));
      empty.append(
        symbol,
        node('h3', 'No download available yet'),
        node(
          'p',
          'Play this media, then try again. Some streaming formats don’t provide a downloadable file.',
        ),
      );
      const retry = node('button', 'Close', 'secondary');
      retry.addEventListener('click', () => close());
      empty.append(retry);
      dialog.append(empty);
      appendCredit();
      return;
    }
    let selectedIndex = 0;
    let image;
    if (preview) {
      image = node('img', null, 'preview');
      image.alt = subtitle ? `${subtitle} profile photo` : 'Profile photo preview';
      image.referrerPolicy = 'no-referrer';
      image.src = items[0].url;
      image.addEventListener('error', () =>
        toast('Couldn’t load the photo. Refresh the page and try again.'),
      );
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', 'Zoom profile photo');
      image.setAttribute('aria-pressed', 'false');
      const zoom = () => {
        const active = image.classList.toggle('zoomed');
        image.setAttribute('aria-pressed', String(active));
        image.setAttribute('aria-label', active ? 'Zoom out' : 'Zoom profile photo');
        if (active)
          requestAnimationFrame(() => {
            const stage = image.parentElement;
            stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
            stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
          });
      };
      image.addEventListener('click', zoom);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          zoom();
        }
      });
      const stage = node('div', null, 'preview-stage');
      stage.append(image);
      dialog.append(stage);
    }
    const section = node('div', null, preview ? 'profile-controls' : 'section');
    let picker;
    let pickerResolution;
    let optionsParent = section;
    if (preview) {
      picker = node('details', null, 'quality-picker');
      const summary = node('summary');
      summary.append(UI.icon('photo', 18), node('span', 'Photo quality', 'picker-label'));
      pickerResolution = node('span', null, 'picker-resolution');
      const chevron = UI.icon('down', 16);
      chevron.classList.add('picker-chevron');
      summary.append(pickerResolution, chevron);
      picker.append(summary);
      section.append(picker);
      optionsParent = picker;
    } else {
      const heading = node('div', null, 'quality-heading');
      heading.id = 'instaaudio-quality-label';
      heading.append(
        node('span', 'Quality'),
        node(
          'span',
          `${items.length} ${items.length === 1 ? 'version' : 'versions'} available`,
          'quality-count',
        ),
      );
      section.append(heading);
    }
    const options = node('div', null, 'quality-options');
    options.id = 'instaaudio-quality';
    options.setAttribute('role', 'radiogroup');
    options.setAttribute('aria-label', preview ? 'Photo quality' : 'Download quality');
    const resolution = (item) =>
      item.width && item.height
        ? `${item.width} × ${item.height}`
        : item.width
          ? `${item.width}px wide`
          : 'Resolution not provided';
    if (pickerResolution) pickerResolution.textContent = resolution(items[0]);
    items.forEach((item, index) => {
      const label = node('label', null, 'quality-option');
      const input = node('input', null, 'sr-only');
      input.type = 'radio';
      input.name = 'instaaudio-quality';
      input.value = String(index);
      input.checked = index === 0;
      const copy = node('span', null, 'row-copy');
      const quality =
        item.kind === 'video' && item.width && item.height
          ? `${Math.min(item.width, item.height)}p`
          : item.width && item.height
            ? resolution(item)
            : `Available version ${index + 1}`;
      const name = node('span', quality, 'quality-name');
      if (index === 0 && item.width && item.height && (!preview || item.measured)) {
        name.append(node('span', preview ? 'Highest resolution' : 'Best available', 'quality-tag'));
      }
      copy.append(
        name,
        node(
          'span',
          `${resolution(item)} · ${extensionFor(item).toUpperCase()}${item.mode === 'dash' ? (item.audioUrl ? ' · Video + audio' : ' · Silent video') : ''}`,
          'quality-details',
        ),
      );
      const check = node('span', null, 'selection');
      check.append(UI.icon('check', 12));
      label.append(input, copy, check);
      options.append(label);
      input.addEventListener('change', () => {
        selectedIndex = index;
        if (image) {
          image.src = item.url;
          image.classList.remove('zoomed');
          image.setAttribute('aria-pressed', 'false');
          image.setAttribute('aria-label', 'Zoom profile photo');
          pickerResolution.textContent = resolution(item);
          picker.open = false;
        }
      });
    });
    optionsParent.append(options);
    dialog.append(section);
    const footer = preview ? section : node('div', null, 'download-footer');
    const status = node('p', '', 'status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    const save = node('button', null, 'primary');
    save.append(UI.icon('download', 18), node('span', preview ? 'Download photo' : 'Download'));
    save.addEventListener('click', () => download(items[selectedIndex], label, status, save));
    footer.append(save, status);
    if (!preview) dialog.append(footer);
    appendCredit();
  }

  function resolveMedia(item) {
    const requestId = crypto.randomUUID();
    const context = contextFor(item);
    item.setAttribute('data-instaaudio-resolve', requestId);
    return new Promise((resolve) => {
      const finish = (result) => {
        clearTimeout(timer);
        document.removeEventListener('instaaudio:resolved:v1', listener);
        if (item.getAttribute('data-instaaudio-resolve') === requestId)
          item.removeAttribute('data-instaaudio-resolve');
        resolve(result);
      };
      const listener = (event) => {
        try {
          const data = JSON.parse(event.detail);
          if (data.requestId === requestId) finish(data);
        } catch {
          /* unrelated response */
        }
      };
      const timer = setTimeout(
        () => finish({ ok: false, error: 'Media lookup timed out. Try again.' }),
        15000,
      );
      document.addEventListener('instaaudio:resolved:v1', listener);
      document.dispatchEvent(
        new CustomEvent('instaaudio:resolve:v1', {
          detail: JSON.stringify({ requestId, ...context }),
        }),
      );
    });
  }

  function showPost(result, source) {
    const items = result.post.items
      .slice(0, 40)
      .map((item) => ({
        id: String(item.id || ''),
        kind: item.kind === 'video' ? 'video' : 'image',
        variants: unique(item.variants || []).filter((variant) => variant.kind === item.kind),
      }))
      .filter((item) => item.variants.length);
    if (!items.length) return false;
    const byID = result.activeId
      ? items.findIndex((item) => item.id.split('_')[0] === String(result.activeId).split('_')[0])
      : -1;
    const byURL = items.findIndex((item) =>
      item.variants.some((variant) =>
        globalThis.InstaAudioDownloadCore.sameURL(variant.url, source.currentSrc || source.src),
      ),
    );
    const byKind =
      source.tagName === 'VIDEO' ? items.findIndex((item) => item.kind === 'video') : -1;
    if (source.tagName === 'VIDEO' && byKind < 0) return false;
    const story = /^\/stories\//.test(location.pathname);
    const render = (index) => {
      const item = items[index];
      const label = `instagram-${story ? 'story' : 'post'}-${result.post.code || result.post.id || 'media'}-${index + 1}`;
      showChoices(
        item.variants,
        story ? 'Download story' : item.kind === 'video' ? 'Download video' : 'Download photo',
        label,
      );
      if (result.post.incomplete) {
        const note = node(
          'p',
          `${items.length} of ${result.post.expectedCount} items are available to download.`,
          'availability-note',
        );
        dialog.insertBefore(note, dialog.children[1]);
      }
      if (items.length > 1) {
        const tabs = node('div', null, 'album-switcher');
        tabs.setAttribute('role', 'tablist');
        tabs.setAttribute('aria-label', 'Post items');
        items.forEach((child, position) => {
          const button = node(
            'button',
            `${child.kind === 'video' ? 'Video' : 'Photo'} ${position + 1}`,
            'album-tab',
          );
          button.setAttribute('role', 'tab');
          button.setAttribute('aria-selected', String(index === position));
          button.addEventListener('click', () => render(position));
          tabs.append(button);
        });
        dialog.insertBefore(tabs, dialog.children[1]);
        const all = node('button', `Download all (${items.length})`, 'secondary-download');
        all.addEventListener('click', async () => {
          const status = dialog.querySelector('.status');
          const single = dialog.querySelector('.primary');
          const tabs = [...dialog.querySelectorAll('.album-tab')];
          all.disabled = single.disabled = true;
          tabs.forEach((tab) => {
            tab.disabled = true;
          });
          let completed = 0;
          try {
            for (let position = 0; position < items.length; position++) {
              status.textContent = `Saving ${position + 1} of ${items.length}…`;
              await saveVariant(
                items[position].variants[0],
                `instagram-post-${result.post.code || result.post.id || 'album'}-${position + 1}`,
                (text) => {
                  status.textContent = `${position + 1}/${items.length} · ${text}`;
                },
                false,
              );
              completed++;
            }
            status.textContent = `${completed} downloads started. Check your browser’s downloads for progress.`;
          } catch (error) {
            status.textContent = `${completed}/${items.length} started. ${error.message}`;
          } finally {
            all.disabled = single.disabled = false;
            tabs.forEach((tab) => {
              tab.disabled = false;
            });
          }
        });
        dialog.querySelector('.download-footer').append(all);
      }
      appendMediaActions(source);
    };
    render(byID >= 0 ? byID : byURL >= 0 ? byURL : byKind >= 0 ? byKind : 0);
    return true;
  }

  async function downloadMedia(item) {
    requestCatalog();
    const story = /^\/stories\//.test(location.pathname);
    const title = story
      ? 'Download story'
      : item.tagName === 'VIDEO'
        ? 'Download video'
        : 'Download photo';
    open(title);
    const revision = dialogRevision,
      pageURL = location.href;
    const loading = node('div', null, 'empty');
    const status = node('p', 'Finding downloadable media…');
    status.setAttribute('role', 'status');
    loading.append(status);
    dialog.append(loading);
    const result = await resolveMedia(item);
    if (!dialog.open || closing || dialogRevision !== revision || pageURL !== location.href) return;
    if (result.ok && result.post && Array.isArray(result.post.items) && showPost(result, item))
      return;
    const kind = result.kind || (item.tagName === 'VIDEO' ? 'video' : 'image');
    const fallback = choices(item).filter((variant) => variant.kind === kind);
    showChoices(
      fallback,
      !story && kind === 'video' ? 'Download video' : title,
      story ? 'instagram-story' : 'instagram-media',
    );
    if (!fallback.length && result.error)
      dialog.querySelector('.empty p').textContent = result.error;
    appendMediaActions(item);
  }

  function profileName(image) {
    const fromAlt = image.alt?.match(/^(.+?)['’]s profile picture$/i)?.[1];
    const link = image.closest('a[href]');
    const fromLink = link?.pathname.match(/^\/([\w.]+)\/$/)?.[1];
    const fromPage = location.pathname.match(/^\/([\w.]+)\/?$/)?.[1];
    return fromAlt || fromLink || fromPage || '';
  }

  async function previewProfile(image) {
    requestCatalog();
    const username = profileName(image);
    const extra = catalog.filter(
      (item) => item.type === 'profile' && item.username.toLowerCase() === username.toLowerCase(),
    );
    const items = unique([...extra.flatMap((record) => record.variants), ...choices(image)]);
    const subtitle = username ? `@${username}` : '';
    open('Profile photo', { profile: true, subtitle });
    const revision = dialogRevision;
    const pageURL = location.href;
    const loading = node('div', null, 'empty');
    const status = node('p', 'Checking photo quality…');
    status.setAttribute('role', 'status');
    loading.append(status);
    dialog.append(loading);
    const ranked = await globalThis.InstaAudioImageQuality.rank(items);
    // An old image probe must not reopen a dismissed preview, overwrite a new
    // dialog, or show the previous account after navigation.
    if (!dialog.open || closing || revision !== dialogRevision || pageURL !== location.href) return;
    showChoices(
      ranked,
      'Profile photo',
      `instagram-profile-${username || 'picture'}`,
      true,
      subtitle,
    );
  }

  function currentMedia() {
    const elements = mediaElements();
    return elements.sort((a, b) => {
      const score = (item) => {
        const box = item.getBoundingClientRect();
        return (
          (item.tagName === 'VIDEO' ? 1e9 + (!item.paused ? 1e8 : 0) : 0) +
          Math.min(box.width, innerWidth) * Math.min(box.height, innerHeight) -
          Math.abs(box.top + box.height / 2 - innerHeight / 2)
        );
      };
      return score(b) - score(a);
    })[0];
  }

  async function copyLink(current) {
    const article = current?.closest('article');
    const link = article?.querySelector('a[href*="/p/"],a[href*="/reel/"]');
    const url = new URL(link?.href || location.href);
    url.search = '';
    url.hash = '';
    try {
      await navigator.clipboard.writeText(url.href);
      toast('Link copied');
    } catch {
      toast('Couldn’t copy the link. Allow clipboard access and try again.');
    }
  }

  function appendMediaActions(item) {
    const section = node('section', null, 'context-actions');
    const copy = node('button', null, 'text-action');
    copy.append(UI.icon('link', 16), node('span', 'Copy link'));
    copy.addEventListener('click', () => copyLink(item));
    section.append(copy);
    if (item.tagName === 'VIDEO') {
      const details = node('details', null, 'context-speed');
      const summary = node('summary');
      summary.append(UI.icon('speed', 16), node('span', 'Playback speed'));
      details.append(summary);
      const options = node('div', null, 'speed-options');
      options.id = 'instaaudio-speed';
      options.setAttribute('role', 'radiogroup');
      options.setAttribute('aria-label', 'Playback speed');
      for (const rate of [0.5, 0.75, 1, 1.25, 1.5, 2]) {
        const label = node('label', null, 'speed-option');
        const input = node('input', null, 'sr-only');
        input.type = 'radio';
        input.name = 'instaaudio-speed';
        input.value = String(rate);
        input.checked = item.playbackRate === rate;
        input.addEventListener('change', () => {
          item.playbackRate = rate;
        });
        label.append(input, node('span', `${rate}×`));
        options.append(label);
      }
      details.append(options);
      section.append(details);
    }
    dialog.insertBefore(section, dialog.querySelector('.extension-credit'));
  }

  document.addEventListener(
    'click',
    (event) => {
      if (!event.altKey || !(event.target instanceof HTMLImageElement) || !avatar(event.target))
        return;
      event.preventDefault();
      event.stopImmediatePropagation();
      requestCatalog();
      previewProfile(event.target);
    },
    true,
  );

  const MORE = /^(more|more options|options|المزيد|المزيد من الخيارات)$/i;
  const STORY_CONTROL =
    /^(audio is playing|audio is muted|mute|unmute|turn sound (?:on|off)|sound (?:on|off)|pause|play|إيقاف مؤقت|كتم الصوت|إلغاء كتم الصوت)$/i;
  const FOLLOW = /^(follow|following|requested|متابعة|تتابعه|تم الطلب)$/i;

  function controlVisible(element) {
    const box = element.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      box.bottom > 0 &&
      box.top < innerHeight &&
      box.right > 0 &&
      box.left < innerWidth &&
      getComputedStyle(element).visibility !== 'hidden'
    );
  }

  function controls(scope, pattern) {
    const found = new Set();
    for (const icon of scope.querySelectorAll('[aria-label],svg title')) {
      const label = icon.getAttribute('aria-label') || icon.textContent.trim();
      if (!pattern.test(label)) continue;
      const control = icon.closest('button,[role="button"]') || icon.closest('svg')?.parentElement;
      if (control && controlVisible(control)) found.add(control);
    }
    return [...found];
  }

  function hasAuthor(row) {
    if ([...row.querySelectorAll('img')].some(avatar)) return true;
    // Instagram does not consistently describe avatars as "profile picture".
    // A compact image next to an author profile link identifies the same row.
    const author = [...row.querySelectorAll('a[href]')].some((link) => {
      try {
        const url = new URL(link.href);
        return (
          url.origin === location.origin &&
          /^\/[\w.]+\/?$/.test(url.pathname) &&
          !/^\/(?:accounts|explore|direct|reels|stories)\/?$/.test(url.pathname)
        );
      } catch {
        return false;
      }
    });
    return (
      author &&
      [...row.querySelectorAll('img')].some((image) => {
        const box = image.getBoundingClientRect();
        return box.width > 0 && box.width <= 96 && box.height > 0 && box.height <= 96;
      })
    );
  }

  function compactHeader(control, scope) {
    const semantic = control.closest('header');
    if (semantic && scope.contains(semantic) && semantic.getBoundingClientRect().height <= 130)
      return semantic;
    for (
      let row = control.parentElement, depth = 0;
      row && scope.contains(row) && depth < 16;
      row = row.parentElement, depth++
    ) {
      const box = row.getBoundingClientRect();
      if (box.height > 130) break;
      // The shared ancestor of the native action and avatar is stable. Width
      // thresholds could change after inserting our own button and oscillate.
      if (hasAuthor(row)) return row;
    }
    return null;
  }

  function findHeader(media, story) {
    const mediaBox = media.getBoundingClientRect();
    for (
      let scope = media.parentElement, depth = 0;
      scope && scope !== document.body && depth < 32;
      scope = scope.parentElement, depth++
    ) {
      // Do not add download controls to profile-grid links or recommendations.
      if (!story && scope.matches('a[href*="/p/"],a[href*="/reel/"]')) return null;
      const storyControls = story ? controls(scope, STORY_CONTROL) : [];
      const candidates = (
        story && storyControls.length ? storyControls : controls(scope, MORE)
      ).filter((control) => {
        const box = control.getBoundingClientRect();
        return box.top <= mediaBox.top + 120 && box.bottom >= mediaBox.top - 160;
      });
      for (const control of candidates) {
        const header = compactHeader(control, scope);
        if (header) return { scope, header, control };
      }
      if (!story) {
        const header = [...scope.querySelectorAll('header')].find((item) => {
          const box = item.getBoundingClientRect();
          return (
            box.height <= 110 &&
            box.width >= 150 &&
            controlVisible(item) &&
            box.top <= mediaBox.top + 120 &&
            box.bottom >= mediaBox.top - 160 &&
            hasAuthor(item)
          );
        });
        if (header) return { scope, header, control: controls(header, MORE)[0] || null };
        // Full-screen Reels use a vertical action rail instead of a post
        // header. Keep Download with those native actions as well.
        if (/^\/reels?(?:\/|$)/.test(location.pathname)) {
          const more = controls(scope, MORE).filter((control) => {
            const box = control.getBoundingClientRect();
            return (
              box.top >= mediaBox.top - 30 &&
              box.bottom <= mediaBox.bottom + 60 &&
              box.left >= mediaBox.right - 100 &&
              box.right <= mediaBox.right + 160
            );
          });
          for (const control of more) {
            for (
              let rail = control.parentElement, step = 0;
              rail && scope.contains(rail) && step < 6;
              rail = rail.parentElement, step++
            ) {
              const box = rail.getBoundingClientRect(),
                css = getComputedStyle(rail);
              if (
                box.width <= 120 &&
                box.height >= 80 &&
                css.display === 'flex' &&
                css.flexDirection === 'column' &&
                rail.querySelectorAll('button,[role="button"]').length >= 3
              )
                return { scope, header: rail, control };
            }
          }
        }
      }
      // An article can wrap just the player, with the author/actions in a
      // sibling panel. Stop at the containing dialog or a complete post,
      // rather than at that inner player wrapper.
      if (scope.matches('[role="dialog"]') || (scope.matches('article') && hasAuthor(scope))) break;
    }
    return null;
  }

  function placement(context, story) {
    const { header } = context;
    const follow = story
      ? null
      : [...header.querySelectorAll('button,[role="button"],a,span')].find((item) =>
          FOLLOW.test(item.textContent.trim()),
        );
    const followControl = follow?.closest('button,[role="button"],a') || follow;
    const nativeControl =
      context.control?.isConnected && header.contains(context.control)
        ? context.control
        : controls(header, story ? STORY_CONTROL : MORE)[0] || controls(header, MORE)[0];
    // Follow is sometimes inside the username/audio block. Only place before
    // Follow if it shares an avatar-free action group with More; otherwise
    // use More, rather than inserting into the author's identity block.
    let anchor = nativeControl || followControl;
    if (followControl && nativeControl) {
      for (
        let group = followControl.parentElement;
        group && group !== header;
        group = group.parentElement
      ) {
        if (group.contains(nativeControl)) {
          if (!hasAuthor(group)) anchor = followControl;
          break;
        }
      }
    }
    if (!anchor) return { parent: header, before: null };
    for (
      let parent = anchor.parentElement;
      parent && header.contains(parent);
      parent = parent.parentElement
    ) {
      const css = getComputedStyle(parent);
      if (
        !parent.matches('button,[role="button"],a') &&
        (parent === header ||
          ((css.display === 'flex' || css.display === 'inline-flex') &&
            css.flexDirection === 'row' &&
            !hasAuthor(parent)))
      ) {
        let before = anchor;
        while (before.parentElement !== parent) before = before.parentElement;
        return { parent, before };
      }
      if (parent === header) break;
    }
    return { parent: header, before: null };
  }

  function activeIn(scope) {
    return mediaElements()
      .filter((item) => scope.contains(item))
      .sort((a, b) => {
        const score = (item) => {
          const box = item.getBoundingClientRect();
          const width = Math.min(box.right, innerWidth) - Math.max(box.left, 0);
          const height = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
          return width * height + (item.tagName === 'VIDEO' ? 1e9 + (!item.paused ? 1e7 : 0) : 0);
        };
        return score(b) - score(a);
      })[0];
  }

  function mountDownload(context, story) {
    const { header } = context;
    let record = inlineButtons.get(header);
    const { parent, before } = placement(context, story);
    if (!record) {
      // Cloned/native rerendered headers can contain an empty clone of a
      // previous host; its shadow root and handlers are not cloned by the DOM.
      for (const stale of header.querySelectorAll('[data-instaaudio-download]')) stale.remove();
      const container = node('span');
      container.dataset.instaaudioDownload = story ? 'story' : 'post';
      container.lang = 'en';
      const shadow = container.attachShadow({ mode: 'open' });
      const css = node('style');
      css.textContent = UI.inlineStyles;
      const button = node('button', null, 'native-download');
      button.type = 'button';
      button.setAttribute('aria-label', story ? 'Download story' : 'Download media');
      button.title = story ? 'Download story' : 'Download';
      button.setAttribute('aria-haspopup', 'dialog');
      button.append(UI.icon('download', 20));
      shadow.append(css, button);
      record = { host: container, button, scope: context.scope, context, page: location.pathname };
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const media = activeIn(record.scope);
        if (media) downloadMedia(media);
        else toast('This media is no longer visible. Open it again to download.');
      });
      for (const type of ['pointerdown', 'mousedown'])
        container.addEventListener(type, (event) => event.stopPropagation());
      inlineButtons.set(header, record);
    }
    // Reuse the same node/handlers when React removes or relocates a child.
    if (record.host.parentElement !== parent || record.host.nextSibling !== before)
      parent.insertBefore(record.host, before);
    record.scope = context.scope;
    record.context = context;
    UI.theme(record.host);
    return record;
  }

  function scan() {
    UI.theme(host);
    if (lastURL !== location.href) {
      lastURL = location.href;
      close(true);
      requestCatalog();
    }
    const story = /^\/stories\//.test(location.pathname);
    for (const [header, record] of inlineButtons) {
      if (!header.isConnected || !record.scope.isConnected || record.page !== location.pathname) {
        record.host.remove();
        inlineButtons.delete(header);
      } else if (!record.host.isConnected) {
        mountDownload(record.context, story);
      }
    }
    const media = story ? [currentMedia()].filter(Boolean) : mediaElements();
    const seen = new Set();
    for (const item of media) {
      const context = findHeader(item, story);
      if (!context || seen.has(context.header)) continue;
      seen.add(context.header);
      mountDownload(context, story);
    }
    // Keep connected header actions through temporary video hiding, loading,
    // scrolling and source swaps. Visibility is for discovery, not removal.

    // The profile preview stays as the small existing icon on the avatar edge.
    const profile = [...document.querySelectorAll('header img')].find(
      (item) => avatar(item) && visible(item) && item.getBoundingClientRect().width >= 70,
    );
    for (const badge of badges) if (badge.target !== profile) badge.button.remove();
    badges = badges.filter((badge) => badge.target === profile);
    if (profile && !badges.length) {
      const button = node('button', null, 'badge profile');
      button.append(UI.icon('expand', 15));
      button.setAttribute('aria-label', 'Preview profile photo');
      button.title = 'Preview profile photo';
      button.addEventListener('click', () => previewProfile(profile));
      root.append(button);
      badges.push({ target: profile, button });
    }
    const positions = badges.map((badge) => {
      const box = badge.target.getBoundingClientRect();
      return {
        badge,
        left: `${Math.max(6, Math.min(innerWidth - 40, box.right - 30))}px`,
        top: `${Math.max(6, box.bottom - 30)}px`,
      };
    });
    for (const { badge, left, top } of positions) {
      badge.button.style.left = left;
      badge.button.style.top = top;
    }
  }

  let frame;
  const reposition = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      scan();
    });
  };
  document.addEventListener('scroll', reposition, { capture: true, passive: true });
  window.addEventListener('resize', reposition);
  const observer = new MutationObserver((mutations) => {
    const removedButton = [...inlineButtons].some(
      ([header, record]) => header.isConnected && !record.host.isConnected,
    );
    const nativeChange = mutations.some((mutation) =>
      [...mutation.addedNodes].some(
        (item) =>
          item.nodeType === Node.ELEMENT_NODE &&
          !item.matches('[data-instaaudio-download],#instaaudio-tools,.instaaudio-repeat'),
      ),
    );
    if (removedButton || nativeChange) reposition();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  requestCatalog();
  scan();
  setInterval(scan, 500);
})();
