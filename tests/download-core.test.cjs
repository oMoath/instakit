const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({ URL });
vm.runInContext(
  fs.readFileSync(path.join(__dirname, '../src/shared/media-parser.js'), 'utf8'),
  context,
);
const Core = context.InstaAudioDownloadCore;
const url = (name) => `https://scontent.cdninstagram.com/${name}`;

test('shortcode conversion preserves full integer precision', () => {
  assert.equal(Core.shortcodeID('DEw5zA4pybv'), '3544587101035505391');
  assert.equal(Core.shortcodeID('../bad'), '');
});
test('mixed carousel keeps distinct slides, their IDs and all quality variants', () => {
  const post = Core.post({
    pk: '123',
    code: 'ALBUM',
    carousel_media: [
      {
        pk: '124',
        media_type: 1,
        image_versions2: { candidates: [{ url: url('photo.jpg'), width: 1080, height: 1080 }] },
      },
      {
        pk: '125',
        media_type: 2,
        video_versions: [
          { url: url('720.mp4'), width: 1280, height: 720 },
          { url: url('1080.mp4'), width: 1920, height: 1080 },
        ],
      },
    ],
  });
  assert.equal(post.items.length, 2);
  assert.equal(post.items[0].kind, 'image');
  assert.equal(post.items[1].kind, 'video');
  assert.equal(post.items[1].variants[0].url, url('1080.mp4'));
  assert.equal(post.items[1].code, 'ALBUM');
});
test('modern progressive video delivery and GraphQL sidecars are supported', () => {
  const post = Core.post({
    id: '42',
    shortcode: 'SIDE',
    edge_sidecar_to_children: {
      edges: [
        {
          node: {
            id: '43',
            is_video: true,
            videoDeliveryResponseFragment: {
              videoDeliveryResponseResult: {
                progressive_urls: [
                  {
                    progressive_url: url('new-video.mp4'),
                    metadata: { width: 1080, height: 1920 },
                  },
                ],
              },
            },
          },
        },
      ],
    },
  });
  assert.equal(post.items[0].variants[0].height, 1920);
  const nested = {
    media: {
      pk: '43',
      videoDeliveryResponseFragment: {
        videoDeliveryResponseResult: {
          progressive_urls: [{ progressive_url: url('new-video.mp4') }],
        },
      },
    },
  };
  assert.equal(Core.collect(nested).length, 1);
  assert.equal(Core.collect(nested)[0].id, '43');
});
test('exact association excludes unrelated media and rejects fake CDN hosts', () => {
  const post = Core.post({ id: '51', code: 'EXACT', video_url: url('exact.mp4') });
  assert.equal(Core.matches(post, { code: 'OTHER' }), false);
  assert.equal(Core.matches(post, { id: '51_100' }), true);
  assert.equal(Core.allowed('https://cdninstagram.com.evil.test/video.mp4'), false);
});

test('video metadata without file URLs stays video and requests hydration, never its JPG cover', () => {
  for (const hint of [
    { media_type: '2' },
    { __typename: 'GraphVideo' },
    { __typename: 'XDTGraphVideo' },
    { video_duration: 12 },
    { product_type: 'clips' },
  ]) {
    const posts = Core.collect({
      pk: '91',
      code: 'COVER',
      ...hint,
      image_versions2: { candidates: [{ url: url('cover.jpg'), width: 1080, height: 1080 }] },
    });
    assert.equal(posts.length, 1);
    assert.equal(posts[0].items[0].kind, 'video');
    assert.equal(posts[0].items[0].variants.length, 0);
    assert.equal(posts[0].incomplete, true);
  }
});
test('bounded traversal handles React-style cyclic objects without duplicating carousel children', () => {
  const root = {
    data: {
      pk: '123',
      code: 'ALBUM',
      carousel_media: [{ pk: '124', media_type: 1, display_url: url('photo.jpg') }],
    },
  };
  root.self = root;
  assert.equal(Core.collect(root).length, 1);
});
