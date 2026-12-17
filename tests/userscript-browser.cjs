const { chromium } = require('playwright');
const { browserOptions } = require('./helpers/browser.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'instaaudio-userscript-'));
  const encoder = require('@ffmpeg-installer/ffmpeg').path;
  for (const [name, args] of [
    [
      'video.mp4',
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
      ],
    ],
    [
      'audio.m4a',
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
      ],
    ],
  ])
    assert.equal(
      spawnSync(encoder, [
        '-hide_banner',
        '-loglevel',
        'error',
        '-y',
        ...args,
        '-movflags',
        '+faststart',
        path.join(profile, name),
      ]).status,
      0,
    );

  const context = await chromium.launchPersistentContext(
    profile,
    browserOptions(
      { width: 1400, height: 950 },
      {
        args: [],
        ignoreDefaultArgs: [],
        acceptDownloads: true,
      },
    ),
  );
  const cdn = (name) => `https://scontent.cdninstagram.com/${name}`;
  const manifest = `<MPD xmlns="urn:mpeg:dash:schema:mpd:2011"><Period><AdaptationSet mimeType="video/mp4"><Representation width="160" height="120" codecs="avc1.64000b"><BaseURL>${cdn('video.mp4')}</BaseURL></Representation></AdaptationSet><AdaptationSet mimeType="audio/mp4"><Representation codecs="mp4a.40.2"><BaseURL>${cdn('audio.m4a')}</BaseURL></Representation></AdaptationSet></Period></MPD>`;
  const trackData = Object.fromEntries(
    ['video.mp4', 'audio.m4a'].map((name) => [
      cdn(name),
      fs.readFileSync(path.join(profile, name)).toString('base64'),
    ]),
  );
  const bundle = fs.readFileSync(
    path.join(__dirname, '../userscript/instagram-audio-media-tools.user.js'),
    'utf8',
  );
  // Execute the actual generated bundle in a separate browser world. Only the
  // manager APIs are fixtures; page integration, UI and MP4Box run unchanged.
  const grants = `
    const testTracks = ${JSON.stringify(trackData)};
    function GM_addElement(parent, tag, attrs) {
      document.documentElement.setAttribute('data-test-injected', 'yes');
      const element = document.createElement(tag); Object.assign(element, attrs); parent.append(element); return element;
    }
    function GM_download(options) {
      document.documentElement.setAttribute('data-test-download', JSON.stringify({ url: options.url, name: options.name, saveAs: options.saveAs }));
      queueMicrotask(() => options.onload());
    }
    function GM_xmlhttpRequest(options) {
      if (!options.anonymous) throw new Error('Track request included credentials');
      queueMicrotask(() => {
        const data = testTracks[options.url];
        if (!data) { options.onerror(); return; }
        options.onload({ status: 200, finalUrl: options.url, response: Uint8Array.from(atob(data), c => c.charCodeAt(0)).buffer });
      });
      return { abort() {} };
    }
  `;
  try {
    await context.route('https://scontent.cdninstagram.com/**', (route) =>
      route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"/>',
      }),
    );
    await context.route('https://www.instagram.com/**', (route) => {
      const pathname = new URL(route.request().url()).pathname;
      const photo = pathname.includes('PHOTO');
      const dash = pathname.includes('DASH');
      const album = pathname.includes('ALBUM');
      const story = pathname.startsWith('/stories/');
      const code = pathname.split('/')[2];
      const image = {
        pk: '112',
        media_type: 1,
        image_versions2: { candidates: [{ url: cdn('photo.jpg'), width: 1080, height: 1080 }] },
      };
      const clip = {
        pk: '113',
        media_type: 2,
        video_versions: [{ url: cdn('clip.mp4'), width: 1280, height: 720 }],
      };
      const data = {
        pk: story ? '111' : '114',
        code: story ? '' : code,
        ...(album
          ? { carousel_media: [image, clip] }
          : photo
            ? image
            : dash
              ? { media_type: 2, has_audio: true, video_dash_manifest: manifest }
              : clip),
      };
      const audio = pathname.includes('/saved/audio');
      if (story) data.pk = '111';
      const body = audio
        ? `<h2>Audio</h2><div class="row" style="display:flex;align-items:center;width:700px;height:60px;justify-content:space-between"><span>Saved track<br>Artist · 1:29</span><button class="play"><svg aria-label="Play" width="12" height="12"><path d="M1 1L11 6L1 11Z"/></svg></button></div><script>window.starts=0;document.querySelector('.play').onclick=()=>{const svg=document.querySelector('.play svg');svg.setAttribute('aria-label','Pause');starts++;setTimeout(()=>svg.setAttribute('aria-label','Play'),350);};</script>`
        : `<article>${photo ? `<img class="media" src="${cdn('photo.jpg')}">` : '<video class="media" src="blob:https://www.instagram.com/player"></video>'}<div><header><img alt="Profile picture" src="${cdn('avatar.jpg')}"><a href="/alice/" style="flex:1">alice</a>${story ? '<button aria-label="Mute">Mute</button>' : '<button>Follow</button>'}<button aria-label="More options">More</button></header></div></article>`;
      return route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html><head><style>body{margin:40px 150px;background:#0c1014;color:white;font:14px Arial}article{display:flex;width:850px}.media{width:500px;height:600px;background:#25292e}header{display:flex;align-items:center;gap:12px;height:60px;width:350px}header img{width:32px;height:32px;border-radius:50%}button,a{color:inherit;background:none;border:0;padding:6px}</style><script type="application/json">${JSON.stringify(data)}</script></head><body>${body}</body></html>`,
      });
    });
    const page = context.pages()[0];
    const session = await context.newCDPSession(page);
    const errors = [];
    session.on('Runtime.exceptionThrown', (event) =>
      errors.push(event.exceptionDetails.exception?.description || event.exceptionDetails.text),
    );
    await session.send('Runtime.enable');
    await session.send('Page.enable');
    session.on('Runtime.consoleAPICalled', (event) => {
      if (event.type === 'error')
        console.error(
          'Userscript console:',
          event.args.map((arg) => arg.value || arg.description).join(' '),
        );
    });
    await session.send('Page.addScriptToEvaluateOnNewDocument', {
      source: grants + '\n' + bundle,
      worldName: 'UserscriptFixture',
    });
    const ui = page.locator('#instaaudio-tools');
    const open = async (code) => {
      await page.goto(`https://www.instagram.com/p/${code}/`);
      try {
        await ui.waitFor({ state: 'attached', timeout: 5000 });
      } catch {
        const { frameTree } = await session.send('Page.getFrameTree');
        const { executionContextId } = await session.send('Page.createIsolatedWorld', {
          frameId: frameTree.frame.id,
          worldName: 'UserscriptFixture',
        });
        const state = await session.send('Runtime.evaluate', {
          contextId: executionContextId,
          expression:
            'JSON.stringify({origin:location.origin,top:window.top===window.self,grant:typeof GM_addElement,root:!!document.documentElement})',
        });
        throw new Error(
          `Userscript did not mount: ${JSON.stringify({ errors, state: state.result.value, injected: await page.locator('html').getAttribute('data-test-injected') })}`,
        );
      }
      await page.getByRole('button', { name: 'Download media', exact: true }).click();
      await ui.locator('#instaaudio-quality').waitFor();
    };
    await open('DIRECT');
    await ui.getByRole('heading', { name: 'Download video', exact: true }).waitFor();
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-test-download'));
    assert.equal(
      JSON.parse(await page.locator('html').getAttribute('data-test-download')).url,
      cdn('clip.mp4'),
    );
    assert.equal(await page.evaluate(() => window.InstaAudioRuntime), undefined);
    await page.keyboard.press('Escape');
    await ui.locator('dialog').waitFor({ state: 'hidden' });
    await page.locator('header img').click({ modifiers: ['Alt'] });
    await ui.getByRole('heading', { name: 'Profile photo', exact: true }).waitFor();
    await ui.locator('summary').filter({ hasText: 'Photo quality' }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.match(await ui.locator('.quality-details').first().innerText(), /640/);
    await open('PHOTO');
    await ui.getByRole('heading', { name: 'Download photo', exact: true }).waitFor();
    await open('ALBUM');
    assert.equal(await ui.getByRole('tab').count(), 2);
    await ui.getByRole('button', { name: 'Download all (2)' }).click();
    await page.waitForFunction(() =>
      document
        .querySelector('#instaaudio-tools')
        .shadowRoot.querySelector('.status')
        .textContent.includes('2 downloads started'),
    );
    await open('DASH');
    const file = page.waitForEvent('download');
    await ui.getByRole('button', { name: 'Download', exact: true }).click();
    const download = await file;
    const output = path.join(profile, 'assembled.mp4');
    await download.saveAs(output);
    const decoded = spawnSync(encoder, ['-hide_banner', '-i', output, '-f', 'null', '-'], {
      encoding: 'utf8',
    });
    assert.equal(decoded.status, 0, decoded.stderr);
    assert.match(decoded.stderr, /Video: h264/);
    assert.match(decoded.stderr, /Audio: aac/);
    await page.goto('https://www.instagram.com/stories/alice/111/');
    await page.getByRole('button', { name: 'Download story', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    await page.goto('https://www.instagram.com/stories/PHOTO/111/');
    await page.getByRole('button', { name: 'Download story', exact: true }).click();
    await ui.locator('#instaaudio-quality').waitFor();
    assert.match(await ui.locator('.quality-details').first().innerText(), /JPG/);
    await page.goto('https://www.instagram.com/alice/saved/audio/');
    await page.locator('.instaaudio-repeat').click();
    await page.waitForFunction(() => starts >= 3);
    assert.deepEqual(errors, []);
    console.log(
      'PASS: generated userscript in an isolated world; page bridge; private runtime; video/photo/album/story UI; profile preview; manager downloads; real MP4 assembly and save; audio repeat.',
    );
  } finally {
    await context.close();
    if (
      path.dirname(profile) === os.tmpdir() &&
      path.basename(profile).startsWith('instaaudio-userscript-')
    )
      fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
