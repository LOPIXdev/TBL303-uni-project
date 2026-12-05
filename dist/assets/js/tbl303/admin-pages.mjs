import { createContentStore } from './content-store.mjs';
import { CatalogFieldError } from './catalog-content.mjs';
import { homeAnnouncementIntroduction, savePageContent, siteNavigation } from './page-content.mjs';
import { button, clearError, contentChanged, element, field, notify, showError, unavailable } from './admin-ui.mjs';

const store = createContentStore();
const page = document.body.dataset.page;
const siteRoot = new URL('../../../', import.meta.url);
const form = document.querySelector('[data-page-editor]');
const fields = form.querySelector('[data-editor-fields]');
const errorBox = form.querySelector('[data-editor-error]');
const half = 'col-12 col-md-6';
const paragraph = { type: 'textarea', rows: 4, maxLength: 4000, required: true };
let original;
let socialSequence;

function section(title) {
  const card = element('section', '', 'card mb-3');
  const heading = element('div', '', 'card-header');
  heading.append(element('h2', title, 'h5 mb-0'));
  const body = element('div', '', 'card-body');
  const grid = element('div', '', 'row gy-3');
  body.append(grid);
  card.append(heading, body);
  fields.append(card);
  return grid;
}

function socialFields(social) {
  const grid = section('Sosyal bağlantılar');
  grid.classList.add('d-block');
  const list = element('div', '', 'd-grid gap-2 mb-2');
  const add = button('Sosyal bağlantı ekle', 'btn btn-outline-primary');

  function addRow({ label = '', url = '' } = {}, focus = false) {
    const id = ++socialSequence;
    const row = element('div', '', 'row gy-2 align-items-end');
    row.dataset.socialId = String(id);
    const labelField = field('social-label-' + id, 'Bağlantı adı', label, { size: 'col-12 col-lg-4', maxLength: 160, required: true });
    const controls = element('div', '', 'col-12 col-lg-3');
    const remove = button('Kaldır', 'btn btn-outline-danger');
    remove.addEventListener('click', () => {
      row.remove();
      add.disabled = false;
      add.focus();
    });
    controls.append(remove);
    row.append(labelField,
      field('social-url-' + id, 'HTTPS adresi', url, { size: 'col-12 col-lg-5', type: 'url', maxLength: 2048, required: true }),
      controls);
    list.append(row);
    add.disabled = list.children.length >= 100;
    if (focus) labelField.querySelector('input').focus();
  }

  social.forEach(link => addRow(link));
  add.addEventListener('click', () => addRow({}, true));
  grid.append(list, add);
}

function navigationFields(site, zone, title) {
  const grid = section(title);
  for (const [index, link] of siteNavigation(site, zone).entries()) {
    grid.append(field(zone + '-' + index, 'Bağlantı etiketi ' + (index + 1), link.label,
      { size: half, maxLength: 40, required: true, help: link.path }));
  }
}

function renderSite({ site }) {
  const { contact, footer } = site;
  section('Marka ve alt bilgi').append(
    field('wordmark', 'Üst ve alt bilgi marka adı', site.wordmark, { size: half, maxLength: 24, required: true }),
    field('designer', 'Tasarımcı bilgisi', footer.designer ?? '', { size: half, maxLength: 160 }),
    field('designerUrl', 'Tasarımcı bağlantısı', footer.designerUrl ?? '', { type: 'url', maxLength: 2048 }),
    field('footerIntroduction', 'Alt bilgi tanıtımı', footer.introduction, paragraph),
    field('footerText', 'Alt bilgi metni', footer.text, { maxLength: 4000, required: true })
  );
  navigationFields(site, 'header', 'Üst menü etiketleri');
  navigationFields(site, 'footer', 'Alt menü etiketleri');
  section('İletişim ve taslak alıcısı').append(
    field('address', 'Açık adres', contact.address ?? '', { type: 'textarea', rows: 2, maxLength: 400 }),
    field('phone', 'Telefon', contact.phone ?? '', { type: 'tel', size: half, maxLength: 40 }),
    field('email', 'İletişim e-postası', contact.email ?? '', { type: 'email', size: half, maxLength: 254 }),
    field('feedbackRepresentative', 'Temsilci adı veya birimi', contact.feedbackRepresentative ?? '', {
      size: half, maxLength: 160, help: 'Örneğin, Müşteri İlişkileri.'
    }),
    field('feedbackRecipient', 'Taslak alıcısının e-postası', contact.feedbackRecipient ?? '', {
      type: 'email', size: half, maxLength: 254, help: 'Yalnızca kullanımına onay verilmiş bir adres girin. Ziyaretçi kendi e-posta uygulamasında bir taslak açabilir.'
    })
  );
  const mapDemo = element('label', '', 'form-check ms-2');
  const check = element('input', '', 'form-check-input');
  check.type = 'checkbox';
  check.name = 'mapDemo';
  check.checked = contact.map?.isDemo ?? true;
  mapDemo.append(check, element('span', 'Örnek konum olarak göster', 'form-check-label'));
  section('Harita konumu').append(
    field('mapLabel', 'Harita konumu adı', contact.map?.label ?? '', { size: half, maxLength: 160 }),
    field('mapQuery', 'Adres veya koordinat', contact.map?.query ?? '', {
      size: half, maxLength: 400, help: 'Haritayı kaldırmak için bu alanı ve konum adını boş bırakın.'
    }),
    mapDemo
  );
  socialFields(footer.social);
}

function renderHome({ home }) {
  section('Ana sayfa metinleri').append(
    field('introduction', 'Ana sayfa tanıtımı', home.introduction, paragraph),
    field('announcementIntroduction', 'Duyuru bölümü açıklaması', home.announcementIntroduction ?? homeAnnouncementIntroduction, paragraph),
    field('aboutIntroduction', 'Platform hakkında kısa metin', home.aboutIntroduction ?? '', {
      ...paragraph, required: false, help: 'Boş bırakırsanız Hakkımızda metni kullanılır.'
    })
  );
  const links = section('Slider ve öne çıkan içerikler');
  const actions = element('nav', '', 'd-flex flex-wrap gap-2');
  actions.setAttribute('aria-label', 'Ana sayfa seçimleri');
  for (const [label, path] of [
    ['Hizmet slider sırasını düzenle', 'admin/hizmetler/index.html'],
    ['Öne çıkan projeleri düzenle', 'admin/projeler/index.html']
  ]) {
    const link = element('a', label, 'btn btn-outline-primary');
    link.href = new URL(path, siteRoot).href;
    actions.append(link);
  }
  links.append(actions);
}

function renderAbout({ about }) {
  section('Kurumsal metinler').append(
    field('description', 'Hakkımızda', about.description, paragraph),
    field('mission', 'Misyon', about.mission, paragraph),
    field('vision', 'Vizyon', about.vision, paragraph),
    field('principles', 'İlkeler', (about.principles ?? []).join('\n'), {
      ...paragraph, required: false, help: 'Her satıra bir ilke yazın.'
    })
  );
}

function editableSection(content) {
  if (page === 'site') return content.site;
  if (page === 'about') return content.about;
  const { introduction, announcementIntroduction, aboutIntroduction } = content.home;
  return { introduction, announcementIntroduction, aboutIntroduction };
}

function render() {
  const content = store.read();
  original = JSON.stringify(editableSection(content));
  socialSequence = 0;
  errorBox.hidden = true;
  fields.replaceChildren();
  const renderSection = { site: renderSite, home: renderHome, about: renderAbout }[page];
  renderSection(content);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  clearError(fields, errorBox);
  const data = new FormData(form);
  const values = Object.fromEntries([...data].map(([key, value]) => [key, value.trim()]));
  values.mapDemo = data.has('mapDemo');
  values.social = [...fields.querySelectorAll('[data-social-id]')].map(row => {
    const id = row.dataset.socialId;
    return { id, label: values['social-label-' + id], url: values['social-url-' + id] };
  });
  try {
    if (!store.update(draft => {
      if (original !== JSON.stringify(editableSection(draft))) {
        throw new CatalogFieldError('Bu bölüm başka bir sekmede değişti. Güncel değerleri görmek için “İptal” düğmesini kullanın.');
      }
      savePageContent(draft, page, values);
    })) throw new CatalogFieldError(unavailable);
    contentChanged();
    notify('İçerik bu tarayıcıya kaydedildi.');
  } catch (error) {
    showError(fields, errorBox, error);
  }
});

form.querySelector('[data-editor-cancel]').addEventListener('click', () => {
  render();
  notify('Taslak değişiklikler iptal edildi.');
});
window.addEventListener('tbl303:content-changed', render);
render();
