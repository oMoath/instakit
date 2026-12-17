// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  'use strict';
  const records = new Set();
  const isAudioPage = () => /\/saved\/audio(?:\/|$)/i.test(location.pathname);
  const PLAY = /^(play|play audio|play audio preview|تشغيل|تشغيل الصوت)$/i;
  const PAUSE = /^(pause|pause audio|pause audio preview|إيقاف مؤقت|إيقاف الصوت مؤقتًا)$/i;
  let selected = null;
  let internalClick = false;
  let pending = null;

  function state(control) {
    const labels = [control, ...control.querySelectorAll('svg, [aria-label], title')]
      .flatMap((node) => [
        node.getAttribute('aria-label'),
        node.getAttribute('title'),
        node.tagName.toLowerCase() === 'title' ? node.textContent : null,
      ])
      .filter(Boolean)
      .map((text) => text.trim());
    if (labels.some((label) => PAUSE.test(label))) return 'playing';
    if (labels.some((label) => PLAY.test(label))) return 'paused';
    return null;
  }

  function sync() {
    document.dispatchEvent(
      new CustomEvent('instaaudio:config:v1', {
        detail: selected && isAudioPage() ? 'on' : 'off',
      }),
    );
    for (const record of records) {
      const active = record === selected;
      record.button.setAttribute('aria-pressed', String(active));
      record.button.title = active ? 'Turn off repeat' : 'Repeat audio';
      record.button.setAttribute('aria-label', record.button.title);
      record.button.style.color = active ? globalThis.InstaAudioUI.theme().accent : 'inherit';
      record.button.style.background = 'transparent';
      const mark = record.button.querySelector('.repeat-mark');
      if (mark) mark.style.opacity = active ? '1' : '0';
    }
  }

  function cancel() {
    clearTimeout(pending);
    pending = null;
  }

  function clickPlay(record) {
    internalClick = true;
    try {
      record.control.click();
    } finally {
      internalClick = false;
    }
  }

  function restart(record) {
    if (pending || selected !== record || !record.wanted) return;
    pending = setTimeout(() => {
      pending = null;
      if (selected !== record || !record.wanted || !isAudioPage() || !record.control.isConnected)
        return;
      // Use Instagram's own UI to restart previews stopped before file end.
      if (state(record.control) === 'paused') {
        record.lastState = 'paused';
        clickPlay(record);
      }
    }, 180);
  }

  function findRow(control) {
    let row = control.parentElement;
    for (let depth = 0; row && depth < 7; depth++, row = row.parentElement) {
      const box = row.getBoundingClientRect();
      if (box.height > 180) return null;
      if (/\d+:\d{2}/.test(row.textContent) && box.width > 160) return row;
    }
    return null;
  }

  function mount(control, row) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'instaaudio-repeat';
    button.append(globalThis.InstaAudioUI.icon('repeat', 18));
    const mark = document.createElement('span');
    mark.className = 'repeat-mark';
    mark.style.cssText =
      'position:absolute;width:3px;height:3px;bottom:1px;left:14.5px;border-radius:50%;background:currentColor;opacity:0;';
    button.append(mark);
    button.setAttribute('aria-pressed', 'false');
    button.style.cssText =
      'position:absolute;z-index:2;width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;border-radius:8px;cursor:pointer;color:inherit;background:transparent;';
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible'))
        button.style.outline = `2px solid ${globalThis.InstaAudioUI.theme().accent}`;
    });
    button.addEventListener('blur', () => (button.style.outline = ''));
    const originalPosition = row.style.position;
    const changedPosition = getComputedStyle(row).position === 'static';
    if (changedPosition) row.style.position = 'relative';
    const record = {
      control,
      row,
      button,
      originalPosition,
      changedPosition,
      lastState: state(control),
      wanted: false,
    };
    records.add(record);
    for (const type of ['pointerdown', 'mousedown', 'keydown']) {
      button.addEventListener(type, (event) => event.stopPropagation());
    }
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      cancel();
      if (selected === record) {
        record.wanted = false;
        selected = null;
      } else {
        if (selected) selected.wanted = false;
        selected = record;
        record.wanted = true;
        record.lastState = state(control);
      }
      sync();
      if (selected === record && state(control) === 'paused') clickPlay(record);
    });
    row.append(button);
    sync();
  }

  function scan() {
    if (!isAudioPage()) {
      cancel();
      selected = null;
      for (const record of records) {
        record.button.remove();
        if (record.changedPosition) record.row.style.position = record.originalPosition;
      }
      records.clear();
      sync();
      return;
    }
    for (const record of records) {
      if (!record.row.isConnected || !record.control.isConnected) {
        record.button.remove();
        if (record.changedPosition) record.row.style.position = record.originalPosition;
        if (selected === record) {
          selected = null;
          cancel();
          sync();
        }
        records.delete(record);
      }
    }
    const candidates = document.querySelectorAll(
      'svg[aria-label], svg title, button[aria-label], [role="button"][aria-label]',
    );
    for (const icon of candidates) {
      const label = icon.getAttribute('aria-label') || icon.textContent.trim();
      if (!PLAY.test(label) && !PAUSE.test(label)) continue;
      const control = icon.closest('button, [role="button"]') || icon.closest('svg')?.parentElement;
      if (!control || control.closest('.instaaudio-repeat') || !state(control)) continue;
      if ([...records].some((record) => record.control === control)) continue;
      const row = findRow(control);
      if (row) mount(control, row);
    }
    for (const record of records) {
      const rowBox = record.row.getBoundingClientRect();
      const playBox = record.control.getBoundingClientRect();
      record.button.style.left = `${Math.max(0, playBox.left - rowBox.left - 42)}px`;
      record.button.style.top = `${playBox.top - rowBox.top + (playBox.height - 32) / 2}px`;
      const nextState = state(record.control);
      if (
        selected === record &&
        record.wanted &&
        record.lastState === 'playing' &&
        nextState === 'paused'
      )
        restart(record);
      record.lastState = nextState;
    }
  }

  // Record manual Pause before Instagram changes the control's label.
  document.addEventListener(
    'click',
    (event) => {
      if (internalClick) return;
      for (const record of records) {
        if (!record.control.contains(event.target)) continue;
        cancel();
        if (selected === record) {
          record.wanted = state(record.control) !== 'playing';
        } else if (selected) {
          selected.wanted = false;
          selected = null;
          sync();
        }
        break;
      }
    },
    true,
  );

  document.addEventListener('instaaudio:status:v1', (event) => {
    if (event.detail === 'finished' && selected) restart(selected);
  });
  scan();
  setInterval(scan, 150);
})();
