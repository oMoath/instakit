const base = require('../manifest.json');

function manifestFor(target) {
  const manifest = structuredClone(base);
  if (target === 'firefox') {
    delete manifest.minimum_chrome_version;
    manifest.background = { scripts: [base.background.service_worker] };
    manifest.browser_specific_settings = {
      gecko: {
        id: 'instagram-audio-media-tools@omoath',
        strict_min_version: '140.0',
        data_collection_permissions: { required: ['none'] },
      },
      gecko_android: { strict_min_version: '142.0' },
    };
  } else if (target !== 'chromium') throw new Error(`Unknown browser target: ${target}`);
  return manifest;
}

module.exports = { manifestFor };
