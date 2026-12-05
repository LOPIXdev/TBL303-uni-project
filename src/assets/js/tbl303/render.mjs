import { isAnnouncementAsset, isHttpsUrl, isImagePath, isProjectVideoPath, isRoutePath, isSlug } from './content-schema.mjs';
import { createContentStore, STORAGE_KEY } from './content-store.mjs';
import { recordGroups } from './statistics.mjs';
import { announcementAttachments, announcementSummary, newestAnnouncements } from './announcements.mjs';
import { attachmentLabel } from './announcement-files.mjs';
import { createFeedbackDraft, feedbackMailto, isFeedbackRecipient } from './feedback.mjs';
import { catalogDetails as detailRoutes, legacyUnitSlugs, priceKindLabels, statusLabels } from './catalog-content.mjs';
import { adminPath, homeAnnouncementIntroduction, siteNavigation } from './page-content.mjs';

const siteRoot = new URL('../../../', import.meta.url);
const store = createContentStore();
let content = store.read();
const outlet = document.querySelector('[data-page-content]');
const detailCollections = {
  serviceDetail: 'services', projectDetail: 'projects',
  unitDetail: 'units', announcementDetail: 'announcements'
};
const contactLabels = { address: 'Açık adres', phone: 'Telefon', email: 'E-posta' };
const unitCatalog = 'ziyaretci/birimler/index.html';
const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' });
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
  list.replaceChildren();
  const contact = content.site.contact;
  const phone = contact.phone?.replace(/[^\d+]/g, '');
  for (const [key, label] of Object.entries(contactLabels)) {
    const value = contact[key] ?? 'Demo · Onaylı bilgi eklenmedi';
    const prefix = key === 'address' && contact.address && contact.map?.isDemo ? 'Demo konum · ' : '';
    const entry = element('dd', prefix + value);
    const href = key === 'phone' && /^\+?\d{7,15}$/.test(phone) ? `tel:${phone}`
      : key === 'email' && isFeedbackRecipient(contact.email) ? `mailto:${contact.email}` : null;
    if (href) {
      const link = element('a', value);
      link.href = href;
      entry.replaceChildren(link);
    }
    list.append(element('dt', label), entry);
  }
}

function renderSocial(list) {
  list.replaceChildren();
  for (const { label, url } of content.site.footer.social) {
    if (!isHttpsUrl(url)) continue;
    const item = element('li');
    const link = element('a', label);
    link.href = url;
    item.append(link);
    list.append(item);
  }
  if (!list.children.length) list.append(element('li', 'Demo · Onaylı sosyal hesap eklenmedi'));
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
  for (const { label, path, collection } of siteNavigation(content.site, 'header')) {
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
  const main = document.querySelector('main');
  const previousNotice = main?.querySelector('[data-content-update]');
  if (content.previousEdition && main && !previousNotice) {
    const notice = element('div', '', 'alert alert-info platform-content-update');
    notice.dataset.contentUpdate = '';
    notice.append(element('p', 'Bu tarayıcıda önceki sürümden düzenlenmiş içerik gösteriliyor. Güncel portföye geçmek için varsayılan içeriği geri yükleyebilirsiniz.', 'mb-0'));
    if (document.body.dataset.audience === 'visitor') {
      const link = routeLink('Yönetimde geri yükleme seçeneğini aç', adminPath);
      link.hash = 'main-content';
      notice.append(link);
    }
    const resetControls = main.querySelector('[data-catalog-reset]')?.closest('.alert');
    if (resetControls) resetControls.after(notice);
    else main.prepend(notice);
  } else if (!content.previousEdition) {
    previousNotice?.remove();
  }
  for (const node of document.querySelectorAll('[data-site-wordmark]')) node.textContent = site.wordmark;
  for (const link of document.querySelectorAll('[data-brand-link]')) {
    link.setAttribute('aria-label', `${site.wordmark} · ${site.brand}`);
  }
  const nav = document.querySelector('[data-site-links="header"]');
  if (nav) renderHeader(nav);

  document.querySelector('[data-site-footer]').textContent = site.footer.text;
  document.querySelector('[data-footer-introduction]').textContent = site.footer.introduction;
  const logo = document.querySelector('[data-footer-logo]');
  logo.hidden = site.wordmark !== 'LOPIX';
  logo.nextElementSibling.hidden = !logo.hidden;
  const designer = document.querySelector('[data-site-designer]');
  designer.hidden = !site.footer.designer;
  designer.textContent = site.footer.designer ? ' · Tasarım: ' : '';
  if (site.footer.designer && isHttpsUrl(site.footer.designerUrl)) {
    const link = element('a', site.footer.designer);
    link.href = site.footer.designerUrl;
    designer.append(link);
  } else if (site.footer.designer) {
    designer.append(site.footer.designer);
  }
  const footerLinks = siteNavigation(site, 'footer').filter(({ path }) => nav || path !== adminPath);
  document.querySelector('[data-site-links="footer"]').replaceChildren(...footerLinks.map(({ label, path }) => routeLink(label, path)));

  for (const list of document.querySelectorAll('[data-site-contact]')) renderContact(list);
  renderSocial(document.querySelector('[data-site-social]'));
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
      element('p', service.summary ?? service.description, 'platform-slide-description'),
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
  document.querySelector('[data-home-about]').textContent = home.aboutIntroduction ?? content.about.description;
  document.querySelector('[data-home-announcement-introduction]').textContent = home.announcementIntroduction ?? homeAnnouncementIntroduction;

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
      : element('p', service.summary ?? service.description, 'mb-0'));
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
  const status = element('p', 'Dosya yayımlanmadı. Yalnızca ek bilgileri gösteriliyor.', 'mb-0');
  const size = new Intl.NumberFormat('tr-TR').format(attachment.sizeBytes);
  row.append(element('p', `Ek · ${attachment.name} · ${attachmentLabel(attachment)} · ${size} bayt`, 'fw-semibold mb-1'), status);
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
  for (const attachment of announcementAttachments(item)) renderAnnouncementAttachment(container, attachment, signal);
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

function renderUnits() {
  const grid = element('div', '', 'row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4');
  for (const item of content.units) {
    const column = element('div', '', 'col');
    const title = element('h2', '', 'h5');
    title.append(routeLink(item.title, detailRoutes.units, item.slug));
    const card = contentCard(title, element('p', item.description, 'mb-0'));
    card.classList.add('h-100');
    column.append(card);
    grid.append(column);
  }
  if (!content.units.length) grid.append(element('p', 'Henüz birim eklenmedi.', 'col'));
  outlet.append(grid);
}

function findDetail(collection) {
  const slug = new URL(location.href).searchParams.get('slug');
  if (!isSlug(slug)) return;
  const item = content[collection].find(entry => entry.slug === slug);
  if (item || collection !== 'units' || !Object.hasOwn(legacyUnitSlugs, slug)) return item;
  return content.units.find(entry => entry.id === legacyUnitSlugs[slug]);
}

function renderUnitDetail() {
  const unit = findDetail('units');
  const back = routeLink('Birimlerimize dön', unitCatalog);
  back.className = 'btn btn-outline-primary mt-4';
  if (!unit) {
    setDetailHeading('Birim bulunamadı', 'Bu adres geçerli bir birime ait değil. Katalogdan bir birim seçebilirsiniz.');
    outlet.append(back);
    return;
  }

  setDetailHeading(unit.title, unit.description);
  if (unit.activities?.length) outlet.append(detailSection('Örnek faaliyetler', detailList(unit.activities)));
  const services = (unit.serviceIds ?? []).map(id => content.services.find(service => service.id === id));
  if (services.length) {
    const related = detailSection('İlgili hizmetler', detailList(services.map(service =>
      routeLink(service.title, detailRoutes.services, service.slug))));
    if (outlet.children.length) related.classList.add('mt-3');
    outlet.append(related);
  }
  outlet.append(back);
}

function renderAnnouncementDetail() {
  const item = findDetail('announcements');
  if (!item) {
    outlet.append(element('p', 'Demo kayıt bulunamadı.'));
    return;
  }

  const lead = document.querySelector('.platform-page .platform-lead');
  setDetailHeading(item.title, '');
  lead.append(announcementDate(item.date), ` · ${item.category}`);
  renderAnnouncementBody(outlet, item);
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
  return element('p', statusLabels[project.status], 'platform-project-meta');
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
    } else if (collection === 'projects') {
      card.classList.add('platform-text-project');
    }

    const title = element(heading, '', 'h5 mb-2');
    title.append(routeLink(item.title, detailRoutes[collection], item.slug));
    body.append(title);
    if (collection === 'projects') {
      body.append(element('p', projectService(item).title, 'mb-2'), projectMeta(item));
    }
    body.append(element('p', item.summary ?? item.description, 'mb-0'));
    card.append(body);
    column.append(card);
    grid.append(column);
  }
}

function renderCatalog(collection) {
  const grid = element('div', '', 'row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4');
  if (collection === 'projects') {
    const filters = element('div', '', 'row g-3 mb-4');
    const filter = (label, id, all, options) => {
      const wrapper = element('div', '', 'col-12 col-sm-6 col-xl-4');
      const caption = element('label', label, 'form-label');
      caption.htmlFor = id;
      const select = element('select', '', 'form-select');
      select.id = id;
      for (const [value, name] of [['', all], ...options]) select.add(new Option(name, value));
      wrapper.append(caption, select);
      filters.append(wrapper);
      return select;
    };
    const service = filter('Hizmet', 'project-service', 'Tüm hizmetler', content.services.map(({ id, title }) => [id, title]));
    const status = filter('Durum', 'project-status', 'Tüm durumlar', Object.entries(statusLabels));
    const count = element('p', '', 'text-muted small');
    count.setAttribute('role', 'status');
    const update = () => {
      const items = content.projects.filter(project => (!service.value || project.serviceId === service.value)
        && (!status.value || project.status === status.value));
      grid.replaceChildren();
      renderCatalogCards(grid, collection, items, { describeImages: true });
      count.textContent = items.length ? `${items.length} proje` : 'Bu seçime uygun proje bulunamadı.';
    };
    filters.addEventListener('change', update);
    outlet.append(filters, count);
    update();
  } else {
    renderCatalogCards(grid, collection, content[collection]);
    if (!grid.children.length) grid.append(element('p', 'Henüz kayıt eklenmedi.', 'col'));
  }
  outlet.append(grid);
}

function contentCard(...children) {
  const section = element('section', '', 'card platform-catalog-card mb-0');
  const body = element('div', '', 'card-body');
  body.append(...children);
  section.append(body);
  return section;
}

function detailSection(title, ...children) {
  return contentCard(element('h2', title, 'h5 mb-3'), ...children);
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

  setDetailHeading(item.title, item.summary ?? item.description);
  const grid = element('div', '', 'row g-3 g-lg-4');
  const main = element('div', '', 'col-12 col-lg-8 d-grid align-content-start gap-3');
  const aside = element('div', '', 'col-12 col-lg-4 d-flex flex-column gap-3');
  const paragraphs = [];
  if (item.slogan) paragraphs.push(element('p', item.slogan, 'fw-semibold'));
  if (item.summary && item.summary !== item.description) {
    paragraphs.push(element('p', item.description, 'platform-catalog-description mb-0'));
  }
  if (paragraphs.length) main.append(detailSection('Açıklama', ...paragraphs));
  if (item.features.length) main.append(detailSection('Özellikler', detailList(item.features)));
  const gallery = element('div', '', 'platform-project-gallery');
  if (item.images.length === 1) gallery.classList.add('platform-project-gallery-single');
  for (const descriptor of item.images) {
    if (collection === 'projects' && isImagePath(descriptor.path)) {
      const frame = element('figure', '', 'card platform-catalog-card overflow-hidden mb-0');
      const link = element('a', '', 'd-block');
      link.href = new URL(descriptor.path, siteRoot).href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', `${descriptor.alt} Tam boyutta aç (yeni sekme)`);
      const showImage = () => {
        const image = catalogImage(descriptor);
        image.loading = 'lazy';
        image.classList.add('platform-detail-image');
        link.replaceChildren(image);
      };
      if (/\.gif$/i.test(descriptor.path)) {
        const player = element('details');
        player.append(element('summary', 'Animasyonu oynat', 'px-3 py-2'), link);
        player.addEventListener('toggle', () => {
          if (player.open) showImage();
          else link.replaceChildren();
        });
        frame.append(player);
      } else {
        showImage();
        frame.append(link);
      }
      if (descriptor.caption) frame.append(element('figcaption', descriptor.caption, 'small text-muted px-3 py-2'));
      gallery.append(frame);
      continue;
    }
    const image = catalogImage(descriptor);
    if (image) {
      image.loading = 'lazy';
      image.classList.add('platform-detail-image');
      const frame = element('figure', '', 'card platform-catalog-card overflow-hidden mb-0');
      frame.append(image);
      if (descriptor.caption) frame.append(element('figcaption', descriptor.caption, 'small text-muted px-3 py-2'));
      main.append(frame);
    }
  }
  if (collection === 'projects' && isProjectVideoPath(item.video?.path)) {
    const video = element('video', '', 'platform-project-video');
    video.controls = true;
    video.preload = 'metadata';
    video.playsInline = true;
    video.src = new URL(item.video.path, siteRoot).href;
    video.setAttribute('aria-label', item.video.caption);
    if (isImagePath(item.images[0]?.path)) video.poster = new URL(item.images[0].path, siteRoot).href;
    gallery.append(detailSection('Prototip videosu', video, element('p', item.video.caption, 'small text-muted mt-2 mb-0')));
  }

  if (collection === 'services') {
    const amount = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(item.price.amount);
    const verified = item.price.kind === 'verified';
    aside.append(detailSection(verified ? priceKindLabels.verified : 'Temsili paket bedeli',
      element('p', `${amount} TL`, 'platform-package-price mb-1'),
      element('p', verified ? 'Doğrulanmış olarak işaretlenen yerel içerik kaydı.'
        : 'TBL303 demo paketi için gösterilen örnek ücrettir.', 'mb-0')));

    const projects = content.projects.filter(project => project.serviceId === item.id);
    aside.append(detailSection('İlgili projeler', projects.length
      ? detailList(projects.map(project => routeLink(project.title, detailRoutes.projects, project.slug)))
      : element('p', 'Bu hizmete bağlı proje henüz eklenmedi.', 'mb-0')));
  } else {
    const service = projectService(item);
    const stage = item.stage ? [element('p', item.stage, 'mb-0')] : [];
    aside.append(detailSection('Proje durumu', projectMeta(item), ...stage),
      detailSection('İlgili hizmet', routeLink(service.title, detailRoutes.services, service.slug)));
    if (item.technologies?.length) aside.append(detailSection('Teknolojiler', detailList(item.technologies)));
  }
  grid.append(main, aside);
  outlet.append(grid);
  if (gallery.childElementCount) outlet.append(gallery);
  back.classList.add('mt-4');
  outlet.append(back);
}

function renderRecentRecords(title, columnLabels, rows, emptyMessage, note = '') {
  const column = element('div', '', 'col-12 col-xxl-6');
  const card = element('section', '', 'card mb-0 h-100');
  const header = element('div', '', 'card-header');
  header.append(element('h2', title, 'h5 mb-0'));
  if (note) header.append(element('p', note, 'small text-muted mt-1 mb-0'));
  card.append(header);
  column.append(card);
  if (!rows.length) {
    card.append(element('p', emptyMessage, 'card-body text-muted mb-0'));
    return column;
  }

  const scroll = element('div', '', 'table-responsive');
  const table = element('table', '', 'table align-middle mb-0');
  table.append(element('caption', title, 'visually-hidden'));
  const head = table.createTHead().insertRow();
  for (const label of columnLabels) {
    const heading = element('th', label);
    heading.scope = 'col';
    head.append(heading);
  }
  const body = table.createTBody();
  for (const [link, detail] of rows) {
    const row = body.insertRow();
    const name = element('th');
    name.scope = 'row';
    name.append(link);
    row.append(name);
    row.insertCell().append(detail);
  }
  scroll.append(table);
  card.append(scroll);
  return column;
}

function renderDashboard() {
  if (!outlet) return;
  const grid = element('div', '', 'row g-3 mb-3');
  for (const [collection, label, iconName] of recordGroups) {
    const column = element('div', '', 'col-12 col-sm-6 col-xl-3');
    const card = element('section', '', 'card mb-0 h-100');
    const cardBody = element('div', '', 'card-body d-flex align-items-center gap-3');
    const icon = element('span', '', 'platform-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(element('i', '', `ti ti-${iconName}`));
    const metric = element('div');
    metric.append(element('h2', label, 'h6 mb-0'),
      element('p', String(content[collection].length), 'platform-admin-count mb-0'));
    cardBody.append(icon, metric);
    card.append(cardBody);
    column.append(card);
    grid.append(column);
  }
  const announcements = newestAnnouncements(content.announcements).slice(0, 5).map(item => [
    routeLink(item.title, detailRoutes.announcements, item.slug), announcementDate(item.date)
  ]);
  const projects = content.projects.slice(-5).reverse().map(item => [
    routeLink(item.title, detailRoutes.projects, item.slug), statusLabels[item.status]
  ]);
  const recent = element('div', '', 'row g-3');
  recent.append(
    renderRecentRecords('Son Duyurular', ['Duyuru', 'Yayın Tarihi'], announcements, 'Duyuru kaydı bulunmuyor.'),
    renderRecentRecords('Son Projeler', ['Proje', 'Durum'], projects, 'Proje kaydı bulunmuyor.', 'Kayıt sırasındaki son beş proje.')
  );
  outlet.replaceChildren(grid);
  document.querySelector('[data-dashboard-recent]')?.replaceChildren(recent);
}

function renderAbout() {
  const links = [
    routeLink('Hizmetlerimizi incele', catalogRoutes.services.path),
    routeLink('Birimlerimizi tanı', unitCatalog)
  ];
  const paragraphs = content.about.description.split(/\n\s*\n/).map(paragraph => element('p', paragraph));
  const about = contentCard(...paragraphs, detailList(links));
  outlet.append(about);
}

function renderMissionVision() {
  const layout = element('div', '', 'd-grid gap-3');
  layout.append(
    detailSection('Misyon', element('p', content.about.mission, 'mb-0')),
    detailSection('Vizyon', element('p', content.about.vision, 'mb-0'))
  );
  if (content.about.principles?.length) layout.append(detailSection('İlkeler', detailList(content.about.principles)));
  outlet.append(layout);
}

function renderFeedbackForm(recipient, representative) {
  const form = element('form', '', 'platform-feedback-form d-grid gap-3');
  form.noValidate = true;
  const fields = [
    { name: 'name', label: 'Ad soyad', tag: 'input', type: 'text', maxLength: 100, autocomplete: 'name' },
    { name: 'email', label: 'E-posta', tag: 'input', type: 'email', maxLength: 254, autocomplete: 'email' },
    { name: 'type', label: 'Tür', tag: 'select' },
    { name: 'subject', label: 'Başlık', tag: 'input', type: 'text', maxLength: 120 },
    { name: 'message', label: 'İçerik', tag: 'textarea', maxLength: 1200 }
  ].map(({ name, label, tag, type, maxLength, autocomplete }) => {
    const id = `feedback-${name}`;
    const control = element(tag, '', tag === 'select' ? 'form-select' : 'form-control');
    const caption = element('label', label, 'form-label');
    caption.htmlFor = id;
    control.id = id;
    control.name = name;
    control.required = true;
    if (type) control.type = type;
    if (maxLength) control.maxLength = maxLength;
    if (autocomplete) control.autocomplete = autocomplete;
    if (tag === 'textarea') control.rows = 5;
    if (tag === 'select') {
      for (const [value, text] of [['', 'Bir tür seçin'], ['Şikâyet', 'Şikâyet'], ['Öneri', 'Öneri']]) {
        const choice = element('option', text);
        choice.value = value;
        control.append(choice);
      }
    }
    const error = element('div', '', 'invalid-feedback');
    error.id = `${id}-error`;
    control.setAttribute('aria-describedby', error.id);
    const group = element('div');
    group.append(caption, control, error);
    form.append(group);
    return { control, error };
  });
  const submit = element('button', 'E-posta taslağını önizle', 'btn btn-primary');
  submit.type = 'submit';
  form.append(submit);

  const preview = element('div', '', 'platform-feedback-preview');
  preview.hidden = true;
  const heading = element('h3', '', 'h6');
  heading.tabIndex = -1;
  const draftText = element('pre', '', 'mb-2');
  const note = element('p', '', 'mb-2');
  const openDraft = element('a', 'E-posta uygulamasında aç');
  preview.append(heading, draftText, note, openDraft);
  form.append(preview);

  for (const { control, error } of fields) {
    control.addEventListener('input', () => {
      control.classList.remove('is-invalid');
      control.removeAttribute('aria-invalid');
      error.textContent = '';
      preview.hidden = true;
      openDraft.removeAttribute('href');
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    let firstInvalid;
    for (const { control, error } of fields) {
      const invalid = !control.value.trim() || !control.validity.valid;
      control.classList.toggle('is-invalid', invalid);
      if (invalid) {
        firstInvalid ??= control;
        control.setAttribute('aria-invalid', 'true');
        error.textContent = !control.value.trim()
          ? (control.name === 'type' ? 'Bir tür seçin.' : 'Bu alanı doldurun.')
          : (control.validity.typeMismatch ? 'Geçerli bir e-posta adresi girin.' : 'İzin verilen uzunluğu kontrol edin.');
      } else {
        control.removeAttribute('aria-invalid');
        error.textContent = '';
      }
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const draft = createFeedbackDraft(Object.fromEntries(new FormData(form)));
    const href = feedbackMailto(recipient, draft);
    heading.textContent = href ? 'E-posta taslağı' : 'Demo önizleme';
    const address = representative && href ? `${representative} <${recipient}>` : recipient;
    draftText.textContent = `Alıcı: ${href ? address : 'Onay bekliyor'}\nBaşlık: ${draft.subject}\n\n${draft.body}`;
    note.textContent = href
      ? 'E-posta uygulamasını açmak teslimatı garanti etmez. Göndermeden önce taslağı kontrol edin.'
      : 'Onaylı alıcı eklenmedi. Taslak yalnızca bu sayfada gösterildi.';
    openDraft.hidden = !href;
    if (href) openDraft.href = href;
    else openDraft.removeAttribute('href');
    preview.hidden = false;
    heading.focus();
  });
  return form;
}

function renderContactPage() {
  const { map, feedbackRecipient, feedbackRepresentative } = content.site.contact;
  const details = element('dl', '', 'platform-contact');
  const social = element('ul', '', 'list-unstyled mb-0');
  renderContact(details);
  renderSocial(social);
  const information = detailSection('İletişim bilgileri', details,
    element('h3', 'Sosyal bağlantılar', 'h6 mt-4'), social);
  if (map) {
    const mapLink = element('a', 'Google Maps’te aç', 'd-inline-block mt-3');
    const publicUrl = new URL('https://www.google.com/maps/search/');
    publicUrl.searchParams.set('api', '1');
    publicUrl.searchParams.set('query', map.query);
    mapLink.href = publicUrl.href;
    const embedUrl = new URL('https://www.google.com/maps');
    embedUrl.searchParams.set('q', map.query);
    embedUrl.searchParams.set('output', 'embed');
    embedUrl.searchParams.set('hl', 'tr');
    const mapFrame = element('iframe', '', 'platform-contact-map');
    mapFrame.title = `${map.isDemo ? 'Demo konum haritası' : 'Konum haritası'} · ${map.label}`;
    mapFrame.loading = 'lazy';
    mapFrame.referrerPolicy = 'no-referrer';
    mapFrame.src = embedUrl.href;
    information.firstElementChild.append(element('h3', map.isDemo ? 'Demo konum' : 'Konum', 'h6 mt-4'),
      element('p', map.label), mapFrame, mapLink);
  }
  const feedback = detailSection('Şikâyet ve öneri',
    element('p', feedbackRecipient
      ? 'Tüm alanlar gerekli. Taslağı kendi e-posta uygulamanızda açabilirsiniz.'
      : 'Tüm alanlar gerekli. Bu form bir e-posta taslağı hazırlar. Alıcı kullanıcı onayıyla kesinleşecek.'),
    renderFeedbackForm(feedbackRecipient, feedbackRepresentative));
  const grid = element('div', '', 'row g-4');
  for (const card of [information, feedback]) {
    const column = element('div', '', 'col-12 col-lg-6');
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
    else if (collection === 'units') renderUnitDetail();
    else renderAnnouncementDetail();
  } else if (Object.hasOwn(catalogRoutes, page)) {
    renderCatalog(page);
  } else if (page === 'announcements') {
    renderAnnouncements(outlet);
  } else if (page === 'units') {
    renderUnits();
  } else if (page === 'home') {
    renderHome();
  } else if (page === 'about') {
    renderAbout();
  } else if (page === 'missionVision') {
    renderMissionVision();
  } else if (page === 'contact') {
    renderContactPage();
  }
}

if (audience === 'admin') {
  if (page === 'dashboard') renderDashboard();
  const updateAdmin = () => {
    content = store.read();
    renderSharedLayout();
    if (page === 'dashboard') renderDashboard();
  };
  window.addEventListener('tbl303:content-changed', updateAdmin);
  window.addEventListener('storage', event => { if (event.key === STORAGE_KEY || event.key === null) updateAdmin(); });
  window.addEventListener('pageshow', event => { if (event.persisted) updateAdmin(); });
}
