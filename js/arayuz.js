/* Her sayfada ortak: konu menüsü, yazı boyutu, kod kopyalama, önceki/sonraki */
(function () {
  'use strict';

  const D = window.Duzlem;
  const suanki = document.body.dataset.konu || '';

  // Yerel kayıt kapalı olabilir (gizli pencere, kısıtlı profil): site yine çalışsın
  D.kayit = {
    al(ad) { try { return localStorage.getItem('duzlem:' + ad); } catch (e) { return null; } },
    koy(ad, deger) { try { localStorage.setItem('duzlem:' + ad, deger); } catch (e) { /* kayıt yok */ } }
  };

  const yap = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  /* Üst bölüm */
  const yer = document.querySelector('[data-ust]');
  const menuYeri = document.querySelector('[data-menu]');

  if (yer && menuYeri) {
    yer.append(
      yap('<button class="dugme" type="button" aria-expanded="false" aria-controls="konu-menusu">Konular</button>'),
      yap('<button class="dugme" type="button" data-yazi="-1" aria-label="Yazıyı küçült">A−</button>'),
      yap('<button class="dugme" type="button" data-yazi="1" aria-label="Yazıyı büyüt">A+</button>')
    );

    const liste = (grup) => D.konular.filter((x) => x.grup === grup).map((x) =>
      x.hazir
        ? `<li><a href="${D.adres(x)}"${x.id === suanki ? ' aria-current="page"' : ''}>${x.ad}</a></li>`
        : `<li><span class="ikincil">${x.ad}<span class="gizli-metin"> (hazırlanıyor)</span></span></li>`).join('');

    menuYeri.id = 'konu-menusu';
    menuYeri.innerHTML =
      `<nav class="menu istif" aria-label="Konular">
        <div class="istif istif-dar"><h2>Temeller</h2><ul>${liste('temel')}</ul></div>
        <div class="istif istif-dar"><h2>Yerleşimler</h2><ul>${liste('yerlesim')}</ul></div>
        <div class="istif istif-dar"><h2>Araçlar</h2><ul>${liste('arac')}</ul></div>
      </nav>`;

    const dugme = yer.querySelector('[aria-controls]');
    const ac = (acik) => { menuYeri.hidden = !acik; dugme.setAttribute('aria-expanded', String(acik)); };
    dugme.addEventListener('click', () => ac(menuYeri.hidden));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menuYeri.hidden) { ac(false); dugme.focus(); }
    });

    /* Yazı boyutu: tek bir kök değeri değişir, rem kullanan her şey onu izler */
    const basamaklar = [0.875, 1, 1.125, 1.25, 1.5, 1.75];
    let sira = basamaklar.indexOf(Number(D.kayit.al('yazi')));
    if (sira < 0) sira = 1;
    const uygula = () => {
      document.documentElement.style.setProperty('--yazi-orani', basamaklar[sira]);
      yer.querySelectorAll('[data-yazi]').forEach((d) => {
        const y = sira + Number(d.dataset.yazi);
        d.setAttribute('aria-disabled', String(y < 0 || y >= basamaklar.length));
      });
    };
    yer.addEventListener('click', (e) => {
      const d = e.target.closest('[data-yazi]');
      if (!d || d.getAttribute('aria-disabled') === 'true') return;
      sira += Number(d.dataset.yazi);
      D.kayit.koy('yazi', basamaklar[sira]);
      uygula();
    });
    uygula();
  }

  /* Kod blokları: <pre data-kod="CSS"> */
  const kopyala = async (metin) => {
    try { await navigator.clipboard.writeText(metin); return true; } catch (e) { /* eski yol */ }
    const alan = document.createElement('textarea');
    alan.value = metin;
    alan.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(alan);
    alan.select();
    let oldu = false;
    try { oldu = document.execCommand('copy'); } catch (e) { /* olmadı */ }
    alan.remove();
    return oldu;
  };

  D.kopyala = kopyala;

  document.querySelectorAll('pre[data-kod]').forEach((pre) => {
    const kutu = yap('<div class="kod"><div class="kod__bas"><span></span><button class="dugme" type="button">Kopyala</button></div></div>');
    kutu.querySelector('span').textContent = pre.dataset.kod;
    pre.replaceWith(kutu);
    pre.tabIndex = 0;
    kutu.append(pre);
    const d = kutu.querySelector('button');
    d.setAttribute('aria-live', 'polite');
    d.addEventListener('click', async () => {
      d.textContent = (await kopyala(pre.textContent)) ? 'Kopyalandı' : 'Kopyalanamadı, metni seç';
      setTimeout(() => { d.textContent = 'Kopyala'; }, 2000);
    });
    const kod = pre.querySelector('code');
    kod.innerHTML = kod.innerHTML.replace(/\/\*[\s\S]*?\*\/|&lt;!--[\s\S]*?--&gt;/g, '<span class="yorum">$&</span>');
  });

  /* Önceki / sonraki hazır konu */
  const gecis = document.querySelector('[data-gecis]');
  if (gecis) {
    const hazir = D.konular.filter((x) => x.hazir);
    const i = hazir.findIndex((x) => x.id === suanki);
    const bag = (x, soz) => (x ? `<a href="${D.adres(x)}"><span class="ikincil">${soz}</span>${x.ad}</a>` : '');
    gecis.innerHTML = bag(hazir[i - 1], 'Önceki konu') +
      `<a href="${D.kok}index.html#harita"><span class="ikincil">Bütün konular</span>Harita</a>` +
      bag(hazir[i + 1], 'Sonraki konu');
  }

  D.yap = yap;
})();
