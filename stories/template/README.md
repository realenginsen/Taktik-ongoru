# Story şablonları (DemiralpGoals "Bugün TV'de")
- esnaf_lokantasi_ornek.html / .jpg: onaylanmış örnek (25 Kasım 2026). Stil, ton ve yerleşim referansı.
- HTML, fontları `node_modules/@fontsource/...` göreli yolundan yükler: şablonu kopyaladığın klasörde
  `npm i @fontsource/bebas-neue @fontsource/inter @fontsource/caveat @fontsource/playfair-display` çalıştır.
- Render: `python3 render.py /abs/yol/story.html /abs/yol/story.png` (1080x1920), sonra Pillow ile kalite 90 JPEG.
- Üst ve alt ~200 px dekor; kritik bilgi 205–1715 px arasında kalır. Taşma kontrolü: `.wrap` scrollHeight <= clientHeight.

## Müzikli story (30.11.2026'dan itibaren)
- Müzik havuzu: `stories/music/` (7 parça) + `stories/music/music.json` (karakter ve uygun gün notları).
- Kural: her ISO haftası (Pzt–Paz) 7 parçanın her biri tam 1 kez çalar; her gün o hafta çalmamışlar arasından günün havasına en uygun olan seçilir. Seçim `stories/state.json` → `music_log` ([{"date","week","file","neden"}]).
- Video: `stories/template/make_video.sh <jpg> <mp3> <mp4>` (1080x1920, H.264+AAC, ≤20 sn, ses yumuşak giriş/çıkış). Çıktı `stories/YYYY-MM-DD_08.mp4`.
- Paylaşım: `create_story` → `{"video_url": ...}`. Video başarısız olursa aynı gün JPEG ile `image_url` olarak paylaş.
