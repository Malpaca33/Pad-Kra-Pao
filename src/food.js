import { Color } from 'three';

const FOOD_TINT = {
  rice: new Color(0xf8f3e6),
  meat: new Color(0x9b4b28),
  egg: new Color(0xf7aa1c),
  cucumber: new Color(0x6ba853),
  curry: new Color(0xd99a26)
};

export function createFoodSystem(rig, bus) {
  const { anchors, materials, meshes } = rig;

  function makePlateState() {
    return {
      rice: 8,
      meat: 8,
      cucumber: [1, 1, 1],
      egg: 3,
      yolkPoked: false,
      yolkSpread: 0,
      yolkBurst: 0
    };
  }

  const plates = [makePlateState(), makePlateState()];
  const curryBalls = [1, 1, 1, 1, 1, 1];
  const propBounce = [0, 0, 0, 0, 0];
  const propVel = [0, 0, 0, 0, 0];

  function getPlateRatio(idx) {
    const p = plates[idx];
    const cucCount = p.cucumber[0] + p.cucumber[1] + p.cucumber[2];
    const total = p.rice + p.meat + cucCount + p.egg;
    return total / 22;
  }

  function getCurryRatio() {
    let s = 0;
    for (let i = 0; i < 6; i++) s += curryBalls[i];
    return s / 6;
  }

  function syncUniforms() {
    const fu = materials.food.uniforms;
    const yu = materials.yolk.uniforms;
    const bu = materials.balls.uniforms;

    fu.uRiceFill.value.set(plates[0].rice / 8, plates[1].rice / 8);
    fu.uMeatFill.value.set(plates[0].meat / 8, plates[1].meat / 8);
    fu.uEggFill.value.set(plates[0].egg / 3, plates[1].egg / 3);
    fu.uCucMask0.value.set(plates[0].cucumber[0], plates[0].cucumber[1], plates[0].cucumber[2]);
    fu.uCucMask1.value.set(plates[1].cucumber[0], plates[1].cucumber[1], plates[1].cucumber[2]);
    fu.uYolkSpread.value.set(plates[0].yolkSpread, plates[1].yolkSpread);

    yu.uYolkBurst.value.set(plates[0].yolkBurst, plates[1].yolkBurst);
    yu.uEggFill.value.set(plates[0].egg / 3, plates[1].egg / 3);
    yu.uCurryFill.value = getCurryRatio();

    for (let i = 0; i < 6; i++) {
      bu.uBallVis.value[i] = curryBalls[i];
    }

    bus.emit('food:ratios', {
      porcelain: getPlateRatio(0),
      steel: getPlateRatio(1),
      curry: getCurryRatio()
    });
  }

  function hitTestZone(g) {
    const rP = anchors.plateRadius || 0.13;
    const dx0 = g.x - anchors.platePorcelain.x;
    const dz0 = g.z - anchors.platePorcelain.z;
    if (dx0 * dx0 + dz0 * dz0 <= rP * rP) {
      return classifyPlateFood(0, dx0, dz0, g);
    }

    const ax = (anchors.steelAxes && anchors.steelAxes[0]) || 0.15;
    const az = (anchors.steelAxes && anchors.steelAxes[1]) || 0.105;
    const dx1 = (g.x - anchors.plateSteel.x) / ax;
    const dz1 = (g.z - anchors.plateSteel.z) / az;
    if (dx1 * dx1 + dz1 * dz1 <= 1.0) {
      return classifyPlateFood(1, g.x - anchors.plateSteel.x, g.z - anchors.plateSteel.z, g);
    }

    const bw = ((anchors.boxSize && anchors.boxSize[0]) || 0.2) * 0.5;
    const bd = ((anchors.boxSize && anchors.boxSize[2]) || 0.14) * 0.5;
    if (Math.abs(g.x - anchors.curryBox.x) <= bw && Math.abs(g.z - anchors.curryBox.z) <= bd) {
      const ballIdx = findNearestBall(g);
      if (ballIdx >= 0) {
        return { zone: 'curry', plateKey: 'curry', foodType: 'curry', ballIdx, height: 0.04 };
      }
    }

    return null;
  }

  function classifyPlateFood(plateIdx, lx, lz, g) {
    const p = plates[plateIdx];
    const plateKey = plateIdx === 0 ? 'porcelain' : 'steel';
    const z = anchors.dishZones && anchors.dishZones[plateIdx];
    const yolkCenter = plateIdx === 0 ? anchors.yolk0 : anchors.yolk1;
    const base = z ? z.floorY : 0.02;
    const mk = (foodType, extra) => {
      const o = { zone: plateKey, plateKey, plateIdx, foodType, height: base + 0.022 };
      if (extra) for (const k in extra) o[k] = extra[k];
      return o;
    };

    const ydx = g.x - yolkCenter.x;
    const ydz = g.z - yolkCenter.z;
    if (p.egg > 0 && ydx * ydx + ydz * ydz <= 0.036 * 0.036) {
      return mk('egg', { yolkPoked: p.yolkPoked, height: base + 0.044 });
    }

    if (z) {
      for (let c = 0; c < 3; c++) {
        if (p.cucumber[c] > 0.5) {
          const cc = z.cucumbers[c];
          if (Math.hypot(lx - cc[0], lz - cc[1]) < 0.034) return mk('cucumber', { cucIdx: c });
        }
      }
      if (p.egg > 0 && Math.hypot(lx - z.egg.c[0], lz - z.egg.c[1]) < z.egg.r) {
        return mk('egg', { yolkPoked: p.yolkPoked, height: base + 0.034 });
      }
      const mRice = p.rice > 0 ? 1 - Math.hypot(lx - z.rice.c[0], lz - z.rice.c[1]) / z.rice.r : -1;
      const mMeat = p.meat > 0 ? 1 - Math.hypot(lx - z.meat.c[0], lz - z.meat.c[1]) / z.meat.r : -1;
      if (mRice > 0 || mMeat > 0) {
        return mk(mRice >= mMeat ? 'rice' : 'meat');
      }
    }

    if (p.rice > 0) return mk('rice');
    if (p.meat > 0) return mk('meat');
    if (p.egg > 0 && p.yolkPoked) return mk('egg', { yolkPoked: true });
    for (let c = 0; c < 3; c++) {
      if (p.cucumber[c] > 0.5) return mk('cucumber', { cucIdx: c });
    }
    return null;
  }

  function findNearestBall(g) {
    let best = -1;
    let bestD = 0.048;
    const balls = anchors.curryBalls;
    for (let i = 0; i < 6; i++) {
      if (curryBalls[i] < 0.5) continue;
      const bp = balls[i];
      const d = Math.hypot(g.x - bp.x, g.z - bp.z);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }

  function pokeYolk(plateIdx) {
    const p = plates[plateIdx];
    if (!p || p.egg <= 0) return false;
    if (p.yolkPoked) return false;
    p.yolkPoked = true;
    bus.emit('yolk:poke', {
      plateIdx,
      pos: plateIdx === 0 ? anchors.yolk0 : anchors.yolk1
    });
    return true;
  }

  function consumeScoop(hit) {
    if (!hit) return false;
    if (hit.plateKey === 'curry') {
      const idx = hit.ballIdx >= 0 ? hit.ballIdx : curryBalls.indexOf(1);
      if (idx < 0) return false;
      curryBalls[idx] = 0;
    } else {
      const p = plates[hit.plateIdx];
      if (hit.foodType === 'rice' && p.rice > 0) p.rice--;
      else if (hit.foodType === 'meat' && p.meat > 0) p.meat--;
      else if (hit.foodType === 'egg' && p.egg > 0) p.egg--;
      else if (hit.foodType === 'cucumber') {
        const ci = hit.cucIdx !== undefined ? hit.cucIdx : p.cucumber.indexOf(1);
        if (ci >= 0) p.cucumber[ci] = 0;
      }
    }
    setSpoonFoodVisual(hit.foodType);
    syncUniforms();
    return true;
  }

  function setSpoonFoodVisual(foodType) {
    if (!foodType) {
      meshes.spoonFood.visible = false;
      return;
    }
    meshes.spoonFood.visible = true;
    const tint = FOOD_TINT[foodType] || FOOD_TINT.rice;
    materials.spoonFood.uniforms.uColor.value.copy(tint);
  }

  function checkEmptyPlate() {
    if (getPlateRatio(0) <= 0.001) return 'porcelain';
    if (getPlateRatio(1) <= 0.001) return 'steel';
    if (getCurryRatio() <= 0.001) return 'curry';
    return null;
  }

  function refillPlate(plateKey) {
    if (plateKey === 'porcelain') {
      plates[0] = makePlateState();
    } else if (plateKey === 'steel') {
      plates[1] = makePlateState();
    } else if (plateKey === 'curry') {
      for (let i = 0; i < 6; i++) curryBalls[i] = 1;
    }
    syncUniforms();
  }

  function hitTestProp(g) {
    const pivots = anchors.propPivots || [anchors.propStand, anchors.propBill];
    for (let i = 0; i < pivots.length; i++) {
      const p = pivots[i];
      const r = i === 1 ? 0.075 : 0.065;
      if (Math.hypot(g.x - p.x, g.z - p.z) < r) return i;
    }
    return -1;
  }

  function triggerPropBounce(propIdx) {
    if (propIdx < 0 || propIdx >= 5) return;
    propVel[propIdx] = 6.5;
    bus.emit('prop:tap', { propIdx });
  }

  function update(dt) {
    let yolkDirty = false;
    for (let i = 0; i < 2; i++) {
      const p = plates[i];
      if (p.yolkPoked && p.yolkSpread < 1.0) {
        p.yolkSpread = Math.min(1.0, p.yolkSpread + dt / 1.2);
        p.yolkBurst = Math.min(1.0, p.yolkBurst + dt / 0.32);
        yolkDirty = true;
      }
    }
    if (yolkDirty) {
      materials.food.uniforms.uYolkSpread.value.set(plates[0].yolkSpread, plates[1].yolkSpread);
      materials.yolk.uniforms.uYolkBurst.value.set(plates[0].yolkBurst, plates[1].yolkBurst);
    }

    // Spring-damper bounce for tapped props
    const arr = materials.props.uniforms.uPropBounce.value;
    for (let i = 0; i < 5; i++) {
      if (Math.abs(propBounce[i]) > 0.0005 || Math.abs(propVel[i]) > 0.0005) {
        const acc = -65 * propBounce[i] - 7.5 * propVel[i];
        propVel[i] += acc * dt;
        propBounce[i] += propVel[i] * dt;
        arr[i] = propBounce[i];
      } else {
        arr[i] = 0;
      }
    }
  }

  syncUniforms();

  return {
    hitTestZone,
    hitTestProp,
    pokeYolk,
    consumeScoop,
    setSpoonFoodVisual,
    checkEmptyPlate,
    refillPlate,
    triggerPropBounce,
    getPlateRatio,
    getCurryRatio,
    update,
    forceEmpty(plateKey) {
      if (plateKey === 'porcelain') {
        plates[0].rice = 0; plates[0].meat = 0; plates[0].egg = 0; plates[0].cucumber = [0, 0, 0];
      } else if (plateKey === 'steel') {
        plates[1].rice = 0; plates[1].meat = 0; plates[1].egg = 0; plates[1].cucumber = [0, 0, 0];
      } else {
        for (let i = 0; i < 6; i++) curryBalls[i] = 0;
      }
      syncUniforms();
    }
  };
}
