(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Söküm */
  const roller = {
    '': 'Bir uyarı penceresi. Hangi parçalardan kurulduğunu görmek için düğmeleri dene.',
    Box: 'En dışta bir Box. Tek işi içeriği kenardan uzak tutmak ve sınırı göstermek.',
    Stack: 'İçinde bir Stack. Başlık, metin ve düğmelerin arasına eşit boşluk koyuyor.',
    Cluster: 'İki Cluster var. Biri başlıkla kapatma işaretini iki uca itiyor, öteki düğmeleri sona topluyor. Aynı parça, iki ayrı ayar.',
    Center: 'Metin bir Center içinde. Pencere genişlese de satır okunur uzunlukta kalıyor.'
  };
  D.secim($('sokum-secim'), (d) => {
    $('sokum').querySelectorAll('[data-rol]').forEach((o) => o.toggleAttribute('data-secili', o.dataset.rol === d));
    D.sonuc($('sokum-sonuc'), '', roller[d]);
  });

  /* 2. Satır sayısı: ilkellerinki gerçek dosyadan */
  const satir = Object.values(D.kodlar).join('\n').split('\n').filter((s) => s.trim() && !/^\s*\/\*.*\*\/$/.test(s)).length;
  D.ayar($('yaris-ayar'), (n) => {
    const a = n * 15;
    const enCok = Math.max(24 * 15, satir);
    $('yaris-a').style.inlineSize = (a / enCok) * 100 + '%';
    $('yaris-b').style.inlineSize = (satir / enCok) * 100 + '%';
    $('yaris-a').textContent = a + ' satır';
    $('yaris-b').textContent = satir + ' satır';
    D.sonuc($('yaris-sonuc'), a > satir ? 'iyi' : '', a > satir
      ? `${n} bileşende ilkeller ${a - satir} satır daha az. Üstelik hepsi aynı boşlukları kullanıyor.`
      : `${n} bileşen için ilkel kurmak daha pahalı. Tek sayfalık bir işte bunu dert etmeyebilirsin.`);
  }, '');

  /* 3. Üretim */
  const arayuzler = {
    form: {
      html: `<div class="box"><div class="stack">
          <div class="stack"><span>E-posta</span><div class="alan"></div></div>
          <div class="stack"><span>Parola</span><div class="alan"></div></div>
          <div class="cluster saga"><span class="parca">Kaydol</span></div>
        </div></div>`,
      agac: 'Box\n  Stack\n    Stack   etiket + alan\n    Stack   etiket + alan\n    Cluster   düğme',
      soz: 'Kayıt formu. İçteki Stack etiketi alanına bağlıyor, dıştaki grupları ayırıyor.'
    },
    slayt: {
      html: `<div class="box"><div class="sidebar">
          <div class="stack"><span class="parca">1</span><span class="parca">2</span><span class="parca">3</span></div>
          <div class="cover"><div>Müzik 7</div><div class="cover-main baslik">Makam nedir?</div><div class="cluster uclar"><span>Ünite 2</span><span>1 / 12</span></div></div>
        </div></div>`,
      agac: 'Box\n  Sidebar\n    Stack   slayt küçükleri\n    Cover   başlık ortada\n      Cluster   alt bilgi',
      soz: 'Slayt düzenleyici. Kap daralınca küçük resimler üste geçiyor, başlık yine kendi alanının ortasında kalıyor.'
    },
    diyalog: {
      html: `<div class="box"><div class="stack">
          <div class="cluster uclar"><strong>Kaydı sil</strong><span aria-hidden="true">✕</span></div>
          <p>Prova kaydı kalıcı olarak silinecek.</p>
          <div class="cluster saga"><span class="parca">Vazgeç</span><span class="parca">Sil</span></div>
        </div></div>`,
      agac: 'Box\n  Stack\n    Cluster   başlık + kapat\n    metin\n    Cluster   düğmeler',
      soz: 'Baştaki diyalog. Formdan farkı yalnızca içindekilerin sırası.'
    }
  };
  D.secim($('uretim-secim'), (d) => {
    const a = arayuzler[d];
    $('uretim-ic').innerHTML = a.html;
    $('uretim-agac').textContent = a.agac;
    D.sonuc($('uretim-sonuc'), 'iyi', a.soz);
  });
  D.kap($('uretim'));
})();
