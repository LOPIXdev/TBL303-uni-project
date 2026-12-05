import { isContentText, isHttpsUrl, isImagePath, isProjectVideoPath, isSlug } from './content-schema.mjs';

export const statusLabels = { planned: 'Plan / konsept', 'in-progress': 'Geliştirme / araştırma', completed: 'Prototip tamamlandı', archived: 'Arşiv' };
export const projectKindLabels = { demo: 'Demo proje', concept: 'Kavramsal proje', real: 'Gerçek proje' };
export const priceKindLabels = { example: 'Örnek ücret', verified: 'Doğrulanmış ücret' };
export const catalogDetails = {
  services: 'ziyaretci/hizmetler/detay/index.html',
  projects: 'ziyaretci/projeler/detay/index.html',
  units: 'ziyaretci/birimler/detay/index.html',
  announcements: 'ziyaretci/duyurular/detay/index.html'
};
export const legacyUnitSlugs = { 'urun-tasarimi': 'unit-1', 'veri-ve-bilgi': 'unit-2', 'kalite-ve-test': 'unit-3' };
export const projectKind = project => project.kind ?? (project.isDemo ? 'demo' : 'real');

const minimumRecords = 3;
const maxEntries = 100;
const selectionKeys = { services: 'slides', projects: 'featuredProjects' };

export class CatalogFieldError extends Error {
  constructor(message, field) {
    super(message);
    this.field = field;
  }
}

export function requiredText(raw, field, label) {
  const value = raw.trim();
  if (!isContentText(value)) throw new CatalogFieldError(`${label} için 1–4000 karakter girin.`, field);
  return value;
}

function lines(raw, field, label) {
  const entries = raw.split(/\r?\n/).map(value => value.trim()).filter(Boolean);
  if (entries.length > maxEntries || !entries.every(isContentText)) {
    throw new CatalogFieldError(`${label} için en fazla 100 satır ve satır başına 4000 karakter girin.`, field);
  }
  return entries;
}

function choice(value, labels, field, message) {
  if (!Object.hasOwn(labels, value)) throw new CatalogFieldError(message, field);
  return value;
}

function position(raw, max, field) {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > max) {
    throw new CatalogFieldError(`Sıra 1 ile ${max} arasında bir tam sayı olmalı.`, field);
  }
  return value - 1;
}

function validateIdentity(draft, collection, values) {
  const { id, slug } = values;
  const records = [...draft.services, ...draft.projects, ...draft.units, ...draft.announcements];
  if (!isSlug(id)) throw new CatalogFieldError('ID için küçük ASCII harfler, rakamlar ve tekli kısa çizgiler kullanın.', 'id');
  if (!isSlug(slug)) throw new CatalogFieldError('Slug için küçük ASCII harfler, rakamlar ve tekli kısa çizgiler kullanın.', 'slug');
  if ([...records, ...draft.statistics.series].some(record => record.id === id) ||
    (collection === 'units' && Object.values(legacyUnitSlugs).includes(id))) {
    throw new CatalogFieldError('Bu ID kullanımda veya önceki bir adrese ayrılmış.', 'id');
  }
  if (records.some(record => record.slug === slug) ||
    (collection === 'units' && Object.hasOwn(legacyUnitSlugs, slug))) {
    throw new CatalogFieldError('Bu slug kullanımda veya önceki bir adrese ayrılmış.', 'slug');
  }
}

export function ensureCurrent(records, previous) {
  const index = records.findIndex(record => record.id === previous.id);
  if (index < 0 || JSON.stringify(records[index]) !== JSON.stringify(previous)) {
    throw new CatalogFieldError('Kayıt başka bir sekmede değişti. Listeyi yenileyip tekrar deneyin.');
  }
  return index;
}

function featureFields(values, collection) {
  if (values.images.length > maxEntries || (collection === 'services' && !values.images.length)) {
    throw new CatalogFieldError(collection === 'services' ? '1–100 yerel görsel ekleyin.' : 'En fazla 100 yerel görsel ekleyin.', 'images');
  }
  const images = values.images.map(({ path, alt, caption }) => {
    if (!isImagePath(path)) {
      throw new CatalogFieldError('Görsel yolu assets/images/ altında bir görsel dosyası olmalı.', 'images');
    }
    const image = { path, alt: requiredText(alt, 'images', 'Görsel alternatif metni') };
    if (caption) image.caption = requiredText(caption, 'images', 'Görsel altyazısı');
    return image;
  });
  return {
    summary: requiredText(values.summary, 'summary', 'Kısa açıklama'),
    features: lines(values.features, 'features', 'Özellikler'),
    images
  };
}

function updateSelection(draft, collection, id, values) {
  const key = selectionKeys[collection];
  const selected = draft.home[key];
  const next = selected.filter(target => target !== id);
  if (values.featured) {
    next.splice(position(values.featurePosition, next.length + 1, 'featurePosition'), 0, id);
  } else if (collection === 'services' && selected.includes(id) && next.length < minimumRecords) {
    throw new CatalogFieldError('Slider en az üç hizmet içermeli. Önce başka bir hizmeti slider’a ekleyin.', 'featured');
  }
  draft.home[key] = next;
}

export function saveCatalogRecord(draft, collection, previous, values) {
  const records = draft[collection];
  const index = previous ? ensureCurrent(records, previous) : records.length;
  if (!previous) {
    if (records.length >= maxEntries) throw new CatalogFieldError('Bu bölümde en fazla 100 kayıt tutulabilir.');
    validateIdentity(draft, collection, values);
  }
  const record = {
    id: previous?.id ?? values.id, slug: previous?.slug ?? values.slug,
    title: requiredText(values.title, 'title', 'Başlık'),
    description: requiredText(values.description, 'description', 'Açıklama')
  };
  let target = index;
  if (collection === 'units') {
    if (values.serviceIds.some(id => !draft.services.some(service => service.id === id))) {
      throw new CatalogFieldError('İlişkili hizmetler değişti. Formu yeniden açın.', 'serviceIds');
    }
    record.activities = lines(values.activities, 'activities', 'Faaliyet alanları');
    record.serviceIds = values.serviceIds;
  } else {
    Object.assign(record, featureFields(values, collection));
    if (collection === 'services') {
      const amount = Number(values.amount.replace(',', '.'));
      if (!/^\d+(?:[.,]\d{1,2})?$/.test(values.amount) || !Number.isSafeInteger(Math.round(amount * 100))) {
        throw new CatalogFieldError('Ücret için sıfır veya pozitif bir tutar ve en fazla iki ondalık basamak girin.', 'amount');
      }
      record.price = { amount, currency: 'TRY', kind: choice(values.priceKind, priceKindLabels, 'priceKind', 'Ücret türünü seçin.') };
      target = position(values.order, records.length + Number(!previous), 'order');
    } else {
      if (!draft.services.some(service => service.id === values.serviceId)) {
        throw new CatalogFieldError('Listeden geçerli bir hizmet seçin.', 'serviceId');
      }
      if (values.repoUrl && !isHttpsUrl(values.repoUrl)) {
        throw new CatalogFieldError('Depo adresi kullanıcı bilgisi içermeyen geçerli bir HTTPS URL’si olmalı.', 'repoUrl');
      }
      record.serviceId = values.serviceId;
      record.kind = choice(values.kind, projectKindLabels, 'kind', 'Proje türünü seçin.');
      record.status = choice(values.status, statusLabels, 'status', 'Proje durumunu seçin.');
      record.repoUrl = values.repoUrl || null;
      for (const [key, label] of [['stage', 'Durum açıklaması'], ['slogan', 'Slogan']]) {
        if (values[key]) record[key] = requiredText(values[key], key, label);
      }
      if (values.technologies) record.technologies = lines(values.technologies, 'technologies', 'Teknolojiler');
      if (values.videoPath) {
        if (!isProjectVideoPath(values.videoPath)) {
          throw new CatalogFieldError('Video yolu assets/images/tbl303/portfolio/ altında bir MP4 dosyası olmalı.', 'videoPath');
        }
        record.video = { path: values.videoPath, caption: requiredText(values.videoCaption, 'videoCaption', 'Video açıklaması') };
      }
    }
    updateSelection(draft, collection, record.id, values);
  }
  records.splice(index, Number(Boolean(previous)));
  records.splice(target, 0, record);
}

export function removeCatalogRecord(draft, collection, previous) {
  const records = draft[collection];
  const index = ensureCurrent(records, previous);
  if (collection === 'services') {
    if (records.length <= minimumRecords) throw new CatalogFieldError('Katalogda en az üç hizmet kalmalı.');
    if (draft.projects.some(project => project.serviceId === previous.id) ||
      draft.units.some(unit => unit.serviceIds?.includes(previous.id))) {
      throw new CatalogFieldError('Bu hizmet bir projeye veya birime bağlı. Silmeden önce ilişkili kayıtları düzenleyin.');
    }
    if (draft.home.slides.includes(previous.id) && draft.home.slides.length <= minimumRecords) {
      throw new CatalogFieldError('Slider’da en az üç hizmet kalmalı. Önce başka bir hizmeti slider’a ekleyin.');
    }
  }
  if (collection === 'units' && records.length <= minimumRecords) {
    throw new CatalogFieldError('Katalogda en az üç birim kalmalı.');
  }
  const key = selectionKeys[collection];
  if (key) draft.home[key] = draft.home[key].filter(id => id !== previous.id);
  records.splice(index, 1);
}
