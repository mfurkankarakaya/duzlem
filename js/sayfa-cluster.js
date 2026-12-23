(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const usuller = ['düyek', 'aksak', 'sofyan', 'yürük semai', 'curcuna', 'devrihindi', 'semai', 'Türk aksağı', 'nim sofyan', 'zeybek', 'evfer', 'raks aksağı'];
  const parca = (t) => `<span class="parca">${t}</span>`;

  /* 1. Kuşaklar: gerçek margin değerleri boyanır */
  const k = $('kusak-k'), ic = k.querySelector('.kusak__ic');
  ic.innerHTML = usuller.slice(0, 8).map(parca).join(' ');
  const soz = {
    inline: 'Satır atlayınca başta girinti kalıyor, satırların arasında ise neredeyse hiç boşluk yok. HTML\'deki boşluk karakteri de aralığa ekleniyor.',
    tekyon: 'Satır başları düzeldi. Ama her satırın sonunda ve en altta fazladan boşluk var; kabın iç boşluğuyla toplanıp dengesizlik yaratıyor.',
    negatif: 'Aralar ve kenarlar doğru. Bedeli: her öğeye yarım boşluk, kaba eksi yarım boşluk, fazladan bir sarmalayıcı öğe ve bazı ekranlarda beliren yatay kaydırma çubuğu.',
    gap: 'Tek satır. Boşluk yalnız öğelerin arasında, kenarlarda hiç yok. Hesap tarayıcının işi.'
  };
  const ciz = () => {
    const tur = k.dataset.tur;
    const c = D.katman(k);
    c.sil();
    const o = Array.from(ic.children).map((x) => ({ r: x.getBoundingClientRect(), s: getComputedStyle(x) }));
    const sag = k.getBoundingClientRect().right - parseFloat(getComputedStyle(k).paddingRight);
    o.forEach((a, i) => {
      const onceki = o[i - 1], sonraki = o[i + 1];
      const satirBasi = !onceki || Math.abs(onceki.r.top - a.r.top) > 4;
      const satirSonu = !sonraki || Math.abs(sonraki.r.top - a.r.top) > 4;
      const sonSatir = !o.slice(i).some((x) => x.r.top - a.r.top > 4);
      const ml = parseFloat(a.s.marginLeft), mr = parseFloat(a.s.marginRight), mb = parseFloat(a.s.marginBottom);
      if (tur === 'gap') { if (!satirSonu) c.ciz(a.r.right, a.r.top, sonraki.r.left - a.r.right, a.r.height); return; }
      if (tur === 'negatif') { if (!satirSonu) c.ciz(a.r.right, a.r.top, sonraki.r.left - a.r.right, a.r.height); return; }
      if (ml > 0) c.ciz(a.r.left - ml, a.r.top, ml, a.r.height, satirBasi ? 'fazla' : '');
      if (mr > 0) c.ciz(a.r.right, a.r.top, Math.min(mr, sag - a.r.right + mr), a.r.height, satirSonu ? 'fazla' : '');
      if (mb > 0 && sonSatir) c.ciz(a.r.left, a.r.bottom, a.r.width, mb, 'fazla');
    });
  };
  D.secim($('kusak-secim'), (d) => { k.dataset.tur = d; ciz(); D.sonuc($('kusak-sonuc'), d === 'gap' ? 'iyi' : d === 'negatif' ? '' : 'kotu', soz[d]); });
  D.kap($('kusak'), ciz);
  D.izle(k, ciz);

  /* 2. Hizalama */
  let n = 7;
  const h = $('hizali');
  const hs = { 'flex-start': 'Başlangıca dayalı. Satır sonları metindeki gibi düzensiz.', center: 'Her satır kendi içinde ortalı.', 'flex-end': 'Sona dayalı. Form düğmeleri için sık kullanılır.', 'space-between': 'Artan yer araya dağıldı, uçlar kenara dayandı. Son satırda az öğe kalınca aralar çok açılabilir.' };
  const diz = () => { h.innerHTML = usuller.slice(0, n).map(parca).join(''); };
  D.secim($('hiza-secim'), (d) => { h.style.justifyContent = d; D.sonuc($('hiza-sonuc'), '', hs[d]); });
  $('hiza-ekle').addEventListener('click', () => { n = Math.min(usuller.length, n + 1); diz(); });
  $('hiza-cikar').addEventListener('click', () => { n = Math.max(1, n - 1); diz(); });
  diz();
  D.kap($('hiza-kap'));

  /* 3. Sayfa başlığı */
  const b = ['Konserler', 'Provalar', 'Kadro', 'İletişim'].map(parca).join('');
  const logo = '<span class="logo">Ezgi Korosu</span>';
  const u = $('ustb-ic');
  const uBak = () => {
    const l = u.querySelector('.logo').getBoundingClientRect();
    const p = Array.from(u.querySelectorAll('.parca'), (x) => x.getBoundingClientRect());
    const yaninda = p.filter((r) => r.top < l.bottom - 2).length;
    const s = yaninda === p.length ? ['iyi', 'Hepsi tek satırda, logo bir uçta. Kabı daralt.']
      : yaninda === 0 ? ['iyi', 'Menünün tamamı logonun altına indi.']
        : ['kotu', `Menü bölündü: ${yaninda} bağlantı logonun yanında, ${p.length - yaninda} tanesi altında.`];
    D.sonuc($('ustb-sonuc'), s[0], s[1]);
  };
  D.secim($('ustb-secim'), (d) => {
    u.innerHTML = d === 'ic' ? `<div class="kume-d">${logo}<div class="kume-i">${b}</div></div>` : `<div class="kume-d">${logo}${b}</div>`;
    uBak();
  });
  D.kap($('ustb'), uBak);
})();
