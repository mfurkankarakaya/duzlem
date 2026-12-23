(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Dayanıklılık */
  const metin = ['Bahar konseri', 'Bahar konseri bu yıl okul bahçesinde. Oturma yeri sınırlı.', 'Bahar konseri bu yıl okul bahçesinde yapılacak. Oturma yeri sınırlı olduğu için erken gelmeni öneriyoruz. Yağmur yağarsa program spor salonuna alınacak ve saat aynı kalacak. Çalgısını getirenler yarım saat önce akort için gelsin.'];
  const a = $('dayan').querySelector('.dayan__a'), b = $('dayan').querySelector('.dayan__b');
  const dayanBak = () => {
    const k = a.getBoundingClientRect(), i = a.firstChild.getBoundingClientRect();
    const f = Math.round(k.top - i.top);
    a.toggleAttribute('data-tasti', f > 0);
    D.sonuc($('dayan-sonuc'), f > 0 ? 'kotu' : 'iyi', f > 0
      ? `İlk kapakta metin üstten de alttan da ${f}px taştı. İkinci kapak metinle birlikte uzadı.`
      : 'İki kapak da ortalıyor. Metni uzatmayı dene.');
  };
  D.secim($('dayan-secim'), (d) => { a.firstChild.textContent = metin[d]; b.firstChild.textContent = metin[d]; dayanBak(); });
  D.izle([a, b], dayanBak);

  /* 2. Yaylar */
  const y = $('yay-k');
  const yayCiz = () => {
    const c = D.katman($('yay'));
    c.sil();
    const o = y.querySelector('.yay__o');
    if (!o) return;
    const s = getComputedStyle(y), k = y.getBoundingClientRect(), r = o.getBoundingClientRect();
    const once = o.previousElementSibling, sonra = o.nextElementSibling;
    const ust = once ? once.getBoundingClientRect().bottom : k.top + parseFloat(s.borderTopWidth) + parseFloat(s.paddingTop);
    const alt = sonra ? sonra.getBoundingClientRect().top : k.bottom - parseFloat(s.borderBottomWidth) - parseFloat(s.paddingBottom);
    const u = r.top - ust, l = alt - r.bottom;
    // Başlığın ve altlığın kendi sabit payı yaydan ayrı çizilir
    const pu = once ? parseFloat(getComputedStyle(once).marginBottom) : 0;
    const pl = sonra ? parseFloat(getComputedStyle(sonra).marginTop) : 0;
    const yu = Math.max(0, u - pu), yl = Math.max(0, l - pl);
    const et = (v) => [`auto: ${Math.round(v)}px`, `${Math.round(v)}px`];
    if (pu) c.ciz(r.left, ust, r.width, pu - 2, '', ['sabit pay']);
    if (pl) c.ciz(r.left, alt - pl + 2, r.width, pl - 2, '', ['sabit pay']);
    c.ciz(r.left, ust + pu, r.width, yu, '', et(yu));
    c.ciz(r.left, r.bottom, r.width, yl, '', et(yl));
    const kim = (e, v) => (e ? v : 'kabın kenarına');
    D.sonuc($('yay-sonuc'), 'iyi', `Üstteki yay ${kim(once, 'başlığa')}, alttaki ${kim(sonra, 'altlığa')} dayanıyor. İkisi de ${Math.round(yu)}px açıldı.` + (once && !sonra || !once && sonra ? ' Öğe kabın değil, kalan yerin ortasında.' : ''));
  };
  D.acKapa($('yay-ac'), (d) => {
    y.innerHTML = (d.ust ? '<div class="parca">Başlık</div>' : '') + '<div class="parca yay__o">Asıl öğe</div>' + (d.alt ? '<div class="parca">Altlık</div>' : '');
    yayCiz();
  });
  D.ayar($('yay-ayar'), (v) => { y.style.setProperty('--boy', v); yayCiz(); }, 'rem');
  D.izle(y, yayCiz);

  /* 3. Kompozisyon */
  D.secim($('kompoze-secim'), (d) => {
    document.querySelector('.acilis-k__orta').dataset.tur = d;
    D.sonuc($('kompoze-sonuc'), '', d === 'center' ? 'Cover dikeyde, Center yatayda ortaladı. Üst satır bir Cluster.' : 'Yalnız Cover var: öğe dikeyde ortada, yatayda bütün genişliği kaplıyor.');
  });
  D.kap($('kompoze-kap'));
})();
