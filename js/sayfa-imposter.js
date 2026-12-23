(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;

  /* 1. Adım adım */
  const k = $('kur-k'), i = $('kur-i');
  const cumle = ['Biletler tükendi.', 'Yeni gösterim için kayıt ol.', 'Yer açılırsa haber veririz.', 'Kayıt sırası önemlidir.', 'Bir kişi en çok iki bilet alabilir.', 'Öğrenciler ücretsiz girer.', 'Refakatçi gerekirse belirt.', 'Çocuk arabası için yer var.', 'Salon ikinci katta.', 'Asansör sağdaki koridorda.'];
  let adim = '0';
  const bak = () => {
    const K = k.getBoundingClientRect(), I = i.getBoundingClientRect();
    const tas = adim !== '0' && (I.bottom > K.bottom + 1 || I.right > K.right + 1 || I.top < K.top - 1);
    i.toggleAttribute('data-tasti', tas);
    const kayar = i.scrollHeight > i.clientHeight + 1;
    const s = {
      0: ['', 'Öğe akışta. Ötekiler ona yer açıyor, hiçbir şeyin üstünde değil.'],
      1: ['', 'Akıştan çıktı. Alttaki paragraf yukarı kaydı, sanki öğe yokmuş gibi. Yeri henüz belirsiz.'],
      2: [tas ? 'kotu' : '', 'Sol üst köşesi tam ortada, kendisi değil.' + (tas ? ' Üstelik kaptan taşıyor.' : '')],
      3: [tas ? 'kotu' : 'iyi', tas ? 'Ortada, ama içerik kaptan uzun: üstten ve alttan taştı.' : 'Kendi boyunun yarısı kadar geri geldi. Tam ortada. İçeriği artır.'],
      4: ['iyi', kayar ? 'Ortada ve kabın içinde. Sığmayan içerik öğenin kendi içinde kayıyor.' : 'Ortada, sınırları belli. İçerik artarsa taşmak yerine içinde kayacak.']
    }[adim];
    D.sonuc($('kur-sonuc'), s[0], s[1]);
  };
  D.ayar($('kur-ayar'), (v) => { i.innerHTML = cumle.slice(0, v).join('<br>'); bak(); }, '');
  D.secim($('kur-secim'), (d) => { adim = d; i.dataset.adim = d; if (d === '4') i.tabIndex = 0; else i.removeAttribute('tabindex'); bak(); });
  D.izle([k, i], bak);

  /* 2. Bağlam */
  const m = $('kim-k');
  D.acKapa($('kim-ac'), (d) => {
    m.toggleAttribute('data-a', d.a);
    m.toggleAttribute('data-b', d.b);
    const kim = d.b ? m.querySelector('.kim__b') : d.a ? m.querySelector('.kim__a') : m;
    [m, ...m.querySelectorAll('.kim__a, .kim__b')].forEach((o) => o.toggleAttribute('data-tutunan', o === kim));
    D.sonuc($('kim-sonuc'), '', d.b ? 'En yakın konumlanmış ata iç kutu. Dış kutuya hiç bakılmadı.' : d.a ? 'İç kutuda position yok, bir üsttekine çıktı: dış kutunun ortasında.' : 'Atalarının hiçbirinde position yok. Belgeye göre ortalandı, içinde yazıldığı kutuyla ilgisi kalmadı.');
  });

  /* 3. Sıra */
  D.acKapa($('sirali-ac'), (d) => {
    const mavi = '<div class="sirali__m">Mavi</div>', beyaz = '<div class="sirali__b">Beyaz</div>';
    const s = $('sirali-k');
    s.innerHTML = d.cevir ? beyaz + mavi : mavi + beyaz;
    s.toggleAttribute('data-z', d.z);
    const son = d.cevir ? 'Mavi' : 'Beyaz';
    D.sonuc($('sirali-sonuc'), '', d.z ? `HTML'de sonra gelen ${son}, ama z-index mavi öğeyi üste çıkardı.` + (d.cevir ? ' Burada zaten üstteydi, yani gereksizdi.' : '') : `HTML'de sonra gelen ${son} üstte. z-index yok.`);
  });
})();
