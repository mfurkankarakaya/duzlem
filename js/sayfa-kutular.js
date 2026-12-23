(function () {
  'use strict';
  const D = window.Duzlem;
  const $ = (id) => document.getElementById(id);

  /* Röntgen */
  let acik = false;
  const rontgenSoyle = () => {
    const parca = $('rontgen').querySelector('a').getClientRects().length;
    D.sonuc($('rontgen-sonuc'), acik ? 'iyi' : '', acik
      ? 'Yuvarlak resim kare bir yer kaplıyor; köşelerine kimse giremez. ' + (parca > 1
        ? `Bağlantı ise satır sonunda bölünüp ${parca} kutu olmuş, çünkü sözcükler gibi davranıyor.`
        : 'Bağlantı ise yalnızca kendi sözcükleri kadar yer kaplıyor.')
      : 'Yuvarlak bir resim, bir başlık, içinde bağlantı olan bir paragraf ve hap biçimli bir düğme.');
  };
  D.secim($('rontgen-secim'), (d) => {
    acik = d === 'tarayici';
    $('rontgen').toggleAttribute('data-acik', acik);
    rontgenSoyle();
  });
  D.izle($('rontgen'), rontgenSoyle);
  $('rontgen').querySelector('a').addEventListener('click', (e) => e.preventDefault());

  /* box-sizing: sayılar hesaplanmaz, gerçek kutulardan ölçülür */
  const olcu = $('olcu-sahne');
  let p = 0, b = 0;
  const olc = () => {
    const c = olcu.querySelector('.olcu__content').offsetWidth;
    const g = olcu.querySelector('.olcu__border').offsetWidth;
    D.sonuc($('olcu-sonuc'), c > 160 ? 'kotu' : 'iyi', c > 160
      ? `content-box: 160 + 2×${p} + 2×${b} = ${c}px, istediğinden ${c - 160}px geniş. border-box: ${g}px.`
      : 'Padding ve border yokken iki ölçü de 160px. Fark, katman eklenince çıkar.');
  };
  D.ayar($('olcu-padding'), (v) => { p = v; olcu.style.setProperty('--p', v + 'px'); olc(); });
  D.ayar($('olcu-border'), (v) => { b = v; olcu.style.setProperty('--b', v + 'px'); olc(); });

  /* %100 tuzağı */
  const tuzak = $('tuzak');
  let onarim = 'bozuk';
  const tuzakBak = () => {
    const alan = $('tuzak-alan').getBoundingClientRect();
    const kart = tuzak.getBoundingClientRect();
    const fazla = Math.round(alan.right - kart.right);
    const soz = {
      bozuk: ['kotu', `Alan karttan ${fazla}px taşıyor. İçerik kart kadar geniş yapıldı, padding bunun üstüne eklendi.`],
      gizle: ['kotu', 'Belirti gizlendi, sorun duruyor: metnin sonu kesildi ve okuyanın ona ulaşma yolu kalmadı. Bu en kötü seçenek.'],
      border: ['iyi', 'Oldu. %100 artık padding dahil ölçülüyor.'],
      auto: ['iyi', 'Oldu, hem de kod eksilterek. Blok öğe zaten kalan yeri doldurur; box-sizing ne olursa olsun sığar.']
    }[onarim];
    D.sonuc($('tuzak-sonuc'), soz[0], soz[1]);
  };
  D.secim($('tuzak-secim'), (d) => { onarim = d; tuzak.dataset.onarim = d; tuzakBak(); });
  D.izle(tuzak, tuzakBak);

  /* display */
  const dizgiSoz = {
    'inline': ['', 'Sözcük gibi. Genişlik yok sayıldı. Dikey padding boyandı ama satırları itmedi, komşu satırların üstüne bindi.'],
    'inline-block': ['', 'Satıra konmuş pul gibi. Genişliği tuttu, padding satırları açtı. Parça tek bir harf gibi taşınır, ortasından bölünmez.'],
    'block': ['', 'Paragraf gibi. Kendinden öncesini ve sonrasını ayrı satırlara böldü. Yanında yer kalsa bile kimse gelmez.'],
    'none': ['kotu', 'Yok oldu. Yeri de kalmadı, ekran okuyucu da okumaz. Cümle eksik kaldı.']
  };
  D.secim($('dizgi-secim'), (d) => {
    $('dizgi-parca').style.display = d;
    D.sonuc($('dizgi-sonuc'), dizgiSoz[d][0], dizgiSoz[d][1]);
  });

  /* Biçimlendirme bağlamı */
  const baglam = $('baglam-kutu');
  const baglamSoz = {
    block: 'Ebeveyn karışmıyor. Çocuklar paragraf gibi alt alta ve tam genişlikte.',
    flex: 'Çocuklar yan yana, her biri kendi sözcüğü kadar geniş. Sığmayan alta iniyor.',
    grid: 'Çocuklar ortak sütunlara oturdu, hepsi eşit genişlikte. Sütun sayısını kabın genişliği belirliyor.'
  };
  D.secim($('baglam-secim'), (d) => { baglam.dataset.tur = d; D.sonuc($('baglam-sonuc'), '', baglamSoz[d]); });
  D.kap($('baglam-kap'));

  /* Yazı yönü */
  const yonler = {
    ltr: { ust: 'block-start', sag: 'inline-end', alt: 'block-end', sol: 'inline-start', dil: 'tr', metin: 'Yazı soldan başlar, satırlar aşağı dizilir.', rozet: 'Bilgi',
      durum: 'iyi', soz: 'İkisi de doğru görünüyor. Hata tam da bu yüzden fark edilmez: kendi dilinde sınadığın sürece ortaya çıkmaz.' },
    rtl: { ust: 'block-start', sag: 'inline-start', alt: 'block-end', sol: 'inline-end', dil: 'ar', metin: 'تبدأ الكتابة من اليمين', rozet: 'معلومات',
      durum: 'kotu', soz: 'margin-right ikonun dış kenarında kaldı, yazı ikona yapıştı. margin-inline-end araya geçti.' },
    dikey: { ust: 'inline-start', sag: 'block-start', alt: 'inline-end', sol: 'block-end', dil: 'ja', metin: '文字は上から下へ', rozet: '情報',
      durum: 'kotu', soz: 'Yazı yukarıdan aşağıya akıyor, araya girmesi gereken boşluk altta. margin-right yine yanlış kenarda.' }
  };
  const orta = $('pusula').querySelector('.pusula__orta');
  const rozetler = [$('rozet-f'), $('rozet-m')];
  const rozetCiz = () => rozetler.forEach((r) => {
    const i = r.querySelector('i');
    const k = i.getBoundingClientRect();
    const s = getComputedStyle(i);
    const m = { l: parseFloat(s.marginLeft), r: parseFloat(s.marginRight), t: parseFloat(s.marginTop), b: parseFloat(s.marginBottom) };
    const c = D.katman(r.parentElement);
    c.sil();
    c.ciz(k.right, k.top, m.r, k.height);
    c.ciz(k.left - m.l, k.top, m.l, k.height);
    c.ciz(k.left, k.bottom, k.width, m.b);
    c.ciz(k.left, k.top - m.t, k.width, m.t);
  });
  D.secim($('yon-secim'), (d) => {
    const y = yonler[d];
    ['ust', 'sag', 'alt', 'sol'].forEach((kenar) => {
      const e = $('pusula').querySelector(`[data-kenar="${kenar}"]`);
      e.textContent = y[kenar];
      e.dataset.eksen = y[kenar].split('-')[0];
    });
    [orta, ...rozetler].forEach((o) => {
      o.lang = y.dil;
      o.dir = d === 'rtl' ? 'rtl' : 'ltr';
      o.style.writingMode = d === 'dikey' ? 'vertical-rl' : 'horizontal-tb';
    });
    orta.textContent = y.metin;
    rozetler.forEach((r) => { r.querySelector('span').textContent = y.rozet; });
    rozetCiz();
    D.sonuc($('yon-sonuc'), y.durum, y.soz);
  });
  D.izle(rozetler, rozetCiz);

  /* Emir ve öneri */
  const emir = $('oneri-emir');
  const bak = () => {
    const tasti = $('oneri-oneri').offsetHeight - emir.offsetHeight > 1;
    emir.toggleAttribute('data-tasti', tasti);
    D.sonuc($('oneri-sonuc'), tasti ? 'kotu' : 'iyi', tasti
      ? 'Emir alan kutu boyunu değiştiremedi, metin sınırına dayandı ve taşıyor. Öneri alan kutu metinle birlikte uzadı.'
      : 'Yer bol, ikisi de aynı boyda. Fark henüz görünmüyor.');
  };
  D.kap($('oneri-kap'), bak);
  D.izle([emir, $('oneri-oneri')], bak);
})();
