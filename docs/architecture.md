# TBL303 v0.0.3 mimari ve demo verisi

## Rotalar ve sonraki adım

Gulp her rotaya fiziksel bir `index.html` üretir. Aşağıdaki adreslerde dosya adı açıkça yazılmıştır. Dizin indeksi sunan statik sunucularda `/index.html` yerine sondaki `/` de kullanılabilir. Sayfalar doğrudan açılır ve yenilenir. Ayrıntı sayfaları kaydı `?slug=…` ile seçer. Örnek `/ziyaretci/projeler/detay/index.html?slug=kampus-rehberi`. Bağlantılar ve varlıklar yayın köküne göre çözülür. Site bir alt dizinden de sunulabilir.

Aşağıdaki tablo istekteki gereksinimleri rota ve sonraki teslimle eşler. Kapsam PDF’si çalışma alanında bulunmadığı için belgeye göre doğrulama bekliyor.

| Ziyaretçi | Yönetim | Sonraki teslim |
| --- | --- | --- |
| `/index.html` | `/admin/anasayfa/index.html` | Ana sayfa, slider ve öne çıkarılan kayıtlar ile düzenleme formu |
| Tüm sayfalarda üst ve alt menü, `/ziyaretci/iletisim/index.html` | `/admin/site/index.html` | Marka, iletişim ve menü ayarları ile iletişim sayfası |
| `/ziyaretci/hizmetler/index.html`, `/ziyaretci/hizmetler/detay/index.html?slug=ajan-prototipleme` | `/admin/hizmetler/index.html` | Hizmet listesi, fiyat/özellik/görsel detayları ve demo düzenleme |
| `/ziyaretci/projeler/index.html`, `/ziyaretci/projeler/detay/index.html?slug=kampus-rehberi` | `/admin/projeler/index.html` | Proje listesi, hizmet ilişkisi, durum, görseller ve isteğe bağlı depo bağlantısı ile demo düzenleme |
| `/ziyaretci/birimler/index.html` | `/admin/birimler/index.html` | Birim kartları ve demo düzenleme |
| `/ziyaretci/duyurular/index.html`, `/ziyaretci/duyurular/detay/index.html?slug=demo-platform-acilisi` | `/admin/duyurular/index.html` | Duyuru listesi, tarih ve ek bilgisi ile demo düzenleme |
| `/ziyaretci/hakkimizda/index.html` | `/admin/hakkimizda/index.html` | Hakkımızda, misyon ve vizyon ile düzenleme formu |
| `/ziyaretci/istatistikler/index.html` | `/admin/istatistikler/index.html` | Mevcut ApexCharts ile grafikler ve örnek seri düzenleme |
| — | `/admin/index.html` | Yönetim özeti ve grafikler. `/dashboard/index.html` aynı iskeleti sunar. |

Bu sürümde Türkçe navigasyon, bazı listelerin ve slug detaylarının temel gösterimi ile yönetim kayıt sayıları çalışır. Slider, grafikler ve yönetim formları sonraki aşamadadır.

## Veri sözleşmesi

`src/assets/js/tbl303/` içindeki modüller iki alan tarafından paylaşılır.

- `demo-content.mjs` sürüm 1 seed’ini tanımlar. `site` marka, logo, iletişim ve menüleri, `home` tanıtım ve slaytları içerir. `services` fiyatları `{ amount, currency }` biçiminde taşır. `projects` hizmete `serviceId` ile bağlanır. Durum değerleri `planned`, `in-progress` ve `completed`. `repoUrl` yoksa `null`.
- `units` birimler, `announcements` tarih, içerik, kategori ve varsa ek metadata’sı, `about` açıklama, misyon ve vizyon içerir. Duyuru tarihi gerçek bir `YYYY-MM-DD` günü olmalıdır. `statistics` artan `YYYY-MM` dönemlerinden ve aynı uzunluktaki sayısal serilerden oluşur.
- `content-schema.mjs` şekli ve sürümü, kayıtların benzersiz ID ve küçük harfli ASCII slug değerlerini, slayt/hizmet ilişkilerini ve tarihleri denetler. Görseller `assets/images/` altından, navigasyon yolları göreli `index.html` adreslerinden, depo bağlantıları kimlik bilgisi içermeyen HTTPS adreslerinden seçilir.
- `content-store.mjs` içindeki `createContentStore()` bağımsız bir `read()` sonucu verir. `update(draft => { … })` taslağı doğrulayıp bütün olarak kaydeder. Geçersiz taslak hata verir. `reset()` override’ı siler. Yazma ve silme işlemleri depolamaya erişemezse `false` döner. Bozuk JSON, farklı şema sürümü ve erişim hatası seed’e döner.
- `render.mjs` veriyi `textContent` ve DOM düğümleriyle render eder. Navigasyon ve görsel URL’leri atanmadan önce doğrulanır. `slug` parametresi HTML olarak işlenmez.

Tüm kayıtlar, fiyatlar ve adresler geçici demodur. `localStorage` yalnızca aynı tarayıcı profili ve origin’de geçerlidir, aynı origin’deki alt dizinler de anahtarı paylaşır. Yönetim alanı herkese açık bir demo iskeletidir. Sunucu, erişim kontrolü ve gerçek yükleme yoktur. Ek metadata’sı ad, MIME türü ve boyut bilgisi içerir. İçerik deposu binary ve base64 ek alanı kabul etmez ve toplam boyutu 128 Ki karakterle sınırlar.

## Kaynak ve derleme

`src/html/_partials/` ortak, ziyaretçi ve yönetim include’larını içerir. Gulp bu dosyaları sayfalara ekler ve `@@webRoot` ile derinliğe uygun yollar üretir. `src` düzenleme kaynağıdır. Git’te takip edilen `dist` çıktısı `npm run build-prod` ile yeniden üretilir.

Mantis Free’nin landing SCSS’si, tema SCSS’si, yönetim yerleşimi, yükleyicisi ve yerel eklentileri kullanılır. Orijinal landing, dashboard, örnek sayfalar ve layout dosyaları `src/reference/mantis/` altında saklanır. Örnek HTML proje rotalarına kopyalanmaz. Lisans kökte korunur.

```powershell
npm run build-prod
node --test tests/content.test.mjs tests/build.test.mjs
npm start
```
