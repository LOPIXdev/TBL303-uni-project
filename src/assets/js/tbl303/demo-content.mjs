export const SCHEMA_VERSION = 6;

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

const services = [
  {
    id: 'svc-1',
    slug: 'ai-agent-sistemleri',
    title: 'AI Agent ve LLM Sistemleri',
    summary: 'Doğal dili, kişisel bağlamı ve görevleri bir araya getiren akıllı asistanlar.',
    description:
      "Belirli işlere odaklanan AI Agent'ları, LLM tabanlı asistanları ve çoklu Agent koordinasyonunu tasarlıyoruz. Doğal dilin yorumlandığı katman ile kritik işlemlerin yürütüldüğü deterministik yazılım katmanını ayırarak kontrol edilebilir sistemler hedefliyoruz. Kişisel hatırlatma, çalışma yönetimi ve uzmanlaşmış Agent ağları portföydeki örnek uygulamalardır.",
    features: [
      'Doğal dil ve bağlam yönetimi',
      'LLM entegrasyonu',
      'çoklu Agent orkestrasyonu',
      'deterministik görev yürütme',
      'onay ve doğrulama akışları'
    ],
    price: {
      amount: 1500,
      currency: 'TRY',
      kind: 'example'
    },
    images: [
      {
        path: 'assets/images/tbl303/agent.svg',
        alt: 'Bir AI Agent, isteği belge arama ve API araçlarına bağlıyor.'
      }
    ]
  },
  {
    id: 'svc-2',
    slug: 'llm-ve-ai-uygulamalari',
    title: 'AI Destekli Yazılımlar',
    summary: 'Yapay zekâ ile güçlendirilmiş web, mobil ve giyilebilir cihaz deneyimleri.',
    description:
      'Kullanıcının günlük akışına uyum sağlayan yazılım prototipleri geliştiriyoruz. AI destekli metin düzenleme, kişiselleştirilmiş öğrenme, doğal dil arayüzleri ve farklı cihazlardan veri yakalama gibi ihtiyaçlara odaklanıyoruz. Yapay zekâ uygulamanın bütün sorumluluğunu üstlenmek yerine, anlamlandırma ve editoryal destek gibi belirli işlerde kullanılır.',
    features: [
      'Web ve mobil arayüzler',
      'sesli/multimedya etkileşim',
      'kontrollü LLM editörleri',
      'kişiselleştirilmiş öğrenme deneyimi',
      'giyilebilir arayüz araştırmaları'
    ],
    price: {
      amount: 2200,
      currency: 'TRY',
      kind: 'example'
    },
    images: [
      {
        path: 'assets/images/tbl303/yazilim.svg',
        alt: 'Kullanıcı, AI uygulaması üzerinden LLM işlevine ve API’ye bağlanıyor.'
      }
    ]
  },
  {
    id: 'svc-3',
    slug: 'otomasyon-ve-veri-isleme',
    title: 'Otomasyon ve Veri İşleme',
    summary: 'Tekrarlayan süreçleri düzenli, izlenebilir ve güvenli veri akışlarına dönüştüren çözümler.',
    description:
      'Web kaynaklarını izleme, görev tanımlama, yapılandırılmış veri oluşturma ve kişisel arşivleme gibi süreçler için otomasyon prototipleri ve araştırma tasarımları oluşturuyoruz. Güvenli okuma, kaynak kontrolü, gerektiğinde kullanıcı onayı ve verilerin kontrollü saklanması temel yaklaşımımızdır.',
    features: [
      'Workflow ve web otomasyonu',
      'veri sınıflandırma ve temizleme',
      'zamanlanmış görev tasarımları',
      'read-only kontrol',
      'yerel veri arşivleme araştırmaları'
    ],
    price: {
      amount: 1800,
      currency: 'TRY',
      kind: 'example'
    },
    images: [
      {
        path: 'assets/images/tbl303/otomasyon.svg',
        alt: 'Bir iş akışı, giriş verisini doğrulayıp iki çıktı adımına yönlendiriyor.'
      }
    ]
  }
];

const projects = [
  {
    id: 'prj-clopai',
    slug: 'clopai',
    title: 'C-LOPAI',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş Agent prototipi',
    summary: "Uzmanlaşmış kişisel AI Agent'larını ortak bağlam ve raporlama mantığında bir araya getiren merkezi orkestrasyon sistemi.",
    description:
      'C-LOPAI birden çok kişisel Agent’ın ürettiği bilgileri ortak bağlamda toplar. MINDER hatırlatmaları, FORCER çalışma oturumlarını, SHAPER alışkanlık kayıtlarını, FIXER web kontrollerini ve HEALER kişisel notları ele alır. Merkez Agent, günlük sinyalleri ve geçmiş notları Telegram üzerinden gözden geçirmeyi kolaylaştırır. Tasarımda kısa raporlar ve veri köprüleri, uzman Agent’ları bağımsız geliştirirken ortak bir özet oluşturmayı sağlar.',
    features: ['Merkezi bağlam', 'uzman Agent ağı', 'rapor köprüleri', 'günlük kapanış ve arşiv', 'Telegram etkileşimi'],
    technologies: ['LLM', 'Telegram', 'Agent orchestration', 'Markdown/context', 'VPS'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/clopai-original-agent-network.png',
        alt: 'C-LOPAI botunun uzman Agent ağını anlattığı Telegram konuşması.'
      },
      
      { path: 'assets/images/tbl303/portfolio/IMG_7463.PNG', alt: 'C-LOPAI botunun Telegram konuşmasında Fixer, Minder, Forcer, Shaper ve Healer uzmanlarından oluşan Agent ağını listelemesi.' }
      
    ],
    repoUrl: null
  },
  {
    id: 'prj-minder',
    slug: 'minder',
    title: 'MINDER',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş hatırlatma prototipi',
    summary: 'Doğal dilde hatırlatma kuran ve belirlenen zamanda deterministik bildirimler sunan kişisel Agent.',
    description:
      'MINDER’da hatırlatıcı kurmak için Telegram’da neyi ne zaman hatırlamak istediğinizi yazarsınız. Agent, mesajdaki saat ve görev bilgisini ayırır. Bildirimi ilgili anda kurallı bir zamanlayıcı gönderir. Tek seferlik ve tekrarlı hatırlatmalar listelenebilir. Süresi dolan tek seferlik görevler otomatik olarak temizlenir.',
    features: [
      'Doğal dille zamanlama',
      'tek seferlik ve tekrarlı hatırlatma',
      'kayıt listesi',
      'deterministik bildirim',
      'otomatik temizlik'
    ],
    technologies: ['Telegram', 'LLM', 'Scheduler', 'State management'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/minder-scheduling.png',
        alt: 'Hatırlatma isteğinden zamanlı bildirime uzanan akış',
        caption: 'MINDER hatırlatma tasarımını açıklayan şema.'
      },
      {
        path: 'assets/images/tbl303/portfolio/IMG_7462.PNG',
        alt: 'ss',
        caption: 'ekran goruntusu minder '
      }
    ],
    repoUrl: null
  },
  {
    id: 'prj-forcer',
    slug: 'forcer',
    title: 'FORCER',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'V3 MVP',
    summary: 'Akademik çalışma oturumlarını izleyen, süreleri hesaplayan ve LLM destekli çalışma raporları oluşturan Agent.',
    description:
      'FORCER çalışma oturumlarını başlatma, mola verme, devam etme ve bitirme komutlarıyla takip eder. Kurallı bir durum makinesi süreleri hesaplarken LLM, çalışma verilerinden günlük özetler ve sonraki oturuma yönelik öneriler hazırlar. V3 MVP’nin oturum ve raporlama akışı, derslere ayrılan zamanı görünür kılar. C-LOPAI veri köprüsü, çalışma sinyallerini diğer kişisel Agent’larla bir araya getirir.',
    features: ['Oturum başlatma/bitirme', 'mola ve devam', 'süre hesaplama', 'günlük ve haftalık rapor', 'LLM koçluğu', 'bridge çıktısı'],
    technologies: ['OpenClaw', 'LLM', 'state machine', 'Agent bridge'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/forcer-video-still.png',
        alt: 'FORCER deneme videosundaki LED halkası ve devre kartı',
        caption: 'Korunan FORCER videosundan tam bir kare.'
      }
    ],
    repoUrl: null,
    video: {
      path: 'assets/images/tbl303/portfolio/forcer-circuit.mp4',
      caption: 'FORCER devre denemesinden kısa kesit.'
    }
  },
  {
    id: 'prj-shaper',
    slug: 'shaper',
    title: 'SHAPER',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş alışkanlık takibi prototipi',
    summary: 'Doğal dil ve giyilebilir arayüzlerle günlük alışkanlık kayıtlarını yapılandıran hibrit kişisel Agent.',
    description:
      'SHAPER, alışkanlıkları Telegram’da kısa mesajlarla veya akıllı saatte birkaç dokunuşla kaydetmeyi kolaylaştırır. Belirli komutlar kurallı olarak işlenir. Yapay zekâ, serbest biçimli kayıtları yorumlamaya ve bunları özetlemeye yardımcı olur. Wear OS prototipi bilekten hızlı erişim sunar. Yerel JSON ve JSONL kayıtları, dönemsel özetler ile C-LOPAI’a rapor aktarımı için temel oluşturur.',
    features: ['Doğal dilde kayıt', 'kurallı komut işleme', 'günlük/haftalık özet', 'yerel yapılandırılmış veri', 'Wear OS prototipi'],
    technologies: ['OpenClaw', 'Telegram', 'Wear OS', 'JSON/JSONL', 'LLM'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/shaper-original-watch-controls.png',
        alt: 'SHAPER akıllı saat prototipinin kontrol ekranı.'
      },
      { path: 'assets/images/tbl303/portfolio/shaper-original-watch-start.webp', alt: 'SHAPER akıllı saat prototipinin başlangıç ekranı.' },
      { path: 'assets/images/tbl303/portfolio/shaper-original-watch-record.webp', alt: 'SHAPER akıllı saat prototipinin kayıt ekranı.' },
      { path: 'assets/images/tbl303/portfolio/shaper-original-watch-response.webp', alt: 'SHAPER akıllı saat prototipinin yanıt ekranı.' },
      { path: 'assets/images/tbl303/portfolio/IMG_7464.PNG', alt: 'eski ekran goruntusu' }
    ],
    repoUrl: null
  },
  {
    id: 'prj-healer',
    slug: 'healer',
    title: 'HEALER',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş kişisel not asistanı prototipi',
    summary: 'Kişisel notları, düşünce temalarını ve uzun dönem bağlamı düzenlemeye odaklanan AI farkındalık asistanı.',
    description:
      'HEALER, konuşma ve günlük notlarda tekrar eden temaları fark etmeye yardımcı olan bir kişisel not asistanıdır. Önceki bağlamı kullanarak notları bir araya getirir ve gözden geçirmeye uygun özetler hazırlar. Uzun dönem hafıza tasarımı, ilgili notları bulmaya ve yeni kayıtlarla ilişkilendirmeye odaklanır. Projenin kapsamı kişisel notların düzenlenmesi ve öz değerlendirmedir. Terapi, teşhis ve tedavi kapsam dışındadır.',
    features: [
      'Konuşma bağlamı',
      'not ve tema düzenleme',
      'uzun dönem hafıza tasarımı',
      'yapılandırılmış kişisel özet',
      'kullanıcı kontrolü'
    ],
    technologies: ['LLM', 'Telegram', 'context/memory', 'bilgi destekli yanıt tasarımı'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/healer-notes.png',
        alt: 'Kişisel notları tema ve özet adımlarına bağlayan şema',
        caption: 'HEALER not düzenleme yaklaşımının temsili şeması.'
      },
      {
        path: 'assets/images/tbl303/portfolio/IMG_7466.PNG',
        alt: '--',
        caption: 'ekran gpruntusu'
      }
    ],
    repoUrl: null
  },
  {
    id: 'prj-pace',
    slug: 'pace',
    title: 'PACE',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'in-progress',
    stage: 'İlk nesil bot geliştirildi · Yeni nesil tasarım sürüyor',
    summary: 'Akademik veriyi ve kişisel bağlamı birleştiren, ders planlaması ve kariyer karar desteği için geliştirilmiş AI asistanı.',
    description:
      'PACE, öğrencilerin ders ve kariyer planlarını gözden geçirmesine yardımcı olmak için geliştirildi. İlk nesil Telegram botu, Python ile Notion ders verilerini ve yerel Markdown notlarını bir araya getirir. Günlük plan ve dersler doğal dille ya da /bugun ve /ders kısayollarıyla sorulabilir. Yeni nesil tasarım, not ortalaması senaryoları, ders öncelikleri ve uzun vadeli kariyer planlaması üzerine kurulu.',
    features: [
      'Notion bağlamı',
      'Telegram komutları',
      'asenkron Python servisleri',
      'yerel Markdown belleği',
      'GNO senaryoları (yeni nesil)',
      'ders ve kariyer planlama (yeni nesil)'
    ],
    technologies: ['Python 3.10+', 'python-telegram-bot', 'Notion SDK', 'DeepSeek/OpenAI SDK (ilk nesil)', 'GPT (yeni nesil)'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/pace-planning.png',
        alt: 'Ders verisini plan ve hatırlatma adımlarına bağlayan şema',
        caption: 'PACE ilk nesil prototipinin veri akışı.'
      },
      {
        path: 'assets/images/tbl303/portfolio/IMG_7467.PNG',
        alt: 'Ders verisini plan ',
        caption: 'PACE SS eski1.'
      }
    ],
    repoUrl: null
  },
  {
    id: 'prj-daymote',
    slug: 'daymote',
    title: 'DAYMOTE',
    serviceId: 'svc-2',
    kind: 'real',
    status: 'in-progress',
    stage: 'Teknik çekirdek hazır · Kullanıcı deneyimi geliştiriliyor',
    summary: 'Günlük yaşamın küçük parçalarını gerçekleştiği anda yakalayıp kişisel bir zaman çizelgesinde birleştiren AI destekli günlük.',
    description:
      'DAYMOTE, küçük anları yaşandıkları anda kaydetmek ve günün akışını daha sonra hatırlamak için tasarlanmış kişisel bir günlük. Original Timeline kayıtları ilk hâliyle saklar. Refined Journal, kullanıcının anlatımını koruyarak daha okunaklı bir metin hazırlamaya yardımcı olur. Teknik çekirdeğin ardından web, mobil ve giyilebilir cihazlarda ses, metin, fotoğraf ve video kaydetme deneyimleri geliştiriliyor.',
    features: [
      'Ses/metin ve multimedya kayıt tasarımı',
      'kronolojik kişisel arşiv',
      'Original Timeline/Refined Journal',
      'kontrollü AI editörü',
      'farklı cihazlara uyum',
      'kullanıcı kontrolü'
    ],
    technologies: [
      'Web/PWA',
      'Wear OS',
      'FastAPI/SQLite altyapı yönü',
      'LLM editör (mevcut gerçek stack ve özellikler bağımsız doğrulanmadı)'
    ],
    images: [
      { path: 'assets/images/tbl303/portfolio/daymote-original-timeline.webp', alt: 'DAYMOTE boş zaman çizelgesi.' },
      { path: 'assets/images/tbl303/portfolio/daymote-original-sign-in.webp', alt: 'DAYMOTE çalışma alanı giriş ekranı.' },
      { path: 'assets/images/tbl303/portfolio/daymote-original-text-entry.webp', alt: 'DAYMOTE Türkçe metin kaydı örneği.' },
      { path: 'assets/images/tbl303/portfolio/daymote-original-audio-entry.webp', alt: 'DAYMOTE ses kaydı ayrıntısı.' }
    ],
    repoUrl: null,
    slogan: 'Little moments. A whole life.'
  },
  {
    id: 'prj-vera',
    slug: 'vera',
    title: 'VERA',
    serviceId: 'svc-2',
    kind: 'real',
    status: 'archived',
    stage: 'Mühendislik retrospektifi',
    summary:
      'WhatsApp tabanlı AI yaşam asistanı girişiminden, sürdürülebilir yazılım mimarisi üzerine bir mühendislik deneyimine dönüşen proje.',
    description:
      'VERA, beslenme ve alışkanlıkların WhatsApp üzerinden doğal dille takip edilmesini amaçlayan bir ürün girişimiydi. İlk prototipler, kişisel profil, mesajla kayıt, bağlam hafızası ve raporlamayı aynı akışta topladı. VERA ticari ürüne dönüşmeden arşivlendi. Prototipler, kapsam yönetimi, teknik borç ve sürdürülebilir mimari üzerine bir mühendislik deneyimine dönüştü. VERA G, bu deneyimden doğan daha sade bir kişisel iş akışı araştırması.',
    features: [
      'WhatsApp prototip deneyimi',
      'doğal dilde profil/kayıt fikri',
      'kişisel hafıza',
      'kontrollü kayıt tasarımı',
      'mühendislik retrospektifi',
      'sadeleştirme vizyonu'
    ],
    technologies: ['WhatsApp', 'LLM', 'conversational UX', 'context', 'retrospective'],
    images: [
      { path: 'assets/images/tbl303/portfolio/vera-original-onboarding.png', alt: 'VERA WhatsApp prototipinin karşılama konuşması.' },
      { path: 'assets/images/tbl303/portfolio/vera-original-onboarding.webp', alt: 'VERA WhatsApp prototipinin karşılama konuşması.' },
      { path: 'assets/images/tbl303/portfolio/IMG_5373.PNG', alt: 'VERA WhatsApp prototipinin karşılama konuşması.' },
      { path: 'assets/images/tbl303/portfolio/IMG_5333.PNG', alt: 'VERA WhatsApp prototipinin karşılama konuşması.' },
      { path: 'assets/images/tbl303/portfolio/IMG_5283.PNG', alt: 'VERA WhatsApp prototipinin karşılama konuşması.' }
    ],
    repoUrl: null
  },
  {
    id: 'prj-engram',
    slug: 'engram',
    title: 'ENGRAM',
    serviceId: 'svc-2',
    kind: 'real',
    status: 'in-progress',
    stage: 'Öğrenme akışı tasarlandı · Entegrasyonlar geliştiriliyor',
    summary: 'Doğal İngilizce konuşmalarını kişiselleştirilmiş öğrenme döngüsüne dönüştüren sesli AI ve Notion tabanlı sistem.',
    description:
      'ENGRAM, İngilizce pratiğini doğal konuşmanın içine yerleştirir. Tasarlanan akışta kullanıcı konuşma sırasında yeni bir kelimeyi veya anlatmak istediği bir fikri işaretleyebilir. Oturum sonrasında öne çıkan örnekler, kelimeler ve bir sonraki konuşma için öneriler Notion’da düzenlenir. Kullanıcının kendi ifadeleriyle örnek yanıtları ayrı tutan kayıt düzeni, tekrar eden güçlükleri ve ilerlemeyi izlemeye odaklanır.',
    features: [
      'Sesli pratik',
      'kelime/fikir işaretleme',
      'oturum sonrası analiz',
      'Notion öğrenme belleği',
      'mükerrer kayıt önleme tasarımı',
      'uzun vadeli gelişim profili'
    ],
    technologies: ['ChatGPT Live', 'LLM', 'Notion', 'session protocol', 'evidence-based learning'],
    images: [{ path: 'assets/images/tbl303/portfolio/og.png', alt: 'ENGRAM proje logosu.' }],
    repoUrl: null
  },
  {
    id: 'prj-luma',
    slug: 'luma',
    title: 'LUMA',
    serviceId: 'svc-2',
    kind: 'concept',
    status: 'planned',
    stage: 'Bluetooth ses ön denemesi tamamlandı',
    summary: 'Kişisel yapay zekâya ses ve giyilebilir cihazlar üzerinden daha doğal erişim sağlayan arayüz araştırması.',
    description:
      'LUMA, kişisel yapay zekâya erişimi telefon ekranının dışına taşımayı amaçlayan giyilebilir bir arayüz araştırması. İlk donanım denemesinde akıllı gözlük üzerinden Bluetooth ses bağlantısı doğrulandı. Sonraki tasarım adımları, sesli etkileşimi kişisel bağlamla birleştirmeyi ve saat, gözlük ile mobil cihazlarda görsel etkileşimi incelemeyi kapsıyor.',
    features: [
      'Ses öncelikli giyilebilir arayüz',
      'Bluetooth ses ön doğrulaması',
      'doğru bağlama erişim tasarımı',
      'cihazlar arası etkileşim vizyonu',
      'multimodal gelecek senaryoları'
    ],
    technologies: ['Wearable Computing', 'Bluetooth', 'ChatGPT', 'iOS/Android/Wear OS', 'Hardware PoC'],
    images: [
      { path: 'assets/images/tbl303/portfolio/luma-original-companion-app.webp', alt: 'LUMA araştırmasında kullanılan fiziksel akıllı gözlük.' },
      {
        path: 'assets/images/tbl303/portfolio/luma-original-glasses.webp',
        alt: 'Gözlüğün yardımcı uygulamasındaki örnek görsel sohbet.',
        caption: 'Donanım denemesinde kullanılan yardımcı uygulama.'
      }
    ],
    repoUrl: null,
    slogan: 'AI within reach. Life uninterrupted.'
  },
  {
    id: 'prj-fixer',
    slug: 'fixer',
    title: 'FIXER',
    serviceId: 'svc-3',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş otomasyon prototipi',
    summary: 'Doğal dilde verilen web takip isteklerini kontrollü görevlere dönüştüren ve güvenli okuma testleri yapan Agent.',
    description:
      'FIXER, tekrar eden web kontrollerini doğal dille tarif edilen görevlere dönüştürür. Prototip görev türünü, kaynağı, tarihi ve kontrol koşullarını bir taslakta toplar. Kullanıcı onayından sonra mükerrer kayıt kontrolü yapar ve izinli bağlantılarda salt okunur denemeler yürütür. İlk örnekler arasında uçuş fiyatı takip taslağı, kaynağıyla birlikte yanıt verdiği sorgular ve erişim engeli bildirimleri bulunuyor.',
    features: [
      'Doğal dilden görev taslağı',
      'insan onayı',
      'mükerrer görev kontrolü',
      'read-only browser planı',
      'erişim anomalisi bildirimi',
      'kaynak bağlantıları'
    ],
    technologies: ['LLM', 'browser automation', 'allowlist', 'workflow', 'human-in-the-loop'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/fixer-original-telegram.png',
        alt: 'FIXER botunun kaynak gösterdiği tarihsel Telegram konuşması.'
      },
      {
        path: 'assets/images/tbl303/portfolio/IMG_7465.PNG',
        alt: 'Kullanıcı onayından salt okunur kaynak kontrolüne giden görev akışı',
        caption: 'ekrangoruntu fixer.'
      }
    ],
    repoUrl: null
  },
  {
    id: 'prj-btwin-0',
    slug: 'btwin-0',
    title: 'BTWIN.0',
    serviceId: 'svc-3',
    kind: 'concept',
    status: 'in-progress',
    stage: 'Veri toplama sürüyor · Uzun vadeli araştırma',
    summary:
      'Yaklaşık 15 yıllık dijital ayak izini güvenli bir kişisel bilgi arşivine dönüştürerek gelecekteki dijital ikiz araştırmalarına hazırlayan proje.',
    description:
      'BTWIN.0, yaklaşık 15 yıllık dijital izi düzenli bir kişisel bilgi arşivinde bir araya getiren uzun vadeli bir araştırma. İlk aşamada belgeler, notlar ve medya, kaynak ve tarih bilgileri korunarak toplanıyor. Proje sahibinin beyanına göre arşiv 50 GB’ı geçti. Sonraki hedefler yerel yapay zekâ ile sınıflandırma, semantik arama ve izole saklama. Uzun vadeli araştırma, bu kişisel bilgi temelinin etik ve teknik koşullar sağlandığında bir dijital ikiz modeline nasıl kaynaklık edebileceğini inceliyor.',
    features: [
      'Aktif veri toplama',
      'tarihsel arşiv düzeni',
      'yerel AI ile sınıflandırma (hedef)',
      'semantik arama ve bilgi grafiği (hedef)',
      'izole saklama ve anonimleştirme (hedef)',
      'kişiselleştirilmiş model araştırması (uzun vade)'
    ],
    technologies: ['Offline AI', 'data engineering', 'semantic indexing', 'digital twin research', 'privacy-by-design'],
    images: [
      { path: 'assets/images/tbl303/portfolio/btwin-0-animation-cover.webp', alt: 'BTWIN.0 kavramsal animasyonunun ilk karesi.' },
      { path: 'assets/images/tbl303/portfolio/btwin-0-animation.gif', alt: 'BTWIN.0 dijital ikiz araştırmasının kavramsal animasyonu.' },
      {
        path: 'assets/images/tbl303/portfolio/btwin-0-archive.svg',
        alt: 'Veri kaynaklarından düzenli kişisel arşive uzanan akış',
        caption: 'BTWIN.0 için kavramsal veri akışı.'
      }
    ],
    repoUrl: null
  }
];

const units = [
  {
    id: 'unit-1',
    slug: 'urun-ve-ar-ge',
    title: 'Ürün ve Ar-Ge',
    description:
      'Kişisel Agent fikirlerinin araştırılması, kullanım senaryolarının tanımlanması ve yeni prototiplerin geliştirilmesine odaklanan birim.',
    activities: ['Agent davranış tasarımı', 'LLM değerlendirmesi', 'LUMA ve BTWIN.0 gibi araştırma fikirleri', 'prototip kabul kriterleri'],
    serviceIds: ['svc-1', 'svc-2']
  },
  {
    id: 'unit-2',
    slug: 'otomasyon-sistemleri',
    title: 'Otomasyon ve Veri Sistemleri',
    description:
      'Veri kaynaklarının güvenli biçimde işlenmesi, tekrarlayan işlerin tanımlanması ve sistemlerin kontrollü biçimde bağlanması üzerine odaklanan birim.',
    activities: ['doğal dilden görev tanımı', 'veri sınıflandırma', 'read-only web kontrolü', 'arşiv ve bağlam akışları'],
    serviceIds: ['svc-1', 'svc-3']
  },
  {
    id: 'unit-3',
    slug: 'yazilim-ve-entegrasyon',
    title: 'Yazılım ve Kullanıcı Deneyimi',
    description:
      'AI destekli yazılımların erişilebilir, anlaşılır ve farklı ekranlara uyumlu deneyimler olarak tasarlanmasına odaklanan birim.',
    activities: ['responsive web, mobil/giyilebilir arayüz, kayıt deneyimleri, UI/UX ve test'],
    serviceIds: ['svc-2', 'svc-3']
  }
];

const announcements = [
  {
    id: 'ann-portfoy-vitrini',
    slug: 'portfoy-vitrini',
    date: '2026-12-05',
    category: 'Genel',
    title: 'LOPIX Proje Vitrini Hazırlandı',
    summary: '12 proje, üç hizmet alanında tanıtılıyor.',
    content:
      'LOPIX projesi kapsamında geliştirilen prototipler, tarihsel mühendislik deneyimleri ve araştırma konseptleri üç hizmet kategorisinde bir araya getirildi. Her proje kendi amacı, özellikleri ve geliştirme durumuyla tanıtılıyor. Site bir TBL303 ders projesi vitrini ve içerik yönetimi demosudur.',
    attachment: null
  },
  {
    id: 'ann-daymote-gelistirme',
    slug: 'daymote-gelistirme',
    date: '2026-12-05',
    category: 'Proje',
    title: 'DAYMOTE Ürün Geliştirme Süreci',
    summary: 'Anlık kişisel kayıt ve AI düzenleme deneyimi.',
    content:
      'Günlük yaşamın küçük parçalarını gerçekleştiği anda kaydetmeye odaklanan Daymote, orijinal içeriği koruyan bir zaman çizelgesi ve kontrollü AI editörü yaklaşımıyla tasarlandı. Teknik çekirdekten sonra kullanıcı deneyimi ve son doğrulamalar üzerinde çalışılıyor.',
    attachment: null
  },
  {
    id: 'ann-agent-ekosistemi',
    slug: 'agent-ekosistemi',
    date: '2026-12-05',
    category: 'Hizmet',
    title: 'Kişisel AI Agent Ekosistemi',
    summary: "C-LOPAI ve uzmanlaşmış Agent'lar.",
    content:
      "C-LOPAI, MINDER, FORCER, SHAPER, FIXER ve HEALER gibi farklı ihtiyaçlara odaklanan Agent'ları ortak bağlam ve uzmanlaşma fikri altında değerlendiriyor. Doğal dil ve deterministik yazılım mantığının ayrılması, tasarımın önemli ilkelerinden biri.",
    attachment: {
      name: 'ai-agent-sistem-semasi.svg',
      mimeType: 'image/svg+xml',
      sizeBytes: 1155,
      path: 'assets/images/tbl303/agent.svg'
    }
  },
  {
    id: 'ann-luma-arastirma',
    slug: 'luma-arastirma',
    date: '2026-12-05',
    category: 'Proje',
    title: 'LUMA Giyilebilir AI Araştırması',
    summary: 'Donanım ön doğrulaması ve gelecek arayüz vizyonu.',
    content:
      'LUMA araştırması, giyilebilir cihazlar üzerinden kişisel AI sistemlerine daha az adımla erişmeyi hedefliyor. İlk ses iletişimi ön doğrulaması, gelecekteki donanım ve platform entegrasyonlarının araştırılması için bir başlangıç niteliğinde.',
    attachment: null
  },
  {
    id: 'ann-akademik-ai',
    slug: 'akademik-ai',
    date: '2026-12-05',
    category: 'Proje',
    title: 'Akademik AI Sistemleri',
    summary: "PACE, FORCER ve ENGRAM'ın öğrenme/çalışma yaklaşımı.",
    content:
      'PACE akademik planlama, FORCER çalışma ritmi ve ENGRAM doğal konuşma tabanlı dil öğrenimi üzerine odaklanıyor. Üç ayrı proje, kişiselleştirilmiş bağlam ve kullanıcının kendi verisiyle anlamlı karar desteği üretme fikrini farklı yönlerden ele alıyor.',
    attachment: null
  },
  {
    id: 'ann-btwin-veri',
    slug: 'btwin-veri',
    date: '2026-12-05',
    category: 'Genel',
    title: 'BTWIN.0 Veri Arşivi Araştırması',
    summary: 'Uzun vadeli kişisel AI belleği için veri toplama.',
    content:
      'Gelecekteki kişisel AI sistemleri için dijital izlerin düzenli ve mahremiyete duyarlı biçimde arşivlenmesi üzerine bir araştırma yürütülüyor. Kullanıcı beyanına göre 50 GB üzerinde veri biriktirilen çalışmada yerel AI analizi ve güvenli bilgi belleği sonraki araştırma adımlarıdır.',
    attachment: null
  }
];

const about = {
  description:
    "LOPIX, yapay zekâ ve yazılım mühendisliğinin kişisel üretkenlik, öğrenme, veri yönetimi ve günlük deneyimlerle buluştuğu bir geliştirme ekosistemidir. Çıkış noktamız, yapay zekânın yalnızca sorulara cevap veren bir araç olarak değil, belirli görevleri anlayan, gerektiğinde veriyle çalışan ve kullanıcı kontrolünü koruyan bir yazılım bileşeni olarak kullanılabilmesidir.\n\nPortföyümüzde doğal dil tabanlı hatırlatıcılar, akademik asistanlar, kişisel takip Agent'ları, çoklu Agent orkestrasyonu, giyilebilir arayüzler ve kişisel veri arşivleme araştırmaları yer alır. Bazıları geliştirilen prototipler, bazıları geçmiş mühendislik deneyimleri, bazıları ise geleceğe dönük araştırma vizyonlarıdır.\n\nYaklaşımımız; karmaşık problemleri küçük, test edilebilir modüllere ayırmak, kritik işlemlerde deterministik yazılım mantığını kullanmak ve yapay zekâyı bağlam gerektiren noktalara yerleştirmektir. Kullanıcı kontrolü, veri mahremiyeti ve sürdürülebilir geliştirme bu yaklaşımın temel parçalarıdır.\n\nBu web sitesi, Kocaeli Üniversitesi TBL303 Web Tasarımı dersi kapsamında hazırlanmış akademik bir platform vitrini ve içerik yönetimi demosudur.",
  mission:
    'Yapay zekâ teknolojilerini anlaşılır, erişilebilir ve kullanıcı odaklı yazılımlara dönüştürmek; tekrarlayan görevleri azaltan, bilgiyi anlamlandıran ve insanların kendi dijital süreçleri üzerindeki kontrolünü güçlendiren çözümler tasarlamak.',
  vision:
    'Kişisel AI Agent sistemleri, güvenli veri işleme ve farklı cihazlara uyum sağlayan yazılımlar arasında bütünlüklü bir ekosistem geliştirmek. Uzun vadede yapay zekânın insanın düşünme, öğrenme ve üretme süreçlerini destekleyen, mahremiyete duyarlı bir teknoloji katmanı olmasına katkıda bulunmak.',
  principles: ['Modüler geliştirme', 'İnsan kontrolü', 'Veriye sadakat', 'Mahremiyet odaklı tasarım', 'Sürekli öğrenme ve doğrulama']
};

const home = {
  title: 'AI Agent Üretim Platformu',
  introduction: 'Yapay zekâyı günlük hayatın, yazılımın ve iş akışlarının doğal bir parçasına dönüştüren modüler sistemler geliştiriyoruz.',
  aboutIntroduction:
    "LOPIX; kişisel AI Agent'ları, yapay zekâ destekli uygulamaları ve veri otomasyonunu aynı geliştirme yaklaşımı altında buluşturan bir proje platformudur. Gerçek prototiplerden uzun vadeli araştırma fikirlerine uzanan portföyümüzü keşfedin.",
  announcementIntroduction: 'Portföyden ve araştırma çalışmalarından güncellemeler.',
  slides: ['svc-1', 'svc-2', 'svc-3'],
  featuredProjects: ['prj-clopai', 'prj-daymote', 'prj-luma']
};

export function createDemoContent() {
  return structuredClone({
    schemaVersion: SCHEMA_VERSION,
    site: {
      brand: 'AI Agent Üretim Platformu',
      wordmark: 'LOPIX',
      contact: {
        email: 'bberksacti@gmail.com',
        phone: '+90 539 338 06 18',
        address: 'Kocaeli Üniversitesi, Umuttepe Yerleşkesi, İzmit/Kocaeli, Türkiye',
        map: {
          label: 'Umuttepe Yerleşkesi — akademik demo konumu',
          query: 'Kocaeli Üniversitesi Umuttepe Yerleşkesi, İzmit, Kocaeli',
          isDemo: true
        },
        feedbackRecipient: 'bberksacti@gmail.com'
      },
      header: { links: siteNavigationDefaults.header },
      footer: {
        text: '© 2026 LOPIX · TBL303 Web Tasarımı ders projesi',
        introduction:
          'LOPIX, yapay zekâ destekli yazılımlar, kişisel Agent sistemleri ve akıllı otomasyon üzerine geliştirilen bir proje ve Ar-Ge vitrini.',
        designer: 'Bilal Berk Saçtı',
        designerUrl: 'https://www.linkedin.com/in/berksacti/',
        social: [
          { label: 'LinkedIn', url: 'https://www.linkedin.com/in/berksacti/' },
          { label: 'GitHub', url: 'https://github.com/LOPIXdev' },
          { label: 'Web', url: 'https://lopix.dev' }
        ],
        links: siteNavigationDefaults.footer
      }
    },
    home,
    services,
    projects,
    units,
    announcements,
    about,
    statistics: {
      periods: ['2026-08', '2026-09', '2026-10', '2026-11'],
      series: [
        { id: 'stat-1', label: 'Örnek iş akışı sayısı', values: [2, 4, 7, 10] },
        { id: 'stat-2', label: 'Örnek test senaryosu', values: [4, 9, 13, 21] }
      ]
    }
  });
}
