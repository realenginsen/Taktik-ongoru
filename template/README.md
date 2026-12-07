# Taktik Öngörü — maç önizleme video şablonu

Dikey (1080x1920, 30 fps) Instagram Reels videosu üretir: 3B taktik simülasyon, yayın tarzı grafikler, özgün müzik + efektler.

## Kurulum (yeni ortamda)
```
npm i @fontsource/bebas-neue @fontsource/inter @fontsource/barlow-condensed
pip install playwright numpy scipy --break-system-packages   # playwright zaten varsa atla
# Chromium: /usr/bin/google-chrome kullanılıyor; yoksa: python -m playwright install chromium  ve render.py'de executable_path'i kaldır
```

## Maç başına iş akışı (seslendirmeli kurgu — VARSAYILAN)
Seslendirme sahneleri yönetir: önce anlatım üretilir, sahne süreleri anlatıma göre ayarlanır, altyazı kelime kelime yanar.
1. `matches/<kod>.js` dosyasını oluştur (örnekler: `ts_cor.js` = seslendirmeli tam örnek, `ars_bvb.js`, `rma_psv.js`). Şema aşağıda.
   Dosyanın sonuna `M.hook` ve `M.vo` ekle (bkz. "Seslendirme ve kanca").
2. Seslendirme: `MATCH=<kod> python3 voice.py gen` → `vo_<kod>/*.wav` + `vo_<kod>.js` (sahne süreleri + kelime zamanları).
   Ses `../voice/config.json` ("clone" = `../voice/ref.wav` hesap sahibinin sesi). Bulut CPU'da ~20 cümle ≈ 20–30 dk sürer; arka planda başlat, bu sırada önizleme kontrolüne geç.
   Gereken paketler: `pip install omnivoice faster-whisper --break-system-packages` (torch PyPI'dan gelir; download.pytorch.org kapalı).
   Çıkış kodu 2 = anlatım kapalı/model erişilemedi → `vo_<kod>.js` yok, video eski (altyazısız, sabit süreli) kurguyla çıkar.
3. Önizleme kareleri: `MATCH=<kod> python3 render.py preview intro:2.5 context:4 lineups:4 cards:4 s1:3 s2:3 pred:5 pred:<son-1.5>`
   → `prev_<kod>/` altındaki kareleri MUTLAKA açıp bak (çakışan etiket, kadraj dışı oyuncu, okunmayan metin, altyazının grafiğe binmesi).
   Altyazı `vo_<kod>.js` varken görünür; anlatım bitmeden önizleme yapılırsa altyazısız görünür, sorun değil.
4. Tam render (vo_<kod>.js hazır olduktan SONRA): `MATCH=<kod> python3 render.py full` → `out_<kod>/*.mp4` + `audio_events_<kod>.json`
5. Ses: `MATCH=<kod> python3 audio.py` → `audio_<kod>.wav` (özgün müzik + efekt), sonra `MATCH=<kod> python3 voice.py mix` → `audio_<kod>_vo.wav`
6. Birleştir (anlatım varsa audio_<kod>_vo.wav):
```
(for s in intro context lineups cards s1 s2 ... pred; do echo "file 'out_<kod>/$s.mp4'"; done) > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4
ffmpeg -i joined.mp4 -i audio_<kod>_vo.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
```

## Seslendirme ve kanca (M.hook, M.vo)
- `M.hook = { top, sub }`: videonun İLK karesinde görünen büyük kanca. `top` ≤ 18 karakter, merak uyandıran soru/iddia
  (ör. 'SERİ 9 OLUR MU?', 'SAVİĆ'SİZ SAVUNMA DAYANIR MI?'), `sub` maçın kısa bağlamı. Her maçta o maçın hikâyesinden yazılır.
- `M.vo = { intro, context, lineups, cards, s1, s2, .., pred }` — her sahne için konuşma dilinde, kısa cümleler, enerjik spiker tonu.
  - intro: kancayı seslendir (1–2 cümle, ≤ 12 kelime). İlk 2 saniyede soru ya da iddia; "merhaba", "bugün" ile başlama.
  - context/lineups/cards: en çarpıcı 1–2 rakam/bilgi (her biri ≤ 22 kelime). Ekrandaki her şeyi okuma.
  - s1..: senaryoyu oyuncu isimleriyle anlat, ekrandaki harekete paralel (≤ 22 kelime).
  - pred: ana skor + alternatif + "Sen ne diyorsun? Skorunu yorumlara yaz!" ile bitir (≤ 26 kelime). Bahis tavsiyesi yok.
  - Toplam hedef 45–60 sn. Sahne süresi anlatıma göre uzar/kısalır.
  - Yazım: ekranda görünen{okunan}. Rakamlar ve yabancı isimler için okunuş ver: "2-0{iki sıfır}", "8'de{sekizde}",
    "Savić{Saviç}", "Onuachu{Onuaçu}", "Reis'le{Raysla}". Süslü parantez tek kelimeye yapışık yazılır, içinde nokta olmaz.
- Kurgu: ilk kare doğrudan kanca + takımlar (siyah açılış yok), sahne geçişleri 0.3 sn, üstte ilerleme çubuğu,
  altta kelime kelime yanan altyazı (alt açıklama metni anlatım varken gizlenir; 11'ler ekranında şüpheli pozisyon notu küçük yazıyla kalır),
  final son 2.8 sn'de "SENİN SKORUN? YORUMA YAZ" kartı.

## Instagram kapak görseli
`create_video_post` çağrısında `thumb_offset: 2500` (ms) ver: kapak, kanca + maç adının tam göründüğü intro karesi olur.

## Koordinatlar
Saha normalize: x 0..1 (soldan sağa), y 0..1 (0 = üst kale, 1 = alt kale). Ev sahibi ('h') ALTTA, yukarı (y→0) hücum eder.
Deplasman ('a') ÜSTTE. Deplasmanın sağ beki/sağ kanadı ekranda SOLDA durur.

## matches/<kod>.js şeması
- `theme.acc` / `theme.danger`: iki takımın renkleriyle ÇAKIŞMAYAN vurgu ve tehlike renkleri.
- `theme.h` / `theme.a`: code, name, col, colD, ink, textCol, stripe, tok[3], tokRim, tagBar, run, trail, intro[2], introText, card[2], glow, shirt, shirtD, trim, numCol, numStroke, (sleeves), (stripes)
- `intro`: hSmall, hBig, aSmall, aBig, strip, date (TSİ), venue
- `players`: id → [GÖRÜNEN AD, 'h'|'a']
- `context`: rows[{label,h,a,hw,aw,suffix}], chips[4 × {side,title,body}], footer, caption
- `lineup`: formH, formA, kickoff{id:[x,y]}, caption (şüpheli pozisyonları yaz)
- `cards`: 4 × {name, side, role, line, fig:{shirtName,num,skin,skinD,hair,hairL,hairCover,(curly),(bun)}} — oyuncu ARKADAN, yüz yok. Numaraları UEFA kadro listesinden doğrula.
- `scen`: 2–4 senaryo. Her biri: base{id:[x,y]}, moves[[t0,t1,id,[x,y]]] (aynı oyuncunun hareketleri zamanda çakışmamalı),
  ball[[t, id | [x,y], ({h:yükseklik})]], runs[[id,t0,t1,'run'|'drib']], hls[[t0,t1,id]],
  zones[[t0,t1,[x,y,'acc'|'danger'],rx,ry,(etiket)]], lines[[t0,t1,[savunmacı id'leri],etiket]] (savunma çizgisi),
  flashes[[t,t_end,METİN,'acc'|'danger',ALT METİN]], cam[[t,{x,y,dist,el,yaw}]], kicker, title, cap, (dur), (goldAfter)
- `pred`: probs[{label,v,side}] + probLabel (Opta vb. varsa) YA DA consensusLabel + consensus; main/alt {tag,score,text}; breakLabel; breakMin (sayı ya da null)

## Analiz kuralları (kalıp senaryo YOK)
- Kadro: her takımın KENDİ ülke basını (İng: BBC/Sky/Sports Mole; İsp: Marca/AS; İta: Gazzetta/Corriere dello Sport/Sky Italia;
  Alm: kicker/Ruhr Nachrichten; Fra: L'Équipe; Hol: VI/ED/Voetbalzone; Tür: Fanatik/A Spor/Fotomaç) + basın toplantısı + sakat/cezalı listesi.
  En az 3 kaynak, pozisyon bazında çoğunluk; şüpheli pozisyonlar videoda yazılır.
- Senaryolar maçın hikâyesinden çıkar: son maçlarda nasıl gol atıp yedikleri, güçlü/zayıf yönler, eksiklerin yarattığı boşluk,
  kilit eşleşmeler, duran top, pres/savunma çizgisi. Her senaryo FARKLI tipte olmalı; sayı 2–4 arası maça göre değişir.
- Alternatif skor da o maçın verisine dayanır (ör. "PSV erken gol bulursa"); her maçta aynı "blok dayanırsa" kurgusu kullanılmaz.
- Rakamlar sadece kaynaklı. Bahis tavsiyesi yok.
