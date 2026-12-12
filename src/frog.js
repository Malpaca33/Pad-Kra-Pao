export function createFrogSystem(rig, bus) {
  const u = rig.materials.frogBody.uniforms;

  let time = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let curYaw = 0;
  let curPitch = 0;
  let targetMouth = 0;
  let curMouth = 0;

  let chewTimer = 0;
  let chewDuration = 0.9;
  let chewFood = 'rice';
  let chewCycleIdx = -1;
  let spicyStreak = 0;
  let curryStreak = 0;

  let shakeTimer = 0;
  let pokeTimer = 0;
  let blushVal = 0;
  let cheekPuff = 0;
  let eyeScaleY = 1.0;
  let swayVal = 0;

  function setLookTarget(spoonPos, anticipation) {
    const fp = rig.anchors.frogPos;
    const dx = spoonPos.x - fp.x;
    const dz = spoonPos.z - fp.z;
    const dy = spoonPos.y - (fp.y + 0.20);
    const maxYaw = anticipation ? (25 * Math.PI / 180) : (10 * Math.PI / 180);
    const maxPitch = anticipation ? (15 * Math.PI / 180) : (6 * Math.PI / 180);
    targetYaw = Math.max(-maxYaw, Math.min(maxYaw, Math.atan2(dx, Math.max(dz, 0.12)) * 0.45));
    targetPitch = Math.max(-maxPitch, Math.min(maxPitch, -dy * 1.4));
  }

  function setMouthOpen(v) {
    targetMouth = Math.max(0, Math.min(1, v));
  }

  function startChew(foodType) {
    chewFood = foodType || 'rice';
    if (chewFood === 'meat') {
      chewDuration = 1.1;
      spicyStreak++;
      curryStreak = 0;
    } else if (chewFood === 'egg') {
      chewDuration = 1.2;
      spicyStreak = 0;
      curryStreak = 0;
    } else if (chewFood === 'curry') {
      chewDuration = 1.0;
      spicyStreak = 0;
      curryStreak++;
    } else if (chewFood === 'cucumber') {
      chewDuration = 0.7;
      spicyStreak = 0;
      curryStreak = 0;
    } else {
      chewDuration = 0.9;
      spicyStreak = 0;
      curryStreak = 0;
    }
    chewTimer = chewDuration;
    chewCycleIdx = -1;
    targetMouth = 0;

    let label = '';
    let gold = false;
    let spicySuper = false;
    if (chewFood === 'meat') {
      if (spicyStreak >= 3) {
        label = '辣到冒烟';
        spicySuper = true;
        spicyStreak = 0;
      } else {
        label = '辣！';
      }
    } else if (chewFood === 'egg') {
      label = '流心～';
    } else if (chewFood === 'curry') {
      if (curryStreak >= 6) {
        label = '六连丸';
        gold = true;
        curryStreak = 0;
      } else {
        label = 'Q 弹';
      }
    } else if (chewFood === 'cucumber') {
      label = '咔嚓';
    }

    bus.emit('frog:expression', { foodType: chewFood, label, gold, spicySuper });
    return chewDuration;
  }

  function triggerShakeHead() {
    shakeTimer = 0.36;
  }

  function triggerPoke() {
    pokeTimer = 0.32;
    bus.emit('frog:poke');
  }

  function update(dt) {
    time += dt;
    const k = 1 - Math.exp(-dt * 12);

    // 4s breathing cycle
    u.uBreath.value = Math.sin((time / 4.0) * Math.PI * 2) * 0.5 + 0.5;

    let squash = 0;
    let targetEye = 1.0;
    let targetCheek = 0.0;
    let targetBlush = 0.0;
    let targetSway = 0.0;

    if (chewTimer > 0) {
      chewTimer = Math.max(0, chewTimer - dt);
      const elapsed = chewDuration - chewTimer;
      const freq = chewFood === 'cucumber' ? 5.0 : 3.3;
      const phase = elapsed * freq;
      const cycle = Math.floor(phase);
      if (cycle !== chewCycleIdx && cycle < 4) {
        chewCycleIdx = cycle;
        bus.emit('frog:chewTick', { foodType: chewFood });
      }
      squash = -0.06 * Math.sin((phase % 1) * Math.PI * 2);

      if (chewFood === 'meat') {
        targetBlush = 0.8;
        targetEye = 0.6;
      } else if (chewFood === 'egg') {
        targetEye = 0.25;
        targetSway = Math.sin(elapsed * Math.PI * 3.3) * (4 * Math.PI / 180);
      } else if (chewFood === 'curry') {
        targetCheek = 1.0;
        squash *= 1.35;
      } else if (chewFood === 'cucumber') {
        targetEye = elapsed < 0.16 ? 1.15 : 1.0;
      }
    }

    if (pokeTimer > 0) {
      pokeTimer = Math.max(0, pokeTimer - dt);
      squash += Math.sin(pokeTimer * 28) * 0.05;
      targetEye = 1.15;
    }

    let shakeYaw = 0;
    if (shakeTimer > 0) {
      shakeTimer = Math.max(0, shakeTimer - dt);
      shakeYaw = Math.sin(shakeTimer * 35) * 0.24;
    }

    curYaw += (targetYaw - curYaw) * k;
    curPitch += (targetPitch - curPitch) * k;
    curMouth += (targetMouth - curMouth) * (1 - Math.exp(-dt * 16));
    blushVal += (targetBlush - blushVal) * k;
    cheekPuff += (targetCheek - cheekPuff) * k;
    eyeScaleY += (targetEye - eyeScaleY) * k;
    swayVal += (targetSway - swayVal) * k;

    u.uHeadYaw.value = curYaw + shakeYaw;
    u.uHeadPitch.value = curPitch;
    u.uMouthOpen.value = curMouth;
    u.uBlush.value = blushVal;
    u.uCheekPuff.value = cheekPuff;
    u.uEyeScaleY.value = eyeScaleY;
    u.uSquash.value = squash;
    u.uSway.value = swayVal;
  }

  return {
    setLookTarget,
    setMouthOpen,
    startChew,
    triggerShakeHead,
    triggerPoke,
    update
  };
}
