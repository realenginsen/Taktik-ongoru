# Taktik öngörü videosu — tek maç üretim tarifi

Bu dosyayı, haftalık plan görevinin her maç için kurduğu **tek seferlik** zamanlanmış görev okur ve uygular.
Hesap sahibi bu akışı 11 Aralık 2026'da onayladı: videolar onay beklemeden @demiralpgoals'ta paylaşılır.
**GÜNCEL (hesap sahibi, 2 Ocak 2027) — aşağıdaki ve README'deki daha eski süre kurallarından önce gelir:**
- Video toplam **60 saniyeyi GEÇMEZ** (eski 70–90 / 80–90 sn hedefleri geçersiz; `eyp_gs.js` 88 sn, süresini örnek alma). Birleştirmeden sonra `ffprobe` ile süreyi ölç; 60'ı aşıyorsa paylaşmadan kısalt.
- Sığdırmak için anlatımı hızlandırma; önce rakam kartlarını azalt, sonra metni kısalt, yine sığmazsa 3 varyasyonu 2'ye indir.
- Her paylaşımda `user_tags` içine hesap sahibi de eklenir: `realenginsen` (açıklama metnine yazma). 2 Ocak 2027'de bu etiket "Invalid user id" hatası verdi: hata alırsan videonun yayınlanmadığını doğrula, sonra bir kez `realenginsen` olmadan (yalnız kulüp etiketleriyle) paylaş ve bitiş mesajında belirt.
- **ONAYLI KURGU (hesap sahibi, 2 Ocak 2027; Konya–GS denemesi "ok"):** `matches/kon_gs.js` yeni örnek kurgudur (59,5 sn). Sıra: kapak → 1 rakam kartı → diziliş + maç içi yerleşim (`shape.beats` ≈ 24, `inGame.at` 7 vuruş) → 2 varyasyon (biri GS/favori tarafın yolu, biri rakibin yolu; `freeze.pad` 1–2) → skor tahmini → yorum çağrısı. Puan durumu yalnız lig maçında ve süre kalırsa. Anlatım kısa: dizilişte 2 cümle, varyasyonda 2–3 cümle. Süreyi render'dan önce `sceneList()` toplamıyla ölç (hedef 58–60 sn); fazlaysa önce pad, sonra anlatım cümlesi kısalt.
- Seslendirme klonu: 2 Ocak 2027 itibarıyla Demiralp'in yeni kaydı (`voice/demiralp_0102/`, hesap sahibi onayladı). `voice.py gen` için `VO_BATCH=2` kullan.

Tüm içerik Türkçe, saat dilimi Europe/Istanbul (TSİ). Yeni zamanlanmış görev oluşturma (tek istisna: aşağıdaki "saat değiştiyse").

## 0) Maç hâlâ geçerli mi
- Görev mesajındaki maçın başlama saatini web'de (en az 2 kaynak, tercihen kulüp/federasyon) yeniden doğrula.
- Maç ertelendi/iptal edildiyse: hiçbir şey üretme; PushNotification ile tek cümle bildir ve bitir.
- Başlama saati değiştiyse ve yeni saate 25 saatten fazla varsa: create_trigger ile yeni saate göre (başlama − 24 saat, run_once_at, TSİ) aynı mesajla tek seferlik görev kur (adı aynı kalsın, tarih güncellensin), bu çalışmada üretme ve bitir. 25 saatten az kaldıysa hemen üret.
- Maç `template/SIMULASYON.md` listesindeyse (hesap sahibi o maçın FC simülasyonunu paylaşıyor) taktik öngörü YAPMA, sessizce bitir.

## 1) Tekrar/çakışma kontrolü
- Dosya adı: `videos/YYYY-MM-DD_<ev>-<deplasman>.mp4` (kısa kodlar, ör. eyp-gs, ars-rma). Bu dosya varsa sessizce bitir.
- Kilit: `videos/.lock_YYYY-MM-DD_<ev>-<deplasman>` varsa ve 3 saatten yeniyse bitir. Yoksa üretime başlamadan önce kilidi (içine TSİ zaman damgası) commit + push et. Video paylaşılınca kilidi sil.
- `template/README.md`'nin v3 bölümünü baştan sona oku ve uygula (index3.html = engine.js + engine3.js, audio3.py, voice.py). Örnek tam maç dosyası: `template/matches/eyp_gs.js` (hesap sahibinin onayladığı son kurgu). Kurulum: template'te `npm i`, `pip install playwright numpy scipy omnivoice faster-whisper --break-system-packages` (yoksa).

## 2) Analiz (en önemli kısım; hesap sahibinin açık talebi)
- Muhtemel 11: her takımın KENDİ ülke basını + teknik direktör basın toplantısı + sakat/cezalı listeleri; en az 3 kaynak, pozisyon bazında çoğunluk. Henüz açıklanmadıysa son maç 11'i + ceza/sakatlık bilgisiyle kur ve videoda "muhtemel 11'ler henüz açıklanmadı" diye belirt. Forma numaralarını UEFA/kulüp sitesinden doğrula (yalnız düello kartında gerekir).
- Gol canlandırma YAPMA ("geçen maç X kafa golü attı, yine atar" analiz değildir). Maçı analiz et: iki takımın sistemi, güçlü/zayıf yönleri, teknik direktörlerin açıklamaları, son maçlarda gollerin hangi mekanizmayla atılıp yendiği, eksiklerin yarattığı boşluk, kilit eşleşmeler; bu iki sistem karşılaşınca sahada ne olur?
- Maç içi yerleşim (RL.shape.inGame): kadrolar verildikten sonra AYNI ekranda oyuncular, o maçta ağırlıklı oynayacakları yerlere kayar (savunma çizgisinin yüksekliği, ön liberonun stoperlerin arasına düşmesi, beklerin kanada çıkması, kanatların içe kayması; rakibin 5-3-1-1 gibi geriye yaslanması). Her maç farklıdır; yerleşimi o maçın verisine göre kur ve anlatımda açıkla. Ölçü (measure) otomatik hesaplanır.
- 3 taktik varyasyon, her biri FARKLI mekanizma: blok kayması ve karşı kanat, çizgiler arası/ara bölge, pres kırılması, geçiş, bindirme, duran top organizasyonu vb. Takım hatlarını spec.bands ile kayan şeritler olarak göster. Sonuç damgası "GOL" değil, durumu anlatan kısa ifade (BOŞ KANAT, BOŞ ADAM, TEHLİKE vb.). En az bir varyasyon zayıf tarafın yolunu göstersin.
- TEMPO: saha içi taktik anlatım (maç içi yerleşim + 3 varyasyon) yavaş ve anlaşılır. Video en fazla 60 sn; sürenin çoğunu saha içi anlatıma ver (kapak/puan/rakam kartlarını uzatma). README'deki tempo ayarlarını eyp_gs.js örneğindeki gibi kullan.
- Rakam kartları (2–3) hikâyeye hizmet etsin; tüm rakamlar kaynaklı. Opta olasılığı varsa kullan, yoksa basın tahmini/form. Bahis tavsiyesi verme.

## 3) Video
- Kurgu: kapak (turnuva + hafta + takımlar + armalar) → puan durumu → rakam kartları → diziliş + maç içi yerleşim → 3 varyasyon → (isteğe bağlı düello) → skor tahmini → yorum çağrısı. Açılış (hook) sahnesi KAPALI (RL.hook.keep yok). Tek maçlık kupa eşleşmesinde (ör. Süper Kupa) puan durumu yerine turnuva/eşleşme kartı kullan.
- Armalar `template/logos/<kod>.png`; theme.h.logo / theme.a.logo / M.compLogo kodlarını `logos/README.md`'den kullan. Dosya yoksa motor rozet çizer; arma ÇİZME, internetten indirme.
- Seslendirme AÇIK: M.vo metinlerini yaz (README kuralları; okunuşlar `../voice/lexicon.json` ve görünen{okunan}). `MATCH=<kod> nohup python3 voice.py gen` (hesap sahibinin 3. kaydından klon, ~60–80 dk; arka planda başlat, bu sırada önizleme). Çıkış kodu 2 olursa video anlatımsız çıkar; bitiş mesajında belirt.
- Önizleme karelerini AÇIP BAK (kadraj dışı çizim, üst üste etiket, altyazıya binen metin); düzelt. Sonra tam render, audio3.py, voice.py mix, README'deki birleştirme. Dosya 100 MB altı.
- Videoyu `videos/` altına, maç dosyasını `template/matches/` altına ekle; commit (mesaj sonuna "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>") ve `git -c push.negotiate=true push origin HEAD` (reddedilirse `git pull --rebase`, tekrar).
- Adres: `https://raw.githubusercontent.com/realenginsen/Taktik-ongoru/main/videos/<dosya>.mp4` — `curl -sI` ile HTTP 200 doğrula.

## 4) Instagram'a paylaş (onay bekleme)
Windsor.ai for Social Media: execute_action, connector "instagram", account "17841424127723501", action "create_video_post", params: video_url = yukarıdaki adres, share_to_feed = true, thumb_offset = 1800, user_tags = `realenginsen` (her zaman) + iki takımın resmî Instagram hesapları (TheSportsDB ya da kulübün resmî sitesinden doğrula; doğrulanamayanı ekleme), caption = maç adı, turnuva/hafta, tarih/saat (TSİ), stat; 3–4 cümlelik taktik öngörü (maç içi yerleşim + ana varyasyon + rakibin yolu), skor tahmini ve alternatif, "Bu bir tahmindir, bahis tavsiyesi değildir.", "Sen ne diyorsun? Skorunu yorumlara yaz 👇" ve 5–8 hashtag (#maçöngörüsü #taktikanaliz + takım/lig). En fazla 2200 karakter.
Windsor erişilemezse ya da paylaşım başarısız olursa: videoyu SendUserFile ile, caption'ı SendUserMessage ile gönder, hatayı bir cümleyle yaz ve PushNotification ile bildir.

## 5) Bitiş
SendUserMessage ile kısa özet: maç, maç içi yerleşim fikri (tek cümle), 3 varyasyon, ana/alternatif skor, seslendirme durumu, etiketler, media id. Ayrıca PushNotification ile tek satır (maç + paylaşıldı + skor tahmini).
