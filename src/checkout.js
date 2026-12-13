import { Vector3 } from 'three';

const BILL_VALUE = 50000;
const PAY_BILL_COUNT = 6;
const PAY_TOTAL = BILL_VALUE * PAY_BILL_COUNT; // 300,000
const MAX_SPITS_PER_MEAL = 7;
const SPIT_LINES = ['吐币啦', '噗，吐了', '拿去花'];

// 7 fanned tabletop landing spots for bills spat out by lying Naiwa (pool 0..6)
const BILL_SLOTS = [
  { x: 0.095, z: -0.032, yaw: -0.10 },
  { x: 0.060, z: -0.044, yaw: 0.06 },
  { x: 0.025, z: -0.033, yaw: -0.05 },
  { x: -0.010, z: -0.045, yaw: 0.10 },
  { x: 0.075, z: -0.050, yaw: 0.04 },
  { x: 0.040, z: -0.026, yaw: -0.08 },
  { x: 0.005, z: -0.052, yaw: 0.02 }
];

// 6 front-and-center tabletop slap positions right in front of standing Naiwa (pool 8..13)
const PAY_SLAP_SLOTS = [
  { x: -0.020, z: -0.034, yaw: -0.08 },
  { x: 0.005, z: -0.044, yaw: 0.04 },
  { x: 0.030, z: -0.034, yaw: -0.03 },
  { x: 0.055, z: -0.044, yaw: 0.07 },
  { x: 0.080, z: -0.034, yaw: -0.05 },
  { x: 0.100, z: -0.046, yaw: 0.03 }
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
  const frogMouth = (rig && rig.anchors && rig.anchors.mouth)
    ? rig.anchors.mouth
    : new Vector3(0.039, 0.252, -0.159);

  let isOpen = false;
  let mealPaid = false;   // Persists across the entire current table so player never gets double-charged or deadlocked
  let dealingPay = false; // True during the 6-bill slap animation
  let currentTotal = 0;
  let lastTriggerEl = null;

  let spitCount = 0;
  let lastSpitLineIdx = -1;
  const bills = [];    // Collectible spit bills (pool 0..6)
  const payBills = []; // 6 checkout slap bills (pool 8..13)
  let zoomThump = 0;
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
    const canPay = !mealPaid && !dealingPay && summary.hasAnyEaten && summary.total > 0 && st.naiwaCoins >= summary.total;
    bus.emit('checkout:status', {
      canPay,
      mealPaid,
      dealingPay,
      allCleared: summary.allCleared,
      hasAnyEaten: summary.hasAnyEaten,
      total: summary.total
    });
  }

  function clearTableBills() {
    spitCount = 0;
    mealPaid = false;
    dealingPay = false;
    bills.length = 0;
    payBills.length = 0;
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

  function findFreeSpitPoolMesh() {
    const used = new Set();
    for (let i = 0; i < bills.length; i++) {
      if (bills[i].state !== 'DONE') used.add(bills[i].poolIdx);
    }
    for (let k = 0; k < 7 && k < billPool.length; k++) {
      if (!used.has(k)) return k;
    }
    return -1;
  }

  function pickSpitLine() {
    let idx = Math.floor(Math.random() * SPIT_LINES.length);
    if (idx === lastSpitLineIdx) idx = (idx + 1) % SPIT_LINES.length;
    lastSpitLineIdx = idx;
    return SPIT_LINES[idx];
  }

  /**
   * Tap lying Naiwa -> spits 1 banknote onto table.
   * Normal quota = 7 bills/table. Self-healing deadlock guard: if current table is NOT paid yet
   * and (wallet + bills on table) < 300,000, lying Naiwa ALWAYS allows spitting until payable!
   */
  function spitOneBill() {
    if (dealingPay) return;
    const headAnchor = new Vector3(standOrigin.x, standOrigin.y + 0.145, standOrigin.z);
    const sp = projectToScreen(headAnchor);

    const onTable = countOnTable();
    const availablePotential = storage.get().naiwaCoins + onTable * BILL_VALUE;
    const needsMoreForBill = !mealPaid && availablePotential < PAY_TOTAL;

    const freePoolIdx = findFreeSpitPoolMesh();
    if ((spitCount >= MAX_SPITS_PER_MEAL && !needsMoreForBill) || freePoolIdx < 0) {
      if (food) food.triggerPropBounce(0);
      audio.squeak();
      bus.emit('hud:sticker', {
        label: onTable >= 7 ? '先捡桌上币' : '吐空啦',
        gold: false,
        x: sp.x,
        y: sp.y - 12
      });
      return;
    }

    spitCount++;
    const mesh = billPool[freePoolIdx];
    mesh.visible = true;
    mesh.scale.set(1, 1, 1);

    const slot = BILL_SLOTS[freePoolIdx % BILL_SLOTS.length];
    const start = new Vector3(
      standOrigin.x - 0.015,
      standOrigin.y + 0.095,
      standOrigin.z + 0.04
    );
    const end = new Vector3(
      slot.x + (Math.random() - 0.5) * 0.014,
      0.008 + freePoolIdx * 0.0022,
      slot.z + (Math.random() - 0.5) * 0.014
    );
    const targetYaw = slot.yaw + (Math.random() - 0.5) * 0.10;

    mesh.position.copy(start);
    mesh.rotation.set(0.45, targetYaw - 0.9, 0.20);

    if (food) food.triggerPropBounce(0);
    if (fx) fx.burst('sparkle', start, 4);

    bills.push({
      mesh,
      poolIdx: freePoolIdx,
      slotIdx: freePoolIdx,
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

  function tryCollectBillByRay(rayOrigin, rayDir, fallbackGround) {
    if (dealingPay) return false;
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

  function startSixBillSlap() {
    payBills.length = 0;
    dealingPay = true;
    emitPayability();
    bus.emit('closeup:dismiss');

    for (let i = 0; i < PAY_BILL_COUNT; i++) {
      const poolIdx = 8 + i;
      if (poolIdx >= billPool.length) break;
      const mesh = billPool[poolIdx];
      mesh.visible = false;
      mesh.scale.set(1.08, 1.08, 1.08);

      const slot = PAY_SLAP_SLOTS[i % PAY_SLAP_SLOTS.length];
      const start = new Vector3(
        (i - 2.5) * 0.024,
        0.29,
        0.58
      );
      const end = new Vector3(
        slot.x + (Math.random() - 0.5) * 0.008,
        0.011 + i * 0.0034,
        slot.z + (Math.random() - 0.5) * 0.008
      );
      const targetYaw = slot.yaw + (Math.random() - 0.5) * 0.06;

      payBills.push({
        mesh,
        idx: i,
        delay: i * 0.145,
        state: 'QUEUED',
        start,
        end,
        startYaw: targetYaw + (i % 2 === 0 ? -0.58 : 0.58),
        targetYaw,
        t: 0,
        dur: 0.21
      });
    }
  }

  function finishSixBillSlap() {
    dealingPay = false;
    mealPaid = true;
    audio.payOk();
    if (food) food.triggerPropBounce(0);
    frog.startTalk('happy', 1.45);
    audio.gibberish(5, 'happy');

    const sp = projectToScreen(frogMouth);
    bus.emit('hud:sticker', {
      label: '老板大气',
      gold: true,
      x: sp.x,
      y: sp.y - 44
    });
    emitPayability();
    bus.emit('checkout:paid', { paid: currentTotal, naiwaCoins: storage.get().naiwaCoins });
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

    if (dealingPay) {
      let landedCount = 0;
      for (let i = 0; i < payBills.length; i++) {
        const pb = payBills[i];
        if (pb.state === 'QUEUED') {
          pb.delay -= dt;
          if (pb.delay <= 0) {
            pb.state = 'SLAPPING';
            pb.mesh.visible = true;
            pb.mesh.position.copy(pb.start);
            pb.mesh.rotation.set(-0.64, pb.startYaw, 0.16);
          }
        } else if (pb.state === 'SLAPPING') {
          pb.t = Math.min(1, pb.t + dt / pb.dur);
          const ease = 1 - Math.pow(1 - pb.t, 2.6);
          pb.mesh.position.lerpVectors(pb.start, pb.end, ease);
          pb.mesh.position.y += Math.sin(pb.t * Math.PI) * 0.068;
          pb.mesh.rotation.x = (1 - ease) * -0.64;
          pb.mesh.rotation.z = (1 - ease) * 0.16;
          pb.mesh.rotation.y = pb.startYaw + (pb.targetYaw - pb.startYaw) * ease;
          if (pb.t >= 1) {
            pb.state = 'LANDED';
            pb.mesh.position.copy(pb.end);
            pb.mesh.rotation.set(0, pb.targetYaw, 0);
            audio.billSlap(pb.idx);
            zoomThump = 0.16;
            if (fx) fx.burst('sparkle', pb.end, 6);
            frog.triggerPoke();
            if (pb.idx % 2 === 1 && food) food.triggerPropBounce(0);
          }
        }
        if (pb.state === 'LANDED') landedCount++;
      }
      if (landedCount === payBills.length && payBills.length > 0) {
        finishSixBillSlap();
      }
    }

    if (zoomThump > 0 && rendererRig) {
      zoomThump = Math.max(0, zoomThump - dt);
      const p = Math.sin((zoomThump / 0.16) * Math.PI);
      rendererRig.setZoomPulse(p * 0.9);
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
      elTotal.textContent = PAY_TOTAL.toLocaleString() + ' 奶币';
    }
    if (elStamp) {
      elStamp.classList.toggle('is-show', mealPaid);
    }

    if (elItems) {
      elItems.innerHTML = '';
      for (let i = 0; i < summary.items.length; i++) {
        const it = summary.items[i];
        const row = document.createElement('div');
        row.className = 'bill-row' + (summary.hasAnyEaten ? '' : ' is-muted');

        const left = document.createElement('span');
        left.className = 'bill-name';
        left.textContent = it.cleared ? (it.name + ' · 光盘') : it.name;

        const right = document.createElement('span');
        right.className = 'bill-price';
        right.textContent = it.price.toLocaleString();

        row.appendChild(left);
        row.appendChild(right);
        elItems.appendChild(row);
      }
    }

    if (mealPaid) {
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
        setNote('还差 ' + need.toLocaleString() + ' 奶币，喂躺蛙鱼丸或戳它吐币。');
        if (elBtnPay) {
          elBtnPay.textContent = '去找躺蛙';
          elBtnPay.dataset.mode = 'guide';
          elBtnPay.classList.remove('is-primary');
        }
      }
    } else {
      setNote('');
      if (elBtnPay) {
        elBtnPay.textContent = '拍币结账';
        elBtnPay.dataset.mode = 'pay';
        elBtnPay.classList.add('is-primary');
      }
    }
  }

  function open() {
    if (isOpen || dealingPay) return;
    // Once this table has already been paid, clicking the dock action button immediately serves a fresh table!
    if (mealPaid) {
      clearTableBills();
      bus.emit('meal:serveNew');
      return;
    }
    isOpen = true;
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

    bus.emit('coins:updated', { naiwaCoins: st.naiwaCoins, delta: -currentTotal });
    close();
    startSixBillSlap();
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
    isMealPaid() { return mealPaid; },
    isOpen() { return isOpen; }
  };
}
