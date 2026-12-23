(function () {
  'use strict';
  const D = window.Duzlem, $ = D.$;
  const RESIM = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 600 400%22 width=%22600%22 height=%22400%22 preserveAspectRatio=%22none%22%3E%3Crect width=%22600%22 height=%22400%22 fill=%22%2323405a%22/%3E%3Ccircle cx=%22470%22 cy=%2295%22 r=%2242%22 fill=%22%23f3e3b5%22/%3E%3Cpath d=%22M0 290 130 190 250 280 380 165 600 300V400H0Z%22 fill=%22%231b2f42%22/%3E%3Cpath d=%22M0 330Q150 290 300 325T600 318V400H0Z%22 fill=%22%233b6b57%22/%3E%3Cg fill=%22%23e9b65c%22%3E%3Ccircle cx=%22165%22 cy=%22212%22 r=%2220%22/%3E%3Cpath d=%22M137 238h56l14 92h-84z%22/%3E%3C/g%3E%3Cpath d=%22M118 292 236 222%22 stroke=%22%235b3216%22 stroke-width=%227%22 stroke-linecap=%22round%22/%3E%3Cellipse cx=%22142%22 cy=%22282%22 rx=%2230%22 ry=%2219%22 transform=%22rotate%28-30 142 282%29%22 fill=%22%23a8622e%22/%3E%3Ccircle cx=%22146%22 cy=%22280%22 r=%225%22 fill=%22%235b3216%22/%3E%3Cpath d=%22M520 330v-46l-16 22h32l-16-40%22 stroke=%22%231b2f42%22 stroke-width=%2210%22 fill=%22%231b2f42%22/%3E%3C/svg%3E";
  const B = ['0rem', '0.5rem', '1rem', '1.5rem', '3rem'];

  /* Parçalar. ayar: ad → [etiket, seçenekler, koddaki varsayılan, CSS değişkeni] */
  const T = {
    stack: { ad: 'Stack', kap: true, ayar: { space: ['Aralık', B, '1.5rem'] } },
    box: { ad: 'Box', kap: true, ayar: { pad: ['İç boşluk', B, '1.5rem', '--pad'] } },
    center: { ad: 'Center', kap: true, ayar: { measure: ['Ölçü', ['20ch', '30ch', '45ch', '60ch'], '60ch', '--measure'], gutter: ['Kenar payı', B, '1rem', '--gutter'] } },
    cluster: { ad: 'Cluster', kap: true, ayar: { gap: ['Aralık', B, '1rem', '--gap'], justify: ['Dayama', ['flex-start', 'center', 'flex-end', 'space-between'], 'flex-start', 'justify-content'] } },
    sidebar: { ad: 'Sidebar', kap: true, ayar: { side: ['Yan genişliği', ['6rem', '10rem', '16rem', '20rem'], '16rem', '--side'], min: ['Ana en az', ['40%', '50%', '60%', '70%'], '50%', '--content-min'], gap: ['Aralık', B, '1.5rem', '--gap'] }, ilk: { side: '10rem' } },
    switcher: { ad: 'Switcher', kap: true, ayar: { threshold: ['Eşik', ['15rem', '20rem', '30rem', '40rem'], '30rem', '--threshold'], gap: ['Aralık', B, '1.5rem', '--gap'] } },
    cover: { ad: 'Cover', kap: true, ayar: { h: ['En az boy', ['12rem', '18rem', '24rem', '100vh'], '100vh', '--min-height'], bosluk: ['Boşluk', B, '1.5rem', '--cover-space'], ana: ['Asıl öğe', ['1. çocuk', '2. çocuk', '3. çocuk'], ''] }, ilk: { h: '18rem', ana: '1. çocuk' } },
    grid: { ad: 'Grid', kap: true, ayar: { min: ['En az sütun', ['6rem', '10rem', '16rem', '20rem'], '16rem', '--min'], gap: ['Aralık', B, '1.5rem', '--gap'] }, ilk: { min: '10rem' } },
    frame: { ad: 'Frame', kap: true, enCok: 1, ayar: { ratio: ['Oran', ['16 / 9', '4 / 3', '1 / 1', '3 / 4'], '16 / 9', '--ratio'] } },
    reel: { ad: 'Reel', kap: true, ayar: { item: ['Öğe genişliği', ['auto', '8rem', '12rem', '16rem'], 'auto', '--item'], gap: ['Aralık', B, '1rem', '--gap'] } },
    imposter: { ad: 'Imposter', kap: true, ayar: { margin: ['En az pay', B, '1rem', '--margin'] } },
    baslik: { ad: 'Başlık', yazi: 'Bahar konseri' },
    metin: { ad: 'Metin', yazi: 'Program iki bölümden oluşuyor.' },
    dugme: { ad: 'Düğme', yazi: 'Katıl' },
    ikonlu: { ad: 'İkonlu düğme', yazi: 'Kapat' },
    etiket: { ad: 'Etiket', yazi: 'hicaz' },
    resim: { ad: 'Resim', yazi: 'Bağlama çalan biri' }
  };
  const p = (t, a, ...c) => {
    const n = { t };
    if (T[t].kap) {
      n.a = {};
      Object.keys(T[t].ayar).forEach((k) => { n.a[k] = (a && a[k]) || (T[t].ilk && T[t].ilk[k]) || T[t].ayar[k][2]; });
      n.c = c;
    } else n.y = typeof a === 'string' ? a : T[t].yazi;
    return n;
  };
  const kart = (b, m) => p('box', { pad: '1rem' }, p('stack', { space: '0.5rem' }, p('frame', { ratio: '4 / 3' }, p('resim')), p('baslik', b), p('metin', m)));
  const sablon = {
    bos: () => [],
    liste: () => [p('grid', null, kart('Halk ezgileri', 'Cuma, 19.00'), kart('Çok sesli koro', 'Cumartesi, 20.00'), kart('Çocuk korosu', 'Pazar, 14.00'))],
    diyalog: () => [p('center', { measure: '45ch' }, p('box', null, p('stack', { space: '1rem' }, p('baslik', 'Kaydı sil'), p('metin', 'Prova kaydı kalıcı olarak silinecek.'), p('cluster', { gap: '0.5rem', justify: 'flex-end' }, p('dugme', 'Vazgeç'), p('dugme', 'Sil')))))],
    kunye: () => [p('box', { pad: '1rem' }, p('sidebar', { gap: '1rem' }, p('frame', { ratio: '1 / 1' }, p('resim')), p('stack', { space: '0.5rem' }, p('baslik', 'Bağlama'), p('metin', 'Perdeleri misinayla bağlanır, bu yüzden kaydırılabilir.'), p('cluster', { gap: '0.5rem' }, p('etiket', 'telli'), p('etiket', 'mızraplı')))))],
    tanitim: () => [p('stack', { space: '3rem' }, p('cover', { ana: '2. çocuk' }, p('cluster', { justify: 'space-between' }, p('etiket', 'Ezgi Korosu'), p('cluster', { gap: '0.5rem' }, p('etiket', 'Konserler'), p('etiket', 'Katıl'))), p('center', { measure: '30ch' }, p('stack', { space: '1rem' }, p('baslik', 'Sesini duyur'), p('metin', 'Her çarşamba, müzik sınıfında.'), p('dugme', 'Katıl'))), p('metin', 'Aşağıda: bahar programı')), p('switcher', { threshold: '20rem', gap: '1rem' }, p('box', { pad: '1rem' }, p('metin', 'Soprano ve alto')), p('box', { pad: '1rem' }, p('metin', 'Tenor ve bas'))))]
  };

  /* Durum. secili: kökten başlayan sıra dizisi, [] = sayfa */
  const gecerli = (l) => Array.isArray(l) && l.every((n) => n && T[n.t] && (T[n.t].kap ? n.a && gecerli(n.c) : typeof n.y === 'string'));
  let agac;
  try { agac = JSON.parse(D.kayit.al('atolye') || 'null'); } catch (e) { agac = null; }
  if (!gecerli(agac)) agac = sablon.kunye();
  let secili = [], gecmis = [];
  const kopya = (x) => JSON.parse(JSON.stringify(x));
  const dugum = (yol) => yol.reduce((n, i) => n.c[i], { c: agac });
  const degistir = (is) => {
    gecmis.push({ agac: kopya(agac), secili: secili.slice() });
    if (gecmis.length > 50) gecmis.shift();
    is();
    ciz();
  };

  /* Kod üretimi: varsayılandan ya da miras gelenden farklı ayar yazılır */
  const kac = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stackSinif = (v) => 'stack-' + v.replace('rem', '').replace('.', '-');
  const X = (g) => `${g}<svg class="icon" viewBox="0 0 10 10" width="0.75em" height="0.75em" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1,1 9,9 M9,1 1,9" /></svg>`;
  const uret = (n, { derin = 0, env = {}, ana = false, yol = null } = {}) => {
    const g = yol ? '' : '  '.repeat(derin), s = yol ? '' : '\n';
    const iz = yol ? ` data-yol="${yol.join('.')}"` : '';
    const ek = ana ? ' cover-main' : '';
    if (!T[n.t].kap) {
      const y = kac(n.y), c = (ad) => { const x = ((yol ? 'd-' + ad : '') + ek).trim(); return x ? ` class="${x}"` : ''; };
      if (n.t === 'baslik') return `${g}<h2${c('baslik')}${iz}>${y}</h2>`;
      if (n.t === 'metin') return `${g}<p${c('metin')}${iz}>${y}</p>`;
      if (n.t === 'etiket') return `${g}<span${c('etiket')}${iz}>${y}</span>`;
      if (n.t === 'dugme') return `${g}<button type="button"${c('dugme')}${iz}>${y}</button>`;
      if (n.t === 'ikonlu') return `${g}<button type="button"${c('dugme')}${iz}>${s}${X(yol ? '' : g + '  ')}${s || ' '}${yol ? '' : g + '  '}${y}${s}${g}</button>`;
      return `${g}<img${c('resim')}${iz} src="${yol ? RESIM : 'resim.jpg'}" alt="${y}">`;
    }
    const sinif = [n.t], st = [], e2 = Object.assign({}, env);
    if (n.t === 'stack' && n.a.space !== '1.5rem') sinif.push(stackSinif(n.a.space));
    Object.keys(T[n.t].ayar).forEach((k) => {
      const [, , vars, ad] = T[n.t].ayar[k];
      if (!ad) return;
      const v = n.a[k];
      if (ad.startsWith('--')) {
        if ((env[ad] || vars) !== v) { st.push(`${ad}: ${v}`); e2[ad] = v; }
      } else if (v !== vars) st.push(`${ad}: ${v}`);
    });
    if (n.c.some((x) => x.t === 'imposter') && n.t !== 'imposter') st.push('position: relative');
    const anaSira = n.t === 'cover' ? Math.min(n.c.length, parseInt(n.a.ana, 10) || 1) - 1 : -1;
    const ic = n.c.map((x, i) => uret(x, { derin: derin + 1, env: e2, ana: i === anaSira, yol: yol && yol.concat(i) })).join(s);
    const ac = `${g}<div class="${sinif.join(' ')}${ek}"${st.length ? ` style="${st.join('; ')}"` : ''}${iz}${yol ? ' data-tur-a="kap"' : ''}>`;
    if (!n.c.length) return yol ? `${ac}<span class="d-bos">${T[n.t].ad} boş</span></div>` : `${ac}</div>`;
    return `${ac}${s}${ic}${s}${g}</div>`;
  };
  const gez = (l, is) => l.forEach((n) => { is(n); if (n.c) gez(n.c, is); });
  const stackKurallari = () => {
    const v = new Set();
    gez(agac, (n) => { if (n.t === 'stack' && n.a.space !== '1.5rem') v.add(n.a.space); });
    return Array.from(v).sort().map((x) => `.${stackSinif(x)} > * + * {\n  margin-block-start: ${x};\n}`);
  };
  const stil = document.createElement('style');
  document.head.append(stil);

  /* Görevler */
  const say = (l, t) => { let n = 0; gez(l || [], (x) => { if (x.t === t) n += 1; }); return n; };
  const bul = (t, l = agac) => { const s = []; gez(l, (x) => { if (x.t === t) s.push(x); }); return s; };
  const gorevler = {
    duyuru: ['İçinde başlık, metin ve düğme olan, kenarlıklı bir duyuru kartı. Aralar eşit açılsın.', [
      ['Bir Box var', () => bul('box').length > 0],
      ['Box\'ın hemen içinde bir Stack var', () => bul('box').some((b) => b.c.some((x) => x.t === 'stack'))],
      ['O Stack\'te başlık, metin ve düğme var', () => bul('box').some((b) => b.c.some((x) => x.t === 'stack' && ['baslik', 'metin'].every((t) => x.c.some((y) => y.t === t)) && x.c.some((y) => y.t === 'dugme' || y.t === 'ikonlu')))]]],
    ust: ['Bir uçta sitenin adı, öteki uçta en az üç bağlantı. Yer kalmayınca bağlantıların hepsi birden alta insin.', [
      ['İki uca yaslanan (space-between) bir Cluster var', () => bul('cluster').some((c) => c.a.justify === 'space-between')],
      ['Onun içinde ikinci bir Cluster var', () => bul('cluster').some((c) => c.a.justify === 'space-between' && c.c.some((x) => x.t === 'cluster'))],
      ['İçteki Cluster\'da en az üç etiket var', () => bul('cluster').some((c) => c.c.some((x) => x.t === 'cluster' && x.c.filter((y) => y.t === 'etiket').length >= 3))],
      ['Sitenin adı içteki kümenin dışında duruyor', () => bul('cluster').some((c) => c.c.some((x) => x.t === 'cluster') && c.c.some((x) => !T[x.t].kap))]]],
    kartlar: ['En az üç konser kartı. Sığdığı kadar sütun olsun, resimler aynı oranda dursun.', [
      ['Bir Grid var', () => bul('grid').length > 0],
      ['Grid\'in içinde en az üç Box var', () => bul('grid').some((x) => x.c.filter((y) => y.t === 'box').length >= 3)],
      ['Her Box\'ta bir Stack var', () => bul('grid').some((x) => { const b = x.c.filter((y) => y.t === 'box'); return b.length >= 3 && b.every((y) => say(y.c, 'stack') > 0); })],
      ['Her Box\'ta Frame içinde bir resim var', () => bul('grid').some((x) => { const b = x.c.filter((y) => y.t === 'box'); return b.length >= 3 && b.every((y) => bul('frame', y.c).some((f) => say(f.c, 'resim') > 0)); })]]],
    acilis: ['Üstte bir menü, tam ortada başlık, altta küçük bir not. Başlık hem yatayda hem dikeyde ortalansın.', [
      ['Bir Cover var', () => bul('cover').length > 0],
      ['Cover\'ın üç çocuğu var, asıl öğe ikincisi', () => bul('cover').some((x) => x.c.length === 3 && x.a.ana === '2. çocuk')],
      ['Asıl öğe bir Center ve içinde başlık var', () => bul('cover').some((x) => { const o = x.c[(parseInt(x.a.ana, 10) || 1) - 1]; return o && o.t === 'center' && say(o.c, 'baslik') > 0; })],
      ['İlk çocuk bir Cluster', () => bul('cover').some((x) => x.c[0] && x.c[0].t === 'cluster')]]],
    serbest: ['Hedef yok. Aklındaki bir ekranı kur ya da telefonunda gördüğün bir arayüzün hangi parçalardan oluştuğunu bulmaya çalış.', []]
  };
  let gorev = 'duyuru';
  const gorevCiz = () => {
    const [m, l] = gorevler[gorev];
    $('gorev-metin').textContent = m;
    const s = l.map((x) => x[1]());
    $('gorev-liste').innerHTML = l.map((x, i) => `<li${s[i] ? ' data-tamam' : ''}>${x[0]}<span class="gizli-metin">${s[i] ? ' (tamam)' : ' (eksik)'}</span></li>`).join('');
    const n = s.filter(Boolean).length;
    if (!l.length) D.sonuc($('gorev-sonuc'), '', 'Kodunu almayı unutma.');
    else D.sonuc($('gorev-sonuc'), n === l.length ? 'iyi' : '', n === l.length ? 'Tamam. Şimdi kabı daraltıp gerçekten dayanıp dayanmadığına bak.' : `${l.length} koşuldan ${n} tanesi tamam.`);
  };

  /* Çizim */
  const hedef = () => { // yeni parça nereye girer
    const n = dugum(secili);
    if (!secili.length) return { yol: [], n };
    if (T[n.t].kap) return { yol: secili, n };
    return { yol: secili.slice(0, -1), n: dugum(secili.slice(0, -1)) };
  };
  const dolu = (h) => h.yol.length > 0 && T[h.n.t].enCok && h.n.c.length >= T[h.n.t].enCok;
  function ciz() {
    const o = $('onizleme');
    o.innerHTML = agac.length ? agac.map((n, i) => uret(n, { yol: [i] })).join('') : '<p class="d-bos">Sayfa boş. Yukarıdan bir yerleşim ekle.</p>';
    const kural = stackKurallari();
    stil.textContent = kural.join('\n');
    if (secili.length) { const e = o.querySelector(`[data-yol="${secili.join('.')}"]`); if (e) e.setAttribute('data-secili', ''); }

    const satir = [['', 'Sayfa', 0, false]];
    const topla = (l, y) => l.forEach((n, i) => { const z = y.concat(i); satir.push([z.join('.'), T[n.t].kap ? T[n.t].ad : `${T[n.t].ad}: ${n.y}`, z.length, !T[n.t].kap]); if (n.c) topla(n.c, z); });
    topla(agac, []);
    const odakta = document.activeElement && document.activeElement.closest('#agac');
    $('agac').textContent = '';
    satir.forEach(([y, ad, d, yaprak]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.yol = y;
      b.textContent = ad;
      b.style.setProperty('--d', d);
      if (yaprak) b.dataset.yaprak = '';
      b.setAttribute('aria-pressed', String(y === secili.join('.')));
      $('agac').append(b);
    });
    if (odakta) { const b = $('agac').querySelector('[aria-pressed="true"]'); if (b) b.focus({ preventScroll: true }); }

    const n = dugum(secili), a = $('ayarlar');
    a.textContent = '';
    $('ayar-baslik').textContent = secili.length ? `${T[n.t].ad} ayarları` : 'Ayarlar';
    if (!secili.length) a.innerHTML = '<p class="ikincil">Sayfanın ayarı yok. Yapıdan ya da önizlemeden bir parça seç.</p>';
    else if (T[n.t].kap) {
      Object.keys(T[n.t].ayar).forEach((k) => {
        const [et, sec] = T[n.t].ayar[k];
        const s = D.yap(`<div class="alan-a"><label for="a-${k}">${et}</label><select id="a-${k}">${sec.map((x) => `<option${x === n.a[k] ? ' selected' : ''}>${x}</option>`).join('')}</select></div>`);
        s.lastChild.addEventListener('change', (e) => { const v = e.target.value; degistir(() => { n.a[k] = v; }); const y = $('a-' + k); if (y) y.focus({ preventScroll: true }); });
        a.append(s);
      });
    } else {
      const s = D.yap(`<div class="alan-a"><label for="a-yazi">${n.t === 'resim' ? 'Alternatif metin' : 'Yazı'}</label><input id="a-yazi" type="text" maxlength="200" autocomplete="off"></div>`);
      s.lastChild.value = n.y;
      s.lastChild.addEventListener('change', (e) => { const v = e.target.value; degistir(() => { n.y = v; }); });
      a.append(s);
    }

    const i = secili[secili.length - 1], kardes = secili.length ? dugum(secili.slice(0, -1)).c.length : 0;
    const kapali = { yukari: !secili.length || i === 0, asagi: !secili.length || i === kardes - 1, cogalt: !secili.length || (secili.length > 1 && !!T[dugum(secili.slice(0, -1)).t].enCok), sil: !secili.length, geri: !gecmis.length };
    $('islem').querySelectorAll('button').forEach((b) => b.setAttribute('aria-disabled', String(!!kapali[b.dataset.is])));
    const h = hedef();
    $('palet').querySelectorAll('button').forEach((b) => b.setAttribute('aria-disabled', String(!!dolu(h))));

    const u = [];
    gez(agac, (x) => {
      if (x.t === 'sidebar' && x.c.length !== 2) u.push(`Sidebar iki çocuk bekler, şu an ${x.c.length} tane var.`);
      if (x.t === 'frame' && x.c.length === 0) u.push('Frame boş. İçine bir resim koy.');
      if (x.t === 'switcher' && x.c.length > 4) u.push('Switcher dörtten çok öğede hep alt alta dizer. Grid daha uygun olabilir.');
      if (x.t === 'cover' && x.c.length > 3) u.push('Cover en çok üç çocukla düşünülmüştür. Fazlasını bir Stack içinde topla.');
    });
    const yer = h.yol.length ? T[h.n.t].ad : 'sayfa';
    D.sonuc($('atolye-sonuc'), u.length ? 'kotu' : '', u.length ? u[0] : dolu(h) ? 'Frame tek çocuk alır. Yeni parça için başka bir kap seç.' : `Yeni parça şuraya eklenecek: ${yer}.`);

    $('kod-html').textContent = agac.map((x) => uret(x)).join('\n') || '<!-- sayfa boş -->';
    const kul = Object.keys(D.kodlar).filter((k) => (k === 'icon' ? say(agac, 'ikonlu') : say(agac, k)));
    $('kod-css').textContent = ['*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}', '/* aralıkları yerleşimler versin */\nh2, p {\n  margin: 0;\n}', ...(say(agac, 'resim') ? ['img {\n  max-inline-size: 100%;\n}'] : []), ...kul.map((k) => (k === 'icon' ? D.kodlar.icon.split('\n\n')[0] : D.kodlar[k])), ...kural].join('\n\n');
    gorevCiz();
    D.kayit.koy('atolye', JSON.stringify(agac));
  }

  /* Olaylar */
  $('agac').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; secili = b.dataset.yol ? b.dataset.yol.split('.').map(Number) : []; ciz(); });
  $('onizleme').addEventListener('click', (e) => { const o = e.target.closest('[data-yol]'); secili = o ? o.dataset.yol.split('.').map(Number) : []; ciz(); });
  $('palet').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const h = hedef(), yaprak = secili.length && !T[dugum(secili).t].kap;
    const yer = yaprak ? secili[secili.length - 1] + 1 : h.n.c.length;
    degistir(() => {
      h.n.c.splice(yer, 0, p(b.dataset.ekle));
      // Eklenen kapsa seçilir ki sıradaki parça içine girsin
      if (T[b.dataset.ekle].kap) secili = h.yol.concat(yer); else if (yaprak) secili = h.yol.concat(yer);
    });
  });
  $('islem').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    if (b.dataset.is === 'geri') { const g = gecmis.pop(); agac = g.agac; secili = g.secili; ciz(); return; }
    const ust = secili.slice(0, -1), i = secili[secili.length - 1], l = dugum(ust).c;
    degistir(() => {
      if (b.dataset.is === 'sil') { l.splice(i, 1); secili = l.length ? ust.concat(Math.min(i, l.length - 1)) : ust; }
      else if (b.dataset.is === 'cogalt') { l.splice(i + 1, 0, kopya(l[i])); secili = ust.concat(i + 1); }
      else { const j = b.dataset.is === 'yukari' ? i - 1 : i + 1; [l[i], l[j]] = [l[j], l[i]]; secili = ust.concat(j); }
    });
  });
  $('sablon').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) degistir(() => { agac = sablon[b.dataset.s](); secili = []; }); });
  D.secim($('gorev-secim'), (d) => { gorev = d; gorevCiz(); });
  D.acKapa($('rontgen-a'), (d) => $('onizleme').toggleAttribute('data-cizgi', d.cizgi));
  ciz();
  D.kap($('atolye-kap'));
})();
