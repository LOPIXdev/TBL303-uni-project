# TBL303 Faz 1 devir notu

**Mevcut adım** v0.1.0 Design Foundation. Beklenen commit mesajı `v0.1.0 - Tasarım temeli ve ortak gezinme`. Commit henüz oluşturulmadı.

## Çalıştırma

```powershell
npm ci
npm start
```

BrowserSync’in bastığı `Local` adresinde ziyaretçi girişi `/`, yönetim girişi `/admin/`. Geliştirme sunucusunu durdurup üretim çıktısı ve smoke testleri için çalıştırın.

```powershell
npm run build-prod
node --test tests/content.test.mjs tests/build.test.mjs
```

`dist/` Gulp tarafından üretilir. Statik sunucu `.mjs` dosyalarını JavaScript MIME tipiyle sunmalıdır.

## Rota ve veri sözleşmesi

[architecture.md](../architecture.md) 23 rotayı ve sayfa kapsamını listeler. Fiziksel `index.html` adresleri kökte ve yayın alt dizininde çalışır. Hizmet ve birim adları katalog bağlantısıdır. Yanlarındaki alt menü düğmeleri üçer `detay/index.html?slug=…` bağlantısı açar. Misyon-Vizyon ayrı bir rotadır.

`src/assets/js/tbl303/demo-content.mjs` sürüm 2 seed’idir. Resmî başlık **AI Agent Üretim Platformu**, geçici metinsel marka **LOPIX**. Kapsama AI Agent, LLM, AI destekli yazılım, Workflow otomasyonu, veri işleme ve API entegrasyonu girer. Hizmet kayıtlarının ID’leri korunur, seed slug’ları güncellendi. `content-store.mjs` içindeki `read/update/reset` aynı origin’de ve tarayıcıda çalışır. Eski şema ve erişim hatası güncel seed’e döner. Doğrulanmamış adres, telefon, e-posta, tasarımcı ve sosyal hesap alanları demo olarak gösterilir.

## Tasarım ve Mantis

- Renk, yazı, aralık, köşe ve odak token’ları `src/assets/scss/settings/_platform-tokens.scss` içinde. `platform.scss` iki alandaki ortak bileşenleri, `landing.scss` ziyaretçi yerleşimini stillendirir. Koyu mürekkep, nötr yüzeyler ve mavi-viyole vurgu kullanılır. Ana yazı ve örnek buton kontrastı sırasıyla 13,73:1 ve 8,90:1 ölçüldü.
- Başlıktaki örnek sistem akışı, AI Agent’ı veri kaynakları ve yazılım çıktısıyla ilişkilendirir. Hizmet kartları platformun üç çözüm alanını gösterir. Ayrı sektör veya rakip araştırması notu sağlanmadı. Kararlar görevde belirtilen kapsam ve görsel yönlendirmeye dayanır.
- Mantis Free landing SCSS altyapısı, Bootstrap grid ve kartları, admin kenar menüsü ve üst çubuğu, preset stilleri, yerel Inter ve Tabler ikonları ile lisans korundu. Ziyaretçi header’ı ve ortak footer include’larla kullanılır. Orijinal reklam, izleme ve BrowserSync snippet’leri yalnız derlemeye alınmayan `src/reference/mantis/` arşivinde bulunur.

## Doğrulama

- Başlangıç ve son üretim derlemeleri ile 7 bağımlılıksız smoke testi geçti. BrowserSync’te ve statik yayın alt dizininde 23 sayfanın dosya ve dizin adresleri, 28 bağlı yol ve detay yenilemesi HTTP üzerinden doğrulandı.
- Chromium’da 390, 768 ve 1440 px genişliklerinde yatay taşma görülmedi. Dar ekranda menü açıldı ve birim detay bağlantısı çalıştı. Tablet genişliğinde klavye ile açma, Escape ile kapatma ve görünür odağın düğmeye dönmesi doğrulandı. Masaüstünde katalog tek tıkla açıldı, yönetim özeti dört kart gösterdi ve ziyaretçi sitesine dönüş çalıştı.
- Fiziksel dokunmatik cihaz, diğer tarayıcı motorları ve kapsamlı erişilebilirlik denetimi bu smoke testine dahil değildi.

## Faz 2 başlangıcı · v0.2.0

Ortak partial ve token’lar üzerinden ziyaretçi içerik sayfalarını tamamlayın. Slider, hizmet ve proje detayları, duyurular, istatistik grafikleri ve yönetim düzenleme akışları açık işlerdir. Doğrulanmış iletişim ve sosyal bilgiler ile kapsam PDF’si sağlandığında model ve rota eşleştirmesi güncellenebilir.
