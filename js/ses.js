/* Küçük ses aracı. Ses bağlamı ilk dokunuşta kurulur, dosya yüklenmez. */
(function () {
  'use strict';
  const D = window.Duzlem;
  let ac = null, cikis = null;

  const hazirla = () => {
    if (!ac) {
      const Baglam = window.AudioContext || window.webkitAudioContext;
      if (!Baglam) return null;
      ac = new Baglam();
      cikis = ac.createGain();
      cikis.gain.value = 0.5;
      const k = ac.createDynamicsCompressor();
      cikis.connect(k);
      k.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };

  D.ses = {
    /* f: frekans, t: kaç saniye sonra, s: süre */
    nota(f, t = 0, s = 0.45, guc = 0.35, tur = 'triangle') {
      if (!hazirla()) return;
      const o = ac.createOscillator(), g = ac.createGain(), b = ac.currentTime + t;
      o.type = tur;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, b);
      g.gain.exponentialRampToValueAtTime(guc, b + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, b + s);
      o.connect(g);
      g.connect(cikis);
      o.start(b);
      o.stop(b + s + 0.05);
    },
    /* Vurmalılar: alçalan ton ve süzülmüş gürültü */
    vur(tur, t = 0) {
      if (!hazirla()) return;
      const b = ac.currentTime + t, g = ac.createGain();
      g.connect(cikis);
      if (tur === 'dum') {
        const o = ac.createOscillator();
        o.frequency.setValueAtTime(150, b);
        o.frequency.exponentialRampToValueAtTime(45, b + 0.18);
        g.gain.setValueAtTime(0.9, b);
        g.gain.exponentialRampToValueAtTime(0.001, b + 0.25);
        o.connect(g);
        o.start(b);
        o.stop(b + 0.3);
        return;
      }
      const uz = tur === 'tek' ? 0.12 : 0.05;
      const tampon = ac.createBuffer(1, Math.ceil(ac.sampleRate * uz), ac.sampleRate);
      const v = tampon.getChannelData(0);
      for (let i = 0; i < v.length; i += 1) v[i] = Math.random() * 2 - 1;
      const k = ac.createBufferSource(), f = ac.createBiquadFilter();
      k.buffer = tampon;
      f.type = tur === 'tek' ? 'bandpass' : 'highpass';
      f.frequency.value = tur === 'tek' ? 1800 : 7000;
      g.gain.setValueAtTime(tur === 'tek' ? 0.7 : 0.35, b);
      g.gain.exponentialRampToValueAtTime(0.001, b + uz);
      k.connect(f);
      f.connect(g);
      k.start(b);
    },
    hazir: hazirla
  };
})();
