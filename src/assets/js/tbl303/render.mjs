import { isAnnouncementAsset, isHttpsUrl, isImagePath, isRoutePath, isSlug } from './content-schema.mjs';
import { createContentStore } from './content-store.mjs';
import { announcementSummary, newestAnnouncements } from './announcements.mjs';

const siteRoot = new URL('../../../', import.meta.url);
const content = createContentStore().read();
const outlet = document.querySelector('[data-page-content]');
const detailRoutes = {
  services: 'ziyaretci/hizmetler/detay/index.html',
  projects: 'ziyaretci/projeler/detay/index.html',
  units: 'ziyaretci/birimler/detay/index.html',
  announcements: 'ziyaretci/duyurular/detay/index.html'
};
const detailCollections = {
  serviceDetail: 'services', projectDetail: 'projects',
  unitDetail: 'units', announcementDetail: 'announcements'
};
const contactLabels = { address: 'Açık adres', phone: 'Telefon', email: 'E-posta' };
const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' });
const statusLabels = { planned: 'Planlandı', 'in-progress': 'Geliştirme aşamasında', completed: 'Tamamlandı' };
const catalogRoutes = {
  services: { path: 'ziyaretci/hizmetler/index.html', label: 'Hizmetlerimize dön', item: 'Hizmet' },
  projects: { path: 'ziyaretci/projeler/index.html', label: 'Projelere dön', item: 'Proje' }
};

function element(tag, value = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function routeLink(label, path, slug) {
  const link = element('a', label);
  if (!isRoutePath(path)) return link;

  const url = new URL(path, siteRoot);
  if (isSlug(slug)) url.searchParams.set('slug', slug);
  link.href = url.href;
  return link;
}

function renderContact(list) {
  for (const [key, label] of Object.entries(contactLabels)) {
    list.append(element('dt', label), element('dd', content.site.contact[key] ?? 'Demo · Bilgi eklenmedi'));
  }
}

function isCurrentLink(link) {
  const normalize = path => path.replace(/\/index\.html$/, '/');
  return normalize(link.pathname) === normalize(location.pathname) && link.search === location.search;
}

function markCurrent(link) {
  if (isCurrentLink(link)) link.setAttribute('aria-current', 'page');
  return link;
}

function renderHeader(nav) {
  const { page } = document.body.dataset;
  for (const { label, path, collection } of content.site.header.links) {
    const row = element('li', '', 'nav-item');
    const catalog = markCurrent(routeLink(label, path));
    catalog.className = 'nav-link';
    row.append(catalog);
    if (collection) {
      row.classList.add('dropdown', 'platform-nav-group');
      if (detailCollections[page] === collection) row.classList.add('platform-nav-parent');
      const toggle = element('button', '', 'nav-link dropdown-toggle dropdown-toggle-split');
      toggle.type = 'button';
      toggle.dataset.bsToggle = 'dropdown';
      toggle.setAttribute('aria-label', `${label} alt menüsü`);
      toggle.setAttribute('aria-expanded', 'false');
      const menu = element('ul', '', 'dropdown-menu');
      for (const item of content[collection]) {
        const entry = element('li');
        const link = markCurrent(routeLink(item.title, detailRoutes[collection], item.slug));
        link.className = 'dropdown-item';
        entry.append(link);
        menu.append(entry);
      }
      row.append(toggle, menu);
    }
    nav.append(row);
  }
}

function renderSharedLayout() {
  const { site } = content;
  for (const node of document.querySelectorAll('[data-site-wordmark]')) node.textContent = site.wordmark;
  for (const link of document.querySelectorAll('[data-brand-link]')) {
    link.setAttribute('aria-label', `${site.wordmark} · ${site.brand}`);
  }
  const nav = document.querySelector('[data-site-links="header"]');
  if (nav) renderHeader(nav);

  document.querySelector('[data-site-footer]').textContent = site.footer.text;
  document.querySelector('[data-footer-introduction]').textContent = site.footer.introduction;
  document.querySelector('[data-site-designer]').textContent = site.footer.designer ?? 'Demo · Bilgi eklenmedi';
  document.querySelector('[data-site-links="footer"]').append(...site.footer.links.map(({ label, path }) => routeLink(label, path)));

  for (const list of document.querySelectorAll('[data-site-contact]')) renderContact(list);
  const social = document.querySelector('[data-site-social]');
  for (const { label, url } of site.footer.social) {
    if (!isHttpsUrl(url)) continue;
    const item = element('li');
    const link = element('a', label);
    link.href = url;
    item.append(link);
    social.append(item);
  }
  if (!social.children.length) social.append(element('li', 'Demo · Hesap eklenmedi'));
}

function renderHomeCarousel(services) {
  const root = document.querySelector('#home-services-slider');
  if (services.length === 0) {
    root.hidden = true;
    return;
  }

  const inner = root.querySelector('.carousel-inner');
  const indicators = root.querySelector('.carousel-indicators');
  const controls = root.querySelector('[data-carousel-controls]');
  const play = root.querySelector('[data-carousel-play]');
  const status = root.querySelector('[data-carousel-status]');
  const slides = services.map((service, index) => {
    const slide = element('div', '', 'carousel-item');
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slayt');
    slide.setAttribute('aria-label', `${index + 1} / ${services.length}`);
    slide.inert = index !== 0;

    const link = routeLink('', detailRoutes.services, service.slug);
    link.className = 'platform-slide-link';
    const copy = element('div', '', 'platform-slide-copy');
    copy.append(
      element('h3', service.title, 'platform-slide-title'),
      element('p', service.description, 'platform-slide-description'),
      element('span', 'Hizmet detayını incele', 'platform-slide-action')
    );
    const image = service.images[0] && catalogImage(service.images[0]);
    if (image) {
      image.classList.add('platform-slide-image');
      image.width = 640;
      image.height = 360;
      link.append(image);
    }
    link.append(copy);
    slide.append(link);

    const indicator = element('button');
    indicator.type = 'button';
    indicator.dataset.bsTarget = '#home-services-slider';
    indicator.dataset.bsSlideTo = String(index);
    indicator.setAttribute('aria-label', `${index + 1}. slayt, ${service.title}`);
    if (index === 0) {
      slide.classList.add('active');
      indicator.classList.add('active');
      indicator.setAttribute('aria-current', 'true');
    }
    indicators.append(indicator);
    inner.append(slide);
    return slide;
  });

  if (slides.length < 2) return;
  const carousel = new window.bootstrap.Carousel(root, {
    interval: 5200, ride: false, pause: false, keyboard: true, touch: true
  });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playOverride = null;
  let hovering = false;
  const shouldPlay = () => playOverride ?? !reducedMotion.matches;

  function syncPlayback() {
    const playing = shouldPlay();
    const cycling = playing && !hovering;
    play.textContent = playing ? 'Durdur' : 'Oynat';
    play.setAttribute('aria-label', playing
      ? 'Durdur, otomatik slayt geçişi' : 'Oynat, otomatik slayt geçişi');
    status.setAttribute('aria-live', cycling ? 'off' : 'polite');
    if (cycling) carousel.cycle();
    else carousel.pause();
  }

  play.addEventListener('click', () => {
    playOverride = !shouldPlay();
    if (playOverride) hovering = false;
    syncPlayback();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && playOverride) playOverride = null;
    syncPlayback();
  });
  root.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      hovering = true;
      syncPlayback();
    }
  });
  root.addEventListener('pointerleave', () => {
    if (hovering) {
      hovering = false;
      syncPlayback();
    }
  });
  root.addEventListener('focusin', event => {
    if (event.target !== play && shouldPlay()) {
      playOverride = false;
      syncPlayback();
    }
  });
  root.addEventListener('slide.bs.carousel', event => {
    const leaving = slides[event.from];
    if (leaving.contains(document.activeElement)) {
      controls.querySelector('[data-bs-slide="next"]').focus({ preventScroll: true });
    }
    leaving.inert = true;
  });
  root.addEventListener('slid.bs.carousel', event => {
    event.relatedTarget.inert = false;
    status.textContent = `${event.to + 1} / ${slides.length} · ${services[event.to].title}`;
  });
  play.hidden = false;
  controls.hidden = false;
  syncPlayback();
}

function renderHome() {
  const { home } = content;
  document.querySelector('[data-home-title]').textContent = home.title;
  document.querySelector('[data-home-introduction]').textContent = home.introduction;
  document.querySelector('[data-home-about]').textContent = content.about.description;

  const services = home.slides.map(id => content.services.find(service => service.id === id));
  renderHomeCarousel(services);
  const serviceGrid = document.querySelector('[data-home-services]');
  for (const service of services) {
    const column = element('div', '', 'col');
    const card = element('article', '', 'card platform-catalog-card h-100 mb-0');
    const body = element('div', '', 'card-body');
    const title = element('h3', '', 'h5 mb-3');
    title.append(routeLink(service.title, detailRoutes.services, service.slug));
    body.append(title, service.features.length
      ? detailList(service.features.slice(0, 2))
      : element('p', service.description, 'mb-0'));
    card.append(body);
    column.append(card);
    serviceGrid.append(column);
  }
  serviceGrid.closest('section').hidden = services.length === 0;

  const projects = home.featuredProjects.map(id => content.projects.find(project => project.id === id));
  document.querySelector('[data-home-projects-section]').hidden = projects.length === 0;
  renderCatalogCards(document.querySelector('[data-home-projects]'), 'projects', projects, {
    heading: 'h3', describeImages: true
  });
  renderAnnouncements(document.querySelector('[data-home-announcements]'), 5);
}

function announcementDate(value) {
  const date = element('time', dateFormat.format(new Date(value)));
  date.dateTime = value;
  return date;
}

async function renderAnnouncementAttachment(container, attachment, signal) {
  if (!attachment) return;

  const row = element('div', '', 'platform-announcement-attachment');
  const status = element('p', 'Dosya yayımlanmadı.', 'mb-0');
  const size = new Intl.NumberFormat('tr-TR').format(attachment.sizeBytes);
  row.append(element('p', `Ek · ${attachment.name} · ${size} bayt`, 'fw-semibold mb-1'), status);
  container.append(row);

  if (!isAnnouncementAsset(attachment.path, attachment.mimeType)) return;

  const url = new URL(attachment.path, siteRoot);
  status.textContent = 'Dosya doğrulanıyor…';
  try {
    const response = await fetch(url, { method: 'HEAD', redirect: 'error', signal });
    const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (!signal?.aborted && response.ok && type === attachment.mimeType) {
      const download = element('a', 'Eki indir');
      download.href = url.href;
      download.download = attachment.name;
      status.replaceChildren(download);
      return;
    }
  } catch {
    // Yerel dosya erişilemiyorsa ek bilgisi görüntülenmeye devam eder.
  }
  if (!signal?.aborted) status.textContent = 'Dosya şu anda indirilemiyor.';
}

function renderAnnouncementBody(container, item, signal) {
  for (const paragraph of item.content.trim().split(/(?:\r?\n){2,}/)) {
    container.append(element('p', paragraph, 'platform-announcement-text'));
  }
  renderAnnouncementAttachment(container, item.attachment, signal);
}

function createAnnouncementModal(items) {
  const modal = element('div', '', 'modal fade platform-announcement-modal');
  modal.id = 'announcement-modal';
  modal.tabIndex = -1;
  modal.setAttribute('aria-labelledby', 'announcement-modal-title');
  modal.setAttribute('aria-hidden', 'true');
  const dialog = element('div', '', 'modal-dialog modal-dialog-scrollable modal-fullscreen-sm-down');
  const panel = element('div', '', 'modal-content');
  const header = element('div', '', 'modal-header');
  const title = element('h2', '', 'modal-title h5');
  title.id = 'announcement-modal-title';
  const closeIcon = element('button', '', 'btn-close');
  closeIcon.type = 'button';
  closeIcon.dataset.bsDismiss = 'modal';
  closeIcon.setAttribute('aria-label', 'Duyuruyu kapat');
  header.append(title, closeIcon);

  const body = element('div', '', 'modal-body');
  const footer = element('div', '', 'modal-footer');
  const close = element('button', 'Kapat', 'btn btn-primary');
  close.type = 'button';
  close.dataset.bsDismiss = 'modal';
  footer.append(close);
  panel.append(header, body, footer);
  dialog.append(panel);
  modal.append(dialog);
  document.body.append(modal);

  let request;
  modal.addEventListener('show.bs.modal', event => {
    const item = items.find(entry => entry.id === event.relatedTarget?.dataset.announcementId);
    if (!item) {
      event.preventDefault();
      return;
    }
    request?.abort();
    request = new AbortController();
    title.textContent = item.title;
    const meta = element('p', '', 'platform-announcement-meta');
    meta.append(announcementDate(item.date), ` · ${item.category}`);
    body.replaceChildren(meta);
    renderAnnouncementBody(body, item, request.signal);
  });
  modal.addEventListener('shown.bs.modal', () => closeIcon.focus({ preventScroll: true }));
  modal.addEventListener('hidden.bs.modal', () => {
    request?.abort();
    title.textContent = '';
    body.replaceChildren();
  });
  return modal.id;
}

function renderAnnouncements(target, limit = content.announcements.length) {
  const items = newestAnnouncements(content.announcements).slice(0, limit);
  if (!items.length) {
    target.append(element('p', 'Henüz duyuru yayımlanmadı.'));
    return;
  }

  const modalId = createAnnouncementModal(items);
  const list = element('ul', '', 'list-group platform-announcement-list');
  for (const item of items) {
    const row = element('li', '', 'list-group-item p-0');
    const button = element('button', '', 'platform-announcement-trigger');
    button.type = 'button';
    button.dataset.announcementId = item.id;
    button.dataset.bsToggle = 'modal';
    button.dataset.bsTarget = `#${modalId}`;
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(
      announcementDate(item.date),
      element('span', item.title, 'platform-announcement-title'),
      element('span', announcementSummary(item), 'platform-announcement-summary')
    );
    row.append(button);
    list.append(row);
  }
  target.append(list);
}

function renderList(collection) {
  const list = element('ul', '', 'list-group platform-records');
  for (const item of content[collection]) {
    const row = element('li', '', 'list-group-item');
    row.append(routeLink(item.title, detailRoutes[collection], item.slug));
    list.append(row);
  }
  outlet.append(list);
}

function findDetail(collection) {
  const slug = new URL(location.href).searchParams.get('slug');
  return isSlug(slug) && content[collection].find(entry => entry.slug === slug);
}

function renderDetail(collection) {
  const item = findDetail(collection);
  if (!item) {
    outlet.append(element('p', 'Demo kayıt bulunamadı.'));
    return;
  }

  if (collection === 'announcements') {
    const lead = document.querySelector('.platform-page .platform-lead');
    setDetailHeading(item.title, '');
    lead.append(announcementDate(item.date), ` · ${item.category}`);
    renderAnnouncementBody(outlet, item);
  } else {
    outlet.append(element('h2', item.title), element('p', item.description));
  }
}

function catalogImage({ path, alt }) {
  if (!isImagePath(path)) return null;

  const image = element('img', '', 'platform-catalog-image');
  image.src = new URL(path, siteRoot).href;
  image.alt = alt;
  return image;
}

function projectService(project) {
  return content.services.find(service => service.id === project.serviceId);
}

function projectMeta(project) {
  return element('p', [project.isDemo ? 'Demo proje' : null, statusLabels[project.status]]
    .filter(Boolean).join(' · '), 'platform-project-meta');
}

function renderCatalogCards(grid, collection, items, { heading = 'h2', describeImages = false } = {}) {
  for (const item of items) {
    const column = element('div', '', 'col');
    const card = element('article', '', 'card platform-catalog-card h-100 mb-0');
    const body = element('div', '', 'card-body');
    const image = item.images[0] && catalogImage(item.images[0]);
    if (image) {
      if (!describeImages) image.alt = '';
      image.loading = 'lazy';
      card.append(image);
    }

    const title = element(heading, '', 'h5 mb-2');
    title.append(routeLink(item.title, detailRoutes[collection], item.slug));
    body.append(title);
    if (collection === 'projects') {
      body.append(element('p', projectService(item).title, 'mb-2'), projectMeta(item));
    }
    body.append(element('p', item.description, 'mb-0'));
    card.append(body);
    column.append(card);
    grid.append(column);
  }
}

function renderCatalog(collection) {
  const grid = element('div', '', 'row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4');
  renderCatalogCards(grid, collection, content[collection]);
  outlet.append(grid);
}

function detailSection(title, ...children) {
  const section = element('section', '', 'card platform-catalog-card mb-0');
  const body = element('div', '', 'card-body');
  body.append(element('h2', title, 'h5 mb-3'), ...children);
  section.append(body);
  return section;
}

function detailList(entries) {
  const list = element('ul', '', 'platform-detail-list mb-0');
  for (const entry of entries) {
    const row = element('li');
    row.append(entry);
    list.append(row);
  }
  return list;
}

function setDetailHeading(title, introduction) {
  document.title = `${title} | TBL303`;
  outlet.parentElement.querySelector('h1').textContent = title;
  outlet.parentElement.querySelector('.platform-lead').textContent = introduction;
}

function renderCatalogDetail(collection) {
  const route = catalogRoutes[collection];
  const back = routeLink(route.label, route.path);
  back.className = 'btn btn-outline-primary';
  const item = findDetail(collection);
  if (!item) {
    setDetailHeading(`${route.item} bulunamadı`,
      'Bu adres geçerli bir kayda ait değil. Katalogdan bir kayıt seçebilirsiniz.');
    outlet.append(back);
    return;
  }

  setDetailHeading(item.title, item.description);
  const grid = element('div', '', 'row g-4');
  const main = element('div', '', 'col-12 col-lg-7 d-grid align-content-start gap-4');
  const aside = element('div', '', 'col-12 col-lg-5 d-flex flex-column gap-4');
  for (const descriptor of item.images) {
    const image = catalogImage(descriptor);
    if (image) {
      const frame = element('figure', '', 'card platform-catalog-card mb-0');
      frame.append(image);
      main.append(frame);
    }
  }
  if (item.features.length) main.append(detailSection('Özellikler', detailList(item.features)));

  if (collection === 'services') {
    const amount = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(item.price.amount);
    aside.append(detailSection('Örnek paket fiyatı',
      element('p', `${amount} TL`, 'platform-package-price mb-1'),
      element('p', 'TBL303 demo paketi için gösterilen örnek ücrettir.', 'mb-0')));

    const projects = content.projects.filter(project => project.serviceId === item.id);
    aside.append(detailSection('İlgili projeler', projects.length
      ? detailList(projects.map(project => routeLink(project.title, detailRoutes.projects, project.slug)))
      : element('p', 'Bu hizmete bağlı proje henüz eklenmedi.', 'mb-0')));
  } else {
    const service = projectService(item);
    aside.append(detailSection('Proje durumu', projectMeta(item)),
      detailSection('İlgili hizmet', routeLink(service.title, detailRoutes.services, service.slug)));
    if (isHttpsUrl(item.repoUrl)) {
      const link = element('a', 'Proje deposunu aç');
      link.href = item.repoUrl;
      aside.append(detailSection('Proje deposu', link));
    }
  }
  grid.append(main, aside);
  outlet.append(grid);
  back.classList.add('mt-4');
  outlet.append(back);
}

function renderDashboard() {
  const grid = element('div', '', 'row g-3');
  for (const [label, entries] of [
    ['Hizmetler', content.services], ['Projeler', content.projects],
    ['Birimler', content.units], ['Duyurular', content.announcements]
  ]) {
    const column = element('div', '', 'col-12 col-sm-6 col-xl-3');
    const card = element('section', '', 'card mb-0 h-100');
    const cardBody = element('div', '', 'card-body');
    cardBody.append(element('h2', label, 'h6'), element('p', String(entries.length), 'platform-admin-count mb-0'));
    card.append(cardBody);
    column.append(card);
    grid.append(column);
  }
  outlet.append(grid);
}

renderSharedLayout();

const { audience, page } = document.body.dataset;
if (audience === 'visitor') {
  if (Object.hasOwn(detailCollections, page)) {
    const collection = detailCollections[page];
    if (Object.hasOwn(catalogRoutes, collection)) renderCatalogDetail(collection);
    else renderDetail(collection);
  } else if (Object.hasOwn(catalogRoutes, page)) {
    renderCatalog(page);
  } else if (page === 'announcements') {
    renderAnnouncements(outlet);
  } else if (Object.hasOwn(detailRoutes, page)) {
    renderList(page);
  } else if (page === 'home') {
    renderHome();
  } else if (page === 'about') {
    outlet.append(element('p', content.about.description));
  } else if (page === 'missionVision') {
    outlet.append(element('h2', 'Misyon'), element('p', content.about.mission));
    outlet.append(element('h2', 'Vizyon'), element('p', content.about.vision));
  } else if (page === 'contact') {
    const list = element('dl', '', 'platform-contact');
    renderContact(list);
    outlet.append(list);
  }
}

if (audience === 'admin' && page === 'dashboard') renderDashboard();
