export function createHud({ storage, audio, bus }) {
  const elHud = document.getElementById('hud');
  const elBites = document.getElementById('stat-bites');
  const elCoins = document.getElementById('stat-coins');
  const elBarPorcelain = document.getElementById('bar-porcelain');
  const elBarSteel = document.getElementById('bar-steel');
  const elBarCurry = document.getElementById('bar-curry');
  const elBtnMute = document.getElementById('btn-mute');
  const elIconSoundOn = document.getElementById('icon-sound-on');
  const elIconSoundOff = document.getElementById('icon-sound-off');
  const elBtnCheckout = document.getElementById('btn-checkout');
  const elBtnCard = document.getElementById('btn-card');
  const elSticker = document.getElementById('sticker');
  const elCombo = document.getElementById('combo-tag');
  const elStamp = document.getElementById('stamp');
  const elOnboard = document.getElementById('onboard');
  const elToast = document.getElementById('toast-tip');
  const elCloseupCaption = document.getElementById('closeup-caption');

  let stickerTimer = 0;
  let comboTimer = 0;
  let stampTimer = 0;
  let toastTimer = 0;
  let coinBumpTimer = 0;
  let isCarrying = false;
  let isCloseup = false;

  function syncHudDim() {
    if (!elHud) return;
    elHud.classList.toggle('is-dimmed', isCarrying || isCloseup);
  }

  function showToast(text, duration) {
    if (!elToast || !text) return;
    elToast.textContent = text;
    elToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove('is-show'), duration || 2000);
  }

  function updateStats(bumpCoins) {
    const st = storage.get();
    if (elBites) {
      elBites.textContent = st.bites + ' 口';
    }
    if (elCoins) {
      elCoins.textContent = st.naiwaCoins.toLocaleString() + ' 奶币';
      if (bumpCoins) {
        elCoins.classList.add('is-bump');
        clearTimeout(coinBumpTimer);
        coinBumpTimer = setTimeout(() => elCoins.classList.remove('is-bump'), 220);
      }
    }
    if (elBtnCard) {
      const locked = st.bites < 1 && st.clears < 1;
      elBtnCard.disabled = locked;
      elBtnCard.title = locked ? '喂第一口后生成战绩卡' : '查看战绩卡';
    }
  }

  function updateMuteVisual() {
    if (!elBtnMute) return;
    const muted = audio.isMuted();
    elBtnMute.classList.toggle('is-muted', muted);
    elBtnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
    elBtnMute.setAttribute('aria-label', muted ? '开启声音' : '静音');
    if (elIconSoundOn) elIconSoundOn.style.display = muted ? 'none' : 'block';
    if (elIconSoundOff) elIconSoundOff.style.display = muted ? 'block' : 'none';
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
    if (elBtnCheckout) {
      elBtnCheckout.disabled = false;
      elBtnCheckout.addEventListener('click', () => {
        audio.unlock();
        bus.emit('checkout:open');
      });
    }
    if (elBtnCard) {
      elBtnCard.addEventListener('click', () => {
        if (elBtnCard.disabled) return;
        bus.emit('card:open');
      });
    }
    updateStats(false);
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

  bus.on('checkout:status', ({ canPay, allCleared }) => {
    if (!elBtnCheckout) return;
    elBtnCheckout.classList.toggle('is-ready', Boolean(canPay || allCleared));
  });

  bus.on('fsm:state', ({ state }) => {
    isCarrying = state === 'CARRYING' || state === 'ANTICIPATION';
    syncHudDim();
  });

  bus.on('closeup:state', ({ active }) => {
    isCloseup = Boolean(active);
    syncHudDim();
  });

  bus.on('closeup:caption', ({ text, show }) => {
    if (!elCloseupCaption) return;
    if (show && text) {
      elCloseupCaption.textContent = text;
      elCloseupCaption.classList.add('is-show');
    } else {
      elCloseupCaption.classList.remove('is-show');
    }
  });

  bus.on('hud:toast', ({ text, duration }) => {
    showToast(text, duration);
  });

  bus.on('bite:done', ({ combo }) => {
    updateStats(false);
    if (combo >= 3 && elCombo) {
      elCombo.textContent = '×' + combo;
      elCombo.style.left = '54%';
      elCombo.style.top = '18%';
      elCombo.classList.add('is-show');
      clearTimeout(comboTimer);
      comboTimer = setTimeout(() => elCombo.classList.remove('is-show'), 1000);
    }
  });

  bus.on('coins:updated', ({ delta }) => {
    updateStats(Boolean(delta && delta > 0));
  });

  bus.on('hud:sticker', ({ label, gold, x, y }) => {
    if (!elSticker || !label) return;
    const w = window.innerWidth || 390;
    const clampedX = Math.max(56, Math.min(w - 56, x));
    const clampedY = Math.max(88, y);
    elSticker.textContent = label;
    elSticker.className = gold ? 'is-gold' : '';
    elSticker.style.left = clampedX + 'px';
    elSticker.style.top = clampedY + 'px';
    void elSticker.offsetWidth;
    elSticker.classList.add('is-show');
    clearTimeout(stickerTimer);
    stickerTimer = setTimeout(() => elSticker.classList.remove('is-show'), 920);
  });

  bus.on('plate:cleared', ({ x, y, allCleared }) => {
    updateStats(false);
    if (elStamp) {
      elStamp.style.left = x + 'px';
      elStamp.style.top = y + 'px';
      elStamp.classList.add('is-show');
      clearTimeout(stampTimer);
      stampTimer = setTimeout(() => elStamp.classList.remove('is-show'), 860);
    }
    if (allCleared && elBtnCheckout) {
      elBtnCheckout.classList.add('is-ready');
      elBtnCheckout.classList.remove('is-pulse');
      void elBtnCheckout.offsetWidth;
      elBtnCheckout.classList.add('is-pulse');
    }
  });

  bus.on('onboard:done', () => {
    if (elOnboard) elOnboard.classList.remove('is-show');
  });

  return {
    initControls,
    updateStats,
    showToast
  };
}
