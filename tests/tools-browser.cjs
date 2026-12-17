const { browserOptions } = require('./helpers/browser.cjs');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'instaaudio-tools-check-'));
  const context = await chromium.launchPersistentContext(
    profile,
    browserOptions(
      { width: 1440, height: 1000 },
      { acceptDownloads: true, downloadsPath: path.join(profile, 'downloads') },
    ),
  );
  const image = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aT1cAAAAASUVORK5CYII=',
    'base64',
  );
  const data = {
    items: [
      {
        pk: '111',
        code: 'FIRST',
        video_versions: [
          { url: 'https://scontent.cdninstagram.com/first-1080.mp4', width: 1920, height: 1080 },
          { url: 'https://scontent.cdninstagram.com/first-720.mp4', width: 1280, height: 720 },
        ],
      },
      {
        pk: '222',
        code: 'OTHER',
        video_versions: [
          { url: 'https://scontent.cdninstagram.com/other.mp4', width: 3840, height: 2160 },
        ],
      },
      {
        pk: '444',
        code: 'PHOTO',
        image_versions2: {
          candidates: [
            { url: 'https://scontent.cdninstagram.com/photo-large.png', width: 1080, height: 1080 },
            { url: 'https://scontent.cdninstagram.com/photo-small.png', width: 320, height: 320 },
          ],
        },
      },
      {
        username: 'alice',
        profile_pic_url: 'https://scontent.cdninstagram.com/alice-small.png',
        hd_profile_pic_url_info: {
          url: 'https://scontent.cdninstagram.com/alice-small.png',
          width: 150,
          height: 150,
        },
        hd_profile_pic_versions: [
          { url: 'https://scontent.cdninstagram.com/alice-hd.png' },
          { url: 'https://scontent.cdninstagram.com/alice-medium.png' },
          { url: 'https://scontent.cdninstagram.com/alice-failed.png' },
        ],
      },
    ],
  };
  const fixture = `<!doctype html><html><head><title>Contextual controls fixture</title><style>
    *{box-sizing:border-box}body{background:#0c1014;color:#f5f5f5;font:14px Arial;margin:30px 180px}button{color:inherit;background:transparent;border:0;cursor:pointer}a{color:inherit;text-decoration:none}
    article{display:flex;width:800px;background:#25292e;border-radius:8px;overflow:hidden}article .post-media{width:460px;flex:none;background:#161a20}article video,article .post-media>img{display:block;width:460px;height:480px;object-fit:contain}
    .post-details{flex:1;min-width:0}.post-header{display:flex;align-items:center;gap:10px;height:64px;padding:0 14px;border-bottom:1px solid #363a40}.post-header img,.story-header img{width:32px;height:32px;border-radius:50%}.identity{flex:1;font-weight:600}.post-actions{display:flex;align-items:center}.follow{color:#8b9aff;font-weight:600}.more{width:28px;height:32px}
    .story{position:relative;width:440px;height:800px;background:#12161b;border-radius:8px;overflow:hidden}.story-header{position:absolute;top:20px;left:16px;right:16px;display:flex;align-items:center;gap:9px;height:44px;z-index:2}.story-controls{display:flex;align-items:center;gap:3px}.story-controls button{width:32px;height:32px;padding:6px}.story video,.story>img{width:440px;height:800px;display:block;object-fit:contain}
    .profile-header{display:flex;align-items:center;gap:30px;height:180px}.profile-header img{width:140px;height:140px;border-radius:50%}.grid{display:flex;gap:5px;margin-top:20px}.grid img{width:220px;height:220px}.caption{padding:25px;color:#a8a8a8}.permalink{display:none}
    @media(max-width:600px){body{margin:10px}article{display:block;width:100%}article .post-media,article video,article .post-media>img{width:100%;height:340px}.post-header{height:64px}.story{width:100%}.story video,.story>img{width:100%}.profile-header img{width:120px;height:120px}}
    </style></head><body><main id="mount"></main><script type="application/json">${JSON.stringify(data)}</script><script>
    const picture='https://scontent.cdninstagram.com/alice-small.png';
    const more='<button class="more" aria-label="More options"><svg width="18" height="18" aria-label="More options"><circle cx="3" cy="9" r="1.5" fill="currentColor"/><circle cx="9" cy="9" r="1.5" fill="currentColor"/><circle cx="15" cy="9" r="1.5" fill="currentColor"/></svg></button>';
    window.renderPost=(photo=false)=>{
      mount.innerHTML='<article><div class="post-media">'+(photo?'<img alt="Photo" src="https://scontent.cdninstagram.com/photo-small.png" srcset="https://scontent.cdninstagram.com/photo-small.png 320w, https://scontent.cdninstagram.com/photo-large.png 1080w">':'<video src="blob:https://www.instagram.com/fixture"></video>')+'</div><div class="post-details"><header class="post-header"><img alt="Profile picture" src="'+picture+'"><a class="identity" href="/alice/">alice</a><div class="post-actions"><button class="follow">Follow</button>'+more+'</div></header><div class="caption">Post fixture</div></div><a class="permalink" href="/p/'+(photo?'PHOTO':'FIRST')+'/">Permalink</a></article>';
    };
    window.renderStory=(photo=false)=>{
      mount.innerHTML='<section class="story"><header class="story-header"><img alt="Profile picture" src="'+picture+'"><span class="identity">alice</span><div class="story-controls"><button class="mute" aria-label="Mute"><svg width="20" height="20" aria-label="Audio is playing"><path d="M3 8h4l6-4v16l-6-4H3Z" fill="currentColor"/></svg></button><button aria-label="Pause"><svg width="20" height="20"><path d="M6 4v12M14 4v12" stroke="currentColor" stroke-width="3"/></svg></button>'+more+'</div></header>'+(photo?'<img alt="Story photo" src="https://scontent.cdninstagram.com/story-photo.png">':'<video src="blob:https://www.instagram.com/story"></video>')+'</section>';
    };
    window.renderProfile=()=>{
      mount.innerHTML='<header class="profile-header"><img alt="Profile picture" src="'+picture+'"><div><h2>alice</h2><p>Profile fixture</p></div></header><div class="grid"><a href="/p/FIRST/"><img alt="Grid thumbnail" src="https://scontent.cdninstagram.com/photo-small.png"></a><a href="/p/PHOTO/"><img alt="Grid thumbnail" src="https://scontent.cdninstagram.com/photo-large.png"></a></div>';
    };
    renderPost();</script></body></html>`;
  try {
    await context.route('https://scontent.cdninstagram.com/**', (route) => {
      const url = route.request().url();
      if (url.includes('alice-failed')) return route.fulfill({ status: 404, body: '' });
      if (url.includes('alice-')) {
        const size = url.includes('alice-hd') ? 1080 : url.includes('alice-medium') ? 640 : 150;
        return route.fulfill({
          contentType: 'image/svg+xml',
          body: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" fill="#839ab5"/></svg>`,
        });
      }
      return route.fulfill({
        contentType: url.endsWith('.mp4') ? 'video/mp4' : 'image/png',
        body: url.endsWith('.mp4') ? Buffer.from('fixture') : image,
      });
    });
    await context.route('https://www.instagram.com/**', (route) => {
      if (route.request().url().includes('/fixture-data'))
        return route.fulfill({
          contentType: 'application/json',
          body: JSON.stringify({
            items: [
              {
                pk: '333',
                video_versions: [
                  { url: 'https://scontent.cdninstagram.com/story.mp4', width: 720, height: 1280 },
                ],
              },
              {
                pk: '334',
                image_versions2: {
                  candidates: [
                    {
                      url: 'https://scontent.cdninstagram.com/story-photo.png',
                      width: 1080,
                      height: 1920,
                    },
                  ],
                },
              },
            ],
          }),
        });
      return route.fulfill({ contentType: 'text/html', body: fixture });
    });
    const page = context.pages()[0];
    const worker = context.serviceWorkers()[0] || (await context.waitForEvent('serviceworker'));
    await worker.evaluate(() => {
      chrome.downloads.download = (options, callback) => {
        self.testDownload = options;
        if (callback) callback(42);
        return Promise.resolve(42);
      };
    });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('https://www.instagram.com/p/FIRST/?igsh=tracking');
    const ui = page.locator('#instaaudio-tools');
    const inline = page.locator('[data-instaaudio-download]');
    const postButton = page.getByRole('button', { name: 'Download media', exact: true });
    const storyButton = page.getByRole('button', { name: 'Download story', exact: true });
    const options = ui.locator('#instaaudio-quality .quality-option');
    const dismiss = async () => {
      await page.keyboard.press('Escape');
      await ui.locator('dialog').waitFor({ state: 'hidden' });
    };
    await postButton.waitFor();
    assert.equal(await ui.locator('.launcher').count(), 0);
    assert.equal(await inline.count(), 1);
    const buttonBox = await postButton.boundingBox();
    const followBox = await page.locator('.follow').boundingBox();
    const headerBox = await page.locator('.post-header').boundingBox();
    assert.ok(buttonBox.x + buttonBox.width <= followBox.x);
    assert.ok(
      buttonBox.y >= headerBox.y &&
        buttonBox.y + buttonBox.height <= headerBox.y + headerBox.height,
    );
    await page.screenshot({ path: path.join(os.tmpdir(), 'instaaudio-context-post.png') });
    await postButton.click();
    assert.equal(await options.count(), 2);
    assert.equal(
      await ui.locator('.extension-credit a').getAttribute('href'),
      'https://github.com/oMoath',
    );
    assert.equal(await ui.locator('.extension-credit').count(), 1);
    assert.ok(
      (await ui.locator('.extension-credit').textContent()).includes(
        `v${require('../manifest.json').version}`,
      ),
    );
    await page.screenshot({ path: path.join(os.tmpdir(), 'instaaudio-download-dialog.png') });
    assert.match(await options.first().textContent(), /1920 × 1080/);
    assert.ok(!(await options.allTextContents()).join().includes('3840'));
    await ui.locator('input[name="instaaudio-quality"][value="0"]').focus();
    await page.keyboard.press('ArrowDown');
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('.status')
        .textContent.includes('Download started'),
    );
    assert.equal(
      (await worker.evaluate(() => self.testDownload)).url,
      'https://scontent.cdninstagram.com/first-720.mp4',
    );
    await ui.locator('summary').filter({ hasText: 'Playback speed' }).click();
    await ui.locator('.speed-option:has(input[value="1.5"])').click();
    assert.equal(await page.locator('video').evaluate((item) => item.playbackRate), 1.5);
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
      origin: 'https://www.instagram.com',
    });
    await ui.getByRole('button', { name: 'Copy link', exact: true }).click();
    await page.waitForFunction(async () =>
      (await navigator.clipboard.readText()).endsWith('/p/FIRST/'),
    );
    await dismiss();
    // Instagram also puts Follow inside the author text, separate from More.
    // The download must stay in the action group, not next to the avatar.
    await page.evaluate(() => {
      const old = document.querySelector('.post-header');
      const header = document.createElement('div');
      header.className = 'post-header';
      header.innerHTML =
        '<div class="author-group" style="display:flex;align-items:center;gap:10px;flex:1"><img alt="Profile picture" src="https://scontent.cdninstagram.com/alice-small.png"><div><a href="/alice/">alice</a> · <button class="follow">Follow</button><div>Original audio</div></div></div><div class="post-actions">' +
        old.querySelector('.more').outerHTML +
        '</div>';
      old.replaceWith(header);
    });
    await postButton.waitFor();
    assert.equal(
      await inline.evaluate((item) => item.parentElement.matches('.post-actions')),
      true,
    );
    const stableHost = await inline.elementHandle();
    await page.waitForTimeout(1200);
    assert.equal(await stableHost.evaluate((item) => item.isConnected), true);
    assert.equal(await inline.count(), 1);
    // Brief player visibility changes must not remove the header action.
    await page.locator('video').evaluate((item) => (item.style.visibility = 'hidden'));
    await page.waitForTimeout(650);
    assert.equal(await stableHost.evaluate((item) => item.isConnected), true);
    await page.locator('video').evaluate((item) => (item.style.visibility = 'visible'));
    // Repair React removing an injected child before the old 500ms polling gap.
    await inline.evaluate((item) => item.remove());
    await postButton.waitFor({ timeout: 250 });
    assert.equal(await inline.count(), 1);
    // React can replace a header. Exactly one new button should be mounted.
    await page.evaluate(() => {
      const header = document.querySelector('.post-header');
      header.replaceWith(header.cloneNode(true));
    });
    await page.waitForTimeout(700);
    assert.equal(await inline.count(), 1);
    await postButton.click();
    await dismiss();
    // Some opened posts put only the player in an article; the author panel
    // is its sibling inside the dialog, with no semantic header or avatar alt.
    for (const layout of ['page', 'dialog', 'nested']) {
      for (const photo of [false, true]) {
        await page.evaluate(
          ({ photo, layout }) => {
            renderPost(photo);
            const post = document.querySelector('article');
            if (layout !== 'page') {
              const dialog = document.createElement('div');
              dialog.setAttribute('role', 'dialog');
              dialog.style.cssText = 'display:flex;width:800px;background:#25292e';
              post.replaceWith(dialog);
              const player = document.createElement('article');
              player.style.cssText = 'display:block;width:460px;flex:none';
              player.append(post.querySelector('.post-media'));
              dialog.append(player, post.querySelector('.post-details'));
            }
            if (layout === 'nested') {
              const media = document.querySelector('.post-media');
              media.firstElementChild.style.cssText = 'display:block;width:460px;height:480px';
              for (let i = 0; i < 16; i++) {
                const wrapper = document.createElement('div');
                const child = media.firstElementChild;
                wrapper.append(child);
                media.append(wrapper);
              }
            }
            const old = document.querySelector('.post-header');
            const header = document.createElement('div');
            header.className = 'post-header';
            header.innerHTML = old.innerHTML;
            header.querySelector('img').alt = 'alice';
            old.replaceWith(header);
            document.querySelector('.caption').textContent =
              'Comments on this post have been limited.';
          },
          { photo, layout },
        );
        await postButton.waitFor({ timeout: 2500 });
        assert.equal(await inline.count(), 1);
        assert.equal(await inline.evaluate((item) => !!item.closest('.post-header')), true);
        await postButton.click();
        await options.first().waitFor();
        assert.match(await options.first().textContent(), photo ? /1080/ : /1920/);
        await dismiss();
      }
    }
    await page.evaluate(async () => {
      await fetch('/fixture-data');
      history.pushState({}, '', '/stories/alice/333/');
      renderStory();
    });
    await storyButton.waitFor();
    assert.equal(await inline.count(), 1);
    const storyBox = await storyButton.boundingBox();
    const muteBox = await page.locator('.mute').boundingBox();
    assert.ok(storyBox.x + storyBox.width <= muteBox.x);
    assert.ok(Math.abs(storyBox.y + storyBox.height / 2 - muteBox.y - muteBox.height / 2) < 2);
    await page.screenshot({ path: path.join(os.tmpdir(), 'instaaudio-context-story.png') });
    await storyButton.click();
    assert.equal(await options.count(), 1);
    assert.match(await options.first().textContent(), /720 × 1280/);
    await dismiss();
    await page.evaluate(() => {
      history.pushState({}, '', '/stories/alice/334/');
      renderStory(true);
    });
    await storyButton.waitFor();
    await storyButton.click();
    assert.ok((await options.allTextContents()).join().includes('1080 × 1920'));
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('.status')
        .textContent.includes('Download started'),
    );
    assert.equal(
      (await worker.evaluate(() => self.testDownload)).url,
      'https://scontent.cdninstagram.com/story-photo.png',
    );
    await dismiss();
    await page.evaluate(() => {
      history.pushState({}, '', '/stories/alice/999/');
      renderStory();
    });
    await storyButton.waitFor();
    await storyButton.click();
    await ui.getByRole('heading', { name: 'No download available yet', exact: true }).waitFor();
    assert.ok((await ui.locator('dialog').textContent()).includes('No download available yet'));
    assert.ok(!(await ui.locator('dialog').textContent()).includes('Tools'));
    await dismiss();
    await page.evaluate(() => {
      history.pushState({}, '', '/alice/');
      renderProfile();
    });
    const preview = ui.getByRole('button', { name: 'Preview profile photo', exact: true });
    await preview.waitFor();
    await page.waitForTimeout(700);
    assert.equal(await inline.count(), 0);
    await preview.click();
    await ui.locator('img.preview').waitFor();
    assert.equal(
      await ui.locator('img.preview').getAttribute('src'),
      'https://scontent.cdninstagram.com/alice-hd.png',
    );
    const profileSizes = await options.allTextContents();
    assert.match(profileSizes[0], /1080 × 1080/);
    assert.match(profileSizes[0], /Highest resolution/);
    assert.match(profileSizes[1], /640 × 640/);
    assert.match(profileSizes[2], /150 × 150/);
    assert.equal(await ui.locator('input[name="instaaudio-quality"][value="0"]').isChecked(), true);
    await ui.getByRole('button', { name: 'Download photo', exact: true }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('.status')
        .textContent.includes('Download started'),
    );
    assert.equal(
      (await worker.evaluate(() => self.testDownload)).url,
      'https://scontent.cdninstagram.com/alice-hd.png',
    );
    await ui.locator('img.preview').click();
    assert.equal(await ui.locator('img.preview').getAttribute('aria-pressed'), 'true');
    await dismiss();
    await page.locator('.profile-header img').click({ modifiers: ['Alt'] });
    await ui.locator('img.preview').waitFor();
    assert.equal(await ui.locator('img.preview').count(), 1);
    await dismiss();
    await page.evaluate(() => {
      history.pushState({}, '', '/p/PHOTO/');
      renderPost(true);
    });
    await postButton.waitFor();
    await postButton.click();
    assert.match(await options.first().textContent(), /1080 × 1080/);
    await dismiss();
    await page.evaluate(() => {
      document.body.style.backgroundColor = '#fff';
      document.documentElement.style.setProperty('--ig-primary-background', '255,255,255');
      document.documentElement.style.setProperty('--ig-elevated-background', '255,255,255');
      document.documentElement.style.setProperty('--ig-primary-text', '38,38,38');
    });
    await page.waitForFunction(
      () =>
        document.querySelector('#instaaudio-tools').style.getPropertyValue('--ia-scheme') ===
        'light',
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await postButton.click();
    const modalBox = await ui.locator('dialog').boundingBox();
    assert.ok(modalBox.x >= 0 && modalBox.x + modalBox.width <= 390);
    assert.equal(
      await ui.locator('dialog').evaluate((item) => getComputedStyle(item).transform),
      'none',
    );
    assert.ok(!/[\u0600-\u06ff]/.test(await ui.locator('dialog').innerText()));
    await dismiss();
    assert.equal(await postButton.evaluate((item) => item.matches(':focus')), true);
    // A delayed size probe must not reopen a preview the user already closed.
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => {
      history.pushState({}, '', '/alice/');
      renderProfile();
    });
    await preview.waitFor();
    await context.route('https://scontent.cdninstagram.com/alice-slow.png', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      await route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048"/>',
      });
    });
    await page.evaluate(() => {
      document.dispatchEvent(
        new CustomEvent('instaaudio:catalog:v1', {
          detail: JSON.stringify([
            {
              type: 'profile',
              username: 'alice',
              variants: [
                { kind: 'image', url: 'https://scontent.cdninstagram.com/alice-slow.png' },
              ],
            },
          ]),
        }),
      );
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('[aria-label="Preview profile photo"]')
        .click();
    });
    assert.ok((await ui.locator('dialog').innerText()).includes('Checking photo quality'));
    await dismiss();
    await page.waitForTimeout(600);
    assert.equal(await ui.locator('dialog').evaluate((item) => item.open), false);
    assert.deepEqual(errors, []);
    console.log(
      'PASS: No Tools; post download before Follow; sparse page/dialog headers; split player articles; nested wrappers; unlabeled avatars; story download before Mute; video and photo stories; active-media quality; native rerenders; no grid overlays; profile preview; contextual speed/copy; theme; mobile; focus.',
    );
  } finally {
    await context.close();
    if (
      path.dirname(profile) === os.tmpdir() &&
      path.basename(profile).startsWith('instaaudio-tools-check-')
    )
      fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
