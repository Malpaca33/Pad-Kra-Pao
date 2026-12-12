import {
  Scene,
  Mesh,
  Group,
  BoxGeometry,
  PlaneGeometry,
  CircleGeometry,
  Vector3,
  BufferGeometry,
  BufferAttribute
} from 'three';
import { loadTexture } from './decodeAssets.js';
import {
  createSteelMaterial,
  createCeramicMaterial,
  createFoodMaterial,
  createYolkGlossMaterial,
  createCurryBallsMaterial,
  createFrogBodyMaterial,
  createFrogEyesMouthMaterial,
  createTablePropsMaterial,
  createShadowMaterial,
  createBgMaterial
} from './materials.js';

function ensureAttr(geo, name, defaultVal) {
  if (geo && !geo.getAttribute(name)) {
    const pos = geo.getAttribute('position');
    const count = pos ? pos.count : 0;
    const arr = new Float32Array(count);
    arr.fill(defaultVal || 0);
    geo.setAttribute(name, new BufferAttribute(arr, 1));
  }
}

function ensureColorAttr(geo) {
  if (geo && !geo.getAttribute('color')) {
    const pos = geo.getAttribute('position');
    const count = pos ? pos.count : 0;
    const arr = new Float32Array(count * 4);
    geo.setAttribute('color', new BufferAttribute(arr, 4));
  }
}

function splitPortionSeams(geo) {
  if (!geo) return geo;
  const idxAttr = geo.getIndex();
  const posAttr = geo.getAttribute('position');
  const nrmAttr = geo.getAttribute('normal');
  const uvAttr = geo.getAttribute('uv');
  const porAttr = geo.getAttribute('aPortion');
  if (!idxAttr || !posAttr || !nrmAttr || !uvAttr || !porAttr) return geo;

  const idx = idxAttr.array;
  const pos = posAttr.array;
  const nrm = nrmAttr.array;
  const uv = uvAttr.array;
  const por = porAttr.array;

  const map = new Map();
  const newPos = [];
  const newNrm = [];
  const newUv = [];
  const newPor = [];
  const newIdx = [];

  function getOrAdd(vIdx, pVal) {
    const key = vIdx * 512 + pVal;
    let out = map.get(key);
    if (out === undefined) {
      out = newPor.length;
      map.set(key, out);
      const i3 = vIdx * 3;
      const i2 = vIdx * 2;
      newPos.push(pos[i3], pos[i3 + 1], pos[i3 + 2]);
      newNrm.push(nrm[i3], nrm[i3 + 1], nrm[i3 + 2]);
      newUv.push(uv[i2], uv[i2 + 1]);
      newPor.push(pVal);
    }
    return out;
  }

  for (let i = 0; i < idx.length; i += 3) {
    const i0 = idx[i];
    const i1 = idx[i + 1];
    const i2 = idx[i + 2];
    const p0 = Math.round(por[i0]);
    const p1 = Math.round(por[i1]);
    const p2 = Math.round(por[i2]);
    let chosen = p0;
    if (p0 !== p1 || p1 !== p2) {
      if (p1 === p2) chosen = p1;
      else if (p0 === p2) chosen = p0;
      else if (p0 === p1) chosen = p0;
      else chosen = Math.min(p0, p1, p2);
    }
    newIdx.push(
      getOrAdd(i0, chosen),
      getOrAdd(i1, chosen),
      getOrAdd(i2, chosen)
    );
  }

  const clean = new BufferGeometry();
  clean.setAttribute('position', new BufferAttribute(new Float32Array(newPos), 3));
  clean.setAttribute('normal', new BufferAttribute(new Float32Array(newNrm), 3));
  clean.setAttribute('uv', new BufferAttribute(new Float32Array(newUv), 2));
  clean.setAttribute('aPortion', new BufferAttribute(new Float32Array(newPor), 1));
  const IndexArr = newPor.length > 65535 ? Uint32Array : Uint16Array;
  clean.setIndex(new BufferAttribute(new IndexArr(newIdx), 1));
  clean.computeBoundingBox();
  clean.computeBoundingSphere();
  return clean;
}

/**
 * Create a curved 3D Naiwa banknote geometry mapped to billFront [0, 512, 256, 118]
 * inside atlas_props.webp (1024x1024, OpenGL bottom-up UV).
 */
function createBanknoteGeometry() {
  const geo = new PlaneGeometry(0.118, 0.055, 8, 2);
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / 0.059; // -1..1
    const arch = Math.cos(nx * 1.45) * 0.0045 - 0.0012 * Math.sin(nx * 3.0);
    pos.setZ(i, arch + Math.abs(y) * 0.04);

    const u = 0.003 + uv.getX(i) * (0.247 - 0.003);
    const v = 0.386 + uv.getY(i) * (0.497 - 0.386);
    uv.setXY(i, u, v);
  }
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function v3(arr, fallback) {
  if (arr && arr.length >= 3) return new Vector3(arr[0], arr[1], arr[2]);
  return new Vector3(fallback[0], fallback[1], fallback[2]);
}

export function createSceneRig(decoded, quality) {
  const scene = new Scene();
  const m = decoded.meshes;
  const ma = (decoded.meta && decoded.meta.anchors) ? decoded.meta.anchors : {};

  const frogPos = v3(ma.frog && ma.frog.pos, [0.0536, 0, -0.2024]);
  const frogYaw = (ma.frog && typeof ma.frog.yaw === 'number') ? ma.frog.yaw : -0.4668;
  const mouthWorld = v3(ma.mouthWorld, [0.0389, 0.252, -0.159]);

  const plateRadius = (ma.platePorcelain && ma.platePorcelain.radius) || 0.13;
  const steelAxes = (ma.plateSteel && ma.plateSteel.semiAxes) || [0.149, 0.113];
  const boxSize = (ma.curryBox && ma.curryBox.size) || [0.2, 0.055, 0.158];
  const platePorcPos = v3(ma.platePorcelain && ma.platePorcelain.pos, [-0.1803, 0, 0.0906]);
  const platePorcYaw = (ma.platePorcelain && ma.platePorcelain.yaw) || 0;
  const platePorcFloorY = (ma.platePorcelain && ma.platePorcelain.floorY) || 0.030;
  const plateSteelPos = v3(ma.plateSteel && ma.plateSteel.pos, [0.1603, 0, 0.1431]);
  const plateSteelYaw = (ma.plateSteel && ma.plateSteel.yaw) || 0;
  const plateSteelFloorY = (ma.plateSteel && ma.plateSteel.floorY) || 0.019;
  const curryBoxPos = v3(ma.curryBox && ma.curryBox.pos, [-0.03, 0, 0.4536]);
  const curryBoxYaw = (ma.curryBox && typeof ma.curryBox.yaw === 'number') ? ma.curryBox.yaw : -0.05;

  const spoonRestPos = v3(ma.spoonRest && ma.spoonRest.pos, [0.1716, 0, 0.6284]);
  const spoonRestYaw = (ma.spoonRest && typeof ma.spoonRest.yaw === 'number') ? ma.spoonRest.yaw : -0.6435;
  const bowlLocal = v3(ma.spoonRest && ma.spoonRest.bowlLocal, [-0.0606, 0.0197, 0.003]);

  const cY = Math.cos(spoonRestYaw);
  const sY = Math.sin(spoonRestYaw);
  const bowlRestWorld = new Vector3(
    spoonRestPos.x + bowlLocal.x * cY + bowlLocal.z * sY,
    spoonRestPos.y + bowlLocal.y + 0.004,
    spoonRestPos.z - bowlLocal.x * sY + bowlLocal.z * cY
  );

  const yolk0 = v3(ma.yolkCenters && ma.yolkCenters[0], [-0.1997, 0.0637, 0.0879]);
  const yolk1 = v3(ma.yolkCenters && ma.yolkCenters[1], [0.1079, 0.0737, 0.1359]);

  const propsMeta = ma.props || {};
  const propStand = v3(propsMeta['1'] && propsMeta['1'].pivot, [0.268, 0, -0.245]);
  const propBill = v3(propsMeta['2'] && propsMeta['2'].pivot, [0.226, 0, -0.060]);
  const propCarnation = v3(propsMeta['3'] && propsMeta['3'].pivot, [-0.279, 0, -0.144]);
  const propChili = v3(propsMeta['4'] && propsMeta['4'].pivot, [-0.209, 0, -0.204]);
  const propLime = v3(propsMeta['5'] && propsMeta['5'].pivot, [-0.140, 0, -0.273]);

  const curryBallsPos = (ma.curryBalls && ma.curryBalls.length === 6)
    ? ma.curryBalls.map((b) => new Vector3(b[0], b[1], b[2]))
    : [
      new Vector3(-0.088, 0.032, 0.423),
      new Vector3(-0.032, 0.032, 0.418),
      new Vector3(0.026, 0.032, 0.429),
      new Vector3(-0.088, 0.032, 0.481),
      new Vector3(-0.029, 0.032, 0.484),
      new Vector3(0.024, 0.032, 0.490)
    ];

  const anchors = {
    frogPos,
    frogYaw,
    mouth: mouthWorld,
    platePorcelain: platePorcPos,
    platePorcFloorY,
    plateSteel: plateSteelPos,
    plateSteelFloorY,
    curryBox: curryBoxPos,
    yolk0,
    yolk1,
    spoonRest: bowlRestWorld,
    spoonRestYaw,
    curryBalls: curryBallsPos,
    dishZones: ma.dishZones || null,
    plateRadius,
    steelAxes,
    boxSize,
    propPivots: [propStand, propBill, propCarnation, propChili, propLime],
    propStand,
    propBill
  };

  const texFood = loadTexture('./assets/atlas_food.webp', true);
  const texProps = loadTexture('./assets/atlas_props.webp', true);
  const texBg = loadTexture('./assets/bg.webp', true);

  const lowQ = quality === 'low';

  // 1. Compact Thai diner stainless steel table with original fish-scale swirl texture
  const matTable = createSteelMaterial({ radial: false, lowQuality: lowQ });
  const tableGeo = new BoxGeometry(0.96, 0.04, 1.18, 1, 1, 1);
  tableGeo.translate(0, -0.02, 0.14);
  const meshTable = new Mesh(tableGeo, matTable);
  meshTable.frustumCulled = false;
  scene.add(meshTable);

  // 2. Porcelain Plate + solid inner cream bottom (prevents hollow hole when food is eaten)
  const matPorcelain = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 52, specStrength: 0.24 });
  const meshPorcelain = new Mesh(m.plate_porcelain || new BufferGeometry(), matPorcelain);
  meshPorcelain.position.copy(platePorcPos);
  meshPorcelain.rotation.y = platePorcYaw;
  meshPorcelain.frustumCulled = false;
  scene.add(meshPorcelain);

  const matPorcFloor = createCeramicMaterial({ color: 0xf1e7d4, shininess: 46, specStrength: 0.20 });
  const geoPorcFloor = new CircleGeometry(plateRadius * 0.78, 32);
  geoPorcFloor.rotateX(-Math.PI / 2);
  const meshPorcFloor = new Mesh(geoPorcFloor, matPorcFloor);
  meshPorcFloor.position.set(0, platePorcFloorY - 0.0025, 0);
  meshPorcFloor.frustumCulled = false;
  meshPorcelain.add(meshPorcFloor);

  // 3. Steel Oval Plate + solid brushed-steel inner bottom
  const matSteelPlate = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 58, specStrength: 0.28 });
  matSteelPlate.uniforms.uLowQuality = { value: 0 };
  const meshSteelPlate = new Mesh(m.plate_steel || new BufferGeometry(), matSteelPlate);
  meshSteelPlate.position.copy(plateSteelPos);
  meshSteelPlate.rotation.y = plateSteelYaw;
  meshSteelPlate.frustumCulled = false;
  scene.add(meshSteelPlate);

  const matSteelFloor = createSteelMaterial({ radial: true, lowQuality: lowQ });
  const geoSteelFloor = new CircleGeometry(1.0, 32);
  geoSteelFloor.rotateX(-Math.PI / 2);
  const meshSteelFloor = new Mesh(geoSteelFloor, matSteelFloor);
  meshSteelFloor.scale.set(steelAxes[0] * 0.84, 1, steelAxes[1] * 0.84);
  meshSteelFloor.position.set(0, plateSteelFloorY - 0.0025, 0);
  meshSteelFloor.frustumCulled = false;
  meshSteelPlate.add(meshSteelFloor);

  // 4. Curry Box
  const matBox = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 18, specStrength: 0.14 });
  const meshBox = new Mesh(m.curry_box || new BufferGeometry(), matBox);
  meshBox.position.copy(curryBoxPos);
  meshBox.rotation.y = curryBoxYaw;
  meshBox.frustumCulled = false;
  scene.add(meshBox);

  // 5. Food Batch
  let foodGeo = m.food_batch || new BufferGeometry();
  if (m.food_batch) {
    ensureAttr(foodGeo, 'aPortion', 10);
    foodGeo = splitPortionSeams(foodGeo);
  }
  const matFood = createFoodMaterial({ map: texFood });
  matFood.uniforms.uYolkCenter0.value.copy(yolk0);
  matFood.uniforms.uYolkCenter1.value.copy(yolk1);
  matFood.uniforms.uFloorY.value.set(platePorcFloorY, plateSteelFloorY);
  const meshFood = new Mesh(foodGeo, matFood);
  meshFood.frustumCulled = false;
  scene.add(meshFood);

  // 6. Yolk & Curry Gloss
  if (m.yolk_curry_gloss) ensureAttr(m.yolk_curry_gloss, 'aPortion', 60);
  const matYolk = createYolkGlossMaterial({ map: texFood });
  matYolk.uniforms.uYolkCenter0.value.copy(yolk0);
  matYolk.uniforms.uYolkCenter1.value.copy(yolk1);
  const meshYolk = new Mesh(m.yolk_curry_gloss || new BufferGeometry(), matYolk);
  meshYolk.frustumCulled = false;
  scene.add(meshYolk);

  // 7. Curry Balls (scaled 2x plump jumbo fishballs nestled cleanly inside curry box)
  if (m.curry_balls) {
    ensureAttr(m.curry_balls, 'aBallId', 0);
    const bPos = m.curry_balls.getAttribute('position');
    const bId = m.curry_balls.getAttribute('aBallId');
    if (bPos && bId) {
      const sums = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
      for (let i = 0; i < bPos.count; i++) {
        const k = Math.max(0, Math.min(5, Math.round(bId.getX(i))));
        sums[k][0] += bPos.getX(i);
        sums[k][1] += bPos.getY(i);
        sums[k][2] += bPos.getZ(i);
        sums[k][3] += 1;
      }
      const oldC = [];
      const newC = [];
      const cosB = Math.cos(curryBoxYaw);
      const sinB = Math.sin(curryBoxYaw);
      for (let k = 0; k < 6; k++) {
        const cnt = Math.max(1, sums[k][3]);
        const cx = sums[k][0] / cnt;
        const cy = sums[k][1] / cnt;
        const cz = sums[k][2] / cnt;
        oldC.push([cx, cy, cz]);

        // Pull outer centers slightly inward in box-local frame so 2x balls never clip sloped walls
        const wx = cx - curryBoxPos.x;
        const wz = cz - curryBoxPos.z;
        const lx = (wx * cosB - wz * sinB) * 0.84;
        const lz = (wx * sinB + wz * cosB) * 0.88;
        const nx = curryBoxPos.x + lx * cosB + lz * sinB;
        const ny = 0.041;
        const nz = curryBoxPos.z - lx * sinB + lz * cosB;
        newC.push([nx, ny, nz]);
        if (curryBallsPos[k]) {
          curryBallsPos[k].set(nx, ny, nz);
        }
      }
      const BALL_SCALE = 2.0;
      for (let i = 0; i < bPos.count; i++) {
        const k = Math.max(0, Math.min(5, Math.round(bId.getX(i))));
        const oc = oldC[k];
        const nc = newC[k];
        bPos.setXYZ(
          i,
          nc[0] + (bPos.getX(i) - oc[0]) * BALL_SCALE,
          nc[1] + (bPos.getY(i) - oc[1]) * BALL_SCALE,
          nc[2] + (bPos.getZ(i) - oc[2]) * BALL_SCALE
        );
      }
      bPos.needsUpdate = true;
      m.curry_balls.computeBoundingBox();
      m.curry_balls.computeBoundingSphere();
    }
  }
  const matBalls = createCurryBallsMaterial({ map: texFood });
  const meshBalls = new Mesh(m.curry_balls || new BufferGeometry(), matBalls);
  meshBalls.frustumCulled = false;
  scene.add(meshBalls);

  // 8. Frog Body (new 10k-face retopo with denoised belly shader)
  if (m.frog_body) ensureColorAttr(m.frog_body);
  const matFrogBody = createFrogBodyMaterial({ map: texFood });
  const meshFrogBody = new Mesh(m.frog_body || new BufferGeometry(), matFrogBody);
  meshFrogBody.position.copy(frogPos);
  meshFrogBody.rotation.y = frogYaw;
  meshFrogBody.frustumCulled = false;
  scene.add(meshFrogBody);

  // 9. Frog Eyes & Mouth
  if (m.frog_eyes_mouth) ensureColorAttr(m.frog_eyes_mouth);
  const matFrogEyes = createFrogEyesMouthMaterial(matFrogBody.uniforms);
  const meshFrogEyes = new Mesh(m.frog_eyes_mouth || new BufferGeometry(), matFrogEyes);
  meshFrogEyes.position.copy(frogPos);
  meshFrogEyes.rotation.y = frogYaw;
  meshFrogEyes.frustumCulled = false;
  scene.add(meshFrogEyes);

  // 10. Spoon
  const spoonGroup = new Group();
  spoonGroup.position.copy(bowlRestWorld);
  spoonGroup.rotation.y = spoonRestYaw;
  const matSpoon = createCeramicMaterial({ map: texProps, color: 0xffffff, shininess: 48, specStrength: 0.22 });
  const meshSpoon = new Mesh(m.spoon || new BufferGeometry(), matSpoon);
  meshSpoon.position.set(-bowlLocal.x, -bowlLocal.y, -bowlLocal.z);
  meshSpoon.frustumCulled = false;
  spoonGroup.add(meshSpoon);

  // 11. Spoon Food
  const matSpoonFood = createCeramicMaterial({ map: texProps, color: 0xffffff, shininess: 22, specStrength: 0.16 });
  const meshSpoonFood = new Mesh(m.spoon_food || new BufferGeometry(), matSpoonFood);
  meshSpoonFood.visible = false;
  meshSpoonFood.frustumCulled = false;
  meshSpoon.add(meshSpoonFood);
  scene.add(spoonGroup);

  // 12. Table Props Batched
  if (m.table_props) ensureAttr(m.table_props, 'aPropId', 1);
  const matProps = createTablePropsMaterial({ map: texProps });
  const meshProps = new Mesh(m.table_props || new BufferGeometry(), matProps);
  meshProps.frustumCulled = false;
  scene.add(meshProps);

  // 13. 3D Physical Naiwa Banknote Pool (0..6 for lying-Naiwa spit bills, 8..13 for 6-bill table checkout slap)
  const billGeo = createBanknoteGeometry();
  const matBill = createCeramicMaterial({ map: texProps, color: 0xffffff, shininess: 14, specStrength: 0.12 });
  const billPool = [];
  for (let i = 0; i < 16; i++) {
    const bm = new Mesh(billGeo, matBill);
    bm.visible = false;
    bm.frustumCulled = false;
    scene.add(bm);
    billPool.push(bm);
  }

  // 14. Contact Shadows
  const matShadows = createShadowMaterial({ map: texProps });
  const meshShadows = new Mesh(m.contact_shadows || new BufferGeometry(), matShadows);
  meshShadows.position.y = 0.0015;
  meshShadows.frustumCulled = false;
  scene.add(meshShadows);

  // 15. Street-diner warm backdrop
  const matBg = createBgMaterial({ map: texBg });
  const meshBg = new Mesh(new PlaneGeometry(3.6, 1.35, 1, 1), matBg);
  meshBg.position.set(0, 0.42, -0.78);
  meshBg.frustumCulled = false;
  scene.add(meshBg);

  function setLowQuality(isLow) {
    const val = isLow ? 1.0 : 0.0;
    matTable.uniforms.uLowQuality.value = val;
    matSteelPlate.uniforms.uLowQuality.value = val;
    matSteelFloor.uniforms.uLowQuality.value = val;
  }

  function setPlateOffset(plateKey, vec) {
    if (plateKey === 'porcelain') {
      matPorcelain.uniforms.uOffset.value.copy(vec);
      matPorcFloor.uniforms.uOffset.value.copy(vec);
      matFood.uniforms.uPlateOffset0.value.copy(vec);
      matYolk.uniforms.uPlateOffset0.value.copy(vec);
    } else if (plateKey === 'steel') {
      matSteelPlate.uniforms.uOffset.value.copy(vec);
      matSteelFloor.uniforms.uOffset.value.copy(vec);
      matFood.uniforms.uPlateOffset1.value.copy(vec);
      matYolk.uniforms.uPlateOffset1.value.copy(vec);
    } else if (plateKey === 'curry') {
      matBox.uniforms.uOffset.value.copy(vec);
      matYolk.uniforms.uBoxOffset.value.copy(vec);
      matBalls.uniforms.uBoxOffset.value.copy(vec);
    }
  }

  return {
    scene,
    anchors,
    billPool,
    meshes: {
      table: meshTable,
      platePorcelain: meshPorcelain,
      plateSteel: meshSteelPlate,
      curryBox: meshBox,
      foodBatch: meshFood,
      yolkGloss: meshYolk,
      curryBalls: meshBalls,
      frogBody: meshFrogBody,
      frogEyes: meshFrogEyes,
      spoon: spoonGroup,
      spoonFood: meshSpoonFood,
      tableProps: meshProps,
      shadows: meshShadows,
      bg: meshBg
    },
    materials: {
      table: matTable,
      porcelain: matPorcelain,
      steelPlate: matSteelPlate,
      box: matBox,
      food: matFood,
      yolk: matYolk,
      balls: matBalls,
      frogBody: matFrogBody,
      frogEyes: matFrogEyes,
      spoon: matSpoon,
      spoonFood: matSpoonFood,
      props: matProps
    },
    setLowQuality,
    setPlateOffset
  };
}
