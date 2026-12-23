(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Soru ağacı */
  const A = {
    bas: { soru: 'Neyi düzenliyorsun?', sec: [
      ['Birden çok öğenin birbirine göre duruşunu', 'cok'],
      ['Tek bir öğenin kendisini', 'tek'],
      ['Bir şeyin üstünü örtecek bir öğeyi', '=imposter']] },
    cok: { soru: 'Yer bolken nasıl dursunlar?', sec: [
      ['Alt alta', 'alt'],
      ['Yan yana', 'yanyana']] },
    alt: { soru: 'Aralarında, hep ortada kalması gereken bir asıl öğe var mı?', sec: [
      ['Hayır, sırayla dizilsinler', '=stack'],
      ['Evet, başlık üstte, altlık altta, asıl öğe ortada', '=cover']] },
    yanyana: { soru: 'Öğeler birbirine göre nasıl?', sec: [
      ['Boyları farklı: etiket, düğme, bağlantı', 'sarma'],
      ['İki öğe: biri yardımcı ve dar, öteki asıl', '=sidebar'],
      ['Eşit ağırlıkta, eşit genişlikte', 'esit']] },
    sarma: { soru: 'Sığmayanlar nereye gitsin?', sec: [
      ['Alt satıra insin', '=cluster'],
      ['Tek satırda kalsın, yana kaydırılsın', '=reel']] },
    esit: { soru: 'Kaç tane ve yer daralınca ne olsun?', sec: [
      ['En çok dört tane. Hepsi birden alt alta geçsin', '=switcher'],
      ['Çok ya da sayısı belirsiz. Sığdığı kadar sütun olsun', '=grid'],
      ['Çok. Tek satırda kalıp yana kaysın', '=reel']] },
    tek: { soru: 'Ona ne yapmak istiyorsun?', sec: [
      ['İçine nefes payı ve sınır vermek', '=box'],
      ['Okunur genişlikte tutup ortalamak', '=center'],
      ['Belli bir orana sığdırmak: 16:9, kare', '=frame'],
      ['Yazının yanına küçük bir işaret koymak', '=icon'],
      ['Ekranın ortasına, dikeyde de ortalamak', '=cover']] }
  };
  const son = {
    stack: ['Boşluğu kap dağıtır; öğe ekleyip çıkarınca kural değişmez.', 'Box, Center, Cover'],
    cover: ['Asıl öğeyi iki auto boşluk ortada tutar. İçerik uzarsa kapak da uzar.', 'Center, Cluster'],
    cluster: ['Her öğe kendi boyunda kalır, satır dolunca bütün olarak alta iner.', 'Box, başka bir Cluster'],
    reel: ['Sayfa yerinde durur, yalnız şerit kayar. Kartlara rem ile genişlik ver ki sonuncusu yarım kalsın.', 'Box, Frame'],
    sidebar: ['Dar olan ideal genişliğini korur. Asıl öğe kabın yarısından daralınca kendiliğinden alt alta geçerler.', 'Stack, Center'],
    switcher: ['Eşiğin altında hepsi alt alta, üstünde hepsi yan yana. Hiçbiri arada kalıp öne çıkmış görünmez.', 'Box, Stack'],
    grid: ['Sütun sayısını kap belirler, son satır da hizada kalır.', 'Box, Stack, Frame'],
    box: ['Dört yanda eşit iç boşluk. Komşuyla arasını Stack ya da Grid açar.', 'Stack'],
    center: ['Satır uzunluğunu korur, dar ekranda kenar payı bırakır. Yalnız yatayda çalışır.', 'Stack, Cover'],
    frame: ['Oran sabit kalır, fazlası kırpılır. Resmi ezmez.', 'Grid, Reel'],
    icon: ['Büyük harf boyunda, taban çizgisinde. Yazıyla birlikte büyür.', 'Cluster, düğme ve bağlantılar'],
    imposter: ['Ortalanır ve kabın dışına taşmaz. Gerçek bir pencere yapıyorsan önce dialog öğesini düşün.', 'Box']
  };
  let yol = ['bas'];
  const govde = $('sorgu-govde');
  const ciz = (odak) => {
    const su = yol[yol.length - 1];
    const y = $('sorgu-yol');
    y.innerHTML = yol.length > 1 ? '<button class="dugme" type="button" data-geri="1">Geri</button><button class="dugme" type="button" data-geri="0">Baştan başla</button>' : `<span>En çok ${4} soru</span>`;
    if (su[0] === '=') {
      const k = D.konular.find((x) => x.id === su.slice(1)), s = son[k.id];
      govde.innerHTML = `<h2 tabindex="-1">Sana ${k.ad} gerekiyor <span class="karsilik">${k.tr}</span></h2>
        <div class="sorgu__sonuc cizim"><svg viewBox="0 0 96 64" aria-hidden="true">${k.cizim}</svg><div class="istif istif-dar"><p>${s[0]}</p><p class="ikincil">Sık birlikte kullanılır: ${s[1]}.</p><p><a class="dokunulur" href="${D.adres(k)}">${k.ad} konusuna git</a></p></div></div>`;
    } else {
      govde.innerHTML = `<h2 tabindex="-1">${A[su].soru}</h2><div class="sorgu__sec">${A[su].sec.map((x) => `<button type="button" data-git="${x[1]}">${x[0]}</button>`).join('')}</div>`;
    }
    if (odak) govde.querySelector('h2').focus({ preventScroll: true });
  };
  $('sorgu').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.git) yol.push(b.dataset.git);
    else if (b.dataset.geri === '1') yol.pop();
    else if (b.dataset.geri === '0') yol = ['bas'];
    ciz(true);
  });
  ciz(false);

  /* 2. Aynı öğeler */
  const ic = $('ayni-ic');
  const soz = {
    cluster: 'Her öğe kendi yazısı kadar. Sığmayan alta iniyor, satır sonları düzensiz.',
    grid: 'Eşit sütunlar. Dördüncü öğe tek başına kalsa da kendi sütununda duruyor.',
    switcher: 'Dördü birden dönüyor. Eşik 26rem; ara durum yok.',
    stack: 'Hep alt alta. Kabın genişliği dizilişi değiştirmiyor.',
    reel: 'Tek satır, genişlikler sabit. Sığmayan bölüm yana kaydırılıyor.',
    sidebar: 'Yanlış araç: Sidebar iki öğe bekler. Burada ilk öğe yan sütun, sonuncu asıl öğe sayıldı, ortadakiler sahipsiz kaldı.'
  };
  D.secim($('ayni-secim'), (d) => {
    ic.className = d;
    if (d === 'reel') ic.tabIndex = 0; else ic.removeAttribute('tabindex');
    D.sonuc($('ayni-sonuc'), d === 'sidebar' ? 'kotu' : 'iyi', soz[d]);
  });
  D.kap($('ayni-kap'));

  /* 3. Hepsini kopyala */
  const h = $('hepsi');
  h.setAttribute('aria-live', 'polite');
  h.addEventListener('click', async () => {
    h.textContent = (await D.kopyala(Object.values(D.kodlar).join('\n\n') + '\n')) ? 'Kopyalandı' : 'Kopyalanamadı';
    setTimeout(() => { h.textContent = 'On iki yerleşimi kopyala'; }, 2000);
  });
})();
