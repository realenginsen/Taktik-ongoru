# Animasyon motoru (v7, absürt komedi) — ilk deneme: Carlos Kaiser
- Ses: OmniVoice klonu (`voice/ref.wav` + `ref.txt`), `carlos-kaiser/gen.py` (cümle başına) / `genc.py` (parça başına, `chunks.json`). CPU'da her çağrı ~4–5 dk sürer, metni 5–6 parçaya böl. `speed` parametresi var (generate(..., speed=0.85)).
- Kesim: `asr.py` (faster-whisper small, kelime zamanları) → `build.py` cümle sınırlarını kelime eşleşmesiyle bulur, komik duraklamaları ekler, SFX + sentez müziği üretir, `tl.json` + `mix.wav` yazar.
- Görüntü: `index.html` (canvas, sahne fonksiyonları S.<seg>), `node render.js preview|full tl.json <çıktı>`. Font: `npm i @fontsource/bangers @fontsource/baloo-2`.
- Birleştir: `ffmpeg -i video.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -shortest out.mp4`
