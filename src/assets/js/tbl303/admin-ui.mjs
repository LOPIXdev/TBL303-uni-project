import { CatalogFieldError } from './catalog-content.mjs';
import { createContentStore } from './content-store.mjs';

const store = createContentStore();
const message = document.querySelector('[data-catalog-message]');
const dialog = document.querySelector('[data-catalog-confirm]');
let pendingAction;

export const unavailable = 'Tarayıcı depolamasına yazılamadı. Tarayıcı ayarlarını ve kullanılabilir alanı kontrol edin.';

export function contentChanged() {
  window.dispatchEvent(new Event('tbl303:content-changed'));
}

export function element(tag, value = '', classes = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (classes) node.className = classes;
  return node;
}

export function button(value, classes) {
  const node = element('button', value, classes);
  node.type = 'button';
  return node;
}

export function notify(value, failure = false) {
  message.className = 'alert alert-' + (failure ? 'danger' : 'success');
  message.setAttribute('role', failure ? 'alert' : 'status');
  message.textContent = value;
  message.hidden = false;
  message.focus();
}

export function field(name, label, value, options = {}) {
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

export function clearError(fields, errorBox) {
  errorBox.hidden = true;
  for (const control of fields.querySelectorAll('[aria-invalid]')) {
    const ids = (control.getAttribute('aria-describedby') ?? '').split(' ');
    if (!ids.includes(errorBox.id)) continue;
    control.removeAttribute('aria-invalid');
    const descriptions = ids.filter(id => id && id !== errorBox.id);
    if (descriptions.length) control.setAttribute('aria-describedby', descriptions.join(' '));
    else control.removeAttribute('aria-describedby');
  }
}

export function showError(fields, errorBox, error) {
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

export function confirmAction(title, description, label, action, success) {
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
    contentChanged();
    notify(pending.success);
  } catch (error) {
    notify(error instanceof CatalogFieldError ? error.message : 'Değişiklik kaydedilemedi.', true);
  }
});

document.querySelector('[data-catalog-reset]').addEventListener('click', () => confirmAction(
  'Demo verileri sıfırlansın mı?',
  'Bu site için tarayıcıya kaydedilmiş tüm içerik değişiklikleri silinecek. Açık formdaki taslak da temizlenecek. Başlangıç verileri geri yüklenecek.',
  'Sıfırla', store.reset, 'Başlangıç demo verileri geri yüklendi.'
));
