(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* Bir metindeki ortalama satır uzunluğu, gerçek satır kutularından */
  const satirlar = (oge) => {
    const a = document.createRange();
    a.selectNodeContents(oge);
    const s = new Map();
    Array.from(a.getClientRects()).forEach((r) => { const k = Math.round(r.top); s.set(k, (s.get(k) || 0) + r.width); });
    const g = Array.from(s.values());
    const enUzun = Math.max(...g);
    return { adet: g.length, ort: Math.round(oge.textContent.length / (g.reduce((t, x) => t + x, 0) / enUzun)) };
  };

  /* 1. Okuma */
  const p = $('okuma');
  const bak = () => {
    const n = satirlar(p).ort;
    const k = p.style.maxInlineSize;
    const s = n > 78 ? ['kotu', 'Uzun. Göz satır başını bulmakta zorlanır.'] : n < 42 ? ['kotu', k === '60ch' ? 'Kural izin veriyor ama ekranda bu kadar yer yok. Olabileceğinin en iyisi bu.' : 'Kısa. Göz sürekli alt satıra atlıyor.'] : ['iyi', 'Rahat okunan aralıkta.'];
    const ek = k === '700px' ? ' 700px sabit kaldığı için yazı boyutu değiştikçe karakter sayısı kayıyor.' : '';
    D.sonuc($('okuma-sonuc'), k === '60ch' && n < 42 ? '' : s[0], `Satır başına yaklaşık ${n} karakter. ${s[1]}${ek}`);
  };
  D.secim($('okuma-secim'), (d) => { p.style.maxInlineSize = d; bak(); });
  D.ayar($('okuma-ayar'), (v) => { p.style.fontSize = v + 'px'; bak(); });
  D.izle(p, bak);

  /* 2. Kapsam */
  const kapsam = $('kapsam');
  const stil = document.createElement('style');
  document.head.append(stil);
  const yol = {
    sinif: ['.olcu-siniri {\n  max-inline-size: 24ch;\n}', 'Sınıf eklenen öğeler uydu. Madde ve alıntı unutulmuş. İçerik düzenleyiciden geliyorsa sınıf eklemek zaten mümkün değil.'],
    liste: ['h4, p, li {\n  max-inline-size: 24ch;\n}', 'Daha iyi, ama alıntı listede yok. Yarın başka bir öğe eklenirse yine aynı şey olacak.'],
    yildiz: ['* {\n  max-inline-size: 24ch;\n}', 'Bütün metinler uydu ama kaplar da daraldı. İki sütunun toplamı artık tek bir satırın genişliğinde.'],
    istisna: ['* {\n  max-inline-size: 24ch;\n}\ndiv, ul {\n  max-inline-size: none;\n}', 'Hepsi yerinde. Genel kural metinleri yakaladı, istisna kapları serbest bıraktı.']
  };
  let secili = 'sinif';
  const olcuPx = (o) => {
    const t = document.createElement('i');
    t.style.cssText = 'position:absolute;visibility:hidden;max-inline-size:none;inline-size:24ch;block-size:0';
    o.append(t);
    const w = t.getBoundingClientRect().width;
    t.remove();
    return w;
  };
  const denetle = () => {
    kapsam.querySelectorAll('[data-metin]').forEach((o) => o.toggleAttribute('data-hata', parseFloat(getComputedStyle(o).width) > olcuPx(o) + 1));
    kapsam.querySelectorAll('[data-kap-ogesi]').forEach((o) => o.toggleAttribute('data-hata', getComputedStyle(o).maxInlineSize !== 'none'));
    const dar = secili !== 'istisna' && !kapsam.querySelector('[data-hata]');
    D.sonuc($('kapsam-sonuc'), secili === 'istisna' ? 'iyi' : 'kotu', (dar ? 'Bu dar ekranda metinler zaten sınırın altında, hata gizli kalıyor. Geniş ekranda şu olur: ' : '') + yol[secili][1]);
  };
  D.secim($('kapsam-secim'), (d) => {
    secili = d;
    $('kapsam-kod').textContent = yol[d][0];
    stil.textContent = yol[d][0].replace(/(^|\}\n|, )([^{},\n]+)(?=[^{}]*\{)/g, (m, a, s) => `${a}#kapsam ${s}`);
    denetle();
  });
  D.izle(kapsam, denetle);

  /* 3. Zar */
  const icerik = [
    ['Kısa duyuru', 'Prova iptal.'],
    ['Usulün iki temel vuruşu', 'Düm güçlü, tek zayıf vuruştur. Bütün usuller bu ikisinin farklı sıralanışından doğar ve elle dize vurularak öğrenilir.'],
    ['Donaudampfschifffahrt', 'Sehr lange Wörter brechen ein Layout, das nur mit kurzen Wörtern geprüft wurde.'],
    ['Öğrencilerin hazırladığı yıl sonu konseri', 'On iki sınıftan yüz kırk öğrenci sahneye çıkacak. Program iki bölümden oluşuyor ve arada on beş dakika mola var.'],
    ['Music without borders', 'The same melody travels from village to village and changes its name on the way.']
  ];
  let son = -1;
  const at = () => {
    let i;
    do { i = Math.floor(Math.random() * icerik.length); } while (i === son);
    son = i;
    const boy = 13 + Math.floor(Math.random() * 14), en = 45 + Math.floor(Math.random() * 56);
    const k = $('zar').querySelector('.zar__ic');
    k.style.fontSize = boy + 'px';
    k.style.inlineSize = en + '%';
    k.children[0].textContent = icerik[i][0];
    k.children[1].textContent = icerik[i][1];
    const sinirda = k.children[1].getBoundingClientRect().width < k.clientWidth - 26;
    D.sonuc($('zar-sonuc'), 'iyi', `Yazı ${boy}px, kap alanın %${en}'i. ` + (sinirda ? 'Yer boldu, paragraf sınırda durdu.' : 'Yer dardı, paragraf kaba uydu.'));
  };
  $('zar-at').addEventListener('click', at);
  at();
})();
