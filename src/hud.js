export function createHud({ storage, audio, bus }) {
  const elHud = document.getElementById('hud');
  const elBites = document.getElementById('stat-bites');
  const elCoins = document.getElementById('stat-coins');

  // 3 Plate-shaped Dish Progress Badges beside #hud-top
  const elDishPorc = document.getElementById('dish-porcelain');
  const elDishSteel = document.getElementById('dish-steel');
  const elDishCurry = document.getElementById('dish-curry');
  const elArcPorc = document.getElementById('arc-porcelain');
  const elArcSteel = document.getElementById('arc-steel');
  const elArcCurry = document.getElementById('arc-curry');
  const elFillPorc = document.getElementById('fill-porcelain');
  const elFillSteel = document.getElementById('fill-steel');
  const elFillCurry = document.getElementById('fill-curry');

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
  let isFrogFull = false;

  // Exact perimeter lengths for SVG stroke-dashoffset progress arcs
  const CIRC_ROUND = 94.25; // 2 * pi * 15
  const CIRC_OVAL = 97.6;   // ellipse rx=18, ry=13

  function setDishProgress(wrapEl, arcEl, fillEl, ratio, perim) {
    const r = Math.max(0, Math.min(1, ratio));
    if (arcEl) {
      arcEl.style.strokeDasharray = perim.toFixed(2);
      arcEl.style.strokeDashoffset = ((1 - r) * perim).toFixed(2);
    }
    if (fillEl) {
      const s = r <= 0.01 ? 0 : (0.28 + 0.72 * Math.sqrt(r));
      fillEl.style.transform = 'scale(' + s.toFixed(3) + ')';
      fillEl.style.opacity = r <= 0.01 ? '0' : '1';
    }
    if (wrapEl) {
      wrapEl.classList.toggle('is-empty', r <= 0.01);
    }
  }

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
    setDishProgress(elDishPorc, elArcPorc, elFillPorc, 1, CIRC_ROUND);
    setDishProgress(elDishSteel, elArcSteel, elFillSteel, 1, CIRC_OVAL);
    setDishProgress(elDishCurry, elArcCurry, elFillCurry, 1, CIRC_ROUND);
    if (elOnboard && !storage.get().onboarded) {
      elOnboard.classList.add('is-show');
    }
  }

  bus.on('food:ratios', (r) => {
    setDishProgress(elDishPorc, elArcPorc, elFillPorc, r.porcelain, CIRC_ROUND);
    setDishProgress(elDishSteel, elArcSteel, elFillSteel, r.steel, CIRC_OVAL);
    setDishProgress(elDishCurry, elArcCurry, elFillCurry, r.curry, CIRC_ROUND);
  });

  bus.on('checkout:status', ({ canPay, mealPaid, dealingPay, allCleared }) => {
    if (!elBtnCheckout) return;
    elBtnCheckout.disabled = Boolean(dealingPay);
    if (mealPaid) {
      elBtnCheckout.textContent = '再来一桌';
      elBtnCheckout.classList.toggle('is-ready', Boolean(allCleared || isFrogFull));
    } else {
      elBtnCheckout.textContent = '结账';
      elBtnCheckout.classList.toggle('is-ready', Boolean(canPay || allCleared || isFrogFull));
    }
  });

  bus.on('frog:full', () => {
    isFrogFull = true;
    if (!elBtnCheckout) return;
    elBtnCheckout.classList.add('is-ready');
    elBtnCheckout.classList.remove('is-pulse');
    void elBtnCheckout.offsetWidth;
    elBtnCheckout.classList.add('is-pulse');
  });

  bus.on('meal:serveNew', () => {
    isFrogFull = false;
    if (elBtnCheckout) {
      elBtnCheckout.classList.remove('is-ready', 'is-pulse');
    }
  });

  bus.on('checkout:paid', () => {
    isFrogFull = false;
    if (elBtnCard && !elBtnCard.disabled) {
      elBtnCard.classList.remove('is-pulse');
      void elBtnCard.offsetWidth;
      elBtnCard.classList.add('is-pulse');
    }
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
    elSticker.textContent = label;
    elSticker.className = gold ? 'is-gold' : '';
    const half = Math.ceil((elSticker.offsetWidth || 120) / 2) + 14;
    const clampedX = Math.max(half, Math.min(w - half, x));
    const clampedY = Math.max(88, y);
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
