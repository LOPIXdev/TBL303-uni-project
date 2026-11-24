import { isHttpsUrl, isRoutePath, isSlug } from './content-schema.mjs';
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

function renderDetail(collection) {
  const slug = new URL(location.href).searchParams.get('slug');
  const item = isSlug(slug) && content[collection].find(entry => entry.slug === slug);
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
    renderDetail(detailCollections[page]);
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
