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
  for (const stylesheet of ['style', 'style-preset', 'platform', 'landing', 'lopix']) {
    const css = readFileSync(new URL(`assets/css/${stylesheet}.css`, dist), 'utf8');
    assert.doesNotMatch(css, /sourceMappingURL=data:/i);
  }
  for (const vendor of ['js/plugins/bootstrap.min.js', 'js/plugins/popper.min.js',
    'js/plugins/feather.min.js', 'css/plugins/bootstrap.min.css']) {
    assert.doesNotMatch(readFileSync(new URL(`assets/${vendor}`, dist), 'utf8'), /sourceMappingURL=/);
  }
  const home = readFileSync(new URL('index.html', dist), 'utf8');
  assert.match(home, /<h1[^>]*>AI Agent Üretim Platformu<\/h1>/);
  for (const module of ['demo-content', 'content-schema', 'content-store', 'render']) {
    assert.ok(existsSync(new URL(`assets/js/tbl303/${module}.mjs`, dist)));
  }
});

test('seed navigation and images are available in the build', () => {
  const { site, services, projects } = createDemoContent();
  for (const { path } of [...site.header.links, ...site.footer.links]) {
    assert.ok(existsSync(new URL(path, dist)), path);
  }
  const images = [...services, ...projects].flatMap(item => item.images);
  for (const { path } of images) assert.ok(existsSync(new URL(path, dist)), path);
  for (const { video } of projects) {
    if (video) assert.ok(existsSync(new URL(video.path, dist)), video.path);
  }
  assert.equal(existsSync(new URL('temp/', dist)), false);
});

test('BTWIN.0 keeps a static catalog cover and a separate GIF in the project gallery', () => {
  const { projects } = createDemoContent();
  const { images } = projects.find(project => project.slug === 'btwin-0');
  assert.match(images[0].path, /cover\.webp$/);
  const animation = images.find(image => image.path.endsWith('.gif'));
  assert.ok(animation);
  const gif = readFileSync(new URL(animation.path, dist));
  assert.equal(gif.subarray(0, 6).toString('ascii'), 'GIF89a');
  assert.deepEqual([gif.readUInt16LE(6), gif.readUInt16LE(8)], [240, 356]);
  assert.ok(gif.includes('NETSCAPE2.0'));
});

test('admin forms are built on their own routes and share reset controls', () => {
  for (const route of admin) {
    const html = readFileSync(new URL(`${route}/index.html`, dist), 'utf8');
    const management = ['admin/hizmetler', 'admin/projeler', 'admin/birimler', 'admin/duyurular'].includes(route);
    const pages = ['admin/hakkimizda', 'admin/anasayfa', 'admin/site'].includes(route);
    assert.equal(html.includes('data-catalog-form'), management, route);
    assert.equal(html.includes('admin-content.mjs'), management, route);
    assert.equal(html.includes('data-page-editor'), pages, route);
    assert.equal(html.includes('admin-pages.mjs'), pages, route);
    assert.match(html, /Paylaşılan sunucu kaydı oluşmaz/);
    assert.match(html, /data-catalog-reset/);
  }
  assert.ok(existsSync(new URL('assets/js/tbl303/catalog-content.mjs', dist)));
});

test('announcement archive link and published attachments are available in the build', () => {
  const home = readFileSync(new URL('index.html', dist), 'utf8');
  assert.match(home, /href="[^"]*ziyaretci\/duyurular\/index\.html">Daha Fazla<\/a>/);
  assert.match(home, /data-home-announcements/);
  assert.ok(existsSync(new URL('assets/js/tbl303/announcements.mjs', dist)));
  for (const { attachment } of createDemoContent().announcements) {
    if (!attachment?.path) continue;
    assert.ok(readFileSync(new URL(attachment.path, dist)).length > 0);
  }
});

test('ApexCharts is loaded only on chart routes and the series editor is admin-only', () => {
  for (const route of [...visitor, ...admin]) {
    const html = readFileSync(new URL(route ? route + '/index.html' : 'index.html', dist), 'utf8');
    const chart = ['admin', 'dashboard', 'admin/istatistikler', 'ziyaretci/istatistikler'].includes(route);
    assert.equal(html.includes('apexcharts.min.js'), chart, route);
    assert.equal(html.includes('data-statistics aria-label='), chart, route);
    assert.equal(html.includes('data-statistics-form'), route === 'admin/istatistikler', route);
  }
});

test('corporate menu destinations and unit details resolve from the build', () => {
  const { site, units } = createDemoContent();
  for (const label of ['Hakkımızda', 'Misyon-Vizyon', 'Birimlerimiz', 'İletişim']) {
    const link = site.header.links.find(entry => entry.label === label);
    assert.ok(link && existsSync(new URL(link.path, dist)), label);
  }
  assert.equal(site.header.links.find(entry => entry.label === 'Birimlerimiz').collection, 'units');
  for (const unit of units) {
    assert.ok(existsSync(new URL(`ziyaretci/birimler/detay/index.html?slug=${unit.slug}`, dist)));
  }
  assert.ok(existsSync(new URL('assets/js/tbl303/feedback.mjs', dist)));
});

test('home build contains the Bootstrap carousel shell and resolves ordered featured records', () => {
  const { home, services, projects } = createDemoContent();
  const html = readFileSync(new URL('index.html', dist), 'utf8');
  assert.match(html, /class="card carousel slide [^"]+" id="home-services-slider"/);
  assert.match(html, /assets\/js\/plugins\/bootstrap\.min\.js/);
  assert.match(html, /data-bs-target="#home-services-slider" data-bs-slide="prev"/);
  assert.match(html, /data-bs-target="#home-services-slider" data-bs-slide="next"/);
  assert.match(html, /class="carousel-indicators"/);
  assert.match(html, /data-carousel-play/);

  const featured = home.slides.map(id => services.find(service => service.id === id));
  assert.equal(featured[0].title, 'AI Agent ve LLM Sistemleri');
  assert.deepEqual(featured.map(service => service.slug), [
    'ai-agent-sistemleri', 'llm-ve-ai-uygulamalari', 'otomasyon-ve-veri-isleme'
  ]);
  for (const [collection, items] of [
    ['hizmetler', featured],
    ['projeler', home.featuredProjects.map(id => projects.find(project => project.id === id))]
  ]) {
    for (const item of items) {
      const detail = new URL(`ziyaretci/${collection}/detay/index.html?slug=${item.slug}`, dist);
      assert.ok(existsSync(detail), detail.href);
      assert.ok(item.description.length && item.images[0].alt.length);
      assert.ok(existsSync(new URL(item.images[0].path, dist)));
    }
  }
});

test('v2 design system ships self-hosted fonts, scoped motion and section hooks without a motion library', () => {
  const css = readFileSync(new URL('assets/css/lopix.css', dist), 'utf8');
  const home = readFileSync(new URL('index.html', dist), 'utf8');
  for (const font of ['gabarito-latin', 'gabarito-latin-ext', 'onest-latin', 'onest-latin-ext']) {
    assert.ok(existsSync(new URL(`assets/fonts/lopix/${font}.woff2`, dist)), font);
  }
  assert.ok(existsSync(new URL('assets/fonts/lopix/OFL-Gabarito.txt', dist)) && existsSync(new URL('assets/fonts/lopix/OFL-Onest.txt', dist)));
  assert.doesNotMatch(css, /fonts\.googleapis|fonts\.gstatic|@import\s+url\(\s*['"]?https?:/);
  assert.match(css, /8bsite\/design-studio-website-template/);
  // Scroll scenes are gated by the head script, so content is never hidden without support or JS.
  assert.match(home, /data-lx-live/);
  assert.doesNotMatch(css, /^\s*\.lx [^{]*\{[^}]*animation-timeline/m);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(home, /gsap|lenis|ScrollTrigger/i);
  for (const hook of ['data-home-projects', 'data-home-services', 'data-lx-ecosystem', 'data-lx-counts', 'data-lx-journal-frame', 'data-site-contact']) {
    assert.ok(home.includes(hook), hook);
  }
  assert.equal((home.match(/class="lx-step"/g) || []).length, 4);
  for (const route of admin) {
    const html = readFileSync(new URL(`${route}/index.html`, dist), 'utf8');
    assert.match(html, /assets\/css\/lopix\.css/, route);
  }
  // The shared footer loads the motion layer everywhere; it must stand down on admin pages.
  const motion = readFileSync(new URL('assets/js/tbl303/lopix-motion.mjs', dist), 'utf8');
  assert.match(motion, /const visitor = body\.dataset\.audience === 'visitor';/);
  assert.match(motion, /if \(!visitor\) root\.removeAttribute\('data-lx-live'\);/);
});

test('service illustrations replace only the default service images', () => {
  const source = readFileSync(new URL('../src/assets/js/tbl303/service-visuals.mjs', import.meta.url), 'utf8');
  const seed = createDemoContent();
  for (const service of seed.services) assert.ok(source.includes(`'${service.images[0].path}'`), service.slug);
  assert.match(source, /pauseAnimations/);
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(source, /https?:\/\/(?!www\.w3\.org)/);
});

test('page transitions are visitor-only and respect reduced motion', () => {
  const landing = readFileSync(new URL('assets/css/landing.css', dist), 'utf8');
  assert.match(landing, /@media \(prefers-reduced-motion: ?no-preference\)\s*\{\s*@view-transition\s*\{\s*navigation: ?auto/);
  for (const stylesheet of ['lopix', 'platform', 'style']) {
    assert.doesNotMatch(readFileSync(new URL(`assets/css/${stylesheet}.css`, dist), 'utf8'), /@view-transition/, stylesheet);
  }
  for (const route of admin) {
    assert.doesNotMatch(readFileSync(new URL(`${route}/index.html`, dist), 'utf8'), /landing\.css/, route);
  }
});
