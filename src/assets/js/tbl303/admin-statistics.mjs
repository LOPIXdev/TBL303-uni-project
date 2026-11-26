import { createContentStore } from './content-store.mjs';
import { button, clearError, contentChanged, element, field, notify, showError, unavailable } from './admin-ui.mjs';
import { CatalogFieldError } from './catalog-content.mjs';
import { saveExampleStatistics } from './statistics.mjs';

const store = createContentStore();
const form = document.querySelector('[data-statistics-form]');
const fields = form.querySelector('[data-statistics-fields]');
const errorBox = form.querySelector('[data-statistics-error]');
let original;

function render() {
  const statistics = store.read().statistics;
  original = JSON.stringify(statistics);
  errorBox.hidden = true;
  const periods = field('periods', 'Aylar', statistics.periods.join(', '), {
    type: 'textarea', rows: 2, required: true, help: 'Örnek 2026-08, 2026-09, 2026-10.'
  });
  const rows = element('div', '', 'd-grid gap-2 mt-3');
  const add = button('Seri ekle', 'btn btn-outline-primary mt-2');
  let sequence = 0;

  function addRow(series = { label: '', values: [] }, focus = false) {
    const key = String(++sequence);
    const row = element('div', '', 'border rounded p-3');
    row.dataset.seriesKey = key;
    row.dataset.seriesId = series.id ?? '';
    const grid = element('div', '', 'row gy-2 align-items-end');
    const label = field('label-' + key, 'Seri etiketi', series.label, {
      size: 'col-12 col-lg-4', maxLength: 60, required: true
    });
    grid.append(label, field('values-' + key, 'Aylık değerler (adet)', series.values.join(', '), {
      size: 'col-12 col-lg-8', type: 'textarea', rows: 2, required: true, help: 'Aylarla aynı sırada, virgülle ayrılmış tam sayılar.'
    }));
    const remove = button('Seriyi kaldır', 'btn btn-sm btn-outline-danger mt-2');
    remove.addEventListener('click', () => {
      row.remove();
      add.disabled = false;
      add.focus();
    });
    row.append(grid, remove);
    rows.append(row);
    add.disabled = rows.children.length >= 100;
    if (focus) label.querySelector('input').focus();
  }

  for (const series of statistics.series) addRow(series);
  if (!statistics.series.length) addRow();
  add.addEventListener('click', () => addRow(undefined, true));
  fields.replaceChildren(periods, rows, add);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  clearError(fields, errorBox);
  const values = new FormData(form);
  const rows = [...fields.querySelectorAll('[data-series-key]')].map(({ dataset }) => ({
    key: dataset.seriesKey, id: dataset.seriesId,
    label: values.get('label-' + dataset.seriesKey), values: values.get('values-' + dataset.seriesKey)
  }));
  try {
    if (!store.update(draft => {
      if (JSON.stringify(draft.statistics) !== original) {
        throw new CatalogFieldError('Seriler başka bir sekmede değişti. Güncel değerleri açmak için “İptal” düğmesini kullanın.');
      }
      saveExampleStatistics(draft, values.get('periods'), rows);
    })) throw new CatalogFieldError(unavailable);

    contentChanged();
    notify('Örnek seriler bu tarayıcıya kaydedildi.');
  } catch (error) {
    showError(fields, errorBox, error);
  }
});

form.querySelector('[data-statistics-cancel]').addEventListener('click', () => {
  render();
  notify('Taslak değişiklikler iptal edildi.');
});
window.addEventListener('tbl303:content-changed', render);
render();
