import { ensureCurrent, CatalogFieldError, requiredText } from './catalog-content.mjs';
import { attachmentSlot, isPickedAttachment } from './announcement-files.mjs';
import { isAnnouncementAsset, isDate } from './content-schema.mjs';

export function newestAnnouncements(announcements) {
  return [...announcements].sort((first, second) => {
    if (first.date === second.date) return 0;
    return first.date > second.date ? -1 : 1;
  });
}

export function announcementSummary({ summary, content }) {
  if (summary) return summary;
  const firstParagraph = content.trim().split(/\r?\n/)[0];
  return firstParagraph.length <= 160 ? firstParagraph : `${firstParagraph.slice(0, 157).trimEnd()}…`;
}

export function announcementAttachments({ attachment, attachments = [] }) {
  return attachment ? [attachment, ...attachments] : attachments;
}

function uniqueName(base, taken) {
  let name = base;
  for (let number = 2; taken.has(name); number++) name = base + '-' + number;
  return name;
}

export function editableAnnouncementAttachments(record) {
  return announcementAttachments(record).filter(file =>
    attachmentSlot(file) && (isPickedAttachment(file) || isAnnouncementAsset(file.path, file.mimeType)));
}

export function saveAnnouncement(draft, previous, values, attachments, legacyAttachment) {
  const records = draft.announcements;
  const index = previous ? ensureCurrent(records, previous) : records.length;
  if (!previous && records.length >= 100) throw new CatalogFieldError('En fazla 100 duyuru tutulabilir.');
  const title = requiredText(values.title, 'title', 'Başlık');
  if (!isDate(values.date)) throw new CatalogFieldError('Geçerli bir yayın tarihi seçin.', 'date');
  const announcement = {
    title,
    date: values.date,
    category: requiredText(values.category, 'category', 'Kategori'),
    summary: requiredText(values.summary, 'summary', 'Kısa özet'),
    content: requiredText(values.content, 'content', 'İçerik'),
    attachments
  };
  if (legacyAttachment) announcement.attachment = legacyAttachment;
  if (previous) {
    announcement.id = previous.id;
    announcement.slug = previous.slug;
  } else {
    const base = title.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 65).replace(/-$/, '') || 'duyuru';
    const all = [...draft.services, ...draft.projects, ...draft.units, ...records];
    announcement.slug = uniqueName(base, new Set(all.map(record => record.slug)));
    announcement.id = uniqueName('ann-' + base, new Set([...all, ...draft.statistics.series].map(record => record.id)));
  }
  records.splice(index, Number(Boolean(previous)), announcement);
}

export function removeAnnouncement(draft, previous) {
  if (draft.announcements.length <= 5) throw new CatalogFieldError('Ana sayfa için en az beş duyuru kalmalı.');
  draft.announcements.splice(ensureCurrent(draft.announcements, previous), 1);
}
