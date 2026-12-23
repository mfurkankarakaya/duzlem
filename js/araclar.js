/* Deney araçları: ayarlanabilir kap, seçim grubu, sonuç satırı, boşluk izleri */
(function () {
  'use strict';

  const D = window.Duzlem;

  /* Boyut izleyici. Çizim bir sonraki kareye bırakılır ki döngüye girmesin. */
  D.izle = (ogeler, is) => {
    let bekliyor = false;
    const sor = () => {
      if (bekliyor) return;
      bekliyor = true;
      requestAnimationFrame(() => { bekliyor = false; is(); });
    };
    if ('ResizeObserver' in window) {
      const g = new ResizeObserver(sor);
      [].concat(ogeler).forEach((o) => g.observe(o));
    } else {
      addEventListener('resize', sor);
    }
    sor();
    return sor;
  };

  /* Seçim grubu: düğmelerden biri basılı kalır */
  D.secim = (grup, is) => {
    const dugmeler = Array.from(grup.querySelectorAll('button'));
    grup.addEventListener('click', (e) => {
      const d = e.target.closest('button');
      if (!d) return;
      dugmeler.forEach((x) => x.setAttribute('aria-pressed', String(x === d)));
      is(d.dataset.deger, d);
    });
    const ilk = dugmeler.find((x) => x.getAttribute('aria-pressed') === 'true') || dugmeler[0];
    is(ilk.dataset.deger, ilk);
  };

  /* Birbirinden bağımsız aç/kapa düğmeleri: is({ ad: true/false, ... }) */
  D.acKapa = (grup, is) => {
    const d = Array.from(grup.querySelectorAll('button'));
    const oku = () => is(Object.fromEntries(d.map((x) => [x.dataset.deger, x.getAttribute('aria-pressed') === 'true'])));
    grup.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      oku();
    });
    oku();
  };

  D.$ = (id) => document.getElementById(id);

  /* Sonuç satırı: metin değişmediyse ekran okuyucuyu yeniden konuşturma */
  D.sonuc = (oge, durum, metin) => {
    oge.dataset.durum = durum;
    if (oge.textContent !== metin) oge.textContent = metin;
  };

  /* Kaydırıcı: <div class="ayar"> içindeki input ve output'u bağlar */
  D.ayar = (kutu, is, birim = 'px') => {
    const g = kutu.querySelector('input');
    const c = kutu.querySelector('output');
    const oku = () => { c.textContent = Number(g.value).toLocaleString('tr-TR') + birim; is(Number(g.value)); };
    g.addEventListener('input', oku);
    oku();
    return { koy(v) { g.value = v; oku(); } };
  };

  /* İzler: ölçülen boşlukların üstüne boyanan parçalar.
     Ayrı bir katmana çizilir, böylece "* + *" ve ":last-child" gibi seçicileri etkilemez. */
  D.katman = (sarmal) => {
    let k = sarmal.querySelector(':scope > .izler');
    if (!k) {
      k = document.createElement('div');
      k.className = 'izler';
      k.setAttribute('aria-hidden', 'true');
      sarmal.append(k);
    }
    const temel = () => sarmal.getBoundingClientRect();
    return {
      sil() { k.textContent = ''; },
      ciz(sol, ust, en, boy, tur, etiket) {
        if (en < 0.5 || boy < 0.5) return;
        const t = temel();
        const i = document.createElement('div');
        i.className = 'iz';
        if (tur) i.dataset.tur = tur;
        // Ekrandan ölçülen koordinatlar fizikseldir; burada left/top doğru araçtır
        i.style.cssText = `left:${sol - t.left}px;top:${ust - t.top}px;width:${en}px;height:${boy}px`;
        // Uzun etiket ("1.5rem = 28px") sığmazsa yalnız piksel değeri yazılır
        const yazi = [].concat(etiket || []).find((e) => en >= String(e).length * 9.5 + 8);
        if (yazi && boy >= 15) i.textContent = yazi;
        k.append(i);
      }
    };
  };

  /* 28 → ["1.5rem = 28px", "28px"]. rem yalnız yuvarlak bir değere denk gelince yazılır. */
  D.kokYazi = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  D.olcuYaz = (px) => {
    const rem = px / D.kokYazi();
    const yakin = Math.round(rem * 4) / 4;
    const p = Math.round(px) + 'px';
    return yakin > 0 && Math.abs(rem - yakin) < 0.03 ? [`${yakin}rem = ${p}`, p] : [p];
  };

  /* Bir kaptaki çocukların arasındaki dikey boşlukları bulur */
  D.aralar = (kap) => {
    const c = Array.from(kap.children);
    const s = [];
    for (let i = 1; i < c.length; i += 1) {
      const a = c[i - 1].getBoundingClientRect();
      const b = c[i].getBoundingClientRect();
      s.push({ sol: b.left, ust: a.bottom, en: b.width, boy: b.top - a.bottom });
    }
    return s;
  };

  /* Ayarlanabilir kap: <div data-kap data-genislik="480" data-en-az="180"> içerik </div>
     Fare, dokunma ve klavye (kaydırıcı) ile daralır. */
  D.kap = (oge, is) => {
    const enAz = Number(oge.dataset.enAz || 180);
    let istenen = Number(oge.dataset.genislik || 480);

    const satir = D.yap('<div class="kap-satiri"><div class="kap"></div><div class="kap__tutamac" aria-hidden="true"></div></div>');
    const cetvel = D.yap('<div class="cetvel" aria-hidden="true"></div>');
    const sahne = oge.parentElement;
    oge.replaceWith(satir);
    satir.before(cetvel);
    const kap = satir.firstElementChild;
    const tutamac = satir.lastElementChild;
    kap.append(oge);

    const kimlik = 'kap-' + (oge.id || Math.random().toString(36).slice(2, 7));
    const ayar = D.yap(`<div class="ayar"><label for="${kimlik}">Kabın genişliği</label><input type="range" id="${kimlik}" step="1"><output for="${kimlik}"></output></div>`);
    sahne.nextElementSibling.prepend(ayar);
    const g = ayar.querySelector('input');
    const c = ayar.querySelector('output');

    const uygula = () => {
      const stil = getComputedStyle(sahne);
      const yer = Math.floor(sahne.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight) - tutamac.offsetWidth - 2);
      const enCok = Math.max(enAz, yer);
      const w = Math.round(Math.min(Math.max(istenen, enAz), enCok));
      g.min = enAz;
      g.max = enCok;
      g.value = w;
      c.textContent = w + 'px';
      kap.style.inlineSize = w + 'px';
      if (cetvel.dataset.son !== String(enCok)) {
        cetvel.dataset.son = enCok;
        cetvel.textContent = '';
        for (let x = 100; x < enCok + 40; x += 100) {
          const s = document.createElement('span');
          s.style.insetInlineStart = x + 'px';
          s.textContent = x;
          cetvel.append(s);
        }
      }
      if (is) is(w);
    };

    g.addEventListener('input', () => { istenen = Number(g.value); uygula(); });

    let fark = null;
    tutamac.addEventListener('pointerdown', (e) => {
      fark = kap.clientWidth - e.clientX;
      tutamac.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    tutamac.addEventListener('pointermove', (e) => {
      if (fark === null) return;
      istenen = e.clientX + fark;
      uygula();
    });
    const birak = () => { fark = null; };
    tutamac.addEventListener('pointerup', birak);
    tutamac.addEventListener('pointercancel', birak);

    D.izle(sahne, uygula);
    uygula();
    return { kap, koy(w) { istenen = w; uygula(); } };
  };
})();
