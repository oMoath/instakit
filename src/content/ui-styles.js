// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
globalThis.InstaAudioStyles = (() => {
  const css = String.raw;
  return {
    dialog: css`
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 2147483646;
        direction: ltr;
        color: var(--ia-text);
        font:
          14px/1.45 -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          Helvetica,
          Arial,
          sans-serif;
        color-scheme: var(--ia-scheme);
      }
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      button,
      input {
        font: inherit;
      }
      button {
        cursor: pointer;
      }
      button,
      summary {
        -webkit-tap-highlight-color: transparent;
      }
      button {
        color: inherit;
      }
      button:disabled {
        cursor: default;
        opacity: 0.5;
      }
      svg {
        display: block;
        flex-shrink: 0;
      }
      h2,
      p {
        margin: 0;
      }
      button:focus-visible,
      summary:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--ia-accent);
        outline-offset: 4px;
      }
      .badge {
        pointer-events: none;
        position: fixed;
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: #0009;
        color: #fff;
        transition:
          opacity 0.15s,
          background 0.15s;
        opacity: 0;
      }
      .badge:hover {
        background: #000c;
      }
      .badge.revealed,
      .badge:focus-visible,
      .badge.profile {
        opacity: 1;
        pointer-events: auto;
      }
      .badge.profile {
        width: 30px;
        height: 30px;
        background: var(--ia-surface);
        color: var(--ia-text);
        border: 1px solid var(--ia-line);
        box-shadow: 0 1px 5px #0002;
      }
      .badge.profile:hover {
        background: var(--ia-hover);
      }
      dialog {
        pointer-events: auto;
        position: fixed;
        inset: 0;
        margin: auto;
        width: min(400px, calc(100vw - 32px));
        max-height: min(90dvh, 900px);
        padding: 0;
        overflow: auto;
        border: 0;
        border-radius: 16px;
        background: var(--ia-surface);
        color: var(--ia-text);
        font: inherit;
        direction: ltr;
        box-shadow: 0 20px 90px #0003;
        scrollbar-width: thin;
      }
      dialog::backdrop {
        background: #000a;
        animation: ia-backdrop 0.2s ease-out;
      }
      dialog.profile-dialog {
        width: min(480px, calc(100vw - 32px));
      }
      .dialog-header {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        min-height: 60px;
        padding: 16px 56px;
        border-bottom: 1px solid var(--ia-line);
      }
      .dialog-header h2 {
        font-size: 16px;
        font-weight: 600;
        line-height: 24px;
        text-align: center;
      }
      .header-copy {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
      }
      .header-subtitle {
        font-size: 12px;
        color: var(--ia-muted);
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--ia-text);
      }
      .icon-button:hover {
        background: var(--ia-hover);
      }
      .close {
        position: absolute;
        right: 12px;
        top: 12px;
      }

      .row-copy {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .section {
        padding: 20px 24px;
      }
      .speed-options {
        display: flex;
        gap: 4px;
        border-radius: 9px;
        padding: 4px;
        background: var(--ia-soft);
      }
      .speed-option {
        position: relative;
        flex: 1;
        cursor: pointer;
      }
      .speed-option span {
        display: block;
        text-align: center;
        font-size: 12px;
        padding: 7px 1px;
        border-radius: 6px;
        color: var(--ia-muted);
      }
      .speed-option input:checked + span {
        background: var(--ia-surface);
        color: var(--ia-text);
        box-shadow: 0 1px 3px #0002;
      }
      .speed-option:has(input:focus-visible) {
        outline: 2px solid var(--ia-accent);
        border-radius: 5px;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .quality-heading {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        font-size: 13px;
        font-weight: 500;
      }
      .quality-count {
        font-size: 12px;
        color: var(--ia-muted);
        font-weight: 400;
      }
      .quality-options {
        display: grid;
        gap: 8px;
        max-height: 280px;
        overflow: auto;
      }
      .quality-option {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 68px;
        padding: 12px 16px;
        border: 1px solid var(--ia-line);
        border-radius: 10px;
        cursor: pointer;
      }
      .quality-option:hover {
        background: var(--ia-hover);
      }
      .quality-option:has(input:checked) {
        border-color: var(--ia-accent);
        background: var(--ia-selection);
      }
      .quality-option:has(input:focus-visible) {
        outline: 2px solid var(--ia-accent);
        outline-offset: 2px;
      }
      .quality-name {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
      }
      .quality-details {
        font-size: 12px;
        color: var(--ia-muted);
        margin-top: 3px;
        font-variant-numeric: tabular-nums;
      }
      .quality-tag {
        font-size: 11px;
        font-weight: 500;
        color: var(--ia-accentText);
        border: 1px solid color-mix(in srgb, var(--ia-accent) 35%, transparent);
        border-radius: 4px;
        padding: 1px 5px;
      }
      .selection {
        width: 19px;
        height: 19px;
        flex: none;
        display: grid;
        place-items: center;
        border: 1.5px solid var(--ia-muted);
        border-radius: 50%;
        margin-left: auto;
        color: transparent;
      }
      .selection svg {
        width: 12px;
        height: 12px;
      }
      .quality-option input:checked ~ .selection {
        border-color: var(--ia-accent);
        background: var(--ia-accent);
        color: #fff;
      }
      .download-footer {
        padding: 0 24px 24px;
      }
      .primary {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        padding: 10px 16px;
        border: 0;
        border-radius: 8px;
        background: var(--ia-accent);
        color: #fff;
        font-size: 14px;
        font-weight: 600;
      }
      .primary:hover {
        filter: brightness(1.08);
      }
      .primary:active {
        opacity: 0.8;
      }
      .status {
        font-size: 12px;
        color: var(--ia-muted);
        line-height: 1.5;
        margin-top: 10px;
      }
      .status:empty {
        display: none;
      }
      .context-actions {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 8px 24px 16px;
        border-top: 1px solid var(--ia-line);
        color: var(--ia-muted);
        font-size: 12px;
      }
      .album-switcher {
        display: flex;
        gap: 6px;
        overflow: auto;
        padding: 16px 24px 0;
        scrollbar-width: thin;
      }
      .album-tab {
        flex: none;
        min-height: 32px;
        padding: 6px 11px;
        border: 1px solid var(--ia-line);
        border-radius: 7px;
        background: transparent;
        color: var(--ia-muted);
        font-size: 12px;
      }
      .album-tab[aria-selected='true'] {
        background: var(--ia-soft);
        color: var(--ia-text);
        border-color: var(--ia-text);
      }
      .secondary-download {
        width: 100%;
        min-height: 38px;
        margin-top: 10px;
        padding: 8px;
        border: 1px solid var(--ia-line);
        border-radius: 8px;
        background: transparent;
        color: var(--ia-text);
        font-size: 13px;
        font-weight: 500;
      }
      .secondary-download:hover {
        background: var(--ia-hover);
      }
      .availability-note {
        padding: 12px 24px 0;
        color: var(--ia-muted);
        font-size: 12px;
      }
      .text-action,
      .context-speed summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
        padding: 4px 0;
        border: 0;
        background: transparent;
        font: inherit;
        color: inherit;
        cursor: pointer;
        text-align: left;
      }
      .text-action:hover,
      .context-speed summary:hover {
        color: var(--ia-text);
      }
      .context-speed summary {
        list-style: none;
      }
      .context-speed summary::-webkit-details-marker {
        display: none;
      }
      .context-speed[open] .speed-options {
        margin-top: 6px;
      }
      .preview-stage {
        background: #000;
        display: grid;
        place-items: center;
        overflow: hidden;
      }
      .preview {
        display: block;
        width: 100%;
        height: auto;
        max-height: 52dvh;
        object-fit: contain;
        cursor: zoom-in;
      }
      .preview.zoomed {
        width: 200%;
        max-width: none;
        max-height: none;
        cursor: zoom-out;
      }
      .preview-stage:has(.zoomed) {
        display: block;
        max-height: 60dvh;
        overflow: auto;
      }
      .profile-controls {
        padding: 20px 24px 22px;
      }
      .quality-picker {
        position: relative;
        margin-bottom: 14px;
      }
      .quality-picker summary {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        min-height: 32px;
        font-size: 13px;
      }
      .quality-picker summary::-webkit-details-marker {
        display: none;
      }
      .quality-picker summary .picker-label {
        flex: 1;
      }
      .quality-picker summary .picker-resolution {
        color: var(--ia-muted);
        font-size: 12px;
      }
      .quality-picker[open] summary {
        margin-bottom: 12px;
      }
      .quality-picker[open] summary > .picker-chevron {
        transform: rotate(180deg);
      }
      .empty {
        padding: 30px 28px;
        text-align: center;
      }
      .empty-symbol {
        display: grid;
        place-items: center;
        width: 52px;
        height: 52px;
        margin: 0 auto 15px;
        border: 1px solid var(--ia-line);
        border-radius: 50%;
      }
      .empty h3 {
        margin: 0 0 7px;
        font-size: 16px;
        font-weight: 600;
      }
      .empty p {
        font-size: 13px;
        color: var(--ia-muted);
        line-height: 1.65;
      }
      .empty .secondary {
        margin-top: 20px;
        border: 0;
        background: transparent;
        color: var(--ia-accent);
        font-weight: 600;
        padding: 8px;
      }
      .toast {
        pointer-events: auto;
        position: absolute;
        bottom: 156px;
        right: 24px;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: min(340px, calc(100vw - 32px));
        padding: 13px 16px;
        border: 1px solid var(--ia-line);
        border-radius: 10px;
        background: var(--ia-surface);
        color: var(--ia-text);
        box-shadow: 0 4px 20px #0002;
        font-size: 13px;
      }
      @keyframes ia-backdrop {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @media (hover: none) {
        .badge {
          opacity: 1;
          pointer-events: auto;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
        }
      }
      @media (max-width: 600px) {
        .toast {
          bottom: 136px;
          right: 12px;
        }
        .section {
          padding: 20px;
        }
        .download-footer {
          padding: 0 20px 20px;
        }
        .profile-controls {
          padding: 16px 20px 20px;
        }
      }

      .extension-credit {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 24px;
        border-top: 1px solid var(--ia-line);
        font-size: 11px;
        line-height: 16px;
        color: var(--ia-muted);
        font-variant-numeric: tabular-nums;
      }
      .extension-credit a {
        color: inherit;
        text-decoration: none;
      }
      .extension-credit a:hover {
        color: var(--ia-text);
        text-decoration: underline;
      }
    `,
    inline: css`
      :host {
        display: inline-flex !important;
        flex: 0 0 32px;
        align-self: center;
        vertical-align: middle;
        width: 32px;
        height: 32px;
        margin: 0 4px;
        line-height: 1;
        color: var(--ia-text);
        direction: ltr;
      }
      * {
        box-sizing: border-box;
      }
      .native-download {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .native-download:hover {
        opacity: 0.7;
      }
      .native-download:active {
        opacity: 0.5;
      }
      .native-download:focus-visible {
        outline: 2px solid var(--ia-accent);
        outline-offset: 2px;
      }
      svg {
        display: block;
        pointer-events: none;
      }
      :host([data-instaaudio-download='story']) {
        color: #fff;
      }
    `,
  };
})();
