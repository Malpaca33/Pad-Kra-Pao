export function createHud({ storage, audio, bus }) {
  const elHud = document.getElementById('hud');
  const elSub = document.getElementById('hud-sub');
  const elBarPorcelain = document.getElementById('bar-porcelain');
  const elBarSteel = document.getElementById('bar-steel');
  const elBarCurry = document.getElementById('bar-curry');
  const elBtnMute = document.getElementById('btn-mute');
  const elBtnCard = document.getElementById('btn-card');
  const elSticker = document.getElementById('sticker');
  const elCombo = document.getElementById('combo-tag');
  const elStamp = document.getElementById('stamp');
  const elOnboard = document.getElementById('onboard');

  let stickerTimer = 0;
  let comboTimer = 0;
  let stampTimer = 0;

  function updateStats() {
    const st = storage.get();
    const bowlNum = st.clears + 1;
    if (elSub) {
      elSub.textContent = '第 ' + bowlNum + ' 碗 · 已喂 ' + st.bites + ' 口';
    }
    if (elBtnCard) {
      elBtnCard.disabled = st.clears < 1;
    }
  }

  function updateMuteVisual() {
    if (!elBtnMute) return;
    if (audio.isMuted()) {
      elBtnMute.classList.add('is-muted');
    } else {
      elBtnMute.classList.remove('is-muted');
    }
  }

  function initControls() {
    if (elBtnMute) {
      elBtnMute.disabled = false;
      elBtnMute.addEventListener('click', () => {
        audio.unlock();
        const next = !audio.isMuted();
        audio.setMuted(next);
        storage.get().muted = next;
        storage.scheduleSave();
        updateMuteVisual();
      });
    }
    if (elBtnCard) {
      elBtnCard.addEventListener('click', () => {
        if (elBtnCard.disabled) return;
        bus.emit('card:open');
      });
    }
    updateStats();
    updateMuteVisual();
    if (elOnboard && !storage.get().onboarded) {
      elOnboard.classList.add('is-show');
    }
  }

  bus.on('food:ratios', (r) => {
    if (elBarPorcelain) elBarPorcelain.style.setProperty('--v', Math.max(0, Math.min(1, r.porcelain)).toFixed(3));
    if (elBarSteel) elBarSteel.style.setProperty('--v', Math.max(0, Math.min(1, r.steel)).toFixed(3));
    if (elBarCurry) elBarCurry.style.setProperty('--v', Math.max(0, Math.min(1, r.curry)).toFixed(3));
  });

  bus.on('fsm:state', ({ state }) => {
    if (!elHud) return;
    if (state === 'CARRYING' || state === 'ANTICIPATION') {
      elHud.classList.add('is-dimmed');
    } else {
      elHud.classList.remove('is-dimmed');
    }
  });

  bus.on('bite:done', ({ combo }) => {
    updateStats();
    if (combo >= 3 && elCombo) {
      elCombo.textContent = '×' + combo;
      elCombo.style.left = '56%';
      elCombo.style.top = '18%';
      elCombo.classList.add('is-show');
      clearTimeout(comboTimer);
      comboTimer = setTimeout(() => elCombo.classList.remove('is-show'), 1100);
    }
  });

  bus.on('hud:sticker', ({ label, gold, x, y }) => {
    if (!elSticker || !label) return;
    const w = window.innerWidth || 390;
    const clampedX = Math.max(54, Math.min(w - 54, x));
    const clampedY = Math.max(92, y);
    elSticker.textContent = label;
    elSticker.className = gold ? 'is-gold' : '';
    elSticker.style.left = clampedX + 'px';
    elSticker.style.top = clampedY + 'px';
    // Force reflow to restart pop animation
    void elSticker.offsetWidth;
    elSticker.classList.add('is-show');
    clearTimeout(stickerTimer);
    stickerTimer = setTimeout(() => elSticker.classList.remove('is-show'), 950);
  });

  bus.on('refill:start', ({ x, y }) => {
    updateStats();
    if (elStamp) {
      elStamp.style.left = x + 'px';
      elStamp.style.top = y + 'px';
      elStamp.classList.add('is-show');
      clearTimeout(stampTimer);
      stampTimer = setTimeout(() => elStamp.classList.remove('is-show'), 780);
    }
    if (elBtnCard) {
      elBtnCard.disabled = false;
      elBtnCard.classList.remove('is-pulse');
      void elBtnCard.offsetWidth;
      elBtnCard.classList.add('is-pulse');
    }
  });

  bus.on('onboard:done', () => {
    if (elOnboard) elOnboard.classList.remove('is-show');
  });

  return {
    initControls,
    updateStats
  };
}
