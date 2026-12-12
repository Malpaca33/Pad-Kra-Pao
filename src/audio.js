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
  let muted = Boolean(initialMuted);
  const activeVoices = [];
  const MAX_VOICES = 14;

  const eatBuffers = [];
  const talkBuffers = [];
  let samplesDecoded = false;
  let lastEatIdx = -1;
  let lastTalkIdx = -1;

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
      master.gain.value = muted ? 0 : 0.72;
      const comp = ctx.createDynamicsCompressor();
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
    g.gain.linearRampToValueAtTime(gainPeak, t0 + Math.min(0.008, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    trackVoice(osc, t0 + dur + 0.02);
  }

  function playFormantChirp(fStart, fPeak, fEnd, dur, gainPeak, delay) {
    const c = ensureContext();
    if (!c || !master || muted) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const flt = c.createBiquadFilter();
    const g = c.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(fStart, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(fPeak, 60), t0 + dur * 0.45);
    osc.frequency.exponentialRampToValueAtTime(Math.max(fEnd, 60), t0 + dur);

    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(fPeak * 1.9, t0);
    flt.Q.value = 2.6;

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(master);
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
        master.gain.setValueAtTime(muted ? 0 : 0.72, ctx.currentTime);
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
      playTone('sine', 2100, 2450, 0.05, 0.09);
    },
    scrapeRice() {
      // Clean porcelain spoon clink (no harsh hiss/gas noise)
      playTone('sine', 1680 + Math.random() * 240, 1420, 0.035, 0.06);
    },
    scrapeMeat() {
      playTone('sine', 1420 + Math.random() * 200, 1180, 0.04, 0.07);
    },
    rimTap(isSteel) {
      if (isSteel) {
        playTone('sine', 2900, 2860, 0.24, 0.10);
        playTone('sine', 4130, 4090, 0.20, 0.06);
      } else {
        playTone('sine', 1800, 1740, 0.09, 0.10);
      }
    },
    pokeYolk() {
      // Clean cute watery bubble pop (removed low-frequency buzz/gas sound)
      playTone('sine', 420, 760, 0.075, 0.16, 0);
      playTone('sine', 680, 980, 0.065, 0.10, 0.035);
    },
    scoopBall() {
      playTone('triangle', 340, 580, 0.08, 0.14);
    },
    mouthAh() {
      const base = 480 + Math.random() * 70;
      playFormantChirp(base, base * 1.40, base * 1.24, 0.085, 0.14, 0);
    },
    bite() {
      // Randomly play one of the 5 cropped clips from 吃饭音效.mp3
      if (playSample(eatBuffers, false, 0.96, 0.94, 1.08, 0.90)) return;
      playTone('triangle', 360, 220, 0.055, 0.15, 0);
    },
    chew() {
      // Subtle follow-up random eating clip during chewing
      if (eatBuffers.length && Math.random() < 0.42) {
        playSample(eatBuffers, false, 0.62, 0.95, 1.12, 0.42);
      }
    },
    steam() {
      // Replaced gas/hiss noise with a tiny spicy sparkle chime
      playTone('sine', 1180, 1480, 0.06, 0.07, 0);
      playTone('sine', 1480, 1760, 0.07, 0.06, 0.05);
    },
    refillSlide() {
      playTone('sine', 1400, 1760, 0.08, 0.09, 0.05);
      playTone('sine', 1760, 2100, 0.10, 0.10, 0.16);
    },
    saveOk() {
      playTone('triangle', 880, 880, 0.10, 0.15, 0);
      playTone('triangle', 1320, 1320, 0.13, 0.17, 0.09);
    },
    payOk() {
      playTone('triangle', 1046, 1046, 0.09, 0.16, 0);
      playTone('triangle', 1318, 1318, 0.09, 0.16, 0.08);
      playTone('triangle', 1568, 1568, 0.12, 0.18, 0.16);
      playTone('sine', 2093, 2093, 0.18, 0.14, 0.24);
    },
    billSlap(index) {
      // Clean crisp bill flip + ascending chime (no gas/noise burst)
      const step = Math.min(index || 0, 7);
      const scale = [523, 587, 659, 784, 880, 1046, 1175, 1318];
      const note = scale[step] || 1046;
      playTone('triangle', 280, 420, 0.045, 0.15, 0);
      playTone('triangle', note, note * 1.03, 0.12, 0.16, 0.02);
    },
    coinCollect() {
      // Satisfying wallet pickup chime when clicking a banknote on the table
      playTone('triangle', 880, 1175, 0.08, 0.16, 0);
      playTone('sine', 1318, 1760, 0.14, 0.16, 0.06);
    },
    gibberish(syllables) {
      // Randomly play one of the 5 cropped clips from 机器人拟声说话.wav (00:00-00:11)
      if (playSample(talkBuffers, true, 0.90, 0.94, 1.08, 1.15)) return;
      const count = Math.max(4, Math.min(8, syllables || 5));
      const pool = [540, 620, 710, 800, 910];
      let cursor = 0;
      for (let i = 0; i < count; i++) {
        const base = pool[Math.floor(Math.random() * pool.length)];
        const dur = 0.055;
        playFormantChirp(base, base * 1.25, base * 0.95, dur, 0.15, cursor);
        cursor += dur + 0.018;
      }
    },
    squeak() {
      if (playSample(talkBuffers, true, 0.78, 1.02, 1.14, 0.45)) return;
      playFormantChirp(620, 960, 760, 0.09, 0.16, 0);
    },
    propTap() {
      playTone('triangle', 480, 620, 0.055, 0.12);
    }
  };
}
