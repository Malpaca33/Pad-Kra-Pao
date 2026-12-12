import { Vector3 } from 'three';

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function createFsm({ rig, rendererRig, food, frog, fx, audio, storage, bus }) {
  const { anchors, meshes } = rig;

  let state = 'IDLE'; // IDLE | SCOOPING | CARRYING | ANTICIPATION | CHEWING | REFILL
  let pointerDown = false;
  let heldFood = null; // { foodType, plateKey }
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

  // Spoon kinematics
  const spoonPos = anchors.spoonRest.clone();
  const spoonTarget = anchors.spoonRest.clone();
  const prevSpoonGround = anchors.spoonRest.clone();
  let spoonFlyTimer = 0;
  let tapPokeTimer = 0;
  const tapPokePos = new Vector3();
  let swayAngle = 0;
  let swayVel = 0;
  let jitterTimer = 0;
  let zoomTimer = 0;

  // Refill animation
  let refillKey = null;
  let refillTimer = 0;
  const refillVec = new Vector3();

  const projVec = new Vector3();
  const mouthProjVec = new Vector3();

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
    // Use actual projected mouth anchor blended cleanly toward spec (0.56W, 0.30H)
    projectToScreen(anchors.mouth, mouthProjVec);
    return {
      x: mouthProjVec.x || width * 0.56,
      y: mouthProjVec.y || height * 0.30
    };
  }

  function computeCarryHeight(g) {
    const dMouth = Math.hypot(g.x - anchors.mouth.x, g.z - anchors.mouth.z);
    const hRest = 0.012;
    const hMouth = anchors.mouth.y;
    const t = 1 - smoothstep(0.08, 0.35, dMouth);
    return hRest + (hMouth - hRest) * t;
  }

  function handleTap(rawGround, sx, sy) {
    const { scale } = rendererRig.getSize();
    tapPokeTimer = 0.16;
    tapPokePos.set(rawGround.x, 0.035, rawGround.z);

    // 1. Check frog hit
    const ms = getMouthScreenPos();
    if (Math.hypot(sx - ms.x, sy - ms.y) < 75 * scale) {
      frog.triggerPoke();
      audio.squeak();
      return;
    }

    // 2. Check egg yolk poke
    if (Math.hypot(rawGround.x - anchors.yolk0.x, rawGround.z - anchors.yolk0.z) < 0.055) {
      if (food.pokeYolk(0)) {
        audio.pokeYolk();
        return;
      }
    }
    if (Math.hypot(rawGround.x - anchors.yolk1.x, rawGround.z - anchors.yolk1.z) < 0.055) {
      if (food.pokeYolk(1)) {
        audio.pokeYolk();
        return;
      }
    }

    // 3. Check props tap (lying Naiwa stand / 50000 bill)
    const propIdx = food.hitTestProp(rawGround);
    if (propIdx >= 0) {
      food.triggerPropBounce(propIdx);
      audio.propTap();
      return;
    }

    // Gentle spoon tap on table/plate
    audio.rimTap(rawGround.x > 0);
  }

  function completeBite() {
    if (!heldFood) return;
    const foodType = heldFood.foodType;
    heldFood = null;
    food.setSpoonFoodVisual(null);

    hitstop = 0.06;
    jitterTimer = 0.09;
    zoomTimer = 0.40;
    mouthHoldMs = 0;

    // Combo check (within 1.8s of previous chew end)
    const now = performance.now();
    if (lastChewEndTs > 0 && now - lastChewEndTs <= 1800) {
      comboCount++;
    } else {
      comboCount = 1;
    }

    // Persist stats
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
    chewLeft = frog.startChew(foodType);
    setState('CHEWING');

    // Emit bite particles
    const headPos = anchors.mouth.clone();
    if (foodType === 'rice') fx.burst('rice', headPos, 3);
    else if (foodType === 'meat') {
      fx.burst('steam', headPos, 3);
      audio.steam();
    } else if (foodType === 'egg') fx.burst('sparkle', headPos, 6);
    else if (foodType === 'curry') fx.burst('curry', headPos, 2);
    else if (foodType === 'cucumber') fx.burst('cucumber', headPos, 4);

    bus.emit('bite:done', {
      foodType,
      bites: st.bites,
      clears: st.clears,
      combo: comboCount
    });
  }

  function startRefill(plateKey) {
    refillKey = plateKey;
    refillTimer = 1.2;
    hitstop = 0.06;
    pointerDown = false;
    setState('REFILL');

    const st = storage.get();
    st.clears++;
    storage.scheduleSave();

    const anchor = plateKey === 'porcelain' ? anchors.platePorcelain
      : (plateKey === 'steel' ? anchors.plateSteel : anchors.curryBox);
    const sp = projectToScreen(anchor, projVec);
    bus.emit('refill:start', { plateKey, x: sp.x, y: sp.y, clears: st.clears, bites: st.bites });
    audio.refillSlide();
  }

  bus.on('input:down', (e) => {
    audio.unlock();
    if (state === 'REFILL') return;
    pointerDown = true;
    spoonFlyTimer = 0.12;
    spoonTarget.set(e.ground.x, heldFood ? computeCarryHeight(e.ground) : 0.025, e.ground.z);
    prevSpoonGround.copy(e.ground);

    if (heldFood && state !== 'CHEWING') {
      audio.pickup();
      setState('CARRYING');
    }
  });

  bus.on('input:move', (e) => {
    if (!pointerDown || state === 'REFILL') return;
    const { scale } = rendererRig.getSize();
    if (e.movedMax < 6 * scale) return;

    // Rim tap sound when crossing plate boundary
    const hit = food.hitTestZone(e.ground);
    const zoneNow = hit ? hit.zone : null;
    if (zoneNow !== lastZone && (zoneNow === 'porcelain' || zoneNow === 'steel')) {
      audio.rimTap(zoneNow === 'steel');
    }
    lastZone = zoneNow;

    // Velocity sway impulse
    const vx = (e.ground.x - prevSpoonGround.x) * 40;
    swayVel += Math.max(-10, Math.min(10, -vx));
    prevSpoonGround.copy(e.ground);

    if (!heldFood) {
      // Empty spoon -> try scooping
      spoonTarget.set(e.ground.x, hit ? (hit.height + 0.004) : 0.022, e.ground.z);
      if (hit) {
        if (state === 'IDLE') {
          audio.pickup();
          setState('SCOOPING');
        }
        // Unpoked egg just wobbles, cannot be scooped yet
        if (hit.foodType === 'egg' && !hit.yolkPoked) {
          return;
        }
        scoopTarget = hit;
        if (e.speedPxMs >= 0.05 && e.speedPxMs <= 3.0) {
          scoopDistPx += e.stepPx;
          if (Math.floor(scoopDistPx / (40 * scale)) > Math.floor((scoopDistPx - e.stepPx) / (40 * scale))) {
            fx.burst(hit.foodType, spoonTarget, 2);
            if (hit.foodType === 'meat') audio.scrapeMeat(e.speedPxMs);
            else audio.scrapeRice(e.speedPxMs);
          }
        }
        const needPx = hit.foodType === 'cucumber' ? 18 * scale : 40 * scale;
        if (hit.foodType !== 'curry' && scoopDistPx >= needPx) {
          if (food.consumeScoop(hit)) {
            heldFood = { foodType: hit.foodType, plateKey: hit.plateKey };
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

    // Carrying food!
    const h = computeCarryHeight(e.ground);
    spoonTarget.set(e.ground.x, h, e.ground.z);

    // Fast flick drops 2 particles only (never loses food)
    if (e.speedPxMs > 3.5) {
      fx.burst(heldFood.foodType, spoonPos, 2);
    }

    // Mouth proximity checks (in screen px scaled by W/390)
    const sp = projectToScreen(spoonTarget, projVec);
    const ms = getMouthScreenPos();
    const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
    const R1 = 110 * scale;
    const R3 = 72 * scale;

    if (state === 'CHEWING') {
      if (dMouthPx < R1 && shakeCooldown <= 0) {
        frog.triggerShakeHead();
        shakeCooldown = 0.6;
      }
      return;
    }

    if (state === 'CARRYING' && dMouthPx < R1) {
      setState('ANTICIPATION');
      audio.mouthAh();
    } else if (state === 'ANTICIPATION' && dMouthPx > R1 + 20 * scale) {
      setState('CARRYING');
      frog.setMouthOpen(0);
      mouthHoldMs = 0;
    }

    if (state === 'ANTICIPATION') {
      const openness = Math.max(0, Math.min(1, 1 - dMouthPx / R1));
      frog.setMouthOpen(openness * openness * (3 - 2 * openness));
      if (dMouthPx < R3) {
        // Magnetic pull 0.25 toward mouth
        spoonTarget.lerp(anchors.mouth, 0.25);
      }
    }
  });

  bus.on('input:up', (e) => {
    if (state === 'REFILL') return;
    pointerDown = false;
    scoopDistPx = 0;
    scoopDwell = 0;

    if (e.isTap) {
      handleTap(e.rawGround, e.x, e.y);
      return;
    }

    if (heldFood && state === 'ANTICIPATION') {
      const { scale } = rendererRig.getSize();
      const sp = projectToScreen(spoonPos, projVec);
      const ms = getMouthScreenPos();
      const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
      if (dMouthPx < 72 * scale) {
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
  bus.on('frog:expression', (e) => {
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

    // Camera 1.5% push-in pulse on bite (400ms round-trip)
    if (zoomTimer > 0) {
      zoomTimer = Math.max(0, zoomTimer - dt);
      const p = 1 - zoomTimer / 0.40;
      rendererRig.setZoomPulse(Math.sin(p * Math.PI));
    } else {
      rendererRig.setZoomPulse(0);
    }

    // Dwell scoop for curry balls (120ms) and cucumber (100ms)
    if (pointerDown && !heldFood && scoopTarget && (scoopTarget.foodType === 'curry' || scoopTarget.foodType === 'cucumber')) {
      scoopDwell += dt;
      const needDwell = scoopTarget.foodType === 'curry' ? 0.12 : 0.10;
      if (scoopDwell >= needDwell) {
        if (food.consumeScoop(scoopTarget)) {
          heldFood = { foodType: scoopTarget.foodType, plateKey: scoopTarget.plateKey };
          if (scoopTarget.foodType === 'curry') {
            audio.scoopBall();
            fx.burst('curry', spoonPos, 3);
          }
          scoopDwell = 0;
          if (state !== 'CHEWING') setState('CARRYING');
        }
      }
    }

    // Anticipation R2 hold check (44px for 60ms)
    if (state === 'ANTICIPATION' && heldFood) {
      const { scale } = rendererRig.getSize();
      const sp = projectToScreen(spoonPos, projVec);
      const ms = getMouthScreenPos();
      const dMouthPx = Math.hypot(sp.x - ms.x, sp.y - ms.y);
      if (dMouthPx < 44 * scale) {
        mouthHoldMs += dt * 1000;
        if (mouthHoldMs >= 60) {
          completeBite();
        }
      } else {
        mouthHoldMs = 0;
      }
    }

    // Chewing timer
    if (state === 'CHEWING') {
      chewLeft -= dt;
      if (chewLeft <= 0) {
        lastChewEndTs = performance.now();
        const emptyKey = food.checkEmptyPlate();
        if (emptyKey) {
          startRefill(emptyKey);
        } else {
          setState(pointerDown && heldFood ? 'CARRYING' : 'IDLE');
        }
      }
    }

    // Refill animation (1.2s total: 0..0.42 slide out, 0.42 reset, 0.42..0.84 slide in, 0.84..1.2 settle)
    if (state === 'REFILL') {
      refillTimer -= dt;
      const elapsed = 1.2 - Math.max(0, refillTimer);
      if (elapsed < 0.42) {
        const t = smoothstep(0, 0.42, elapsed);
        refillVec.set(0, 0, t * 0.55);
        rig.setPlateOffset(refillKey, refillVec);
      } else if (elapsed < 0.84) {
        if (refillKey) {
          food.refillPlate(refillKey);
        }
        const t = 1 - smoothstep(0.42, 0.84, elapsed);
        refillVec.set(t * 0.42, 0, -t * 0.35);
        rig.setPlateOffset(refillKey, refillVec);
      } else {
        refillVec.set(0, 0, 0);
        rig.setPlateOffset(refillKey, refillVec);
      }
      if (refillTimer <= 0) {
        refillVec.set(0, 0, 0);
        rig.setPlateOffset(refillKey, refillVec);
        refillKey = null;
        bus.emit('refill:end');
        setState('IDLE');
      }
    }

    // Spoon position interpolation
    if (tapPokeTimer > 0) {
      tapPokeTimer = Math.max(0, tapPokeTimer - dt);
      const dip = Math.sin((tapPokeTimer / 0.16) * Math.PI) * 0.025;
      spoonPos.lerp(tapPokePos, 1 - Math.exp(-dt * 24));
      spoonPos.y = Math.max(0.01, tapPokePos.y - dip);
    } else if (pointerDown && state !== 'REFILL') {
      const k = 1 - Math.exp(-dt * (spoonFlyTimer > 0 ? 22 : 14));
      if (spoonFlyTimer > 0) spoonFlyTimer = Math.max(0, spoonFlyTimer - dt);
      spoonPos.lerp(spoonTarget, k);
    } else {
      // Smooth 280ms return to rest position (keeping food in spoon!)
      spoonPos.lerp(anchors.spoonRest, 1 - Math.exp(-dt * 11));
    }

    // Spring sway (k=40, damping 0.6, max +/-6 deg)
    const maxSway = 6 * Math.PI / 180;
    const acc = -40 * swayAngle - 7.6 * swayVel;
    swayVel += acc * dt;
    swayAngle = Math.max(-maxSway, Math.min(maxSway, swayAngle + swayVel * dt));

    meshes.spoon.position.copy(spoonPos);
    if (jitterTimer > 0) {
      jitterTimer = Math.max(0, jitterTimer - dt);
      meshes.spoon.position.x += (Math.random() - 0.5) * 0.004;
    }
    meshes.spoon.rotation.set(0, anchors.spoonRestYaw || -0.6435, swayAngle);

    // Frog head gaze
    frog.setLookTarget(spoonPos, state === 'ANTICIPATION');
  }

  return {
    update,
    getState() { return state; },
    getMouthScreenPos,
    testTrigger(action, arg) {
      if (action === 'pokeYolk') {
        food.pokeYolk(arg || 0);
        audio.pokeYolk();
        return true;
      }
      if (action === 'feed') {
        const ft = arg || 'meat';
        heldFood = { foodType: ft, plateKey: 'porcelain' };
        food.setSpoonFoodVisual(ft);
        completeBite();
        return true;
      }
      if (action === 'refill') {
        const pk = arg || 'porcelain';
        food.forceEmpty(pk);
        startRefill(pk);
        return true;
      }
      if (action === 'tapProp') {
        food.triggerPropBounce(arg || 0);
        audio.propTap();
        return true;
      }
      if (action === 'pokeFrog') {
        frog.triggerPoke();
        audio.squeak();
        return true;
      }
      return false;
    }
  };
}
