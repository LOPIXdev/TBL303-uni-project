# v2.0.0 UX dönüşümü denetimi

Durum: Yerel çalışma. Commit, push veya yayın yapılmadı. Yayın, sahibin doğrulaması ve açık onayından sonra yapılır.

## 1. Taban kurtarma

Başlangıçta `bfac429` üzerinde 28 testten 13'ü başarısızdı. Düzeltmeler:

1. **C-LOPAI görseli (`IMG_7463.PNG`):** Alt metni boştu ve bu, tüm seed şemasını geçersiz kılıyordu. Görüntü incelenip betimleyici bir alt metin yazıldı.
2. **ENGRAM görseli (`og.png`):** Alt metin `engram logo` iken `ENGRAM proje logosu.` yapıldı. Görüntü Engram logosunu gösterir.
3. **BTWIN.0 GIF'i:**
   - Eksik dosya `temp/images/btwin/FINAL-GIF-clean.gif` kaynağından `magick -coalesce -layers Optimize` ile kayıpsız küçültülerek eklendi (9,97 MB'tan 9,31 MB'a).
   - Boyut 240×356, 203 kare, döngü 0. Kare süreleri aynı kaldı.
   - RGBA karşılaştırmasında farklı kare sayısı 0. Görsel içerik değişmedi.
4. **ENGRAM test fikstürü:** Sahibin eklediği görsele göre güncellendi. Görselsiz proje düzenleme testi korunuyor (`images: []` açıkça kaydediliyor ve doğrulanıyor).
5. **`dist/` CSS:** İçinde kalmış dev sourcemap'leri `npm run build-prod` ile temizlendi.

Sonuç: 28/28. v2 regresyon testleriyle 30/30.

## 2. Gereksinim matrisi

| # | Gereksinim | Durum | Kanıt |
| --- | --- | --- | --- |
| 1 | Mantis Free temeli | Korundu | Mantis CSS/JS ve yönetim kabuğu değişmedi. Atıf footer'da. |
| 2 | Responsive | Doğrulandı | 320, 390, 768, 1024, 1440 ve 1920 px. 222 tarayıcı kontrolünde yatay taşma 0. |
| 3 | Ziyaretçi ve yönetim | Korundu | Tüm rotalar üretiliyor. |
| 4 | Ortak header ve footer | Korundu | Tek partial; tüm `data-*` kancaları duruyor. |
| 5 | En az 3 otomatik, tıklanır slayt | Doğrulandı | Otomatik ilerleme, durdur/oynat, önceki/sonraki, gösterge, ArrowRight ve detay bağlantıları tarayıcıda test edildi. |
| 6 | Hizmet detayı: açıklama, özellik, fiyat, görsel | Korundu | Detay sayfası. Görsel varsayılan ise animasyonlu SVG çizilir. |
| 7 | Ana sayfada en az 5 duyuru | Doğrulandı | 5 satır. |
| 8 | Duyuru modalları | Doğrulandı | Açılma ve kapanma test edildi. |
| 9 | "Daha Fazla" ve yeni-eski arşiv | Doğrulandı | Bağlantı ve arşivde 6 kayıt. Tüm tarihler aynı gün olduğu için sıralama yalnızca kararlılık açısından doğrulanabildi. |
| 10 | Yönetimde PDF, Word ve görsel girişleri | Korundu | Duyuru düzenleme formunda üç `accept` değeri tarayıcıda okundu. |
| 11 | Açılır menülü navigasyon | Korundu | Bootstrap dropdown, xl üstünde hap, altında tam ekran katman. |
| 12 | 3+3 alt menü hedefi | Korundu | Build testi. |
| 13 | Ayrı Hakkımızda ve Misyon-Vizyon sayfaları | Korundu | |
| 14 | Hizmet ve birim detayları | Doğrulandı | 3 hizmet ve 3 birim detayı tarayıcıda açıldı. |
| 15 | Google Maps | Doğrulandı | İletişim sayfasında iframe var. Tek harici istek `www.google.com`. |
| 16 | Şikâyet/öneri formu, e-posta | Korundu | mailto akışı. Harici form servisi yok. |
| 17 | Footer bilgileri | Korundu | Adres, telefon, sosyal bağlantılar, tasarımcı, tanıtım ve akademik demo etiketi. |
| 18 | Yönetim giriş ekranları | Korundu | CRUD, doğrulama, sıfırlama ve göç birim testlerde. Görünüm yeniden stillendi. |
| 19 | Sayılarla Platform grafikleri | Doğrulandı | 2+ ApexCharts tuvali, ziyaretçi ve yönetimde. |
| 20 | Araştırma belgeleri | Korundu | `docs/sector-research.md` değişmedi. |
| 21 | Erişilebilirlik | Kısmen doğrulandı | Kontrast ölçüldü, alt metin denetlendi, klavye akışları betikle test edildi. Ekran okuyucu ile test yapılmadı. |
| 22 | `/live/tbl303/` uyumu | Doğrulandı | Kök ve `/live/tbl303/` altında 404 yok. Göreli yollar build testinde. |
| 23 | Geliştirme geçmişi | Korundu | Git geçmişi ve etiketlere dokunulmadı. |

Veri kilidi: 12 proje, 3 hizmet, 3 birim, 6 duyuru. Şema, CRUD, doğrulama, sıfırlama ve göç değişmedi.

## 3. Regresyon sonuçları

| Kontrol | Sonuç |
| --- | --- |
| `npm run build-prod` | Başarılı. Yalnızca autoprefixer'ın `end` → `flex-end` uyarıları var. |
| `node --test tests/content.test.mjs tests/build.test.mjs` | 31/31 geçti (sayfa geçişi testi dahil). |
| `npm audit --omit=dev` | 0 açık. |
| `git diff --check` | Temiz. Yalnızca LF→CRLF bilgilendirmesi çıktı. |
| Tarayıcı regresyonu (`temp/v2/regress.mjs`) | 222/222 geçti. |
| Konsol hatası, 404, kırık görsel, eksik alt metin | 0. |
| Harici istek | Yalnızca Google Maps iframe'i. Font ve script CDN'i yok. |

Tarayıcı regresyonunun kapsamı:

- **Rotalar:** 37 rota (ziyaretçi, 12 proje detayı, hizmet ve birim detayları, yönetim).
- **Genişlikler ve kökler:** 6 genişlik; normal ve azaltılmış hareket; `/live/tbl303/` ve kök.
- **Etkileşimler:**
  - Slider ve modal.
  - Arşiv.
  - Filtre (12 → 2 ve "2 proje" durumu).
  - Lightbox (odak tuzağı yok, odak geri dönüşü var).
  - BTWIN GIF'i.
  - Mobil menü (açılma, kaydırma kilidi, Escape).
  - Form ve harita.
  - Grafikler.
  - Yönetimde hareket olmaması.

Tarayıcılar: Headless Chrome (CDP). Firefox bu makinede kurulu değil, test edilmedi. Edge kurulu ama ayrıca çalıştırılmadı.

## 4. Responsive ve erişilebilirlik bulguları

Ölçülen kontrast oranları (ana sayfa, gerçek arka plana göre):

| Öğe | Oran |
| --- | --- |
| Koyu bantta ikincil metin | 8,25 |
| Slider açıklaması | 7,05 |
| Sayaç etiketi | 6,72 |
| Hizmet kartı metni | 5,83 |
| Adım metni | 6,72 |
| Duyuru özeti ve tarihi | 6,72 |
| Mor bant metni | 5,63 |
| Footer | 8,25 |

İletişim bandındaki `dt` etiketleri ilk ölçümde 1,19 çıktı; düzeltilerek beyaz yapıldı.

Diğer bulgular:

- **Odak görünürlüğü:** Her yüzeyde 3px mor ya da açık mor halka.
- **Atla bağlantısı:** "Ana içeriğe geç" korundu.
- **Kart bağlantıları:** Tüm kart başlığın bağlantısıdır; odak çerçevesi kartın kendisinde görünür.
- **Animasyonlu SVG'ler:** `role="img"` ve Türkçe `aria-label` taşır. Katalog kartında dekoratif olarak işaretlenir (`aria-hidden`), çünkü kart başlığı zaten metni verir.
- **Hero:** "AI Agent Üretim Platformu" `h1` olarak her zaman görünür. Bloklayan yükleyici yok.

## 5. Hareket ve performans

Ölçümler headless Chrome'da, 1440×900, yerel sunucuyla alındı. Gerçek cihaz değerlerini temsil etmez.

| Ölçüm | Değer |
| --- | --- |
| CLS (yükleme) | 0,030 |
| LCP | 808 ms |
| Toplam long task | 146 ms |
| DOMContentLoaded | 387 ms |
| Aktarım | 1268 KB, 31 istek |
| Programlı kaydırmada 382 kare | p95 7 ms, 33 ms üstü kare 0 |

Headless ortamda vsync yoktur; bu kare süreleri gerçek akıcılık kanıtı değildir.

Yeni varlık boyutları:

| Varlık | Boyut |
| --- | --- |
| `lopix.css` | 94 KB, sıkıştırmasız |
| `lopix-motion.mjs` | 15 KB |
| `service-visuals.mjs` | 16 KB |
| `home-sections.mjs` | 8,5 KB |
| WOFF2 fontlar | 112 KB toplam |

Hareket güvenceleri:

- Sahne kapısı, 4 saniyelik failsafe ve her sahnede ayrı hata yakalama vardır.
- Sonsuz döngüler ekran dışında durur.
- Hizmet SVG'leri ekran dışında ve etkin olmayan slaytta durur.
- Azaltılmış harekette tüm sahneler statiktir ve SVG sabit karede kalır.
- Modal, menü veya dialog açıkken yumuşak tekerlek devre dışıdır.
- Yönetimde hareket yoktur.
- Sayfa geçişi (View Transitions) tarayıcıda doğrulandı: ziyaretçi gezinmesinde `::view-transition-old/new(root)` çalışıyor, azaltılmış harekette ve yönetimde çalışmıyor. Firefox'ta test edilmedi; desteklemeyen tarayıcı normal gezinir.

## 6. Ekran görüntüleri (`temp/`, git dışında)

- **Önce:** `temp/v2/screens/before/` (10 sayfa × 1440 ve 390, tam sayfa).
- **Sonra:** `temp/v2/screens/after/`. İçinde aynı set ve ek olarak şunlar var:
  - `menu-390.png`
  - `admin-attachments-1440.png`
  - `visual-1440-s*-*.png`
  - `visual-390r-s*-*.png` (azaltılmış hareket)
- **Ana sayfa kaydırma kareleri:** `temp/v2/probe/1440-*.png`, `390-*.png`.

Tam sayfa yakalamada yapışkan sahneler gerçek kaydırma görünümünü yansıtmaz. Kaydırma kareleri daha doğrudur.

## 7. Bilinen sınırlamalar

- **Firefox:** Test edilmedi. Scroll-driven animation desteği yoksa kapı açılmaz ve statik yerleşim gösterilir; ancak bu tarayıcıda doğrulanmadı.
- **Ekran okuyucu:** Test yapılmadı. Klavye kontrolleri betik olaylarıyla yapıldı, gerçek kullanıcı oturumuyla değil.
- **Zayıf alt metinler:** MINDER (`IMG_7462.PNG`, alt `ss`) ve SHAPER (`IMG_7464.PNG`, alt `eski ekran goruntusu`) değiştirilmedi. Sahibin görüntülere bakarak yazması önerilir.
- **Kırpma görünümü:** Vitrin, ekosistem kartları ve proje kartları `object-fit: cover` ile kırpılmış *görünür*. Dosyalar değişmedi. Katalog ve detay görselleri `contain` kullanır. Sahibin onayına bırakıldı.
- **Hizmet SVG etiketleri:** 320–390 px'te çok küçük kalır. Dekoratiftir, erişilebilir ad `aria-label` ile verilir.
- **Eski hizmet SVG dosyaları:** `agent.svg`, `yazilim.svg` ve `otomasyon.svg` veri olarak duruyor, varsayılan olduğu sürece gösterilmiyor.
- **Yönetim CRUD:** Tarayıcıda uçtan uca kayıt ekleme ve silme akışı çalıştırılmadı. Bu mantık birim testlerde doğrulanıyor; tarayıcıda düzenleme formu ve dosya girişleri açıldı.
- **İzlenmeyen dosya:** `241307116.pdf` sahibe ait; dokunulmadı.

## 8. Değişen dosyalar

Değiştirilenler:

- `src/assets/js/tbl303/demo-content.mjs`: iki alt metin.
- `src/assets/js/tbl303/render.mjs`: detay başlığı, slayt indeksi ve ücreti, ana sayfa bölümleri, SVG illüstrasyon bağlantısı.
- `src/html/_partials/shared/head.html`: kapı betiği, font preload ve `lopix.css`.
- `src/html/_partials/shared/footer.html`
- `src/html/_partials/visitor/header.html`
- `src/html/_partials/visitor/home.html`
- `src/html/_partials/visitor/page.html`
- `tests/build.test.mjs`: iki yeni test; `lopix` sourcemap kontrolüne eklendi.
- `tests/content.test.mjs`: ENGRAM fikstürü.

Yeniler:

- `src/assets/scss/lopix.scss`
- `src/assets/js/tbl303/lopix-motion.mjs`
- `src/assets/js/tbl303/home-sections.mjs`
- `src/assets/js/tbl303/service-visuals.mjs`
- `src/assets/fonts/lopix/*`: 4 WOFF2 ve 2 OFL lisansı.
- `src/assets/images/tbl303/portfolio/btwin-0-animation.gif`
- `docs/ux-reference-audit.md`, `docs/ux-design-system.md`, `docs/v2-ux-audit.md`

`dist/` Gulp ile yeniden üretildi.

## 9. Önerilen commit mesajı (manuel)

```
v2.0.0 - Onda referanslı UX dönüşümü, yerel scroll-timeline hareket sistemi

- Taban: boş alt metin, eksik BTWIN.0 GIF'i, ENGRAM fikstürü ve dist sourcemap'leri düzeltildi (28/28)
- lopix.scss: kapsamlı, katmansız tasarım sistemi; Gabarito/Onest yerel fontlar (OFL)
- Ana sayfa: hero diyaframı, hizmet slider'ı, manifesto, yatay vitrin, Agent ekosistemi,
  hizmet yığını, 4 fazlı süreç halkası, journal duyuruları, iletişim ve tipografik footer
- Hizmetler için animasyonlu SVG illüstrasyonlar (yalnızca varsayılan görsellerde)
- Galeri lightbox'ı, mobil tam ekran menü, yönetim paneli görünümü
- Azaltılmış hareket, JS'siz statik yerleşim, yönetimde hareket yok
- v2 regresyon testleri (30/30), tarayıcı regresyonu 222/222
- Onda (8B, MIT) tekniklerine atıf; Mantis Free (MIT) korunuyor
```
