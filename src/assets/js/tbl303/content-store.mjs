import { createDemoContent, SCHEMA_VERSION } from './demo-content.mjs';
import { isContent } from './content-schema.mjs';

export const STORAGE_KEY = 'tbl303.demo-content';
const MAX_LENGTH = 128 * 1024;

export function createContentStore(storage) {
  function getStorage() {
    return storage === undefined ? globalThis.localStorage : storage;
  }

  function read() {
    try {
      const raw = getStorage()?.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_LENGTH) {
        const content = JSON.parse(raw);
        if (content?.schemaVersion === 2 && Array.isArray(content.projects)) {
          content.schemaVersion = SCHEMA_VERSION;
          content.projects = content.projects.map(project => ({ ...project, isDemo: true }));
        }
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
