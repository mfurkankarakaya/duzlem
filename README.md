# Düzlem

CSS yerleşimini çekerek, bozarak ve onararak öğreten, çevrimdışı çalışan Türkçe rehber. Hazırlayan: **Furkan KARAKAYA**

**Açmak için:** `index.html` dosyasına çift tıkla. Kurulum, derleme ya da sunucu gerekmez.

## İçerik

- **Temeller:** Kutular, Kompozisyon, Birimler, Global ve yerel stil, Modüler ölçek, Aksiyomlar
- **Yerleşimler:** Stack, Box, Center, Cluster, Sidebar, Switcher, Cover, Grid, Frame, Reel, Imposter, Icon
- **Araçlar:** Hangi yerleşim? (soru ağacı ve kopya kâğıdı), Atölye (parçaları birleştir, kodunu al)

## Klasörler

| Yol | İçerik |
|---|---|
| `css/jetonlar.css` | Renkler, ölçek, evrensel stiller |
| `css/ilkeller.css` | Sitenin kendi yerleşim ilkelleri (istif, küme, yan, ızgara…) |
| `css/arayuz.css` | Üst bölüm, deney kabı, kod blokları, konu haritası |
| `css/yerlesimler.css` | On iki yerleşimin yalın kodu. Başka projeye tek başına kopyalanabilir |
| `js/harita.js` | Konu listesi. Menü, ana sayfa ve önceki/sonraki bağlantıları buradan gelir |
| `js/arayuz.js` | Menü, yazı boyutu, kopyalama, önceki/sonraki |
| `js/araclar.js` | Ayarlanabilir kap, seçim grubu, boşluk izleri |
| `js/kodlar.js` | `yerlesimler.css` metninin JavaScript kopyası. Birini değiştirirsen ötekini de değiştir |
| `js/ses.js` | Modüler ölçek ve Reel sayfalarındaki sesler. Ses dosyası yok, tarayıcı üretir |
| `konular/` | Konu sayfaları. Her birinin aynı adlı `css` ve `js/sayfa-…` dosyası var |

## Kurallar

- Dış bağlantı, CDN, web fontu, kütüphane yok.
- `file://` altında ES modülleri, `fetch` ve harici SVG çalışmaz; klasik `<script defer>` ve sayfa içi SVG kullanılır.
- En eski hedef: Chrome 88, Firefox 89.
- Yönler mantıksal yazılır (`inline` / `block`). İstisnalar: `overflow-x`, gradyanlar, ekrandan ölçülen koordinatlar ve Kutular sayfasındaki örnek `margin-right`.
- `backdrop-filter` ve otomatik kaydırma kullanılmaz.
- Yerel kayıt anahtarları `duzlem:` ile başlar (`yazi`, `atolye`).

## Kaynak

Fikirler Heydon Pickering ve Andy Bell'in *Every Layout* (3. baskı) kitabından. Anlatım, örnekler, çizimler ve kod özgündür. Kitabın kendisi depoda yer almaz.
