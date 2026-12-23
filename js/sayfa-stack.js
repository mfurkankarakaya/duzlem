(function () {
  'use strict';
  const D = window.Duzlem;
  const $ = (id) => document.getElementById(id);
  const yakin = (a, b) => Math.abs(a - b) < 1.5;

  /* 1. Tamir: ekranda gösterilen kural, karta uygulanan kuralın ta kendisi */
  const kurallar = {
    son: 'p {\n  margin-block-end: 1.5rem;\n}',
    sonuncu: 'p {\n  margin-block-end: 1.5rem;\n}\np:last-child {\n  margin-block-end: 0;\n}',
    bas: 'p {\n  margin-block-start: 1.5rem;\n}',
    baykus: '.kart > * + * {\n  margin-block-start: 1.5rem;\n}'
  };
  const sozler = {
    son: 'Prova kartının dibinde boşluk iki kat: son paragrafın payı kartın padding\'ine eklendi. Konser kartında ise liste ile düğme yapışık, çünkü kural yalnız paragrafı tanıyor.',
    sonuncu: 'Prova kartı düzeldi. Konser kartında liste ile düğme hâlâ yapışık. Her yeni öğe türü için bir kural daha yazman gerekecek.',
    bas: 'Sorun yer değiştirdi: fazlalık bu kez iki kartın da tepesinde. Konser kartındaki liste ve düğme yine yapışık.',
    baykus: 'İki kart da düzeldi. Kural öğenin adını sormuyor, yalnızca önünde bir kardeşi olup olmadığına bakıyor.'
  };
  const stil = document.createElement('style');
  document.head.append(stil);
  const tamir = $('tamir');
  let kural = 'son';

  const tamirCiz = () => {
    const c = D.katman(tamir);
    c.sil();
    let hata = 0;
    tamir.querySelectorAll('.kart').forEach((kart) => {
      const s = getComputedStyle(kart);
      const k = kart.getBoundingClientRect();
      const bir = parseFloat(s.paddingTop);
      const ust = k.top + parseFloat(s.borderTopWidth) + bir;
      const alt = k.bottom - parseFloat(s.borderBottomWidth) - bir;
      const ilk = kart.firstElementChild.getBoundingClientRect();
      const son = kart.lastElementChild.getBoundingClientRect();
      D.aralar(kart).forEach((a) => {
        if (!yakin(a.boy, bir)) hata += 1;
        c.ciz(a.sol, a.ust, a.en, a.boy, '', D.olcuYaz(a.boy));
        // Yapışık komşular: boşluk yok, ince bir uyarı çizgisi
        if (a.boy < 1) c.ciz(a.sol, a.ust - 2, a.en, 4, 'fazla');
      });
      if (ilk.top - ust > 1) { hata += 1; c.ciz(ilk.left, ust, ilk.width, ilk.top - ust, 'fazla', D.olcuYaz(ilk.top - ust)); }
      if (alt - son.bottom > 1) { hata += 1; c.ciz(son.left, son.bottom, son.width, alt - son.bottom, 'fazla', D.olcuYaz(alt - son.bottom)); }
    });
    D.sonuc($('tamir-sonuc'), hata ? 'kotu' : 'iyi', sozler[kural]);
  };
  D.secim($('tamir-secim'), (d) => {
    kural = d;
    $('tamir-kod').textContent = kurallar[d];
    // Aynı metin, yalnız bu deneyin içine hapsedilerek
    stil.textContent = kurallar[d].replace(/^(?=[.\w])/gm, '#tamir ').replace(/#tamir p/g, '#tamir .kart > p');
    tamirCiz();
  });
  D.izle(tamir, tamirCiz);

  /* 2. Seçici çözücü: gerçek querySelectorAll sonucu boyanır */
  const agac = $('secici').querySelector('.agac');
  let secici = '.stack';
  const agacCiz = () => {
    const c = D.katman($('secici'));
    c.sil();
    if (!agac.dataset.bosluk) return;
    const kutular = agac.dataset.bosluk === 'torun' ? [agac, agac.querySelector('.agac__dal')] : [agac];
    kutular.forEach((k) => D.aralar(k).forEach((a) => c.ciz(a.sol, a.ust, a.en, a.boy, '', D.olcuYaz(a.boy))));
  };
  const seciciSoz = {
    '.stack': 'Yalnızca kap seçili. Çocuklara henüz sıra gelmedi.',
    '.stack > *': 'Kabın dört çocuğu seçili. ">" yalnız birinci kuşağa bakar, 3a ve 3b torun sayılır.',
    '.stack > * + *': 'İlk çocuk elendi, çünkü önünde kardeşi yok. Üç seçili öğe, dört öğenin arasındaki üç boşluk eder.',
    '.stack * + *': '">" gitti, kural her derinliğe indi: 3b de seçildi. Düzenli durur ama listelerdeki maddeleri de istemeden ayırır.'
  };
  D.secim($('secici-secim'), (d) => {
    secici = d;
    const kume = new Set($('secici').querySelectorAll(secici));
    [agac, ...agac.querySelectorAll('div')].forEach((o) => o.toggleAttribute('data-secili', kume.has(o)));
    agac.dataset.bosluk = d === '.stack > * + *' ? 'cocuk' : d === '.stack * + *' ? 'torun' : '';
    agacCiz();
    D.sonuc($('secici-sonuc'), '', seciciSoz[d]);
  });
  D.izle(agac, agacCiz);

  /* 3. İç içe istifler */
  const form = $('form');
  let dis = 1.25, ic = 0.25;
  const formCiz = () => {
    const c = D.katman(form);
    c.sil();
    const dk = form.querySelector('.form__dis');
    [dk, ...dk.children].forEach((k) => D.aralar(k).forEach((a) => c.ciz(a.sol, a.ust, a.en, a.boy, '', D.olcuYaz(a.boy))));
    if (dis > ic * 1.5) D.sonuc($('form-sonuc'), 'iyi', 'Etiket alanına yakın, gruplar birbirinden uzak. Üç ayrı grup bir bakışta seçiliyor.');
    else if (dis > ic) D.sonuc($('form-sonuc'), 'kotu', 'Fark var ama az. Göz grupları ayırmak için çaba harcıyor.');
    else if (dis === ic) D.sonuc($('form-sonuc'), 'kotu', 'Boşluklar eşit. "Telefon" üstteki alana mı ait, alttakine mi? Yalnız boşluğa bakarak bilinemez.');
    else D.sonuc($('form-sonuc'), 'kotu', 'Ters döndü: etiketler bir önceki alana yapıştı. Form artık yanlış şey söylüyor.');
  };
  D.ayar($('form-dis'), (v) => { dis = v; form.style.setProperty('--dis', v); formCiz(); }, ' satır');
  D.ayar($('form-ic'), (v) => { ic = v; form.style.setProperty('--ic', v); formCiz(); }, ' satır');
  D.izle(form, formCiz);

  /* 4. Ayrıcalık */
  const liste = $('istisna-liste');
  const istisnaCiz = () => {
    const c = D.katman($('istisna-sahne'));
    c.sil();
    D.aralar(liste).forEach((a) => c.ciz(a.sol, a.ust, a.en, a.boy, '', D.olcuYaz(a.boy)));
    const d = Array.from(liste.children);
    const i = d.findIndex((x) => x.getAttribute('aria-pressed') === 'true');
    const iki = liste.dataset.kapsam === 'iki';
    const ad = d[i].textContent;
    let soz = iki ? `"${ad}" ve hemen ardından gelen öğe 2.5rem istedi: iki yanı da açıldı.` : `"${ad}" yalnızca kendi üstündeki aralığı büyüttü.`;
    if (i === 0) soz = iki ? `"${ad}" ilk öğe, üstünde boşluk yok. Yalnızca altındaki aralık açıldı.` : `"${ad}" ilk öğe. Önünde kardeşi olmadığı için ayrıcalığın hiçbir etkisi olmadı.`;
    else if (i === d.length - 1 && iki) soz = `"${ad}" son öğe, ardında kimse yok. Yalnızca üstündeki aralık açıldı.`;
    D.sonuc($('istisna-sonuc'), '', soz);
  };
  liste.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    Array.from(liste.children).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    istisnaCiz();
  });
  D.secim($('istisna-secim'), (d) => { liste.dataset.kapsam = d; istisnaCiz(); });
  D.izle(liste, istisnaCiz);

  /* 5. Bölme */
  const bol = $('bol-sahne');
  const bolCiz = () => {
    const c = D.katman(bol);
    c.sil();
    const n = Number(bol.dataset.bol);
    const kartlar = Array.from(bol.querySelectorAll('.bol__kart'));
    let artan = 0;
    kartlar.forEach((k) => D.aralar(k).forEach((a, i) => {
      if (n && i === n - 1) { artan = Math.max(artan, a.boy); c.ciz(a.sol, a.ust, a.en, a.boy, '', D.olcuYaz(a.boy)); }
    }));
    const yanyana = kartlar[0].getBoundingClientRect().top === kartlar[1].getBoundingClientRect().top;
    if (!yanyana) return D.sonuc($('bol-sonuc'), '', 'Kartlar alt alta indi, her biri içeriği kadar. Artan yer olmadığından bölmenin etkisi yok.');
    if (!n) return D.sonuc($('bol-sonuc'), 'kotu', 'Düğmeler metnin bittiği yerde. Kartlar yan yana dururken göz zıplıyor.');
    if (n === 1) return D.sonuc($('bol-sonuc'), '', 'Yay başlığın altında. Metin de düğmeyle birlikte dibe indi, başlıktan koptu.');
    return D.sonuc($('bol-sonuc'), 'iyi', 'Yay metnin altında. Başlık ve metin yukarıda, düğmeler aynı hizada.');
  };
  D.secim($('bol-secim'), (d) => { bol.dataset.bol = d; bolCiz(); });
  D.izle([bol, ...bol.children], bolCiz);
})();
