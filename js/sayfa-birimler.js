(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const tr = (n, k = 1) => n.toLocaleString('tr-TR', { maximumFractionDigits: k });

  D.ayar($('ayarli-ayar'), (v) => {
    $('ayarli').style.fontSize = v + 'px';
    D.sonuc($('ayarli-sonuc'), v === 16 ? '' : 'kotu', v === 16
      ? 'Varsayılan ayarda iki kart aynı. Fark yalnızca ayarını değiştiren kişinin karşısına çıkar.'
      : v > 16
        ? `Kullanıcı ${v}px istedi. rem kartı büyüdü, px kartı 16px'te kaldı ve onu dinlemedi.`
        : `Kullanıcı ${v}px istedi, daha çok yazı görmek istiyor. px kartı yine 16px.`);
  });

  /* Eşik ve akış */
  const x = (w) => 30 + ((w - 320) / 1280) * 320;
  const y = (f) => 175 - ((f - 14) / 12) * 160;
  const esik = (w) => (w >= 960 ? 20 : 16);
  const akis = (w) => 16 + w * 0.005;
  $('egri-esik').setAttribute('d', `M${x(320)} ${y(16)}H${x(960)}V${y(20)}H${x(1600)}`);
  $('egri-akis').setAttribute('d', `M${x(320)} ${y(akis(320))}L${x(1600)} ${y(akis(1600))}`);
  D.ayar($('esik-ayar'), (w) => {
    const a = esik(w), b = akis(w);
    $('egri-dik').setAttribute('d', `M${x(w)} 10V175`);
    [['egri-n1', a], ['egri-n2', b]].forEach(([id, f]) => { $(id).setAttribute('cx', x(w)); $(id).setAttribute('cy', y(f)); });
    $('aa-esik').style.fontSize = a * 1.6 + 'px';
    $('aa-akis').style.fontSize = b * 1.6 + 'px';
    const s = w === 959 ? 'Bir adım sonrası uçurum.' : w === 960 ? 'Bir piksel yetti: eşikli yazı birden dörtte bir büyüdü, akan yazı neredeyse kıpırdamadı.' : '';
    D.sonuc($('esik-sonuc'), '', `${w}px pencerede eşikli kural ${a}px, akan formül ${tr(b)}px. ${s}`.trim());
  });

  D.ayar($('em-ayar'), (v) => {
    $('emrem').style.setProperty('--b', v);
    const iyi = v === 1.5;
    D.sonuc($('em-sonuc'), iyi ? '' : 'kotu', iyi
      ? 'Bu boyutta iki satır aynı görünüyor; rem değerleri tam buna göre seçilmiş.'
      : v > 1.5 ? 'Başlık büyüdü. em kullanan satır oranını korudu, rem kullananda ikon ve vurgu geride kaldı.'
        : 'Başlık küçüldü. rem kullanan satırda vurgu artık başlıktan büyük.');
  }, 'rem');

  /* ch ve ex: gerçek öğeden ölçülür */
  const harf = $('harf');
  const olc = () => {
    const kok = harf.querySelector('.harf__ch');
    const t = document.createElement('i');
    t.style.cssText = 'position:absolute;visibility:hidden;inline-size:1ch;block-size:1ex';
    kok.append(t);
    const r = t.getBoundingClientRect();
    t.remove();
    $('harf-ch').textContent = tr(r.width) + 'px';
    $('harf-ex').textContent = tr(r.height) + 'px';
    // x harfinin taban çizgisini bul, bandı üstüne oturt
    const b = harf.querySelector('.harf__ex b');
    const c = document.createElement('i');
    c.style.cssText = 'display:inline-block;inline-size:0;block-size:0';
    b.append(c);
    const taban = c.getBoundingClientRect().bottom - b.getBoundingClientRect().top;
    c.remove();
    b.style.setProperty('--ust', taban - r.height + 'px');
    const f = parseFloat(getComputedStyle(kok).fontSize);
    D.sonuc($('harf-sonuc'), '', `Yazı boyutu ${tr(f, 0)}px. 0 rakamı bunun ${tr(r.width / f, 2)} katı genişlikte, x harfi ${tr(r.height / f, 2)} katı boyda.`);
  };
  D.secim($('harf-secim'), (d) => { harf.style.fontFamily = d; olc(); });
  D.ayar($('harf-ayar'), (v) => { harf.style.setProperty('--h', v); olc(); });
})();
