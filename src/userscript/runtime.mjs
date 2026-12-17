// SPDX-License-Identifier: MIT
// Copyright (c) 2026 oMoath
const MAX_BYTES = 300 * 1024 * 1024;

export function createUserscriptRuntime({ version, allowed, assemble, api }) {
  function fetchMedia(url) {
    if (!allowed(url)) return Promise.reject(new Error('Unsupported media source.'));
    return new Promise((resolve, reject) => {
      let request;
      let settled = false;
      const finish = (error, response) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (error) reject(error);
        else resolve(response);
      };
      const abort = (message) => {
        finish(new Error(message));
        request?.abort();
      };
      const timer = setTimeout(() => abort('Media download timed out.'), 120000);
      try {
        request = api.request({
          method: 'GET',
          url,
          anonymous: true,
          responseType: 'arraybuffer',
          timeout: 120000,
          onprogress: (event) => {
            if (event.loaded > MAX_BYTES || event.total > MAX_BYTES)
              abort('This media track is too large. Choose a smaller version.');
          },
          onload: (response) => {
            if (response.finalUrl && !allowed(response.finalUrl)) {
              finish(new Error('Unsupported media redirect.'));
              return;
            }
            if (response.status < 200 || response.status >= 300) {
              finish(new Error(`Media download failed (${response.status}).`));
              return;
            }
            const buffer = response.response;
            if (
              Object.prototype.toString.call(buffer) !== '[object ArrayBuffer]' ||
              buffer.byteLength > MAX_BYTES
            ) {
              finish(new Error('This media track is too large or could not be read.'));
              return;
            }
            finish(
              null,
              new Response(buffer, { headers: { 'Content-Length': String(buffer.byteLength) } }),
            );
          },
          onerror: () =>
            finish(
              new Error('Media download failed. Check the userscript manager’s site permissions.'),
            ),
          ontimeout: () => finish(new Error('Media download timed out.')),
          onabort: () => finish(new Error('Media download canceled.')),
        });
      } catch (error) {
        finish(error);
      }
    });
  }

  async function download({ url, filename, saveAs, assembled }) {
    const localBlob =
      assembled === true &&
      typeof url === 'string' &&
      url.startsWith(`blob:${location.origin}/`) &&
      /^blob:https:\/\/(?:www\.)?instagram\.com\/[a-f\d-]{36}$/i.test(url);
    if (!allowed(url) && !localBlob) return { ok: false, error: 'Unsupported download URL.' };
    const name =
      String(filename || 'instagram-media')
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .replace(/^\.+/, '')
        .slice(0, 160) || 'instagram-media';
    // A local blob belongs to this tab. Page-local saving works in both
    // managers, including those whose background downloader cannot read it.
    if (localBlob) {
      const link = document.createElement('a');
      link.href = url;
      link.download = name;
      link.hidden = true;
      document.body.append(link);
      link.click();
      link.remove();
      return { ok: true };
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = (result) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(result);
        }
      };
      const timer = setTimeout(
        () =>
          finish({
            ok: false,
            error: 'The download manager did not finish. Check its downloads before retrying.',
          }),
        180000,
      );
      try {
        api.download({
          url,
          name,
          saveAs: saveAs !== false,
          conflictAction: 'uniquify',
          onload: () => finish({ ok: true }),
          onerror: (error) =>
            finish({
              ok: false,
              error:
                error?.error === 'not_enabled'
                  ? 'Enable downloads in your userscript manager settings.'
                  : `Download failed${error?.error ? ` (${error.error})` : ''}. Check the userscript manager’s download settings.`,
            }),
          ontimeout: () => finish({ ok: false, error: 'Download timed out.' }),
        });
      } catch (error) {
        finish({ ok: false, error: error.message });
      }
    });
  }

  return {
    runtime: { version, download },
    assembler: {
      assemble: (item, progress) => {
        if (!allowed(item.url) || (item.audioUrl && !allowed(item.audioUrl)))
          throw new Error('Unsupported media source.');
        return assemble(item.url, item.audioUrl || null, progress, fetchMedia);
      },
    },
  };
}
