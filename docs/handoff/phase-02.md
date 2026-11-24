# TBL303 Faz 2 devir notu

**Mevcut adım** v0.5.0 Corporate & Contact. Beklenen commit mesajı `v0.5.0 - Kurumsal sayfalar ve iletişim deneyimi`. Commit kullanıcı tarafından oluşturulacak.

## Tamamlanan ziyaretçi akışları

- **v0.2.0** Üç hizmet ve on demo proje için katalog, detay, karşılıklı hizmet ve proje bağlantıları ile bulunamadı ekranları.
- **v0.3.0** Ana sayfa tanıtımı, sıralı üç hizmeti gösteren Bootstrap Carousel, öne çıkan çözüm ve demo proje kartları.
- **v0.4.0** Ana sayfada en yeni beş duyuru, tüm kayıtlar için arşiv ve ortak modal. Yerel SVG eki indirilebilir. PDF ve Word örnekleri ek bilgisiyle gösterilir.
- **v0.5.0** Hakkımızda ve Misyon-Vizyon, üç örnek çalışma birimi, ortak iletişim bilgileri, demo kampüs haritası ve şikâyet/öneri taslağı.

## Rota ve veri sözleşmesi

Gulp 23 fiziksel `index.html` rotası üretir. Alt dizine yayın ve doğrudan detay adresleri desteklenir. Rota tablosu [mimari notta](../architecture.md) yer alır.

- Hakkımızda `/ziyaretci/hakkimizda/index.html` ve Misyon-Vizyon `/ziyaretci/misyon-vizyon/index.html` ayrı üst menü bağlantılarıdır.
- Birimlerimiz `/ziyaretci/birimler/index.html` adresinde açılır. Alt menü ve katalog `detay/index.html?slug=…` üzerinden `urun-ve-ar-ge`, `otomasyon-sistemleri` ve `yazilim-ve-entegrasyon` kayıtlarına gider. Birim kimlikleri ve eski slug adresleri korunur.
- İletişim `/ziyaretci/iletisim/index.html` adresindedir. İletişim sayfası ve footer `site.contact` ve `site.footer.social` alanlarını paylaşır.
- Sürüm 4 demo modeli `home.slides` ve `home.featuredProjects` sıralarını, birim faaliyetlerini ve hizmet kimliklerini, duyuru özetlerini ve güvenli ek metadata’sını taşır. v0.5.0 alanları eklenti olarak tanımlandı. Eski birim ve iletişim kayıtları okunabilir.

## Demo içerik ve onay bekleyenler

Resmî konu **AI Agent Üretim Platformu**, geçici marka **LOPIX**. Birimler örnek çalışma alanlarıdır. Proje ve fiyat kayıtları demodur. Gerçek portföy, ofis adresi, telefon, e-posta, sosyal hesaplar ve müşteri ilişkileri alıcısı v0.8.0’da kullanıcıyla kesinleşecek. Haritanın son konumu ve e-posta alıcısı kullanıcı onayı bekliyor. Örnek harita üniversitenin halka açık Rektörlük adresini gösterir. [Kocaeli Üniversitesi adres kaydı](https://api.kocaeli.edu.tr/api/FileOperation?filePath=1094%2FNews%2FFiles%2F2024%2F04%2F20240414_29657_koukidr2023-36e.pdf)

Form sayfa içinde önizleme oluşturur ve girdileri uygulama depolamasına yazmaz. Onaylı `feedbackRecipient` girildiğinde kullanıcı kodlanmış taslağı kendi e-posta uygulamasında açabilir. Taslağı açmak teslimatı garanti etmez.

Önceki npm güvenlik bulguları, orijinal deployment workflow’ları ve sektör/rakip araştırması açık takip maddeleridir. Kapsam PDF’si çalışma alanında bulunmadığı için PDF üzerinden doğrulama bekliyor.

## Doğrulama

- `npm run build-prod`, 15 Node smoke testi ve `git diff --check` geçti. Statik yayın alt dizininde 23 sayfanın dosya ve dizin adresleri, bağlı kaynaklar ve detay yenilemesi HTTP üzerinden doğrulandı.
- Chrome’da ayrı kurumsal menü bağlantıları, üç birim dropdown bağlantısı, doğrudan detaylar, eski slug, geçersiz slug ve ilgili hizmetler doğrulandı. İletişim ve footer alanları eşleşti.
- Tarayıcıda Google Maps iframe’i yüklendi. 390 px genişlikte iframe ve sayfa taşmadı. İframe ile doğrudan bağlantının aynı konuma işaret ettiği doğrulandı.
- Boş ve hatalı form girdileri, Türkçe hata mesajları ve odak, geçerli demo önizleme, metnin korunması ve işaretlemenin düz metin olarak gösterilmesi doğrulandı. Test alıcısıyla oluşan `mailto` bağlantısının kodlaması kontrol edildi. E-posta uygulaması açılmadı ve e-posta gönderilmedi.
- Önceki teslimlerde slider’ın otomatik ilerlemesi, durdurma ve azaltılmış hareket davranışı ile duyuru modalının odak, Escape ve mobil kaydırması Chrome’da doğrulandı. Fiziksel mobil cihaz ve diğer tarayıcı motorları test edilmedi.

## Faz 3 başlangıcı · v0.6.0

Mevcut Mantis yönetim iskeleti ve ortak içerik deposu üzerinden yönetim akışlarına başlayın. Duyuru ekleme formu v0.6.2’ye, gerçek istatistikler v0.7.0’a, gerçek içerik ve onaylı iletişim bilgileri v0.8.0’a ait.
