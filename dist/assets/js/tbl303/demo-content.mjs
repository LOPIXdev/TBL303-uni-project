export const SCHEMA_VERSION = 5;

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
    stage: 'Geliştirilmiş Agent prototipi · çekirdek işlevler',
    summary: "Uzmanlaşmış kişisel AI Agent'larını ortak bağlam ve raporlama mantığında bir araya getiren merkezi orkestrasyon sistemi.",
    description:
      "C-LOPAI, farklı görevler için geliştirilen kişisel Agent'ları tek bir merkezi bağlam altında değerlendirmek üzere tasarlanmıştır. MINDER, SHAPER, FORCER, FIXER ve HEALER gibi modüller farklı ihtiyaçlara odaklanırken ana Agent günlük sinyalleri, geçmiş notları ve özetleri anlamlandırır. Telegram tabanlı etkileşim ve VPS üzerinde çalışmaya yönelik mimari, kişisel AI sistemlerinin birbirinden kopuk araçlar yerine birlikte gelişen bir ekosistem olarak düşünülmesini sağlar. Temel tasarımda alt Agent çıktıları kontrollü köprüler aracılığıyla bir araya getirilir; tüm modüllerin üretim düzeyinde uçtan uca entegrasyonu veya sürekli erişilebilirliği iddia edilmez.",
    features: ['Merkezi bağlam', 'uzman Agent ağı', 'rapor köprüleri', 'günlük kapanış ve arşiv', 'Telegram etkileşimi'],
    technologies: ['LLM', 'Telegram', 'Agent orchestration', 'Markdown/context', 'VPS'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/clopai-architecture.svg',
        alt: 'Merkez Agent ile uzman Agent’lar arasındaki bağlar',
        caption: 'C-LOPAI tasarımını açıklayan şema.'
      }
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
    stage: 'Geliştirilmiş hatırlatıcı prototipi',
    summary: 'Doğal dilde hatırlatma kuran ve belirlenen zamanda deterministik bildirimler sunan kişisel Agent.',
    description:
      "MINDER, günlük işlerin ve randevuların basit bir mesajla zamanlanabilmesi fikrinden doğmuştur. Kullanıcı Telegram üzerinden bir hatırlatma isteği iletir; sistem istekteki zamanı ve içeriği ayırarak bir görev kaydı oluşturur. Bildirimin gönderilmesi LLM'in o anda yeni bir cevap üretmesine bağlı kalmayacak biçimde tasarlanmıştır. Bu ayrım, doğal dilin esnekliğini kurallı zamanlama ile birleştirir. Aktif kayıtların listelenmesi ve geçmiş tek seferlik hatırlatmaların temizlenmesi, sade bir kullanım deneyiminin parçasıdır. Tarihsel ekran görüntüleri eski prototip davranışlarını içerir; güncel çekirdeğin hatasız çalıştığına dair garanti vermez.",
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
        path: 'assets/images/tbl303/portfolio/minder-scheduling.svg',
        alt: 'Hatırlatma isteğinden zamanlı bildirime uzanan akış',
        caption: 'MINDER hatırlatma tasarımını açıklayan şema.'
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
    stage: 'Geliştirilmiş V3 MVP (belge beyanı)',
    summary: 'Akademik çalışma oturumlarını izleyen, süreleri hesaplayan ve LLM destekli çalışma raporları oluşturan Agent.',
    description:
      'FORCER, öğrencilerin çalışma sürelerini ve molalarını görünür hale getirmek için tasarlanmış hibrit bir akademik takip sistemidir. Başlatma, mola, devam ve bitirme gibi komutlar kurallı state yönetimiyle işlenirken LLM katmanı günlük verileri yorumlamak ve bir sonraki çalışma adımına yönelik öneri üretmek için kullanılır. Gün sonu raporları, ders bazında süre ve odak dağılımını anlaşılır biçimde sunmayı amaçlar. V3 tanıtım belgesinde temel oturum akışı ve raporlama kullanılabilir MVP olarak aktarılmıştır. C-LOPAI için oluşturulan bridge çıktıları da akademik sinyallerin daha geniş Agent ekosistemine aktarılması için geliştirilmiştir.',
    features: ['Oturum başlatma/bitirme', 'mola ve devam', 'süre hesaplama', 'günlük ve haftalık rapor', 'LLM koçluğu', 'bridge çıktısı'],
    technologies: ['OpenClaw', 'LLM', 'state machine', 'Agent bridge'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/forcer-controls.webp',
        alt: 'Renkli düğmeleri olan çalışma oturumu prototip kutusu',
        caption: 'FORCER donanım denemesinden kırpılmış kare.'
      }
    ],
    repoUrl: null,
    video: {
      path: 'assets/images/tbl303/portfolio/forcer-circuit.mp4',
      caption: 'FORCER devre denemesinden sessiz ve kırpılmış kısa kesit.'
    }
  },
  {
    id: 'prj-shaper',
    slug: 'shaper',
    title: 'SHAPER',
    serviceId: 'svc-1',
    kind: 'real',
    status: 'completed',
    stage: 'Geliştirilmiş takip prototipi',
    summary: 'Doğal dil ve giyilebilir arayüzlerle günlük alışkanlık kayıtlarını yapılandıran hibrit kişisel Agent.',
    description:
      'SHAPER, günlük alışkanlıkların uzun formlar yerine kısa mesajlar ve hızlı cihaz etkileşimleriyle kaydedilmesini hedefler. Kural tabanlı kayıt komutları LLM çağrısından ayrılır; doğal dildeki yemek açıklamaları ve raporlama gibi daha esnek işlerde AI desteğinden yararlanılır. Telegram arayüzü ve fiziksel akıllı saat prototipi, aynı takip deneyimine farklı erişim noktaları sağlar. Tarihsel teknik belgelerde OpenClaw eklentisi ve JSON/JSONL tabanlı veri kayıtları aktarılmıştır. C-LOPAI ile rapor paylaşımı daha büyük sistemin tasarım yönüdür. Bu ürün tıbbi öneri veya klinik fayda iddiası sunmaz.',
    features: ['Doğal dilde kayıt', 'kurallı komut işleme', 'günlük/haftalık özet', 'yerel yapılandırılmış veri', 'Wear OS prototipi'],
    technologies: ['OpenClaw', 'Telegram', 'Wear OS', 'JSON/JSONL', 'LLM'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/shaper-watch.webp',
        alt: 'SHAPER kontrol düğmelerini gösteren akıllı saat',
        caption: 'Fiziksel Wear OS prototipi.'
      }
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
    stage: 'Geliştirilmiş kişisel asistan prototipi',
    summary: 'Kişisel notları, düşünce temalarını ve uzun dönem bağlamı düzenlemeye odaklanan AI farkındalık asistanı.',
    description:
      'HEALER, günlük notların ve konuşmalarda öne çıkan temaların düzenli biçimde gözden geçirilebilmesini amaçlayan kişisel bir asistan tasarımıdır. Konuşma bağlamını koruma, tekrar eden temaları belirleme ve kullanıcıya kendi düşüncelerini daha okunabilir bir biçimde sunma üzerine kuruludur. Proje, uzun dönem hafıza ve bilgiyle desteklenen yanıt üretimi gibi AI mimarisi fikirlerini inceler. Kullanıcı mahremiyeti nedeniyle özel konuşmalar, kişisel kayıtlar ve tarihsel bilgi arşivleri portföye dahil edilmez. HEALER terapi, teşhis, tedavi veya profesyonel sağlık hizmeti değildir; bu sınır sayfada görünür tutulmalıdır.',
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
        path: 'assets/images/tbl303/portfolio/healer-notes.svg',
        alt: 'Kişisel notları tema ve özet adımlarına bağlayan şema',
        caption: 'HEALER not düzenleme yaklaşımının temsili şeması.'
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
    stage: 'Geliştirilmiş ilk nesil bot, yeni nesil sistem geliştirme/vizyonu',
    summary: 'Akademik veriyi ve kişisel bağlamı birleştiren, ders planlaması ve kariyer karar desteği için geliştirilmiş AI asistanı.',
    description:
      "PACE (Pace Academic & Career Executive), akademik karar yorgunluğunu azaltmak için başlayan modüler bir asistan projesidir. İlk nesil Python tabanlı Telegram botu, Notion'dan ders ve plan verileri almayı ve yerel Markdown bağlamını DeepSeek modeline iletmeyi hedefleyen asenkron servis yapısıyla geliştirilmiştir. Doğal dilin yanı sıra `/bugun` ve `/ders` gibi kısayollar bulunur. Yeni nesil GPT tabanlı sistem tasarımı ise not ortalaması senaryoları, ders önceliklendirme ve uzun vadeli akademik/kariyer hedeflerini kapsar. Bu iki nesil aynı anda çalışan tek bir ürün olarak gösterilmez. Kişisel akademik veriler yayımlanmaz.",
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
        path: 'assets/images/tbl303/portfolio/pace-planning.svg',
        alt: 'Ders verisini plan ve hatırlatma adımlarına bağlayan şema',
        caption: 'PACE ilk nesil prototipinin veri akışı.'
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
    stage: 'Aktif geliştirme / UX ve son doğrulamalar (kullanıcı beyanı: teknik çekirdek tamamlandı)',
    summary: 'Günlük yaşamın küçük parçalarını gerçekleştiği anda yakalayıp kişisel bir zaman çizelgesinde birleştiren AI destekli günlük.',
    description:
      "Daymote, gün sonunda bütün yaşananları yeniden hatırlamak yerine küçük anları oluştuğu anda kaydetmeye odaklanan bağımsız bir kişisel günlük ürünüdür. Ürün tasarımı; ses, metin, fotoğraf ve video gibi farklı kayıt türlerini mobil, masaüstü ve giyilebilir cihaz deneyimlerinde ortak bir kişisel arşive taşır. Original Timeline ham içeriği korumayı, Refined Journal ise kullanıcıya kendi anlatımını daha okunabilir hale getirme seçeneği sunmayı amaçlar. Yapay zekâ bir yazar değil, anlamı değiştirmeyen editör rolündedir: AI edits your words. It never writes your life. DropI ile ortak teknik kökenden yararlanan ancak bağımsız ürün kimliği taşıyan Daymote'un teknik çekirdeği kullanıcı beyanına göre geliştirilmiştir; bütün planlanan medya ve cihaz akışlarının tamamlandığı bu dokümanla doğrulanmış değildir.",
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
      {
        path: 'assets/images/tbl303/portfolio/daymote-timeline.webp',
        alt: 'DAYMOTE arayüzünde boş Original Timeline ve Refined Journal sekmeleri',
        caption: 'DAYMOTE geliştirme arayüzü.'
      }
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
    stage: 'Tarihsel proje / mühendislik retrospektifi (arşiv)',
    summary:
      'WhatsApp tabanlı AI yaşam asistanı girişiminden, sürdürülebilir yazılım mimarisi üzerine bir mühendislik deneyimine dönüşen proje.',
    description:
      'VERA, beslenme ve alışkanlık takibini doğal mesajlaşma yoluyla daha kolay hale getirmek amacıyla başlatılmış bir AI ürün girişimidir. İlk yaklaşım WhatsApp üzerinden kişisel profil, beslenme kayıtları, bağlam hafızası ve raporlama gibi özellikleri bir araya getirmeyi hedeflemiştir. Farklı prototipler, mimari değişiklikler ve hata ayıklama çalışmaları sonrasında ilk girişim hedeflenen ticari ürün sonucuna ulaşmamıştır. Bu süreç, kapsam yönetimi, teknik borç, doğrulama ve sürdürülebilir mimari konusunda önemli bir mühendislik deneyimine dönüşmüştür. VERA G, aynı fikirlerin hazır AI araçları ve daha sade bir kişisel iş akışı ile yeniden değerlendirilmesi yönünde ayrı bir gelişim yaklaşımıdır; eski VERA ile aynı tamamlanmış ürün olarak sunulmaz.',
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
      {
        path: 'assets/images/tbl303/portfolio/vera-onboarding.webp',
        alt: 'Tarihsel VERA WhatsApp prototipinin karşılama ekranı',
        caption: 'VERA arşivinden ayıklanmış karşılama ekranı.'
      }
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
    stage: 'Tasarımı tamamlanmış AI öğrenme iş akışı / geliştirme',
    summary: 'Doğal İngilizce konuşmalarını kişiselleştirilmiş öğrenme döngüsüne dönüştüren sesli AI ve Notion tabanlı sistem.',
    description:
      'ENGRAM, İngilizce öğrenimini geleneksel ders biçiminden çıkarıp doğal konuşmanın içine yerleştirmek için tasarlanmıştır. Sesli AI etkileşimi sırasında kullanıcı yeni kelimeleri veya ifade etmek istediği fikirleri işaretleyebilir. Oturum sonrası kanıta dayalı analiz, kelime kayıtları ve bir sonraki oturum için öneriler oluşturmayı hedefler. Notion, uzun dönem öğrenme belleği ve oturum analizlerinin düzenli tutulması için kullanılır. Tasarım, kullanıcının kendi sözleri ile AI tarafından oluşturulan örnekleri ayırmayı, transkript hatalarını dikkate almayı ve tekrar eden örüntülere öncelik vermeyi öngörür. Sistem planı ve export protokolü ayrıntılıdır; bütün entegrasyonların çalışma durumu bu kaynaklardan bağımsız doğrulanmamıştır.',
    features: [
      'Sesli pratik',
      'kelime/fikir işaretleme',
      'oturum sonrası analiz',
      'Notion öğrenme belleği',
      'mükerrer kayıt önleme tasarımı',
      'uzun vadeli gelişim profili'
    ],
    technologies: ['ChatGPT Live', 'LLM', 'Notion', 'session protocol', 'evidence-based learning'],
    images: [],
    repoUrl: null
  },
  {
    id: 'prj-luma',
    slug: 'luma',
    title: 'LUMA',
    serviceId: 'svc-2',
    kind: 'concept',
    status: 'planned',
    stage: 'Konsept + donanım ön doğrulaması (PoC; tam entegrasyon beklemede)',
    summary: 'Kişisel yapay zekâya ses ve giyilebilir cihazlar üzerinden daha doğal erişim sağlayan arayüz araştırması.',
    description:
      "LUMA, kullanıcı ile kişisel AI sistemi arasındaki etkileşimi telefon ekranının dışına taşımayı hedefleyen giyilebilir arayüz konseptidir. Bir akıllı gözlük veya saat üzerinden sesli iletişim, doğru kişisel bağlama ulaşma ve gerektiğinde görsel etkileşim fikirlerini araştırır. İlk fiziksel denemede Bluetooth ses iletişimi ön doğrulaması yapılmıştır; bu, bağımsız bir LUMA uygulamasının, kamera entegrasyonunun veya tüm otomasyonların tamamlandığı anlamına gelmez. Mimari tasarım iOS, Android, Wear OS ve ChatGPT tabanlı deneyimleri değerlendirir; geliştirici erişimi ve donanım olgunluğu gelecekteki entegrasyonun önemli koşullarıdır. LUMA'nın temel amacı, AI'a erişmek için devam eden işi bırakma ihtiyacını azaltmaktır.",
    features: [
      'Ses öncelikli giyilebilir arayüz',
      'Bluetooth ses ön doğrulaması',
      'doğru bağlama erişim tasarımı',
      'cihazlar arası etkileşim vizyonu',
      'multimodal gelecek senaryoları'
    ],
    technologies: ['Wearable Computing', 'Bluetooth', 'ChatGPT', 'iOS/Android/Wear OS', 'Hardware PoC'],
    images: [
      {
        path: 'assets/images/tbl303/portfolio/luma-glasses.webp',
        alt: 'Ön doğrulamada kullanılan akıllı gözlüğün yakından görünümü',
        caption: 'LUMA araştırmasında kullanılan fiziksel akıllı gözlük.'
      },
      {
        path: 'assets/images/tbl303/portfolio/luma-case.webp',
        alt: 'Akıllı gözlüğün turuncu taşıma kılıfı',
        caption: 'Donanım denemesinden kırpılmış görüntü.'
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
    stage: 'Geliştirilmiş kontrollü otomasyon prototipi',
    summary: 'Doğal dilde verilen web takip isteklerini kontrollü görevlere dönüştüren ve güvenli okuma testleri yapan Agent.',
    description:
      "FIXER, tekrar eden web kontrollerini daha düzenli hale getirmek için geliştirilen kişisel otomasyon asistanıdır. Kullanıcı bir takip isteği ilettiğinde sistem görev türü, kaynak, tarih aralığı ve kontrol koşullarını anlamlandırmayı hedefler. Mevcut prototipin uçuş fiyat takibi görev taslağı, kullanıcı onayı, mükerrer kayıt kontrolü ve izinli URL'lerde read-only browser testi gibi işlevleri belgelenmiştir. Tarihsel Telegram örneklerinde web kaynaklarından bilgi getirme ve erişim engelini bildirme davranışları görülür. Sistem satın alma, rezervasyon, ödeme, hesaba giriş veya bot korumasını aşma iddiası taşımaz. Düzenli izleme, izin ve doğrulama gerektiren ayrı bir görev aşamasıdır.",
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
        path: 'assets/images/tbl303/portfolio/fixer-task.svg',
        alt: 'Kullanıcı onayından salt okunur kaynak kontrolüne giden görev akışı',
        caption: 'FIXER çalışmasını açıklayan temsili şema.'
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
    stage: 'Aktif veri toplama / uzun vadeli araştırma',
    summary:
      'Yaklaşık 15 yıllık dijital ayak izini güvenli bir kişisel bilgi arşivine dönüştürerek gelecekteki dijital ikiz araştırmalarına hazırlayan proje.',
    description:
      'BTWIN.0, bir insanın yıllar içinde biriktirdiği dijital izlerin gelecekte kişiselleştirilmiş yapay zekâ sistemleri açısından nasıl anlamlandırılabileceği sorusuyla başlatılmış uzun vadeli bir araştırma projesidir. İlk aşamada belgeler, notlar, dijital kayıtlar ve medya gibi kaynakların kontrollü biçimde toplanması, kaynak ve tarih bilgisinin korunması ve kişisel veri arşivinin oluşturulması hedeflenir. Kullanıcının beyanına göre yaklaşık 15 yıllık dönemi kapsayan veri toplama çalışmaları başlamış ve 50 GB üzerinde veri birikmiştir; hacim bağımsız ölçülmemiştir. İleriki aşamalar çevrimdışı AI ile analiz, filtreleme, semantik indeksleme, zamansal bilgi belleği ve izole saklama tasarımlarını kapsar. Uzun vadeli vizyon, uygun teknoloji ve etik koşullar oluştuğunda kişisel bilgiye dayalı bir AI dijital ikizi geliştirmektir. Bu hedef, tamamlanmış bir klon, bilinç aktarımı veya eğitilmiş model anlamına gelmez. Üçüncü kişilerin verileri için izin ve veri minimizasyonu gözetilir; gerçek arşiv içeriği yayımlanmaz.',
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
