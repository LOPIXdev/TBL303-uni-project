import { createContentStore } from './content-store.mjs';
import {
  catalogDetails, CatalogFieldError, priceKindLabels, projectKind, projectKindLabels,
  removeCatalogRecord, saveCatalogRecord, statusLabels
} from './catalog-content.mjs';

import { button, clearError, confirmAction, contentChanged, element, field, notify, showError, unavailable } from './admin-ui.mjs';
import { announcementSummary, newestAnnouncements, removeAnnouncement, saveAnnouncement } from './announcements.mjs';
import { attachmentFields } from './admin-attachments.mjs';

const store = createContentStore();
const collection = document.body.dataset.page;
const singular = { services: 'Hizmet', projects: 'Proje', units: 'Birim', announcements: 'Duyuru' }[collection];
const isAnnouncement = collection === 'announcements';
const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' });
const siteRoot = new URL('../../../', import.meta.url);
const list = document.querySelector('[data-catalog-list]');
const rows = document.querySelector('[data-catalog-rows]');
const listHeading = document.querySelector('[data-catalog-heading]');
const editor = document.querySelector('[data-catalog-editor]');
const formTitle = document.querySelector('[data-catalog-form-title]');
const form = document.querySelector('[data-catalog-form]');
const fields = document.querySelector('[data-catalog-fields]');
const errorBox = document.querySelector('[data-catalog-error]');
const message = document.querySelector('[data-catalog-message]');
const save = form.querySelector('[type="submit"]');
const cancel = form.querySelector('[data-catalog-cancel]');
let editing;
let opener;
let attachments;
let formRevision = 0;

errorBox.id = 'catalog-form-error';

function selection(content) {
  return collection === 'services' ? content.home.slides : content.home.featuredProjects;
}

function renderList() {
  const content = store.read();
  const services = new Map(content.services.map(service => [service.id, service.title]));
  rows.replaceChildren();
  const records = isAnnouncement ? newestAnnouncements(content.announcements) : content[collection];
  for (const [index, record] of records.entries()) {
    const row = rows.insertRow();
    const name = element('th', '', 'fw-semibold');
    name.scope = 'row';
    const link = element('a', record.title);
    const url = new URL(catalogDetails[collection], siteRoot);
    url.searchParams.set('slug', record.slug);
    link.href = url.href;
    name.append(link, element('span', record.slug, 'd-block small text-muted fw-normal'));
    row.append(name);

    const info = row.insertCell();
    if (isAnnouncement) {
      const date = element('time', dateFormat.format(new Date(record.date)));
      date.dateTime = record.date;
      info.append(date, element('span', record.category, 'd-block small text-muted'));
    } else if (collection === 'services') {
      const amount = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(record.price.amount);
      info.append(element('div', (index + 1) + '. sıra · ' + amount + ' · ' + priceKindLabels[record.price.kind ?? 'example']));
      const slide = content.home.slides.indexOf(record.id);
      if (slide >= 0) info.append(element('span', 'Slider · ' + (slide + 1) + '. sıra', 'badge bg-light-primary text-primary'));
    } else if (collection === 'projects') {
      info.append(element('div', services.get(record.serviceId)),
        element('div', projectKindLabels[projectKind(record)] + ' · ' + statusLabels[record.status], 'small'));
      if (content.home.featuredProjects.includes(record.id)) {
        info.append(element('span', 'Ana sayfada', 'badge bg-light-primary text-primary'));
      }
    } else {
      const related = (record.serviceIds ?? []).map(id => services.get(id));
      info.textContent = related.length ? related.join(', ') : 'Hizmet ilişkisi eklenmedi.';
    }

    const actions = element('div', '', 'platform-catalog-actions');
    const edit = button('Düzenle', 'btn btn-sm btn-outline-primary');
    const remove = button('Sil', 'btn btn-sm btn-outline-danger');
    edit.setAttribute('aria-label', record.title + ' kaydını düzenle');
    remove.setAttribute('aria-label', record.title + ' kaydını sil');
    edit.addEventListener('click', () => showForm(record, edit));
    remove.addEventListener('click', () => confirmAction(
      'Kayıt silinsin mi?',
      '“' + record.title + '” bu tarayıcıdaki demo içerikten silinecek.',
      'Sil',
      () => store.update(draft => {
        if (isAnnouncement) removeAnnouncement(draft, record);
        else removeCatalogRecord(draft, collection, record);
      }),
      'Kayıt silindi.'
    ));
    actions.append(edit, remove);
    row.insertCell().append(actions);
  }
  if (!rows.children.length) {
    const cell = rows.insertRow().insertCell();
    cell.colSpan = 3;
    cell.textContent = 'Henüz kayıt yok.';
  }
}

const half = 'col-12 col-md-6';
const textarea = { type: 'textarea', rows: 3 };
const requiredText = { required: true, maxLength: 4000 };
const amountPattern = 'Örnek giriş 1500,50. Para birimi TL.';

function imagesField(images) {
  const group = element('fieldset', '', 'col-12');
  group.dataset.field = 'images';
  group.append(element('legend', 'Görseller', 'h6'),
    element('p', 'Projedeki assets/images/ dizininden bir dosya yolu ve alternatif metin girin.', 'form-text mt-0'));
  const gallery = element('div', '', 'd-grid gap-2');
  const add = button('Görsel ekle', 'btn btn-sm btn-outline-primary mt-2');
  let number = 0;

  function addImage({ path = '', alt = '', caption = '' } = {}, focus = false) {
    number++;
    const item = element('div', '', 'card card-body mb-0');
    const grid = element('div', '', 'row gy-2');
    const pathField = field('imagePath-' + number, 'Görsel yolu', path,
      { size: half, required: true, maxLength: 2048, spellcheck: false });
    const altField = field('imageAlt-' + number, 'Alternatif metin', alt, { size: half, ...requiredText });
    const remove = button('Görseli kaldır', 'btn btn-sm btn-outline-danger align-self-start mt-2');
    remove.addEventListener('click', () => {
      item.remove();
      add.disabled = false;
      add.focus();
    });
    item.dataset.imageEntry = '';
    grid.append(pathField, altField, field('imageCaption-' + number, 'Altyazı (isteğe bağlı)', caption, { maxLength: 4000 }));
    item.append(grid, remove);
    gallery.append(item);
    add.disabled = gallery.children.length >= 100;
    if (focus) pathField.querySelector('input').focus();
  }

  group.append(gallery, add);
  if (images.length) images.forEach(image => addImage(image));
  else if (collection === 'services') addImage();
  add.addEventListener('click', () => addImage({}, true));
  return group;
}

function serviceRelations(services, selected) {
  const group = element('fieldset', '', 'col-12');
  group.dataset.field = 'serviceIds';
  group.append(element('legend', 'İlişkili hizmetler', 'h6'));
  for (const service of services) {
    const label = element('label', '', 'form-check d-block');
    const input = element('input', '', 'form-check-input');
    input.type = 'checkbox';
    input.name = 'serviceIds';
    input.value = service.id;
    input.checked = selected.includes(service.id);
    label.append(input, element('span', service.title, 'form-check-label'));
    group.append(label);
  }
  return group;
}

function featureSelection(content, previous) {
  const targets = selection(content);
  const index = targets.indexOf(previous?.id);
  const max = targets.length + Number(index < 0);
  const label = element('label', '', 'form-check mt-4');
  const check = element('input', '', 'form-check-input');
  check.type = 'checkbox';
  check.name = 'featured';
  check.checked = index >= 0;
  label.append(check, element('span', collection === 'services' ? 'Slider ve öne çıkan çözümlerde göster' : 'Ana sayfada öne çıkar',
    'form-check-label'));
  const row = element('div', '', half);
  row.dataset.field = 'featured';
  row.append(label);
  const position = field('featurePosition', 'Ana sayfa sırası', index < 0 ? max : index + 1, {
    type: 'number', size: half, min: 1, max, step: 1, required: true, disabled: !check.checked
  });
  check.addEventListener('change', () => { position.querySelector('input').disabled = !check.checked; });
  fields.append(row, position);
}

function announcementFields(record) {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(value => String(value).padStart(2, '0')).join('-');
  attachments = attachmentFields(record);
  fields.append(
    field('title', 'Başlık', record.title ?? '', requiredText),
    field('date', 'Yayın tarihi', record.date ?? today, { type: 'date', size: half, required: true }),
    field('category', 'Kategori', record.category ?? 'Genel', { size: half, ...requiredText }),
    field('summary', 'Kısa özet', record.content ? announcementSummary(record) : '', { ...textarea, ...requiredText }),
    field('content', 'İçerik', record.content ?? '', { ...textarea, rows: 6, ...requiredText }),
    attachments.group
  );
}

function showForm(previous, trigger) {
  const content = store.read();
  const current = previous ? content[collection].find(record => record.id === previous.id) : null;
  if (previous && !current) {
    renderList();
    notify('Kayıt başka bir sekmede silindi.', true);
    return;
  }
  editing = current;
  opener = trigger;
  const record = current ?? {};
  message.hidden = true;
  errorBox.hidden = true;
  fields.replaceChildren();
  formTitle.textContent = previous ? singular + ' düzenle' : 'Yeni ' + singular.toLocaleLowerCase('tr-TR');
  if (isAnnouncement) {
    announcementFields(record);
  } else {
    catalogFields(content, record, previous);
  }
  list.hidden = true;
  editor.hidden = false;
  formTitle.focus();
}

function catalogFields(content, record, previous) {
  const identity = {
    size: half, required: true, maxLength: 80, readOnly: Boolean(previous), spellcheck: false,
    help: previous ? 'Mevcut detay adresini korumak için bu alan sabittir.' : 'Küçük ASCII harfler, rakamlar ve kısa çizgi.'
  };
  fields.append(
    field('title', collection === 'projects' ? 'Proje adı' : 'Başlık', record.title ?? '', requiredText),
    field('id', 'Kayıt ID’si', record.id ?? '', identity),
    field('slug', 'Detay adresi slug’ı', record.slug ?? '', identity)
  );
  if (collection !== 'units') {
    fields.append(field('summary', 'Kısa açıklama', record.summary ?? record.description ?? '', { ...textarea, ...requiredText }));
  }
  fields.append(field('description', collection === 'units' ? 'Açıklama' : 'Uzun açıklama', record.description ?? '',
    { ...textarea, rows: 5, ...requiredText }));
  if (collection === 'units') {
    fields.append(field('activities', 'Faaliyet alanları', (record.activities ?? []).join('\n'), {
      ...textarea, help: 'Her satıra bir faaliyet yazın.'
    }), serviceRelations(content.services, record.serviceIds ?? []));
  } else {
    fields.append(field('features', 'Özellikler', (record.features ?? []).join('\n'), { ...textarea, help: 'Her satıra bir özellik yazın.' }),
      imagesField(record.images ?? []));
    if (collection === 'services') {
      const order = content.services.findIndex(item => item.id === record.id);
      const max = content.services.length + Number(!previous);
      fields.append(
        field('amount', 'Paket ücreti', record.price?.amount ?? '', {
          size: half, required: true, inputMode: 'decimal', maxLength: 32, help: amountPattern
        }),
        field('priceKind', 'Ücret türü', record.price?.kind ?? 'example', { size: half, type: 'select', choices: priceKindLabels }),
        field('order', 'Hizmet katalog sırası', order < 0 ? max : order + 1, {
          type: 'number', size: half, min: 1, max, step: 1, required: true, help: 'Katalog ve üst menüdeki hizmet sırası.'
        })
      );
    } else {
      const choices = Object.fromEntries([['', 'Hizmet seçin'], ...content.services.map(item => [item.id, item.title])]);
      fields.append(
        field('serviceId', 'Kategori / ilişkili hizmet', record.serviceId ?? '', { size: half, type: 'select', required: true, choices }),
        field('kind', 'Proje türü', previous ? projectKind(record) : 'demo', { size: half, type: 'select', choices: projectKindLabels }),
        field('status', 'Geliştirme durumu', record.status ?? 'planned', { size: half, type: 'select', choices: statusLabels }),
        field('stage', 'Durum açıklaması', record.stage ?? '', { size: half, maxLength: 4000 }),
        field('slogan', 'Slogan', record.slogan ?? '', { size: half, maxLength: 4000 }),
        field('technologies', 'Teknolojiler', (record.technologies ?? []).join('\n'), { ...textarea, help: 'Her satıra bir teknoloji etiketi yazın.' }),
        field('videoPath', 'Yerel MP4 yolu', record.video?.path ?? '', {
          size: half, maxLength: 2048, spellcheck: false, help: 'İsteğe bağlı, assets/images/tbl303/portfolio/ altında.'
        }),
        field('videoCaption', 'Video açıklaması', record.video?.caption ?? '', { size: half, maxLength: 4000 }),
        field('repoUrl', 'Depo adresi', record.repoUrl ?? '', {
          size: half, type: 'url', maxLength: 2048, spellcheck: false, help: 'İsteğe bağlı HTTPS adresi.'
        })
      );
    }
    featureSelection(content, previous);
  }
}

function closeForm() {
  formRevision++;
  save.disabled = cancel.disabled = fields.inert = false;
  attachments?.dispose();
  attachments = undefined;
  editor.hidden = true;
  list.hidden = false;
  editing = null;
  fields.replaceChildren();
}

function formValues() {
  const data = new FormData(form);
  const values = Object.fromEntries([...data].map(([key, value]) => [key, value.trim()]));
  values.featured = data.has('featured');
  values.serviceIds = data.getAll('serviceIds');
  values.images = [...fields.querySelectorAll('[data-image-entry]')].map(row => ({
    path: row.querySelector('[name^="imagePath-"]').value.trim(),
    alt: row.querySelector('[name^="imageAlt-"]').value.trim(),
    caption: row.querySelector('[name^="imageCaption-"]').value.trim()
  }));
  return values;
}

async function verifyImage(path) {
  const image = new Image();
  let timeout;
  image.src = new URL(path, siteRoot).href;
  try {
    await Promise.race([
      image.decode(),
      new Promise((_, reject) => { timeout = setTimeout(reject, 5000); })
    ]);
  } catch {
    image.removeAttribute('src');
    throw new CatalogFieldError('Görsel açılamadı. Dosyanın yayınlanan assets/images/ dizininde olduğunu kontrol edin.', 'images');
  } finally {
    clearTimeout(timeout);
  }
}

async function verifyVideo(path) {
  try {
    const response = await fetch(new URL(path, siteRoot), { method: 'HEAD', redirect: 'error', signal: AbortSignal.timeout(5000) });
    if (response.ok && response.headers.get('content-type')?.split(';')[0] === 'video/mp4') return;
  } catch {
    // The static asset must be reachable at its configured local path.
  }
  throw new CatalogFieldError('Video bulunamadı veya sunucu MP4 türünü bildirmedi.', 'videoPath');
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (save.disabled) return;
  clearError(fields, errorBox);
  const values = formValues();
  const revision = formRevision;
  save.disabled = cancel.disabled = fields.inert = true;
  let failure;
  try {
    if (isAnnouncement) {
      const { attachments: files, legacy } = attachments.values();
      if (!store.update(draft => saveAnnouncement(draft, editing, values, files, legacy))) throw new CatalogFieldError(unavailable);
    } else {
      const existingImages = new Set((editing?.images ?? []).map(({ path }) => path));
      const paths = new Set(values.images.map(({ path }) => path).filter(path => !existingImages.has(path)));
      const newVideo = values.videoPath && values.videoPath !== editing?.video?.path;
      if (paths.size || newVideo) {
        saveCatalogRecord(store.read(), collection, editing, values);
        const checks = [...paths].map(verifyImage);
        if (newVideo) checks.push(verifyVideo(values.videoPath));
        await Promise.all(checks);
      }
      if (revision !== formRevision) return;
      if (!store.update(draft => saveCatalogRecord(draft, collection, editing, values))) throw new CatalogFieldError(unavailable);
    }
  } catch (error) {
    failure = error;
  } finally {
    if (revision === formRevision) save.disabled = cancel.disabled = fields.inert = false;
  }
  if (revision !== formRevision) return;
  if (failure) {
    showError(fields, errorBox, failure);
    return;
  }
  contentChanged();
  notify('Kayıt bu tarayıcıya kaydedildi.');
});

cancel.addEventListener('click', () => {
  closeForm();
  (opener?.isConnected ? opener : listHeading).focus();
});
document.querySelector('[data-catalog-add]').addEventListener('click', event => showForm(null, event.currentTarget));

window.addEventListener('tbl303:content-changed', () => {
  if (!editor.hidden) closeForm();
  renderList();
});
window.addEventListener('pagehide', () => attachments?.dispose());

renderList();
