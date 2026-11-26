# TBL303 mimari ve demo verisi

## Rotalar ve sonraki adım

Gulp her rotaya fiziksel bir `index.html` üretir. Aşağıdaki adreslerde dosya adı açıkça yazılmıştır. Dizin indeksi sunan statik sunucularda `/index.html` yerine sondaki `/` de kullanılabilir. Sayfalar doğrudan açılır ve yenilenir. Ayrıntı sayfaları kaydı `?slug=…` ile seçer. Örnek `/ziyaretci/projeler/detay/index.html?slug=kampus-rehberi`. Bağlantılar ve varlıklar yayın köküne göre çözülür. Site bir alt dizinden de sunulabilir.

Aşağıdaki tablo istekteki gereksinimleri rota ve sonraki teslimle eşler. Kapsam PDF’si çalışma alanında bulunmadığı için belgeye göre doğrulama bekliyor.

| Ziyaretçi | Yönetim | Sonraki teslim |
| --- | --- | --- |
| `/index.html` | `/admin/anasayfa/index.html` | Tanıtım, hizmet slider’ı ve öne çıkan projeler v0.3.0’da tamamlandı. Düzenleme formu sonraki teslimde. |
| Tüm sayfalarda üst ve alt menü, `/ziyaretci/iletisim/index.html` | `/admin/site/index.html` | Ortak iletişim bilgileri, demo harita ve e-posta taslağı v0.5.0’da tamamlandı. Marka, iletişim ve menü ayarları sonraki teslimde. |
| `/ziyaretci/hizmetler/index.html`, `/ziyaretci/hizmetler/detay/index.html?slug=ai-agent-sistemleri` | `/admin/hizmetler/index.html` | Ziyaretçi kataloğu ve detaylar v0.2.0’da tamamlandı. Demo düzenleme sonraki teslimde. |
| `/ziyaretci/projeler/index.html`, `/ziyaretci/projeler/detay/index.html?slug=kampus-rehberi` | `/admin/projeler/index.html` | Ziyaretçi kataloğu ve detaylar v0.2.0’da tamamlandı. Demo düzenleme sonraki teslimde, gerçek portföy kayıtları v0.8.0’da. |
| `/ziyaretci/birimler/index.html`, `/ziyaretci/birimler/detay/index.html?slug=urun-ve-ar-ge` | `/admin/birimler/index.html` | Katalog, üç birim detayı ve hizmet ilişkileri v0.5.0’da tamamlandı. Düzenleme formu sonraki teslimde. |
| `/ziyaretci/duyurular/index.html`, `/ziyaretci/duyurular/detay/index.html?slug=demo-platform-acilisi` | `/admin/duyurular/index.html` | Ana sayfa ve arşivde duyuru modalı v0.4.0’da tamamlandı. Doğrudan detay URL’si kullanılabilir. Yönetim formu v0.6.2’de. |
| `/ziyaretci/hakkimizda/index.html`, `/ziyaretci/misyon-vizyon/index.html` | `/admin/hakkimizda/index.html` | Ayrı kurumsal sayfalar v0.5.0’da tamamlandı. Düzenleme formu sonraki teslimde. |
| `/ziyaretci/istatistikler/index.html` | `/admin/istatistikler/index.html` | Mevcut ApexCharts ile grafikler ve örnek seri düzenleme |
| — | `/admin/index.html` | v0.6.0 yönetim özeti. `/dashboard/index.html` aynı ekranı sunar. Grafikler v0.7.0’da. |

Faz 2 kapanışında ana sayfa, Türkçe ortak menü, hizmet ve proje katalogları, duyuru arşivi, kurumsal sayfalar ve iletişim taslağı çalışır. Ana sayfadaki istatistik alanı v0.7.0 için ayrılmıştır. [Faz 2 devir notu](handoff/phase-02.md)

Ziyaretçi menüsündeki ve footer’daki **Demo Yönetim Paneli** bağlantıları aynı girişe gider. Yönetim özeti dört içerik sayısını ortak depodan okur ve en yeni beş duyuruyu yayın tarihine göre gösterir. Proje şemasında tarih alanı bulunmadığı için son beş proje kayıt dizisinin sonundan alınır. Diğer yönetim rotaları hazırlık ekranı gösterir.

## Veri sözleşmesi

`src/assets/js/tbl303/` içindeki modüller iki alan tarafından paylaşılır.

- `demo-content.mjs` sürüm 4 seed’ini tanımlar. `site` marka, metinsel `wordmark`, iletişim ve menüleri içerir. Üst menü `collection` alanıyla `services` veya `units` kayıtlarından alt bağlantı üretir. Footer tanıtımı, isteğe bağlı tasarımcı ve doğrulanmış sosyal URL’leri aynı modelden okur.
- `home.slides`, Bootstrap Carousel ve çözüm kartlarında kullanılan sıralı hizmet kimlikleridir. Slayt başlığı, açıklaması, görseli ve detay bağlantısı ilgili hizmet kaydından gelir. `home.featuredProjects` proje kartlarının sıralı kimlik listesidir. Slider varsayılan olarak 5.200 ms aralıkla ilerler ve azaltılmış hareket tercihinde duraklatılmış başlar.
- `services`, `{ amount, currency }` biçiminde fiyatları taşır. `projects` hizmete `serviceId` ile bağlanır. Katalog kategorisi bu hizmetin adından gelir. Durum değerleri `planned`, `in-progress` ve `completed`. `isDemo` proje etiketini belirler. `repoUrl` alanına doğrulanmış depo adresi girilir, adres yoksa alan `null` kalır.
- `announcements` gerçek bir `YYYY-MM-DD` tarihi, içerik, kategori, isteğe bağlı `summary` ve ek metadata’sı taşır. Özet alanı olmayan eski kayıtlar ilk paragraftan özetlenir. Ana sayfa en yeni beş kaydı, arşiv tüm kayıtları gösterir. Eşit tarihlerde veri sırası korunur.
- Duyuru eki `name`, `mimeType`, `sizeBytes` ve isteğe bağlı `path` taşır. PDF, Word ve görsel yolları `assets/attachments/duyurular/` veya `assets/images/tbl303/` altındadır. Dosya uzantısı MIME türüyle eşleşmelidir. Yerel sunucu `HEAD` isteğine başarılı yanıt ve uygun `Content-Type` döndürdüğünde indirme bağlantısı görünür.
- `units` örnek çalışma birimlerini içerir. `activities` örnek faaliyetleri, `serviceIds` ise hizmet ilişkilerini taşır. Güncel slug değerleri `urun-ve-ar-ge`, `otomasyon-sistemleri` ve `yazilim-ve-entegrasyon`. Eski detay adresleri birim kimliğine göre çözümlenir. `about` açıklama, misyon ve vizyonu içerir.
- `site.contact` adres, telefon, e-posta, isteğe bağlı `map` ve `feedbackRecipient` bilgilerini taşır. İletişim sayfası ile footer sosyal bağlantıları `site.footer.social` alanından okur. Harita ve doğrudan bağlantı aynı harita sorgusundan üretilir. `feedbackRecipient` yalnız kullanıcı tarafından onaylanmış adres için doldurulur. Form girdileri tarayıcıda bir taslak oluşturur. Eski iletişim ve birim kayıtları okunabilir.
- `statistics` artan `YYYY-MM` dönemlerinden ve aynı uzunluktaki sayısal serilerden oluşur.
- `content-schema.mjs` şekli ve sürümü, kayıtların benzersiz ID ve küçük harfli ASCII slug değerlerini, slayt/hizmet ilişkilerini ve tarihleri denetler. Görseller `assets/images/` altından, navigasyon yolları göreli `index.html` adreslerinden, depo bağlantıları kimlik bilgisi içermeyen HTTPS adreslerinden seçilir.
- `content-store.mjs` içindeki `createContentStore()` bağımsız bir `read()` sonucu verir. `update(draft => { … })` taslağı doğrulayıp bütün olarak kaydeder. Geçersiz taslak hata verir. `reset()` override’ı siler. Yazma ve silme işlemleri depolamaya erişemezse `false` döner. Sürüm 2 ve 3 kayıtlarının eski slayt hedefleri okunurken ilgili sıralı listelere taşınır ve listeler mevcut kayıtlardan en az üç girdiye tamamlanır. Sürüm 2 projeleri demo etiketi kazanır. Bir sonraki başarılı yazma sürüm 4 olarak kaydedilir. Bozuk JSON, sürüm 1 dâhil uyumsuz şema sürümü ve erişim hatası güncel seed’e döner. Hizmet ID’leri korunur. Güncel hizmet slug’ları `ai-agent-sistemleri`, `llm-ve-ai-uygulamalari` ve `otomasyon-ve-veri-isleme`.
- `render.mjs` veriyi `textContent` ve DOM düğümleriyle render eder. Navigasyon ve görsel URL’leri atanmadan önce doğrulanır. `slug` parametresi HTML olarak işlenmez.

Tüm kayıtlar, fiyatlar ve adresler geçici demodur. `localStorage` yalnızca aynı tarayıcı profili ve origin’de geçerlidir, aynı origin’deki alt dizinler de anahtarı paylaşır. Yönetim alanı herkese açık bir demo iskeletidir. Sunucu, erişim kontrolü ve gerçek yükleme yoktur. Ek metadata’sı ad, MIME türü ve boyut bilgisi içerir. İçerik deposu binary ve base64 ek alanı kabul etmez ve toplam boyutu 128 Ki karakterle sınırlar.

## Kaynak ve derleme

`src/html/_partials/` ortak, ziyaretçi ve yönetim include’larını içerir. Gulp bu dosyaları sayfalara ekler ve `@@webRoot` ile derinliğe uygun yollar üretir. `src` düzenleme kaynağıdır. Git’te takip edilen `dist` çıktısı `npm run build-prod` ile yeniden üretilir. Statik sunucu `.mjs` dosyalarını bir JavaScript MIME tipiyle sunmalıdır.

Mantis Free’nin landing SCSS’si, tema SCSS’si, yönetim yerleşimi, yükleyicisi ve yerel eklentileri kullanılır. Orijinal landing, dashboard, örnek sayfalar ve layout dosyaları `src/reference/mantis/` altında saklanır. Örnek HTML proje rotalarına kopyalanmaz. Lisans kökte korunur.

```powershell
npm run build-prod
node --test tests/content.test.mjs tests/build.test.mjs
npm start
```
