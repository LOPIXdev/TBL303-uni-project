import { isImagePath, isRoutePath, isSlug } from './content-schema.mjs';
import { createContentStore } from './content-store.mjs';

const siteRoot = new URL('../../../', import.meta.url);
const content = createContentStore().read();
const outlet = document.querySelector('[data-page-content]');
const detailRoutes = {
  services: 'ziyaretci/hizmetler/detay/index.html',
  projects: 'ziyaretci/projeler/detay/index.html',
  announcements: 'ziyaretci/duyurular/detay/index.html'
};
const detailCollections = { serviceDetail: 'services', projectDetail: 'projects', announcementDetail: 'announcements' };

function textElement(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function routeLink(label, path, slug) {
  const link = textElement('a', label);
  if (!isRoutePath(path)) return link;

  const url = new URL(path, siteRoot);
  if (isSlug(slug)) url.searchParams.set('slug', slug);
  link.href = url.href;
  return link;
}

for (const element of document.querySelectorAll('[data-site-brand]')) element.textContent = content.site.brand;
document.querySelector('[data-site-footer]').textContent = content.site.footer.text;

const logo = document.querySelector('[data-site-logo]');
if (logo && isImagePath(content.site.logo.path)) {
  logo.src = new URL(content.site.logo.path, siteRoot).href;
  logo.alt = content.site.logo.alt;
}

for (const nav of document.querySelectorAll('[data-site-links]')) {
  const { links } = content.site[nav.dataset.siteLinks];
  nav.append(...links.map(({ label, path }) => routeLink(label, path)));
}

function renderList(collection) {
  const list = document.createElement('ul');
  for (const item of content[collection]) {
    const row = textElement('li', '');
    if (Object.hasOwn(detailRoutes, collection)) {
      row.append(routeLink(item.title, detailRoutes[collection], item.slug));
    } else {
      row.textContent = item.title;
    }
    list.append(row);
  }
  outlet.append(list);
}

function renderDetail(collection) {
  const slug = new URL(location.href).searchParams.get('slug');
  const item = isSlug(slug) && content[collection].find(entry => entry.slug === slug);
  if (!item) {
    outlet.append(textElement('p', 'Demo kayıt bulunamadı.'));
    return;
  }

  outlet.append(textElement('h2', item.title), textElement('p', item.description ?? item.content));
  if (item.date) {
    const dateLabel = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(item.date));
    const date = textElement('time', dateLabel);
    date.dateTime = item.date;
    outlet.append(date);
  }
}

const { audience, page } = document.body.dataset;
if (audience === 'visitor') {
  if (Object.hasOwn(detailCollections, page)) {
    renderDetail(detailCollections[page]);
  } else if (Object.hasOwn(detailRoutes, page) || page === 'units') {
    renderList(page);
  } else if (page === 'home') {
    document.querySelector('main h1').textContent = content.home.title;
    outlet.append(textElement('p', content.home.introduction));
  } else if (page === 'about') {
    outlet.append(textElement('p', content.about.description));
  } else if (page === 'contact') {
    for (const value of Object.values(content.site.contact)) outlet.append(textElement('p', value));
  }
}

if (audience === 'admin' && page === 'dashboard') {
  const list = document.createElement('dl');
  for (const [label, entries] of [
    ['Hizmetler', content.services],
    ['Projeler', content.projects],
    ['Birimler', content.units],
    ['Duyurular', content.announcements]
  ]) {
    list.append(textElement('dt', label), textElement('dd', String(entries.length)));
  }
  outlet.append(list);
}
