// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
/* Downloads are started only by the isolated extension UI. */
function allowedMediaURL(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      ['cdninstagram.com', 'fbcdn.net', 'instagram.com'].some(
        (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),
      )
    );
  } catch {
    return false;
  }
}

const extensionAPI = globalThis.browser?.runtime ? globalThis.browser : globalThis.chrome;
const promiseAPI = Boolean(globalThis.browser?.runtime);

extensionAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== 'instaaudio:download') return;
  let source;
  try {
    source = new URL(sender.url);
  } catch {
    return;
  }
  if (
    sender.id !== extensionAPI.runtime.id ||
    source.protocol !== 'https:' ||
    !['instagram.com', 'www.instagram.com'].includes(source.hostname)
  )
    return;
  const localAssembly =
    message.assembled === true &&
    typeof message.url === 'string' &&
    /^blob:https:\/\/(?:www\.)?instagram\.com\/[a-f0-9-]{36}$/i.test(message.url);
  if (!allowedMediaURL(message.url) && !localAssembly) {
    sendResponse({ ok: false, error: 'This download URL isn’t supported.' });
    return;
  }
  const name =
    String(message.filename || 'instagram-media')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/^\.+/, '')
      .slice(0, 160) || 'instagram-media';
  const options = {
    url: message.url,
    filename: `Instagram/${name}`,
    conflictAction: 'uniquify',
    saveAs: message.saveAs !== false,
  };
  if (promiseAPI) {
    Promise.resolve()
      .then(() => extensionAPI.downloads.download(options))
      .then(
        (id) => sendResponse({ ok: true, id }),
        (error) => sendResponse({ ok: false, error: error.message }),
      );
  } else {
    extensionAPI.downloads.download(options, (id) => {
      const error = extensionAPI.runtime.lastError;
      sendResponse(error ? { ok: false, error: error.message } : { ok: true, id });
    });
  }
  return true;
});
