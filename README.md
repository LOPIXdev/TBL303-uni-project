# LOPIX — AI Agent Üretim Platformu

![Release target](https://img.shields.io/badge/release-v1.0.0-4f46a5) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952b3) ![License](https://img.shields.io/badge/template_license-MIT-blue) ![Hosting](https://img.shields.io/badge/hosting-Cloudflare_Pages-F38020)

**Kocaeli Üniversitesi · Teknoloji Fakültesi · Bilişim Sistemleri Mühendisliği**  
**TBL303 — Web Tasarımı | 2026–2027 Güz Dönemi**  
Geliştirici ve tasarımcı: **Bilal Berk Saçtı**

**[Canlı web sitesi](https://projects.lopix.dev/live/tbl303/)** · **[Demo yönetim paneli](https://projects.lopix.dev/live/tbl303/admin/)** · [LOPIX](https://lopix.dev) · [GitHub](https://github.com/LOPIXdev) · [LinkedIn](https://www.linkedin.com/in/berksacti/)

## Proje hakkında

LOPIX — AI Agent Üretim Platformu, yapay zekâ Agent'ları, AI destekli yazılımlar ve veri otomasyonu üzerine kurulu kişisel yazılım ekosistemimi tanıtan responsive bir web platformudur. TBL303 dersi için Mantis Free Bootstrap şablonu temel alınarak ziyaretçi sitesi ve içerik yönetim paneli geliştirilmiştir.

Platformdaki 12 çalışma, yaklaşık 40 projeden oluşan kişisel yazılım portföyümün yalnızca AI Agent ve yapay zekâ entegrasyonu odaklı seçkisidir. Bunlar başka geliştiricilerden alınmış örnek ürünler değil, geçmişte geliştirdiğim, bugün üzerinde çalıştığım veya geleceğe yönelik olarak tasarladığım kendi projelerimdir. Kullanılan üçüncü taraf kütüphaneler ve hazır arayüz şablonu ayrıca belirtilmiştir.

Site, bu çalışmaları bir ürün ve Ar-Ge vitrini olarak bir araya getirir. Hizmet fiyatları ve bazı istatistik serileri akademik gösterim amacıyla temsilidir. Sergilenen Agent sistemlerinin kendileri bu web sitesinin içinde çalıştırılmaz.

<img width="1897" height="916" alt="image (35)" src="https://github.com/user-attachments/assets/541c5d87-f586-4711-9041-c045f1a6f4f0" />


## Özellikler

| Ziyaretçi sitesi | Demo yönetim paneli |
| --- | --- |
| Responsive ana sayfa ve ortak navigasyon | Mantis tabanlı dashboard |
| 3 otomatik ve tıklanabilir hizmet slaytı | Hizmet, proje, birim ve duyuru CRUD işlemleri |
| Hizmet detayları, özellikler ve temsili fiyatlar | PDF, Word ve görsel ek seçimi ve doğrulaması |
| 12 proje, kategori/durum filtreleri ve detay galerileri | Ana sayfa, slider ve kurumsal içerik yönetimi |
| 3 kurumsal birim ve detay sayfaları | İletişim ve site ayarları |
| 6 duyuru, modal ve kronolojik arşiv | İstatistik serilerinin düzenlenmesi |
| Hakkımızda, Misyon-Vizyon, iletişim ve Google Harita | localStorage ile tarayıcıya özgü kayıt ve sıfırlama |
| Sayılarla Platform ve ApexCharts grafikleri | Ziyaretçi içeriği ile ortak veri modeli |

İletişim formu bir e-posta taslağı hazırlar; sunucudan otomatik e-posta göndermez. Yönetim paneli akademik bir demo olup gerçek kimlik doğrulama, sunucu veritabanı veya sunucuya dosya yükleme içermez. Ek dosya seçiminde dosya bilgileri ve uygun olduğunda geçici önizleme kullanılır. Bu yaklaşım dersin sunucu tarafı kodlama gerektirmeyen içerik yönetimi kapsamına uygundur.

## Portföy — 12 kişisel AI projesi

Projelerin geliştirme durumları birbirinden farklıdır: çalışan prototipler, geçmiş çalışmaların revizyonları, aktif geliştirmeler ve uzun vadeli araştırma hedefleri birlikte sunulur. Aşağıdaki depo bağlantıları 6 Aralık 2026 tarihinde GitHub üzerinden doğrulanmıştır.

**Private depolar:** Bu çalışmaların kaynak kodları henüz herkese açık değildir. README, teknik dokümantasyon, yayın hazırlığı ve gerekli özel veri/anahtar kontrolleri tamamlandıktan sonra uygun bölümlerinin public olarak yayımlanması planlanmaktadır. Bu plan mevcut erişim izni veya yayın garantisi anlamına gelmez.

| Proje | Amaç ve kapsam | Geliştirme durumu | GitHub |
| --- | --- | --- | --- |
| **C-LOPAI** | Uzmanlaşmış kişisel Agent'ların ortak bağlam, görev koordinasyonu ve raporlama üzerinden orkestrasyonu. | Geliştirilmiş prototip; geçmiş çalışma ve revizyon | [c-lopai](https://github.com/LOPIXdev/c-lopai) (private; public yayın planlanıyor) |
| **MINDER** | Doğal dilde hatırlatma, zamanlama ve deterministik bildirimler. | Geliştirilmiş prototip; geçmiş çalışma ve revizyon | [minder](https://github.com/LOPIXdev/minder) (private; public yayın planlanıyor) |
| **FORCER** | Akademik çalışma oturumları, süre takibi ve LLM destekli çalışma koçluğu. | V3 MVP; geliştirilmiş prototip | [forcer](https://github.com/LOPIXdev/forcer) (private; public yayın planlanıyor) |
| **SHAPER** | Doğal dil, alışkanlık takibi ve giyilebilir arayüzlerle yapılandırılmış günlük kayıtlar. | Geliştirilmiş hibrit prototip | [shaper](https://github.com/LOPIXdev/shaper) (private; public yayın planlanıyor) |
| **HEALER** | Kişisel notların, düşünce temalarının ve uzun dönem bağlamının düzenlenmesi. | Geliştirilmiş asistan prototipi | [healer](https://github.com/LOPIXdev/healer) (private; yalnızca yayıma uygun kodun public olması planlanıyor) |
| **PACE** | Notion ve kişisel bağlam üzerinden akademik planlama ve kariyer karar desteği. | İlk nesil bot geliştirildi; yeni nesil aktif tasarım | [pace](https://github.com/LOPIXdev/pace) · [paceG](https://github.com/LOPIXdev/paceG) (private; public yayın planlanıyor) |
| **DAYMOTE** | Günlük yaşam kayıtlarını ortak zaman çizelgesinde birleştiren AI destekli günlük. | Teknik çekirdek hazır; UX geliştirmesi | [daymote](https://github.com/LOPIXdev/daymote) (private; public yayın planlanıyor) |
| **VERA** | WhatsApp tabanlı AI ürün deneyimi, kişisel bağlam ve geçmiş mühendislik kararlarının retrospektifi. | Geçmiş proje/arşiv; yeni nesil çalışmalar ayrı | [vera](https://github.com/LOPIXdev/vera) · [veraG](https://github.com/LOPIXdev/veraG) (private; public yayın planlanıyor) |
| **ENGRAM** | Sesli İngilizce konuşmalarını Notion tabanlı kişiselleştirilmiş öğrenme döngüsüne dönüştürme. | Öğrenme akışı tasarlandı; entegrasyonlar geliştiriliyor | [engram](https://github.com/LOPIXdev/engram) (private; public yayın planlanıyor) |
| **LUMA** | Giyilebilir cihazlar ve akıllı gözlüklerle kişisel AI etkileşimi araştırması. | Gelecek Ar-Ge projesi; Bluetooth ses ön denemesi | [luma](https://github.com/LOPIXdev/luma) (private; public yayın planlanıyor) |
| **FIXER** | Doğal dilde web takip istekleri, kontrollü görev taslakları ve salt okunur kaynak kontrolleri. | Geliştirilmiş otomasyon prototipi | [fixer](https://github.com/LOPIXdev/fixer) (private; public yayın planlanıyor) |
| **BTWIN.0** | Yaklaşık 15 yıllık dijital ayak izini yerel AI ve güvenli arşivleme ile gelecekteki kişisel AI/dijital ikiz araştırmalarına hazırlama. | Uzun vadeli Ar-Ge; veri toplama sürüyor (geliştirici beyanına göre 50 GB+) | [btwin.0-DigitalClone-forFuture](https://github.com/LOPIXdev/btwin.0-DigitalClone-forFuture) (private; uygun araştırma kodunun public olması planlanıyor) |

Hizmet kategorileri: **AI Agent ve LLM Sistemleri (6)**, **AI Destekli Yazılımlar (4)**, **Otomasyon ve Veri İşleme (2)**. Sayılar ortak içerik modelinden hesaplanır.

<img width="1897" height="926" alt="image (32)" src="https://github.com/user-attachments/assets/3abb3076-4e04-4dff-af33-91a4edc58498" />


## Teknoloji ve mimari

- **Arayüz:** Mantis Free Bootstrap Admin Template, Bootstrap 5, HTML5, SCSS/CSS, Feather Icons.
- **İş mantığı:** Vanilla JavaScript (ES Modules), ortak içerik modeli, şema doğrulaması ve localStorage.
- **Grafikler:** ApexCharts ve erişilebilir veri tabloları.
- **Derleme:** Node.js, npm, Gulp, Sass ve yerel geliştirmede BrowserSync.
- **Sürüm kontrolü:** Git, GitHub, `main` dalı.
- **Yayın:** Cloudflare Pages, GitHub bağlantılı otomatik deployment ve özel domain üzerinden HTTPS.

<img width="1900" height="923" alt="image (34)" src="https://github.com/user-attachments/assets/a183f755-6cae-49df-b8bc-6c26e1222036" />


```text
src/
  html/                          # HTML sayfaları ve ortak partial bileşenleri
  assets/
    js/tbl303/                   # İçerik modeli, veri deposu, render ve admin işlemleri
    scss/                        # Tema, responsive stil ve bileşenler
    images/tbl303/portfolio/     # Yayına seçilen proje medyaları ve marka varlıkları
dist/                            # Gulp tarafından üretilen statik yayın çıktısı
docs/                            # Mimari, geliştirme, araştırma ve denetim notları
tests/                           # Node tabanlı içerik ve build testleri
```

`demo-content.mjs` başlangıç içeriğini, `content-schema.mjs` veri kurallarını, `content-store.mjs` tarayıcı içi kayıt ve sürüm geçişlerini, `render.mjs` ise ziyaretçi görünümünü yönetir. Kaynak değişiklikleri `src/` altında yapılır; `dist/` yeniden üretilir.

## Yerel kurulum

Git, Node.js ve npm gereklidir. Geliştirme ortamı Node.js v26.13.1 ve npm 11.20.0 ile doğrulanmıştır. Depo private olduğu sürece klonlama için yetkili GitHub hesabı gerekir.

```bash
git clone https://github.com/LOPIXdev/TBL303-uni-project.git
cd TBL303-uni-project
npm ci
npm start
```

Terminalde BrowserSync tarafından belirtilen yerel adresi açın (genellikle `http://localhost:3000/`). Yönetim paneli aynı adresin `/admin/` yolundadır.

Üretim derlemesi ve testler için önce geliştirme sunucusunu durdurun:

```bash
npm run build-prod
node --test tests/content.test.mjs tests/build.test.mjs
npm audit --omit=dev
git diff --check
```

Admin panelinde yapılan değişiklikler yalnızca aynı tarayıcı ve origin için saklanır. Tüm ziyaretçilere kalıcı içerik güncellemesi yapmak için kaynak seed dosyası ve ilgili medya düzenlenerek yeniden derleme ve deployment yapılmalıdır. Yönetimdeki **Varsayılan içeriği geri yükle** işlemi onaylandıktan sonra tarayıcıdaki yerel değişiklikleri siler.

## Geliştirme planı ve sürüm geçmişi

Proje dört fazda ve 14 ana geliştirme adımında yürütülmüştür. Başlangıç şablon commit'i ve ara düzeltmeler ayrıca gösterilir. Aşağıdaki commit bağlantıları GitHub `main` geçmişinden doğrulanmıştır; tarihler Türkiye saatiyle gün bazında verilmiştir.

| Adım | Sürüm | Geliştirme / teslim çıktısı | Tarih | Commit |
| --- | --- | --- | --- | --- |
| Başlangıç | v0.0.1 | Mantis Free kaynak dosyaları | 24.11.2026 | [32d153e](https://github.com/LOPIXdev/TBL303-uni-project/commit/32d153ee56d3d5d4f8ad227960b2a60ddab7f2f4) |
| 01 | v0.0.2 | Çalışma ortamı ve build doğrulaması | 24.11.2026 | [1346780](https://github.com/LOPIXdev/TBL303-uni-project/commit/1346780ff11c303790555a2743d6be7a894bb920) |
| 02 | v0.0.3 | Ortak veri modeli ve proje mimarisi | 24.11.2026 | [ac236f6](https://github.com/LOPIXdev/TBL303-uni-project/commit/ac236f650f438ce28f29a161ab669733f61e372b) |
| 03 | v0.1.0 | Tasarım sistemi ve responsive sayfa iskeleti | 24.11.2026 | [d41811b](https://github.com/LOPIXdev/TBL303-uni-project/commit/d41811b9a008776ac59a836f3c994de3cbc148ab) |
| 04 | v0.2.0 | Hizmet ve proje katalogları, detay sayfaları | 24.11.2026 | [62c1f0d](https://github.com/LOPIXdev/TBL303-uni-project/commit/62c1f0deb01b166206ee1ef35dc66ad3ad6c9c48) |
| 05 | v0.3.0 | Ana sayfa ve otomatik hizmet slider'ı | 24.11.2026 | [3f213e1](https://github.com/LOPIXdev/TBL303-uni-project/commit/3f213e1f898760ae814de2b6111e01c6a350e760) |
| 06 | v0.4.0 | Duyuru modalları ve kronolojik arşiv | 24.11.2026 | [3a25a10](https://github.com/LOPIXdev/TBL303-uni-project/commit/3a25a10d04d4d1adfea59fb9a2ebde958d59247c) |
| 07 | v0.5.0 | Kurumsal sayfalar ve iletişim altyapısı | 24.11.2026 | [4ce557c](https://github.com/LOPIXdev/TBL303-uni-project/commit/4ce557c4e4c457a8d43019ade50f977c1cf480b0) |
| 08 | v0.6.0 | Yönetim paneli ve dashboard | 26.11.2026 | [4e43a63](https://github.com/LOPIXdev/TBL303-uni-project/commit/4e43a63cd179635d762f2f6e2097ae7635ed7630) |
| 09 | v0.6.1 | Hizmet, proje ve birim yönetim ekranları | 26.11.2026 | [36d811d](https://github.com/LOPIXdev/TBL303-uni-project/commit/36d811d89fc4b2892efdd0abc85bb11231daf893) |
| 10 | v0.6.2 | Duyuru ekleri ve kurumsal içerik yönetimi | 26.11.2026 | [2ce6383](https://github.com/LOPIXdev/TBL303-uni-project/commit/2ce63833bdd7826636d32ad5c4d5e1d57fb5a261) |
| 11 | v0.7.0 | Sayılarla Platform ve ApexCharts entegrasyonu | 26.11.2026 | [3a8df29](https://github.com/LOPIXdev/TBL303-uni-project/commit/3a8df2924e12d3195a497d7924d1402ea2878c8a) |
| 12 | v0.8.0 | 12 kişisel proje, medya ve kurumsal kimlik entegrasyonu | 05.12.2026 | [80d8e5d](https://github.com/LOPIXdev/TBL303-uni-project/commit/80d8e5d7613b600e96cd5b4acff1babe4d3b4351) |
| 13 | v0.9.x | Teknik denetim, güvenlik, manuel kod ve görsel iyileştirmeleri | 05.12.2026 | [abe6916](https://github.com/LOPIXdev/TBL303-uni-project/commit/abe6916ecdddcb53d637f50f4b1b1c086f19beef) |
| 14 | v1.0.0 | Canlı yayın, nihai README ve akademik sürüm hazırlığı | 06.12.2026 | [Sürüm geçmişi](https://github.com/LOPIXdev/TBL303-uni-project/commits/main/) — final commit/tag henüz doğrulanmadı |

Fazlar: **1 — Temel mimari (01–03)**, **2 — Ziyaretçi sitesi (04–07)**, **3 — Yönetim ve istatistik (08–11)**, **4 — Portföy entegrasyonu, final denetim ve yayın (12–14)**. Her ana geliştirme aşaması sonrasında build/test ve manuel kontroller üzerinden ilerlenmiştir.

## Yayın ve doğrulama

Canlı adres: **https://projects.lopix.dev/live/tbl303/**. Cloudflare Pages projesi `lopix-projects`, GitHub `main` dalına bağlıdır. Build sırasında takip edilen `dist/` içeriği `publish/live/tbl303/` altına kopyalanır; `publish/` yayın köküdür. Ana subdomain ileride diğer projeler için genel vitrin olarak kullanılacaktır. `projects.lopix.dev` özel domaini ve SSL etkinleştirilmiştir. 6 Aralık 2026 tarihinde ana sayfa ve admin dashboard geliştiricinin tarayıcısında açılmıştır.

v0.9.0 denetim raporunda 27 Node testi, üretim derlemesi, 218 yerel kaynak/bağlantı kontrolü ve dört ekran genişliğinde Chrome doğrulamaları başarılı olarak raporlanmıştır. O aşamada `npm audit --omit=dev` sonucu 0, geliştirme araçları dahil tam denetimde 47 bulgu olarak kaydedilmiştir. Bunlar ilgili denetim aşamasına aittir; sonraki manuel değişikliklerin ve nihai canlı çıktının tüm testlerinin yeniden geçtiği iddiası değildir.

Son sürüm öncesi kontrol: `abe6916` commit'inde BTWIN.0 animasyon GIF'i seed tarafından referans ediliyor ancak dosyanın kendisi kaynak ve derlenmiş repo ağacında bulunmuyor. Orijinal animasyon eklenecekse dosya ve build doğrulanmalı; aksi halde geçersiz referans kaldırılmalı ve ilgili test gerçeğe uygun düzenlenmelidir. Yayınlanacak görseller ve medya, kişisel/üçüncü taraf verileri ve erişim bilgileri açısından geliştirici tarafından son kez gözden geçirilmelidir.

## Dokümantasyon

- [Mimari](docs/architecture.md)
- [Yerel geliştirme](docs/development.md)
- [Sektör araştırması — LangGraph ve n8n](docs/sector-research.md)
- [v0.9.0 denetim raporu](docs/final-audit.md) — manuel son düzenlemelerden önceki denetim kaydı.
- Faz devir notları: [Faz 1](docs/handoff/phase-01.md) · [Faz 2](docs/handoff/phase-02.md) · [Faz 3](docs/handoff/phase-03.md)

## Şablon, lisans ve iletişim

Temel şablon: [Mantis Free Bootstrap Admin Template](https://github.com/codedthemes/mantis-free-bootstrap-admin-template) — CodedThemes. Şablonun MIT lisansı ve atıfları korunmuştur: [LICENSE](LICENSE). Üçüncü taraf bileşenlerin kendi lisansları geçerlidir. Portföyde tanıtılan bağımsız projeler, kişisel veriler ve medya bu README ile otomatik olarak açık kaynak lisansına alınmış sayılmaz.

**Bilal Berk Saçtı** · [GitHub](https://github.com/LOPIXdev) · [LinkedIn](https://www.linkedin.com/in/berksacti/) · [lopix.dev](https://lopix.dev) · [E-posta](mailto:bberksacti@gmail.com)

---
*2026–2027 Güz Dönemi TBL303 Web Tasarımı akademik projesi. Gerçek bir ticari hizmet sözleşmesi veya sunucu tabanlı yönetim sistemi değildir.*
