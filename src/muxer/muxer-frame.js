// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
// Adapted from hoaianle/Instagram-Downloader (MIT). See vendor/INSTAGRAM-DOWNLOADER-LICENSE.txt.
import { createMuxedBlob } from './muxer-core.mjs';

const MESSAGE_SOURCE = 'instaaudio-muxer';
// Extension frames can have an empty referrer. The caller supplies its origin
// in the fragment; every job must still match the browser-verified event origin.
const INSTAGRAM_ORIGIN = decodeURIComponent(location.hash.slice(1));
const VALID_PARENT = ['https://www.instagram.com', 'https://instagram.com'].includes(
  INSTAGRAM_ORIGIN,
);

function isAllowedMediaUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      (url.hostname.endsWith('.fbcdn.net') || url.hostname.endsWith('.cdninstagram.com'))
    );
  } catch {
    return false;
  }
}

window.addEventListener('message', async (event) => {
  const data = event.data;
  if (!VALID_PARENT || event.source !== parent || event.origin !== INSTAGRAM_ORIGIN) return;
  if (data?.source !== MESSAGE_SOURCE || data.type !== 'mux') return;
  if (!isAllowedMediaUrl(data.videoUrl) || (data.audioUrl && !isAllowedMediaUrl(data.audioUrl)))
    return;
  const reply = (message) =>
    event.source.postMessage(
      { source: MESSAGE_SOURCE, requestId: data.requestId, ...message },
      INSTAGRAM_ORIGIN,
    );
  try {
    const blob = await createMuxedBlob(data.videoUrl, data.audioUrl, (stage, percent) =>
      reply({ type: 'progress', stage, percent }),
    );
    reply({ type: 'result', blob });
  } catch (error) {
    console.error(error);
    reply({ type: 'error', message: error.message });
  }
});

if (VALID_PARENT) parent.postMessage({ source: MESSAGE_SOURCE, type: 'ready' }, INSTAGRAM_ORIGIN);
