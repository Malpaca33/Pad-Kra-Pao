import { EAT_CLIPS_B64, TALK_CLIPS_B64 } from './audioSamples.js';

function b64ToArrayBuffer(b64) {
  const bin = window.atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes.buffer;
}

export function createAudioSystem(initialMuted) {
  let ctx = null;
  let master = null;
  let warmBus = null;
  let muted = Boolean(initialMuted);
  const activeVoices = [];
  const MAX_VOICES = 14;

  const eatBuffers = [];
  const talkBuffers = [];
  let samplesDecoded = false;
  let lastEatIdx = -1;
  let lastTalkIdx = -1;
  let lastScrapeTs = 0;

  function decodeSampleClips(c) {
    if (samplesDecoded || !c) return;
    samplesDecoded = true;
    for (let i = 0; i < EAT_CLIPS_B64.length; i++) {
      try {
        c.decodeAudioData(b64ToArrayBuffer(EAT_CLIPS_B64[i]), (buf) => {
          if (buf) eatBuffers.push(buf);
        }, () => {});
      } catch (_) {}
    }
    for (let i = 0; i < TALK_CLIPS_B64.length; i++) {
      try {
        c.decodeAudioData(b64ToArrayBuffer(TALK_CLIPS_B64[i]), (buf) => {
          if (buf) talkBuffers.push(buf);
        }, () => {});
      } catch (_) {}
    }
  }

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
      master.gain.value = muted ? 0 : 0.74;

      // Global warm lowpass bus for all UI/foley notes so nothing ever sounds metallic or shrill ("叮叮叮")
      warmBus = ctx.createBiquadFilter();
      warmBus.type = 'lowpass';
      warmBus.frequency.value = 1050;
      warmBus.Q.value = 0.7;

      const comp = ctx.createDynamicsCompressor();
      warmBus.connect(master);
      master.connect(comp);
      comp.connect(ctx.destination);

      decodeSampleClips(ctx);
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

  function pickRandomIdx(len, lastIdx) {
    if (len <= 1) return 0;
    let idx = Math.floor(Math.random() * len);
    if (idx === lastIdx) idx = (idx + 1) % len;
    return idx;
  }

  function playSample(pool, isTalk, gainVal, rateMin, rateMax, maxDur) {
    const c = ensureContext();
    if (!c || !master || muted || !pool.length) return false;
    const idx = pickRandomIdx(pool.length, isTalk ? lastTalkIdx : lastEatIdx);
    if (isTalk) lastTalkIdx = idx;
    else lastEatIdx = idx;

    const buf = pool[idx];
    const src = c.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rateMin + Math.random() * (rateMax - rateMin);
    const g = c.createGain();
    g.gain.value = gainVal;
    src.connect(g);
    g.connect(master);
    const dur = Math.min(buf.duration, maxDur || buf.duration);
    src.start(c.currentTime, 0, dur);
    trackVoice(src, c.currentTime + dur + 0.04);
    return true;
  }

  // Warm marimba / wooden kalimba note routed through warmBus (zero piercing high frequencies)
  function playWarmNote(type, f0, f1, dur, gainPeak, delay) {
    const c = ensureContext();
    if (!c || !warmBus || muted) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 28), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + Math.min(0.010, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(warmBus);
    osc.start(t0);
    trackVoice(osc, t0 + dur + 0.02);
  }

  function playFormantChirp(fStart, fPeak, fEnd, dur, gainPeak, delay) {
    const c = ensureContext();
    if (!c || !warmBus || muted) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const flt = c.createBiquadFilter();
    const g = c.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(fStart, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(fPeak, 60), t0 + dur * 0.45);
    osc.frequency.exponentialRampToValueAtTime(Math.max(fEnd, 60), t0 + dur);

    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(Math.min(920, fPeak * 1.5), t0);
    flt.Q.value = 2.0;

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.010);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(warmBus);
    osc.start(t0);
    trackVoice(osc, t0 + dur + 0.02);
  }

  return {
    unlock() {
      ensureContext();
    },
    setMuted(m) {
      muted = Boolean(m);
      if (master && ctx) {
        master.gain.setValueAtTime(muted ? 0 : 0.74, ctx.currentTime);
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
      // Soft warm wooden touch
      playWarmNote('sine', 240, 310, 0.055, 0.08);
    },
    scrapeRice() {
      const now = performance.now();
      if (now - lastScrapeTs < 110) return;
      lastScrapeTs = now;
      playWarmNote('triangle', 210 + Math.random() * 30, 175, 0.045, 0.055);
    },
    scrapeMeat() {
      const now = performance.now();
      if (now - lastScrapeTs < 110) return;
      lastScrapeTs = now;
      playWarmNote('triangle', 185 + Math.random() * 25, 150, 0.048, 0.06);
    },
    rimTap() {
      // Gentle muted wooden knock instead of shrill metallic ringing
      playWarmNote('triangle', 260, 185, 0.065, 0.08);
    },
    pokeYolk() {
      // Soft round water-drop bloop
      playWarmNote('sine', 310, 520, 0.085, 0.15, 0);
      playWarmNote('sine', 440, 620, 0.070, 0.09, 0.035);
    },
    scoopBall() {
      // Plump bouncy pudding pop
      playWarmNote('sine', 260, 440, 0.09, 0.14);
    },
    mouthAh() {
      const base = 360 + Math.random() * 45;
      playFormantChirp(base, base * 1.32, base * 1.16, 0.095, 0.12, 0);
    },
    bite() {
      if (playSample(eatBuffers, false, 0.96, 0.94, 1.08, 0.90)) return;
      playWarmNote('triangle', 300, 190, 0.06, 0.14, 0);
    },
    chew() {
      if (eatBuffers.length && Math.random() < 0.42) {
        playSample(eatBuffers, false, 0.62, 0.95, 1.12, 0.42);
      }
    },
    steam() {
      // Keep silent so the real eating sample plays cleanly without any high-pitched ping
    },
    refillSlide() {
      // Warm marimba fifth interval (C4 -> G4)
      playWarmNote('triangle', 262, 262, 0.12, 0.11, 0.04);
      playWarmNote('triangle', 392, 392, 0.16, 0.12, 0.14);
    },
    saveOk() {
      // Warm pleasant marimba major chord (F4 -> A4 -> C5)
      playWarmNote('triangle', 349, 349, 0.14, 0.14, 0);
      playWarmNote('triangle', 440, 440, 0.15, 0.14, 0.07);
      playWarmNote('sine', 523, 523, 0.22, 0.15, 0.14);
    },
    payOk() {
      // Warm rich acoustic marimba triad (G4 -> B4 -> D5 -> G5 soft)
      playWarmNote('triangle', 392, 392, 0.13, 0.15, 0);
      playWarmNote('triangle', 494, 494, 0.13, 0.15, 0.07);
      playWarmNote('triangle', 587, 587, 0.16, 0.16, 0.14);
      playWarmNote('sine', 784, 784, 0.24, 0.13, 0.22);
    },
    billSlap(index) {
      // Tactile warm tabletop card thud ("啪!") — zero high-pitched bell scale!
      const pitchJit = 1 + ((index || 0) % 3) * 0.04;
      playWarmNote('sine', 148 * pitchJit, 66, 0.065, 0.22, 0);
      playWarmNote('triangle', 340 * pitchJit, 175, 0.048, 0.14, 0.006);
    },
    coinCollect() {
      // Warm mellow kalimba two-note interval (D4 -> A4)
      playWarmNote('triangle', 294, 294, 0.11, 0.15, 0);
      playWarmNote('sine', 440, 440, 0.18, 0.16, 0.065);
    },
    gibberish(syllables) {
      if (playSample(talkBuffers, true, 0.90, 0.94, 1.08, 1.15)) return;
      const count = Math.max(4, Math.min(7, syllables || 5));
      const pool = [340, 390, 440, 490, 540];
      let cursor = 0;
      for (let i = 0; i < count; i++) {
        const base = pool[Math.floor(Math.random() * pool.length)];
        const dur = 0.06;
        playFormantChirp(base, base * 1.22, base * 0.96, dur, 0.14, cursor);
        cursor += dur + 0.02;
      }
    },
    squeak() {
      if (playSample(talkBuffers, true, 0.78, 1.02, 1.14, 0.45)) return;
      playFormantChirp(420, 580, 460, 0.095, 0.14, 0);
    },
    propTap() {
      playWarmNote('triangle', 320, 230, 0.06, 0.12);
    },
    pour() {
      playWarmNote('sine', 520, 300, 0.09, 0.10);
      playWarmNote('sine', 640, 380, 0.08, 0.08, 0.07);
      playWarmNote('sine', 480, 280, 0.08, 0.07, 0.15);
    },
    pucker() {
      playWarmNote('sawtooth', 1500, 380, 0.22, 0.09);
      playWarmNote('sine', 900, 260, 0.30, 0.10, 0.05);
    },
    boing() {
      playWarmNote('sine', 180, 520, 0.14, 0.16);
      playWarmNote('sine', 520, 220, 0.20, 0.12, 0.14);
    },
    burp() {
      playWarmNote('sawtooth', 130, 62, 0.32, 0.16);
      playWarmNote('square', 98, 54, 0.22, 0.07, 0.04);
      playWarmNote('sine', 700, 180, 0.40, 0.08, 0.30);
    },
    slurp() {
      playWarmNote('sine', 260, 760, 0.16, 0.14);
      playWarmNote('triangle', 760, 200, 0.14, 0.12, 0.16);
    }
  };
}
