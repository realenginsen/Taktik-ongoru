# Alperen maç analizi — Instagram story şablonu

## >>> v3 (GÜNCEL, 07.12.2026'da kullanıcı onayladı) — aşağıdaki v2 kurallarından ÖNCE gelir <<<
- ZEMİN (31.12.2026 kullanıcı isteği: "siyah arka plandan çıkalım"): render_v3.py varsayılanı artık KREM zemin (`tema: "acik"`, koyu yazı, kırmızı vurgu). Eski siyah için mac.json'a `"tema": "koyu"` yazılır; kullanıcı istemedikçe yazma.
- Render: `python3 render_v3.py mac.json ../gorseller video.mp4` (önizleme: `... x.mp4 preview 2.5 8.5 16 24.5 32.5 37.5 41.5 46.5` → kareler `prev3/`, AÇ BAK, sonra `prev3/` klasörünü sil). Eski `render.py` (v2) yalnız yedek.
- mac.json şeması v2 ile AYNI (alanlar aşağıda). Onaylı v3 örnek: `../maclar/2026-12-06_hou-phx_analiz.json` → `../videos/ornek_v3_2026-12-06_hou-phx.mp4`.
- Tasarım: Barlow Condensed (başlık/rakam) + IBM Plex Mono (etiket/veri), `fonts/` içinde. İnce çizgi + 12 kolon grid, sahne numarası "02 / 07", üstte isim + skor ve sahne ilerleme çubuğu, altta @demiralpgoals + kaynak satırı, kırmızı şerit geçişleri, yavaş kamera itişi.
- KÖŞE FİGÜRÜ (kullanıcı isteği): Alperen topla, sağ alt köşede alt çizginin üstünde, video boyunca sürekli durur ve vuruşa göre hafifçe sektirir. Dosya `../gorseller/kesik/<kirmizi|siyah>_11_penetre.png` (arka planı rembg ile temizlenmiş). İç saha `jersey: "kirmizi"`; deplasmanda `"beyaz"` ya da `"siyah"` yazılabilir, figür deplasmanda siyah formayı kullanır. Sahne rozetleri (card/ft/final foto) v3'te ÇİZİLMEZ; yalnız play sahnesindeki iki küçük rozet kalır. `card_photo`, `ft_photo`, `final_photo` alanları yazılabilir ama kullanılmaz.
- Sağ alt köşe (x > ~800, y 1410–1606) figürün alanı: metin oraya taşmamalı. İçgörü satırları figüre çarpmayacak şekilde kendiliğinden küçülür; yine de önizlemede kontrol et.
- `zones` anahtarları: rim, paint, mid, left, top (üçlük orta), right, corner. `top` yeni: üçlük orta (17≤x≤33) şutları buraya yaz; deneme olan bölgeler tabloda satır olur.
- Şut sayısı 24+ ise `shot_dt` 0,25; map sahnesi 16 sn (shot_t0 = sahne başı + 1, zone_t = sahne başı + 8).
- PAYLAŞIM ETİKETLERİ (kullanıcı isteği): story'de Alperen ve Houston Rockets etiketlenir. `create_story` params: `{"video_url": <adres>, "user_tags": [{"username": "alperen.sengun", "x": 0.87, "y": 0.79}, {"username": "houstonrockets", "x": 0.85, "y": 0.145}]}`. Etiketli paylaşım hata verirse bir kez etiketsiz dene ve kullanıcıya etiketin neden eklenemediğini yaz.

## >>> ALL-STAR OYLAMA STORY'Sİ (31.12.2026 kullanıcı isteği; 19.01.2027'ye kadar) <<<
- Ne zaman: Alperen'in maç story'si olmayan sabahlar (Rockets dün gece oynamadı ya da Alperen oynamadı). `state.json` → `oylama.aktif` true ve TSİ bugün ≤ `oylama.bitis` olmalı; `oylama.posted` içinde bugünün tarihi varsa tekrar paylaşma.
- Veri: `alperen/oylama/veri.json` (3 kat oy günleri, ağırlık, nasıl oy verilir, taraftar sonuçları). Her çalışmada web'de yeni taraftar sonucu (fan returns) açıklandı mı bak; açıklandıysa Batı ilk 10'u (isim, takım, oy) en az 2 kaynakla doğrulayıp `donusler` listesinin SONUNA ekle (isimler BÜYÜK HARF, Alperen satırı "ŞENGÜN"). Hafızadan rakam yok.
- Render (template içinden): `python3 render_oylama.py ../oylama/veri.json <TSİ bugün YYYY-MM-DD> ../gorseller video.mp4 plan.json` (önizleme: `... x.mp4 preview 3.5 12.5 23.5 30.5 37` → `prev_oy/`, AÇ BAK, sil). 40 sn; 5 sahne: geri sayım, Batı ilk 10 (ilk 5 çizgisi), nasıl oy verilir, 3 kat oy günleri + ağırlık, "BUGÜN OY VER". Altyazılar veriden otomatik (alttaki kutu, köşe figürünün solunda). Renkler Phoenix/Valley (mor zemin → gün batımı turuncusu, turuncu vurgu, sarı büyük ALL-STAR başlığı); logo yok.
- Müzik: yalnız Houston parçaları, sırayla: `oylama.muzik[oylama.muzik_sira % 2]` → `python3 music.py plan.json music.wav ../muzik/<dosya> <baslangic>`; ffmpeg birleştirme maç story'siyle aynı.
- Dosya: `alperen/videos/oylama/<YYYY-MM-DD>_allstar_oylama.mp4` (ara dosyaları commit etme).
- Paylaşım: `create_story` params `{"video_url": <raw adres>, "user_tags": [{"username": "alperen.sengun", "x": 0.87, "y": 0.79}]}`. Instagram API story'ye tıklanabilir link (link çıkartması) ekleyemez; yönlendirme videodaki NBA.COM/VOTE yazısıyla yapılır.
- Başarılıysa `oylama.posted`'a {tarih, dosya, media_id, muzik, sira, oy, etiket} ekle, `oylama.muzik_sira` +1, commit+push.

---
# (v2 — eski kurallar; v3'le çelişmeyen her şey geçerli: VERİ, KONTROL, MÜZİK, KALICI KURALLAR)

Her Houston Rockets maçından sonra Alperen Şengün'ün maç analizi: dikey 1080x1920, 30 fps, ~44–52 sn. Yayın grafiği tarzı (koyu antrasit zemin, Rockets kırmızısı, Bebas Neue + Inter). Ses yok: özgün sentez müzik (120 BPM) + vuruşa kilitli grafikler + şut sesleri.
Onaylı örnek: `videos/2026-11-25_hou-phx_analiz.mp4` ← `template/mac_2026-11-25_hou-phx.json` (kullanıcı 28.11.2026'da onayladı). Fotoğraflar SADECE küçük yuvarlak rozet (≤260 px); büyük/tam ekran foto YASAK.

## Kurulum
```
pip install --break-system-packages numpy scipy pillow   # yoksa
# Bebas Neue: alperen/template/fonts/ · Inter: /usr/share/fonts/opentype/inter/
```
Inter yoksa: `curl -sSL -o fonts/Inter.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf` ve render.py'deki IB/IK/IM yollarını ona çevir.

## Komutlar (alperen/template içinden)
```
python3 render.py mac.json ../gorseller x.mp4 preview 2.5 8 15 24 30 36.5 40 46   # prev/ karelerini AÇ BAK
python3 render.py mac.json ../gorseller video.mp4
python3 music.py mac.json music.wav ../muzik/<parça.mp3> <başlangıç>   # sıradaki parça (aşağıda MÜZİK)
ffmpeg -y -i video.mp4 -i music.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart ../videos/<YYYY-MM-DD>_hou-<rakip>_analiz.mp4
```

## MÜZİK (kullanıcının parçaları, sırayla)
- Parçalar `alperen/muzik/`, liste ve başlangıç saniyeleri `alperen/muzik/liste.json`. Sıradaki parçanın indeksi `alperen/state.json` → `muzik_sira`.
- Her videoda `parcalar[muzik_sira % len(parcalar)]` kullanılır: `python3 music.py mac.json music.wav ../muzik/<dosya> <baslangic>` (parça videodan kısaysa yumuşak geçişle döngüye girer; şut sesleri parçanın üstüne hafifçe eklenir).
- Story paylaşılınca `muzik_sira` 1 artırılır ve `posted` kaydına `muzik` (dosya adı) yazılır.
- Kullanıcı yeni parça verene kadar bu 3 parça dönerek kullanılır. Yeni parça gelince `muzik/` içine sıradaki numarayla eklenir, liste.json'a yazılır (en enerjik 48 sn'nin başı `baslangic`). Liste boşsa ya da dosya yoksa eski sentez müzik (`music.py mac.json music.wav`) kullanılır.
- Not: Instagram'ın uygulama içi müzik kütüphanesi API ile eklenemez; parça videoya gömülür.

## VERİ (hafızadan rakam yok)
1. Maçın ESPN gameId'si: WebFetch `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=YYYYMMDD` (ABD tarihi) → Rockets maçının `id`'si, skor, iç saha/deplasman, durum "Final".
2. Şutlar + box score: WebFetch `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=<id>`. Sayfa ~450 bin karakter: offset 0, 100000, 200000, 300000, 400000 ile HEPSİNİ oku. Prompt: "List EVERY play where Alperen Sengun is the shooter (field goals made/missed/blocked and free throws), in order: period.number, clock.displayValue, full text, scoringPlay, scoreValue, coordinate.x, coordinate.y". Bir offsette box score'u da iste (MIN, FG, 3PT, FT, OREB, DREB, AST, STL, BLK, TO, PF, +/-) ve çeyrek skorlarını.
2b. ESPN summary/scoreboard önbellekte "Scheduled" kalabilir (maç bitse bile). O zaman şutları core API'den al: `https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events/<id>/competitions/<id>/plays?limit=1000` (~760 bin karakter; offset 0…700000 hepsini oku; her play'de type.text, coordinate, period, clock). Alperen'in box score'u: `.../competitions/<id>/competitors/10/roster/4871144/statistics/0` (10 = HOU).
3. ESPN'de box score eksikse CBS: `https://www.cbssports.com/nba/gametracker/boxscore/NBA_<YYYYMMDD>_<DEP>@<EV>/` (kodlar: HOU, PHO, LAL…). CBS şut tiplerini (kanca, turnike, smaç) de verir.
4. KONTROL: şut listesindeki FGA/FGM/3PA/3PM/FTA/FTM ve toplam sayı box score ile birebir tutmalı (2×ikilik + 3×üçlük + FT = sayı). Tutmuyorsa eksik şutu offsetleri yeniden okuyarak bul; bulunamazsa videoyu yapma, kullanıcıya bildir.
5. Koordinatlar: ESPN x 0–50 (pota x=25), y = potadan uzaklık (ft). Serbest atışlarda koordinat -214748340 (yok say). Üçlük kanat/köşe: |x-25| > 21 ve y < 9 → KÖŞE; değilse x<25 SOL KANAT (x<17) / ORTA (17–33) / SAĞ KANAT (x>33).
6. Bölgeler: pota dibi = mesafe ≤ 4,5 ft; boyalı alan = 4,5–14 ft ve 17≤x≤33; orta mesafe = diğer ikilikler; üçlükler bölge bölge.
7. Kilometre taşı (triple-double, kariyer rekoru, kulüp tarihi) ve takımın sıradaki maçı web'de en az 2 kaynakla doğrulanır.

## mac.json alanları (örneğe bak)
`match` (date, comp: "NBA" | "NBA CUP" | "PLAY-OFF"…, home/away kodları, hs/as = ev/dep skoru, venue), `line`, `quarters` (her çeyrek: Alperen sayı, fg, ft?, team=[HOU, rakip]), `shots` (q, clk, tip TÜRKÇE BÜYÜK HARF: KANCA, FADEAWAY, TURNİKE, PENETRE TURNİKE, SMAÇ, TAMAMLAMA, İKİLİK, ORTA MESAFE, ÜÇLÜK · SOL KANAT…; bloklanan şuta "· BLOK" ekle; ft, x, y, m, three), `zones` (rim, paint, mid, left, right, corner — "isabet/deneme"), `fts` ([çeyrek, dakika, 1/0]), `insights` (map: 3 satır, quarters: 2 satır, ft, ft_tag, play, record, record_title), `scenes`, `sections`, `hits`, `whoosh`, `shot_sfx`, `shot_t0`, `shot_dt`, `zone_t`, `jersey`.
- HOU deplasmandaysa header'da yine `home`=HOU yazılır ama "@" ile: home "HOU", away "@PHX" gibi; skorlar HOU önce.
- Rozet fotoğrafları `../gorseller/b_<jersey>_<no>_<poz>.jpg` (ad listesi aşağıda). İç saha kirmizi, deplasman beyaz/siyah.

### İsteğe bağlı alanlar (yoksa 25.11 PHX değerleri kullanılır)
`card_badge` ("TRIPLE-DOUBLE" / "DOUBLE-DOUBLE" / "" = rozet yok), `card_line`, `card_photo`, `quarters_sub` (ör. "ALPEREN SAYI · SAHA İÇİ · ROCKETS–76ERS"), `zone_tags` ([x, y, zones anahtarı, etiket] listesi; renk isabete göre otomatik: deneme yok gri, %50+ yeşil, altı kırmızı), `ft_photo`, `play_title`, `play_items` ([rozet, değer, başlık, alt yazı] ×2), `final_photo`. Her maçta bunları doldur; PHX'e özgü sabitler (triple-double, "ROCKETS–SUNS", "51–38") başka maçta görünmesin. Örnek: `../maclar/2026-11-28_hou-phi_analiz.json`.

## Sahne düzeni ve zamanlama (120 BPM; vuruş 0,5 sn, ölçü 2 sn; sahne başları 2'nin katı)
| sahne | süre | içerik |
|---|---|---|
| intro | 4 | skor kartı + rozet + "ALPEREN · MAÇ ANALİZİ" (ilk kare boş değil) |
| card | 6 | 6 kutu: SAYI, RİBAUND (hücum alt yazı), ASİST, SAHA İÇİ, ÜÇLÜK, SERBEST ATIŞ; triple-double/double-double rozeti, alt satır |
| map | 16 (şut sayısına göre 14–20) | şutlar zaman sırasıyla, her vuruşta bir şut (shot_t0 = sahne başı + 1, shot_dt = 0,5; 24+ şutta 0,25); sonra zone_t'de bölge özeti + 3 içgörü |
| quarters | 8 | çeyrek çubukları + takım çeyrek skorları + 2 içgörü |
| ft | 4 | serbest atış topları (FTA=0 ise sahneyi çıkar, süreyi diğerlerine dağıt) |
| play | 4 | asist/top kaybı + hücum ribaundu (ya da maçın öne çıkan diğer katkısı: blok, top çalma) |
| final | 6 | kilometre taşı ya da maçın özeti + istatistik satırı + @demiralpgoals |
Müzik bölümleri: intro(intro) → card(full, hit) → map şutlar(groove) → bölge özeti(build) → quarters(full, hit) → ft(break) → play(full, hit) → final(outro, hit) → son 2 sn outro_tail. `shot_sfx` = her şut ve serbest atış için [zaman, isabet].

## Rozet görselleri (no_poz)
01_kukreme 02_smac 03_post-up 04_pas 05_ribaund-smac 06_uc-parmak 07_eller-basta 08_odak 09_havlu-gurur 10_kanca 11_penetre 12_blok 13_isaret 14_sarilma 15_hakem 16_bank-huzun 17_mola 18_siluet
Galibiyet finali: 06_uc-parmak (rekor) / 09_havlu-gurur / 13_isaret. Mağlubiyet: 07_eller-basta, 16_bank-huzun; card rozeti 08_odak.

## KALICI KURALLAR
- Analiz önce gelir: şut haritası, bölgeler, serbest atış, çeyrekler ZORUNLU. Fotoğraf yalnız küçük rozet.
- Her rakam doğrulanmış veriden; içgörüler veriden hesaplanır (ör. "kancalar 2/6", "ikinci yarı 4/7"). Yorum abartısız, hakaret/suçlama yok.
- Mağlubiyette ton dürüst: zayıf yanları da yaz (ör. top kaybı, serbest atış), "slam/kutlama" dili yok.
- Alperen'e söylemediği söz atfedilmez.
- Kulüp/NBA logosu yok. Instagram güvenli alanı: üst 250 px'e yazı koyma; önemli içerik y 260–1620.
- Önizleme karelerinde taşan/çakışan etiket varsa (özellikle bölge etiketleri şut işaretlerinin üstüne binerse) etiket konumunu kaydır.
