import { createDemoContent, SCHEMA_VERSION } from './demo-content.mjs';
import { isContent } from './content-schema.mjs';

export const STORAGE_KEY = 'tbl303.demo-content';
const MAX_LENGTH = 128 * 1024;

// Canonical snapshots from the released v2–v4 seeds. User edits stay on the
// migration path, even when they still have the original catalog IDs.
const legacyFactoryFingerprints = new Set([
  '8255:46f2744bd649235', '10186:d8060c5965db1c8d',
  '9808:55f193a6eeed59c6', '11606:1c61f31e9c19dbc5', '12991:6567dc023d03f93d',
  '12997:96793eed95663876', '13000:ee997c39140e6dc1'
]);

function isLegacyFactoryContent(content) {
  const json = JSON.stringify(content, (_, value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]]));
  });
  let hash = 0xcbf29ce484222325n;
  for (let index = 0; index < json.length; index++) {
    hash = BigInt.asUintN(64, (hash ^ BigInt(json.charCodeAt(index))) * 0x100000001b3n);
  }
  return legacyFactoryFingerprints.has(json.length + ':' + hash.toString(16));
}

function migrateContent(content) {
  if (content?.schemaVersion === 4) {
    content.schemaVersion = SCHEMA_VERSION;
    return;
  }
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

  function readFrom(target) {
    const raw = target?.getItem(STORAGE_KEY);
    try {
      if (raw && raw.length <= MAX_LENGTH) {
        const content = JSON.parse(raw);
        if ([2, 3, 4].includes(content?.schemaVersion) && isLegacyFactoryContent(content)) return createDemoContent();
        migrateContent(content);
        if (isContent(content)) return content;
      }
    } catch {
      // Bozuk JSON demo kaynağına döner.
    }

    return createDemoContent();
  }

  function read() {
    try {
      return readFrom(getStorage());
    } catch {
      return createDemoContent();
    }
  }

  function update(change) {
    let target;
    let draft;
    try {
      target = getStorage();
      if (!target) return false;
      draft = readFrom(target);
    } catch {
      return false;
    }
    change(draft);

    if (!isContent(draft)) throw new TypeError('Demo içerik şeması geçersiz.');

    const raw = JSON.stringify(draft);
    if (raw.length > MAX_LENGTH) throw new RangeError('Demo içerik boyutu sınırı aşıldı.');

    try {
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
