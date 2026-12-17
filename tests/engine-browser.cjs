const { browserOptions } = require('./helpers/browser.cjs');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'instaaudio-engine-'));
  const encoder = require('@ffmpeg-installer/ffmpeg').path;
  const video = path.join(profile, 'video.mp4'),
    audio = path.join(profile, 'audio.m4a');
  for (const args of [
    [
      '-f',
      'lavfi',
      '-i',
      'color=c=blue:s=160x120:r=12',
      '-t',
      '1',
      '-an',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      video,
    ],
    [
      '-f',
      'lavfi',
      '-i',
      'sine=frequency=440:sample_rate=44100',
      '-t',
      '1',
      '-vn',
      '-c:a',
      'aac',
      '-movflags',
      '+faststart',
      audio,
    ],
  ])
    assert.equal(
      spawnSync(encoder, ['-hide_banner', '-loglevel', 'error', '-y', ...args]).status,
      0,
    );
  const context = await chromium.launchPersistentContext(
    profile,
    browserOptions({ width: 1400, height: 950 }),
  );
  const cdn = (file) => `https://scontent.cdninstagram.com/${file}`;
  const manifest = `<MPD xmlns="urn:mpeg:dash:schema:mpd:2011"><Period>
    <AdaptationSet mimeType="video/mp4"><Representation width="160" height="120" codecs="avc1.64000b" bandwidth="100000"><BaseURL>${cdn('video.mp4')}</BaseURL></Representation></AdaptationSet>
    <AdaptationSet mimeType="audio/mp4"><Representation codecs="mp4a.40.2" bandwidth="64000"><BaseURL>${cdn('audio.m4a')}</BaseURL></Representation></AdaptationSet>
    </Period></MPD>`;
  const album = (code) => ({
    pk: '456',
    code,
    carousel_media: [
      {
        pk: '457',
        media_type: 1,
        image_versions2: { candidates: [{ url: cdn('photo.jpg'), width: 1080, height: 1080 }] },
      },
      {
        pk: '458',
        media_type: 2,
        video_versions: [{ url: cdn('clip.mp4'), width: 1280, height: 720 }],
      },
      {
        pk: '459',
        media_type: 1,
        image_versions2: { candidates: [{ url: cdn('photo2.jpg'), width: 640, height: 640 }] },
      },
    ],
  });
  const apiCalls = [];
  const graphCalls = [];
  const fixture = `<!doctype html><html><head><style>
    body{margin:40px 150px;background:#0c1014;color:white;font:14px Arial}article{display:flex;width:850px}video{width:500px;height:600px;background:#25292e}header{display:flex;align-items:center;gap:12px;height:60px;width:350px}header img{width:32px;height:32px;border-radius:50%}.identity{flex:1}.actions{display:flex;align-items:center}button{color:inherit;background:none;border:0;padding:6px;cursor:pointer}
    </style></head><body><article><video src="blob:https://www.instagram.com/player"></video><div><header><img alt="Profile picture" src="${cdn('avatar.jpg')}"><span class="identity">alice</span><div class="actions"><button>Follow</button><button aria-label="More options">•••</button></div></header></div></article></body></html>`;
  try {
    await context.route('https://scontent.cdninstagram.com/**', (route) => {
      const url = route.request().url();
      if (url.endsWith('/video.mp4'))
        return route.fulfill({ contentType: 'video/mp4', body: fs.readFileSync(video) });
      if (url.endsWith('/audio.m4a'))
        return route.fulfill({ contentType: 'audio/mp4', body: fs.readFileSync(audio) });
      return route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"/>',
      });
    });
    await context.route('https://www.instagram.com/**', async (route) => {
      const pathname = new URL(route.request().url()).pathname;
      if (pathname === '/api/graphql') {
        const parameters = new URLSearchParams(route.request().postData());
        const code = JSON.parse(parameters.get('variables')).shortcode;
        graphCalls.push(code);
        return route.fulfill({
          contentType: 'application/json',
          body:
            'for (;;);' +
            JSON.stringify({
              data: {
                xdt_api__v1__media__shortcode__web_info: {
                  items: [
                    {
                      pk: '876',
                      code,
                      media_type: 1,
                      image_versions2: {
                        candidates: [{ url: cdn('graphql-photo.jpg'), width: 1440, height: 1440 }],
                      },
                    },
                  ],
                },
              },
            }),
        });
      }
      if (pathname.startsWith('/api/v1/media/')) {
        apiCalls.push(pathname);
        const currentPath = new URL(
          route.request().headers().referer || 'https://www.instagram.com/',
        ).pathname;
        if (currentPath.includes('DENIED'))
          return route.fulfill({ status: 403, contentType: 'application/json', body: '{}' });
        if (currentPath.includes('LIMITED'))
          return route.fulfill({ status: 429, contentType: 'application/json', body: '{}' });
        const item = currentPath.includes('COVER')
          ? {
              pk: '991',
              code: 'COVER',
              media_type: 2,
              video_versions: [{ url: cdn('resolved-video.mp4'), width: 1920, height: 1080 }],
            }
          : currentPath.includes('MIXED')
            ? album('MIXED')
            : {
                pk: '3544587101035505391',
                code: 'DEw5zA4pybv',
                media_type: 2,
                has_audio: true,
                video_dash_manifest: manifest,
              };
        return route.fulfill({
          contentType: 'application/json',
          body: JSON.stringify({ items: [item] }),
        });
      }
      return route.fulfill({ contentType: 'text/html', body: fixture });
    });
    const page = context.pages()[0];
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const worker = context.serviceWorkers()[0] || (await context.waitForEvent('serviceworker'));
    await worker.evaluate(() => {
      self.downloadRequests = [];
      chrome.downloads.download = (options, callback) => {
        self.downloadRequests.push(options);
        if (callback) callback(self.downloadRequests.length);
        return Promise.resolve(self.downloadRequests.length);
      };
    });
    const ui = page.locator('#instaaudio-tools');
    const start = async (code) => {
      await page.goto(`https://www.instagram.com/p/${code}/`);
      await page.getByRole('button', { name: 'Download media', exact: true }).click();
      await ui.locator('#instaaudio-quality').waitFor();
    };
    const saved = async () => {
      await page.waitForFunction(
        () =>
          !document.querySelector('#instaaudio-tools').shadowRoot.querySelector('.primary')
            .disabled,
        null,
        { timeout: 45000 },
      );
      const message = await ui.locator('.status').innerText();
      assert.ok(
        message.includes('Download started'),
        `${message}; page errors: ${errors.join('; ')}`,
      );
    };
    await start('DEw5zA4pybv');
    assert.equal(apiCalls.length, 1);
    assert.ok((await ui.locator('.quality-details').innerText()).includes('Video + audio'));
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    await saved();
    const assembled = (await worker.evaluate(() => self.downloadRequests.at(-1))).url;
    assert.ok(assembled.startsWith('blob:https://www.instagram.com/'));
    const bytes = await page.evaluate(
      async (url) => Array.from(new Uint8Array(await (await fetch(url)).arrayBuffer())),
      assembled,
    );
    const output = path.join(profile, 'assembled.mp4');
    fs.writeFileSync(output, Buffer.from(bytes));
    const decoded = spawnSync(encoder, ['-hide_banner', '-i', output, '-f', 'null', '-'], {
      encoding: 'utf8',
    });
    assert.equal(decoded.status, 0, decoded.stderr);
    assert.match(decoded.stderr, /Video: h264/);
    assert.match(decoded.stderr, /Audio: aac/);
    // A poster-only cached snapshot must not override the visible video.
    // Test both a standalone post and a split-player modal, even while paused.
    for (const mode of ['page', 'dialog', 'poster']) {
      await page.goto('https://www.instagram.com/p/COVER/');
      await page.evaluate((mode) => {
        const player = document.querySelector('video');
        const cover = document.createElement('img');
        cover.src = 'https://scontent.cdninstagram.com/cover.jpg';
        cover.style.cssText = 'position:absolute;inset:0;width:500px;height:600px';
        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'position:relative;width:500px;height:600px;flex:none';
        player.replaceWith(wrapper);
        wrapper.append(player, document.createElement('div'));
        wrapper.lastElementChild.append(cover);
        if (mode === 'dialog') {
          const post = document.querySelector('article');
          const dialog = document.createElement('div');
          dialog.setAttribute('role', 'dialog');
          dialog.style.display = 'flex';
          post.replaceWith(dialog);
          const inner = document.createElement('article');
          inner.style.width = '500px';
          inner.append(wrapper);
          dialog.append(inner, ...post.children);
        }
        if (mode === 'poster') {
          player.remove();
          cover.__reactProps$fixture = {
            media: {
              pk: '991',
              code: 'COVER',
              __typename: 'XDTGraphVideo',
              image_versions2: { candidates: [{ url: cover.src, width: 1080, height: 1080 }] },
            },
          };
        }
        const script = document.createElement('script');
        script.type = 'application/json';
        script.textContent = JSON.stringify({
          pk: '991',
          code: 'COVER',
          image_versions2: { candidates: [{ url: cover.src, width: 1080, height: 1080 }] },
        });
        document.body.append(script);
      }, mode);
      await page.waitForTimeout(250);
      await page.getByRole('button', { name: 'Download media', exact: true }).click();
      await ui.locator('#instaaudio-quality').waitFor();
      assert.equal(
        await ui.getByRole('heading', { name: 'Download video', exact: true }).count(),
        1,
      );
      await ui.getByRole('button', { name: 'Download', exact: true }).click();
      await saved();
      assert.equal(
        (await worker.evaluate(() => self.downloadRequests.at(-1))).url,
        cdn('resolved-video.mp4'),
      );
    }
    await start('MIXED');
    assert.equal(await ui.getByRole('tab').count(), 3);
    await ui.getByRole('tab', { name: 'Video 2', exact: true }).click();
    assert.ok((await ui.locator('.quality-details').innerText()).includes('1280 × 720'));
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    await saved();
    assert.equal((await worker.evaluate(() => self.downloadRequests.at(-1))).url, cdn('clip.mp4'));
    const beforeAll = await worker.evaluate(() => self.downloadRequests.length);
    await ui.getByRole('button', { name: 'Download all (3)', exact: true }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('.status')
        .textContent.includes('3 downloads started'),
    );
    const batch = await worker.evaluate((count) => self.downloadRequests.slice(count), beforeAll);
    assert.deepEqual(
      batch.map((item) => item.url),
      [cdn('photo.jpg'), cdn('clip.mp4'), cdn('photo2.jpg')],
    );
    assert.ok(batch.every((item) => item.saveAs === false));
    // Directly attached React data identifies the visible second album slide.
    await page.goto('https://www.instagram.com/p/REACTALBUM/');
    await page.evaluate((data) => {
      const video = document.querySelector('video');
      video.__reactProps$fixture = { media: data.carousel_media[1] };
      video.parentElement.__reactProps$fixture = { post: data };
    }, album('REACTALBUM'));
    const beforeReact = apiCalls.length;
    await page.getByRole('button', { name: 'Download media', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.equal(apiCalls.length, beforeReact);
    assert.equal(
      await ui.getByRole('tab', { name: 'Video 2', exact: true }).getAttribute('aria-selected'),
      'true',
    );
    await page.goto('https://www.instagram.com/p/GRAPHQL/');
    await page.evaluate(() => {
      const photo = document.createElement('img');
      photo.style.cssText = 'width:500px;height:600px';
      photo.src = 'https://scontent.cdninstagram.com/graphql-photo.jpg';
      document.querySelector('video').replaceWith(photo);
      const script = document.createElement('script');
      script.type = 'application/json';
      script.textContent = JSON.stringify([['DTSGInitialData', [], { token: 'fixture-token' }]]);
      document.body.append(script);
      document.cookie = 'csrftoken=fixture-csrf; path=/; secure';
    });
    const beforeGraph = apiCalls.length;
    await page.getByRole('button', { name: 'Download media', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.equal(graphCalls.at(-1), 'GRAPHQL');
    assert.equal(apiCalls.length, beforeGraph);
    assert.ok((await ui.locator('.quality-details').innerText()).includes('1440 × 1440'));
    // Highlights use the selected loaded item, rather than a highlight ID as a post ID.
    await page.goto('https://www.instagram.com/stories/highlights/123/');
    await page.evaluate(() => {
      document.querySelector('video').__reactProps$fixture = {
        media: {
          pk: '987',
          media_type: 2,
          videoDeliveryResponseFragment: {
            videoDeliveryResponseResult: {
              progressive_urls: [
                {
                  progressive_url: 'https://scontent.cdninstagram.com/highlight.mp4',
                  metadata: { width: 720, height: 1280 },
                },
              ],
            },
          },
        },
      };
    });
    await page.getByRole('button', { name: 'Download story', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.ok((await ui.locator('.quality-details').innerText()).includes('720 × 1280'));
    assert.equal(apiCalls.length, beforeReact);
    // Full-screen reels have no compact avatar header; use the action rail.
    await page.goto('https://www.instagram.com/reels/');
    await page.evaluate(() => {
      document.querySelector('article').innerHTML =
        '<video src="blob:https://www.instagram.com/reel"></video><div class="reel-actions" style="display:flex;flex-direction:column;align-items:center;justify-content:space-around;width:50px;height:320px"><button aria-label="Like">Like</button><button aria-label="Comment">Reply</button><button aria-label="Share">Share</button><button aria-label="More options">More</button></div>';
      document.querySelector('video').__reactProps$fixture = {
        media: {
          pk: '900',
          code: 'REELFEED',
          media_type: 2,
          video_versions: [
            { url: 'https://scontent.cdninstagram.com/reel-feed.mp4', width: 720, height: 1280 },
          ],
        },
      };
    });
    await page.getByRole('button', { name: 'Download media', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.equal(
      await page
        .locator('[data-instaaudio-download]')
        .evaluate((item) => item.parentElement.classList.contains('reel-actions')),
      true,
    );
    assert.ok((await ui.locator('.quality-details').innerText()).includes('720 × 1280'));
    for (const code of ['DENIED', 'LIMITED']) {
      await page.goto(`https://www.instagram.com/p/${code}/`);
      const before = apiCalls.length;
      await page.getByRole('button', { name: 'Download media', exact: true }).click();
      await ui.getByRole('heading', { name: 'No download available yet', exact: true }).waitFor();
      const text = await ui.locator('.empty').innerText();
      assert.ok(code === 'DENIED' ? text.includes('sign-in') : text.includes('limiting requests'));
      await page.waitForTimeout(600);
      assert.equal(apiCalls.length, before + 1);
    }
    assert.deepEqual(errors, []);
    console.log(
      'PASS: on-demand metadata; blob player; paused video behind JPG covers on page and modal; poster-only video hydration; real H.264/AAC tracks assembled and decoded; mixed carousel; save all; React slide association; highlights; modern delivery; no retries on 403/429.',
    );
  } finally {
    await context.close();
    if (
      path.dirname(profile) === os.tmpdir() &&
      path.basename(profile).startsWith('instaaudio-engine-')
    )
      fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
