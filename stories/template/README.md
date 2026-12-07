# Story şablonları (DemiralpGoals "Bugün TV'de")
- esnaf_lokantasi_ornek.html / .jpg: onaylanmış örnek (25 Kasım 2026). Stil, ton ve yerleşim referansı.
- HTML, fontları `node_modules/@fontsource/...` göreli yolundan yükler: şablonu kopyaladığın klasörde
  `npm i @fontsource/bebas-neue @fontsource/inter @fontsource/caveat @fontsource/playfair-display` çalıştır.
- Render: `python3 render.py /abs/yol/story.html /abs/yol/story.png` (1080x1920), sonra Pillow ile kalite 90 JPEG.
- Üst ve alt ~200 px dekor; kritik bilgi 205–1715 px arasında kalır. Taşma kontrolü: `.wrap` scrollHeight <= clientHeight.

## Müzikli story (30.11.2026'dan itibaren)
- Müzik havuzu: `stories/music/` (7 parça) + `stories/music/music.json` (karakter ve uygun gün notları).
- HAVA MÜZİĞİ (7.12.2026, öncelikli): music.json → `hava_ozel`. Öncelik: firtina → firtina_28439.mp3 > rüzgâr ≥ 40 km/sa (data-wind=1) → buyuk-gece_18773.mp3 > gunes/parcali → gunesli_22975.mp3, bulut → kapali-hava_99439.mp3, yagmur → sakin-akis_31319.mp3, sis → esnaf-groove_19111.mp3. Rotasyondan bağımsız; rotasyon yalnızca rüzgârsız kar günlerinde (ve hava doğrulanamazsa) işler. sakin-akis, buyuk-gece ve esnaf-groove hava yüzünden çalarsa o hafta rotasyonda çalmış sayılır.
- Kural: her ISO haftası (Pzt–Paz) 7 parçanın her biri tam 1 kez çalar; her gün o hafta çalmamışlar arasından günün havasına en uygun olan seçilir. Seçim `stories/state.json` → `music_log` ([{"date","week","file","neden"}]).
- Video: `stories/template/make_video.sh <jpg> <mp3> <mp4>` (1080x1920, H.264+AAC, ≤20 sn, ses yumuşak giriş/çıkış). Çıktı `stories/YYYY-MM-DD_08.mp4`.
- Paylaşım: `create_story` → `{"video_url": ...}`. Video başarısız olursa aynı gün JPEG ile `image_url` olarak paylaş.

## Hava durumu katmanı (8.12.2026'dan itibaren)
- Büyükçekmece'nin o günkü havası story'ye animasyonlu efekt olarak eklenir: `stories/template/weather.js`.
- Story HTML'inde `</body>` öncesine:
  `<script src="../template/weather.js" data-weather="kar" data-temp="0°C" data-label="KARLI" data-wind="0"></script>`
- `data-weather`: `gunes` (güneş gözlüklü güneş) · `parcali` (güneş + bulut) · `bulut` (kapalı, somurtan bulut) ·
  `yagmur` (yağmur + dönen şemsiye) · `firtina` (yağmur + şimşek flaşı + ters dönen şemsiye) ·
  `kar` (kar taneleri + örtüde kar birikintisi + kardan adam) · `sis` (kayan sis bantları).
  `data-wind="1"`: rüzgâr ≥ 40 km/sa ise örtülerde uçuşan peçeteler. Üstte "BÜYÜKÇEKMECE · sıcaklık · etiket" rozeti çıkar.
- Efektler yalnızca dekor/kenar alanlarını işgal eder (maskot alt örtüde, rozet üst örtü altında); menü metni okunur kalır.
- Video: `python3 stories/template/make_weather_video.py <html> <mp3> <mp4> --jpg <jpg>`
  (8 sn kusursuz döngü, 25 fps, ≤20 sn, H.264+AAC; `--jpg` yedek/statik görseli de üretir). `make_video.sh` yalnızca efektsiz yedek.
