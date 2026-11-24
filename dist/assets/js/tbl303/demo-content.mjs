export const SCHEMA_VERSION = 1;

const image = (path, alt) => ({ path: `assets/images/${path}`, alt });
const demoImage = () => image('img-navbar-card.png', 'Geçici demo illüstrasyonu');

const services = [
  {
    id: 'svc-1', slug: 'ajan-prototipleme', title: 'Ajan Prototipleme',
    description: 'Bir iş akışı için örnek ajan davranışı ve ilk senaryo tasarlanır.',
    features: ['Senaryo tasarımı', 'Girdi ve çıktı haritası'],
    price: { amount: 1500, currency: 'TRY' }, images: [demoImage()]
  },
  {
    id: 'svc-2', slug: 'bilgi-entegrasyonu', title: 'Bilgi Entegrasyonu',
    description: 'Örnek belgeler ve kataloglar, arama senaryolarına hazırlanır.',
    features: ['Belge sınıflandırma', 'Kaynak eşleştirme'],
    price: { amount: 2200, currency: 'TRY' }, images: [demoImage()]
  },
  {
    id: 'svc-3', slug: 'ajan-degerlendirme', title: 'Ajan Değerlendirme',
    description: 'Demo ajan çıktıları, örnek ölçütler ve test senaryolarıyla incelenir.',
    features: ['Ölçüt belirleme', 'Senaryo testi'],
    price: { amount: 1800, currency: 'TRY' }, images: [demoImage()]
  }
];

const projects = [
  ['kampus-rehberi', 'Kampüs Rehberi', 'svc-1', 'completed', 'Örnek kampüs konumlarını yanıtlayan bir prototip.', ['Konum önerisi']],
  ['talep-asistani', 'Talep Asistanı', 'svc-1', 'in-progress', 'Örnek başvuruları konularına göre gruplar.', ['Talep sınıflandırma']],
  ['toplanti-ozeti', 'Toplantı Özeti', 'svc-1', 'planned', 'Örnek toplantı notlarından gündem maddeleri çıkarır.', ['Gündem özeti']],
  ['belge-katalogu', 'Belge Kataloğu', 'svc-2', 'completed', 'Sentetik belgeleri konu ve tarihe göre listeler.', ['Belge arama']],
  ['soru-bankasi', 'Soru Bankası', 'svc-2', 'in-progress', 'Örnek ders sorularını etiketler ve gruplar.', ['Konu etiketleri']],
  ['staj-rehberi', 'Staj Rehberi', 'svc-2', 'planned', 'Örnek staj belgeleri arasındaki ilişkileri gösterir.', ['Kaynak eşleştirme']],
  ['yanit-kalite-panosu', 'Yanıt Kalite Panosu', 'svc-3', 'completed', 'Sentetik yanıtların puanlarını karşılaştırır.', ['Puan karşılaştırma']],
  ['senaryo-kontrolu', 'Senaryo Kontrolü', 'svc-3', 'in-progress', 'Örnek test senaryolarının sonuçlarını kaydeder.', ['Senaryo tutarlılığı']],
  ['icerik-okunabilirligi', 'İçerik Okunabilirliği', 'svc-3', 'planned', 'Örnek metinlerin okunabilirliğini inceler.', ['Metin değerlendirme']],
  ['etkinlik-yardimcisi', 'Etkinlik Yardımcısı', 'svc-1', 'planned', 'Örnek etkinlik programına göre öneri sunar.', ['Program tarama']]
].map(([slug, title, serviceId, status, description, features], index) => ({
  id: `prj-${index + 1}`, slug, title, serviceId, status, description, features, images: [demoImage()], repoUrl: null
}));

const announcements = [
  ['2026-11-10', 'demo-platform-acilisi', 'Demo Platform Açılışı', 'Platformun örnek içerikleri incelemeye açıldı.', 'Genel'],
  ['2026-11-12', 'prototip-atolyesi', 'Prototip Atölyesi', 'Örnek ajan akışları için atölye taslağı hazırlandı.', 'Etkinlik'],
  ['2026-11-15', 'belge-katalogu-guncellemesi', 'Belge Kataloğu Güncellemesi', 'Kataloğa sentetik belge başlıkları eklendi.', 'Proje'],
  ['2026-11-18', 'degerlendirme-ornekleri', 'Değerlendirme Örnekleri', 'Örnek test senaryoları ve puanlama ölçütleri belirlendi.', 'Genel'],
  ['2026-11-21', 'demo-sunum-taslagi', 'Demo Sunum Taslağı', 'Bir sonraki örnek sunumun başlıkları hazırlandı.', 'Etkinlik']
].map(([date, slug, title, content, category], index) => ({
  id: `ann-${index + 1}`, slug, date, title, content, category,
  attachment: index === 4 ? { name: 'sunum-taslagi.pdf', mimeType: 'application/pdf', sizeBytes: 24576 } : null
}));

export function createDemoContent() {
  return structuredClone({
    schemaVersion: SCHEMA_VERSION,
    site: {
      brand: 'Yapay Zekâ Ajanı Üretim Platformu',
      logo: image('logo-icon.svg', 'Platform için geçici Mantis simgesi'),
      contact: { email: 'iletisim@example.invalid', phone: '+90 000 000 00 00', address: 'Örnek Kampüs, İstanbul' },
      header: { links: [
        { label: 'Ana Sayfa', path: 'index.html' },
        { label: 'Hizmetler', path: 'ziyaretci/hizmetler/index.html' },
        { label: 'Projeler', path: 'ziyaretci/projeler/index.html' },
        { label: 'Birimler', path: 'ziyaretci/birimler/index.html' },
        { label: 'Duyurular', path: 'ziyaretci/duyurular/index.html' },
        { label: 'Hakkımızda', path: 'ziyaretci/hakkimizda/index.html' },
        { label: 'İletişim', path: 'ziyaretci/iletisim/index.html' }
      ] },
      footer: { text: 'TBL303 ders projesi · Demo içerik', links: [
        { label: 'İstatistikler', path: 'ziyaretci/istatistikler/index.html' },
        { label: 'Yönetim Alanı', path: 'admin/index.html' }
      ] }
    },
    home: {
      title: 'Yapay Zekâ Ajanı Üretim Platformu',
      introduction: 'Hizmetleri ve örnek ajan projelerini inceleyin.',
      slides: [
        { id: 'slide-1', title: 'Bir ajan fikrini sınayın', description: 'Prototipleme hizmetinin demosuna göz atın.', image: demoImage(), target: { collection: 'services', id: 'svc-1' } },
        { id: 'slide-2', title: 'Örnek projeleri keşfedin', description: 'Kampüs Rehberi örneğini inceleyin.', image: demoImage(), target: { collection: 'projects', id: 'prj-1' } }
      ]
    },
    services,
    projects,
    units: [
      { id: 'unit-1', slug: 'urun-tasarimi', title: 'Ürün Tasarımı', description: 'Örnek kullanım senaryoları ve ajan akışları üzerine çalışır.' },
      { id: 'unit-2', slug: 'veri-ve-bilgi', title: 'Veri ve Bilgi', description: 'Sentetik veri kümeleri ve örnek belge kaynakları hazırlar.' },
      { id: 'unit-3', slug: 'kalite-ve-test', title: 'Kalite ve Test', description: 'Örnek değerlendirme ölçütleri ve test senaryoları oluşturur.' }
    ],
    announcements,
    about: {
      description: 'TBL303 kapsamında geliştirilen örnek bir ajan üretim platformudur.',
      mission: 'Ajan geliştirme adımlarını anlaşılır demolarla göstermek.',
      vision: 'Ajan tasarımı ve değerlendirmesini eğitim ortamlarında erişilebilir kılmak.'
    },
    statistics: {
      periods: ['2026-08', '2026-09', '2026-10', '2026-11'],
      series: [
        { id: 'stat-1', label: 'Örnek proje sayısı', values: [2, 4, 7, 10] },
        { id: 'stat-2', label: 'Örnek test senaryosu', values: [4, 9, 13, 21] }
      ]
    }
  });
}
