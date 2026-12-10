# v2.0.0 UX referans denetimi

Referans: Onda tasarım stüdyosu şablonu, 8B, MIT lisansı. Kaynak <https://github.com/8bsite/design-studio-website-template>, incelenen sürüm `cc3d6b0`. Şablonun `AGENTS.md` dosyası yalnızca referans uygulamanın belgesi olarak okundu; bu projenin kurallarını değiştirmedi.

Onda bir tasarım ve hareket referansıdır, Mantis Free'nin yerine geçmez. Mantis Free (CodedThemes, MIT), Bootstrap 5, SCSS, vanilla ES modülleri, Gulp, ApexCharts ve localStorage değişmedi.

## Alınan teknikler

| Onda tekniği | LOPIX uyarlaması | Dosya |
| --- | --- | --- |
| `motion-gate`: destek ve azaltılmış hareket kontrolü sonrası `data-8b-live` | Head içindeki satır içi betik `data-lx-live` koyar. `animation-timeline: view()` desteği ve `prefers-reduced-motion: no-preference` gerekir. Kit 4 saniye içinde `data-lx-ready` koymazsa öznitelik kaldırılır. | `src/html/_partials/shared/head.html` |
| `motion-kit`: ölçüm, ResizeObserver, font ve load sonrası yeniden ölçüm, giriş tetikleyicisi, kelime bölme, ekran dışı döngüleri durdurma | Aynı ilkeler daha küçük bir modülde uygulandı. Sahne sayıları çalışma anında okunur. Her sahne kendi `try/catch` bloğundadır; hata olursa sahne statik yerleşime döner. | `src/assets/js/tbl303/lopix-motion.mjs` |
| Efektler: rise, ink, arrive, iris | Aynı adlarla, `[data-lx-ready]` koşuluyla. JS yoksa içerik görünür kalır. | `src/assets/scss/lopix.scss` |
| Hero diyafram el değiştirmesi (`--hero-dx/dy/s`) | LOPIX simgeli mor diyafram, "Hizmetlerimiz" başlığının noktasına taşınır. | aynı |
| Yatay yapışkan iş vitrini (`--run`, kart kavisi) | `home.featuredProjects` içindeki 3 proje ve 12 projelik katalog kartı. Kaydırma uzunluğu iz genişliğinden ölçülür. | aynı |
| "Again" çarkı (`--card`, `--radius`, `--step`, `--spin`) | Agent ekosistemi: 12 proje, hizmet ilişkisine göre sıralı. Dönüş uzunluğu `min(n·22vh, 320vh)` ile sınırlıdır. | aynı |
| Yapışkan yetenek yığını (`nth-of-type` zaman çizelgeleri) | Hizmet kartları. Zaman çizelgesi adları kayıt sayısına göre JS ile üretilir. Onda'daki sabit beş kart sınırı yoktur. | aynı |
| SVG yöntem halkası (`pathLength=1`, `stroke-dashoffset`) | Depodaki 4 faz ve 14 adım, istasyon noktaları adım sayısından konumlanır. | aynı |
| Journal yapışkan çerçeve ve daire maskesi | Ana sayfadaki 5 duyuru; her satır kendi tipografik panelini açar. Modal ve "Daha Fazla" korunur. | aynı |
| İletişim font-weight animasyonu, footer "Bye" diyaframı | "Konuşalım" başlığı ve "LOPIX" footer kapanışı. | aynı |
| Yumuşak tekerlek kaydırması | Yalnızca ziyaretçi sayfalarında ve `pointer: fine` cihazlarda çalışır. Modal, açık menü, `dialog`, kaydırılabilir iç alanlar, `select`, `iframe` ve açılır menüde devre dışıdır. Klavye ve kaydırma çubuğu yerel kalır. | `lopix-motion.mjs` |

## Alınmayanlar

- **GSAP, ScrollTrigger ve Lenis CDN sürümü:** İki motor birlikte yüklenmez; yalnızca yerel CSS scroll timeline kullanılır.
- **Katmanlı CSS (`@layer`):** Bootstrap ve Mantis katmansız olduğu için katmanlı kurallar kaybederdi. `lopix.css` katmansızdır, son yüklenir ve `body.lx` ile `.tbl303[data-audience='admin']` altında kapsamlanmıştır.
- **Onda içeriği:** Kurgusal stüdyo metinleri, iş iddiaları, stok fotoğraflar ve marka öğeleri kopyalanmadı. Tüm içerik mevcut LOPIX demo verisinden gelir.
- **Fontlar:** Gabarito ve Onest (SIL OFL 1.1) Google Fonts deposundan indirildi. Yerelde, `latin` ve Türkçe için `latin-ext` alt kümeleriyle sunulur. Lisans metinleri `src/assets/fonts/lopix/` içindedir.

## Şartname eşleşmesi

Ders şartnamesi "Mikro Animasyonlar ve Geçiş Efektleri" başlığını açıkça listeler. Kaydırmaya bağlı sahneler bu başlığı karşılar. Zorunlu öğeler (slider, duyurular, modal, arşiv, harita, form, grafikler, yönetim girişleri) hareketten bağımsız çalışır. Ayrıntılı matris için `docs/v2-ux-audit.md` dosyasına bakın.
