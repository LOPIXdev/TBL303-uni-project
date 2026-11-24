import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createDemoContent } from '../src/assets/js/tbl303/demo-content.mjs';

const dist = new URL('../dist/', import.meta.url);
const visitor = [
  '', 'ziyaretci/hizmetler', 'ziyaretci/hizmetler/detay', 'ziyaretci/projeler', 'ziyaretci/projeler/detay',
  'ziyaretci/birimler', 'ziyaretci/birimler/detay', 'ziyaretci/duyurular', 'ziyaretci/duyurular/detay',
  'ziyaretci/hakkimizda', 'ziyaretci/misyon-vizyon', 'ziyaretci/iletisim', 'ziyaretci/istatistikler'
];
const admin = [
  'admin', 'admin/site', 'admin/anasayfa', 'admin/hizmetler', 'admin/projeler', 'admin/birimler',
  'admin/duyurular', 'admin/hakkimizda', 'admin/istatistikler', 'dashboard'
];

test('all generated routes have Turkish shells and working relative paths', () => {
  for (const [audience, routes] of Object.entries({ visitor, admin })) {
    for (const route of routes) {
      const url = new URL(route ? `${route}/index.html` : 'index.html', dist);
      const html = readFileSync(url, 'utf8');
      assert.match(html, /<html lang="tr">/);
      assert.ok(html.includes(`data-audience="${audience}"`), route);
      assert.doesNotMatch(html, /@@\w|fomo\.codedthemes\.com|browser-sync-client|purchase now|upgrade to pro|\bajan\w*/i);
      assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
      assert.match(html, /assets\/css\/platform\.css/);
      assert.match(html, /class="platform-footer"/);
      if (audience === 'visitor') assert.match(html, /aria-controls="platform-navigation"/);
      assert.match(html, /type="module" src="[^"]+render\.mjs"/);
      for (const [, path] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
        const target = new URL(path, url);
        assert.ok(target.href.startsWith(dist.href) && existsSync(target), `${route}: ${path}`);
        const mounted = new URL('https://example.invalid/ders/tbl303/');
        const mountedPage = new URL(route ? `${route}/index.html` : 'index.html', mounted);
        assert.ok(new URL(path, mountedPage).href.startsWith(mounted.href), `${route}: ${path} escapes the site root`);
      }
    }
  }
  assert.equal(existsSync(new URL('_partials/', dist)), false);
  const home = readFileSync(new URL('index.html', dist), 'utf8');
  assert.match(home, /<h1[^>]*>AI Agent Üretim Platformu<\/h1>/);
  for (const module of ['demo-content', 'content-schema', 'content-store', 'render']) {
    assert.ok(existsSync(new URL(`assets/js/tbl303/${module}.mjs`, dist)));
  }
});

test('seed navigation and images are available in the build', () => {
  const { site, home, services, projects } = createDemoContent();
  for (const { path } of [...site.header.links, ...site.footer.links]) {
    assert.ok(existsSync(new URL(path, dist)), path);
  }
  const images = [
    ...home.slides.map(slide => slide.image),
    ...[...services, ...projects].flatMap(item => item.images)
  ];
  for (const { path } of images) assert.ok(existsSync(new URL(path, dist)), path);
});
