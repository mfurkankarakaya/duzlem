(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Kadraj: pencere, object-fit: cover'ın hesabının aynısıyla çizilir */
  const tam = $('kadraj-tam'), p = $('kadraj-p'), c = $('kadraj-c');
  const RI = 1.5;
  let oran = 16 / 9, x = 50, y = 50;
  const olcu = () => {
    const W = tam.clientWidth, H = W / RI;
    return oran > RI ? { W, H, w: W, h: W / oran } : { W, H, w: H * oran, h: H };
  };
  const ciz = () => {
    const o = olcu();
    const sol = ((o.W - o.w) * x) / 100, ust = ((o.H - o.h) * y) / 100;
    // Sürüklenen pencere ekran koordinatında yaşar
    p.style.cssText = `left:${sol}px;top:${ust}px;width:${o.w}px;height:${o.h}px`;
    c.style.setProperty('--oran-c', oran);
    c.querySelector('img').style.objectPosition = `${x}% ${y}%`;
    // Çalgıcı resmin yatayda %19 ile %40'ı arasında
    const a = sol / o.W, b = (sol + o.w) / o.W, u = ust / o.H, l = (ust + o.h) / o.H;
    const icinde = a <= 0.2 && b >= 0.4 && u <= 0.49 && l >= 0.83;
    const goster = `object-position: ${x}% ${y}%. `;
    D.sonuc($('kadraj-sonuc'), icinde ? 'iyi' : 'kotu', goster + (icinde ? 'Çalgıcı kadrajda.' : 'Çalgıcı kesildi ya da dışarıda kaldı. Pencereyi ona doğru kaydır.'));
  };
  const ax = D.ayar($('kadraj-x'), (v) => { x = v; ciz(); }, '%');
  const ay = D.ayar($('kadraj-y'), (v) => { y = v; ciz(); }, '%');
  D.secim($('kadraj-secim'), (d) => { const [n, m] = d.split('/').map(Number); oran = n / m; ciz(); });
  let bas = null;
  p.addEventListener('pointerdown', (e) => { bas = { cx: e.clientX, cy: e.clientY, x, y }; p.setPointerCapture(e.pointerId); e.preventDefault(); });
  p.addEventListener('pointermove', (e) => {
    if (!bas) return;
    const o = olcu(), dx = o.W - o.w, dy = o.H - o.h;
    const sinir = (v) => Math.round(Math.min(100, Math.max(0, v)));
    if (dx > 1) ax.koy(sinir(bas.x + ((e.clientX - bas.cx) / dx) * 100));
    if (dy > 1) ay.koy(sinir(bas.y + ((e.clientY - bas.cy) / dy) * 100));
  });
  ['pointerup', 'pointercancel'].forEach((t) => p.addEventListener(t, () => { bas = null; }));
  D.izle(tam, ciz);

  /* 2. object-fit */
  const s = {
    cover: ['iyi', 'Pencere doldu, oran korundu. Bedeli: iki yandan kırpıldı.'],
    contain: ['', 'Resmin tamamı görünüyor. Bedeli: sarı boşluklar.'],
    fill: ['kotu', 'Resim pencereye uysun diye yanlardan ezildi. Ay artık yuvarlak değil.']
  };
  D.secim($('uydur-secim'), (d) => { $('uydur-k').querySelector('img').style.objectFit = d; D.sonuc($('uydur-sonuc'), s[d][0], s[d][1]); });

  /* 3. Yazılı kart */
  const m = $('yazili-m');
  const yaz = { kisa: 'Fotoğraf yok', uzun: 'Bu etkinliğin fotoğrafı henüz eklenmedi. Fotoğraf çekenler görüntüleri cuma gününe kadar müzik öğretmenine teslim ederse kart güncellenecek. Teslim ederken etkinliğin adını, tarihini ve fotoğrafta görünen öğrencilerin izin belgelerini de unutma. Eksik belgeli fotoğraflar yayımlanmaz.' };
  const mBak = () => {
    const tas = m.firstElementChild.getBoundingClientRect().height > m.getBoundingClientRect().height + 1;
    m.toggleAttribute('data-tasti', tas);
    D.sonuc($('yazili-sonuc'), tas ? 'kotu' : 'iyi', tas ? 'Yazı üstten ve alttan kesildi. Okuyan, ilk satırın baş olmadığını fark etmeyebilir.' : 'Yazı ortada, kart resimli komşusuyla aynı oranda.');
  };
  D.secim($('yazili-secim'), (d) => { m.firstElementChild.textContent = yaz[d]; mBak(); });
  D.izle(m, mBak);
})();
