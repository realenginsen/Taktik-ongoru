# MEĞER (meger.tv) — FORMAT STANDARDI v1 (11 Ara 2026 · kararlar işlendi, ilk bölümün onayıyla kesinleşir)
Her bölüm bu belgeye göre yapılır. Değişiklik yalnız hesap sahibinin onayıyla, bu belgeye yazılarak yapılır.

## 1. Kimlik
- Hesap: meger.tv · "Meğer | Hikaye" · motto: "Bildiğin hikâyenin bilmediğin tarafı"
- Renkler: sarı #FFD23F, mürekkep #141414, vurgu kırmızı #EE4266 (+ mavi #3A86FF, yeşil #3BCEAC damgalarda)
- Yazı: başlık/damga Bangers, altyazı ve metin Baloo 2 ExtraBold
- Logo: Ğ-surat (efsane/marka/meger_profil.png), giriş: efsane/marka/meger_giris.mp4 (2 sn, "dın!")

## 2. Süre ve yapı (toplam 1:59–2:00)
| Bölüm | Süre | Not |
|---|---|---|
| Kanca (soğuk açılış) | 0–4 sn | en absürt cümle + ekranda büyük kanca yazısı (sessiz izleyen için); ilk kare boş olmaz |
| MEĞER kısa imza | 1 sn | ikonlar toplanır → MEĞER → "dın!" (müzik o an susar) |
| Giriş | ~10–15 sn | "X deyince aklına ne geliyor?" vb.; ardından isim kartı (1,5 sn) |
| İsim kartı | 1–1,5 sn | isim + lakap |
| Hikâye | ~95–100 sn | 8–12 sn'de bir yeni "olamaz" anı; ortada açık döngü ("en güzeli X'te, sabret") |
| Kapanış | son 5–7 sn | bugün ne yapıyor / geri dönüş esprisi (callback) |
| MEĞER bitişi | 1,5 sn | son sahnenin üstünde: Ğ-surat kaş kaldırır + "dın!" + "MEĞER…" + yorum çağrısı (ayrı kart YOK) |

## 3. Ekran düzeni (1080x1920, Instagram güvenli alanları)
- Sol üst köşe: küçük yuvarlak Ğ-surat logo (~108 px, y≈232) + "meger.tv" — her karede, girişte ve bitişte hariç
- Sahne çizimi %85 ölçekle, 125 px aşağı kaydırılmış çizilir (tl.json safe/safeY) ki logo ve altyazıyla çakışmasın
- Sağ üst: kaynak rozeti (KENDİ ANLATIMI / RİVAYET) gerektiğinde
- Altyazı: y ≈ 1396–1530 arası (capY 1440) (Instagram alt %22'yi kullanıcı adı ve açıklamayla kapatır), en fazla 2 satır, aktif satır sarı
- Sağ kenar 140 px: önemli yazı/çizim yok (beğen-yorum-paylaş düğmeleri)
- İlk kare asla siyah değil

## 4. Ses
- Anlatım: hesap sahibinin kendi kaydı (tek parça). Kurguda: cümle arası boşluk 0,25 sn, espri sonrası 0,6 sn; gerekirse en çok %3–5 hızlandırma
- Ses seviyesi: anlatım -14 LUFS (Instagram), müzik anlatım altında -9 dB kısılır
- Müzik: bölüme özel ÖZGÜN beste (efsane/anim/muzik/*_muzik.py → MIDI → fluidsynth + FluidR3_GM), telif/atıf yok; imzada ve dorukta 1–2 sn sessizlik, bitişte susar; tepe -1,5 dBTP sınırlayıcı
- Efektler: plak cızırtısı, "ooo" kalabalık, tek davul/rimshot, pop, düdük; girişte ve bitişte "dın!"

## 5. Görsel dil
- Karakterler: hesap sahibinin ürettiği çizgi film karakter sayfaları (gri düz zemin, ızgara) → kesilip (efsane/carlos-kaiser/sprites) koda yerleştirilir. Her bölüm 4 görsel: ana karakter 12 poz (4x3), kıyafet/yaşlı hali (3x2), yan karakterler (4x2), arka planlar (her biri dikey; mümkünse ayrı ve yüksek çözünürlük). Prompt şablonları: Kaiser bölümündeki promptlar (stil cümlesi aynen korunur).
- Yazılar, damgalar, balonlar, tabelalar, kartlar kodla çizilir; karakter görselinde yazı/logo/arma YOK
- Gerçek kişiler karikatür (forma, numara, saç, bıyık); gerçekçi yapay zekâ yüzü YOK
- Kelimeye kilitli kamera vuruşu + kısa sarsıntı espri kelimelerinde; sahne geçişi hızlı kaydırma
- Damgalar: espriyi tek kelimeyle tekrar eder (OYUNCAK, SAHTE, GEÇ…)

## 6. Doğruluk ve hukuk
- Her olgu en az 1 kaynaklı (arastirma.md); kişinin kendi anlatımı → KENDİ ANLATIMI rozeti; doğrulanmamış → RİVAYET
- Yaşayan kişiye suç isnadı yok; ölüm/hastalık/aile acısıyla dalga yok

## 7. Paylaşım
- Salı ve Cuma 20:00 (Europe/Istanbul; 19–21 arası kararı) · kapak: sarı MEĞER ekranı + altta konu etiketi (ör. KAISER) — `node cover.js "<KONU>" <çıktı>` (marka.html cover())
- Bölüm numarası YOK; ses imzası ("Meğer…" kaydı) YOK, bitişte yalnız "dın!"
- Açıklama şablonu: "<Kanca cümlesi> 🤭" + 2 satır özet + "Sıradaki hikâye kimin olsun? Yorumlara 👇" + 5–7 hashtag (#meğer #bilinmeyenhikayeler + konu)
- Hesap Windsor'a bağlıyken otomatik; demiralpgoals ASLA kullanılmaz

## 8. İş akışı (her bölüm)
1. Konu önerisi → el sıkışma  2. Araştırma + metin taslağı → hesap sahibi kendi diline çevirir → onay
3. Ses kaydı (tek parça)  4. Kurgu planı (sahne/cümle/görsel tablosu) → onay
5. Render → kontrol → onay  6. Paylaşım
