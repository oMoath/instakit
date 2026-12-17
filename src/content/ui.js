// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
globalThis.InstaAudioUI = (() => {
  'use strict';
  const paths = {
    download: ['M12 3v12', 'm7 10 5 5 5-5', 'M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4'],
    expand: ['M8 3H3v5', 'M16 3h5v5', 'M21 16v5h-5', 'M8 21H3v-5'],
    close: ['m6 6 12 12', 'M18 6 6 18'],
    down: ['m6 9 6 6 6-6'],
    check: ['m5 12 4 4L19 6'],
    link: [
      'M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-2 2',
      'M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l2-2',
    ],
    repeat: [
      'm17 2 4 4-4 4',
      'M3 11V9a3 3 0 0 1 3-3h15',
      'm7 22-4-4 4-4',
      'M21 13v2a3 3 0 0 1-3 3H3',
    ],
    photo: [
      'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
      'm3 16 5-5 6 6 3-3 4 4',
      'M16 7h.01',
    ],
    speed: [
      'M4.2 19a10 10 0 1 1 15.6 0',
      'm12 13 4-5',
      'M7 16h.01',
      'M6 10h.01',
      'M10 6h.01',
      'M17 15h.01',
    ],
    info: ['M12 8h.01', 'M12 12v5', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z'],
  };
  function icon(name, size = 24) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [key, value] of Object.entries({
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.8',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false',
    }))
      svg.setAttribute(key, value);
    for (const d of paths[name] || paths.info) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      svg.append(path);
    }
    return svg;
  }

  function cssColor(style, name) {
    const value = style.getPropertyValue(name).trim();
    if (!value) return '';
    if (/^\d+\s*,/.test(value)) return `rgb(${value})`;
    return CSS.supports('color', value) ? value : '';
  }

  function theme(host) {
    const style = getComputedStyle(document.documentElement);
    const body = getComputedStyle(document.body || document.documentElement);
    const color = (name) => cssColor(style, name) || cssColor(body, name);
    const background = color('--ig-primary-background') || body.backgroundColor;
    const hex = background.match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
    const expanded = hex?.length === 3 ? [...hex].map((part) => part + part).join('') : hex;
    const match = expanded
      ? [0, 2, 4].map((index) => parseInt(expanded.slice(index, index + 2), 16))
      : background.match(/[\d.]+/g)?.map(Number);
    const transparent = !match || (match.length > 3 && match[3] === 0);
    const light = transparent
      ? !matchMedia('(prefers-color-scheme: dark)').matches
      : match[0] * 0.2126 + match[1] * 0.7152 + match[2] * 0.0722 > 150;
    const colors = {
      surface: color('--ig-elevated-background') || (light ? '#ffffff' : '#262626'),
      text: color('--ig-primary-text') || (light ? '#262626' : '#f5f5f5'),
      muted: color('--ig-secondary-text') || (light ? '#737373' : '#a8a8a8'),
      line: color('--ig-separator') || (light ? '#dbdbdb' : '#3b3b3b'),
      hover: light ? '#f5f5f5' : '#303030',
      accent: color('--ig-primary-button') || '#4a5df9',
      accentText: light ? '#3448d0' : '#afb7ff',
      selection: light ? '#f3f5ff' : '#303247',
      soft: light ? '#efefef' : '#363636',
      scheme: light ? 'light' : 'dark',
    };
    if (host)
      for (const [key, value] of Object.entries(colors)) {
        if (host.style.getPropertyValue(`--ia-${key}`) !== value)
          host.style.setProperty(`--ia-${key}`, value);
      }
    return colors;
  }

  const motion = gsap.matchMedia();
  let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  motion.add(
    { reduce: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' },
    (context) => {
      reduced = context.conditions.reduce;
    },
  );
  function enter(target) {
    gsap.killTweensOf(target);
    gsap.fromTo(
      target,
      { autoAlpha: reduced ? 1 : 0, y: reduced ? 0 : 10, scale: reduced ? 1 : 0.975 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: reduced ? 0 : 0.24,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      },
    );
  }
  function exit(target, done) {
    gsap.killTweensOf(target);
    gsap.to(target, {
      autoAlpha: 0,
      y: reduced ? 0 : 5,
      scale: reduced ? 1 : 0.985,
      duration: reduced ? 0 : 0.14,
      ease: 'power2.in',
      onComplete: done,
    });
  }

  const { dialog: styles, inline: inlineStyles } = globalThis.InstaAudioStyles;
  return { icon, theme, enter, exit, styles, inlineStyles };
})();
