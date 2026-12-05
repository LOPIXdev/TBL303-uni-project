# TBL303 v0.9.0 son denetim

Denetim tarihi 05.12.2026. Yerel çalışma dalı **main**, kabul edilmiş başlangıç commit’i **80d8e5d**.

**Final kabul HOLD.** Teknik regresyon doğrulamaları geçti. Resmî ders projesi PDF’si çalışma kopyasında bulunamadığı için şartnamenin tamamı ve akademik teslim koşulları onaylanamadı. Canlı yayın ve akademik teslimler bu aşamanın dışında.

## Başlangıç audit’i

- Çalışma ağacı temizdi. Yerel HEAD, takip edilen origin/main ve GitHub üzerinden salt okunur doğrulanan main aynı commit’i gösterdi. Yapılandırılmış origin adresi **LOPIXdev/web-tasarim-school-project**. Önceki handoff’taki LOPIXdev/TBL303-uni-project adresi de salt okunur sorguda aynı main commit’ini döndürdü. Yerel remote ayarına müdahale edilmedi.
- v0.8 raporu ve Chrome kaydı, içerik havuzu, mimari, geliştirme ve handoff belgeleri incelendi. Başlangıçta üretim derlemesi ve 26 otomatik test geçti.
- temp, docs ve repo genelinde PDF arandı. Resmî kaynak bulunamadı. Aşağıdaki teknik matris, v0.9 görevinde listelenen isterlere dayanır. Belgeye göre uygunluk bütün olarak **HOLD**.

## Uygunluk matrisi

| İster | Durum | Somut kanıt |
|---|---|---|
| Resmî şartnamenin tüm sayfaları, numaralı maddeleri ve teslim koşulları | HOLD | Repo ve temp altında resmî PDF bulunamadı. |
| Responsive ziyaretçi sitesi ve yönetim paneli | PASS | 23 fiziksel rota 320, 390, 768 ve 1440 px’de kökte ve yayın alt dizininde açıldı. Mobil admin tablosu ve işlem alanı taşma kontrolünden geçti. |
| Üst menüler, alt menüler ve ortak gezinme | PASS | Ortak ziyaretçi menüsü, hizmet/birim alt menü hedefleri, admin sidebar ve ziyaretçi sitesine dönüş. Dahili bağlantılar yayın önekiyle doğrulandı. |
| Üç otomatik ve tıklanabilir hizmet slider’ı | PASS | Üç slayt, otomatik geçiş, ileri düğmesi, azaltılmış hareket tercihi ve ilgili hizmet detayına geçiş Chrome’da doğrulandı. |
| Hizmet açıklaması, özellik, ücret ve görsel | PASS | Üç katalog kaydı ve üç detay, hizmet SVG’leri, temsili paket bedelleri ve hizmet başına 6/4/2 proje ilişkisi. |
| Portföy, filtreler ve doğrudan proje detayları | PASS | On iki kart ve slug, geçersiz slug ekranı, hizmet ve durum filtreleri, görselsiz ENGRAM. VERA ayrı arşiv durumunda. |
| En az beş ana sayfa duyurusu, modal, kronolojik arşiv | PASS | Ana sayfada 5, arşivde 6 kayıt. Aynı tarih için kararlı sıra, modalın açılıp kapanması, yerel SVG eki ve detay bağlantısı. |
| Admin PDF, Word ve görsel alanları | PASS | Üç dosya türünün seçimi, hatalı PDF reddi, görsel önizleme ve ad/tür/boyut metadata’sının kaydı. Saklama akademik demo modelinde. |
| Hakkımızda ve Misyon-Vizyon | PASS | İki ziyaretçi rotası, misyon ve vizyon metinleri, ilkeler ve admin kurumsal düzenleyicisi. |
| Birim ve hizmet detayları | PASS | Üç birim ve üç mevcut hizmet slug’ı, hizmet ilişkileri ve geçerli yerel bağlantılar. |
| İletişim, Google Harita, şikâyet ve öneri formu | PASS | Umuttepe harita sorgusu ve Chrome’da görünen kampüs haritası, tel ve mailto bağlantıları, boş form hataları ve Türkçe kodlanmış e-posta taslağı. |
| Ortak header/footer, marka ve tasarımcı | PASS | Paylaşılan partial’lar, tek simge, yatay footer logosu, açık/koyu favicon ve ortak veriden tasarımcı bağlantısı. |
| Admin içerik giriş ekranları | PASS | Proje, hizmet, birim ve duyuruda ekleme/düzenleme/silme. Geçersiz ilişkiler, yerel video yolları ve kayıt alt sınırları otomatik testlerde. Ana sayfa, site, kurumsal ve seri formları Chrome’da açıldı. |
| Sayılarla Platform ve grafikler | PASS | Dinamik 12 proje/3 hizmet/3 birim/6 duyuru, 6/4/2 dağılımı, ayrı arşiv durumu, tam sayı eksenleri, karşılıklı sekmelerde veri güncellemesi ve erişilebilir veri tabloları. |
| Sektör ve rakip araştırması | PASS | [Sektör araştırması](sector-research.md) LangGraph ve n8n resmî kaynaklarını, kontrol tarihini ve tasarım çıkarımlarını içerir. |
| Canlı yayın, akademik rapor, dosya paylaşımı ve sunum | NOT APPLICABLE | Bu aşama yerel site denetimi ve yayın hazırlığı kapsamındadır. |

## İçerik, arayüz ve veri düzeltmeleri

- On iki proje tanıtımı ürün odaklı anlatıma çevrildi. Prototip, geliştirme, araştırma ve arşiv durumları ayrıldı. BTWIN.0’ın 50 GB üzerindeki arşiv hacmi proje sahibinin beyanı olarak yer alıyor. Ziyaretçi arayüzünde proje depo bağlantısı gösterilmiyor.
- Sağlanan LOPIX simgesi saydam tek renk olarak navbar, sidebar ve favicon için işlendi. Koyu favicon varyantı beyaz mürekkep kullanıyor. Footer’da sağlanan yatay logo doğal oranında.
- Proje medyası açıklama ve durum bölümlerinin altında tek veya iki sütunlu galeriye alındı. Kartlarda görsel oranları korunuyor. Mobil katalog eylemleri ve onay penceresi sıkılaştırıldı. Sabit başlık için kaydırma payı eklendi. Grafikte kategori adları birden fazla satıra sığıyor. Çok uzun kullanıcı başlıklarının tamamı veri tablosunda duruyor. Ekler PDF, Word ve Görsel etiketleriyle gösteriliyor.
- İçerik şeması v6. Değiştirilmemiş v2–v5 fabrika kayıtları güncel seed’e açılır. Düzenlenmiş eski kayıtlar korunur ve hem ziyaretçi hem yönetimde geçiş bildirimi görünür. Yerel kaydı yeniden kaydetmek bildirimi kaldırmaz. Yönetimde **Varsayılan içeriği geri yükle** eylemi önce onay ister. İptal mevcut kaydı korur. Chrome senaryosunda **TEST1** ve eski 10 proje gözlendi, ardından onaylı sıfırlamayla 12 proje geri geldi.

## Medya ve mahremiyet

| Proje | v0.9 kararı |
|---|---|
| C-LOPAI | IMG_7463 ekranından uzman Agent listesinin güvenli bölümü kapak oldu. Özel hitaplar, bildirimler ve klinik ifade dışarıda bırakıldı. Mimari şema detayda duruyor. |
| MINDER | IMG_7462’den genel bildirim satırı detaya eklendi. Özel hatırlatmalar, hesap/cihaz bilgileri, zaman bilgisi ve hata mesajları ayıklandı. Şema kapakta. |
| FIXER | IMG_7465’ten kamusal bir kaynağı kullanan eski hava durumu yanıtı seçildi. Sonucun tarihsel olduğu altyazıda belirtiliyor. Özel ve ilgisiz konuşma bölümleri dışarıda. |
| PACE | IMG_7467’den iki genel istek kırpıldı. Kişisel cevap, ders programı ve hesap ayrıntıları kullanılmadı. |
| SHAPER | IMG_7282 akıllı saat görüntüsü eklendi. Sağlık ve alışkanlık kayıtlarını içeren sohbet ekranı dışarıda. |
| HEALER | Kişisel konuşmayı ve bağlam kayıtlarını dışarıda bırakmak için mevcut şema korundu. |
| VERA | IMG_5324’ten kimlik, zaman ve kişisel takip verileri ayıklanarak görüntü analizi örneği eklendi. |
| DAYMOTE | 012051 ekranından ses kaydı ayrıntısı seçildi. Kayıt metadata’sı geri döndürülemez biçimde maskelendi. Ses dosyası ve günlük içeriği kullanılmadı. |
| FORCER | IMG_7469’dan yalnız devre ve çalışma göstergesi seçildi. Sessiz H.264 MP4 yayın çıktısında oynatıldı. |
| LUMA | Eldeki gözlük ve kılıf fotoğrafları korundu. Diğer adaylar tekrar veya özel ortam ve kişi görüntüsü içeriyor. |
| ENGRAM | Görselsiz kart ve detay. |
| BTWIN.0 | **HOLD.** 203 karelik GIF’in seçili karelerinde yüzler görselin merkezinde. Güvenli ve anlamlı bir animasyon türevi oluşturulamadı. Mevcut kavramsal şema kullanılıyor. |

35 medya girdisi 111.294.258 bayt. Seçilen 24 yayın dosyası toplam 1.327.256 bayt. 148 üretim dosyası ham girdilerin adları ve içerik özetleriyle karşılaştırıldı. Portföy rasterlarında EXIF, XMP, ICC profili ve yorum alanları tarandı. Üretim ağacında ham medya veya temp kaynakları bulunmadı.

## Güvenlik ve üretim

| Denetim | Başlangıç | Son |
|---|---:|---:|
| npm audit | 69 toplam, 1 kritik, 42 yüksek, 20 orta, 6 düşük | 47 toplam, 0 kritik, 28 yüksek, 15 orta, 4 düşük |
| npm audit --omit=dev | 29 toplam, 0 kritik, 22 yüksek, 3 orta, 4 düşük | 0 |

- BrowserSync, Gulp HTML include ve kaynak haritası paketleri geliştirme bağımlılığı olarak sınıflandırıldı. Kullanılmayan şablon minifier/uzak görüntü optimizasyonu görevleri, Babel zinciri ve paketleri kaldırıldı. Uyumlu kilit güncellemeleri ile temiz npm kurulumu doğrulandı. Kalan bildirimler geliştirme araç ağacında. Gulp, BrowserSync, del, gulp-autoprefixer ve gulp-sourcemaps için bazı npm önerileri majör sürüm değişimi gerektiriyor.
- BrowserSync yerel loopback’e bağlanır. Orijinal stage ve prod SSH workflow dosyaları kaldırıldı. Üretim CSS’i kaynak haritası içermiyor. Dört vendor dosyasındaki eksik kaynak haritası referansları kopyalama aşamasında temizleniyor.
- Üretim ağacı BrowserSync istemcisi, şablon reklam/izleme adresleri, anahtar ve token kalıpları, özel şablon altyapısı ve temp dosyaları için tarandı. Google Harita, iletişim sayfasında belirtilen harita için kullanılan dış hizmettir. MIT lisansı ve Mantis Free/CodedThemes atıfları korundu. Form üzerinden e-posta gönderilmedi.

## Build ve final regresyon

- npm run build-prod, 27 Node testi ve git diff --check geçti. Chrome 158, ayrı yerel profilde çalıştırıldı. Her iki yayın yolunda 218 yerel URL ve JavaScript, WebP, PNG, SVG ve MP4 sunumu doğrulandı.
- Gulp BrowserSync geliştirme görevi, loopback üzerinden ziyaretçi ve yönetim girişlerine HTTP 200 döndürdü. HTML isteklerinde yerel geliştirme istemcisi yüklendi.
- Kök ve /projectpage/tbl303/ simülasyonunda slider, arşiv/modal, filtreler, tüm proje slug’ları, CRUD, PDF/Word/görsel doğrulaması, grafikler, admin ve ziyaretçi depolama tutarlılığı, FORCER oynatma ve yerel reset çalıştı. Test edilen yerel kaynaklarda HTTP hatası ve sayfa JavaScript istisnası görülmedi.
- Fiziksel telefon, diğer tarayıcı motorları ve canlı yayın host’u bu doğrulama kapsamında kullanılmadı. Şablonun Gulp araç zincirinde kalan geliştirme bildirimleri yukarıda listelendi. BTWIN.0 GIF sonucu HOLD.

## v1.0.0 öncesi kalan işler

1. Resmî PDF sağlandığında madde numaraları ve teslim formatı üzerinden uygunluk matrisini kapat.
2. Kalan geliştirme bağımlılığı bildirimlerini kontrollü yükseltme ile yeniden değerlendir.
3. Hedef host için yayın kökü, TLS, dizin indeksi, MIME ve video Range desteğini doğrula. Yetkilendirilmiş v1.0 yayın adımından sonra canlı URL’de regresyonu tekrarla.
4. Yüz içermeyen bir BTWIN.0 animasyonu sağlanırsa medya kararını yeniden değerlendir.
5. Akademik rapor, e-Destek dosya paylaşımı ve sunumu kendi teslim adımlarında tamamla.

