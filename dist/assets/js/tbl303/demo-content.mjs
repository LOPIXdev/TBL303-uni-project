export const SCHEMA_VERSION = 3;

const image = (path, alt) => ({ path: `assets/images/${path}`, alt });
const demoImage = () => image('img-navbar-card.png', 'Geçici demo illüstrasyonu');
const catalogImage = (name, alt) => image(`tbl303/${name}.svg`, alt);

const services = [
  {
    id: 'svc-1', slug: 'ai-agent-sistemleri', title: 'AI Agent Sistemleri',
    description: 'Çok adımlı görevler için AI Agent sistemleri, akıllı asistanlar ve üretken yapay zekâ prototipleri tasarlıyoruz. Bir asistan, soruyu yorumlayabilir, ilgili kaynağı arayabilir ve kullanıcıya bulduğu kaynakla birlikte yanıt sunabilir.',
    features: ['Görev planlama ve araç çağrıları', 'Akıllı asistanlar ve LLM entegrasyonu', 'Kaynak gösteren üretken yapay zekâ yanıtları', 'Kritik adımlarda insan onayı'],
    price: { amount: 1500, currency: 'TRY' },
    images: [catalogImage('agent', 'Bir AI Agent, kullanıcı isteğini belge arama ve API araçlarına bağlıyor.')]
  },
  {
    id: 'svc-2', slug: 'llm-ve-ai-uygulamalari', title: 'AI Destekli Yazılımlar',
    description: 'Web, mobil ve masaüstü yazılımlarına belge arama, özetleme ve metin üretme gibi yapay zekâ işlevleri ekliyoruz. Geliştirici araçları ve API entegrasyonları, bu işlevlerin mevcut sistemlerden de kullanılmasını sağlar.',
    features: ['Web, mobil ve masaüstü yazılım prototipleri', 'Ürün içi LLM ve API entegrasyonu', 'AI destekli editörler ve belge arama', 'Geliştirici araçları ve örnek entegrasyonlar'],
    price: { amount: 2200, currency: 'TRY' },
    images: [catalogImage('yazilim', 'Bir AI destekli uygulamanın ekranı ve bağlı geliştirici aracı.')]
  },
  {
    id: 'svc-3', slug: 'otomasyon-ve-veri-isleme', title: 'Otomasyon ve Veri İşleme',
    description: 'Tekrarlanan görevler için Workflow otomasyonu ve üretkenlik araçları tasarlıyoruz. Örneğin bir başvuruyu alıp alanlarını doğrulayan, veriyi sınıflandıran ve sonucu ilgili ekibe ileten bir akış kurulabilir.',
    features: ['Workflow ve görev otomasyonu', 'Veri temizleme, doğrulama ve dönüştürme', 'API ile kayıt aktarımı', 'İş takibi ve üretkenlik panoları'],
    price: { amount: 1800, currency: 'TRY' },
    images: [catalogImage('otomasyon', 'Bir Workflow, giriş verisini doğrulayıp iki ayrı çıktı adımına yönlendiriyor.')]
  }
];

const projects = [
  ['prj-1', 'kampus-rehberi', 'Kampüs Rehberi', 'svc-1', 'completed', 'Örnek kampüs konumları hakkında soruları yanıtlayan bir akıllı asistan senaryosu.', ['Konum ve birim arama', 'Yanıtta kaynak gösterme']],
  ['prj-2', 'talep-asistani', 'Talep Asistanı', 'svc-3', 'in-progress', 'Örnek başvuruları sınıflandırıp ilgili Workflow adımına ileten bir otomasyon senaryosu.', ['Talep sınıflandırma', 'Eksik alan kontrolü ve yönlendirme']],
  ['prj-3', 'toplanti-ozeti', 'Toplantı Özeti', 'svc-2', 'planned', 'LLM ile örnek notlardan gündem, karar ve görev özeti çıkaran bir yazılım taslağı.', ['Gündem ve karar özeti', 'Sorumlu ve teslim tarihi çıkarımı']],
  ['prj-4', 'belge-katalogu', 'Belge Kataloğu', 'svc-2', 'completed', 'Sentetik belgeleri konu ve tarihe göre keşfetmeyi sağlayan bir katalog senaryosu.', ['Belge arama', 'Konu ve tarih filtreleri']],
  ['prj-5', 'soru-bankasi', 'Soru Bankası', 'svc-2', 'in-progress', 'Örnek ders sorularını etiketleyen ve çalışma listelerinde bir araya getiren bir uygulama taslağı.', ['Konu etiketleri', 'Çalışma listeleri']],
  ['prj-6', 'staj-rehberi', 'Staj Rehberi', 'svc-2', 'planned', 'Örnek staj belgelerinden işlem sırasını ve ilgili kaynakları gösteren bir rehber taslağı.', ['Kaynak eşleştirme', 'Belge teslim adımlarını listeleme']],
  ['prj-7', 'yanit-kalite-panosu', 'Yanıt Kalite Panosu', 'svc-3', 'completed', 'Sentetik yanıtların puanlarını ölçüte göre karşılaştıran bir pano senaryosu.', ['Puan karşılaştırma', 'Eksik değerlendirmeleri işaretleme']],
  ['prj-8', 'senaryo-kontrolu', 'Senaryo Kontrolü', 'svc-1', 'in-progress', 'Örnek AI Agent görevlerindeki araç çağrılarını beklenen sonuçlarla karşılaştıran bir test senaryosu.', ['Araç çağrısı kaydı', 'Beklenen ve gerçekleşen sonuç karşılaştırması']],
  ['prj-9', 'icerik-okunabilirligi', 'İçerik Okunabilirliği', 'svc-2', 'planned', 'AI destekli bir editörde örnek metinlerin okunabilirliğini inceleyen bir yazılım taslağı.', ['Cümle uzunluğu değerlendirmesi', 'Sadeleştirme önerileri']],
  ['prj-10', 'etkinlik-yardimcisi', 'Etkinlik Yardımcısı', 'svc-1', 'planned', 'Örnek bir etkinlik programından katılımcının ilgi alanına göre oturum öneren bir asistan senaryosu.', ['Program tarama', 'Çakışan oturumları işaretleme']]
].map(([id, slug, title, serviceId, status, description, features]) => ({
  id, slug, title, serviceId, status, description, features,
  images: [catalogImage(slug, `${title} için örnek uygulama ekranı.`)],
  isDemo: true, repoUrl: null
}));

const announcements = [
  ['2026-11-10', 'demo-platform-acilisi', 'Demo Platform Açılışı', 'Platformun örnek içerikleri incelemeye açıldı.', 'Genel'],
  ['2026-11-12', 'prototip-atolyesi', 'Prototip Atölyesi', 'AI Agent ve Workflow örnekleri için atölye taslağı hazırlandı.', 'Etkinlik'],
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
      brand: 'AI Agent Üretim Platformu',
      wordmark: 'LOPIX',
      contact: { email: null, phone: null, address: null },
      header: { links: [
        { label: 'Ana Sayfa', path: 'index.html' },
        { label: 'Hakkımızda', path: 'ziyaretci/hakkimizda/index.html' },
        { label: 'Misyon-Vizyon', path: 'ziyaretci/misyon-vizyon/index.html' },
        { label: 'Hizmetlerimiz', path: 'ziyaretci/hizmetler/index.html', collection: 'services' },
        { label: 'Birimlerimiz', path: 'ziyaretci/birimler/index.html', collection: 'units' },
        { label: 'Projeler', path: 'ziyaretci/projeler/index.html' },
        { label: 'Duyurular', path: 'ziyaretci/duyurular/index.html' },
        { label: 'Sayılarla Platform', path: 'ziyaretci/istatistikler/index.html' },
        { label: 'İletişim', path: 'ziyaretci/iletisim/index.html' }
      ] },
      footer: { text: 'TBL303 ders projesi · Demo içerik',
        introduction: 'AI Agent sistemleri, LLM uygulamaları ve akıllı otomasyon için bir teknoloji platformu.',
        designer: null,
        social: [],
        links: [
        { label: 'İletişim', path: 'ziyaretci/iletisim/index.html' },
        { label: 'Yönetim Alanı', path: 'admin/index.html' }
      ] }
    },
    home: {
      title: 'AI Agent Üretim Platformu',
      introduction: 'AI Agent sistemlerinden LLM tabanlı uygulamalara, akıllı otomasyondan veri işlemeye kadar yapay zekâyı yazılımınıza bağlayın.',
      slides: [
        { id: 'slide-1', title: 'AI Agent prototipleri', description: 'Araç ve API entegrasyonu senaryolarını inceleyin.', image: demoImage(), target: { collection: 'services', id: 'svc-1' } },
        { id: 'slide-2', title: 'Örnek projeleri keşfedin', description: 'Kampüs Rehberi örneğini inceleyin.', image: demoImage(), target: { collection: 'projects', id: 'prj-1' } }
      ]
    },
    services,
    projects,
    units: [
      { id: 'unit-1', slug: 'urun-tasarimi', title: 'Ürün Tasarımı', description: 'AI Agent ve AI destekli ürünler için kullanım senaryoları hazırlar.' },
      { id: 'unit-2', slug: 'veri-ve-bilgi', title: 'Veri ve Bilgi', description: 'Sentetik veri kümeleri ve örnek belge kaynakları hazırlar.' },
      { id: 'unit-3', slug: 'kalite-ve-test', title: 'Kalite ve Test', description: 'Örnek değerlendirme ölçütleri ve test senaryoları oluşturur.' }
    ],
    announcements,
    about: {
      description: 'TBL303 kapsamında geliştirilen platform, AI Agent sistemlerini merkeze alır. LLM uygulamalarını, AI destekli yazılımları, otomasyonu, veri işlemeyi ve API entegrasyonunu örneklerle ele alır.',
      mission: 'AI Agent, LLM ve otomasyon çözümlerinin gerçek yazılım iş akışlarına nasıl bağlandığını anlaşılır örneklerle göstermek.',
      vision: 'Yapay zekâ entegrasyonunu tasarım, veri ve kalite süreçleriyle birlikte erişilebilir kılmak.'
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
