import { CatalogFieldError, requiredText, statusLabels } from './catalog-content.mjs';
import { isDate } from './content-schema.mjs';

export const recordGroups = [
  ['services', 'Hizmetler', 'stack'], ['projects', 'Projeler', 'folders'],
  ['units', 'Birimler', 'building'], ['announcements', 'Duyurular', 'speakerphone']
];

export function projectDistribution({ services, projects }) {
  const counts = new Map();
  for (const project of projects) counts.set(project.serviceId, (counts.get(project.serviceId) ?? 0) + 1);
  return services.map(service => ({ label: service.title, count: counts.get(service.id) ?? 0 }));
}

export function projectStatusDistribution({ projects }) {
  const counts = new Map();
  for (const { status } of projects) counts.set(status, (counts.get(status) ?? 0) + 1);
  return Object.entries(statusLabels).map(([status, label]) => ({ label, count: counts.get(status) ?? 0 }));
}

export const maxExampleValue = 1000000;

export function saveExampleStatistics(draft, periodText, rows) {
  const periods = periodText.split(',').map(value => value.trim());
  if (periods.length > 100 || !periods.every((period, index) =>
    /^[1-9]\d{3}-\d{2}$/.test(period) && isDate(period + '-01') && (!index || periods[index - 1] < period)
  )) {
    throw new CatalogFieldError('1–100 benzersiz ayı YYYY-AA biçiminde, eskiden yeniye ve virgülle ayırarak girin.', 'periods');
  }
  if (!rows.length || rows.length > 100) {
    throw new CatalogFieldError('En az bir, en fazla 100 örnek seri girin.');
  }
  const usedIds = new Set(['services', 'projects', 'units', 'announcements'].flatMap(key => draft[key].map(record => record.id)));
  const previousIds = new Set(draft.statistics.series.map(series => series.id));
  const reservedIds = new Set([...usedIds, ...previousIds]);
  const labels = new Set();
  let nextId = 1;
  const series = rows.map(({ id, label, values, key }) => {
    const title = requiredText(label, 'label-' + key, 'Seri etiketi');
    const normalized = title.toLocaleLowerCase('tr-TR');
    if (title.length > 60 || labels.has(normalized)) {
      throw new CatalogFieldError('Seri etiketi benzersiz ve en fazla 60 karakter olmalı.', 'label-' + key);
    }
    labels.add(normalized);
    const tokens = values.split(',').map(value => value.trim());
    if (tokens.length !== periods.length || tokens.some(value => !/^\d+$/.test(value) || Number(value) > maxExampleValue)) {
      throw new CatalogFieldError('Her ay için virgülle ayrılmış 0–1.000.000 arasında bir tam sayı girin.', 'values-' + key);
    }
    if (!previousIds.has(id) || usedIds.has(id)) {
      do { id = 'stat-' + nextId++; } while (reservedIds.has(id));
      reservedIds.add(id);
    }
    usedIds.add(id);
    return { id, label: title, values: tokens.map(Number) };
  });
  draft.statistics = { periods, series };
}
