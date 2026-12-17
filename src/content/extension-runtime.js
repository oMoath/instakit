// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
(() => {
  const api = globalThis.browser?.runtime ? globalThis.browser : globalThis.chrome;
  globalThis.InstaAudioRuntime = {
    version: api.runtime.getManifest().version,
    getURL: (file) => api.runtime.getURL(file),
    download: (request) => api.runtime.sendMessage({ type: 'instaaudio:download', ...request }),
  };
})();
