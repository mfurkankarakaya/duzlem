(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Erişim: gerçek seçici sonucu */
  const okul = $('okul');
  const hepsi = Array.from(okul.querySelectorAll('[data-o]'));
  const bilgi = {
    ':root': [':root (miras)', 'Kökten miras kalan değer herkese ulaşır ama en zayıf sestir. Öğenin kendi üstündeki en hafif kural bile onu bastırır.'],
    '*': ['*  0,0,0', 'Evrensel seçici herkesi doğrudan seçer. Özgüllüğü sıfır: geneli söylemek için birebir, ezilmesi çok kolay.'],
    'p': ['p  0,0,1', 'Öğe seçici, türü tutan herkese ulaşır. Düzenleyiciden çıkan sınıfsız içerik için en doğru yer.'],
    '.vurgu': ['.vurgu  0,1,0', 'Sınıf, öğenin türüne bakmaz. Paragrafta da maddede de çalışır, ama HTML\'e elle yazman gerekir.'],
    '#tek': ['#tek  1,0,0', 'Bir id sayfada bir kez kullanılır. Çok dar, çok güçlü; onu ezmek zor olduğundan stil için az kullan.'],
    '[data-satir]': ['style="…"', 'Satır içi stil yalnızca yazıldığı öğeye işler ve neredeyse her şeyi yener. Yüz yerde yazarsan yüz yerde değiştirirsin.']
  };
  const ulas = (s) => (s === ':root' ? hepsi : hepsi.filter((o) => o.matches(s)));
  Object.keys(bilgi).forEach((s) => {
    const d = document.createElement('div');
    d.dataset.s = s;
    d.textContent = bilgi[s][0];
    d.style.inlineSize = Math.max(8, (ulas(s).length / hepsi.length) * 100) + '%';
    $('huni').append(d);
  });
  D.secim($('okul-secim'), (s) => {
    const k = ulas(s);
    hepsi.forEach((o) => o.toggleAttribute('data-duyar', k.includes(o)));
    $('huni').querySelectorAll('div').forEach((d) => d.toggleAttribute('data-secili', d.dataset.s === s));
    D.sonuc($('okul-sonuc'), '', `${hepsi.length} öğeden ${k.length} tanesi duydu. ${bilgi[s][1]}`);
  });

  /* 2. Düello */
  const stil = document.createElement('style');
  document.head.append(stil);
  const kural = {
    oge: ['h2', 'font-size: 2.25rem;'],
    baglam: ['.kenar h2', 'font-size: 1.75rem;'],
    yardimci: ['.boyut\\:temel', 'font-size: 1rem !important;']
  };
  D.acKapa($('duello-ac'), (a) => {
    const acik = Object.keys(kural).filter((k) => a[k]);
    $('duello-kod').textContent = acik.map((k) => `${kural[k][0]} { ${kural[k][1]} }`).join('\n') || '/* kural yok */';
    stil.textContent = '#duello h2 { font-size: 1.5em; }' + acik.map((k) => `:where(#duello) ${kural[k][0]} { ${kural[k][1]} }`).join('\n');
    // :where desteklemeyen tarayıcılar için aynı kapsamı id ile kur
    if (!CSS.supports('selector(:where(p))')) stil.textContent = '#duello h2 { font-size: 1.5em; }' + acik.map((k) => `#duello ${kural[k][0]} { ${kural[k][1]} }`).join('\n');
    else stil.textContent = stil.textContent.replace('#duello h2 {', ':where(#duello h2) {');
    const px = parseFloat(getComputedStyle($('duello').querySelector('h2')).fontSize);
    const rem = Math.round((px / D.kokYazi()) * 100) / 100;
    const soz = a.yardimci ? 'Yardımcı sınıf kazandı. Hangi bağlamda olursa olsun çalışır, çünkü soruna değil ihtiyaca ad verildi.'
      : a.baglam ? 'Bağlamlı seçici kazandı: iki parçalı olduğundan h2\'den güçlü. Ama yalnızca .kenar içindeki h2 için bir çözüm; aynı ihtiyaç başka yerde doğarsa yeni bir kural gerekir.'
        : a.oge ? 'Genel kural geçerli. Sayfadaki bütün h2\'ler için doğru, bu dar sütun için büyük.'
          : 'Hiç kural yok, tarayıcının kendi varsayılanı geçerli.';
    D.sonuc($('duello-sonuc'), '', `Başlık şu an ${String(rem).replace('.', ',')}rem. ${soz}`);
  });

  /* 3. Shadow DOM */
  const golge = $('golge').attachShadow({ mode: 'open' });
  golge.innerHTML = '<style>p{margin:0;padding:.5rem .85rem;border-block-end:4px solid var(--vurgu,transparent)}</style><p>Merhaba</p>';
  const dis = document.createElement('style');
  document.head.append(dis);
  D.acKapa($('duvar-ac'), (a) => {
    dis.textContent = (a.secici ? '.duvar__yer p { background-color: var(--kutu); color: var(--koyu); font-weight: 600; }' : '')
      + (a.miras ? '.duvar__yer { font-style: italic; }' : '') + (a.ozel ? '#duvar { --vurgu: var(--bosluk); }' : '');
    const s = [];
    if (a.secici) s.push('Seçici duvardan geçemedi: yalnız soldaki paragraf boyandı.');
    if (a.miras) s.push('Miras geçti: eğik yazı ikisinde de var.');
    if (a.ozel) s.push('Özel özellik de geçti: alttaki sarı çizgi iki tarafta.');
    D.sonuc($('duvar-sonuc'), '', s.join(' ') || 'Dışarıda hiç kural yok, iki paragraf da yalın.');
  });

  /* 4. Ayar başına stil */
  let ornek = ['1rem', '1rem'];
  const ciz = () => {
    const tekil = Array.from(new Set(ornek));
    const doldur = (yer, l) => { yer.textContent = ''; l.forEach((t) => { const i = document.createElement('li'); i.textContent = t; yer.append(i); }); };
    doldur($('fabrika-ornek'), ornek.map((o) => `stack ${o}`));
    doldur($('fabrika-stil'), tekil.map((o) => `[data-i="Stack-${o}"] { … }`));
    D.sonuc($('fabrika-sonuc'), ornek.length > tekil.length ? 'iyi' : '', ornek.length
      ? `${ornek.length} örnek için ${tekil.length} stil yetti.` : 'Sayfa boş. Bir Stack ekle.');
  };
  $('fabrika-ekle').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (!b.dataset.deger) ornek = [];
    else if (ornek.length < 24) ornek.push(b.dataset.deger);
    ciz();
  });
  ciz();
})();
