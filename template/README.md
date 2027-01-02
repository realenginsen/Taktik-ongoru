# Taktik Öngörü — maç önizleme video şablonu

Dikey (1080x1920, 30 fps) Instagram Reels videosu üretir: 3B taktik simülasyon, yayın tarzı grafikler, özgün müzik + efektler.

## ★ v3 + SESLENDİRME + ARMA — GÜNCEL VARSAYILAN KURGU (8 Ara 2026)
Bu bölüm aşağıdaki eski (engine.js tek başına) akışın önüne geçer. Onaylı v3 örnekler: `matches/bar_mci.js`, `matches/aek_gs.js`;
seslendirme + arma ile tam örnek: `matches/ars_rma.js`. Motor: `index3.html` (engine.js + engine3.js), ses: `audio3.py` + `voice.py`.

### Akış
1. `matches/<kod>.js`: klasik alanlar (theme, intro, players, lineup, scen, pred, cards — düello figürleri için) + `M.reel` + her senaryoya
   `Object.assign(M.scen[i], { side, kicker2, head, result, freeze })` + `M.vo` (v3 sahne adlarıyla). Şema aşağıda ("M.reel şeması").
2. Seslendirme (render'dan ÖNCE, arka planda): `MATCH=<kod> nohup python3 voice.py gen > vo.log 2>&1 &`
   32 adım + Whisper kalite kontrolü (uzayan/yutulan kelime, yanlış okunan cümle tekrar üretilir). ~13 cümle ≈ 40–70 dk sürer.
   Çıkış kodu 2 = anlatım üretilemedi → video anlatımsız çıkar (altyazı da çıkmaz), bitiş mesajında belirt.
   Bu sırada önizlemeyle uğraş; `vo_<kod>.js` oluşmadan TAM RENDER ALMA (sahne süreleri anlatıma göre uzar).
3. Önizleme: `PAGE=index3.html MATCH=<kod> python3 render.py preview cover:2.5 hook:1.5 hook:5 table:4 stat1:2 shape:5.5 s1:3 s2:3 s3:3 duel:3 verdict:6 cta:2`
   Kareleri AÇIP BAK: kilit oyuncu/çizim kadraj dışında mı, el yazısı etiketler üst üste mi, hook şeridi (y≈1310) aksiyonu kapatıyor mu,
   altyazı (y≈1520) bir şeye biniyor mu. Kamera `cam` hedefini (x,y,dist) ve etiket `lx/ly` değerlerini düzelt.
4. Tam render: `PAGE=index3.html MATCH=<kod> python3 render.py full`
5. Ses: `MATCH=<kod> python3 audio3.py` (124 BPM özgün müzik + efekt) → `MATCH=<kod> python3 voice.py mix` → `audio_<kod>_vo.wav`
6. Birleştir (sahne sırası audio_events'ten):
```
python3 -c "import json;[print(f\"file 'out_<kod>/{d['name']}.mp4'\") for d in json.load(open('audio_events_<kod>.json'))['drops']]" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4
ffmpeg -i joined.mp4 -i audio_<kod>_vo.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4
```
   Kurulum: `npm i` (package.json: barlow-condensed, inter, bebas-neue, caveat-brush — el yazısı etiketler için caveat-brush ŞART),
   `pip install omnivoice faster-whisper --break-system-packages` (torch PyPI'dan gelir; download.pytorch.org kapalı).

### Armalar
- `template/logos/<kod>.png` (şeffaf PNG, hesap sahibinin gönderdiği resmî armalar). Kodlar `logos/README.md`'de.
- Maç dosyasında `theme.h.logo: 'ars'`, `theme.a.logo: 'rma'`, turnuva için `M.compLogo: 'lig_ucl'`.
- Arma dosyası yoksa motor otomatik olarak eski renk/kısaltma rozetine döner (hata vermez). Arma ÇİZME, internetten indirme;
  yalnızca logos/ klasöründekiler kullanılır. Eksik armayı bitiş mesajında yaz.
- Armalar: kapak (VS'nin iki yanında), üst maç etiketi, hook şeridi, puan tablosu satırı, rakam kartı, skor tahmini, yorum çağrısı.

### Seslendirme kuralları (M.vo, v3 sahne adları)
- Anahtarlar: `cover, hook, table, stat1, stat2, .., shape, s1, s2, .., duel, verdict, cta` (olmayan sahneyi yazma).
- Her sahne 1–2 kısa cümle, konuşma dili, enerjik; ekrandaki metni aynen okuma, en çarpıcı bilgiyi söyle. cover ≤ 9 kelime, hook ≤ 16,
  stat ≤ 12, senaryo ≤ 22, verdict ≤ 26, cta: "Sen ne diyorsun? Skorunu yorumlara yaz!". Toplam video en fazla 60 sn (hesap sahibi, 02.01.2027).
- Yazım: ekranda görünen{okunan}: "2-1{iki bir}", "Tzolis{Tsolis}". Yabancı isimlerin okunuşu `../voice/lexicon.json`'da (yeni isim gerekirse ekle).
  Rakamları mümkünse yazıyla yaz ("on beş puan").
- "gol" kelimesi açık/ince L ile okunmalı (hesap sahibinin uyarısı). Referans kayıtta doğru söyleniyor; kalite kontrolü bozuk cümleyi yeniden üretir.
- Ses referansları `../voice/config.json` → `refs` (enerjik, merak, analiz, gerilim, heyecan, tahmin, kapanis ...). Sahne→duygu eşlemesi voice.py MOOD_DEFAULT;
  maça özel değiştirmek için `M.voMood = { s2: 'heyecan' }`.

### v3 ekleri (11.12.2026, hesap sahibinin istekleri)
- Açılış (hook) sahnesi varsayılan KAPALI: senaryoyu tekrar ettiği için kaldırıldı. Açmak için `RL.hook.keep = true`.
- Maç içi yerleşim: `RL.shape.inGame = { at, kicker, head, camY, dist, el, pos: {pid:[x,y]}, bands: [[[pid..], renk, etiket]], measure: { a:[pid..], h:[pid..], x, lab:'SAVUNMALAR ARASI {m} M', lx, ly }, draw: [...] }`.
  Kadrolar verildikten sonra aynı sahada oyuncular o maçta ağırlıklı oynayacakları yerlere kayar, kamera eğilir; iki savunma çizgisi arası otomatik ölçülür.
  Her maç farklıdır (geniş alanda oynanan maç / tek kale). Anlatımda (M.vo.shape) önce kadro, sonra maç içi yerleşim anlatılır.
- Blok kayması: senaryolarda `bands: [[t0, t1, [pid..], 'acc'|'danger'|'w', etiket]]` takım hatlarını oyuncularla birlikte kayan şerit olarak çizer.
- Gol canlandırma yapma; varyasyonlar mekanizma gösterir. `result` için "GOL" yerine durumu anlatan ifade (BOŞ KANAT, BOŞ ADAM, TEHLİKE).
- Armalar: logos/ içinde Süper Lig 18 kulüp + lig_sl ve Avrupa büyükleri (rma, bar, atm, bay, ars, che, liv, mun, mci, int, mil, juv, bvb, psg); hesap sahibinin gönderdiği görsellerden kesildi.
- Örnek tam maç dosyası: matches/eyp_gs.js.

- TEMPO (hesap sahibi 11.12: "taktik anlatımı yavaşlat, 90 sn'ye kadar çık, ek süreyi saha içine ver"): `M.reel.speed: .55` (oyun ağır çekim), `teleSlow: 2.2` (çizimler yavaş), `shape.beats: 32`, her senaryoda `freeze.pad: 4–6` (anlatımdan sonra donmuş çizimi izleme payı, vuruş). Senaryo anlatımı 3–4 cümle: mekanizma → boşluk → kim kullanır. Taktik sahnelerde `VO_SPEED=0.94` ile üret. Toplam en fazla 60 sn (hesap sahibi, 02.01.2027; eski 80–90 sn hedefi geçersiz, eyp_gs.js 88 sn'lik eski örnek).

### Yeni klon referansları (2 Ocak 2027, hesap sahibi onayladı)
- `voice/config.json` artık `voice/demiralp_0102/` kayıtlarını kullanır (Demiralp'in 2 Ocak kaydı, Şükran Cd. 148 sn): default/analiz = akıcı taktik anlatım (9,7 sn),
  enerjik = kapak, tahmin = skor tahmini, kapanis = yorum çağrısı. Aşağıdaki 21.12 referansları (ref.wav, ref_enerjik.wav) yedek olarak duruyor.
- Yeni ses biraz hızlı ve akıcı: Konya–GS'de anlatım 45 sn tuttu; kalan süreyi `freeze.pad` ve `shape.beats` ile saha içine ver (toplam 58–60 sn).
- Bellek: `voice.py gen`'i `VO_BATCH=2` ile çalıştır (4'lük partide bulut makinede bellek yetmedi), render ile aynı anda çalıştırma.

### Ses ve altyazı güncellemesi (21.12.2026, hesap sahibinin isteği)
- Klon referansları hesap sahibinin 21.12'de gönderdiği iki yeni kayıt: `voice/ref.wav` = kayit_6 (Şükran Cd. 5) ilk 9 sn, akıcı anlatım (default);
  `voice/ref_enerjik.wav` = kayit_5 (Şükran Cd. 4) ilk 6,8 sn — cover/verdict/cta. Eski referanslar `voice/arsiv/`. Tam kayıtlar `voice/yeni/`.
- "Hecelemeden, akıcı anlat": anlatımı YAVAŞLATMA (VO_SPEED < 1 kullanma; atempo uzatması hecelenmiş gibi duyuluyor). Tempo yalnızca
  `M.reel.speed`, `teleSlow`, `freeze.pad`, `shape.beats` ile ayarlanır. Cümleleri kısa ve doğal tut.
- Altyazıda taktik dizilişler ve skorlar RAKAMLA görünür: M.vo içinde `3-5-2{üç beş iki}`, `4-3-3{dört üç üç}`, `2-1{iki bir}`, `42{kırk iki}` yaz
  (ekranda rakam, okunuşta yazı). "dört üç üç" gibi düz yazı KULLANMA.

### M.reel şeması (v3)
- `tag` (üst etiket), `handle`, `cover {top, sub}`
- `hook {scen, t0, freezeAt (vuruş katı, ör. 6*60/124), beats, every, lines[3] (son satır vurgu rengi), cam[[t,{x,y,dist,el,yaw}]], focus[pid], draw[]}`
- `table {kicker, head, slots | list[sıra no], rows[{pos, side, name, pts}], cut | cuts[{after, lab, c}], note}` (lig/ŞL puan durumu)
- `stats[{big, kick, line, src, side}]` (2–3 büyük rakam kartı, kaynaklı)
- `shape {kicker, head, missing[{pid, lab, lx, ly}], note}` (2B diziliş + eksikler; şüpheli pozisyonlar note'ta)
- `duel {kicker, head, beats, h{name, big, line, fig}, a{...}, src}` (isteğe bağlı)
- `verdictHead`, `altShort`
- Senaryo ekleri: `side, kicker2, head, result ('GOL' vb.), freeze {at (sim sn), lead, beats, focus[pid], note (kaynaklı), draw[]}`
- draw öğeleri: `{k:'zone', pts:[[x,y]x4]}`, `{k:'circle', a:pid|[x,y], r}`, `{k:'arrow', a, b, bend, dash}`; hepsi `c ('acc'|'danger'|'w'), at, d, lab, lx, ly`.

## ESKİ AKIŞ (v2, engine.js) — yalnızca referans\n\n## Kurulum (yeni ortamda)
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
