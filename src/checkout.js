import { Vector3 } from 'three';

const BILL_VALUE = 50000;
const MAX_SPITS_PER_MEAL = 7;
const SPIT_LINES = ['吐币啦', '噗，吐了', '拿去花'];

// 7 cleanly fanned tabletop landing spots in front of the lying Naiwa & frog
const BILL_SLOTS = [
  { x: 0.16, z: -0.05, yaw: -0.25 },
  { x: 0.04, z: -0.03, yaw: -0.08 },
  { x: 0.24, z: 0.03, yaw: 0.18 },
  { x: -0.05, z: -0.06, yaw: 0.14 },
  { x: 0.12, z: 0.04, yaw: -0.34 },
  { x: 0.28, z: -0.08, yaw: -0.12 },
  { x: 0.00, z: 0.05, yaw: 0.24 }
];

export function createCheckoutSystem({ rig, rendererRig, food, frog, fx, audio, storage, bus }) {
  const elModal = document.getElementById('checkout-modal');
  const elItems = document.getElementById('checkout-items');
  const elTotal = document.getElementById('checkout-total');
  const elBalance = document.getElementById('checkout-balance');
  const elStamp = document.getElementById('checkout-paid-stamp');
  const elNote = document.getElementById('checkout-note');
  const elBtnClose = document.getElementById('btn-checkout-close');
  const elBtnPay = document.getElementById('btn-pay-coins');
  const elBtnNewTable = document.getElementById('btn-new-table');
  const elBtnToCard = document.getElementById('btn-checkout-card');

  const billPool = (rig && rig.billPool) ? rig.billPool : [];
  const standOrigin = (rig && rig.anchors && rig.anchors.propStand)
    ? rig.anchors.propStand
    : new Vector3(0.268, 0, -0.245);

  let isOpen = false;
  let paidThisOpen = false;
  let currentTotal = 0;
  let lastTriggerEl = null;

  let spitCount = 0;
  let lastSpitLineIdx = -1;
  const bills = [];
  const projVec = new Vector3();

  function projectToScreen(worldPos) {
    if (!rendererRig) return { x: 200, y: 240 };
    const { width, height } = rendererRig.getSize();
    projVec.copy(worldPos).project(rendererRig.camera);
    return {
      x: (projVec.x * 0.5 + 0.5) * width,
      y: (-projVec.y * 0.5 + 0.5) * height
    };
  }

  function emitPayability() {
    if (!food) return;
    const st = storage.get();
    const summary = food.getMealSummary();
    const canPay = summary.hasAnyEaten && summary.total > 0 && st.naiwaCoins >= summary.total;
    bus.emit('checkout:status', {
      canPay,
      allCleared: summary.allCleared,
      hasAnyEaten: summary.hasAnyEaten,
      total: summary.total
    });
  }

  function clearTableBills() {
    spitCount = 0;
    bills.length = 0;
    for (let i = 0; i < billPool.length; i++) {
      billPool[i].visible = false;
      billPool[i].scale.set(1, 1, 1);
    }
    emitPayability();
  }

  function countOnTable() {
    let n = 0;
    for (let i = 0; i < bills.length; i++) {
      if (bills[i].state === 'ON_TABLE' || bills[i].state === 'FLYING') n++;
    }
    return n;
  }

  function pickSpitLine() {
    let idx = Math.floor(Math.random() * SPIT_LINES.length);
    if (idx === lastSpitLineIdx) idx = (idx + 1) % SPIT_LINES.length;
    lastSpitLineIdx = idx;
    return SPIT_LINES[idx];
  }

  /**
   * Tap lying Naiwa -> spits out ONE 3D banknote onto the table (max 7 per meal).
   * Self-evident spatial reaction above lying Naiwa; never mechanical "1/7" counts.
   */
  function spitOneBill() {
    const headAnchor = new Vector3(standOrigin.x, standOrigin.y + 0.145, standOrigin.z);
    const sp = projectToScreen(headAnchor);

    if (spitCount >= MAX_SPITS_PER_MEAL || spitCount >= billPool.length) {
      if (food) food.triggerPropBounce(0);
      audio.squeak();
      bus.emit('hud:sticker', {
        label: '吐空啦',
        gold: false,
        x: sp.x,
        y: sp.y - 12
      });
      return;
    }

    const idx = spitCount;
    spitCount++;
    const mesh = billPool[idx];
    mesh.visible = true;
    mesh.scale.set(1, 1, 1);

    const slot = BILL_SLOTS[idx % BILL_SLOTS.length];
    const start = new Vector3(
      standOrigin.x - 0.015,
      standOrigin.y + 0.095,
      standOrigin.z + 0.04
    );
    const end = new Vector3(
      slot.x + (Math.random() - 0.5) * 0.016,
      0.008 + idx * 0.0024,
      slot.z + (Math.random() - 0.5) * 0.016
    );
    const targetYaw = slot.yaw + (Math.random() - 0.5) * 0.12;

    mesh.position.copy(start);
    mesh.rotation.set(0.45, targetYaw - 0.9, 0.20);

    if (food) food.triggerPropBounce(0);
    if (fx) fx.burst('sparkle', start, 4);

    bills.push({
      mesh,
      slotIdx: idx,
      state: 'FLYING',
      start,
      end,
      startYaw: targetYaw - 0.9,
      targetYaw,
      t: 0,
      dur: 0.28
    });

    bus.emit('hud:sticker', {
      label: pickSpitLine(),
      gold: false,
      x: sp.x,
      y: sp.y - 12
    });
  }

  function collectBillIndex(bestIdx) {
    const b = bills[bestIdx];
    const collectWorld = b.mesh.position.clone();
    b.state = 'COLLECTING';
    b.t = 0;
    b.dur = 0.22;
    b.start.copy(b.mesh.position);

    const st = storage.get();
    st.naiwaCoins += BILL_VALUE;
    storage.scheduleSave();

    audio.coinCollect();
    if (fx) fx.burst('sparkle', collectWorld, 7);

    const sp = projectToScreen(collectWorld);
    bus.emit('hud:sticker', {
      label: '+50,000',
      gold: true,
      x: sp.x,
      y: sp.y - 8
    });
    bus.emit('coins:updated', { naiwaCoins: st.naiwaCoins, delta: BILL_VALUE });
    emitPayability();
    return true;
  }

  /**
   * Accurate 3D ray intersection against each landed banknote's oriented rectangle.
   */
  function tryCollectBillByRay(rayOrigin, rayDir, fallbackGround) {
    let bestIdx = -1;
    let bestScore = Infinity;

    if (rayOrigin && rayDir && Math.abs(rayDir.y) > 1e-4) {
      for (let i = bills.length - 1; i >= 0; i--) {
        const b = bills[i];
        if (b.state !== 'ON_TABLE' && !(b.state === 'FLYING' && b.t >= 0.65)) continue;
        const py = b.mesh.position.y;
        const t = (py - rayOrigin.y) / rayDir.y;
        if (t <= 0) continue;
        const hx = rayOrigin.x + rayDir.x * t;
        const hz = rayOrigin.z + rayDir.z * t;
        const dx = hx - b.mesh.position.x;
        const dz = hz - b.mesh.position.z;
        const c = Math.cos(-b.mesh.rotation.y);
        const s = Math.sin(-b.mesh.rotation.y);
        const lx = dx * c - dz * s;
        const lz = dx * s + dz * c;
        if (Math.abs(lx) <= 0.074 && Math.abs(lz) <= 0.042) {
          const score = (lx / 0.074) * (lx / 0.074) + (lz / 0.042) * (lz / 0.042);
          if (score < bestScore) {
            bestScore = score;
            bestIdx = i;
          }
        }
      }
    } else if (fallbackGround) {
      for (let i = bills.length - 1; i >= 0; i--) {
        const b = bills[i];
        if (b.state !== 'ON_TABLE') continue;
        const d = Math.hypot(fallbackGround.x - b.end.x, fallbackGround.z - b.end.z);
        if (d < 0.088 && d < bestScore) {
          bestScore = d;
          bestIdx = i;
        }
      }
    }

    if (bestIdx < 0) return false;
    return collectBillIndex(bestIdx);
  }

  function update(dt) {
    for (let i = 0; i < bills.length; i++) {
      const b = bills[i];
      if (b.state === 'FLYING') {
        b.t = Math.min(1, b.t + dt / b.dur);
        const ease = 1 - Math.pow(1 - b.t, 3);
        b.mesh.position.lerpVectors(b.start, b.end, ease);
        b.mesh.position.y += Math.sin(b.t * Math.PI) * 0.095;
        b.mesh.rotation.x = (1 - ease) * 0.45;
        b.mesh.rotation.z = (1 - ease) * 0.20;
        b.mesh.rotation.y = b.startYaw + (b.targetYaw - b.startYaw) * ease;
        if (b.t >= 1) {
          b.state = 'ON_TABLE';
          b.mesh.position.copy(b.end);
          b.mesh.rotation.set(0, b.targetYaw, 0);
          audio.billSlap(b.slotIdx);
          if (fx) fx.burst('sparkle', b.end, 4);
        }
      } else if (b.state === 'COLLECTING') {
        b.t = Math.min(1, b.t + dt / b.dur);
        const ease = b.t * b.t;
        b.mesh.position.y = b.start.y + ease * 0.14;
        b.mesh.rotation.y += dt * 7.0;
        const s = Math.max(0.01, 1 - ease);
        b.mesh.scale.set(s, s, s);
        if (b.t >= 1) {
          b.state = 'DONE';
          b.mesh.visible = false;
        }
      }
    }
  }

  function setNote(text) {
    if (!elNote) return;
    elNote.textContent = text || '';
    elNote.classList.toggle('is-empty', !text);
  }

  function render() {
    const st = storage.get();
    const summary = food.getMealSummary();
    currentTotal = summary.total;

    if (elBalance) {
      elBalance.textContent = st.naiwaCoins.toLocaleString() + ' 奶币';
    }
    if (elTotal) {
      elTotal.textContent = currentTotal.toLocaleString() + ' 奶币';
    }
    if (elStamp) {
      elStamp.classList.toggle('is-show', paidThisOpen);
    }

    if (elItems) {
      elItems.innerHTML = '';
      for (let i = 0; i < summary.items.length; i++) {
        const it = summary.items[i];
        const row = document.createElement('div');
        row.className = 'bill-row' + (it.touched ? '' : ' is-muted');

        const left = document.createElement('span');
        left.className = 'bill-name';
        left.textContent = it.cleared ? (it.name + ' · 光盘') : it.name;

        const right = document.createElement('span');
        right.className = 'bill-price';
        right.textContent = it.touched ? it.price.toLocaleString() : '—';

        row.appendChild(left);
        row.appendChild(right);
        elItems.appendChild(row);
      }
    }

    if (paidThisOpen) {
      setNote('');
      if (elBtnPay) elBtnPay.style.display = 'none';
      if (elBtnNewTable) elBtnNewTable.style.display = 'inline-flex';
      if (elBtnToCard) elBtnToCard.style.display = 'inline-flex';
      return;
    }

    if (elBtnNewTable) elBtnNewTable.style.display = 'none';
    if (elBtnToCard) elBtnToCard.style.display = 'none';
    if (elBtnPay) elBtnPay.style.display = 'inline-flex';

    const onTable = countOnTable();

    if (!summary.hasAnyEaten) {
      setNote('还没动勺呢。');
      if (elBtnPay) {
        elBtnPay.textContent = '回去喂饭';
        elBtnPay.dataset.mode = 'back';
        elBtnPay.classList.remove('is-primary');
      }
    } else if (st.naiwaCoins < currentTotal) {
      const need = currentTotal - st.naiwaCoins;
      if (onTable > 0) {
        setNote('桌上的奶币还没捡。');
        if (elBtnPay) {
          elBtnPay.textContent = '回去捡币';
          elBtnPay.dataset.mode = 'guide';
          elBtnPay.classList.remove('is-primary');
        }
      } else {
        setNote('还差 ' + need.toLocaleString() + ' 奶币，戳躺蛙吐币。');
        if (elBtnPay) {
          elBtnPay.textContent = '去找躺蛙';
          elBtnPay.dataset.mode = 'guide';
          elBtnPay.classList.remove('is-primary');
        }
      }
    } else {
      setNote('');
      if (elBtnPay) {
        elBtnPay.textContent = '结账';
        elBtnPay.dataset.mode = 'pay';
        elBtnPay.classList.add('is-primary');
      }
    }
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    paidThisOpen = false;
    lastTriggerEl = document.activeElement;
    render();
    if (elModal) elModal.classList.add('is-open');
    if (elBtnPay && elBtnPay.style.display !== 'none') {
      elBtnPay.focus();
    }
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    if (elModal) elModal.classList.remove('is-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function handlePayClick() {
    audio.unlock();
    const mode = elBtnPay ? elBtnPay.dataset.mode : 'pay';
    if (mode === 'back') {
      close();
      return;
    }
    if (mode === 'guide') {
      const onTable = countOnTable();
      close();
      if (onTable === 0) {
        if (food) food.triggerPropBounce(0);
        if (fx) {
          const p = standOrigin.clone();
          p.y += 0.11;
          fx.burst('sparkle', p, 8);
        }
        audio.squeak();
      }
      return;
    }

    const st = storage.get();
    if (st.naiwaCoins < currentTotal || currentTotal <= 0) return;

    st.naiwaCoins -= currentTotal;
    st.totalSpent += currentTotal;
    st.billsPaid += 1;
    storage.flush();

    paidThisOpen = true;
    audio.payOk();
    frog.startTalk('happy', 1.2);
    bus.emit('coins:updated', { naiwaCoins: st.naiwaCoins, delta: -currentTotal });
    bus.emit('checkout:paid', { paid: currentTotal, naiwaCoins: st.naiwaCoins });
    emitPayability();
    render();
    if (elBtnNewTable) elBtnNewTable.focus();
  }

  if (elBtnClose) elBtnClose.addEventListener('click', close);
  if (elBtnPay) elBtnPay.addEventListener('click', handlePayClick);
  if (elBtnNewTable) {
    elBtnNewTable.addEventListener('click', () => {
      close();
      clearTableBills();
      bus.emit('meal:serveNew');
    });
  }
  if (elBtnToCard) {
    elBtnToCard.addEventListener('click', () => {
      close();
      bus.emit('card:open');
    });
  }
  if (elModal) {
    elModal.addEventListener('click', (e) => {
      if (e.target === elModal) close();
    });
  }

  bus.on('checkout:open', open);
  bus.on('checkout:spitOne', spitOneBill);
  bus.on('meal:serveNew', clearTableBills);
  bus.on('bite:done', emitPayability);

  return {
    open,
    close,
    update,
    spitOneBill,
    tryCollectBillByRay,
    tryCollectBillAt(groundPos) {
      return tryCollectBillByRay(null, null, groundPos);
    },
    isOpen() { return isOpen; }
  };
}
