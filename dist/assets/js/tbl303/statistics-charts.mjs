import { createContentStore, STORAGE_KEY } from './content-store.mjs';
import { projectDistribution, projectStatusDistribution, recordGroups } from './statistics.mjs';

const root = document.querySelector('[data-statistics]');
const store = createContentStore();
const months = new Intl.DateTimeFormat('tr-TR', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const number = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 });
const colors = ['#4435ad', '#007a78', '#a44520', '#244c9e', '#8b326d', '#556922'];
const barLimit = 10;
const lineLimit = colors.length;
const charts = [];
let pending = Promise.resolve();

function element(tag, text = '', classes = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (classes) node.className = classes;
  return node;
}

function dataTable(caption, headers, rows) {
  const details = element('details', '', 'mt-3');
  details.append(element('summary', 'Veri tablosunu göster'));
  const scroll = element('div', '', 'table-responsive mt-2');
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', caption);
  const table = element('table', '', 'table align-middle mb-0');
  table.append(element('caption', caption, 'visually-hidden'));
  const head = table.createTHead().insertRow();
  for (const name of headers) {
    const cell = element('th', name);
    cell.scope = 'col';
    head.append(cell);
  }
  const body = table.createTBody();
  for (const [label, ...values] of rows) {
    const row = body.insertRow();
    const heading = element('th', label);
    heading.scope = 'row';
    row.append(heading);
    for (const value of values) row.insertCell().textContent = number.format(value);
  }
  scroll.append(table);
  details.append(scroll);
  return details;
}

function panel(title, description) {
  const card = element('section', '', 'card mb-0 h-100');
  const body = element('div', '', 'card-body platform-chart-panel');
  body.append(element('h2', title, 'h5'), element('p', description, 'text-muted'));
  const column = element('div', '', 'col-12 col-xxl-6');
  card.append(body);
  column.append(card);
  return { column, body };
}

function plot(body, options) {
  const container = element('div', '', 'platform-chart');
  container.setAttribute('aria-hidden', 'true');
  container.inert = true;
  body.append(container);
  return async () => {
    let chart;
    try {
      chart = new globalThis.ApexCharts(container, {
        chart: {
          type: options.type, height: options.height, toolbar: { show: false },
          animations: { enabled: false }, zoom: { enabled: false }
        },
        colors, dataLabels: { enabled: false }, legend: { show: false }, tooltip: { enabled: false },
        xaxis: options.xaxis, yaxis: options.yaxis, series: options.series,
        ...options.styles
      });
      await chart.render();
      charts.push(chart);
    } catch {
      chart?.destroy();
      container.replaceWith(element('p', 'Grafik açılamadı. Değerleri veri tablosundan inceleyebilirsiniz.', 'text-muted'));
    }
  };
}

function countAxis(peak) {
  const step = Math.max(1, Math.ceil(peak / 5));
  const intervals = Math.max(1, Math.ceil(peak / step));
  return {
    min: 0, max: intervals * step, tickAmount: intervals, decimalsInFloat: 0,
    labels: { formatter: value => number.format(Math.round(value)) }
  };
}

function categoryLines(label, fallback) {
  // ApexCharts reads labels as markup in some paths. Exact names remain available in the HTML data table.
  const safe = label.replace(/[^\p{L}\p{M}\p{N} ()/+-]/gu, ' ').trim() || fallback;
  const lines = safe.match(/.{1,18}(?:\s+|$)|.{1,18}/gu).map(part => part.trim()).filter(Boolean);
  return lines.length > 3 ? [...lines.slice(0, 2), lines[2].slice(0, 15) + '…'] : lines;
}

function distributionPanel(data, { title, description, category, empty }) {
  const { column, body } = panel(title, description);
  let render;
  if (!data.length || data.every(({ count }) => count === 0)) {
    body.append(element('p', empty));
  } else {
    const visible = [...data].sort((a, b) => b.count - a.count).slice(0, barLimit);
    if (data.length > barLimit) body.append(element('p', 'Grafikte en çok projeye sahip 10 kategori gösteriliyor. Tüm kategoriler tabloda yer alır.', 'small text-muted'));
    const categories = visible.map(({ label }) => categoryLines(label, category));
    render = plot(body, {
      type: 'bar', height: Math.max(235, 65 + 53 * visible.length),
      xaxis: { categories, ...countAxis(visible[0].count) },
      yaxis: { labels: { maxWidth: 144 } },
      series: [{ name: 'Proje adedi', data: visible.map(item => item.count) }],
      styles: { plotOptions: { bar: { horizontal: true, borderRadius: 3 } } }
    });
  }
  if (data.length) body.append(dataTable(title, [category, 'Proje adedi'], data.map(({ label, count }) => [label, count])));
  return { column, render };
}

function seriesPanel({ statistics }) {
  const { periods, series } = statistics;
  const { column, body } = panel('Temsili geliştirme senaryosu', 'Örnek iş akışı ve test senaryosu adetleri.');
  if (!periods.length || !series.length) {
    body.append(element('p', 'Henüz dönemsel örnek veri bulunmuyor.'));
    return { column };
  }
  const labels = periods.map(period => months.format(new Date(period + '-01T00:00:00Z')));
  body.append(element('p', 'Dönem ' + (labels.length === 1 ? labels[0] : labels[0] + ' – ' + labels.at(-1)), 'fw-semibold'));
  if (periods.length === 1) body.append(element('p', 'Tek dönem bulunduğu için değerler nokta olarak gösteriliyor.', 'small text-muted'));
  const visible = series.slice(0, lineLimit);
  if (series.length > lineLimit) body.append(element('p', 'Grafikte ilk altı seri, tabloda tüm seriler yer alır.', 'small text-muted'));
  const legend = element('ul', '', 'list-unstyled d-flex flex-wrap gap-2 small');
  for (const [index, entry] of visible.entries()) {
    const item = element('li', '', 'd-flex align-items-center gap-1');
    const swatch = element('span', '', 'platform-chart-swatch');
    swatch.style.backgroundColor = colors[index];
    item.append(swatch, element('span', entry.label));
    legend.append(item);
  }
  body.append(legend);
  const peak = Math.max(...visible.flatMap(entry => entry.values));
  const zero = peak === 0;
  if (zero) body.append(element('p', 'Grafikte gösterilen döneme ait tüm değerler 0 adettir.', 'small text-muted'));
  const render = plot(body, {
    type: 'line', height: 285, xaxis: { categories: labels, tickAmount: Math.min(labels.length, 5), labels: { rotate: 0 } },
    yaxis: countAxis(peak),
    series: visible.map((entry, index) => ({ name: 'Seri ' + (index + 1), data: entry.values })),
    styles: { stroke: { curve: 'straight', width: 2, dashArray: [0, 5, 2, 8, 3, 6] },
      markers: { size: labels.length <= 12 ? 4 : 0 } }
  });
  body.append(dataTable('Aylık temsili seri değerleri (adet)', ['Dönem', ...series.map(entry => entry.label)],
    labels.map((label, index) => [label, ...series.map(entry => entry.values[index])])));
  return { column, render };
}

function counts(content) {
  const row = element('dl', '', 'row g-3 mb-4');
  for (const [key, label] of recordGroups) {
    const column = element('div', '', 'col-6 col-lg-3');
    const card = element('div', '', 'card card-body mb-0 h-100');
    card.append(element('dt', label), element('dd', String(content[key].length), 'platform-admin-count mb-0'));
    column.append(card);
    row.append(column);
  }
  return row;
}

function destroy() {
  for (const chart of charts.splice(0)) chart.destroy();
}

function refresh() {
  pending = pending.then(async () => {
    destroy();
    const content = store.read();
    const panels = [
      distributionPanel(projectDistribution(content), {
        title: 'Hizmete göre proje dağılımı', description: 'Kayıtlar bağlı oldukları hizmete göre sayılır.',
        category: 'Hizmet', empty: 'Hizmetlere bağlı proje kaydı bulunmuyor.'
      }),
      seriesPanel(content),
      distributionPanel(projectStatusDistribution(content), {
        title: 'Duruma göre proje dağılımı', description: 'Arşiv kayıtları ve tamamlanan prototip çekirdekleri ayrı sayılır.',
        category: 'Durum', empty: 'Henüz proje kaydı bulunmuyor.'
      })
    ];
    const row = element('div', '', 'row g-3');
    row.append(...panels.map(panel => panel.column));
    root.replaceChildren(...(document.body.dataset.audience === 'visitor' ? [counts(content)] : []), row);
    await Promise.all(panels.map(panel => panel.render?.()));
  });
}

if (root) {
  refresh();
  window.addEventListener('tbl303:content-changed', refresh);
  window.addEventListener('storage', event => { if (event.key === STORAGE_KEY || event.key === null) refresh(); });
  window.addEventListener('pagehide', () => { pending = pending.then(destroy); });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
}
