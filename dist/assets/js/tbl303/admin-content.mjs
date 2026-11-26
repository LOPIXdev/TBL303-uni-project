import { createContentStore } from './content-store.mjs';
import {
  catalogDetails, CatalogFieldError, priceKindLabels, projectKind, projectKindLabels,
  removeCatalogRecord, saveCatalogRecord, statusLabels
} from './catalog-content.mjs';

const store = createContentStore();
const collection = document.body.dataset.page;
const singular = { services: 'Hizmet', projects: 'Proje', units: 'Birim' }[collection];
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
const dialog = document.querySelector('[data-catalog-confirm]');
const save = form.querySelector('[type="submit"]');
const cancel = form.querySelector('[data-catalog-cancel]');
const unavailable = 'Tarayıcı depolamasına yazılamadı. Tarayıcı ayarlarını ve kullanılabilir alanı kontrol edin.';
let editing;
let opener;
let pendingAction;

errorBox.id = 'catalog-form-error';

function element(tag, value = '', classes = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (classes) node.className = classes;
  return node;
}

function button(value, classes) {
  const node = element('button', value, classes);
  node.type = 'button';
  return node;
}

function notify(value, failure = false) {
  message.className = 'alert alert-' + (failure ? 'danger' : 'success');
  message.setAttribute('role', failure ? 'alert' : 'status');
  message.textContent = value;
  message.hidden = false;
  message.focus();
}

function selection(content) {
  return collection === 'services' ? content.home.slides : content.home.featuredProjects;
}

function renderList() {
  const content = store.read();
  const services = new Map(content.services.map(service => [service.id, service.title]));
  rows.replaceChildren();
  for (const [index, record] of content[collection].entries()) {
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
    if (collection === 'services') {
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

    const actions = element('div', '', 'd-flex flex-wrap gap-2');
    const edit = button('Düzenle', 'btn btn-sm btn-outline-primary');
    const remove = button('Sil', 'btn btn-sm btn-outline-danger');
    edit.setAttribute('aria-label', record.title + ' kaydını düzenle');
    remove.setAttribute('aria-label', record.title + ' kaydını sil');
    edit.addEventListener('click', () => showForm(record, edit));
    remove.addEventListener('click', () => confirmAction(
      'Kayıt silinsin mi?',
      '“' + record.title + '” bu tarayıcıdaki demo içerikten silinecek.',
      'Sil',
      () => store.update(draft => removeCatalogRecord(draft, collection, record)),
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

function field(name, label, value, options = {}) {
  const { type = 'text', size = 'col-12', required = false, help, choices, ...attributes } = options;
  const wrapper = element('div', '', size);
  wrapper.dataset.field = name;
  const heading = element('label', label + (required ? ' *' : ''), 'form-label');
  const input = element(type === 'textarea' || type === 'select' ? type : 'input', '',
    type === 'select' ? 'form-select' : 'form-control');
  input.name = name;
  input.id = 'catalog-' + name;
  heading.htmlFor = input.id;
  if (input.tagName === 'INPUT') input.type = type;
  if (choices) {
    for (const [key, title] of Object.entries(choices)) {
      const option = element('option', title);
      option.value = key;
      input.append(option);
    }
  }
  input.value = value;
  input.required = required;
  for (const [key, attribute] of Object.entries(attributes)) input[key] = attribute;
  wrapper.append(heading, input);
  if (help) {
    const hint = element('div', help, 'form-text');
    hint.id = input.id + '-help';
    input.setAttribute('aria-describedby', hint.id);
    wrapper.append(hint);
  }
  return wrapper;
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

  function addImage({ path = '', alt = '' } = {}, focus = false) {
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
    grid.append(pathField, altField);
    item.append(grid, remove);
    gallery.append(item);
    add.disabled = gallery.children.length >= 100;
    if (focus) pathField.querySelector('input').focus();
  }

  group.append(gallery, add);
  if (images.length) images.forEach(image => addImage(image));
  else addImage();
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
        field('repoUrl', 'Depo adresi', record.repoUrl ?? '', {
          size: half, type: 'url', maxLength: 2048, spellcheck: false, help: 'İsteğe bağlı HTTPS adresi.'
        })
      );
    }
    featureSelection(content, current);
  }
  list.hidden = true;
  editor.hidden = false;
  formTitle.focus();
}

function closeForm() {
  editor.hidden = true;
  list.hidden = false;
  editing = null;
  fields.replaceChildren();
}

function clearError() {
  errorBox.hidden = true;
  for (const control of fields.querySelectorAll('[aria-invalid]')) {
    control.removeAttribute('aria-invalid');
    const descriptions = (control.getAttribute('aria-describedby') ?? '').split(' ').filter(id => id && id !== errorBox.id);
    if (descriptions.length) control.setAttribute('aria-describedby', descriptions.join(' '));
    else control.removeAttribute('aria-describedby');
  }
}

function showError(error) {
  errorBox.textContent = error instanceof CatalogFieldError || error instanceof RangeError
    ? error.message : 'İçerik doğrulanamadı. Alanları kontrol edin.';
  errorBox.hidden = false;
  const control = error.field && fields.querySelector('[data-field="' + error.field + '"] :is(input, textarea, select)');
  if (control) {
    control.setAttribute('aria-invalid', 'true');
    control.setAttribute('aria-describedby', [control.getAttribute('aria-describedby'), errorBox.id].filter(Boolean).join(' '));
    control.focus();
  } else {
    errorBox.focus();
  }
}

function formValues() {
  const data = new FormData(form);
  const values = Object.fromEntries([...data].map(([key, value]) => [key, value.trim()]));
  values.featured = data.has('featured');
  values.serviceIds = data.getAll('serviceIds');
  values.images = [...fields.querySelectorAll('[data-image-entry]')].map(row => ({
    path: row.querySelector('[name^="imagePath-"]').value.trim(),
    alt: row.querySelector('[name^="imageAlt-"]').value.trim()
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

function confirmAction(title, description, label, action, success) {
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('p').textContent = description;
  dialog.querySelector('[data-catalog-confirm-action]').textContent = label;
  pendingAction = { action, success };
  dialog.showModal();
}

dialog.addEventListener('cancel', () => { pendingAction = null; });
dialog.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const pending = pendingAction;
  pendingAction = null;
  dialog.close();
  if (event.submitter?.value !== 'confirm' || !pending) return;
  try {
    if (!pending.action()) throw new CatalogFieldError(unavailable);
    renderList();
    notify(pending.success);
  } catch (error) {
    notify(error instanceof CatalogFieldError ? error.message : 'Değişiklik kaydedilemedi.', true);
  }
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (save.disabled) return;
  clearError();
  const values = formValues();
  save.disabled = cancel.disabled = fields.inert = true;
  let failure;
  try {
    const existingImages = new Set((editing?.images ?? []).map(({ path }) => path));
    const draft = store.read();
    saveCatalogRecord(draft, collection, editing, values);
    const paths = new Set(values.images.map(({ path }) => path).filter(path => !existingImages.has(path)));
    if (paths.size) await Promise.all([...paths].map(verifyImage));
    if (!store.update(latest => saveCatalogRecord(latest, collection, editing, values))) {
      throw new CatalogFieldError(unavailable);
    }
  } catch (error) {
    failure = error;
  } finally {
    save.disabled = cancel.disabled = fields.inert = false;
  }
  if (failure) {
    showError(failure);
    return;
  }
  closeForm();
  renderList();
  notify('Kayıt bu tarayıcıya kaydedildi.');
});

cancel.addEventListener('click', () => {
  closeForm();
  (opener?.isConnected ? opener : listHeading).focus();
});
document.querySelector('[data-catalog-add]').addEventListener('click', event => showForm(null, event.currentTarget));
document.querySelector('[data-catalog-reset]').addEventListener('click', () => confirmAction(
  'Demo verileri sıfırlansın mı?',
  'Bu site için tarayıcıya kaydedilmiş tüm içerik değişiklikleri silinecek. Başlangıç verileri geri yüklenecek.',
  'Sıfırla', store.reset, 'Başlangıç demo verileri geri yüklendi.'
));

renderList();
