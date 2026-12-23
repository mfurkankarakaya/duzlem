(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const tr = (n, k = 0) => n.toLocaleString('tr-TR', { maximumFractionDigits: k });
  const capVar = window.CSS && CSS.supports('width', '1cap');

  /* Yazı tipinin gerçek ölçüleri: taban çizgisine oturan boş kutularla */
  const olcum = (oge) => {
    const kutu = (h) => {
      const i = document.createElement('i');
      i.style.cssText = `display:inline-block;inline-size:0;block-size:${h}`;
      oge.append(i);
      const r = i.getBoundingClientRect();
      i.remove();
      return r;
    };
    const t = kutu('0');
    return { taban: t.bottom, ex: kutu('1ex').height, cap: capVar ? kutu('1cap').height : parseFloat(getComputedStyle(oge).fontSize) * 0.72 };
  };
  const cizgi = (sarmal, liste) => {
    // Dar ekranda adlar yazının üstüne biner; yalnız çizgiler kalsın
    const ic = sarmal.firstElementChild.getBoundingClientRect(), dis = sarmal.getBoundingClientRect();
    const ad_ = ic.left - dis.left > 90;
    D.katman(sarmal).sil();
    const k = sarmal.querySelector(':scope > .izler'), u = sarmal.getBoundingClientRect().top;
    k.innerHTML = liste.map(([ad, y]) => `<div class="rehber-c" data-ad="${ad}" style="inset-block-start:${y - u}px">${ad_ ? `<span>${ad}</span>` : ''}</div>`).join('');
  };

  /* 1. Boy */
  const s = $('boy-s'), ikon = s.querySelector('svg'), yazi = s.querySelector('span');
  let boy = '1em', kucuk = false;
  const bak = () => {
    const m = olcum(s);
    cizgi($('boy'), [['taban', m.taban], ['x boyu', m.taban - m.ex], ['büyük harf', m.taban - m.cap]]);
    const h = ikon.getBoundingClientRect().height;
    const hedef = kucuk ? m.ex : m.cap;
    const f = h - hedef;
    const ad = kucuk ? 'x harfinden' : 'büyük harften';
    const iyi = Math.abs(f) < Math.max(1.5, hedef * 0.04);
    D.sonuc($('boy-sonuc'), iyi ? 'iyi' : 'kotu', `İkon ${tr(h)}px, ${kucuk ? 'x harfi' : 'büyük harf'} ${tr(hedef)}px. ` + (iyi ? 'Neredeyse aynı boyda.' : `İkon ${ad} ${tr(Math.abs(f))}px ${f > 0 ? 'uzun' : 'kısa'}.`) + (boy === '1cap' && !capVar ? ' Bu tarayıcı cap birimini tanımıyor, yedek olarak 0.75em kullanıldı.' : ''));
  };
  D.secim($('boy-secim'), (d) => {
    boy = d;
    const v = d === '1cap' && !capVar ? '0.75em' : d;
    ikon.style.inlineSize = v;
    ikon.style.blockSize = v;
    bak();
  });
  D.secim($('boy-font'), (d) => { s.style.fontFamily = d; bak(); });
  D.acKapa($('boy-kucuk'), (d) => { kucuk = d.kucuk; yazi.textContent = kucuk ? 'kapat' : 'Kapat'; bak(); });
  D.ayar($('boy-ayar'), (v) => { $('boy').style.setProperty('--b', v); bak(); });
  D.izle($('boy'), bak);

  /* 2. Taban */
  const t = $('taban-k');
  let hiza = 'baseline', buyuk = false;
  const tBak = () => {
    const yer = t.querySelector('.taban__s'), i = t.querySelector('svg');
    i.style.verticalAlign = hiza;
    const m = olcum(yer);
    cizgi(t, [['taban', m.taban], ['büyük harf', m.taban - m.cap]]);
    const r = i.getBoundingClientRect();
    const alt = Math.round(r.bottom - m.taban), ust = Math.round(m.taban - m.cap - r.top);
    const denge = Math.abs(alt - ust) <= 3;
    D.sonuc($('taban-sonuc'), denge ? 'iyi' : buyuk || hiza !== 'baseline' ? 'kotu' : 'iyi',
      `İkon tabanın ${alt > 0 ? alt + 'px altına sarkıyor' : alt < 0 ? -alt + 'px üstünde duruyor' : 'tam üstünde'}, büyük harfin üstünden ${ust >= 0 ? ust + 'px taşıyor' : -ust + 'px aşağıda'}. ${denge ? 'Üstte ve altta dengeli.' : 'Dengesiz.'}`);
  };
  D.acKapa($('taban-buyuk'), (d) => { buyuk = d.buyuk; t.toggleAttribute('data-buyuk', buyuk); tBak(); });
  D.secim($('taban-secim'), (d) => { hiza = d; tBak(); });
  D.izle(t, tBak);

  /* 3. Aralık */
  const X = '<svg viewBox="0 0 10 10" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1,1 9,9 M9,1 1,9"/></svg>';
  const d = $('aralik-d');
  let tur = 'dogal', durum = {};
  const aCiz = () => {
    d.dataset.tur = tur;
    d.dir = durum.rtl ? 'rtl' : 'ltr';
    d.innerHTML = X + ' ' + (durum.yalniz ? '' : durum.rtl ? 'إغلاق' : 'Kapat');
    const c = D.katman($('aralik-k'));
    c.sil();
    const i = d.querySelector('svg').getBoundingClientRect(), m = parseFloat(getComputedStyle(d.querySelector('svg'))[durum.rtl ? 'marginLeft' : 'marginRight']);
    const metin = Array.from(d.childNodes).find((n) => n.nodeType === 3 && n.textContent.trim());
    let bosluk = 0;
    if (metin) {
      const a = document.createRange();
      const ham = metin.textContent, b = ham.length - ham.trimStart().length;
      a.setStart(metin, b);
      a.setEnd(metin, ham.length);
      const y = a.getBoundingClientRect();
      bosluk = durum.rtl ? i.left - y.right : y.left - i.right;
      c.ciz(durum.rtl ? y.right : i.right, i.top, bosluk, i.height);
    } else if (m > 0) {
      bosluk = m;
      c.ciz(durum.rtl ? i.left - m : i.right, i.top, m, i.height, 'fazla');
    }
    const kotu = durum.yalniz && tur === 'flex';
    D.sonuc($('aralik-sonuc'), kotu ? 'kotu' : 'iyi', kotu
      ? `Yazı yok ama ${tr(bosluk)}px boşluk duruyor, ikon ortada değil. CSS, yanında yazı olmayan ikonu ayırt edemez; bu durumda sınıfı kaldır.`
      : durum.yalniz ? 'Boşluk karakteri satır sonunda kendiliğinden yok oldu. İkon ortada.'
        : `Aralık ${tr(bosluk)}px. ${tur === 'flex' ? 'Değeri sen belirledin.' : 'Bir sözcük boşluğu kadar.'}${durum.rtl ? ' Yön değişti, boşluk yine araya düştü.' : ''}`);
  };
  D.acKapa($('aralik-ac'), (x) => { durum = x; aCiz(); });
  D.secim($('aralik-secim'), (x) => { tur = x; aCiz(); });
  D.izle($('aralik-k'), aCiz);
})();
