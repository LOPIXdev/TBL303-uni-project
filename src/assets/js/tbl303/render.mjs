import { isHttpsUrl, isImagePath, isRoutePath, isSlug } from './content-schema.mjs';
import { createContentStore } from './content-store.mjs';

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

function renderHome() {
  document.querySelector('[data-home-title]').textContent = content.home.title;
  document.querySelector('[data-home-introduction]').textContent = content.home.introduction;
  const services = document.querySelector('[data-home-services]');
  const symbols = ['ti-layers-intersect', 'ti-terminal-2', 'ti-route'];
  for (const [index, item] of content.services.entries()) {
    const column = element('div', '', 'col-12 col-md-4');
    const card = element('article', '', 'card platform-service h-100 mb-0');
    const body = element('div', '', 'card-body');
    const icon = element('span', '', 'platform-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(element('i', '', `ti ${symbols[index] ?? symbols[0]}`));
    const title = element('h3');
    title.append(routeLink(item.title, detailRoutes.services, item.slug));
    body.append(icon, title, element('p', item.description));
    card.append(body);
    column.append(card);
    services.append(column);
  }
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

  outlet.append(element('h2', item.title), element('p', item.description ?? item.content));
  if (item.date) {
    const label = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(item.date));
    const date = element('time', label);
    date.dateTime = item.date;
    outlet.append(date);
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

function renderCatalog(collection) {
  const grid = element('div', '', 'row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4');
  for (const item of content[collection]) {
    const column = element('div', '', 'col');
    const card = element('article', '', 'card platform-catalog-card h-100 mb-0');
    const body = element('div', '', 'card-body');
    const image = item.images[0] && catalogImage(item.images[0]);
    if (image) {
      image.alt = '';
      image.loading = 'lazy';
      card.append(image);
    }

    const title = element('h2', '', 'h5 mb-2');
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
