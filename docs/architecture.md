# TBL303 mimari ve demo verisi

## Rotalar ve sonraki adım

Gulp her rotaya fiziksel bir `index.html` üretir. Aşağıdaki adreslerde dosya adı açıkça yazılmıştır. Dizin indeksi sunan statik sunucularda `/index.html` yerine sondaki `/` de kullanılabilir. Sayfalar doğrudan açılır ve yenilenir. Ayrıntı sayfaları kaydı `?slug=…` ile seçer. Örnek `/ziyaretci/projeler/detay/index.html?slug=clopai`. Bağlantılar ve varlıklar yayın köküne göre çözülür. Site bir alt dizinden de sunulabilir.

Aşağıdaki tablo istekteki gereksinimleri rota ve sonraki teslimle eşler. Kapsam PDF’si çalışma alanında bulunmadığı için belgeye göre doğrulama bekliyor.

| Ziyaretçi | Yönetim | Sonraki teslim |
| --- | --- | --- |
| `/index.html` | `/admin/anasayfa/index.html` | Tanıtım, hizmet slider’ı ve öne çıkan projeler v0.3.0’da tamamlandı. Ana sayfa metinleri v0.6.2’de düzenlenebilir. |
| Tüm sayfalarda üst ve alt menü, `/ziyaretci/iletisim/index.html` | `/admin/site/index.html` | Ortak marka, menü etiketleri, iletişim, harita ve e-posta taslak alıcısı v0.6.2’de düzenlenebilir. |
| `/ziyaretci/hizmetler/index.html`, `/ziyaretci/hizmetler/detay/index.html?slug=ai-agent-sistemleri` | `/admin/hizmetler/index.html` | Katalog ve detaylar v0.2.0’da, demo kayıt ve sıralama yönetimi v0.6.1’de tamamlandı. |
| `/ziyaretci/projeler/index.html`, `/ziyaretci/projeler/detay/index.html?slug=clopai` | `/admin/projeler/index.html` | Katalog ve detaylar v0.2.0’da, demo kayıt yönetimi v0.6.1’de tamamlandı. Gerçek portföy kayıtları v0.8.0’da. |
| `/ziyaretci/birimler/index.html`, `/ziyaretci/birimler/detay/index.html?slug=urun-ve-ar-ge` | `/admin/birimler/index.html` | Katalog ve hizmet ilişkileri v0.5.0’da, demo kayıt yönetimi v0.6.1’de tamamlandı. |
| `/ziyaretci/duyurular/index.html`, `/ziyaretci/duyurular/detay/index.html?slug=portfoy-vitrini` | `/admin/duyurular/index.html` | Ana sayfa ve arşivde duyuru modalı v0.4.0’da, yönetim ve demo ek seçimi v0.6.2’de tamamlandı. |
| `/ziyaretci/hakkimizda/index.html`, `/ziyaretci/misyon-vizyon/index.html` | `/admin/hakkimizda/index.html` | Ayrı kurumsal sayfalar v0.5.0’da, düzenleme formu v0.6.2’de tamamlandı. |
| `/ziyaretci/istatistikler/index.html` | `/admin/istatistikler/index.html` | v0.7.0 ApexCharts grafikleri, veri tabloları ve temsili seri düzenleme. |
| — | `/admin/index.html` | Yönetim özeti, güncel kayıt sayaçları ve v0.7.0 grafikleri. `/dashboard/index.html` aynı ekranı sunar. |

Ana sayfadaki Sayılarla Platform bağlantısı ayrı istatistik sayfasına gider. Yönetim ve istatistik akışları Faz 3’te tamamlandı. [Faz 3 devir notu](handoff/phase-03.md)

Ziyaretçi menüsündeki ve footer’daki **Demo Yönetim Paneli** bağlantıları aynı girişe gider. Yönetim özeti dört içerik sayısını ortak depodan okur ve en yeni beş duyuruyu yayın tarihine göre gösterir. Proje şemasında tarih alanı bulunmadığı için son beş proje kayıt dizisinin sonundan alınır. Hizmet, proje ve birim ekranlarında kayıtlar eklenebilir, düzenlenebilir ve onayla silinebilir.

## Veri sözleşmesi

`src/assets/js/tbl303/` içindeki modüller iki alan tarafından paylaşılır.

- `demo-content.mjs` sürüm 6 seed’ini tanımlar. `site` marka, metinsel `wordmark`, iletişim ve menüleri içerir. Üst menü `collection` alanıyla `services` veya `units` kayıtlarından alt bağlantı üretir. Footer tanıtımı, isteğe bağlı tasarımcı ve doğrulanmış sosyal URL’leri aynı modelden okur.
- `home.slides`, Bootstrap Carousel ve çözüm kartlarında kullanılan sıralı hizmet kimlikleridir. Slayt başlığı, açıklaması, görseli ve detay bağlantısı ilgili hizmet kaydından gelir. `home.featuredProjects` proje kartlarının sıralı kimlik listesidir. Slider varsayılan olarak 5.200 ms aralıkla ilerler ve azaltılmış hareket tercihinde duraklatılmış başlar.
- Hizmet ve proje kayıtlarında `description` uzun metindir. `summary` yoksa katalog ve slider açıklamayı kullanır. Hizmetin `price.kind` değeri `example` veya `verified` olabilir. Eski fiyatlar örnek olarak gösterilir. Proje, kategori olarak gösterilen hizmete `serviceId` ile bağlanır. Durum değerleri `planned`, `in-progress`, `completed` ve `archived`. Proje türü `kind` ile demo, kavramsal veya gerçek olarak etiketlenir. Eski `isDemo` kayıtları okunur. `repoUrl` alanı kimlik bilgisi içermeyen bir HTTPS adresi veya `null` taşır. Ziyaretçi kataloğu depo bağlantısı yayımlamaz.
- `announcements` geçerli bir `YYYY-MM-DD` tarihi, içerik, kategori, özet ve ek metadata’sı taşır. Özet alanı olmayan eski kayıtlar ilk paragraftan özetlenir. Ana sayfa en yeni beş kaydı, arşiv tüm kayıtları gösterir. Eşit tarihlerde veri sırası korunur. Yönetim ekranı beş kaydın altına düşen silmeleri engeller ve mevcut detay adreslerini korur.
- Seçilen PDF, Word ve görseller için `attachments` alanına yalnızca `name`, `mimeType` ve `sizeBytes` yazılır. PDF ve Word sınırı 10 MiB, görsel sınırı 5 MiB’dir. Görsel önizlemesi geçici bir object URL kullanır. Eski tekil `attachment` alanı okunur. Yayınlanan eklerde yerel yol ve `HEAD` yanıtındaki MIME türü eşleştiğinde indirme bağlantısı görünür.
- `units` örnek çalışma birimlerini içerir. `activities` örnek faaliyetleri, `serviceIds` ise hizmet ilişkilerini taşır. Güncel slug değerleri `urun-ve-ar-ge`, `otomasyon-sistemleri` ve `yazilim-ve-entegrasyon`. Eski detay adresleri birim kimliğine göre çözümlenir. `about` açıklama, misyon ve vizyonu içerir.
- `site.contact` adres, telefon, e-posta, isteğe bağlı `map`, `feedbackRecipient` ve `feedbackRepresentative` bilgilerini taşır. İletişim sayfası ile footer sosyal bağlantıları `site.footer.social` alanından okur. Harita ve doğrudan bağlantı aynı düz metin sorgusundan üretilir. İletişim formu girdileri sayfada bir taslak oluşturur. Otomatik gönderim veya yerel form kaydı oluşmaz. Site editörü sabit navigasyon yollarının etiketlerini düzenler.
- `statistics` artan `YYYY-MM` dönemlerinden ve aynı uzunluktaki temsili sayısal serilerden oluşur. Editör aylık adetleri 0–1.000.000 arasında tam sayı olarak kabul eder. Katalog sayaçları kayıt dizilerinden, proje dağılımı `projects[].serviceId` ilişkilerinden hesaplanır.
- `content-schema.mjs` şekli ve sürümü, kayıtların benzersiz ID ve küçük harfli ASCII slug değerlerini, slayt/hizmet ilişkilerini ve tarihleri denetler. Görseller `assets/images/` altından, navigasyon yolları göreli `index.html` adreslerinden, depo bağlantıları kimlik bilgisi içermeyen HTTPS adreslerinden seçilir.
- `content-store.mjs` içindeki `createContentStore()` bağımsız bir `read()` sonucu verir. `update(draft => { … })` taslağı doğrulayıp bütün olarak kaydeder. Geçersiz taslak hata verir. `reset()` override’ı siler. Yazma ve silme işlemleri depolamaya erişemezse `false` döner. Sürüm 2 ve 3 kayıtlarının eski slayt hedefleri okunurken ilgili sıralı listelere taşınır ve listeler mevcut kayıtlardan en az üç girdiye tamamlanır. Sürüm 2 projeleri demo etiketi kazanır. Değiştirilmemiş v2–v5 fabrika kayıtları güncel seed’e açılır. Düzenlenmiş geçerli kayıtlar korunur ve önceki sürüm bildirimi gösterilir. Bir sonraki başarılı yazma sürüm 6 olarak kaydedilir. Bozuk JSON, sürüm 1 dâhil uyumsuz şema sürümü ve erişim hatası güncel seed’e döner. Hizmet ID’leri korunur. Güncel hizmet slug’ları `ai-agent-sistemleri`, `llm-ve-ai-uygulamalari` ve `otomasyon-ve-veri-isleme`.
- `render.mjs` veriyi `textContent` ve DOM düğümleriyle render eder. Navigasyon ve görsel URL’leri atanmadan önce doğrulanır. `slug` parametresi HTML olarak işlenmez.

Başlangıç verileri akademik demodur. Yönetim formları `localStorage` üzerinden yalnızca aynı tarayıcı profili ve origin’de geçerlidir. Aynı origin’deki alt dizinler anahtarı paylaşır. Sayfalar açıldığında veya yenilendiğinde güncel içerik okunur. Mevcut kayıtların ID ve slug alanları sabittir. Silme ve slider seçimleri en az üç hizmet, üç birim ve üç slider hedefini korur. Bir hizmeti silmek için bağlı projelerin ve birimlerin ilişkilerini önce düzenleyin. Yönetimde Varsayılan içeriği geri yükle işlemi onaydan sonra tüm yerel içerik değişikliklerini kaldırır.

Katalog görselleri yayınlanan `assets/images/` dizininden seçilir. Form yeni yolları tarayıcıda açarak doğrular. İçerik deposu binary ve base64 verisi kabul etmez ve toplam boyutu 128 Ki karakterle sınırlar.

## Kaynak ve derleme

`src/html/_partials/` ortak, ziyaretçi ve yönetim include’larını içerir. Gulp bu dosyaları sayfalara ekler ve `@@webRoot` ile derinliğe uygun yollar üretir. `src` düzenleme kaynağıdır. Git’te takip edilen `dist` çıktısı `npm run build-prod` ile yeniden üretilir. Statik sunucu `.mjs` dosyalarını bir JavaScript MIME tipiyle sunmalıdır.

Mantis Free’nin landing SCSS’si, tema SCSS’si, yönetim yerleşimi, yükleyicisi ve yerel eklentileri kullanılır. Orijinal landing, dashboard, örnek sayfalar ve layout dosyaları `src/reference/mantis/` altında saklanır. Örnek HTML proje rotalarına kopyalanmaz. Lisans kökte korunur.

```powershell
npm run build-prod
node --test tests/content.test.mjs tests/build.test.mjs
npm start
```
