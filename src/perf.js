export function createPerfManager({ rendererRig, rig, fx, audio, storage, fsm, card, bus }) {
  const canvas = rendererRig.renderer.domElement;
  let quality = storage.get().quality || 'auto';
  let frameCount = 0;
  let windowElapsed = 0;
  let liveFps = 60;
  let pausedByModal = false;
  let pausedByHidden = false;
  let contextLost = false;

  function applyQuality(q) {
    quality = q;
    if (q === 'low') {
      rendererRig.setDprCap(1.0);
      rig.setLowQuality(true);
      fx.setLowQuality(true);
    } else if (q === 'mid') {
      rendererRig.setDprCap(1.25);
      rig.setLowQuality(false);
      fx.setLowQuality(false);
    } else {
      rendererRig.setDprCap(1.5);
      rig.setLowQuality(false);
      fx.setLowQuality(false);
    }
    fx.setDprScale(rendererRig.getDprCap());
    storage.get().quality = q;
    storage.scheduleSave();
  }

  // Apply persisted downgraded quality immediately (monotonic downgrade)
  if (quality === 'low' || quality === 'mid') {
    applyQuality(quality);
  } else {
    fx.setDprScale(rendererRig.getDprCap());
  }

  function tickFps(dt) {
    if (dt <= 0) return;
    frameCount++;
    windowElapsed += dt;
    if (windowElapsed >= 2.0) {
      liveFps = frameCount / windowElapsed;
      frameCount = 0;
      windowElapsed = 0;
      // Only downgrade, never upgrade
      if (liveFps < 30 && quality !== 'low') {
        applyQuality('low');
      } else if (liveFps < 45 && quality === 'auto') {
        applyQuality('mid');
      }
    }
  }

  // Visibility handling
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pausedByHidden = true;
      audio.suspend();
      storage.flush();
    } else {
      pausedByHidden = false;
      audio.resume();
      bus.emit('loop:resetClock');
    }
  });

  // WebGL context lost / restored recovery
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
    const poster = document.getElementById('poster');
    const st = document.getElementById('poster-status');
    if (st) st.textContent = '轻点恢复';
    if (poster) {
      poster.classList.remove('is-hidden');
      poster.style.display = 'flex';
    }
  }, false);

  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    rendererRig.resize();
    const poster = document.getElementById('poster');
    if (poster) poster.classList.add('is-hidden');
    bus.emit('loop:resetClock');
  }, false);

  bus.on('loop:pause', (p) => {
    pausedByModal = Boolean(p);
    if (!pausedByModal) bus.emit('loop:resetClock');
  });

  // Debug & verification hook for @verifier (G2/G3/G7/G11)
  window.__GAPAO_DEBUG__ = {
    getStats() {
      const info = rendererRig.renderer.info.render;
      return {
        calls: info.calls,
        triangles: info.triangles,
        fps: Math.round(liveFps),
        quality,
        dpr: rendererRig.getDprCap(),
        state: fsm.getState(),
        plateOffsetX: rig.materials.porcelain.uniforms.uOffset.value.x,
        steelOffsetX: rig.materials.steelPlate.uniforms.uOffset.value.x,
        domNodes: document.querySelectorAll('*').length,
        storage: storage.get()
      };
    },
    testTrigger(action, arg) {
      if (action === 'openCard') {
        card.open();
        return true;
      }
      if (action === 'closeCard') {
        card.close();
        return true;
      }
      return fsm.testTrigger(action, arg);
    }
  };

  return {
    tickFps,
    isPaused() {
      return pausedByModal || pausedByHidden || contextLost;
    }
  };
}
