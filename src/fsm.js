import { Vector3 } from 'three';

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function rayHitsEllipsoid(ro, rd, cx, cy, cz, rx, ry, rz) {
  if (!ro || !rd) return -1;
  const ox = (ro.x - cx) / rx;
  const oy = (ro.y - cy) / ry;
  const oz = (ro.z - cz) / rz;
  const dx = rd.x / rx;
  const dy = rd.y / ry;
  const dz = rd.z / rz;
  const a = dx * dx + dy * dy + dz * dz;
  const b = ox * dx + oy * dy + oz * dz;
  const c = ox * ox + oy * oy + oz * oz - 1.0;
  const disc = b * b - a * c;
  if (disc < 0 || a <= 1e-8) return -1;
  const t = (-b - Math.sqrt(disc)) / a;
  return t > 0 ? t : -1;
}

function rayAtPlaneY(ro, rd, planeY, out) {
  if (!ro || !rd || Math.abs(rd.y) < 1e-5) return false;
  const t = (planeY - ro.y) / rd.y;
  if (t <= 0) return false;
  out.set(ro.x + rd.x * t, planeY, ro.z + rd.z * t);
  return true;
}

const CLOSEUP_LINES = {
  rice: ['米饭裹着肉汁真香', '热乎乎的真舒服', '慢点喂，吃得完', '泰米吸满汤汁太绝了', '再喂一口米饭嘛'],
  meat: ['稍微有点辣，特下饭', '这口肉末够香', '辣得刚好，再来一口', '九层塔炒肉末太地道了', '越辣越想吃'],
  egg: ['流心蛋拌饭最稳了', '蛋黄裹在饭上好香', '这口流心太满足了', '焦边煎蛋正合胃口'],
  curry: ['大鱼蛋好弹牙', '咖喱味够浓郁', '一口一大颗太爽了', '汁水在嘴里爆开了'],
  cucumber: ['青瓜脆脆的正好解辣', '嚼着好清爽', '咔嚓一口真解腻'],
  clear: ['这盘吃干净啦，真痛快', '肚皮圆了一圈，好满足'],
  poke: ['戳我干嘛，还没吃饱呢', '肚子还有空位，继续喂', '今天这桌吃得真开心', '陪我多吃两口嘛']
};

function pickCloseupLine(key) {
  const list = CLOSEUP_LINES[key] || CLOSEUP_LINES.rice;
  return list[Math.floor(Math.random() * list.length)];
}

export function createFsm({ rig, rendererRig, input, food, frog, fx, audio, storage, checkout, bus }) {
  const { anchors, meshes } = rig;

  let state = 'IDLE'; // IDLE | SCOOPING | CARRYING | ANTICIPATION | CHEWING | REFILL
  let pointerDown = false;
  let heldFood = null;
  let scoopTarget = null;
  let scoopDistPx = 0;
  let scoopDwell = 0;
  let lastZone = null;

  let hitstop = 0;
  let chewLeft = 0;
  let mouthHoldMs = 0;
  let comboCount = 0;
  let lastChewEndTs = 0;
  let shakeCooldown = 0;
  let bitesSinceCloseup = 0;
  let nextCloseupAt = 2;
  let closeupActive = false;
  let closeupTimer = 0;
  let dismissingCloseup = false;

  const FULL_BITES = 36;
  const MAX_OVERFULL_BITES = 2;
  let tableBites = 0;
  let lyingCurryCount = 0;
  let lyingPokeSpitCount = 0;
  let pendingFlavor = { spicy: false, sour: false, milky: false };
  let teaseTimes = [];
  let snapTimer = 0;
  let heistTimer = 0;
  let refuseCooldown = 0;
  const FLAVOR_TINT = { spicy: [0.88, 0.36, 0.16], sour: [0.72, 0.85, 0.30], milky: [1.0, 0.97, 0.90] };

  const spoonPos = anchors.spoonRest.clone();
  const spoonTarget = anchors.spoonRest.clone();
  const prevSpoonGround = anchors.spoonRest.clone();
  let spoonFlyTimer = 0;
  let spoonEngaged = false;
  let swayAngle = 0;
  let swayVel = 0;
  let liftPitch = 0;
  let jitterTimer = 0;
  let zoomTimer = 0;

  let serveTimer = 0;
  let serveRefilled = false;
  const refillVec = new Vector3();

  const projVec = new Vector3();
  const mouthProjVec = new Vector3();
  const tmpPt = new Vector3();
  const rayHitPt = new Vector3();

  function projectToScreen(worldPos, out) {
    const { width, height } = rendererRig.getSize();
    out.copy(worldPos).project(rendererRig.camera);
    out.x = (out.x * 0.5 + 0.5) * width;
    out.y = (-out.y * 0.5 + 0.5) * height;
    return out;
  }

  function setState(next) {
    if (state === next) return;
    const prev = state;
    state = next;
    bus.emit('fsm:state', { state: next, prev });
  }

  function getMouthScreenPos() {
    const { width, height } = rendererRig.getSize();
    projectToScreen(anchors.mouth, mouthProjVec);
    return {
      x: mouthProjVec.x || width * 0.54,
      y: mouthProjVec.y || height * 0.30
    };
  }

  function triggerCloseup(reason, mood) {
    closeupActive = true;
    closeupTimer = 2.3;
    rendererRig.setChatMode(true);
    frog.setChatFacing(true);
    const text = pickCloseupLine(reason);
    const syllables = Math.max(4, Math.min(8, Math.round(text.length / 2.2)));
    frog.startTalk(mood || 'happy', 1.35);
    audio.gibberish(syllables, mood || 'happy');
    bus.emit('closeup:caption', { text, show: true });
    bus.emit('closeup:state', { active: true });
  }

  function endCloseup() {
    if (!closeupActive && closeupTimer <= 0) return;
    closeupActive = false;
    closeupTimer = 0;
    rendererRig.setChatMode(false);
    frog.setChatFacing(false);
    bus.emit('closeup:caption', { text: '', show: false });
    bus.emit('closeup:state', { active: false });
  }

  function getClearanceY(x, z, isScooping) {
    let minY = 0.038;

    const dPorc = Math.hypot(x - anchors.platePorcelain.x, z - anchors.platePorcelain.z);
    const rP = anchors.plateRadius || 0.13;
    if (dPorc < rP + 0.03) {
      const floor = anchors.platePorcFloorY || 0.030;
      const inRim = dPorc > rP - 0.025;
      minY = Math.max(minY, isScooping && !inRim ? floor + 0.024 : floor + 0.044);
    }

    const ax = (anchors.steelAxes && anchors.steelAxes[0]) || 0.149;
    const az = (anchors.steelAxes && anchors.steelAxes[1]) || 0.113;
    const dSteel = Math.hypot((x - anchors.plateSteel.x) / (ax + 0.025), (z - anchors.plateSteel.z) / (az + 0.025));
    if (dSteel < 1.0) {
      const floor = anchors.plateSteelFloorY || 0.019;
      const inRim = dSteel > 0.78;
      minY = Math.max(minY, isScooping && !inRim ? floor + 0.024 : floor + 0.044);
    }

    const bw = ((anchors.boxSize && anchors.boxSize[0]) || 0.20) * 0.5 + 0.025;
    const bd = ((anchors.boxSize && anchors.boxSize[2]) || 0.158) * 0.5 + 0.025;
    if (Math.abs(x - anchors.curryBox.x) < bw && Math.abs(z - anchors.curryBox.z) < bd) {
      const inWall = Math.abs(x - anchors.curryBox.x) > bw - 0.035 || Math.abs(z - anchors.curryBox.z) > bd - 0.035;
      minY = Math.max(minY, isScooping && !inWall ? 0.056 : 0.076);
    }

    return minY;
  }

  function resolveSpoonTarget(aimX, aimY, carrying, isScooping) {
    const ms = getMouthScreenPos();
    const { scale } = rendererRig.getSize();
    const dMouthPx = Math.hypot(aimX - ms.x, aimY - ms.y);

    if (carrying) {
      const approach = 1 - smoothstep(42 * scale, 175 * scale, dMouthPx);
      const planeY = 0.095 + (anchors.mouth.y - 0.095) * approach;
      input.screenToPlaneY(aimX, aimY, planeY, tmpPt);

      const frogFrontZ = anchors.mouth.z + 0.036;
      if (tmpPt.z < frogFrontZ) {
        const dFrogX = Math.abs(tmpPt.x - anchors.frogPos.x);
        if (dFrogX < 0.14) {
          tmpPt.z = frogFrontZ;
        }
      }
      const clearance = getClearanceY(tmpPt.x, tmpPt.z, false) + 0.022;
      tmpPt.y = Math.max(planeY, clearance);
      return tmpPt;
    }

    input.screenToPlaneY(aimX, aimY, 0.042, tmpPt);
    const frogFrontZ = anchors.frogPos.z + 0.11;
    if (tmpPt.z < frogFrontZ && Math.abs(tmpPt.x - anchors.frogPos.x) < 0.13) {
      tmpPt.z = frogFrontZ;
    }
    tmpPt.y = getClearanceY(tmpPt.x, tmpPt.z, isScooping);
    return tmpPt;
  }

  function sayAt(label, worldPos, gold) {
    const sp = projectToScreen(worldPos, projVec);
    bus.emit('hud:sticker', { label, gold: Boolean(gold), x: sp.x, y: sp.y - 36 });
  }

  function makeHeld(foodType, plateKey) {
    const flavors = { spicy: pendingFlavor.spicy, sour: pendingFlavor.sour, milky: pendingFlavor.milky };
    pendingFlavor = { spicy: false, sour: false, milky: false };
    return { foodType, plateKey, flavors };
  }

  function tintSpoonFood(kind) {
    const u = rig.materials && rig.materials.spoonFood && rig.materials.spoonFood.uniforms.uColor;
    if (!u) return;
    const t = FLAVOR_TINT[kind];
    u.value.r += (t[0] - u.value.r) * 0.4;
    u.value.g += (t[1] - u.value.g) * 0.4;
    u.value.b += (t[2] - u.value.b) * 0.4;
  }

  function pourSeasoning(propIdx) {
    const kind = propIdx === 2 ? 'milky' : (propIdx === 3 ? 'spicy' : 'sour');
    const names = { milky: '三花淡奶', spicy: '甜辣酱', sour: '酸柑水' };
    const pv = (anchors.propPivots && anchors.propPivots[propIdx]) || anchors.propStand;
    if (food.isPouring()) return;
    let tgt = spoonPos;
    if (!heldFood) {
      const dP = Math.hypot(anchors.platePorcelain.x - pv.x, anchors.platePorcelain.z - pv.z);
      const dS = Math.hypot(anchors.plateSteel.x - pv.x, anchors.plateSteel.z - pv.z);
      tgt = dP <= dS ? anchors.platePorcelain : anchors.plateSteel;
    }
    food.startPour(propIdx, tgt);
    audio.pour();
    if (heldFood) {
      heldFood.flavors[kind] = true;
      tintSpoonFood(kind);
      sayAt('这口加了' + names[kind], spoonPos, false);
    } else {
      pendingFlavor[kind] = true;
      sayAt('下一口加' + names[kind], pv.clone().setY(pv.y + 0.18), false);
    }
  }

  const standTop = new Vector3();
  const standScr = new Vector3();
  const spoonScr = new Vector3();
  function nearStand(radiusPx) {
    const { scale } = rendererRig.getSize();
    standTop.copy(anchors.propStand);
    standTop.y += 0.08;
    projectToScreen(standTop, standScr);
    projectToScreen(spoonPos, spoonScr);
    return Math.hypot(standScr.x - spoonScr.x, standScr.y - spoonScr.y) < radiusPx * scale;
  }

  function isHardFull() {
    return tableBites >= FULL_BITES + MAX_OVERFULL_BITES;
  }

  function lyingEats() {
    heistTimer = 0;
    heldFood = null;
    scoopTarget = null;
    scoopDistPx = 0;
    scoopDwell = 0;
    food.setSpoonFoodVisual(null);
    food.triggerPropBounce(0);
    const up = anchors.propStand.clone();
    up.y += 0.12;
    fx.burst('curry', up, 5);
    audio.bite();
    if (lyingCurryCount < 6) {
      lyingCurryCount++;
      audio.coinCollect();
      sayAt('躺蛙吃丸子！', up, true);
      bus.emit('checkout:spitOne');
    } else {
      sayAt('躺蛙吃饱丸子啦！', up, false);
    }
    if (state === 'CARRYING' || state === 'ANTICIPATION') setState('IDLE');
  }

  function registerTease() {
    const now = performance.now();
    teaseTimes = teaseTimes.filter((t) => now - t < 5000);
    teaseTimes.push(now);
    const n = teaseTimes.length;
    const mp = anchors.mouth;
    if (n === 1) {
      frog.triggerBlink();
      sayAt('？', mp, false);
    } else if (n === 2) {
      frog.triggerGlare();
      sayAt('盯…', mp, false);
    } else {
      teaseTimes = [];
      frog.triggerLunge();
      zoomTimer = 0.36;
      audio.slurp();
      sayAt('别晃了！', mp, true);
      snapTimer = 0.16;
    }
  }

  function refuseBite() {
    if (refuseCooldown > 0) return;
    refuseCooldown = 1.3;
    frog.triggerShakeHead();
    frog.setMouthOpen(0);
    sayAt('不能吃了，快结账吧！', anchors.mouth, true);
    bus.emit('frog:full');
  }

  function resetTable() {
    tableBites = 0;
    lyingCurryCount = 0;
    lyingPokeSpitCount = 0;
    pendingFlavor = { spicy: false, sour: false, milky: false };
    teaseTimes = [];
    heistTimer = 0;
    frog.burpDeflate(false);
  }

  function handleTap(e) {
    const ro = e.rayOrigin;
    const rd = e.rayDir;
    const rawGround = e.rawGround;

    // 1. Tap any 3D banknote on the table -> collect +50,000 Naiwa coins
    if (checkout && checkout.tryCollectBillByRay(ro, rd, rawGround)) {
      return;
    }

    // 2. 3D volume ray-test against standing Naiwa, lying Naiwa, and table bottles
    const hits = [];

    const fp = anchors.frogPos;
    const tFrog = rayHitsEllipsoid(ro, rd, fp.x, fp.y + 0.158, fp.z + 0.015, 0.092, 0.162, 0.088);
    if (tFrog > 0) hits.push({ kind: 'frog', t: tFrog });

    const ps = anchors.propStand;
    const tLying = rayHitsEllipsoid(ro, rd, ps.x, ps.y + 0.088, ps.z, 0.078, 0.105, 0.085);
    if (tLying > 0) hits.push({ kind: 'lying', t: tLying });

    const pivots = anchors.propPivots || [];
    const bottleSpecs = [
      { idx: 2, cy: 0.058, rx: 0.046, ry: 0.064, rz: 0.046 },
      { idx: 3, cy: 0.098, rx: 0.042, ry: 0.104, rz: 0.042 },
      { idx: 4, cy: 0.122, rx: 0.044, ry: 0.128, rz: 0.044 }
    ];
    for (let i = 0; i < bottleSpecs.length; i++) {
      const bs = bottleSpecs[i];
      const pv = pivots[bs.idx];
      if (!pv) continue;
      const tb = rayHitsEllipsoid(ro, rd, pv.x, pv.y + bs.cy, pv.z, bs.rx, bs.ry, bs.rz);
      if (tb > 0) hits.push({ kind: 'prop', propIdx: bs.idx, t: tb });
    }

    if (hits.length > 0) {
      hits.sort((a, b) => a.t - b.t);
      const best = hits[0];
      if (best.kind === 'frog') {
        if (tableBites >= FULL_BITES) {
          frog.triggerPoke();
          audio.burp();
          sayAt(isHardFull() ? '别戳了要吐了，快结账吧！' : '吃撑了别戳肚子！', anchors.mouth, true);
          if (isHardFull()) bus.emit('frog:full');
          return;
        }
        frog.triggerPoke();
        triggerCloseup('poke', 'happy');
        return;
      }
      if (best.kind === 'lying') {
        endCloseup();
        food.triggerPropBounce(0);
        if (lyingPokeSpitCount < 1) {
          lyingPokeSpitCount++;
          bus.emit('checkout:spitOne');
        } else {
          audio.squeak();
          const up = anchors.propStand.clone();
          up.y += 0.14;
          sayAt('只吐一次啦，喂我吃鱼丸！', up, false);
        }
        return;
      }
      if (best.kind === 'prop') {
        pourSeasoning(best.propIdx);
        return;
      }
    }

    // 3. Tap egg yolk (unclamped plane at yolk height)
    if (rayAtPlaneY(ro, rd, anchors.yolk0.y, rayHitPt)) {
      if (Math.hypot(rayHitPt.x - anchors.yolk0.x, rayHitPt.z - anchors.yolk0.z) <= 0.048) {
        if (food.pokeYolk(0)) {
          audio.pokeYolk();
          return;
        }
      }
    }
    if (rayAtPlaneY(ro, rd, anchors.yolk1.y, rayHitPt)) {
      if (Math.hypot(rayHitPt.x - anchors.yolk1.x, rayHitPt.z - anchors.yolk1.z) <= 0.048) {
        if (food.pokeYolk(1)) {
          audio.pokeYolk();
          return;
        }
      }
    }

    // 4. Only clink if the user explicitly tapped a dish; tapping blank space or empty table stays silent
    if (rawGround) {
      const dishHit = food.hitTestZone(rawGround);
      if (dishHit && (dishHit.zone === 'porcelain' || dishHit.zone === 'steel')) {
        audio.rimTap(dishHit.zone === 'steel');
      }
    }
  }

  function completeBite() {
    if (!heldFood) return;
    if (heldFood.foodType === 'curry') {
      if (refuseCooldown <= 0) {
        refuseCooldown = 1.1;
        frog.triggerShakeHead();
        frog.setMouthOpen(0);
        sayAt('不吃丸子，给躺蛙！', anchors.mouth, false);
      }
      return;
    }
    if (isHardFull()) {
      refuseBite();
      return;
    }
    const foodType = heldFood.foodType;
    const flavors = heldFood.flavors || {};
    heldFood = null;
    tableBites++;
    if (tableBites <= FULL_BITES) {
      frog.setBelly(tableBites / FULL_BITES);
    } else if (tableBites === FULL_BITES + 1) {
      frog.setBelly(1.22);
    } else {
      frog.setBelly(1.45);
    }
    food.setSpoonFoodVisual(null);

    hitstop = 0.05;
    jitterTimer = 0.08;
    zoomTimer = 0.36;
    mouthHoldMs = 0;

    const now = performance.now();
    if (lastChewEndTs > 0 && now - lastChewEndTs <= 2200) {
      comboCount++;
    } else {
      comboCount = 1;
    }

    const st = storage.get();
    st.bites++;
    if (st.byFood[foodType] !== undefined) st.byFood[foodType]++;
    if (comboCount > st.bestCombo) st.bestCombo = comboCount;
    if (!st.onboarded) {
      st.onboarded = true;
      bus.emit('onboard:done');
    }
    storage.scheduleSave();

    audio.bite();
    chewLeft = frog.startChew(foodType, flavors);
    setState('CHEWING');

    const headPos = anchors.mouth.clone();
    if (foodType === 'rice') fx.burst('rice', headPos, 3);
    else if (foodType === 'meat') {
      fx.burst('steam', headPos, 3);
      audio.steam();
    } else if (foodType === 'egg') fx.burst('sparkle', headPos, 6);
    else if (foodType === 'curry') fx.burst('curry', headPos, 2);
    else if (foodType === 'cucumber') fx.burst('cucumber', headPos, 4);

    if (comboCount >= 2) {
      food.triggerPropBounce(0);
    }
    if (tableBites === FULL_BITES) {
      setTimeout(() => sayAt('吃饱啦！', anchors.mouth, true), 520);
    } else if (tableBites === FULL_BITES + 1) {
      setTimeout(() => sayAt('真的吃不下了…', anchors.mouth, true), 460);
    } else if (tableBites >= FULL_BITES + MAX_OVERFULL_BITES) {
      setTimeout(() => {
        sayAt('不能吃了不能吃了，变卡戴珊了！', anchors.mouth, true);
        bus.emit('frog:full');
      }, 420);
    }

    bitesSinceCloseup++;
    if (bitesSinceCloseup >= nextCloseupAt) {
      bitesSinceCloseup = 0;
      nextCloseupAt = 2 + Math.floor(Math.random() * 2); // Every 2 or 3 bites!
      const mood = foodType === 'meat' ? 'spicy' : 'happy';
      setTimeout(() => {
        if (!pointerDown && state !== 'REFILL') {
          triggerCloseup(foodType, mood);
        }
      }, 360);
    }

    bus.emit('bite:done', {
      foodType,
      bites: st.bites,
      clears: st.clears,
      combo: comboCount
    });
  }

  function handlePlateCleared(plateKey) {
    const st = storage.get();
    st.clears++;
    storage.scheduleSave();

    food.triggerPropBounce(0);
    bitesSinceCloseup = 0;
    nextCloseupAt = 2;
    setTimeout(() => {
      if (!pointerDown && state !== 'REFILL') {
        triggerCloseup('clear', 'happy');
      }
    }, 320);

    const anchor = plateKey === 'porcelain' ? anchors.platePorcelain
      : (plateKey === 'steel' ? anchors.plateSteel : anchors.curryBox);
    const sp = projectToScreen(anchor, projVec);
    const allCleared = food.areAllCleared();
    bus.emit('plate:cleared', {
      plateKey,
      x: sp.x,
      y: sp.y,
      clears: st.clears,
      bites: st.bites,
      allCleared
    });
    if (allCleared) {
      bus.emit('meal:allCleared');
    }
  }

  function startServeNewTable() {
    endCloseup();
    serveTimer = 0.95;
    serveRefilled = false;
    pointerDown = false;
    spoonEngaged = false;
    heldFood = null;
    food.setSpoonFoodVisual(null);
    setState('REFILL');
    audio.refillSlide();
  }

  bus.on('meal:serveNew', resetTable);
  bus.on('meal:serveNew', startServeNewTable);
  bus.on('coins:updated', (e) => {
    if (e && e.delta < 0 && frog.getBelly() > 0.01) {
      frog.burpDeflate(true);
      tableBites = 0;
      audio.burp();
      sayAt('嗝——', anchors.mouth, false);
    }
  });
  bus.on('closeup:dismiss', endCloseup);

  bus.on('input:down', (e) => {
    audio.unlock();
    if (state === 'REFILL') return;

    // Any touch/click while in closeup (or while camera is zoomed in) exits cleanly back to the table
    const blend = rendererRig.getChatBlend ? rendererRig.getChatBlend() : 0;
    if (closeupActive || blend > 0.16) {
      endCloseup();
      dismissingCloseup = false;
    }

    dismissingCloseup = false;
    pointerDown = true;
    // Do not teleport spoon on initial press; engage spoon smoothly once pointer drags
    spoonEngaged = Boolean(heldFood);
    if (spoonEngaged) {
      spoonFlyTimer = 0.08;
      const target = resolveSpoonTarget(e.aimX, e.aimY, true, false);
      spoonTarget.copy(target);
      prevSpoonGround.copy(target);
      if (state !== 'CHEWING') {
        audio.pickup();
        setState('CARRYING');
      }
    }
  });

  bus.on('input:move', (e) => {
    if (!pointerDown || state === 'REFILL') return;
    const { scale } = rendererRig.getSize();

    if (dismissingCloseup) {
      const blend = rendererRig.getChatBlend ? rendererRig.getChatBlend() : 0;
      if (e.movedMax < 22 * scale || blend > 0.42) return;
      dismissingCloseup = false;
    }

    if (e.movedMax < 6 * scale) return;

    const hit = food.hitTestZone(e.ground);
    if (!spoonEngaged) {
      spoonEngaged = true;
      spoonFlyTimer = 0.08;
      const initTarget = resolveSpoonTarget(e.aimX, e.aimY, Boolean(heldFood), Boolean(hit));
      spoonTarget.copy(initTarget);
      prevSpoonGround.copy(initTarget);
    }

    lastZone = hit ? hit.zone : null;

    const target = resolveSpoonTarget(e.aimX, e.aimY, Boolean(heldFood), Boolean(hit));
    const vx = (target.x - prevSpoonGround.x) * 32;
    swayVel += Math.max(-8, Math.min(8, -vx));
    prevSpoonGround.copy(target);
    spoonTarget.copy(target);

    if (!heldFood) {
      if (hit) {
        if (state === 'IDLE') {
          audio.pickup();
          setState('SCOOPING');
        }
        if (hit.foodType === 'egg' && !hit.yolkPoked) {
          if (food.pokeYolk(hit.plateIdx)) {
            audio.pokeYolk();
            hit.yolkPoked = true;
          }
        }
        scoopTarget = hit;
        if (e.speedPxMs >= 0.03 && e.speedPxMs <= 4.0) {
          scoopDistPx += e.stepPx;
          if (Math.floor(scoopDistPx / (24 * scale)) > Math.floor((scoopDistPx - e.stepPx) / (24 * scale))) {
            fx.burst(hit.foodType, spoonTarget, 2);
            if (hit.foodType === 'meat') audio.scrapeMeat(e.speedPxMs);
            else audio.scrapeRice(e.speedPxMs);
          }
        }
        const needPx = hit.foodType === 'cucumber' ? 14 * scale : 24 * scale;
        if (hit.foodType !== 'curry' && scoopDistPx >= needPx) {
          if (food.consumeScoop(hit)) {
            heldFood = makeHeld(hit.foodType, hit.plateKey);
            scoopTarget = null;
            scoopDistPx = 0;
            scoopDwell = 0;
            if (state !== 'CHEWING') setState('CARRYING');
          }
        }
      } else {
        scoopDistPx = 0;
        scoopDwell = 0;
        scoopTarget = null;
        if (state === 'SCOOPING') setState('IDLE');
      }
      return;
    }

    if (e.speedPxMs > 3.8) {
      fx.burst(heldFood.foodType, spoonPos, 2);
    }

    const sp = projectToScreen(spoonTarget, projVec);
    const ms = getMouthScreenPos();
    const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
    const R1 = 120 * scale;
    const R3 = 78 * scale;

    if (state === 'CHEWING') {
      if (dMouthPx < R1 && shakeCooldown <= 0) {
        frog.triggerShakeHead();
        shakeCooldown = 0.6;
      }
      return;
    }

    if (state === 'CARRYING' && dMouthPx < R1) {
      if (heldFood.foodType === 'curry') {
        if (refuseCooldown <= 0) {
          refuseCooldown = 1.1;
          frog.triggerShakeHead();
          sayAt('不吃丸子，给躺蛙！', anchors.mouth, false);
          audio.squeak();
        }
      } else if (isHardFull()) {
        refuseBite();
      } else {
        setState('ANTICIPATION');
        audio.mouthAh();
      }
    } else if (state === 'ANTICIPATION' && dMouthPx > R1 + 24 * scale) {
      setState('CARRYING');
      frog.setMouthOpen(0);
      mouthHoldMs = 0;
      registerTease();
    }

    if (state === 'ANTICIPATION') {
      const openness = Math.max(0, Math.min(1, 1 - dMouthPx / R1));
      frog.setMouthOpen(openness * openness * (3 - 2 * openness));
      if (dMouthPx < R3) {
        const mouthFront = anchors.mouth.clone();
        mouthFront.z += 0.036;
        spoonTarget.lerp(mouthFront, 0.28);
      }
    }
  });

  bus.on('input:up', (e) => {
    if (state === 'REFILL') return;
    pointerDown = false;
    spoonEngaged = false;
    scoopTarget = null;
    scoopDistPx = 0;
    scoopDwell = 0;

    if (dismissingCloseup) {
      dismissingCloseup = false;
      return;
    }

    if (heldFood && heldFood.foodType === 'curry' && !e.isTap) {
      if (nearStand(90)) {
        lyingEats();
        return;
      }
    }

    if (e.isTap) {
      handleTap(e);
      return;
    }

    if (heldFood && state === 'ANTICIPATION') {
      const { scale } = rendererRig.getSize();
      const sp = projectToScreen(spoonPos, projVec);
      const ms = getMouthScreenPos();
      const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
      if (dMouthPx < 105 * scale) {
        completeBite();
        return;
      }
    }

    if (state === 'SCOOPING' || state === 'CARRYING' || state === 'ANTICIPATION') {
      frog.setMouthOpen(0);
      setState('IDLE');
    }
  });

  bus.on('frog:chewTick', (e) => audio.chew(e.foodType));
  bus.on('frog:deadpanDone', () => {
    sayAt('这钱给你，求别喂了', anchors.mouth, true);
    bus.emit('checkout:spitOne');
  });
  bus.on('frog:expression', (e) => {
    if (e.flavorFace === 'sour') audio.pucker();
    else if (e.flavorFace === 'cool') audio.slurp();
    if (e.spicySuper) {
      fx.burst('steam', anchors.mouth, 6);
      audio.steam();
    }
    const sp = projectToScreen(anchors.mouth, projVec);
    bus.emit('hud:sticker', {
      label: e.label,
      gold: e.gold,
      x: sp.x,
      y: sp.y - 42
    });
  });

  function update(dt) {
    if (hitstop > 0) {
      hitstop = Math.max(0, hitstop - dt);
      return;
    }
    if (shakeCooldown > 0) shakeCooldown -= dt;
    if (refuseCooldown > 0) refuseCooldown -= dt;
    if (snapTimer > 0) {
      snapTimer -= dt;
      if (snapTimer <= 0 && heldFood && state !== 'CHEWING') {
        const sv = refuseCooldown;
        completeBite();
        if (!heldFood && sv > 0) refuseCooldown = sv;
      }
    }

    if (heldFood && heldFood.foodType === 'curry' && pointerDown && spoonEngaged && state !== 'REFILL') {
      if (nearStand(72)) {
        heistTimer += dt;
        if (heistTimer >= 0.15) lyingEats();
      } else {
        heistTimer = Math.max(0, heistTimer - dt * 2);
      }
    } else {
      heistTimer = 0;
    }

    if (closeupTimer > 0) {
      closeupTimer -= dt;
      if (closeupTimer <= 0) {
        endCloseup();
      }
    }

    if (zoomTimer > 0) {
      zoomTimer = Math.max(0, zoomTimer - dt);
      const p = 1 - zoomTimer / 0.36;
      rendererRig.setZoomPulse(Math.sin(p * Math.PI));
    } else {
      rendererRig.setZoomPulse(0);
    }

    if (pointerDown && spoonEngaged && !heldFood && scoopTarget && (scoopTarget.foodType === 'curry' || scoopTarget.foodType === 'cucumber')) {
      scoopDwell += dt;
      const needDwell = scoopTarget.foodType === 'curry' ? 0.11 : 0.09;
      if (scoopDwell >= needDwell) {
        if (food.consumeScoop(scoopTarget)) {
          heldFood = makeHeld(scoopTarget.foodType, scoopTarget.plateKey);
          if (scoopTarget.foodType === 'curry') {
            audio.scoopBall();
            fx.burst('curry', spoonPos, 3);
          }
          scoopTarget = null;
          scoopDistPx = 0;
          scoopDwell = 0;
          if (state !== 'CHEWING') setState('CARRYING');
        }
      }
    }

    if (state === 'ANTICIPATION' && heldFood) {
      const { scale } = rendererRig.getSize();
      const sp = projectToScreen(spoonPos, projVec);
      const ms = getMouthScreenPos();
      const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
      if (dMouthPx < 50 * scale) {
        mouthHoldMs += dt * 1000;
        if (mouthHoldMs >= 55) {
          completeBite();
        }
      } else {
        mouthHoldMs = 0;
      }
    }

    if (state === 'CHEWING') {
      chewLeft -= dt;
      if (chewLeft <= 0) {
        lastChewEndTs = performance.now();
        const clearedKey = food.checkNewlyCleared();
        if (clearedKey) {
          handlePlateCleared(clearedKey);
        }
        setState(pointerDown && heldFood ? 'CARRYING' : 'IDLE');
      }
    }

    if (state === 'REFILL') {
      serveTimer -= dt;
      const elapsed = 0.95 - Math.max(0, serveTimer);
      if (elapsed < 0.35) {
        const t = smoothstep(0, 0.35, elapsed);
        refillVec.set(t * 0.95, 0, 0);
        rig.setPlateOffset('porcelain', refillVec);
        rig.setPlateOffset('steel', refillVec);
        rig.setPlateOffset('curry', refillVec);
      } else if (elapsed < 0.80) {
        if (!serveRefilled) {
          serveRefilled = true;
          food.refillAll();
        }
        const t = 1 - smoothstep(0.35, 0.80, elapsed);
        refillVec.set(t * 0.95, 0, 0);
        rig.setPlateOffset('porcelain', refillVec);
        rig.setPlateOffset('steel', refillVec);
        rig.setPlateOffset('curry', refillVec);
      } else {
        refillVec.set(0, 0, 0);
        rig.setPlateOffset('porcelain', refillVec);
        rig.setPlateOffset('steel', refillVec);
        rig.setPlateOffset('curry', refillVec);
      }
      if (serveTimer <= 0) {
        refillVec.set(0, 0, 0);
        rig.setPlateOffset('porcelain', refillVec);
        rig.setPlateOffset('steel', refillVec);
        rig.setPlateOffset('curry', refillVec);
        bus.emit('refill:end');
        setState('IDLE');
      }
    }

    if (pointerDown && spoonEngaged && state !== 'REFILL') {
      const rate = spoonFlyTimer > 0 ? 34 : 28;
      if (spoonFlyTimer > 0) spoonFlyTimer = Math.max(0, spoonFlyTimer - dt);
      spoonPos.lerp(spoonTarget, 1 - Math.exp(-dt * rate));
    } else {
      spoonPos.lerp(anchors.spoonRest, 1 - Math.exp(-dt * 12));
    }

    const targetPitch = (pointerDown && spoonEngaged) ? (heldFood ? 0.24 : 0.14) : 0.0;
    liftPitch += (targetPitch - liftPitch) * (1 - Math.exp(-dt * 14));

    const maxSway = 5 * Math.PI / 180;
    const acc = -45 * swayAngle - 8.2 * swayVel;
    swayVel += acc * dt;
    swayAngle = Math.max(-maxSway, Math.min(maxSway, swayAngle + swayVel * dt));

    meshes.spoon.position.copy(spoonPos);
    if (jitterTimer > 0) {
      jitterTimer = Math.max(0, jitterTimer - dt);
      meshes.spoon.position.x += (Math.random() - 0.5) * 0.004;
    }
    meshes.spoon.rotation.set(0, anchors.spoonRestYaw || -0.6435, swayAngle + liftPitch);

    frog.setLookTarget(spoonPos, state === 'ANTICIPATION');

    if (pointerDown && spoonEngaged && state !== 'REFILL') {
      const followZoom = state === 'ANTICIPATION' ? 0.21 : (heldFood ? 0.17 : 0.14);
      rendererRig.setSpoonFocus(spoonPos, followZoom);
    } else {
      rendererRig.setSpoonFocus(null, 0);
    }
  }

  return {
    update,
    getState() { return state; },
    isCloseupActive() { return closeupActive; },
    dismissCloseup: endCloseup,
    getMouthScreenPos,
    testTrigger(action, arg) {
      if (action === 'pokeYolk') {
        food.pokeYolk(arg || 0);
        audio.pokeYolk();
        return true;
      }
      if (action === 'feed') {
        const ft = arg || 'meat';
        heldFood = makeHeld(ft, 'porcelain');
        food.setSpoonFoodVisual(ft);
        completeBite();
        return true;
      }
      if (action === 'refill') {
        startServeNewTable();
        return true;
      }
      if (action === 'tapProp') {
        if ((arg || 0) === 0) bus.emit('checkout:spitOne');
        else {
          food.triggerPropBounce(arg || 0);
          audio.propTap();
        }
        return true;
      }
      if (action === 'feedStand') {
        heldFood = makeHeld('curry', 'curry');
        food.setSpoonFoodVisual('curry');
        lyingEats();
        return true;
      }
      if (action === 'pokeFrog') {
        if (closeupActive) {
          endCloseup();
        } else {
          frog.triggerPoke();
          triggerCloseup('poke', 'happy');
        }
        return true;
      }
      return false;
    }
  };
}
