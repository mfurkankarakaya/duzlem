/* İçerik haritası: menü, ana sayfa ve önceki/sonraki bağlantıları buradan beslenir.
   Yeni bir konu hazır olduğunda "hazir" değerini true yapmak yeter. */
(function () {
  'use strict';

  const D = (window.Duzlem = window.Duzlem || {});

  // Küçük çizimler: k = kutu, b = boşluk, c = kap çizgisi, t = taşan parça
  const r = (s) => (x, y, w, h) => `<rect class="${s}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const k = r('k'), b = r('b'), c = r('c'), t = r('t');

  D.konular = [
    { id: 'kutular', ad: 'Kutular', grup: 'temel', hazir: true,
      ozet: 'Her şey bir dikdörtgen kaplar',
      cizim: b(22, 10, 52, 44) + c(28.5, 16.5, 39, 31) + k(34, 22, 28, 20) },
    { id: 'kompozisyon', ad: 'Kompozisyon', grup: 'temel', hazir: true,
      ozet: 'Küçük parçalardan büyük arayüzler',
      cizim: c(16.5, 8.5, 63, 47) + k(22, 14, 52, 8) + k(22, 26, 52, 12) + k(44, 42, 13, 8) + b(57, 42, 4, 8) + k(61, 42, 13, 8) },
    { id: 'birimler', ad: 'Birimler', grup: 'temel', hazir: true,
      ozet: 'Yazıyla büyüyen ölçüler',
      cizim: k(16, 38, 14, 14) + b(30, 38, 4, 14) + k(34, 28, 18, 24) + b(52, 28, 4, 24) + k(56, 14, 24, 38) },
    { id: 'global-yerel', ad: 'Global ve yerel stil', grup: 'temel', hazir: true,
      ozet: 'Bir kural ne kadar uzağa gider?',
      cizim: k(14, 12, 68, 10) + k(26, 27, 44, 10) + k(39, 42, 18, 10) },
    { id: 'moduler-olcek', ad: 'Modüler ölçek', grup: 'temel', hazir: true,
      ozet: 'Tek sayıdan doğan uyum',
      cizim: k(10, 48, 5, 5) + k(18, 45.5, 7.5, 7.5) + k(28.5, 41.7, 11.3, 11.3) + k(43, 36, 17, 17) + k(63, 27.5, 25.5, 25.5) },
    { id: 'aksiyomlar', ad: 'Aksiyomlar', grup: 'temel', hazir: true,
      ozet: 'Bütün tasarımı yöneten kısa cümle',
      cizim: k(14, 14, 46, 4) + k(14, 23, 42, 4) + k(14, 32, 46, 4) + k(14, 41, 28, 4) + '<path class="c" stroke-dasharray="3 3" d="M62.5 8v46"/>' },

    { id: 'stack', ad: 'Stack', tr: 'istif', grup: 'yerlesim', hazir: true,
      ozet: 'Boşluk öğenin değil, aranın malıdır',
      cizim: k(24, 8, 48, 11) + b(24, 19, 48, 7) + k(24, 26, 48, 11) + b(24, 37, 48, 7) + k(24, 44, 48, 11) },
    { id: 'box', ad: 'Box', tr: 'kutu', grup: 'yerlesim', hazir: true,
      ozet: 'İçeriği kenardan uzak tutar',
      cizim: b(20, 12, 56, 40) + k(29, 21, 38, 22) },
    { id: 'center', ad: 'Center', tr: 'orta sütun', grup: 'yerlesim', hazir: true,
      ozet: 'Okunur genişlikte bir sütun',
      cizim: b(8, 8, 20, 48) + k(28, 8, 40, 48) + b(68, 8, 20, 48) },
    { id: 'cluster', ad: 'Cluster', tr: 'küme', grup: 'yerlesim', hazir: true,
      ozet: 'Sözcükler gibi sarılan öğeler',
      cizim: k(12, 14, 22, 9) + b(34, 14, 4, 9) + k(38, 14, 14, 9) + b(52, 14, 4, 9) + k(56, 14, 26, 9) + k(12, 28, 16, 9) + b(28, 28, 4, 9) + k(32, 28, 28, 9) + k(12, 42, 30, 9) + b(42, 42, 4, 9) + k(46, 42, 18, 9) },
    { id: 'sidebar', ad: 'Sidebar', tr: 'yan sütun', grup: 'yerlesim', hazir: true,
      ozet: 'Biri sabit, öteki kalanı alır',
      cizim: k(10, 10, 20, 44) + b(30, 10, 6, 44) + k(36, 10, 50, 44) },
    { id: 'switcher', ad: 'Switcher', tr: 'makas', grup: 'yerlesim', hazir: true,
      ozet: 'Ya yan yana ya alt alta',
      cizim: k(8, 18, 11, 28) + b(19, 18, 3, 28) + k(22, 18, 11, 28) + b(33, 18, 3, 28) + k(36, 18, 11, 28) + k(60, 12, 28, 11) + b(60, 23, 28, 3.5) + k(60, 26.5, 28, 11) + b(60, 37.5, 28, 3.5) + k(60, 41, 28, 11) },
    { id: 'cover', ad: 'Cover', tr: 'kapak', grup: 'yerlesim', hazir: true,
      ozet: 'Asıl öğe hep ortada kalır',
      cizim: k(18, 6, 60, 7) + b(18, 13, 60, 11) + k(18, 24, 60, 16) + b(18, 40, 60, 11) + k(18, 51, 60, 7) },
    { id: 'grid', ad: 'Grid', tr: 'ızgara', grup: 'yerlesim', hazir: true,
      ozet: 'Sığdığı kadar eşit sütun',
      cizim: b(12, 10, 72, 44) + k(12, 10, 21, 20) + k(37.5, 10, 21, 20) + k(63, 10, 21, 20) + k(12, 34, 21, 20) + k(37.5, 34, 21, 20) + k(63, 34, 21, 20) },
    { id: 'frame', ad: 'Frame', tr: 'çerçeve', grup: 'yerlesim', hazir: true,
      ozet: 'Oranı sabit bir pencere',
      cizim: t(10, 14, 76, 36) + k(22, 14, 52, 36) },
    { id: 'reel', ad: 'Reel', tr: 'şerit', grup: 'yerlesim', hazir: true,
      ozet: 'Yana doğru uzayan zaman çizgisi',
      cizim: k(8, 14, 24, 30) + b(32, 14, 5, 30) + k(37, 14, 24, 30) + b(61, 14, 5, 30) + k(66, 14, 30, 30) + c(8.5, 50.5, 87, 5) + b(8, 50, 34, 6) },
    { id: 'imposter', ad: 'Imposter', tr: 'bindirme', grup: 'yerlesim', hazir: true,
      ozet: 'İçeriğin üstüne bilerek konan',
      cizim: c(14.5, 8.5, 67, 47) + k(20, 14, 56, 4) + k(20, 23, 56, 4) + k(20, 37, 56, 4) + k(20, 46, 56, 4) + b(32, 20, 32, 24) },
    { id: 'icon', ad: 'Icon', tr: 'ikon', grup: 'yerlesim', hazir: true,
      ozet: 'Harf gibi davranan çizim',
      cizim: k(14, 22, 20, 20) + b(34, 22, 6, 20) + k(40, 22, 9, 20) + k(53, 28, 12, 14) + k(69, 28, 12, 14) + '<path class="c" d="M8 42.5h80"/>' },

    { id: 'secim-rehberi', ad: 'Hangi yerleşim?', grup: 'arac', hazir: true,
      ozet: 'Birkaç soruda doğru parçayı bul',
      cizim: k(38, 8, 20, 12) + '<path class="c" d="M48 20v8M22 42V28h52v14M48 28v14"/>' + k(12, 42, 20, 12) + b(38, 42, 20, 12) + k(64, 42, 20, 12) },
    { id: 'atolye', ad: 'Atölye', grup: 'arac', hazir: true,
      ozet: 'Parçaları iç içe koy, kodunu al',
      cizim: b(12, 8, 72, 48) + k(18, 14, 60, 9) + k(18, 28, 18, 22) + b(36, 28, 5, 22) + k(41, 28, 37, 22) + c(46.5, 33.5, 26, 11) }
  ];

  D.kok = document.documentElement.dataset.kok || '';
  D.adres = (konu) => `${D.kok}konular/${konu.id}.html`;
})();
