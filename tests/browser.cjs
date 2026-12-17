const { browserOptions } = require('./helpers/browser.cjs');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'instaaudio-check-'));
  const context = await chromium.launchPersistentContext(
    profile,
    browserOptions({ width: 1400, height: 900 }),
  );
  try {
    await context.route('https://www.instagram.com/**', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html lang="en"><head><title>Audio fixture</title>
      <style>body{background:#0c1014;color:#f5f5f5;font:14px Arial;margin:80px 180px}.row{height:60px;width:900px;display:flex;align-items:center;justify-content:space-between}.play{background:transparent;color:white;border:0;padding:10px;cursor:pointer}</style>
      </head><body><h2>Audio</h2><div id="list"></div><script>
      window.starts=[0,0,0]; window.timers=[];
      window.addRow = (index) => {
        const row=document.createElement('div'); row.className='row'; row.dataset.index=index;
        row.innerHTML='<span>Saved sound '+(index+1)+'<br><span style="color:#a8a8a8">Artist · 1:29</span></span><button class="play"><svg aria-label="Play" width="12" height="12"><path fill="currentColor" d="M2 1 L11 6 L2 11Z"/></svg></button>';
        const control=row.querySelector('button');
        control.onclick=()=>{
          const icon=control.querySelector('svg');
          clearTimeout(timers[index]);
          if(icon.getAttribute('aria-label')==='Pause'){icon.setAttribute('aria-label','Play');return;}
          document.querySelectorAll('.play svg').forEach(el=>el.setAttribute('aria-label','Play'));
          timers.forEach(clearTimeout);
          starts[index]++;
          icon.setAttribute('aria-label','Pause');
          // App-controlled preview ends independently of an HTML media ended event.
          timers[index]=setTimeout(()=>icon.setAttribute('aria-label','Play'),650);
        };
        list.append(row);
      };
      addRow(0);addRow(1);
      </script></body></html>`,
      }),
    );
    const page = context.pages()[0];
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('https://www.instagram.com/example/saved/audio/');
    await page.waitForFunction(() => document.querySelectorAll('.instaaudio-repeat').length === 2);
    const first = page.locator('.row').nth(0);
    const second = page.locator('.row').nth(1);
    const repeat = first.locator('.instaaudio-repeat');
    await repeat.click();
    await page.waitForFunction(() => starts[0] >= 3);
    assert.equal(await repeat.getAttribute('aria-pressed'), 'true');
    const repeatBox = await repeat.boundingBox();
    const playBox = await first.locator('.play').boundingBox();
    assert.ok(repeatBox.x + repeatBox.width < playBox.x);
    assert.ok(Math.abs(repeatBox.y + 16 - playBox.y - playBox.height / 2) < 2);
    // Pause through the same button the user uses, and allow enough time for a loop.
    // Hold the fixture in its playing state so a 650ms preview ending at the
    // same instant as Playwright's click cannot turn Pause into a new Play.
    await page.evaluate(() => {
      timers.forEach(clearTimeout);
      document.querySelector('.row .play svg').setAttribute('aria-label', 'Pause');
    });
    await first.locator('.play').click();
    const pausedCount = await page.evaluate(() => starts[0]);
    await page.waitForTimeout(1300);
    assert.equal(await page.evaluate(() => starts[0]), pausedCount);
    await first.locator('.play').click();
    await page.waitForFunction((count) => starts[0] > count + 1, pausedCount);
    await second.locator('.instaaudio-repeat').click();
    await page.waitForFunction(() => starts[1] >= 2);
    assert.equal(await repeat.getAttribute('aria-pressed'), 'false');
    await second.locator('.instaaudio-repeat').click();
    const stoppedCount = await page.evaluate(() => starts[1]);
    await page.waitForTimeout(1300);
    assert.equal(await page.evaluate(() => starts[1]), stoppedCount);
    await page.evaluate(() => addRow(2));
    await page.waitForFunction(() => document.querySelectorAll('.instaaudio-repeat').length === 3);
    await page.screenshot({ path: path.join(os.tmpdir(), 'instaaudio-inline.png') });
    await page.evaluate(() => history.pushState({}, '', '/'));
    await page.waitForFunction(() => !document.querySelector('.instaaudio-repeat'));
    await page.evaluate(() => history.pushState({}, '', '/example/saved/audio/'));
    await page.waitForFunction(() => document.querySelectorAll('.instaaudio-repeat').length === 3);
    assert.deepEqual(errors, []);
    console.log(
      'PASS: Brave extension; per-row controls; app-controlled preview repeated 3 times; manual pause/resume; switching; disabling; lazy-loaded rows; SPA navigation.',
    );
  } finally {
    await context.close();
    if (
      path.dirname(profile) === os.tmpdir() &&
      path.basename(profile).startsWith('instaaudio-check-')
    )
      fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
