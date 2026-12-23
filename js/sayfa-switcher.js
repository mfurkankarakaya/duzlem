(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const sayi = (n) => Math.round(n).toLocaleString('tr-TR').replace('-', '−');

  /* 1. Formül */
  const m = $('makas');
  let esik = 320, w = 440;
  const mBak = () => {
    const f = (esik - w) * 999;
    $('makas-formul').innerHTML = `(${esik}px − <b>${w}px</b>) × 999 = ${sayi(f)}px`;
    D.sonuc($('makas-sonuc'), '', f > 0 ? 'Sonuç dev bir artı. Her öğe bütün satırı istiyor, alt alta dizildiler.' : f < 0 ? 'Sonuç eksi, tarayıcı 0 sayıyor. Öğeler yeri eşit paylaşıyor.' : 'Tam eşikte. Sonuç 0, öğeler yan yana.');
  };
  D.kap($('makas-kap'), () => { w = Math.round(m.getBoundingClientRect().width); mBak(); });
  D.ayar($('makas-esik'), (v) => { esik = v; m.style.setProperty('--esik', v + 'px'); mBak(); });

  /* 2. Arada kalan */
  const s = $('ara-s'), a = $('ara-m');
  const ust = (o) => o.getBoundingClientRect().top;
  const aBak = () => {
    const c = Array.from(s.children);
    const g = c.map((o) => o.getBoundingClientRect().width);
    const arada = g[2] > g[0] * 1.3;
    c[2].toggleAttribute('data-hata', arada);
    const altalta = ust(a.children[1]) > ust(a.children[0]) + 2;
    D.sonuc($('ara-sonuc'), arada ? 'kotu' : 'iyi', arada
      ? 'Sıradan sarmada Tenor tek başına kaldı ve ötekilerden geniş. Switcher aynı kapta üçünü eşit tutuyor.'
      : altalta ? 'İkisi de tek sütunda. Kabı genişlet.' : 'İkisi de tek satırda. Kabı daralt.');
  };
  D.kap($('ara-kap'), aBak);

  /* 3. Adet */
  let n = 4, kural = {};
  const kap = $('adet-k');
  const diz = () => {
    kap.textContent = '';
    for (let i = 0; i < n; i += 1) {
      const o = document.createElement('div');
      o.innerHTML = `${i + 1}<small>sondan ${n - i}.</small>`;
      kap.append(o);
    }
    kap.querySelectorAll('#adet-k > :nth-last-child(n + 5)').forEach((o) => o.toggleAttribute('data-secili', kural.sorgu));
    const g = kural.genis && !(kural.sorgu && n > 4) && n > 1 ? ' İkinci öğe ötekilerin iki katı pay alıyor.' : '';
    D.sonuc($('adet-sonuc'), !kural.sorgu && n > 4 ? 'kotu' : 'iyi', kural.sorgu
      ? n > 4 ? `${n} öğe var. Beyaz olanlar sondan beşinci ve öncesi (${n - 4} tane); kalan 4 öğeyi "~ *" yakaladı.` : `${n} öğe var. Sondan beşinci yok, kural kimseyi seçmedi.${g}`
      : `Sayı sınırı kapalı, ${n} öğe aynı satırda.${n > 4 ? ' Sıkışmaya başladılar.' : ''}${g}`);
  };
  $('adet-ekle').addEventListener('click', () => { n = Math.min(8, n + 1); diz(); });
  $('adet-cikar').addEventListener('click', () => { n = Math.max(1, n - 1); diz(); });
  D.acKapa($('adet-ac'), (k) => { kural = k; kap.toggleAttribute('data-sorgu', k.sorgu); kap.toggleAttribute('data-genis', k.genis); diz(); });
})();
