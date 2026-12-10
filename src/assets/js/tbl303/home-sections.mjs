// v2.0.0 homepage sections. Data comes from the shared content model; nothing here stores or invents records.
import { newestAnnouncements } from './announcements.mjs';
import { catalogDetails as detailRoutes, priceKindLabels, statusLabels } from './catalog-content.mjs';

const arrow = () => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('lx-link__arrow');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M2 8h11M9 3.5 13.5 8 9 12.5');
  svg.append(path);
  return svg;
};

export function renderHomeSections(content, { element, routeLink, catalogImage, projectService }) {
  const money = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 });
  const projectCatalog = 'ziyaretci/projeler/index.html';

  // Counts derived from the stored records (same source as Sayılarla Platform).
  const counts = document.querySelector('[data-lx-counts]');
  if (counts) {
    counts.replaceChildren();
    counts.dataset.lxItems = ':scope > div';
    for (const [label, value] of [['Proje', content.projects.length], ['Hizmet', content.services.length],
      ['Birim', content.units.length], ['Duyuru', content.announcements.length]]) {
      const row = element('div', '', 'lx-counts__item');
      row.append(element('dt', label), element('dd', String(value)));
      counts.append(row);
    }
  }

  // Featured projects: horizontal track of image-led cases + catalog card.
  const track = document.querySelector('[data-home-projects]');
  const featured = content.home.featuredProjects.map(id => content.projects.find(project => project.id === id)).filter(Boolean);
  if (track) {
    track.replaceChildren();
    for (const project of featured) {
      const item = element('li', '', 'lx-case');
      const link = routeLink('', detailRoutes.projects, project.slug);
      link.className = 'lx-case__link';
      const media = element('span', '', 'lx-case__media');
      const image = project.images[0] && catalogImage(project.images[0]);
      if (image) {
        image.classList.add('lx-case__img');
        image.loading = 'lazy';
        media.append(image);
      } else {
        media.classList.add('lx-case__media--text');
        media.append(element('span', project.title, 'lx-case__monogram'));
      }
      const text = element('span', '', 'lx-case__text');
      const service = projectService(project);
      text.append(
        element('span', statusLabels[project.status] ?? '', 'lx-badge lx-case__tag'),
        element('span', project.title, 'lx-case__title'),
        element('span', project.summary ?? project.description, 'lx-case__line'),
        element('span', service ? service.title : '', 'lx-case__service')
      );
      link.append(media, text);
      item.append(link);
      track.append(item);
    }
    const all = element('li', '', 'lx-case lx-case--all');
    const link = routeLink('', projectCatalog);
    link.className = 'lx-case__link';
    const text = element('span', '', 'lx-case__text');
    const label = element('span', '', 'lx-link lx-link--light');
    label.append(element('span', 'Kataloğu aç', 'lx-link__label'), arrow());
    text.append(element('span', `${content.projects.length} proje`, 'lx-case__count'),
      element('span', 'Kategori ve duruma göre filtrelenebilen tüm portföy.', 'lx-case__line'), label);
    link.append(text);
    all.append(link);
    track.append(all);
  }

  // Ecosystem wheel: every project, ordered by its service area (the only relation stored in the model).
  const ring = document.querySelector('[data-lx-ecosystem]');
  if (ring) {
    ring.replaceChildren();
    const order = new Map(content.services.map((service, index) => [service.id, index]));
    const projects = [...content.projects].sort((a, b) => (order.get(a.serviceId) ?? 99) - (order.get(b.serviceId) ?? 99));
    projects.forEach(project => {
      const service = projectService(project);
      const spoke = element('li', '', 'lx-spoke');
      spoke.dataset.service = String(order.get(project.serviceId) ?? 0);
      const link = routeLink('', detailRoutes.projects, project.slug);
      link.className = 'lx-spoke__card';
      const image = project.images[0] && catalogImage(project.images[0]);
      if (image) {
        image.alt = '';
        image.loading = 'lazy';
        image.className = 'lx-spoke__img';
        link.append(image);
      }
      const text = element('span', '', 'lx-spoke__text');
      text.append(element('span', service ? service.title : '', 'lx-badge lx-spoke__service'),
        element('span', project.title, 'lx-spoke__name'),
        element('span', statusLabels[project.status] ?? '', 'lx-spoke__status'));
      link.append(text);
      spoke.append(link);
      ring.append(spoke);
    });
    const lead = document.querySelector('[data-lx-ecosystem-lead]');
    if (lead) {
      lead.textContent = `${content.projects.length} proje, ${content.services.length} hizmet alanında. `
        + 'Kartlar ilgili hizmete göre sıralanır; her biri proje detayına açılır.';
    }
    ring.closest('section').hidden = projects.length === 0;
  }

  // Services: stacked cards with description, features, representative fee and detail link.
  const stack = document.querySelector('[data-home-services]');
  if (stack) {
    stack.replaceChildren();
    const services = content.home.slides.map(id => content.services.find(service => service.id === id)).filter(Boolean);
    const rest = content.services.filter(service => !services.includes(service));
    [...services, ...rest].forEach((service, index, all) => {
      const card = element('li', '', 'lx-service');
      const text = element('div', '', 'lx-service__text');
      const title = element('h3', '', 'lx-service__title');
      title.append(routeLink(service.title, detailRoutes.services, service.slug));
      const tags = element('ul', '', 'lx-service__tags');
      for (const feature of service.features) tags.append(element('li', feature, 'lx-badge'));
      const verified = service.price.kind === 'verified';
      const price = element('p', '', 'lx-service__price');
      price.append(element('span', verified ? priceKindLabels.verified : 'Temsili paket bedeli'),
        element('strong', `${money.format(service.price.amount)} TL`));
      const more = routeLink('', detailRoutes.services, service.slug);
      more.className = 'lx-link';
      more.append(element('span', 'Hizmet detayı', 'lx-link__label'), arrow());
      more.setAttribute('aria-label', `${service.title} hizmet detayı`);
      text.append(element('p', `${String(index + 1).padStart(2, '0')} / ${String(all.length).padStart(2, '0')}`, 'lx-service__index'),
        title, element('p', service.summary ?? service.description, 'lx-service__line'), tags, price, more);
      card.append(text);
      const image = service.images[0] && catalogImage(service.images[0]);
      if (image) {
        const media = element('div', '', 'lx-service__media');
        media.dataset.lxMotion = 'iris';
        image.loading = 'lazy';
        media.append(image);
        card.append(media);
      }
      card.append(element('span', '', 'lx-service__shade'));
      stack.append(card);
    });
    stack.closest('section').hidden = stack.children.length === 0;
  }

  // Journal frame: one typographic panel per homepage announcement, same order as the list.
  const frame = document.querySelector('[data-lx-journal-frame]');
  if (frame) {
    frame.replaceChildren();
    const month = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    for (const item of newestAnnouncements(content.announcements).slice(0, 5)) {
      const date = new Date(`${item.date}T00:00:00Z`);
      const panel = element('div', '', 'lx-journal__shot');
      panel.append(element('span', item.category, 'lx-badge'),
        element('span', String(date.getUTCDate()).padStart(2, '0'), 'lx-journal__day'),
        element('span', month.format(date), 'lx-journal__month'),
        element('span', item.title, 'lx-journal__title'));
      frame.append(panel);
    }
  }

  const mail = document.querySelector('[data-lx-contact-mail]');
  const email = content.site.contact.email;
  if (mail && typeof email === 'string' && /^[^\s@<>?&]+@[^\s@<>?&]+\.[a-z]{2,}$/i.test(email)) {
    mail.href = `mailto:${email}`;
    mail.replaceChildren(element('span', email));
  }
}
