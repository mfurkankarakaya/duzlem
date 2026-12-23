(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  const c = {
    her: ['li { border: 6px solid; }', 'kotu', 'Çizgiler birbirine değdi. Aralarda iki, listenin kenarında yine iki çizgi üst üste geliyor.'],
    alt: ['li { border-block-end: 6px solid; }', 'kotu', 'Aralar düzeldi. Ama son maddenin alt çizgisi listenin kendi kenarlığına yapıştı.'],
    ara: ['li + li { border-block-start: 6px solid; }', 'iyi', 'Çizgi artık maddenin değil, iki maddenin arasının malı. Stack\'teki baykuşla aynı fikir.']
  };
  D.secim($('cizgili-secim'), (d) => {
    $('cizgili').dataset.kural = d;
    $('cizgili-kod').textContent = c[d][0];
    D.sonuc($('cizgili-sonuc'), c[d][1], c[d][2]);
  });

  D.secim($('serit-secim'), (d) => {
    $('serit').style.padding = d + 'rem';
    D.sonuc($('serit-sonuc'), '', d === '0'
      ? 'Başlık şeridi kenara oturdu. Üç Box var: içi boş bir dış kutu, onun içinde boşluğu olan iki kutu.'
      : 'İki iç kutu dış kutunun ortasında yüzüyor. Yan yana iki kutu göstermek istiyorsan doğru, başlıklı kart için değil.');
  });

  const t = {
    acik: ['', 'Açık zemin, koyu yazı. Yeşil çubuk renkli bir öğeyi temsil ediyor.'],
    koyu: ['kotu', 'Paragraf döndü ama başlık ve bağlantı kendi koyu renklerinde kaldı, neredeyse okunmuyor.'],
    miras: ['iyi', 'Başlık ve bağlantı rengi kutudan alıyor. Bağlantının altı çizili olduğu için rengi değişse de bağlantı olduğu anlaşılıyor.'],
    filtre: ['', 'Yazı ve zemin yer değiştirdi, yeşil çubuk ise pembeye döndü. Yalnız gri tonlu kutularda kullan.']
  };
  D.secim($('ters-secim'), (d) => { $('ters-k').dataset.tema = d; D.sonuc($('ters-sonuc'), t[d][0], t[d][1]); });
  $('ters-k').querySelector('a').addEventListener('click', (e) => e.preventDefault());

  D.secim($('yk-secim'), (d) => {
    $('yk').dataset.mod = d;
    D.sonuc($('yk-sonuc'), d ? 'kotu' : '', d
      ? 'Birinci kutu ortadan kayboldu, geriye boşlukta duran bir yazı kaldı. Saydam çizgisi olan yeniden belirdi.'
      : 'Üçü de kutu gibi görünüyor. İkincideki saydam çizgi şu an fark edilmiyor.');
  });
})();
