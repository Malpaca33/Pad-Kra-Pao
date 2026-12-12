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
    // Check porcelain plate (circle radius 0.13)
    const dx0 = g.x - anchors.platePorcelain.x;
    const dz0 = g.z - anchors.platePorcelain.z;
    if (dx0 * dx0 + dz0 * dz0 <= 0.13 * 0.13) {
      return classifyPlateFood(0, dx0, dz0, g);
    }

    // Check steel oval plate (0.15 x 0.105)
    const dx1 = (g.x - anchors.plateSteel.x) / 0.15;
    const dz1 = (g.z - anchors.plateSteel.z) / 0.105;
    if (dx1 * dx1 + dz1 * dz1 <= 1.0) {
      return classifyPlateFood(1, g.x - anchors.plateSteel.x, g.z - anchors.plateSteel.z, g);
    }

    // Check curry box (0.20 x 0.14)
    const dxb = Math.abs(g.x - anchors.curryBox.x);
    const dzb = Math.abs(g.z - anchors.curryBox.z);
    if (dxb <= 0.10 && dzb <= 0.07) {
      const ballIdx = findNearestBall(g);
      if (ballIdx >= 0) {
        return { zone: 'curry', plateKey: 'curry', foodType: 'curry', ballIdx, height: 0.032 };
      }
    }

    return null;
  }

  function classifyPlateFood(plateIdx, lx, lz, g) {
    const p = plates[plateIdx];
    const plateKey = plateIdx === 0 ? 'porcelain' : 'steel';
    const yolkCenter = plateIdx === 0 ? anchors.yolk0 : anchors.yolk1;

    // Yolk check (radius 0.042)
    const ydx = g.x - yolkCenter.x;
    const ydz = g.z - yolkCenter.z;
    if (p.egg > 0 && ydx * ydx + ydz * ydz <= 0.044 * 0.044) {
      return {
        zone: plateKey,
        plateKey,
        plateIdx,
        foodType: 'egg',
        yolkPoked: p.yolkPoked,
        height: 0.026
      };
    }

    // Cucumber slices sit along front-left edge of plate
    if (lx < -0.025 && lz > 0.025) {
      for (let c = 0; c < 3; c++) {
        if (p.cucumber[c] > 0.5) {
          return { zone: plateKey, plateKey, plateIdx, foodType: 'cucumber', cucIdx: c, height: 0.022 };
        }
      }
    }

    // Meat sits on right/back half, rice on left/center
    if (lx >= 0.0 && p.meat > 0) {
      return { zone: plateKey, plateKey, plateIdx, foodType: 'meat', height: 0.026 };
    }
    if (p.rice > 0) {
      return { zone: plateKey, plateKey, plateIdx, foodType: 'rice', height: 0.026 };
    }
    if (p.meat > 0) {
      return { zone: plateKey, plateKey, plateIdx, foodType: 'meat', height: 0.026 };
    }
    if (p.egg > 0 && p.yolkPoked) {
      return { zone: plateKey, plateKey, plateIdx, foodType: 'egg', yolkPoked: true, height: 0.024 };
    }
    for (let c = 0; c < 3; c++) {
      if (p.cucumber[c] > 0.5) {
        return { zone: plateKey, plateKey, plateIdx, foodType: 'cucumber', cucIdx: c, height: 0.022 };
      }
    }
    return null;
  }

  function findNearestBall(g) {
    let best = -1;
    let bestD = 0.045;
    for (let i = 0; i < 6; i++) {
      if (curryBalls[i] < 0.5) continue;
      const col = i % 3;
      const row = Math.floor(i / 3);
      const bx = anchors.curryBox.x + (col - 1) * 0.046;
      const bz = anchors.curryBox.z + (row - 0.5) * 0.044;
      const d = Math.hypot(g.x - bx, g.z - bz);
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
    if (Math.hypot(g.x - anchors.propStand.x, g.z - anchors.propStand.z) < 0.075) return 0; // stand
    if (Math.hypot(g.x - anchors.propBill.x, g.z - anchors.propBill.z) < 0.085) return 1; // 50000 bill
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
