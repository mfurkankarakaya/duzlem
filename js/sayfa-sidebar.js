(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const tr = (n, k = 1) => n.toLocaleString('tr-TR', { maximumFractionDigits: k });

  /* 1. Çekişme */
  const c = $('cekis'), y = c.children[0], a = c.children[1];
  let g = 1;
  const cBak = () => {
    const w = y.getBoundingClientRect().width, v = a.getBoundingClientRect().width;
    y.lastChild.textContent = tr(w, 1) + 'px';
    a.lastChild.textContent = tr(v, 1) + 'px';
    const bos = c.getBoundingClientRect().width - 176;
    const pay = w - 160;
    D.sonuc($('cekis-sonuc'), g === 999 ? 'iyi' : '', `Paylaşılacak boş yer ${tr(bos, 0)}px. Yan öğeye bunun ${g + 1}'de 1'i, yani ${tr(pay, pay < 10 ? 1 : 0)}px düştü.` + (g === 999 ? ' Neredeyse hiç: yan öğe ideal genişliğinde kaldı.' : ''));
  };
  D.secim($('cekis-secim'), (d) => { g = Number(d); a.style.flexGrow = d; cBak(); });
  D.izle(c, cBak);

  /* 2. Kırılma */
  const k = $('kirilma-k');
  let yan = 100, min = 50, tahmin = 400;
  const nokta = () => (yan + 16) / (1 - min / 100);
  const kBak = (w) => {
    const alt = k.children[1].getBoundingClientRect().top > k.children[0].getBoundingClientRect().top + 2;
    D.sonuc($('kirilma-sonuc'), '', alt ? `${Math.round(w)}px kapta alta indi, ikisi de tam genişlikte.` : `${Math.round(w)}px kapta yan yana.`);
  };
  const kk = D.kap($('kirilma-kap'), kBak);
  const tazele = () => kBak(kk.kap.clientWidth);
  D.ayar($('kirilma-yan'), (v) => { yan = v; k.style.setProperty('--yan', v + 'px'); tazele(); });
  D.ayar($('kirilma-min'), (v) => { min = v; k.style.setProperty('--min', v + '%'); tazele(); }, '%');
  D.ayar($('kirilma-tahmin'), (v) => { tahmin = v; });
  $('kirilma-dene').addEventListener('click', () => {
    const n = Math.round(nokta());
    kk.koy(tahmin);
    const f = Math.abs(n - tahmin);
    D.sonuc($('kirilma-sonuc'), f <= 20 ? 'iyi' : 'kotu', `Gerçek nokta ${n}px, tahminin ${tahmin}px. ${f <= 20 ? 'Çok yakın.' : f + 'px fark var.'} Hesap: (${yan} + 16 boşluk) ÷ (1 − ${tr(min / 100, 2)}).`);
  });

  /* 3. İki yer */
  D.secim($('ikiyer-secim'), (d) => {
    $('ikiyer').dataset.tur = d;
    D.sonuc($('ikiyer-sonuc'), d === 'kap' ? 'iyi' : 'kotu', d === 'kap'
      ? 'Geniş sütunda yan yana, dar sütunda alt alta. Kod aynı, karar farklı.'
      : 'Ekran genişse ikisi de "yan yana" komutunu alır. Dar sütundaki yazı resmin yanında incecik bir şeride sıkıştı.');
  });

  /* 4. Kullanımlar */
  const ornek = {
    kunye: ['<div class="kul__yan kul__resim" style="flex-basis:7rem"></div><p class="kul__ana">Kanun, yamuk biçimli, telli bir çalgıdır. Dizlerin üstüne konur ve parmaklara takılan mızraplarla çalınır.</p>', '50%', 'Resim yan sütun, açıklama ana öğe.'],
    arama: ['<div class="kul__ana kul__alan">hicaz</div><div class="kul__yan">Ara</div>', '66.666%', 'Düğme yan sütun, üstelik ikinci sırada. Genişliği yazılmadı, içeriği kadar.'],
    belge: ['<div class="kul__yan" style="flex-basis:9rem"><p>Giriş<br>Usuller<br>Makamlar<br>Sözlük</p></div><div class="kul__ana"><p>Usul, ezginin üzerinde yürüdüğü vuruş kalıbıdır. Her usulün bir zamanı ve bir mertebesi vardır.</p></div>', '60%', 'Menü yan sütun. Ana öğenin en azı %60 olduğu için menü daha erken üste geçiyor.']
  };
  let esit = true, secili = 'kunye';
  const kur = () => {
    const o = ornek[secili];
    $('kullan-ic').innerHTML = `<div class="kul"${esit ? ' data-esit' : ''} style="--min:${o[1]}">${o[0]}</div>`;
    D.sonuc($('kullan-sonuc'), '', o[2] + (esit ? ' Boylar eşit.' : ' Her öğe kendi boyunda.'));
  };
  D.secim($('kullan-secim'), (d) => { secili = d; kur(); });
  D.acKapa($('kullan-boy'), (s) => { esit = s.esit; kur(); });
  D.kap($('kullan-kap'));
})();
