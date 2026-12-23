(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Flex ve Grid */
  let n = 5;
  const f = $('iki-f'), g = $('iki-g');
  const w = (o) => o.getBoundingClientRect().width;
  const bak = () => {
    if (!f.children.length) return;
    const ilk = w(f.children[0]);
    let fark = 0;
    Array.from(f.children).forEach((o) => { const h = w(o) > ilk * 1.08; o.toggleAttribute('data-hata', h); if (h) fark += 1; });
    D.sonuc($('iki-sonuc'), fark ? 'kotu' : 'iyi', fark
      ? 'Flex\'te son satır artan yeri paylaştı, sütun hizası bozuldu. Grid\'de her kart kendi sütununda kaldı.'
      : 'Son satır dolu ya da tek satır var; bu durumda ikisi de aynı.');
  };
  const diz = () => { [f, g].forEach((k) => { k.innerHTML = Array.from({ length: n }, (_, i) => `<div>${i + 1}</div>`).join(''); }); bak(); };
  $('iki-ekle').addEventListener('click', () => { n = Math.min(12, n + 1); diz(); });
  $('iki-cikar').addEventListener('click', () => { n = Math.max(1, n - 1); diz(); });
  diz();
  D.kap($('iki-kap'), bak);

  /* 2. Sert sınır */
  const s = $('sert-k');
  let enaz = 250;
  const sBak = () => {
    const tas = Math.round(Math.max(...Array.from(s.children, (o) => o.getBoundingClientRect().right)) - s.getBoundingClientRect().right);
    s.toggleAttribute('data-tasti', tas > 1);
    const kap = Math.round(w(s));
    D.sonuc($('sert-sonuc'), tas > 1 ? 'kotu' : 'iyi', tas > 1
      ? `Kap ${kap}px, sütun en az ${enaz}px istiyor. ${tas}px taştı.`
      : kap < enaz ? `Kap ${kap}px, istenen ${enaz}px. min() küçük olanı, yani %100'ü seçti; taşma yok.` : `Kap ${kap}px, sütunlar en az ${enaz}px. Sığıyor.`);
  };
  D.secim($('sert-secim'), (d) => { s.dataset.tur = d; sBak(); });
  D.ayar($('sert-ayar'), (v) => { enaz = v; s.style.setProperty('--enaz', v); sBak(); });
  D.kap($('sert-kap'), sBak);

  /* 3. fit / fill */
  D.secim($('azoge-secim'), (d) => {
    $('azoge-k').dataset.tur = d;
    D.sonuc($('azoge-sonuc'), '', d === 'fit' ? 'Boş sütunlar çöktü, iki kart bütün satırı paylaştı.' : 'Boş sütunlar yerinde duruyor, kartlar kendi sütunlarında kaldı.');
  });

  /* 4. Kartlar */
  D.secim($('kartlar-secim'), (d) => {
    $('kartlar-k').style.alignItems = d;
    D.sonuc($('kartlar-sonuc'), d === 'stretch' ? 'iyi' : '', d === 'stretch' ? 'Satırdaki kartlar en uzunu kadar. Düğmeler aynı hizada.' : 'Her kart kendi içeriği kadar. Satırın altında düzensiz boşluklar kaldı.');
  });
  D.kap($('kartlar-kap'));
})();
