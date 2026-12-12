export function createAudioSystem(initialMuted) {
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let muted = Boolean(initialMuted);
  const activeVoices = [];
  const MAX_VOICES = 8;

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (_) {}
      }
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.6;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp);
      comp.connect(ctx.destination);

      // Shared 1s white noise buffer
      const sr = ctx.sampleRate || 44100;
      noiseBuf = ctx.createBuffer(1, sr, sr);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < sr; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function trackVoice(node, stopTime) {
    while (activeVoices.length >= MAX_VOICES) {
      const old = activeVoices.shift();
      try { old.stop(); } catch (_) {}
    }
    activeVoices.push(node);
    node.onended = () => {
      const idx = activeVoices.indexOf(node);
      if (idx >= 0) activeVoices.splice(idx, 1);
    };
    try { node.stop(stopTime); } catch (_) {}
  }

  function playTone(type, f0, f1, dur, gainPeak, delay) {
    const c = ensureContext();
    if (!c || !master || muted) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    trackVoice(osc, t0 + dur + 0.02);
  }

  function playNoise(filterType, f0, f1, q, dur, gainPeak, delay) {
    const c = ensureContext();
    if (!c || !master || !noiseBuf || muted) return;
    const t0 = c.currentTime + (delay || 0);
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const flt = c.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) {
      flt.frequency.exponentialRampToValueAtTime(Math.max(f1, 40), t0 + dur);
    }
    if (q) flt.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(master);
    src.start(t0, Math.random() * 0.5, dur + 0.02);
    trackVoice(src, t0 + dur + 0.02);
  }

  return {
    unlock() {
      ensureContext();
    },
    setMuted(m) {
      muted = Boolean(m);
      if (master && ctx) {
        master.gain.setValueAtTime(muted ? 0 : 0.6, ctx.currentTime);
      }
    },
    isMuted() { return muted; },
    suspend() {
      if (ctx && ctx.state === 'running') {
        try { ctx.suspend(); } catch (_) {}
      }
    },
    resume() {
      if (ctx && ctx.state === 'suspended' && !muted) {
        try { ctx.resume(); } catch (_) {}
      }
    },
    pickup() {
      playTone('sine', 2400, 2200, 0.06, 0.12);
      playTone('sine', 3600, 3400, 0.055, 0.08);
    },
    scrapeRice(speed) {
      const g = Math.min(0.24, 0.08 + (speed || 0.5) * 0.06);
      playNoise('bandpass', 3000, 2600, 0.8, 0.03, g);
    },
    scrapeMeat(speed) {
      const g = Math.min(0.24, 0.09 + (speed || 0.5) * 0.05);
      playNoise('lowpass', 1200, 900, 0.7, 0.04, g);
      playNoise('highpass', 3800, 3800, 1.0, 0.012, 0.09, 0.01);
      playNoise('highpass', 4200, 4200, 1.0, 0.01, 0.07, 0.024);
    },
    rimTap(isSteel) {
      if (isSteel) {
        playTone('sine', 2900, 2860, 0.4, 0.14);
        playTone('sine', 4130, 4090, 0.36, 0.10);
      } else {
        playTone('sine', 1800, 1740, 0.12, 0.15);
      }
    },
    pokeYolk() {
      playTone('sine', 180, 90, 0.12, 0.22);
      playNoise('lowpass', 600, 350, 1.2, 0.12, 0.22);
    },
    scoopBall() {
      playTone('triangle', 320, 520, 0.09, 0.18);
      playNoise('bandpass', 900, 1400, 1.5, 0.08, 0.12);
    },
    mouthAh() {
      playTone('sine', 400, 700, 0.035, 0.15);
    },
    bite() {
      playTone('sine', 120, 65, 0.05, 0.28);
      playNoise('bandpass', 1600, 800, 0.9, 0.045, 0.16);
    },
    chew(foodType) {
      if (foodType === 'cucumber') {
        playNoise('bandpass', 4500, 3400, 1.6, 0.025, 0.28);
      } else if (foodType === 'meat') {
        playNoise('lowpass', 1500, 900, 0.8, 0.05, 0.20);
        playNoise('highpass', 3600, 3600, 1.0, 0.014, 0.08, 0.012);
      } else if (foodType === 'egg') {
        playNoise('lowpass', 500, 320, 1.0, 0.07, 0.22);
      } else if (foodType === 'curry') {
        playTone('triangle', 200, 250, 0.06, 0.18);
      } else {
        playNoise('lowpass', 900, 650, 0.9, 0.05, 0.18);
      }
    },
    steam() {
      playNoise('highpass', 6000, 4800, 0.7, 0.6, 0.18);
    },
    refillSlide() {
      playNoise('bandpass', 600, 1500, 1.2, 0.36, 0.16);
      playTone('sine', 1800, 1750, 0.10, 0.14, 0.32);
    },
    saveOk() {
      playTone('triangle', 880, 880, 0.10, 0.16, 0);
      playTone('triangle', 1320, 1320, 0.13, 0.18, 0.09);
    },
    squeak() {
      playTone('sine', 620, 980, 0.08, 0.18);
    },
    propTap() {
      playNoise('bandpass', 1500, 1100, 1.4, 0.045, 0.16);
      playTone('triangle', 420, 260, 0.05, 0.12);
    }
  };
}
