export const SCHEMA_VERSION = 4;

const image = (path, alt) => ({ path: `assets/images/${path}`, alt });
const catalogImage = (name, alt) => image(`tbl303/${name}.svg`, alt);

const services = [
  {
    id: 'svc-1', slug: 'ai-agent-sistemleri', title: 'AI Agent ve LLM Sistemleri',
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
    images: [catalogImage('yazilim', 'Kullanıcı, AI uygulaması üzerinden LLM işlevine ve geliştirici API’sine bağlanıyor.')]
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
  ['ann-1', '2026-11-10', 'demo-platform-acilisi', 'Demo Platform Açılışı',
    'Hizmet ve proje katalogları incelemeye açıldı.',
    'TBL303 demo platformunda üç çözüm alanı ve on örnek proje senaryosu yer alıyor. Hizmet sayfalarında örnek paket kapsamları, proje detaylarında ise ilgili hizmet bağlantıları bulunuyor.', 'Genel'],
  ['ann-2', '2026-11-12', 'prototip-atolyesi', 'Prototip Atölyesi Taslağı',
    'Bir AI Agent görevini planlama ve araç çağrılarına ayıran örnek bir çalışma hazırlandı.',
    'Atölye taslağı, bir belge sorgusunu görev adımlarına ayırmayı ve araç çağrısının sonucunu denetlemeyi ele alıyor. Katılımcı senaryosu sentetik kampüs kayıtları üzerine kurulu.', 'Etkinlik',
    { name: 'atolye-taslagi.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', sizeBytes: 16384 }],
  ['ann-3', '2026-11-15', 'belge-katalogu-guncellemesi', 'Belge Kataloğu Güncellemesi',
    'Demo kataloğa konu ve tarih filtrelerini açıklayan yeni örnekler eklendi.',
    'Belge Kataloğu senaryosu, sentetik ders yönergeleri ve teslim takvimleri üzerinden aramanın nasıl daraltılabileceğini gösteriyor. Örnek kayıtlar konu etiketleri ve tarih alanıyla düzenleniyor.', 'Proje'],
  ['ann-4', '2026-11-18', 'degerlendirme-ornekleri', 'Değerlendirme Örnekleri',
    'Örnek Agent yanıtları için kaynak ve kapsam ölçütleri belirlendi.',
    'Demo değerlendirme, yanıtın soruyu karşılayıp karşılamadığını ve verdiği kaynağın yanıtı destekleyip desteklemediğini inceliyor. Eksik kaynak ve eksik kapsam durumları ayrı senaryolarda ele alınıyor.', 'Genel'],
  ['ann-5', '2026-11-21', 'demo-sunum-taslagi', 'Demo Sunum Taslağı',
    'Sunum akışı, hizmet kataloğu ve üç uygulama senaryosunu kapsıyor.',
    'Örnek sunum, kampüs asistanı, toplantı özeti ve başvuru yönlendirme senaryolarını ele alıyor. Her senaryo için kullanılan veri, beklenen çıktı ve doğrulama adımları konuşulacak.', 'Etkinlik',
    { name: 'sunum-taslagi.pdf', mimeType: 'application/pdf', sizeBytes: 24576 }],
  ['ann-6', '2026-11-23', 'agent-sistem-semasi', 'AI Agent Sistem Şeması',
    'Kullanıcı isteğinin belge arama ve API araçlarına nasıl yönlendirildiğini gösteren örnek şema yayımlandı.',
    'Şema, kullanıcı isteğinden başlayan basit bir Agent akışını gösteriyor. Agent, isteğe göre belge arama veya API aracını seçiyor.\n\nHizmet kataloğundaki bu örnek görseli duyuru ekinden de indirebilirsiniz.', 'Hizmet',
    { name: 'ai-agent-sistem-semasi.svg', mimeType: 'image/svg+xml', sizeBytes: 1155, path: 'assets/images/tbl303/agent.svg' }]
].map(([id, date, slug, title, summary, content, category, attachment = null]) => ({
  id, slug, date, title, summary, content, category, attachment
}));

export const siteNavigationDefaults = {
  header: [
    { label: 'Ana Sayfa', path: 'index.html' },
    { label: 'Hakkımızda', path: 'ziyaretci/hakkimizda/index.html' },
    { label: 'Misyon-Vizyon', path: 'ziyaretci/misyon-vizyon/index.html' },
    { label: 'Hizmetlerimiz', path: 'ziyaretci/hizmetler/index.html', collection: 'services' },
    { label: 'Birimlerimiz', path: 'ziyaretci/birimler/index.html', collection: 'units' },
    { label: 'Projeler', path: 'ziyaretci/projeler/index.html' },
    { label: 'Duyurular', path: 'ziyaretci/duyurular/index.html' },
    { label: 'Sayılarla Platform', path: 'ziyaretci/istatistikler/index.html' },
    { label: 'İletişim', path: 'ziyaretci/iletisim/index.html' }
  ],
  footer: [
    { label: 'İletişim', path: 'ziyaretci/iletisim/index.html' },
    { label: 'Demo Yönetim Paneli', path: 'admin/index.html' }
  ]
};

export function createDemoContent() {
  return structuredClone({
    schemaVersion: SCHEMA_VERSION,
    site: {
      brand: 'AI Agent Üretim Platformu',
      wordmark: 'LOPIX',
      contact: {
        email: null, phone: null,
        address: 'Kocaeli Üniversitesi Umuttepe Yerleşkesi, Kabaoğlu Mahallesi, Baki Komsuoğlu Bulvarı No: 515, 41001 İzmit/Kocaeli',
        map: { label: 'Kocaeli Üniversitesi Umuttepe Yerleşkesi', query: 'Kocaeli Üniversitesi Umuttepe Yerleşkesi Rektörlük, İzmit, Kocaeli', isDemo: true },
        feedbackRecipient: null
      },
      header: { links: siteNavigationDefaults.header },
      footer: { text: 'TBL303 ders projesi · Demo içerik',
        introduction: 'AI Agent sistemleri, LLM uygulamaları ve akıllı otomasyon için bir teknoloji platformu.',
        designer: null,
        social: [],
        links: siteNavigationDefaults.footer
      }
    },
    home: {
      title: 'AI Agent Üretim Platformu',
      introduction: 'AI Agent ve LLM sistemlerini veriye, araçlara ve yazılıma bağlayarak akıllı iş akışları ve yapay zekâ destekli uygulamalar geliştiriyoruz.',
      slides: ['svc-1', 'svc-2', 'svc-3'],
      featuredProjects: ['prj-1', 'prj-2', 'prj-3']
    },
    services,
    projects,
    units: [
      { id: 'unit-1', slug: 'urun-ve-ar-ge', title: 'Ürün ve Ar-Ge',
        description: 'Kullanıcı ihtiyacını tanımlar, AI Agent ve LLM prototiplerini karşılaştırır ve ürün kararları için değerlendirme ölçütleri geliştirir.',
        activities: ['Kampüs asistanı için görev ve araç kullanım senaryoları hazırlama', 'Örnek yanıtların kaynak tutarlılığını değerlendirme'],
        serviceIds: ['svc-1', 'svc-2'] },
      { id: 'unit-2', slug: 'otomasyon-sistemleri', title: 'Otomasyon Sistemleri',
        description: 'Tekrarlanan iş adımlarını güvenilir Workflow’lara dönüştürür. Veri doğrulama, sınıflandırma, API bağlantıları ve insan onayı gerektiren noktaları tasarlar.',
        activities: ['Örnek başvuruları eksik alan kontrolünden geçirip ilgili kuyruğa yönlendirme', 'Akış hatalarını ve inceleme adımlarını izleme'],
        serviceIds: ['svc-3', 'svc-1'] },
      { id: 'unit-3', slug: 'yazilim-ve-entegrasyon', title: 'Yazılım ve Entegrasyon',
        description: 'Web, mobil ve masaüstü yazılımları için AI destekli özellikler, geliştirici araçları ve mevcut sistemlerle güvenli API entegrasyonları tasarlar.',
        activities: ['Bir belge kataloğuna LLM destekli arama ekleme', 'Örnek istemci ve API sözleşmesi hazırlama'],
        serviceIds: ['svc-2', 'svc-3'] }
    ],
    announcements,
    about: {
      description: 'AI Agent Üretim Platformu, TBL303 kapsamında geliştirilen bir teknoloji ve yazılım projesidir. AI Agent geliştirme ana faaliyet alanımızdır. LLM tabanlı sistemler, AI destekli yazılımlar, akıllı otomasyon, geliştirici araçları ve yeni yazılım çözümleri de platformun kapsamına girer.',
      mission: 'AI Agent ve LLM sistemlerini veri kaynaklarına, API’lere ve kullanıcıların günlük iş akışlarına bağlayan çözümler tasarlamak. Prototipleri açık kullanım senaryoları ve doğrulanabilir kabul ölçütleriyle değerlendirmek.',
      vision: 'Yapay zekâ entegrasyonunun farklı yazılım ortamlarında erişilebilir, ölçülebilir ve sürdürülebilir olduğu bir geliştirme yaklaşımı oluşturmak. Yeniden kullanılabilir araçlarla yeni uygulamaların denenmesini ve geliştirilmesini kolaylaştırmak.'
    },
    statistics: {
      periods: ['2026-08', '2026-09', '2026-10', '2026-11'],
      series: [
        { id: 'stat-1', label: 'Örnek iş akışı sayısı', values: [2, 4, 7, 10] },
        { id: 'stat-2', label: 'Örnek test senaryosu', values: [4, 9, 13, 21] }
      ]
    }
  });
}
