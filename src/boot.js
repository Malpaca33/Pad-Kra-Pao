import { ColorManagement } from 'three';
import { createBus } from './bus.js';
import { createStorage } from './storage.js';
import { decodeAllAssets } from './decodeAssets.js';
import { createRenderer } from './renderer.js';
import { createSceneRig } from './scene.js';
import { createFoodSystem } from './food.js';
import { createFrogSystem } from './frog.js';
import { createFxSystem } from './fx.js';
import { createAudioSystem } from './audio.js';
import { createInputSystem } from './input.js';
import { createFsm } from './fsm.js';
import { createHud } from './hud.js';
import { createCheckoutSystem } from './checkout.js';
import { createCardSystem } from './card.js';
import { createPerfManager } from './perf.js';

function showBootError() {
  const st = document.getElementById('poster-status');
  const poster = document.getElementById('poster');
  if (st) st.textContent = '轻点重试';
  if (poster) {
    poster.addEventListener('click', () => {
      window.location.reload();
    }, { once: true });
  }
}

async function boot() {
  ColorManagement.enabled = false;
  const canvas = document.getElementById('stage');
  if (!canvas) return;

  const bus = createBus();
  const storage = createStorage();
  const persisted = await storage.load();

  let rendererRig;
  let decoded;
  try {
    decoded = decodeAllAssets();
    rendererRig = createRenderer(canvas, decoded.meta ? decoded.meta.camera : null);
  } catch (err) {
    showBootError();
    return;
  }

  const rig = createSceneRig(decoded, persisted.quality);
  const food = createFoodSystem(rig, bus);
  const frog = createFrogSystem(rig, bus);
  const fx = createFxSystem(rig.scene, bus);
  const audio = createAudioSystem(persisted.muted);
  const input = createInputSystem(canvas, rendererRig, bus);
  const checkout = createCheckoutSystem({ rig, rendererRig, food, frog, fx, audio, storage, bus });
  const fsm = createFsm({ rig, rendererRig, input, food, frog, fx, audio, storage, checkout, bus });
  const hud = createHud({ storage, audio, bus });
  const card = createCardSystem({ rendererRig, rig, storage, audio, bus });
  const perf = createPerfManager({ rendererRig, rig, fx, audio, storage, fsm, card, bus });

  hud.initControls();
  window.addEventListener('resize', rendererRig.resize);

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (card.isOpen()) {
      card.close();
    } else if (checkout.isOpen()) {
      checkout.close();
    } else if (fsm.isCloseupActive()) {
      fsm.dismissCloseup();
    }
  });

  bus.on('fsm:state', ({ state }) => {
    input.setLocked(state === 'REFILL');
  });

  let lastTs = performance.now();
  let firstFrameDone = false;

  bus.on('loop:resetClock', () => {
    lastTs = performance.now();
  });

  function frame(now) {
    window.requestAnimationFrame(frame);
    if (perf.isPaused()) return;

    const rawDt = (now - lastTs) * 0.001;
    lastTs = now;
    const dt = Math.min(Math.max(rawDt, 0.001), 0.033);

    rendererRig.update(dt);
    fsm.update(dt);
    food.update(dt);
    frog.update(dt);
    fx.update(dt);
    checkout.update(dt);
    perf.tickFps(dt);

    rig.syncBills();
    rendererRig.renderer.render(rig.scene, rendererRig.camera);

    if (!firstFrameDone) {
      firstFrameDone = true;
      const poster = document.getElementById('poster');
      if (poster) {
        poster.classList.add('is-hidden');
        setTimeout(() => {
          if (poster.parentNode && poster.classList.contains('is-hidden')) {
            poster.style.display = 'none';
          }
        }, 260);
      }
    }
  }

  window.requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { boot().catch(showBootError); });
} else {
  boot().catch(showBootError);
}
