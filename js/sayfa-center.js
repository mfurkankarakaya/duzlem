(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Ezilen boşluk */
  const ezme = $('ezme').querySelector('.ezme');
  const ez = () => {
    const c = D.katman($('ezme'));
    c.sil();
    D.aralar(ezme).forEach((a) => {
      const k = ezme.children[0].getBoundingClientRect();
      if (a.boy > 1) c.ciz(k.left, a.ust, k.width, a.boy, '', D.olcuYaz(a.boy));
      else c.ciz(k.left, a.ust - 3, k.width, 6, 'fazla');
    });
  };
  const e = {
    yok: ['', 'Üç öğe, iki eşit aralık. Ortadaki başlangıç kenarına dayalı.'],
    kisa: ['kotu', 'Ortalandı, ama üstündeki boşluk gitti. Baştaki 0, Stack\'in verdiği margin-block-start değerini sildi.'],
    mantik: ['iyi', 'Ortalandı ve iki aralık da yerinde. Kural yalnız yatay eksene dokundu.']
  };
  D.secim($('ezme-secim'), (d) => { ezme.dataset.kural = d; ez(); D.sonuc($('ezme-sonuc'), e[d][0], e[d][1]); });
  D.izle(ezme, ez);

  /* 2. Satır başları */
  const goz = $('goz').querySelector('.goz');
  const gozCiz = () => {
    const k = D.katman($('goz'));
    k.sil();
    const t = $('goz').getBoundingClientRect();
    const a = document.createRange();
    a.selectNodeContents(goz);
    const s = Array.from(a.getClientRects()).filter((r) => r.width > 1);
    const n = s.map((r) => [r.left - t.left - 9, r.top - t.top + r.height / 2]);
    $('goz').querySelector('.izler').innerHTML = `<svg><polyline points="${n.map((p) => p.join(',')).join(' ')}"/>${n.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5"/>`).join('')}</svg>`;
    const x = n.map((p) => p[0]);
    const fark = Math.round(Math.max(...x) - Math.min(...x));
    D.sonuc($('goz-sonuc'), fark > 3 ? 'kotu' : 'iyi', fark > 3
      ? `Satır başları ${fark}px'lik bir aralıkta geziniyor. Göz her satırda yeniden arıyor.`
      : 'Bütün satırlar aynı yerden başlıyor. Göz hep aynı hizaya dönüyor.');
  };
  D.secim($('goz-secim'), (d) => { goz.dataset.tur = d; gozCiz(); });
  D.izle(goz, gozCiz);

  /* 3. Kenar payı */
  const pay = $('pay-o');
  const payBak = () => {
    const s = getComputedStyle(pay);
    const kap = pay.parentElement.getBoundingClientRect();
    const r = pay.getBoundingClientRect();
    const i = document.createElement('i');
    i.style.cssText = 'position:absolute;visibility:hidden;inline-size:24ch;padding:0';
    pay.append(i);
    const olcu = i.getBoundingClientRect().width;
    i.remove();
    const icerik = r.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
    const ch = Math.round((icerik / olcu) * 24);
    const kenar = Math.round(r.left - kap.left + parseFloat(s.paddingLeft));
    const tur = pay.dataset.tur;
    const dar = kap.width < olcu + 60;
    let d = '', m = `Metin ${ch}ch genişliğinde, kenara uzaklığı ${kenar}px. `;
    if (tur === 'yok') { d = kenar < 4 ? 'kotu' : ''; m += kenar < 4 ? 'Metin kenara yapıştı.' : 'Geniş kapta sorun görünmüyor, daralt.'; }
    else if (tur === 'ic') { d = ch < 24 && !dar ? 'kotu' : ''; m += dar ? 'Pay korunuyor.' : 'Yer bol olduğu hâlde metin 24ch\'ye ulaşamadı, pay ölçünün içinden yendi.'; }
    else { d = 'iyi'; m += dar ? 'Yer az, metin küçüldü ama pay korunuyor.' : 'Ölçü tam, pay dışarıda.'; }
    D.sonuc($('pay-sonuc'), d, m);
  };
  D.secim($('pay-secim'), (d) => { pay.dataset.tur = d; payBak(); });
  D.kap($('pay-kap'), payBak);

  /* 4. İçten ortalama */
  D.secim($('icten-secim'), (d) => {
    $('icten').toggleAttribute('data-acik', !!d);
    D.sonuc($('icten-sonuc'), '', d ? 'Resim ve düğme kendi genişlikleriyle ortalandı. Paragraf yerinde, yazısı hâlâ başlangıca dayalı.' : 'Sütun ortada, içindekiler başlangıç kenarında.');
  });
})();
