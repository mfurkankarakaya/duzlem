(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const tr = (n, k = 2) => n.toLocaleString('tr-TR', { maximumFractionDigits: k });
  const DO = 261.63;
  let saatler = [];
  const isaretle = (oge, t, s) => {
    saatler.push(setTimeout(() => { oge.setAttribute('data-caliyor', ''); setTimeout(() => oge.removeAttribute('data-caliyor'), s * 1000); }, t * 1000));
  };
  const sustur = () => { saatler.forEach(clearTimeout); saatler = []; };

  /* 1. Basamaklar */
  const kap = $('basamak');
  let r = 1.5;
  const soz = {
    '1.5': 'Tam beşli (3/2). Gitarda ve kemanda komşu tellerin akrabalığı buradan gelir. Bu site de bu oranı kullanıyor.',
    '1.125': 'Büyük ikili (9/8). Adımlar çok küçük; ardışık basamakları ayırt etmek zor.',
    '1.2': 'Küçük üçlü (6/5). Sakin bir ölçek, yoğun sayfalara uyar.',
    '1.25': 'Büyük üçlü (5/4). Dengeli, gazete gibi sayfalarda sık görülür.',
    '1.3333': 'Tam dörtlü (4/3). Belirgin ama abartısız basamaklar.',
    '1.618': 'Altın oran. Müzikteki adı yok, küçük altılıya (8/5) yakın düşer. Ünlü olması öteki oranlardan daha uyumlu olduğu anlamına gelmez.',
    '2': 'Oktav (2/1). Çok hızlı büyür; dördüncü basamak birincinin sekiz katıdır. Afiş için olur, metin sayfası için sert.'
  };
  const basamaklar = [-2, -1, 0, 1, 2, 3, 4];
  const kur = () => {
    kap.textContent = '';
    basamaklar.forEach((n) => {
      const px = 16 * Math.pow(r, n);
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Basamak ${n}, ${tr(px, 0)} piksel, sesini çal`);
      b.innerHTML = '<i></i><span></span>';
      b.firstChild.style.cssText = `inline-size:${px}px;block-size:${px}px`;
      b.lastChild.innerHTML = `s${n}<br>${tr(px, 0)}px`;
      b.addEventListener('click', () => { D.ses.nota(DO * Math.pow(r, n)); isaretle(b, 0, 0.35); });
      kap.append(b);
    });
  };
  D.secim($('oran-secim'), (d) => { sustur(); r = d === '1.3333' ? 4 / 3 : Number(d); kur(); D.sonuc($('oran-sonuc'), '', soz[d]); });
  $('oran-cal').addEventListener('click', () => {
    sustur();
    Array.from(kap.children).forEach((b, i) => { D.ses.nota(DO * Math.pow(r, basamaklar[i]), i * 0.42, 0.55); isaretle(b, i * 0.42, 0.4); });
  });

  /* 2. Toplama ve çarpma */
  let degerler = [];
  D.secim($('dizi-secim'), (d) => {
    sustur();
    degerler = [1, 2, 3, 4, 5, 6].map((k) => (d === 'topla' ? 1.5 * k : Math.pow(1.5, k)));
    const enCok = Math.pow(1.5, 6);
    $('dizi').textContent = '';
    degerler.forEach((v, i) => {
      const s = document.createElement('div');
      s.className = 'dizi__s';
      s.innerHTML = `<div class="dizi__c" style="inline-size:${(v / enCok) * 72}%">${tr(v)}</div><span>${i ? '× ' + tr(v / degerler[i - 1]) : ''}</span>`;
      $('dizi').append(s);
    });
    D.sonuc($('dizi-sonuc'), '', d === 'topla'
      ? 'Fark hep aynı, oran gittikçe küçülüyor: 2, 1,5, 1,33, 1,25, 1,2. Bunlar oktav, beşli, dörtlü, büyük üçlü ve küçük üçlü.'
      : 'Fark büyüyor, oran hep 1,5. Her adım bir beşli. Modüler ölçek budur.');
  });
  $('dizi-cal').addEventListener('click', () => {
    sustur();
    $('dizi').querySelectorAll('.dizi__c').forEach((c, i) => { D.ses.nota((degerler[i] / 1.5) * 130.81, i * 0.45, 0.6); isaretle(c, i * 0.45, 0.42); });
  });

  /* 3. Yazı */
  D.ayar($('yazi-ayar'), (v) => {
    $('yazi').style.setProperty('--r', v);
    D.sonuc($('yazi-sonuc'), '', `Başlık ${tr(v * v)}rem, ara başlık ${tr(v)}rem, dipnot ${tr(1 / v)}rem. ` + (v < 1.2 ? 'Basamaklar birbirine karışıyor, başlık zor seçiliyor.' : v > 1.75 ? 'Başlık sayfayı ele geçirdi, dipnot okunmaz olmaya başladı.' : 'Düzeyler rahat ayrılıyor.'));
  }, '');
})();
