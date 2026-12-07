# Carlos Kaiser — görsel / animasyon prompt havuzu

Kullanım: önce **karakter sayfası** üret (tutarlılık için referans). Sonra her sahneyi bu referansla görsel olarak üret, ardından görseli **image-to-video** ile (Kling / Runway / Veo / ElevenLabs video) 4–6 sn'lik harekete çevir. Hepsi 9:16 dikey.
Gerçek fotoğraf / gerçekçi yüz YOK: karikatür, isim/logo yazısı YOK (yazıları kurgu ekliyor). Kulüp armaları kullanılmaz; formalar hayali renkte.

## Stil çapası (her promptun sonuna ekle)
`flat 2D cartoon, bold black outlines, bright saturated colors, comic sunburst background with halftone dots, playful exaggerated expressions, Saturday-morning cartoon style, clean shapes, no text, no logos, vertical 9:16`

## 0) Karakter sayfası (tek görsel)
`Character turnaround sheet of a cheeky 1980s Brazilian footballer cartoon character: big curly dark hair, thick mustache, mischievous grin, yellow jersey with green band and number 10, white shorts, long socks; poses: front, side, running, faking a hamstring injury, talking on a giant brick phone, shrugging. ` + stil çapası

## Sahne promptları → hareket promptu
| # | Görsel prompt | Image-to-video hareket promptu |
|---|---|---|
| 1 Kanca | the character juggling a ball proudly on a training pitch, confident pose | ball bounces on his knee, he winks at camera, slight camera push-in |
| 2 İmza | the character signing a huge contract at a desk with a pen the size of a broom, club officials applauding | he signs with a dramatic flourish, papers fly, officials clap |
| 3 Sahte sakatlık | the character on a training pitch grabbing the back of his thigh, over-the-top pain face, teammates staring | he runs two steps then dramatically clutches his leg and falls in slow motion |
| 4 Sakat aylar | the character relaxing on a physio bed with an ice pack, sunglasses, calendar on wall | calendar pages fly off one by one, he sips juice through a straw |
| 5 Dişçi | a cartoon dentist proudly holding up a giant x-ray of a tooth, the character nodding seriously | dentist points at the x-ray, the character nods exaggeratedly |
| 6 Dev telefon | the character in a locker room shouting into a gigantic 1980s brick mobile phone, teammates impressed | he paces and gestures while talking, teammates lean in with wide eyes |
| 7 Oyuncak | close-up of the brick phone revealed as a plastic toy, no antenna wire, empty battery slot, the character sweating | phone opens to show it's empty inside, a single sweat drop falls from his face |
| 8 Toplar tribüne | the character in a red jersey kicking footballs one by one into a cheering stadium crowd, empty ball bag | balls fly into the crowd in arcs, fans catch them, he kisses the badge |
| 9 Sahte fotoğraf | a friend secretly photographing the character posing in a red jersey on a dusty local field with palm trees | camera flash, he strikes heroic poses, friend gives thumbs up |
| 10 Bangu | an angry cartoon club boss in a suit and sunglasses in the stands pointing at the pitch, scoreboard 0-2 behind | boss slams the armrest and points, his sunglasses wobble |
| 11 Kavga | the character jumping over the advertising boards into the stands, a cartoon dust cloud with stars | dust cloud spins, shoes and hats fly out of it |
| 12 Kırmızı kart | a referee holding up a red card toward the character who is still in his warm-up bib | referee whistles and raises red card, the character's jaw drops |
| 13 Duygulanan patron | the boss crying rivers of cartoon tears while hugging the character in the locker room | tears stream, boss pulls out an endlessly long contract scroll |
| 14 Belgesel | the character sitting on a bench in a cinema poster frame, spotlight, popcorn | spotlight turns on, he waves, still sitting on the bench |

Notlar: Hareket promptunda tek eylem + kamera hareketi yeterli; 4–6 sn'lik klipler kurguda anlatıcı cümlesine göre kesilir. Üretilen klipleri `efsane/carlos-kaiser/kaynak/` altına `01_kanca.mp4` gibi numarayla koy.
