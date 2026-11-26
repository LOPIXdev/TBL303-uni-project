import test from 'node:test';
import assert from 'node:assert/strict';
import { SCHEMA_VERSION } from '../src/assets/js/tbl303/demo-content.mjs';
import { createContentStore, STORAGE_KEY } from '../src/assets/js/tbl303/content-store.mjs';
import { announcementSummary, newestAnnouncements } from '../src/assets/js/tbl303/announcements.mjs';
import { createFeedbackDraft, feedbackMailto } from '../src/assets/js/tbl303/feedback.mjs';
import { isContent, isDate, isImagePath, isRoutePath, isSlug } from '../src/assets/js/tbl303/content-schema.mjs';
import { projectKind, removeCatalogRecord, saveCatalogRecord } from '../src/assets/js/tbl303/catalog-content.mjs';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
}

test('seed has the expected schema, counts and independent records', () => {
  const store = createContentStore(null);
  const seed = store.read();
  assert.equal(seed.schemaVersion, SCHEMA_VERSION);
  assert.ok(isContent(seed));
  assert.equal(seed.site.brand, 'AI Agent Üretim Platformu');
  assert.equal(seed.home.title, seed.site.brand);
  assert.doesNotMatch(JSON.stringify(seed), /\bajan\w*/i);
  assert.deepEqual(seed.site.header.links.flatMap(link => link.collection ? [link.collection] : []), ['services', 'units']);
  assert.equal(seed.site.contact.email, null);
  assert.equal(seed.site.contact.phone, null);
  assert.equal(seed.site.contact.feedbackRecipient, null);
  assert.equal(seed.site.contact.map.isDemo, true);
  assert.match(seed.site.contact.address, /Umuttepe Yerleşkesi/);
  assert.deepEqual([seed.services.length, seed.projects.length, seed.units.length, seed.announcements.length], [3, 10, 3, 6]);
  seed.services[0].images[0].alt = 'Yerel değişiklik';
  assert.notEqual(seed.services[1].images[0].alt, 'Yerel değişiklik');
  assert.notEqual(store.read().services[0].images[0].alt, 'Yerel değişiklik');
});

test('feedback drafts encode subject and body and require a safe approved recipient', () => {
  const draft = createFeedbackDraft({
    name: 'Ada Deneme', email: 'ada@example.test', type: 'Öneri',
    subject: ' Örnek & bcc=başka? ', message: 'İlk satır\nİkinci satır <test>'
  });
  assert.equal(feedbackMailto(null, draft), null);
  assert.equal(feedbackMailto('alici@example.test?bcc=other@example.test', draft), null);
  assert.equal(feedbackMailto('alici@example.test\r\nBcc:other@example.test', draft), null);
  const url = new URL(feedbackMailto('geri-bildirim@example.test', draft));
  assert.equal(url.protocol, 'mailto:');
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.searchParams.get('subject'), '[Öneri] Örnek & bcc=başka?');
  assert.match(url.searchParams.get('body'), /İlk satır\r\nİkinci satır <test>/);
});

test('corporate data retains legacy shape compatibility and relates units to services', () => {
  const seed = createContentStore(null).read();
  assert.deepEqual(seed.units.map(unit => unit.slug),
    ['urun-ve-ar-ge', 'otomasyon-sistemleri', 'yazilim-ve-entegrasyon']);
  for (const unit of seed.units) {
    assert.ok(unit.activities.length > 0 && unit.serviceIds.length > 0);
    delete unit.activities;
    delete unit.serviceIds;
  }
  delete seed.site.contact.map;
  delete seed.site.contact.feedbackRecipient;
  assert.ok(isContent(seed));
});

test('announcements sort by ISO date with stable ties and keep legacy summaries', () => {
  const records = createContentStore(null).read().announcements;
  assert.ok(records.every(item => isDate(item.date) && item.summary));
  assert.equal(new Set(records.map(item => item.id)).size, records.length);
  assert.deepEqual(newestAnnouncements(records).map(item => item.id),
    ['ann-6', 'ann-5', 'ann-4', 'ann-3', 'ann-2', 'ann-1']);
  const tied = [
    { id: 'older', date: '2025-12-31' },
    { id: 'first', date: '2026-01-02' },
    { id: 'second', date: '2026-01-02' }
  ];
  assert.deepEqual(newestAnnouncements(tied).map(item => item.id), ['first', 'second', 'older']);
  assert.equal(tied[0].id, 'older');

  const legacy = createContentStore(null).read();
  delete legacy.announcements[0].summary;
  assert.ok(isContent(legacy));
  assert.equal(announcementSummary({ content: 'İlk paragraf.\n\nİkinci paragraf.' }), 'İlk paragraf.');
});

test('update is visible to another reader and reset restores the seed', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const original = store.read();
  assert.equal(store.update(draft => { draft.projects[0].title = 'Güncellenen demo proje'; }), true);
  assert.equal(createContentStore(storage).read().projects[0].title, 'Güncellenen demo proje');
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), original);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test('malformed, unsupported and incomplete snapshots fall back to seed', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  for (const raw of ['{bozuk', '{}', JSON.stringify({ ...seed, schemaVersion: 1 }), JSON.stringify({ ...seed, schemaVersion: SCHEMA_VERSION + 1 })]) {
    storage.setItem(STORAGE_KEY, raw);
    assert.deepEqual(store.read(), seed);
  }
});

test('storage access and writes can fail without blocking seed reads', () => {
  const fail = () => { throw new Error('Depolamaya erişilemiyor.'); };
  const store = createContentStore({ getItem: fail, setItem: fail, removeItem: fail });
  assert.ok(isContent(store.read()));
  assert.equal(store.update(() => {}), false);
  assert.equal(store.reset(), false);
  const unreadable = createContentStore({ getItem: fail, setItem: () => assert.fail('Unread content must not be overwritten.') });
  assert.equal(unreadable.update(() => assert.fail('The edit must not run.')), false);
});

const serviceForm = {
  id: 'svc-editor', slug: 'editor-hizmeti', title: 'Editör Hizmeti',
  summary: 'Kısa açıklama.', description: 'Uzun açıklama.', features: 'Arama\nÖzetleme',
  images: [{ path: 'assets/images/tbl303/agent.svg', alt: 'Örnek şema' }],
  amount: '1250,50', priceKind: 'verified', order: '2', featured: true, featurePosition: '1'
};

test('catalog edits share one store and retain order, homepage selections and detail identities', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const save = (collection, previous, values) => store.update(draft => saveCatalogRecord(draft, collection, previous, values));
  assert.equal(save('services', null, serviceForm), true);
  let content = createContentStore(storage).read();
  const service = content.services[1];
  assert.equal(service.slug, 'editor-hizmeti');
  assert.deepEqual(service.price, { amount: 1250.5, currency: 'TRY', kind: 'verified' });
  assert.equal(content.home.slides[0], service.id);
  assert.equal(save('services', service, { ...serviceForm, id: 'changed-id', slug: 'changed-slug', title: 'Yeni ad', order: '1' }), true);
  content = store.read();
  assert.deepEqual([content.services[0].id, content.services[0].slug, content.services[0].title], [service.id, service.slug, 'Yeni ad']);
  assert.throws(() => save('services', service, serviceForm), /başka bir sekmede değişti/);

  const project = {
    ...serviceForm, id: 'prj-editor', slug: 'editor-projesi', serviceId: service.id, status: 'in-progress',
    kind: 'concept', repoUrl: 'https://example.test/repo'
  };
  const unit = {
    id: 'unit-editor', slug: 'editor-birimi', title: 'Örnek Birim', description: 'Açıklama.',
    activities: 'Tasarım\nGeliştirme', serviceIds: [service.id]
  };
  assert.equal(save('projects', null, project), true);
  assert.equal(save('units', null, unit), true);
  content = store.read();
  assert.equal(content.home.featuredProjects[0], project.id);
  assert.equal(projectKind(content.projects.at(-1)), 'concept');
  assert.equal(projectKind(content.projects[0]), 'demo');
  assert.deepEqual(content.units.at(-1).activities, ['Tasarım', 'Geliştirme']);
  const remove = (collection, record) => store.update(draft => removeCatalogRecord(draft, collection, record));
  assert.throws(() => remove('services', content.services[0]), /bir projeye veya birime bağlı/);
  assert.equal(remove('projects', content.projects.at(-1)), true);
  assert.ok(!store.read().home.featuredProjects.includes(project.id));
  assert.throws(() => remove('services', content.services[0]), /bir projeye veya birime bağlı/);
  assert.equal(remove('units', content.units.at(-1)), true);
  assert.equal(remove('services', content.services[0]), true);
  assert.deepEqual(store.read(), seed);
  assert.equal(store.reset(), true);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test('catalog validation preserves the minima and rejects invalid fields without committing changes', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const save = (collection, previous, values) => store.update(draft => saveCatalogRecord(draft, collection, previous, values));
  for (const [override, field] of [
    [{ title: ' ' }, 'title'], [{ slug: 'Bad Slug' }, 'slug'], [{ slug: seed.projects[0].slug }, 'slug'],
    [{ id: seed.announcements[0].id }, 'id'], [{ amount: '-20' }, 'amount'], [{ amount: '5.123' }, 'amount'],
    [{ images: [{ path: 'data:image/png;base64,blob', alt: 'Test' }] }, 'images'], [{ featured: true, featurePosition: '9' }, 'featurePosition']
  ]) {
    assert.throws(() => save('services', null, { ...serviceForm, ...override }), { field });
  }
  const project = { ...serviceForm, serviceId: seed.services[0].id, status: 'planned', kind: 'real' };
  assert.throws(() => save('projects', null, { ...project, repoUrl: 'javascript:alert(1)' }), { field: 'repoUrl' });
  assert.throws(() => save('projects', null, { ...project, serviceId: 'missing', repoUrl: '' }), { field: 'serviceId' });
  assert.throws(() => save('services', seed.services[0], { ...serviceForm, featured: false }), { field: 'featured' });
  assert.throws(() => store.update(draft => removeCatalogRecord(draft, 'services', seed.services[0])), /en az üç hizmet/);
  assert.throws(() => store.update(draft => removeCatalogRecord(draft, 'units', seed.units[0])), /en az üç birim/);
  assert.equal(storage.getItem(STORAGE_KEY), null);
  assert.deepEqual(store.read(), seed);
});

test('version 2 snapshots retain their edits and gain demo status on read', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const legacy = store.read();
  legacy.schemaVersion = 2;
  legacy.home.slides = [{ target: { collection: 'services', id: 'svc-1' } }];
  delete legacy.home.featuredProjects;
  legacy.projects[0].title = 'Önceki oturumdaki proje';
  for (const project of legacy.projects) delete project.isDemo;
  storage.setItem(STORAGE_KEY, JSON.stringify(legacy));

  const migrated = store.read();
  assert.equal(migrated.schemaVersion, SCHEMA_VERSION);
  assert.equal(migrated.projects[0].title, legacy.projects[0].title);
  assert.ok(migrated.projects.every(project => project.isDemo));
  assert.deepEqual(migrated.home.slides, ['svc-1', 'svc-2', 'svc-3']);
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).schemaVersion, 2);
  assert.equal(store.update(() => {}), true);
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).schemaVersion, SCHEMA_VERSION);
});

test('version 3 homepage targets migrate in order and retain edited service content', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const legacy = store.read();
  legacy.schemaVersion = 3;
  legacy.home.slides = [
    { target: { collection: 'services', id: 'svc-2' } },
    { target: { collection: 'services', id: 'svc-1' } },
    { target: { collection: 'projects', id: 'prj-4' } }
  ];
  delete legacy.home.featuredProjects;
  legacy.services[1].description = 'Kaydedilmiş hizmet açıklaması';
  storage.setItem(STORAGE_KEY, JSON.stringify(legacy));

  const migrated = store.read();
  assert.equal(migrated.schemaVersion, SCHEMA_VERSION);
  assert.deepEqual(migrated.home.slides, ['svc-2', 'svc-1', 'svc-3']);
  assert.deepEqual(migrated.home.featuredProjects, ['prj-4', 'prj-1', 'prj-2']);
  assert.deepEqual(migrated.services, legacy.services);
});

test('invalid dates, duplicate IDs and slugs, broken references and unsafe URLs are rejected', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  assert.equal(isDate('2024-02-29'), true);
  assert.equal(isDate('2026-02-29'), false);
  assert.equal(isDate('2026-2-01'), false);
  assert.equal(isSlug('ai-agent-sistemleri'), true);
  assert.equal(isSlug('../agent'), false);
  assert.equal(isRoutePath('//example.invalid/index.html'), false);
  assert.equal(isImagePath('assets/images/../gorsel.svg'), false);

  for (const edit of [
    draft => { draft.announcements[0].date = '2026-02-30'; },
    draft => { draft.announcements[1].id = draft.announcements[0].id; },
    draft => { draft.announcements[5].attachment.path = 'assets/images/tbl303/../agent.svg'; },
    draft => { draft.announcements[5].attachment.mimeType = 'application/pdf'; },
    draft => { draft.units[0].id = draft.projects[0].id; },
    draft => { draft.units[0].serviceIds = ['missing']; },
    draft => { draft.units[0].serviceIds = ['svc-1', 'svc-1']; },
    draft => { draft.site.contact.feedbackRecipient = 'test@example.test?bcc=test@example.test'; },
    draft => { draft.projects[0].slug = draft.services[0].slug; },
    draft => { draft.projects[0].serviceId = 'missing'; },
    draft => { draft.projects[0].isDemo = 'true'; },
    draft => { draft.projects[0].repoUrl = 'javascript:alert(1)'; },
    draft => { draft.home.slides.push(draft.home.slides[0]); },
    draft => { draft.home.slides[0] = draft.projects[0].id; },
    draft => { draft.home.featuredProjects[0] = 'missing'; },
    draft => { draft.site.footer.social.push({ label: 'Demo', url: 'https://user:password@example.invalid' }); },
    draft => { draft.site.header.links[0].collection = 'projects'; },
    draft => { draft.announcements[4].attachment.bytes = 'dGVzdA=='; },
    draft => { delete draft.units[0]; },
    draft => { draft.statistics.periods.reverse(); },
    draft => { draft.statistics.series[0].values.pop(); }
  ]) {
    assert.throws(() => store.update(edit), TypeError);
    assert.equal(storage.getItem(STORAGE_KEY), null);
  }
});
