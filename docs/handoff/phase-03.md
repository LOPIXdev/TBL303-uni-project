# TBL303 Faz 3 devir notu

**Teslim** v0.7.0 Statistics & Charts  
**Beklenen commit** `v0.7.0 - İstatistikler ve grafikler`  
Commit ve push kullanıcı tarafından yapılacak.

## Tamamlanan yönetim ekranları

- `/admin/index.html` ve `/dashboard/index.html` aynı yönetim özetini, güncel sayaçları, grafikleri ve son kayıtları gösterir.
- Hizmet, proje ve birim ekranlarında ekleme, düzenleme, silme ve ilişkili kayıt kontrolleri çalışır. Hizmet ve proje ekranları ana sayfa slider ve öne çıkarma seçimlerini yönetir.
- Duyuru ekranında tarihli yayın kayıtları ve PDF, Word, görsel eklerinin demo metadata’sı düzenlenir. En az beş duyuru korunur. Yayınlanan yerel seed eki doğrulanınca indirilebilir.
- Hakkımızda, Misyon ve Vizyon, ana sayfa metinleri, site markası, menü etiketleri, iletişim, sosyal bağlantılar, harita ve e-posta taslak alıcısı düzenlenebilir. Sabit ziyaretçi yolları ve mevcut detay adresleri korunur.
- `/admin/istatistikler/index.html` temsili aylık serilerin düzenlenmesini ve grafik önizlemesini sağlar.

## Ortak veri ve grafik mantığı

Ziyaretçi ve yönetim ekranları aynı seed ve `tbl303.demo-content` localStorage anahtarını kullanır. Değişiklikler tarayıcı profili ve origin ile sınırlıdır. Yönetim ekranlarından tüm yerel değişiklikler bir onayla sıfırlanabilir. Alan herkese açık akademik demodur. Backend, hesap, veritabanı ve kalıcı dosya yükleme bulunmaz. Dosya seçimi ad, tür ve boyutla sınırlıdır. İletişim formu e-posta taslağı oluşturur ve girilen mesajı depolamaz.

`/ziyaretci/istatistikler/index.html` menü ve ana sayfa bağlantısından açılır. Seed ile sayaçlar **3 hizmet, 10 proje, 3 birim ve 6 duyuru** gösterir. Yatay grafikte hizmet başına proje adedi `serviceId` ilişkisinden hesaplanır. Çizgi grafiği `statistics.periods` ile eşleşen temsili iş akışı ve senaryo adetlerini gösterir. Örnek serilerde aylar artan sırada ve benzersiz, değerler her ay için 0–1.000.000 aralığında tam sayıdır. Boş, tek dönemli ve sıfır verili durumlar açıklanır. Veri tabloları, görsel grafikte gösterilen ilk 10 kategori ve ilk altı serinin ötesinde bütün kayıtları sunar.

## Doğrulama

`npm run build-prod`, 24 Node testi ve `git diff --check` geçti. Rota, kategori ilişkileri, seri sınırları, eşleşme, depolama ve önceki fazların smoke testleri bu kapsama dahil.

Chrome’da 390, 768 ve 1440 px genişlikte ziyaretçi istatistikleri, yönetim özeti ve seri editörü doğrulandı. Açık sayfanın yeniden boyutlandırılması, veri tablosu, boş ve tek dönemli sıfır veri, kaydetme ve yenileme, ApexCharts örneklerinin kapatılması ve anlık dashboard sıfırlaması çalıştı. Test edilen grafik rotalarında harici istek olmadı ve test verisi temizlendi. Fiziksel cihaz ile diğer tarayıcı motorları test kapsamı dışındaydı.

## Faz 4 başlangıcı · v0.8.0

Gerçek portföy ve onaylı kurumsal içerikleri bir araya getirip seed’e entegre edin. Kullanıcıdan proje adları ve açıklamaları, hizmet ilişkileri, durum ve yayınlanabilir depo bağlantıları, görseller ve alternatif metinleri, kurumsal metinler, iletişim ve sosyal hesaplar, harita konumu, tasarımcı bilgisi ve e-posta taslak alıcısının onayını alın. Gerçek dönemsel sayılar sağlanırsa birim, tarih aralığı ve kaynağı da doğrulayın. Örnek seriler sağlanan kaynakla karşılaştırılana kadar temsili kalır.

Kapsam PDF’si yerel repoda bulunmadı. PDF sayfa 4–5 ve diğer akademik kabul maddeleri, sunum ve teslim formatı belge sağlandığında doğrulanacak. Sektör ve rakip araştırması ile önceki npm güvenlik bulguları açık takipte. Yayın hedefi kesinleşince orijinal Mantis iş akışlarını gözden geçirin. Statik yayında alt dizin rotalarını, `.mjs` MIME sunumunu ve seed eklerinin `HEAD` yanıtlarını doğrulayın.
