(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Zaman çizgisi */
  const serit = $('sira');
  const adlar = ['Düm', 'Tek', 'Zil'], sesler = ['dum', 'tek', 'zil'];
  const duyek = [[0, 4], [1, 3, 6], []];
  const olcuYap = (dolu) => {
    const n = serit.children.length + 1;
    const o = document.createElement('div');
    o.className = 'olcu-k';
    o.innerHTML = `<span>${n}. ölçü</span>`;
    for (let s = 0; s < 3; s += 1) {
      for (let v = 0; v < 8; v += 1) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.s = s;
        b.dataset.v = v;
        b.setAttribute('aria-pressed', String(dolu && duyek[s].includes(v)));
        b.setAttribute('aria-label', `${n}. ölçü, ${v + 1}. vuruş, ${adlar[s]}`);
        o.append(b);
      }
    }
    serit.append(o);
  };
  const bak = () => {
    const tas = serit.scrollWidth - serit.clientWidth;
    D.sonuc($('sira-sonuc'), 'iyi', `${serit.children.length} ölçü ${serit.scrollWidth}px tutuyor, görünen pencere ${serit.clientWidth}px. ` + (tas > 1 ? `${tas}px'lik bölüm yana kaydırarak görülüyor; sayfa yerinden oynamıyor.` : 'Hepsi sığıyor, kaydırma çubuğu ortaya çıkmadı.'));
  };
  for (let i = 0; i < 4; i += 1) olcuYap(true);
  serit.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const a = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(a));
    if (a && !zaman) D.ses.vur(sesler[b.dataset.s]);
  });
  let zaman = null, adim = 0, hiz = 110;
  const temizle = () => serit.querySelectorAll('[data-simdi]').forEach((x) => x.removeAttribute('data-simdi'));
  const vurus = () => {
    const toplam = serit.children.length * 8;
    adim %= toplam;
    const o = serit.children[Math.floor(adim / 8)];
    temizle();
    o.querySelectorAll(`[data-v="${adim % 8}"]`).forEach((b) => {
      b.setAttribute('data-simdi', '');
      if (b.getAttribute('aria-pressed') === 'true') D.ses.vur(sesler[b.dataset.s]);
    });
    adim += 1;
    zaman = setTimeout(vurus, 30000 / hiz);
  };
  const dur = () => { clearTimeout(zaman); zaman = null; adim = 0; temizle(); $('sira-cal').textContent = 'Çal'; };
  $('sira-cal').addEventListener('click', () => {
    if (zaman) { dur(); return; }
    D.ses.hazir();
    $('sira-cal').textContent = 'Durdur';
    vurus();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && zaman) dur(); });
  $('sira-ekle').addEventListener('click', () => { if (serit.children.length < 8) olcuYap(false); bak(); });
  $('sira-cikar').addEventListener('click', () => { if (serit.children.length > 1) serit.lastElementChild.remove(); bak(); });
  D.ayar($('sira-hiz'), (v) => { hiz = v; }, '');
  D.izle(serit, bak);

  /* 2. Yanılgı */
  const k = $('bitti-k');
  k.innerHTML = Array.from({ length: 9 }, (_, i) => `<div><span>${i + 1}</span></div>`).join('');
  const kBak = () => {
    const sag = k.getBoundingClientRect().right;
    const kesik = Array.from(k.children).map((o) => o.getBoundingClientRect()).find((r) => r.left < sag - 1 && r.right > sag + 1);
    const pay = kesik ? (sag - kesik.left) / kesik.width : 0;
    const belli = kesik && pay > 0.12 && pay < 0.9;
    D.sonuc($('bitti-sonuc'), belli ? 'iyi' : 'kotu', belli
      ? `Son kartın %${Math.round(pay * 100)} kadarı görünüyor. Devamı olduğu belli.`
      : 'Kartlar kenara tam oturdu. Dokuz kart var ama görünen bu kadar; çubuk da gizliyse kimse fark etmez.');
  };
  D.secim($('bitti-secim'), (d) => { k.style.setProperty('--g', d); kBak(); });
  D.kap($('bitti-kap'), kBak);

  /* 3. İşaretler */
  const s = $('isaret-k');
  s.innerHTML = ['Rast', 'Uşşak', 'Hicaz', 'Hüseyni', 'Nihavent', 'Kürdi', 'Saba', 'Segâh', 'Hüzzam', 'Mahur', 'Muhayyer', 'Karcığar', 'Buselik', 'Acemaşiran', 'Neva', 'Hicazkâr'].map((t) => `<span class="parca">${t}</span>`).join('');
  let tur = 'cubuk';
  const sBak = () => {
    const kalan = s.scrollWidth - s.clientWidth - s.scrollLeft;
    const yer = s.scrollLeft < 2 ? 'başındasın' : kalan < 2 ? 'sonundasın' : 'ortasındasın';
    const e = { cubuk: 'Çubuk nerede olduğunu da ne kadar kaldığını da söylüyor.', golge: yer === 'başındasın' ? 'Yalnız sağda gölge var: devamı o yanda.' : yer === 'sonundasın' ? 'Sağdaki gölge kayboldu: bitti.' : 'İki yanda da gölge var.', yok: 'Hiçbir işaret yok. Son görünen etiket yarım kalmışsa şanslısın.' }[tur];
    D.sonuc($('isaret-sonuc'), tur === 'yok' ? 'kotu' : 'iyi', `Şeridin ${yer}. ${e}`);
  };
  D.secim($('isaret-secim'), (d) => { tur = d; s.dataset.tur = d; sBak(); });
  s.addEventListener('scroll', sBak, { passive: true });
})();
