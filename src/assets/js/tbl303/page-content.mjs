import { CatalogFieldError, requiredText } from './catalog-content.mjs';
import { isHttpsUrl } from './content-schema.mjs';
import { siteNavigationDefaults } from './demo-content.mjs';
import { isFeedbackRecipient } from './feedback.mjs';

export const adminPath = 'admin/index.html';
export const homeAnnouncementIntroduction = 'TBL303 demo platformundan güncellemeler.';

export function siteNavigation(site, zone) {
  const defaults = zone === 'header'
    ? [...siteNavigationDefaults.header, siteNavigationDefaults.footer.find(link => link.path === adminPath)]
    : siteNavigationDefaults.footer;
  const current = site[zone].links;
  const fixed = defaults.map(link => ({
    ...link, label: current.find(item => item.path === link.path)?.label ?? link.label
  }));
  return [...fixed, ...current.filter(link => !defaults.some(item => item.path === link.path))];
}

function limitedText(value, field, label, max, optional = false) {
  if (optional && !value.trim()) return null;
  const result = requiredText(value, field, label);
  if (result.length > max) throw new CatalogFieldError(label + ' en fazla ' + max + ' karakter olabilir.', field);
  return result;
}

function optionalEmail(value, field, label) {
  if (!value) return null;
  if (!isFeedbackRecipient(value)) throw new CatalogFieldError(label + ' için geçerli bir e-posta adresi girin.', field);
  return value;
}

function configuredMap(values) {
  if (!values.mapLabel && !values.mapQuery) return null;
  const label = limitedText(values.mapLabel, 'mapLabel', 'Harita konumu adı', 160);
  const query = limitedText(values.mapQuery, 'mapQuery', 'Harita sorgusu', 400);
  if (/[<>\r\n]/.test(query) || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(query) || /[<>]/.test(label)) {
    throw new CatalogFieldError('Harita için açık adres veya koordinat girin.', 'mapQuery');
  }
  return { label, query, isDemo: values.mapDemo };
}

export function savePageContent(draft, page, values) {
  if (page === 'about') {
    Object.assign(draft.about, {
      description: requiredText(values.description, 'description', 'Hakkımızda'),
      mission: requiredText(values.mission, 'mission', 'Misyon'),
      vision: requiredText(values.vision, 'vision', 'Vizyon')
    });
    if (values.principles !== undefined) {
      const principles = values.principles.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      if (principles.length > 100) throw new CatalogFieldError('En fazla 100 ilke belirleyin.', 'principles');
      draft.about.principles = principles.map(line => requiredText(line, 'principles', 'İlke'));
    }
    return;
  }
  if (page === 'home') {
    draft.home.introduction = requiredText(values.introduction, 'introduction', 'Ana sayfa tanıtımı');
    draft.home.announcementIntroduction = requiredText(values.announcementIntroduction, 'announcementIntroduction', 'Duyuru bölümü açıklaması');
    if (values.aboutIntroduction) {
      draft.home.aboutIntroduction = requiredText(values.aboutIntroduction, 'aboutIntroduction', 'Platform hakkında kısa metin');
    } else {
      delete draft.home.aboutIntroduction;
    }
    return;
  }

  const { site } = draft;
  const phone = limitedText(values.phone, 'phone', 'Telefon', 40, true);
  if (phone && (!/^\+?[\d ().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    throw new CatalogFieldError('Telefon için 7–15 rakam ve geçerli ayırıcılar kullanın.', 'phone');
  }
  site.wordmark = limitedText(values.wordmark, 'wordmark', 'Marka adı', 24);
  site.header.links = siteNavigation(site, 'header').map((link, index) => ({
    ...link, label: limitedText(values['header-' + index] ?? link.label, 'header-' + index, 'Menü etiketi', 40)
  }));
  site.footer.links = siteNavigation(site, 'footer').map((link, index) => ({
    ...link, label: limitedText(values['footer-' + index] ?? link.label, 'footer-' + index, 'Alt menü etiketi', 40)
  }));
  site.footer.text = requiredText(values.footerText, 'footerText', 'Alt bilgi metni');
  site.footer.introduction = requiredText(values.footerIntroduction, 'footerIntroduction', 'Alt bilgi tanıtımı');
  site.footer.designer = limitedText(values.designer, 'designer', 'Tasarımcı bilgisi', 160, true);
  if (values.designerUrl !== undefined) {
    if (values.designerUrl && !isHttpsUrl(values.designerUrl)) {
      throw new CatalogFieldError('Tasarımcı için geçerli bir HTTPS bağlantısı girin.', 'designerUrl');
    }
    site.footer.designerUrl = values.designerUrl || null;
  }
  if (values.social.length > 100) throw new CatalogFieldError('En fazla 100 sosyal bağlantı ekleyin.', 'social');
  site.footer.social = values.social.map(({ label, url, id }) => {
    if (!isHttpsUrl(url)) {
      throw new CatalogFieldError('Sosyal bağlantı kullanıcı bilgisi içermeyen bir HTTPS adresi olmalı.', 'social-url-' + id);
    }
    return { label: limitedText(label, 'social-label-' + id, 'Sosyal bağlantı adı', 160), url };
  });
  site.contact = {
    address: limitedText(values.address, 'address', 'Açık adres', 400, true),
    phone,
    email: optionalEmail(values.email, 'email', 'İletişim e-postası'),
    map: configuredMap(values),
    feedbackRecipient: optionalEmail(values.feedbackRecipient, 'feedbackRecipient', 'Taslak alıcısı'),
    feedbackRepresentative: limitedText(values.feedbackRepresentative, 'feedbackRepresentative', 'Temsilci adı veya birimi', 160, true)
  };
}
