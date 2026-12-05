import { SCHEMA_VERSION } from './demo-content.mjs';
import { isFeedbackRecipient } from './feedback.mjs';
import { attachmentSlot, isPickedAttachment } from './announcement-files.mjs';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ROUTE = /^(?:[a-z0-9-]+\/)*index\.html$/;
const IMAGE = /^assets\/images\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/i;
const VIDEO = /^assets\/images\/tbl303\/portfolio\/[a-z0-9-]+\.mp4$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export const isSlug = value => typeof value === 'string' && value.length <= 80 && SLUG.test(value);
export const isRoutePath = value => typeof value === 'string' && ROUTE.test(value);
export const isImagePath = value => typeof value === 'string' && IMAGE.test(value);
export const isProjectVideoPath = value => typeof value === 'string' && VIDEO.test(value);

export const isHttpsUrl = value => {
  if (typeof value !== 'string' || value.length > 2048 || !/^https:\/\/[^\s\\]+$/i.test(value)) return false;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
};

export function isDate(value) {
  return typeof value === 'string' && DATE.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export const isContentText = value => typeof value === 'string' && value.length <= 4000 && value.trim().length > 0;
const text = isContentText;
const list = validator => value => Array.isArray(value) && value.length <= 100 && Array.from(value).every(validator);
const nullable = validator => value => value === null || validator(value);
const oneOf = (...options) => value => options.includes(value);
const nonNegative = value => Number.isFinite(value) && value >= 0;
const size = value => Number.isSafeInteger(value) && value >= 0;

const record = (fields, optional = {}) => value =>
  value !== null && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).every(key => Object.hasOwn(fields, key) || Object.hasOwn(optional, key)) &&
  Object.entries(optional).every(([key, validate]) => !Object.hasOwn(value, key) || validate(value[key])) &&
  Object.entries(fields).every(([key, validate]) => Object.hasOwn(value, key) && validate(value[key]));

const item = { id: isSlug, slug: isSlug, title: text };
const describedItem = { ...item, description: text };
const contactFields = { email: nullable(text), phone: nullable(text), address: nullable(text) };
const legacyContact = record(contactFields);
const contactWithMap = record({
  ...contactFields,
  map: nullable(record({ label: text, query: text, isDemo: oneOf(true, false) })),
  feedbackRecipient: nullable(isFeedbackRecipient)
}, { feedbackRepresentative: nullable(text) });
const legacyUnit = record(describedItem);
const trackedUnit = record({ ...describedItem, activities: list(text), serviceIds: list(isSlug) });
const image = record({ path: isImagePath, alt: text }, { caption: text });
const link = record({ label: text, path: isRoutePath });
const menuGroup = record({ label: text, path: isRoutePath, collection: oneOf('services', 'units') });
const headerLink = value => link(value) || menuGroup(value);
const featureItem = { ...describedItem, features: list(text), images: list(image) };
const servicePrice = record({ amount: nonNegative, currency: oneOf('TRY') }, { kind: oneOf('example', 'verified') });
const service = record({ ...featureItem, price: servicePrice }, { summary: text });
const projectStatuses = ['planned', 'in-progress', 'completed', 'archived'];
const projectFields = {
  ...featureItem, serviceId: isSlug, status: oneOf(...projectStatuses), repoUrl: nullable(isHttpsUrl)
};
const projectDetails = { summary: text, stage: text, slogan: text, technologies: list(text),
  video: record({ path: isProjectVideoPath, caption: text }) };
const legacyProject = record({ ...projectFields, isDemo: oneOf(true, false) }, projectDetails);
const project = record({ ...projectFields, kind: oneOf('demo', 'concept', 'real') }, projectDetails);
const attachmentTypes = {
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
  webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml'
};

export function isAnnouncementAsset(path, mimeType) {
  if (typeof path !== 'string') return false;
  const match = /^assets\/(?:attachments\/duyurular|images\/tbl303)\/[a-z0-9_-]+\.([a-z0-9]+)$/.exec(path);
  return Boolean(match && Object.hasOwn(attachmentTypes, match[1]) && attachmentTypes[match[1]] === mimeType);
}

const attachmentFields = {
  name: value => typeof value === 'string' && /^[^/\\\x00-\x1f]{1,160}$/.test(value) && value !== '.' && value !== '..',
  mimeType: value => typeof value === 'string' && /^[a-z0-9.+-]+\/[a-z0-9.+-]+$/i.test(value),
  sizeBytes: size
};
const attachmentMetadata = record(attachmentFields);
const attachmentWithPath = record({ ...attachmentFields, path: text });
const publishedAttachment = value => attachmentWithPath(value) && isAnnouncementAsset(value.path, value.mimeType);
const attachment = nullable(value => attachmentMetadata(value) || publishedAttachment(value));
const pickerAttachment = value => (attachmentMetadata(value) && isPickedAttachment(value)) ||
  (publishedAttachment(value) && Boolean(attachmentSlot(value)));
const announcementFields = { ...item, date: isDate, content: text, category: text };
const legacyAnnouncement = record({ ...announcementFields, attachment }, { summary: text });
const announcement = record({ ...announcementFields, attachments: value => list(pickerAttachment)(value) &&
  value.length <= 3 && new Set(value.map(attachmentSlot)).size === value.length },
{ summary: text, attachment: value => attachment(value) && (value === null || !pickerAttachment(value)) });

const validateShape = record({
  schemaVersion: oneOf(SCHEMA_VERSION),
  site: record({
    brand: text,
    wordmark: text,
    contact: value => legacyContact(value) || contactWithMap(value),
    header: record({ links: list(headerLink) }),
    footer: record({
      text, introduction: text, designer: nullable(text), links: list(link),
      social: list(record({ label: text, url: isHttpsUrl }))
    }, { designerUrl: nullable(isHttpsUrl) })
  }),
  home: record({
    title: text,
    introduction: text,
    slides: list(isSlug),
    featuredProjects: list(isSlug)
  }, { announcementIntroduction: text, aboutIntroduction: text }),
  services: list(service),
  projects: list(value => legacyProject(value) || project(value)),
  units: list(value => legacyUnit(value) || trackedUnit(value)),
  announcements: list(value => legacyAnnouncement(value) || announcement(value)),
  about: record({ description: text, mission: text, vision: text }, { principles: list(text) }),
  statistics: record({
    periods: list(value => typeof value === 'string' && /^\d{4}-\d{2}$/.test(value) && isDate(`${value}-01`)),
    series: list(record({ id: isSlug, label: text, values: list(nonNegative) }))
  })
}, { previousEdition: oneOf(true) });

const unique = values => new Set(values).size === values.length;

export function isContent(value) {
  if (!validateShape(value)) return false;

  const items = [...value.services, ...value.projects, ...value.units, ...value.announcements];
  const identified = [...items, ...value.statistics.series];
  const { slides, featuredProjects } = value.home;
  const { periods, series } = value.statistics;
  return unique(identified.map(item => item.id)) && unique(items.map(item => item.slug)) &&
    value.projects.every(project => value.services.some(service => service.id === project.serviceId)) &&
    value.units.every(({ serviceIds = [] }) => unique(serviceIds) &&
      serviceIds.every(id => value.services.some(service => service.id === id))) &&
    unique(slides) && slides.every(id => value.services.some(service => service.id === id)) &&
    unique(featuredProjects) && featuredProjects.every(id => value.projects.some(project => project.id === id)) &&
    periods.every((period, index) => index === 0 || periods[index - 1] < period) &&
    series.every(item => item.values.length === periods.length);
}
