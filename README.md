# Instagram Audio & Media Tools

Loop saved audio, download photos and videos, and preview profile pictures on Instagram.
Available for Chromium browsers, Firefox, or a userscript manager.

## Install

Choose the browser extension or the userscript. Use one installation at a time to keep a single
set of controls on Instagram.

### Userscript Tampermonkey or Violentmonkey

<!-- userscript-install:start -->

[![Install userscript](assets/install-userscript.svg)](https://raw.githubusercontent.com/oMoath/instakit/main/userscript/instagram-audio-media-tools.user.js)
<!-- userscript-install:end -->

1. Install [Tampermonkey](https://www.tampermonkey.net/) or
   [Violentmonkey](https://violentmonkey.github.io/get-it/) in your browser.
2. Click **Install userscript** above. Your manager opens its installation screen; choose **Install**.
3. Open or refresh Instagram. No terminal or build step is needed.

On Chromium browsers, enable the manager's **Allow User Scripts** setting if requested.
If clicking the button displays source code instead, use the file's **Raw** button. You can also
create a new script in your manager and paste the contents of
[`instagram-audio-media-tools.user.js`](userscript/instagram-audio-media-tools.user.js).

The userscript contains the UI, GSAP and MP4Box in one file. It supports saved audio loops,
post/story downloads, albums, profile previews and local audio/video assembly. Download prompts
and destination folders follow your browser and userscript manager settings. Assembled MP4 files
use a local browser download. See [troubleshooting](#troubleshooting).

### Browser extension

| Browser                                                                 | Package / installation                                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Chrome, Brave, Edge, Vivaldi, Opera and other Chromium desktop browsers | Chromium package, engine version 111 or later                                                                 |
| Firefox and compatible Firefox-based desktop browsers                   | Firefox package, version 140 or later                                                                         |
| Safari                                                                  | Native package is not provided; use a compatible userscript manager or a separately converted Apple extension |

These are compatibility targets, not a claim that every browser has been tested. Brave fixtures
exercise the Chromium build. Firefox has API-level tests and Mozilla manifest/package validation;
a live Firefox/Instagram session has not been tested. Mobile layouts and browser-specific
extension restrictions are not covered. Safari requires a compatible userscript manager; a native Safari package is not included.

#### Chromium

1. Download or clone the project.
2. Open your browser's extensions page and enable **Developer mode**:
   `chrome://extensions`, `brave://extensions`, `edge://extensions`, `vivaldi://extensions`,
   or `opera://extensions`.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh your Instagram tabs.

For updates, choose **Reload** on the extension card, then refresh Instagram.
The extension runs directly from source; Node.js is only needed for development.

#### Firefox

The root manifest is for Chromium. Build the Firefox package with `npm ci` and `npm run package`,
or use a Firefox package supplied by the maintainer.

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on**.
3. Select `dist/instagram-audio-media-tools-1.0.0/firefox/manifest.json`.
4. Grant access to Instagram if Firefox requests it, then refresh Instagram.

Temporary add-ons are removed when Firefox restarts. Persistent installation requires a Mozilla-signed
release; the generated folder is not signed or published automatically.

## Use

| Feature                | Where to find it                                                           |
| ---------------------- | -------------------------------------------------------------------------- |
| Saved audio loop       | Repeat button beside each track's Play button in Saved Audio               |
| Post downloads         | Download icon beside Follow or More in the post header                     |
| Reels                  | Download icon in the native action rail                                    |
| Stories and highlights | Download icon beside the playback controls                                 |
| Mixed albums           | Photo and video tabs, plus **Download all**                                |
| Profile photo preview  | Small expand button on the avatar, or **Alt + click** on a profile picture |
| Playback speed         | **Playback speed** in the video's download dialog                          |
| Clean links            | **Copy link** in the download dialog                                       |

The interface is in English and follows Instagram's light or dark theme. Buttons stay beside
the media they control. **Escape**, the close button, or a click outside dismisses a dialog.
Quality and speed controls work with the keyboard. Reduced motion follows your system setting.

Quality choices show the versions Instagram provides, sorted by resolution. Profile previews
measure the actual image dimensions before selecting the largest available version. Video
covers remain separate from video downloads, including when the player is paused or not loaded.

Individual downloads open the browser's Save dialog. **Download all** saves the best available
version of each album item into an `Instagram` folder in your downloads directory. Check the
browser's downloads list to confirm completion.

## Limits

- Requires access to the post or story in your current Instagram session.
- Handles the selected story or highlight item; it does not export an account's entire story history.
- Quality depends on the source. There is no upscaling, transcoding, or guaranteed 1080p/4K version.
- Separate MP4 video and audio tracks are joined locally without re-encoding. Other streaming
  formats may be unavailable. DRM is not supported.
- Local assembly accepts up to **300 MB per track**. Choose a smaller version if necessary.
- Instagram can change its page structure, expire media links, or deny requests. The extension
  stops on authentication errors and rate limits rather than retrying automatically.
- Audio loop and playback speed choices reset when the page refreshes.

## Development

Requires Node.js 22 or later. Install Brave for the browser tests.

```sh
npm ci
npm test
npm run check
npm run test:browser
```

`npm run build:userscript` regenerates the installable userscript from the shared source.
`npm run package` creates an unpacked release in `dist/`, containing the runtime files,
documentation and licenses. It does not include development dependencies or tests.

### Source layout

```text
src/background.js      Download validation and browser downloads
src/content/           Controls, dialogs, styles and image quality checks
src/page/              Audio hooks, media cache and post resolution
src/shared/            Shared media metadata parser
src/muxer/             Local MP4 audio/video assembly
src/userscript/        Userscript manager adapter
userscript/            Generated installable userscript
vendor/                Bundled libraries and licenses
assets/                README installation button
scripts/               Builds, validation and packaging
tests/                 Unit tests and browser fixtures
```

The extension loads directly from source in the order declared by its manifest.
The userscript bundles the shared source and libraries; edit `src/`, then rebuild it.
Set the repository and branch in `userscript.config.json` to generate its install and update URLs.

Browser tests use temporary Brave profiles and local Instagram/CDN fixtures. They cover audio
repeat, both post layouts, rerenders, stories, albums, image ranking, accessibility and local
MP4 assembly. The assembled H.264/AAC output is decoded to check both tracks. These fixtures
do not use your Instagram account or replace a manual check on the live site.
`npm run test:userscript` runs the userscript fixtures separately. Set `BROWSER_PATH` or
`BRAVE_PATH` if your browser is installed elsewhere; `BROWSER_PATH` takes precedence.
These Chromium fixtures do not run Firefox.

Use `npm run format` to format project files. Vendor and generated userscript files are excluded.
`npm run check` checks syntax, manifest paths, versions, licenses, formatting and generated output.

### Building a release

1. Update `manifest.json` and `package.json`, then run `npm install --package-lock-only`.
2. Run `npm run build:userscript`, `npm test`, `npm run check` and `npm run test:browser`.
3. Run `npm run package`, then `npm run lint:firefox` to validate the Firefox package.
4. Test the generated package in your browser and publish the source and generated userscript.

Packaging replaces only the current version's generated directory. Releases contain separate
`chromium/` and `firefox/` runtime folders. Builds do not upload or publish anything.
Userscript updates use the configured repository's raw file URLs and require a version bump.

## Privacy and permissions

The project runs on Instagram without analytics, account storage or an external downloader.

| Permission                     | Purpose                                 |
| ------------------------------ | --------------------------------------- |
| `downloads`                    | Save selected files through the browser |
| `https://*.cdninstagram.com/*` | Fetch media tracks for local assembly   |
| `https://*.fbcdn.net/*`        | Fetch media tracks for local assembly   |

Page scripts keep bounded, in-memory caches of media URLs, IDs and dimensions. Clicking Download
may request metadata for the selected post from Instagram using the current session. Session
tokens stay in the page context; they are not stored, logged or sent to another service.
CDN requests for MP4 assembly omit credentials. Profile quality checks load candidate images
to measure their actual dimensions. Cached measurements clear when the tab closes or refreshes.

The extension exposes its assembly iframe and bundled MP4Box modules to Instagram for local
processing. The userscript uses `GM_download` for direct files and `GM_xmlhttpRequest` for anonymous
CDN requests; its privileged runtime stays private to its execution scope. Its manager handles
installation, update checks and download permissions. Assembled files use temporary local Blob URLs.

## Troubleshooting

| Problem                                 | What to check                                                                      |
| --------------------------------------- | ---------------------------------------------------------------------------------- |
| Install button opens source code        | Open **Raw**, or import the file into your userscript manager                      |
| Controls are missing                    | Enable site access, refresh Instagram and use only one installation                |
| Direct downloads are blocked            | Enable manager downloads and allow `mp4`, `jpg`, `png`, `webp` or `avif`           |
| Album downloads are blocked             | Allow multiple automatic downloads for Instagram                                   |
| A video has no downloadable version     | Open the post directly and retry; some stream formats are unsupported              |
| Firefox add-on disappears after restart | Temporary add-ons require reloading; persistent installation needs Mozilla signing |

Tampermonkey and Violentmonkey are the userscript targets. Other managers need `GM_addElement`,
`GM_download` and `GM_xmlhttpRequest`; Greasemonkey compatibility is not claimed.
Safari, iOS and Android layouts have not been tested. Firefox Android has a manifest API baseline
of version 142, which does not establish support for its mobile layout.

## Credits and license

Copyright © 2026 [oMoath](https://github.com/oMoath). Original project code is released under
the [MIT license](LICENSE).

- Media lookup and MP4 assembly draw on [hoaianle/Instagram-Downloader](https://github.com/hoaianle/Instagram-Downloader).
- GSAP and MP4Box are bundled locally under their respective licenses.

Third-party notices and retained licenses are listed in [vendor/NOTICE.txt](vendor/NOTICE.txt).
This project is independent of Instagram and Meta.
