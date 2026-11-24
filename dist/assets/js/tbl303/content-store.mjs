import { createDemoContent, SCHEMA_VERSION } from './demo-content.mjs';
import { isContent } from './content-schema.mjs';

export const STORAGE_KEY = 'tbl303.demo-content';
const MAX_LENGTH = 128 * 1024;

function migrateContent(content) {
  if (![2, 3].includes(content?.schemaVersion) || !Array.isArray(content.services) ||
    !Array.isArray(content.projects) || !Array.isArray(content.home?.slides)) return;

  const slides = content.home.slides;
  const targets = collection => slides.filter(slide => slide?.target?.collection === collection)
    .map(slide => slide.target.id);
  const serviceIds = content.services.map(service => service.id);
  const projectIds = content.projects.map(project => project.id);
  const serviceOrder = new Set(targets('services').filter(id => serviceIds.includes(id)));
  for (const id of serviceIds) {
    if (serviceOrder.size >= 3) break;
    serviceOrder.add(id);
  }
  const projectOrder = new Set(targets('projects').filter(id => projectIds.includes(id)));
  for (const id of projectIds) {
    if (projectOrder.size >= 3) break;
    projectOrder.add(id);
  }
  content.home.slides = [...serviceOrder];
  content.home.featuredProjects = [...projectOrder];
  if (content.schemaVersion === 2) {
    content.projects = content.projects.map(project => ({ ...project, isDemo: true }));
  }
  content.schemaVersion = SCHEMA_VERSION;
}

export function createContentStore(storage) {
  function getStorage() {
    return storage === undefined ? globalThis.localStorage : storage;
  }

  function read() {
    try {
      const raw = getStorage()?.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_LENGTH) {
        const content = JSON.parse(raw);
        migrateContent(content);
        if (isContent(content)) return content;
      }
    } catch {
      // Bozuk JSON veya erişilemeyen depolama demo kaynağına döner.
    }

    return createDemoContent();
  }

  function update(change) {
    const draft = read();
    change(draft);

    if (!isContent(draft)) throw new TypeError('Demo içerik şeması geçersiz.');

    const raw = JSON.stringify(draft);
    if (raw.length > MAX_LENGTH) throw new RangeError('Demo içerik boyutu sınırı aşıldı.');

    try {
      const target = getStorage();
      if (!target) return false;
      target.setItem(STORAGE_KEY, raw);
      return true;
    } catch {
      return false;
    }
  }

  function reset() {
    try {
      const target = getStorage();
      if (!target) return false;
      target.removeItem(STORAGE_KEY);
      return true;
    } catch {
      return false;
    }
  }

  return { read, update, reset };
}
