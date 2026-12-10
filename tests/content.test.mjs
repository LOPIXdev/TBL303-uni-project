import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SCHEMA_VERSION } from '../src/assets/js/tbl303/demo-content.mjs';
import { createContentStore, STORAGE_KEY } from '../src/assets/js/tbl303/content-store.mjs';
import { announcementAttachments, announcementSummary, newestAnnouncements, removeAnnouncement, saveAnnouncement } from '../src/assets/js/tbl303/announcements.mjs';
import { createFeedbackDraft, feedbackMailto } from '../src/assets/js/tbl303/feedback.mjs';
import { isContent, isDate, isImagePath, isRoutePath, isSlug } from '../src/assets/js/tbl303/content-schema.mjs';
import { projectKind, removeCatalogRecord, saveCatalogRecord } from '../src/assets/js/tbl303/catalog-content.mjs';
import { readAttachmentMetadata } from '../src/assets/js/tbl303/announcement-files.mjs';
import { savePageContent, siteNavigation } from '../src/assets/js/tbl303/page-content.mjs';
import { projectDistribution, projectStatusDistribution, saveExampleStatistics } from '../src/assets/js/tbl303/statistics.mjs';

const previousFactory = () => JSON.parse(readFileSync(new URL('fixtures/v4-factory.json', import.meta.url), 'utf8'));

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
}

test('project distribution follows real catalog relations and includes zero-count services', () => {
  const seed = createContentStore(null).read();
  assert.deepEqual(projectDistribution(seed).map(item => item.count), [6, 4, 2]);
  assert.deepEqual(projectStatusDistribution(seed).map(item => item.count), [1, 4, 6, 1]);
  seed.projects[0].serviceId = seed.services[1].id;
  assert.deepEqual(projectDistribution(seed).map(item => item.count), [5, 5, 2]);
  seed.projects = [];
  assert.deepEqual(projectDistribution(seed).map(item => item.count), [0, 0, 0]);
  assert.deepEqual(projectDistribution({ services: [], projects: [] }), []);
});

test('example series validate periods, label/value matches and signed ranges before writing', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const row = { id: 'stat-1', key: '1', label: 'Demo senaryosu', values: '0, 1000000' };
  const save = (periods, rows) => store.update(draft => saveExampleStatistics(draft, periods, rows));
  for (const [periods, rows] of [
    ['', [row]], ['2026-13, 2026-14', [row]], ['2026-02, 2026-02', [row]], ['2026-03, 2026-01', [row]],
    ['2026-01, 2026-02', []],
    ...['1', '-1, 3', '1.2, 3', '3, 1000001', ', 3'].map(values => ['2026-01, 2026-02', [{ ...row, values }]]),
    ['2026-01, 2026-02', [row, { ...row, id: '', key: '2' }]]
  ]) assert.throws(() => save(periods, rows));
  assert.equal(storage.getItem(STORAGE_KEY), null);
  assert.equal(save('2026-01, 2026-02', [row, { id: '', key: '2', label: 'Ek seri', values: '2, 3' }]), true);
  const updated = createContentStore(storage).read();
  assert.deepEqual(updated.statistics.series[0], { id: 'stat-1', label: row.label, values: [0, 1000000] });
  assert.equal(updated.statistics.series[1].id, 'stat-3');
  assert.deepEqual(projectDistribution(updated), projectDistribution(seed));
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), seed);
});

test('seed has the expected schema, counts and independent records', () => {
  const store = createContentStore(null);
  const seed = store.read();
  assert.equal(seed.schemaVersion, SCHEMA_VERSION);
  assert.ok(isContent(seed));
  assert.equal(seed.site.brand, 'AI Agent Üretim Platformu');
  assert.equal(seed.home.title, seed.site.brand);
  assert.doesNotMatch(JSON.stringify(seed), /\bajan\w*/i);
  assert.deepEqual(seed.site.header.links.flatMap(link => link.collection ? [link.collection] : []), ['services', 'units']);
  assert.equal(seed.site.contact.email, 'bberksacti@gmail.com');
  assert.equal(seed.site.contact.phone, '+90 539 338 06 18');
  assert.equal(seed.site.contact.feedbackRecipient, seed.site.contact.email);
  assert.equal(seed.site.contact.map.isDemo, true);
  assert.match(seed.site.contact.address, /Umuttepe Yerleşkesi/);
  assert.deepEqual([seed.services.length, seed.projects.length, seed.units.length, seed.announcements.length], [3, 12, 3, 6]);
  assert.deepEqual(seed.home.featuredProjects, ['prj-clopai', 'prj-daymote', 'prj-luma']);
  assert.ok(seed.projects.every(project => project.images.length > 0));
  assert.deepEqual(seed.projects.find(project => project.slug === 'engram').images,
    [{ path: 'assets/images/tbl303/portfolio/og.png', alt: 'ENGRAM proje logosu.' }]);
  assert.ok(seed.projects.every(project => project.repoUrl === null));
  assert.equal(seed.projects.find(project => project.slug === 'vera').status, 'archived');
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
  assert.ok(records.every(item => item.date === '2026-12-05'));
  assert.deepEqual(newestAnnouncements(records).map(item => item.slug),
    ['portfoy-vitrini', 'daymote-gelistirme', 'agent-ekosistemi', 'luma-arastirma', 'akademik-ai', 'btwin-veri']);
  const previousRecords = previousFactory().announcements;
  assert.deepEqual(newestAnnouncements(previousRecords).map(item => item.id),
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

test('attachment selection checks the slot, size, MIME aliases and format signature', async () => {
  const pdf = new File(['%PDF-1.7'], 'BELGE.PDF');
  assert.deepEqual(await readAttachmentMetadata(pdf, 'pdf'), {
    name: 'BELGE.PDF', mimeType: 'application/pdf', sizeBytes: 8
  });
  const zip = new File([Uint8Array.of(80, 75, 3, 4)], 'taslak.docx', { type: 'application/zip' });
  assert.match((await readAttachmentMetadata(zip, 'word')).mimeType, /wordprocessingml/);
  const word = new File([Uint8Array.of(208, 207, 17, 224, 161, 177, 26, 225)], 'taslak.doc', { type: 'application/octet-stream' });
  assert.equal((await readAttachmentMetadata(word, 'word')).mimeType, 'application/msword');
  const png = new File([Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)], 'gorsel.png', { type: 'image/x-png' });
  assert.equal((await readAttachmentMetadata(png, 'image')).mimeType, 'image/png');
  const jpeg = new File([Uint8Array.of(255, 216, 255)], 'gorsel.jpeg', { type: 'image/jpg' });
  assert.equal((await readAttachmentMetadata(jpeg, 'image')).mimeType, 'image/jpeg');
  const webp = new File(['RIFF0000WEBP'], 'gorsel.webp', { type: 'application/octet-stream' });
  assert.equal((await readAttachmentMetadata(webp, 'image')).mimeType, 'image/webp');
  await assert.rejects(readAttachmentMetadata(pdf, 'word'), /uzantı/);
  await assert.rejects(readAttachmentMetadata(new File(['%PDF-1.7'], 'test.pdf', { type: 'text/plain' }), 'pdf'), /bildirdiği/);
  await assert.rejects(readAttachmentMetadata(new File(['bozuk'], 'test.pdf'), 'pdf'), /Dosya başlığı/);
  await assert.rejects(readAttachmentMetadata(new File([], 'test.pdf'), 'pdf'), /boş/);
  await assert.rejects(readAttachmentMetadata(new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'oversize.png'), 'image'), /5 MiB/);
});

test('announcement edits keep URLs stable, metadata only, order and the five-record minimum', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const values = { title: 'İş Birliği', date: '2026-12-06', category: 'Genel', summary: 'Özet', content: 'Duyuru metni' };
  const files = [
    { name: 'test.pdf', mimeType: 'application/pdf', sizeBytes: 20 },
    { name: 'test.webp', mimeType: 'image/webp', sizeBytes: 80 }
  ];
  assert.equal(store.update(draft => saveAnnouncement(draft, null, values, files)), true);
  const record = newestAnnouncements(createContentStore(storage).read().announcements)[0];
  assert.equal(record.slug, 'is-birligi');
  assert.deepEqual(announcementAttachments(record), files);
  assert.equal(announcementAttachments(seed.announcements.find(item => item.slug === 'agent-ekosistemi'))[0].path,
    'assets/images/tbl303/agent.svg');
  assert.equal(store.update(draft => saveAnnouncement(draft, record, { ...values, title: 'Düzenlendi', date: '2026-11-01' }, [])), true);
  const updated = newestAnnouncements(store.read().announcements).at(-1);
  assert.equal(updated.slug, record.slug);
  assert.throws(() => store.update(draft => saveAnnouncement(draft, null, { ...values, date: '2026-02-29' }, [])), { field: 'date' });
  assert.throws(() => store.update(draft => saveAnnouncement(draft, null, values, [{ ...files[0], bytes: 'dGVzdA==' }])), /şeması/);
  assert.throws(() => store.update(draft => saveAnnouncement(draft, null, values, [files[0], files[0]])), /şeması/);
  assert.equal(store.update(draft => removeAnnouncement(draft, updated)), true);
  assert.equal(store.update(draft => removeAnnouncement(draft, seed.announcements[0])), true);
  assert.throws(() => store.update(draft => removeAnnouncement(draft, seed.announcements[1])), /en az beş/);
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), seed);
});

test('page edits preserve the official heading and navigation paths while validating contact values', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const values = {
    wordmark: 'Demo marka', designer: 'Tasarım ekibi', footerText: 'Alt metin', footerIntroduction: 'Alt bilgi tanıtımı',
    address: 'Örnek sokak', phone: '+90 (262) 123 4567', email: 'iletisim@example.test',
    feedbackRepresentative: 'Örnek danışma birimi', feedbackRecipient: 'destek@example.test',
    mapLabel: 'Örnek konum', mapQuery: '40.82, 29.92', mapDemo: true,
    'header-1': 'Bizi Tanıyın', 'footer-0': 'Bize Ulaşın',
    social: [{ id: '1', label: 'Proje sayfası', url: 'https://example.test/profile' }]
  };
  for (const [invalid, field] of [
    [{ phone: 'abcd' }, 'phone'], [{ feedbackRecipient: 'test@example.test?bcc=test' }, 'feedbackRecipient'],
    [{ mapQuery: '<iframe>' }, 'mapQuery'], [{ mapQuery: 'javascript:alert(1)' }, 'mapQuery'],
    [{ social: [{ id: '1', label: 'Test', url: 'http://example.test' }] }, 'social-url-1'], [{ 'header-1': '' }, 'header-1']
  ]) {
    assert.throws(() => store.update(draft => savePageContent(draft, 'site', { ...values, ...invalid })), { field });
  }
  assert.equal(store.update(draft => {
    draft.site.header.links = [];
    draft.site.footer.links = [];
    savePageContent(draft, 'site', values);
    savePageContent(draft, 'home', { introduction: 'Yeni tanıtım', announcementIntroduction: 'Yeni duyuru metni', aboutIntroduction: '' });
    savePageContent(draft, 'about', { description: 'Hakkımızda metni', mission: 'Misyon metni', vision: 'Vizyon metni' });
  }), true);
  const updated = createContentStore(storage).read();
  assert.deepEqual(updated.site.header.links.map(item => item.path), siteNavigation(seed.site, 'header').map(item => item.path));
  assert.equal(updated.site.header.links[1].label, 'Bizi Tanıyın');
  assert.deepEqual(updated.site.footer.links.map(item => item.path), seed.site.footer.links.map(item => item.path));
  assert.equal(updated.site.footer.links[0].label, 'Bize Ulaşın');
  assert.equal(updated.site.contact.feedbackRecipient, 'destek@example.test');
  assert.equal(updated.site.contact.feedbackRepresentative, 'Örnek danışma birimi');
  assert.deepEqual(updated.site.contact.map, { label: 'Örnek konum', query: '40.82, 29.92', isDemo: true });
  assert.equal(updated.home.title, seed.home.title);
  assert.deepEqual(updated.home.slides, seed.home.slides);
  assert.equal(updated.about.vision, 'Vizyon metni');
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), seed);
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
  assert.equal(projectKind(content.projects[0]), 'real');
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
    [{ images: [] }, 'images'], [{ images: [{ path: 'data:image/png;base64,blob', alt: 'Test' }] }, 'images'],
    [{ featured: true, featurePosition: '9' }, 'featurePosition']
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
  const legacy = previousFactory();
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
  const legacy = previousFactory();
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

test('the previous factory snapshot advances while edited v4 snapshots survive and can reset', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const factory = createContentStore(null).read();
  const legacy = previousFactory();
  const previousRaw = JSON.stringify({ ...legacy, home: Object.fromEntries(Object.entries(legacy.home).reverse()) });
  storage.setItem(STORAGE_KEY, previousRaw);
  assert.deepEqual(store.read(), factory);
  assert.equal(storage.getItem(STORAGE_KEY), previousRaw);

  legacy.projects[0].title += ' · Kişisel düzenleme';
  const editedRaw = JSON.stringify(legacy);
  storage.setItem(STORAGE_KEY, editedRaw);
  const migrated = { ...legacy, schemaVersion: SCHEMA_VERSION, previousEdition: true };
  assert.deepEqual(store.read(), migrated);
  assert.equal(storage.getItem(STORAGE_KEY), editedRaw);
  assert.equal(store.update(() => {}), true);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)), migrated);
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), factory);
});

test('the previous-edition notice survives saving migrated v5 edits until the user resets', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const legacy = { ...previousFactory(), schemaVersion: 5 };
  legacy.services[0].title = 'TEST1';
  const raw = JSON.stringify(legacy);
  storage.setItem(STORAGE_KEY, raw);
  assert.equal(store.read().previousEdition, true);
  assert.equal(store.read().services[0].title, 'TEST1');
  assert.equal(storage.getItem(STORAGE_KEY), raw);
  assert.equal(store.update(draft => { draft.services[0].title = 'Yerel düzenleme'; }), true);
  assert.equal(createContentStore(storage).read().previousEdition, true);
  assert.equal(store.read().services[0].title, 'Yerel düzenleme');
  assert.equal(store.reset(), true);
  assert.equal(store.read().previousEdition, undefined);
  assert.equal(store.read().projects.length, 12);
});

test('project editing supports no images and persists status, captions and local MP4 metadata', () => {
  const storage = memoryStorage();
  const store = createContentStore(storage);
  const seed = store.read();
  const forcer = seed.projects.find(record => record.slug === 'forcer');
  const values = {
    ...serviceForm, ...forcer, repoUrl: '', features: forcer.features.join('\n'),
    technologies: forcer.technologies.join('\n'), featured: false, status: 'archived',
    videoPath: forcer.video.path, videoCaption: forcer.video.caption
  };
  const edit = override => store.update(draft => saveCatalogRecord(draft, 'projects', forcer, { ...values, ...override }));
  for (const videoPath of ['https://example.test/video.mp4', 'assets/images/tbl303/portfolio/../video.mp4',
    'assets/images/tbl303/portfolio/%2e%2e/video.mp4', 'assets/images/tbl303/portfolio/video.mp4?test=1']) {
    assert.throws(() => edit({ videoPath }), { field: 'videoPath' });
  }
  assert.throws(() => edit({ videoCaption: ' ' }), { field: 'videoCaption' });
  assert.equal(edit({}), true);
  const edited = createContentStore(storage).read().projects.find(record => record.slug === forcer.slug);
  assert.equal(edited.status, 'archived');
  assert.deepEqual(edited.video, forcer.video);
  assert.deepEqual(edited.images, forcer.images);
  assert.deepEqual(edited.technologies, forcer.technologies);
  assert.deepEqual(projectStatusDistribution(store.read()).map(item => item.count), [1, 4, 5, 2]);

  const engram = seed.projects.find(record => record.slug === 'engram');
  assert.equal(store.update(draft => saveCatalogRecord(draft, 'projects', engram, {
    ...values, ...engram, features: engram.features.join('\n'), technologies: engram.technologies.join('\n'),
    images: [], videoPath: '', repoUrl: ''
  })), true);
  assert.deepEqual(store.read().projects.find(record => record.slug === engram.slug).images, []);
  assert.equal(store.reset(), true);
  assert.deepEqual(store.read(), seed);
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
    draft => { draft.announcements[2].attachment.path = 'assets/images/tbl303/../agent.svg'; },
    draft => { draft.announcements[2].attachment.mimeType = 'application/pdf'; },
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
    draft => { draft.announcements[2].attachment.bytes = 'dGVzdA=='; },
    draft => { delete draft.units[0]; },
    draft => { draft.statistics.periods.reverse(); },
    draft => { draft.statistics.series[0].values.pop(); }
  ]) {
    assert.throws(() => store.update(edit), TypeError);
    assert.equal(storage.getItem(STORAGE_KEY), null);
  }
});
