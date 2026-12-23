(function () {
  'use strict';
  const D = window.Duzlem;

  document.querySelectorAll('[data-harita]').forEach((liste) => {
    liste.innerHTML = D.konular.filter((k) => k.grup === liste.dataset.harita).map((k) => {
      const ad = k.ad + (k.tr ? ` <span class="karsilik">${k.tr}</span>` : '');
      const ic = `<svg viewBox="0 0 96 64" aria-hidden="true">${k.cizim}</svg>
        <span class="konu__metin"><span class="konu__ad">${ad}</span>${k.ozet}${k.hazir ? '' : '<br>Hazırlanıyor'}</span>`;
      return k.hazir
        ? `<li><a class="konu" href="${D.adres(k)}">${ic}</a></li>`
        : `<li><div class="konu konu-bekliyor">${ic}</div></li>`;
    }).join('');
  });

  const koro = document.getElementById('koro');
  const sonuc = document.getElementById('koro-sonuc');
  const ust = (s) => koro.querySelector(s).getBoundingClientRect().top;
  D.kap(koro, () => {
    const yan = ust('.koro__ana') <= ust('.koro__yan') + 2;
    const sutun = new Set(Array.from(koro.querySelectorAll('.koro__kartlar span'), (e) => Math.round(e.getBoundingClientRect().left))).size;
    D.sonuc(sonuc, 'iyi', `${yan ? 'Yan sütun yanda' : 'Yan sütun yukarıda, tam genişlikte'}, kartlar ${sutun} sütun.`);
  });
})();
