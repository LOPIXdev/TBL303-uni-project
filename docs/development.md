# TBL303 v0.0.2 yerel geliştirme

Windows üzerinde Node.js `v26.13.1`, npm `11.20.0` ve Git `2.55.0.windows.5` ile doğrulandı.

Güncel proje girişleri `/index.html` ve `/admin/index.html`. Faz 1 devir notu için [phase-01.md](handoff/phase-01.md) dosyasına bakın. Aşağıdaki şablon bulguları v0.0.2 doğrulamasına aittir.

```powershell
npm ci
npm start
```

BrowserSync hazır olduğunda [landing](http://localhost:3000/) ve [dashboard](http://localhost:3000/dashboard/index.html) açılır. Port doluysa terminalde yazan `Local` adresini kullanın. Sunucuyu `Ctrl+C` ile durdurabilirsiniz.

Üretim derlemesi için geliştirme sunucusunu durdurup `npm run build-prod` çalıştırın. İki komut da aynı `dist/` dizinine yazar.

## Kaynak ve derleme çıktısı

- `src/html/` dosyalarındaki `@@include` ifadeleri dosyaya göre çözülür. Gulp, ortaya çıkan HTML’yi aynı göreli yolla `dist/` altına yazar.
- Gulp, `src/assets/scss/*.scss` girişlerini Bootstrap SCSS ile birleştirip `dist/assets/css/` altına kaynak haritalarıyla derler. Diğer `src/assets/` dosyalarını ve `node_modules/` içindeki seçili paketlerin CSS ve JS dosyalarını `dist/assets/` altına kopyalar. Mevcut `imgmin` görevi `src/assets/img/` yolunu tarar. Şablon görselleri `src/assets/images/` altında bulunur ve genel kopyalama göreviyle taşınır.
- `src/` ve üretilen `dist/` Git’te takip edilir. Düzenlemeleri `src/` altında yapın. `node_modules/`, `.npm/`, `.cache/` ve `*.log` zaten yok sayılır.
- Kurulumda `package-lock.json` kullanılır. npm `11.20.0` kurulum sırasında şablonun `yarn.lock` dosyasını da yeniden yazabildiğinden Git farkını kontrol edin.

## Doğrulama notları

- Geliştirme sunucusunda iki sayfa tarayıcıda açıldı. Üretim çıktısında da iki sayfa HTTP 200 döndürdü. Şablondaki `assets/css/plugins/animate.min.css` ve `assets/images/mega-menu/back.svg` referansları HTTP 404 döndürüyor.
- Üretim landing sayfası BrowserSync istemcisini istiyor. Statik sunucuda bu istek HTTP 404 döndürüyor. Landing ve dashboard, Google Fonts ile `fomo.codedthemes.com` üzerindeki şablon pikseline istek içeriyor.
- `.github/workflows/main.yml`, `stage*` dallarına yapılan push’larda çalışır. `.github/workflows/prod.yml`, `master` dalına birleştirilen PR kapandığında çalışır. Her ikisi de `SERVER_SSH_KEY` yapılandırıldığında takip edilen `dist/` içeriğini üçüncü taraf sunucuya SSH ile gönderir. Normal `main` push’u bu iki iş akışını tetiklemez.

## Açık takip · v0.2.0

- Önceki npm güvenlik bulgularının incelenmesi.
- Orijinal Mantis deployment workflow’larının proje yayın planına göre değerlendirilmesi.
- Sektör ve rakip araştırması notunun tamamlanması.
