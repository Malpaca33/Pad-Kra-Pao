const STICKER_POOL = {
  rice: ['好香', '热乎的真舒服', '真下饭', '再来一口'],
  meat: ['有点辣但很香', '够入味', '嘶哈好辣', '越吃越香'],
  egg: ['蛋黄流出来了', '流心太绝了', '拌饭正好'],
  curry: ['Q弹', '好弹牙', '一口一颗'],
  cucumber: ['嘎吱脆', '很清爽', '解辣正好']
};

function pickSticker(foodType) {
  const list = STICKER_POOL[foodType] || STICKER_POOL.rice;
  return list[Math.floor(Math.random() * list.length)];
}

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

  let talkTimer = 0;
  let talkMood = 'happy';
  let chatFacing = false;

  let shakeTimer = 0;
  let pokeTimer = 0;
  let blushVal = 0;
  let cheekPuff = 0;
  let eyeScaleY = 1.0;
  let swayVal = 0;

  let implodeTimer = 0;
  let implodeVal = 0;
  let bellyVal = 0;
  let bellyTarget = 0;
  let burpTimer = 0;
  let coolTimer = 0;
  let deadpanTimer = 0;
  let glareTimer = 0;
  let blinkTimer = 0;
  let lungeTimer = 0;
  let spiceLevel = 0;
  let flavorFace = '';
  let chewSpicy = false;

  function setLookTarget(spoonPos, anticipation) {
    if (chatFacing) {
      targetYaw = 0.36;
      targetPitch = -0.04;
      return;
    }
    const fp = rig.anchors.frogPos;
    const dx = spoonPos.x - fp.x;
    const dz = spoonPos.z - fp.z;
    const dy = spoonPos.y - (fp.y + 0.20);
    const maxYaw = anticipation ? (25 * Math.PI / 180) : (10 * Math.PI / 180);
    const maxPitch = anticipation ? (15 * Math.PI / 180) : (6 * Math.PI / 180);
    targetYaw = Math.max(-maxYaw, Math.min(maxYaw, Math.atan2(dx, Math.max(dz, 0.12)) * 0.45));
    targetPitch = Math.max(-maxPitch, Math.min(maxPitch, -dy * 1.4));
  }

  function setChatFacing(enabled) {
    chatFacing = Boolean(enabled);
  }

  function setMouthOpen(v) {
    targetMouth = Math.max(0, Math.min(1, v));
  }

  function startTalk(mood, duration) {
    talkMood = mood || 'happy';
    talkTimer = duration || 1.25;
  }

  function startChew(foodType, flavors) {
    chewFood = foodType || 'rice';
    const fl = flavors || {};
    flavorFace = '';
    chewSpicy = chewFood === 'meat' || Boolean(fl.spicy);
    if (fl.spicy && chewFood !== 'meat') spiceLevel++;
    if (chewFood === 'meat') spiceLevel++;
    if (fl.sour) flavorFace = 'sour';
    if (fl.milky && spiceLevel > 0) flavorFace = flavorFace === 'sour' ? 'sour' : 'cool';
    if (fl.milky && fl.sour && fl.spicy) flavorFace = 'deadpan';
    if (chewFood === 'meat' || (fl.spicy && chewFood !== 'meat')) {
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

    let label = pickSticker(chewFood);
    let gold = false;
    let spicySuper = false;
    if (flavorFace === 'deadpan') {
      deadpanTimer = 1.8;
      spiceLevel = 0;
      label = '';
    } else if (flavorFace === 'sour') {
      implodeTimer = 0.45;
      label = '酸到内爆！';
      if (fl.milky) spiceLevel = 0;
    } else if (flavorFace === 'cool') {
      coolTimer = 1.1;
      spiceLevel = 0;
      spicyStreak = 0;
      label = '奶香灭火～';
    } else if (chewFood === 'meat' && spicyStreak >= 3) {
      label = '辣到冒烟';
      spicySuper = true;
      spicyStreak = 0;
    } else if (chewFood === 'curry' && curryStreak >= 6) {
      label = '六颗全吃光';
      gold = true;
      curryStreak = 0;
    }

    bus.emit('frog:expression', { foodType: chewFood, label, gold, spicySuper, flavorFace, spiceLevel });
    return flavorFace === 'deadpan' ? Math.max(chewDuration, 1.8) : chewDuration;
  }

  function triggerBlink() { blinkTimer = 0.38; }
  function triggerGlare() { glareTimer = 0.9; }
  function triggerLunge() { lungeTimer = 0.34; }
  function setBelly(v) { bellyTarget = Math.max(0, Math.min(1.45, v)); }
  function isFull() { return bellyTarget >= 0.999; }
  function getBelly() { return bellyTarget; }
  function burpDeflate(burp) { if (burp) burpTimer = 1.0; bellyTarget = 0; spiceLevel = 0; }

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

    u.uBreath.value = Math.sin((time / 4.0) * Math.PI * 2) * 0.5 + 0.5;

    let squash = 0;
    let targetEye = 1.0;
    let targetCheek = 0.0;
    let targetBlush = 0.0;
    let targetSway = 0.0;
    let talkMouth = 0.0;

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

      if (chewSpicy && flavorFace !== 'cool' && flavorFace !== 'deadpan') {
        targetBlush = Math.min(1.0, 0.7 + 0.12 * spiceLevel);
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
    } else if (talkTimer > 0) {
      talkTimer = Math.max(0, talkTimer - dt);
      talkMouth = (0.5 + 0.5 * Math.sin(time * 24)) * 0.68;
      squash = Math.sin(time * 11) * 0.028;
      // Only blush when eating spicy meat, never on normal pokes or happy chatter
      if (talkMood === 'spicy') {
        targetBlush = 0.72;
      } else {
        targetEye = 0.48;
        targetSway = Math.sin(time * 5.8) * (3.8 * Math.PI / 180);
      }
    }

    if (flavorFace === 'cool' && coolTimer > 0) {
      coolTimer = Math.max(0, coolTimer - dt);
      targetEye = 0.25;
      targetSway = Math.sin(time * 7) * (5 * Math.PI / 180);
      targetBlush = 0;
    }
    if (deadpanTimer > 0) {
      deadpanTimer = Math.max(0, deadpanTimer - dt);
      targetEye = 0.7;
      squash = 0;
      targetSway = 0;
      targetBlush = 0;
      if (deadpanTimer === 0) bus.emit('frog:deadpanDone');
    }
    if (blinkTimer > 0) {
      blinkTimer = Math.max(0, blinkTimer - dt);
      targetEye = blinkTimer > 0.19 ? 0.1 : 1.0;
    }
    if (glareTimer > 0) {
      glareTimer = Math.max(0, glareTimer - dt);
      targetEye = 0.45;
    }
    if (lungeTimer > 0) {
      lungeTimer = Math.max(0, lungeTimer - dt);
      squash += Math.sin((lungeTimer / 0.34) * Math.PI) * 0.09;
      targetMouth = lungeTimer > 0.12 ? 1.0 : 0.0;
    }
    if (implodeTimer > 0) {
      implodeTimer = Math.max(0, implodeTimer - dt);
    }
    const implodeTarget = implodeTimer > 0 ? Math.sin((implodeTimer / 0.45) * Math.PI) : 0;
    implodeVal += (implodeTarget - implodeVal) * (1 - Math.exp(-dt * 30));
    u.uImplode.value = implodeVal;

    let burpPulse = 0;
    if (burpTimer > 0) {
      burpTimer = Math.max(0, burpTimer - dt);
      burpPulse = Math.sin((1 - burpTimer) * Math.PI * 3.0) * 0.12 * burpTimer;
      squash += burpPulse;
      targetMouth = burpTimer > 0.55 ? 0.9 : 0.0;
    }
    bellyVal += (bellyTarget - bellyVal) * (1 - Math.exp(-dt * (bellyTarget < bellyVal ? 7 : 3.5)));
    u.uBelly.value = bellyVal;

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

    const effMouth = Math.max(targetMouth, talkMouth);
    curYaw += (targetYaw - curYaw) * k;
    curPitch += (targetPitch - curPitch) * k;
    curMouth += (effMouth - curMouth) * (1 - Math.exp(-dt * 16));
    blushVal += (targetBlush - blushVal) * k;
    cheekPuff += (targetCheek - cheekPuff) * k;
    eyeScaleY += (targetEye - eyeScaleY) * k;
    swayVal += (targetSway - swayVal) * k;

    if (rig.meshes && rig.meshes.frogEyes) rig.meshes.frogEyes.visible = curMouth > 0.05;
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
    setChatFacing,
    setMouthOpen,
    startTalk,
    startChew,
    triggerShakeHead,
    triggerPoke,
    triggerBlink,
    triggerGlare,
    triggerLunge,
    setBelly,
    isFull,
    getBelly,
    burpDeflate,
    getSpiceLevel() { return spiceLevel; },
    update
  };
}
