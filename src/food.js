import { Color } from 'three';

const FOOD_TINT = {
  rice: 0xf6f1e3,
  meat: 0x6b351e,
  egg: 0xf59818,
  cucumber: 0x76b552,
  curry: 0xe09a22
};

function setRawHex(color, hex) {
  color.setRGB(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
}

const POUR_H = { 2: 0.10, 3: 0.20, 4: 0.245 };
const POUR_COLOR = { 2: [0.98, 0.96, 0.90], 3: [0.82, 0.08, 0.06], 4: [0.55, 0.85, 0.22] };
const POUR_DUR = 1.75;
function sstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// Full meal = 50,000 * 6 = 300,000 Naiwa coins (2 bills per dish, 6 bills total, max 7 bills)
const BILL_UNIT = 50000;
const DISH_PRICES = {
  porcelain: { name: '瓷盘嘎抛饭', price: 100000 },
  steel: { name: '铁盘嘎抛饭', price: 100000 },
  curry: { name: '咖喱鱼蛋丸', price: 100000 }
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
  const clearedFlags = { porcelain: false, steel: false, curry: false };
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

  function areAllCleared() {
    return getPlateRatio(0) <= 0.001 && getPlateRatio(1) <= 0.001 && getCurryRatio() <= 0.001;
  }

  function hasAnyEaten() {
    return getPlateRatio(0) < 0.999 || getPlateRatio(1) < 0.999 || getCurryRatio() < 0.999;
  }

  function getMealSummary() {
    const r0 = getPlateRatio(0);
    const r1 = getPlateRatio(1);
    const rc = getCurryRatio();
    const items = [];
    const specs = [
      { key: 'porcelain', ratio: r0 },
      { key: 'steel', ratio: r1 },
      { key: 'curry', ratio: rc }
    ];
    const anyEaten = hasAnyEaten();
    for (let i = 0; i < specs.length; i++) {
      const s = specs[i];
      const info = DISH_PRICES[s.key];
      const eatenPct = Math.round((1 - s.ratio) * 100);
      const cleared = s.ratio <= 0.001;
      const touched = eatenPct > 0;
      items.push({
        key: s.key,
        name: info.name,
        price: info.price,
        eatenPct,
        cleared,
        touched
      });
    }
    const total = anyEaten ? (BILL_UNIT * 6) : 0;
    const billCount = anyEaten ? 6 : 0;
    return {
      items,
      total,
      billUnit: BILL_UNIT,
      billCount,
      allCleared: areAllCleared(),
      hasAnyEaten: anyEaten
    };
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
      curry: getCurryRatio(),
      allCleared: areAllCleared()
    });
  }

  function hitTestZone(g) {
    const bw = ((anchors.boxSize && anchors.boxSize[0]) || 0.2) * 0.5 + 0.03;
    const bd = ((anchors.boxSize && anchors.boxSize[2]) || 0.158) * 0.5 + 0.03;
    if (Math.abs(g.x - anchors.curryBox.x) <= bw && Math.abs(g.z - anchors.curryBox.z) <= bd) {
      const ballIdx = findNearestBall(g);
      if (ballIdx >= 0) {
        return { zone: 'curry', plateKey: 'curry', foodType: 'curry', ballIdx, height: 0.044 };
      }
      return null;
    }

    const rP = anchors.plateRadius || 0.13;
    const dx0 = g.x - anchors.platePorcelain.x;
    const dz0 = g.z - anchors.platePorcelain.z;
    const rP2 = rP * (dz0 > 0.03 ? 0.97 : 1.06);
    if (dx0 * dx0 + dz0 * dz0 <= rP2 * rP2) {
      return classifyPlateFood(0, dx0, dz0, g);
    }

    const sx = (anchors.steelAxes && anchors.steelAxes[0]) || 0.149;
    const sz = (anchors.steelAxes && anchors.steelAxes[1]) || 0.113;
    const dzs = g.z - anchors.plateSteel.z;
    const k1 = dzs > 0.03 ? 0.97 : 1.06;
    const dx1 = (g.x - anchors.plateSteel.x) / (sx * k1);
    const dz1 = dzs / (sz * k1);
    if (dx1 * dx1 + dz1 * dz1 <= 1.0) {
      return classifyPlateFood(1, g.x - anchors.plateSteel.x, dzs, g);
    }

    return null;
  }

  function classifyPlateFood(plateIdx, lx, lz, g) {
    const p = plates[plateIdx];
    const plateKey = plateIdx === 0 ? 'porcelain' : 'steel';
    const z = anchors.dishZones && anchors.dishZones[plateIdx];
    const yolkCenter = plateIdx === 0 ? anchors.yolk0 : anchors.yolk1;
    const base = z ? z.floorY : 0.025;
    const mk = (foodType, extra) => {
      const o = { zone: plateKey, plateKey, plateIdx, foodType, height: base + 0.024 };
      if (extra) for (const k in extra) o[k] = extra[k];
      return o;
    };

    const ydx = g.x - yolkCenter.x;
    const ydz = g.z - yolkCenter.z;
    if (p.egg > 0 && ydx * ydx + ydz * ydz <= 0.038 * 0.038) {
      return mk('egg', { yolkPoked: p.yolkPoked, height: base + 0.038 });
    }

    if (z) {
      for (let c = 0; c < 3; c++) {
        if (p.cucumber[c] > 0.5) {
          const cc = z.cucumbers[c];
          if (Math.hypot(lx - cc[0], lz - cc[1]) < 0.036) return mk('cucumber', { cucIdx: c });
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
    if (p.egg > 0) return mk('egg', { yolkPoked: p.yolkPoked });
    for (let c = 0; c < 3; c++) {
      if (p.cucumber[c] > 0.5) return mk('cucumber', { cucIdx: c });
    }
    return null;
  }

  function findNearestBall(g) {
    let best = -1;
    let bestD = 0.068;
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
      if (idx < 0 || curryBalls[idx] < 0.5) return false;
      curryBalls[idx] = 0;
    } else {
      const p = plates[hit.plateIdx];
      if (hit.foodType === 'rice' && p.rice > 0) p.rice--;
      else if (hit.foodType === 'meat' && p.meat > 0) p.meat--;
      else if (hit.foodType === 'egg' && p.egg > 0) {
        if (!p.yolkPoked) pokeYolk(hit.plateIdx);
        p.egg--;
      } else if (hit.foodType === 'cucumber') {
        const ci = hit.cucIdx !== undefined ? hit.cucIdx : p.cucumber.indexOf(1);
        if (ci >= 0) p.cucumber[ci] = 0;
      } else {
        return false;
      }
    }
    setSpoonFoodVisual(hit.foodType);
    syncUniforms();
    return true;
  }

  function setSpoonFoodVisual(foodType) {
    if (!foodType) {
      meshes.spoonFood.visible = false;
      meshes.spoonFood.scale.set(1, 1, 1);
      return;
    }
    meshes.spoonFood.visible = true;
    if (foodType === 'curry') {
      meshes.spoonFood.scale.set(1.5, 1.75, 1.5);
    } else {
      meshes.spoonFood.scale.set(1, 1, 1);
    }
    setRawHex(materials.spoonFood.uniforms.uColor.value, FOOD_TINT[foodType] || FOOD_TINT.rice);
  }

  function checkNewlyCleared() {
    if (!clearedFlags.porcelain && getPlateRatio(0) <= 0.001) {
      clearedFlags.porcelain = true;
      return 'porcelain';
    }
    if (!clearedFlags.steel && getPlateRatio(1) <= 0.001) {
      clearedFlags.steel = true;
      return 'steel';
    }
    if (!clearedFlags.curry && getCurryRatio() <= 0.001) {
      clearedFlags.curry = true;
      return 'curry';
    }
    return null;
  }

  function refillPlate(plateKey) {
    if (plateKey === 'porcelain') {
      plates[0] = makePlateState();
      clearedFlags.porcelain = false;
    } else if (plateKey === 'steel') {
      plates[1] = makePlateState();
      clearedFlags.steel = false;
    } else if (plateKey === 'curry') {
      for (let i = 0; i < 6; i++) curryBalls[i] = 1;
      clearedFlags.curry = false;
    }
    syncUniforms();
  }

  function refillAll() {
    plates[0] = makePlateState();
    plates[1] = makePlateState();
    for (let i = 0; i < 6; i++) curryBalls[i] = 1;
    clearedFlags.porcelain = false;
    clearedFlags.steel = false;
    clearedFlags.curry = false;
    syncUniforms();
  }

  function hitTestProp(g) {
    const pivots = anchors.propPivots || [anchors.propStand];
    for (let i = 0; i < pivots.length; i++) {
      if (i === 1) continue; // Static bill is hidden
      const p = pivots[i];
      const r = i === 0 ? 0.095 : 0.068;
      if (Math.hypot(g.x - p.x, g.z - p.z) < r) return i;
    }
    return -1;
  }

  function triggerPropBounce(propIdx) {
    if (propIdx < 0 || propIdx >= 5) return;
    propVel[propIdx] = 7.2;
    bus.emit('prop:tap', { propIdx });
  }

  let pour = null;

  function startPour(propIdx, target) {
    if (pour || !POUR_H[propIdx]) return false;
    const pivot = (anchors.propPivots && anchors.propPivots[propIdx]);
    if (!pivot) return false;
    let dx = target.x - pivot.x;
    let dz = target.z - pivot.z;
    const len = Math.hypot(dx, dz) || 1;
    pour = { idx: propIdx, t: 0, ts: performance.now(), lastT: 0, pivot, tx: dx, tz: dz, dx: dx / len, dz: dz / len, emit: 0, H: POUR_H[propIdx] };
    return true;
  }

  function updatePour(dt) {
    const u = materials.props.uniforms;
    if (!pour) {
      if (u.uPourIdx.value !== -1.0) u.uPourIdx.value = -1.0;
      return;
    }
    const prevT = pour.t;
    pour.t = Math.min((performance.now() - pour.ts) * 0.001, POUR_DUR + 0.01);
    const pdt = Math.max(0, pour.t - prevT);
    const ph = pour.t / POUR_DUR;
    if (ph >= 1.0) {
      pour = null;
      u.uPourIdx.value = -1.0;
      return;
    }
    const lift = sstep(0.0, 0.28, ph);
    const tiltIn = sstep(0.22, 0.50, ph);
    const back = 1.0 - sstep(0.80, 1.0, ph);
    const k = lift * back;
    let tilt = tiltIn * back * 0.96;
    if (ph > 0.5 && ph < 0.8) tilt += Math.sin(pour.t * 42) * 0.035;
    const sT = Math.sin(tilt);
    const cT = Math.cos(tilt);
    const offX = (pour.tx - pour.dx * pour.H * sT) * k;
    const offZ = (pour.tz - pour.dz * pour.H * sT) * k;
    const offY = Math.max(0.0, 0.17 - pour.H * cT) * k;
    u.uPourIdx.value = pour.idx;
    u.uPourPivot.value.copy(pour.pivot);
    u.uPourOffset.value.set(offX, offY, offZ);
    u.uPourDir.value.set(pour.dx, pour.dz);
    u.uPourTilt.value = tilt;

    if (ph > 0.5 && ph < 0.80) {
      pour.emit += pdt * 46;
      const n = Math.floor(pour.emit);
      if (n > 0) {
        pour.emit -= n;
        bus.emit('pour:drip', {
          color: POUR_COLOR[pour.idx],
          n,
          pos: {
            x: pour.pivot.x + offX + pour.dx * pour.H * sT * 0.97,
            y: pour.pivot.y + offY + pour.H * cT * 0.97,
            z: pour.pivot.z + offZ + pour.dz * pour.H * sT * 0.97
          }
        });
      }
    }
  }

  function update(dt) {
    updatePour(dt);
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
    checkNewlyCleared,
    areAllCleared,
    hasAnyEaten,
    getMealSummary,
    refillPlate,
    refillAll,
    triggerPropBounce,
    startPour,
    isPouring() { return Boolean(pour); },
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
