# LOPIX v2.0.0 tasarım sistemi

Kaynak dosya `src/assets/scss/lopix.scss`, çıktı `dist/assets/css/lopix.css`. Dosya `platform.css` dosyasından sonra yüklenir. Ziyaretçi kuralları `body.lx`, yönetim kuralları `.tbl303[data-audience='admin']` altındadır.

## Renk tokenları

| Token | Değer | Kullanım | Kontrast |
| --- | --- | --- | --- |
| `--lx-c1` | `#0d0c11` | Karbon bantlar, ana metin | Beyaz üstünde 19,6:1 |
| `--lx-c2` | `#ffffff` | Açık bantlar, koyu üstünde metin | |
| `--lx-c3` | `#6c3cff` | Mor vurgu, nokta, birincil buton | Beyaz üstünde 5,6:1 |
| `--lx-c3h` | `#5527e6` | Vurgu üzerine gelme | |
| `--lx-c3l` | `#a98bff` | Koyu bant üstünde mor metin | Karbon üstünde 7,2:1 |
| `--lx-c4` | `#efeef4` | Yumuşak yüzey, kartlar | |
| `--lx-c5` | `#aaa7b4` | Koyu bant üstünde ikincil metin | Ölçülen 8,25:1 |
| `--lx-c6` | `#5d5a67` | Açık yüzey üstünde ikincil metin | Ölçülen 5,6 ile 6,7:1 arası |
| `--lx-c7` | `#1f1d26` | Grafit kart yüzeyi | |

Bootstrap değişkenleri (`--bs-primary`, `--bs-link-color`) ve eski `--platform-accent` / `--platform-focus` aynı mora bağlanır. Bu sayede Mantis bileşenleri de yeni rengi kullanır.

## Tipografi

- **Başlıklar:** Gabarito 700–800, sıkı harf aralığı (−0,03 ile −0,065em). Başlıklar mor bir noktayla biter (`.lx-dot`, iç sayfalarda `.lx-page-title::after`).
- **Metin:** Onest 400–600, 17px taban.
- **Ölçekler:** `clamp()` ile akışkandır. Hero kelimesi `min(30vw, …)` ile beş harfe göre sığdırılır.
- **Fallback:** Font yüklenmeden önce düzen kaymasını azaltmak için ayarlı `Gabarito Fallback` ve `Onest Fallback` yüzleri tanımlıdır (`size-adjust`, `ascent-override`).

## Bileşenler

- **Buton** (`.lx-btn`, `--light`, `--dark`): Hap biçimlidir, nokta ve imleç üzerinde büyüyen daire dolgusu vardır. Bootstrap `.btn-primary` ve `.btn-outline-primary` ziyaretçi tarafında aynı görünüme bağlanır.
- **Bağlantı** (`.lx-link`): Alt çizgi soldan dolar, ok sağa kayar. Odakta da alt çizgi görünür.
- **Simge butonu** (`.lx-icon-btn`), rozet (`.lx-badge`), hap (`.lx-pill`).
- **Navigasyon:** Bootstrap navbar korunur. xl ve üstünde ortada koyu bir hap içinde menü bulunur. Altında tam ekran koyu katman açılır; sayfa kaydırması kilitlenir ve menü Escape ile kapanır.
- **Sayfa başı** (`.lx-page-hero`): Koyu bant, kicker, büyük başlık ve öz.
- **Kartlar:**
  - Katalog kartları görsel önceliklidir. Kartın tamamı başlık bağlantısıyla tıklanır, bağlantı odaklandığında çerçeve gösterilir.
  - Detay yan kartları koyu yüzeylidir.
- **Formlar:** Ziyaretçi tarafında alt çizgi tarzı alanlar, yönetimde yuvarlatılmış alanlar kullanılır. Odak mor halkadır; hata `aria-invalid` ile kırmızı gösterilir.
- **Lightbox:** Proje galerisi görselleri yerel `<dialog>` ile büyütülür. Odak kapatma düğmesine gider, kapanınca açan bağlantıya döner. Görsel dosyaları değişmez; yalnızca CSS `object-fit` sunumu kullanılır.
- **Hizmet illüstrasyonları:**
  - `service-visuals.mjs`, üç varsayılan hizmet görseli için satır içi, animasyonlu SVG çizer:
    - Agent orkestrasyonu: C-LOPAI uzmanları ve ortak bağlam.
    - AI destekli yazılım yüzeyleri: LLM editörü, mobil sohbet, ses ve giyilebilir arayüz.
    - Zamanlanmış veri hattı: kaynak, temizleme, sınıflandırma ve salt okunur rapor.
  - Yönetici hizmet görselini değiştirirse kayıtlı görsel gösterilir.
  - Ekran dışındaki veya etkin olmayan slayttaki SVG durur. Azaltılmış harekette anlamlı bir sabit karede kalır.

## Hareket kuralları

- Sahneler yalnızca `[data-lx-live]` altında çalışır. Varsayılan CSS her bölümün statik, tamamlanmış yerleşimini verir.
- Giriş efektleri `[data-lx-ready]` olmadan içeriği gizlemez.
- Sonsuz döngüler (hero simgesi, yörünge, SVG dalga) ekran dışında durdurulur.
- `prefers-reduced-motion: reduce` için:
  - Sahne kapısı açılmaz.
  - Slider geçişi kaldırılır.
  - Yönetim geçişleri 0,01 ms'ye indirilir.
- Sayfa geçişi: Ziyaretçi sayfaları arasında yerel cross-document View Transitions kullanılır (`landing.scss`). Eski sayfa 0,22 sn'de solup hafifçe yükselir, yenisi 0,2 sn sonra 0,5 sn içinde aşağıdan gelir. Üst menü sabit kalır (`view-transition-name: lx-nav`). Desteklemeyen tarayıcılarda normal geçiş olur; azaltılmış harekette ve yönetim panelinde geçiş yoktur.
- Yönetim panelinde kaydırma efekti ve yumuşak kaydırma yoktur. Motion modülü `data-audience="admin"` gördüğünde çekilir.
