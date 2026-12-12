import {
  Scene,
  Mesh,
  Group,
  PlaneGeometry,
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

function ensureFallbackPlane(w, h) {
  const g = new PlaneGeometry(w, h, 1, 1);
  g.rotateX(-Math.PI * 0.5);
  return g;
}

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

function v3(arr, fallback) {
  if (arr && arr.length >= 3) return new Vector3(arr[0], arr[1], arr[2]);
  return new Vector3(fallback[0], fallback[1], fallback[2]);
}

export function createSceneRig(decoded, quality) {
  const scene = new Scene();
  const m = decoded.meshes;
  const ma = (decoded.meta && decoded.meta.anchors) ? decoded.meta.anchors : {};

  const frogPos = v3(ma.frog && ma.frog.pos, [0.0393, 0, -0.0825]);
  const frogYaw = (ma.frog && typeof ma.frog.yaw === 'number') ? ma.frog.yaw : -0.4668;
  const mouthWorld = v3(ma.mouthWorld, [0.0311, 0.2763, -0.0691]);

  const plateRadius = (ma.platePorcelain && ma.platePorcelain.radius) || 0.13;
  const steelAxes = (ma.plateSteel && ma.plateSteel.semiAxes) || [0.15, 0.105];
  const boxSize = (ma.curryBox && ma.curryBox.size) || [0.2, 0.05, 0.14];
  const platePorcPos = v3(ma.platePorcelain && ma.platePorcelain.pos, [-0.1106, 0, 0.0759]);
  const platePorcYaw = (ma.platePorcelain && ma.platePorcelain.yaw) || 0;
  const plateSteelPos = v3(ma.plateSteel && ma.plateSteel.pos, [0.12, 0, 0.1199]);
  const plateSteelYaw = (ma.plateSteel && ma.plateSteel.yaw) || 0;
  const curryBoxPos = v3(ma.curryBox && ma.curryBox.pos, [-0.0253, 0, 0.3615]);
  const curryBoxYaw = (ma.curryBox && typeof ma.curryBox.yaw === 'number') ? ma.curryBox.yaw : -0.05;

  const spoonRestPos = v3(ma.spoonRest && ma.spoonRest.pos, [0.1443, 0, 0.5153]);
  const spoonRestYaw = (ma.spoonRest && typeof ma.spoonRest.yaw === 'number') ? ma.spoonRest.yaw : -0.6435;
  const bowlLocal = v3(ma.spoonRest && ma.spoonRest.bowlLocal, [-0.04875, 0.0085, 0]);
  const foodLocal = v3(ma.spoonRest && ma.spoonRest.foodLocal, [-0.0502, 0.007, 0]);

  // Compute spoon bowl world rest position so spoonGroup.position === bowl world center
  const cY = Math.cos(spoonRestYaw);
  const sY = Math.sin(spoonRestYaw);
  const bowlRestWorld = new Vector3(
    spoonRestPos.x + bowlLocal.x * cY + bowlLocal.z * sY,
    spoonRestPos.y + bowlLocal.y,
    spoonRestPos.z - bowlLocal.x * sY + bowlLocal.z * cY
  );

  const yolk0 = v3(ma.yolkCenters && ma.yolkCenters[0], [-0.1271, 0.0595, 0.0669]);
  const yolk1 = v3(ma.yolkCenters && ma.yolkCenters[1], [0.0525, 0.0543, 0.1109]);

  const propsMeta = ma.props || {};
  const propStand = v3(propsMeta['1'] && propsMeta['1'].pivot, [0.2125, 0, -0.1540]);
  const propBill = v3(propsMeta['2'] && propsMeta['2'].pivot, [0.1891, 0, -0.0472]);
  const propCarnation = v3(propsMeta['3'] && propsMeta['3'].pivot, [-0.2450, 0, -0.1540]);
  const propChili = v3(propsMeta['4'] && propsMeta['4'].pivot, [-0.1875, 0, -0.1830]);
  const propLime = v3(propsMeta['5'] && propsMeta['5'].pivot, [-0.1218, 0, -0.1762]);

  const curryBallsPos = (ma.curryBalls && ma.curryBalls.length === 6)
    ? ma.curryBalls.map((b) => new Vector3(b[0], b[1], b[2]))
    : [
      new Vector3(-0.073, 0.033, 0.334),
      new Vector3(-0.028, 0.033, 0.332),
      new Vector3(0.024, 0.033, 0.337),
      new Vector3(-0.075, 0.033, 0.384),
      new Vector3(-0.021, 0.033, 0.390),
      new Vector3(0.025, 0.033, 0.392)
    ];

  const anchors = {
    frogPos,
    frogYaw,
    mouth: mouthWorld,
    platePorcelain: platePorcPos,
    plateSteel: plateSteelPos,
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

  // Load packed WebP textures using plain Image() (0 fetch / XHR)
  const texFood = loadTexture('./assets/atlas_food.webp', true);
  const texProps = loadTexture('./assets/atlas_props.webp', true);
  const texBg = loadTexture('./assets/bg.webp', true);

  const lowQ = quality === 'low';

  // 1. Table (WORLD space, 1 DC)
  const matTable = createSteelMaterial({ radial: false, lowQuality: lowQ });
  const meshTable = new Mesh(m.table || ensureFallbackPlane(1.8, 2.2), matTable);
  meshTable.frustumCulled = false;
  scene.add(meshTable);

  // 2. Porcelain Plate (LOCAL space -> place at anchor, 1 DC)
  const matPorcelain = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 60 });
  const meshPorcelain = new Mesh(m.plate_porcelain || new BufferGeometry(), matPorcelain);
  meshPorcelain.position.copy(platePorcPos);
  meshPorcelain.rotation.y = platePorcYaw;
  meshPorcelain.frustumCulled = false;
  scene.add(meshPorcelain);

  // 3. Steel Oval Plate (LOCAL space -> place at anchor, 1 DC)
  const matSteelPlate = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 70 });
  matSteelPlate.uniforms.uLowQuality = { value: 0 };
  const meshSteelPlate = new Mesh(m.plate_steel || new BufferGeometry(), matSteelPlate);
  meshSteelPlate.position.copy(plateSteelPos);
  meshSteelPlate.rotation.y = plateSteelYaw;
  meshSteelPlate.frustumCulled = false;
  scene.add(meshSteelPlate);

  // 4. Curry Box (LOCAL space -> place at anchor, 1 DC)
  const matBox = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 18 });
  const meshBox = new Mesh(m.curry_box || new BufferGeometry(), matBox);
  meshBox.position.copy(curryBoxPos);
  meshBox.rotation.y = curryBoxYaw;
  meshBox.frustumCulled = false;
  scene.add(meshBox);

  // 5. Food Batch (WORLD space, 1 DC)
  if (m.food_batch) ensureAttr(m.food_batch, 'aPortion', 10);
  const matFood = createFoodMaterial({ map: texFood });
  matFood.uniforms.uYolkCenter0.value.copy(yolk0);
  matFood.uniforms.uYolkCenter1.value.copy(yolk1);
  const meshFood = new Mesh(m.food_batch || new BufferGeometry(), matFood);
  meshFood.frustumCulled = false;
  scene.add(meshFood);

  // 6. Yolk & Curry Gloss (WORLD space, 1 DC)
  if (m.yolk_curry_gloss) ensureAttr(m.yolk_curry_gloss, 'aPortion', 60);
  const matYolk = createYolkGlossMaterial({ map: texFood });
  const meshYolk = new Mesh(m.yolk_curry_gloss || new BufferGeometry(), matYolk);
  meshYolk.frustumCulled = false;
  scene.add(meshYolk);

  // 7. Curry Balls (WORLD space, 1 DC)
  if (m.curry_balls) ensureAttr(m.curry_balls, 'aBallId', 0);
  const matBalls = createCurryBallsMaterial({ map: texFood });
  const meshBalls = new Mesh(m.curry_balls || new BufferGeometry(), matBalls);
  meshBalls.frustumCulled = false;
  scene.add(meshBalls);

  // 8. Frog Body (LOCAL space -> place at frog anchor + yaw, albedo in atlas_food, 1 DC)
  if (m.frog_body) ensureColorAttr(m.frog_body);
  const matFrogBody = createFrogBodyMaterial({ map: texFood });
  const meshFrogBody = new Mesh(m.frog_body || new BufferGeometry(), matFrogBody);
  meshFrogBody.position.copy(frogPos);
  meshFrogBody.rotation.y = frogYaw;
  meshFrogBody.frustumCulled = false;
  scene.add(meshFrogBody);

  // 9. Frog Eyes & Mouth (LOCAL space -> same frog anchor + yaw, 1 DC)
  if (m.frog_eyes_mouth) ensureColorAttr(m.frog_eyes_mouth);
  const matFrogEyes = createFrogEyesMouthMaterial(matFrogBody.uniforms);
  const meshFrogEyes = new Mesh(m.frog_eyes_mouth || new BufferGeometry(), matFrogEyes);
  meshFrogEyes.position.copy(frogPos);
  meshFrogEyes.rotation.y = frogYaw;
  meshFrogEyes.frustumCulled = false;
  scene.add(meshFrogEyes);

  // 10. Spoon (LOCAL space inside spoonGroup pivoted at bowl center, 1 DC)
  const spoonGroup = new Group();
  spoonGroup.position.copy(bowlRestWorld);
  spoonGroup.rotation.y = spoonRestYaw;
  const matSpoon = createCeramicMaterial({ map: texProps, color: 0xffffff, shininess: 90 });
  const meshSpoon = new Mesh(m.spoon || new BufferGeometry(), matSpoon);
  meshSpoon.position.set(-bowlLocal.x, -bowlLocal.y, -bowlLocal.z);
  meshSpoon.frustumCulled = false;
  spoonGroup.add(meshSpoon);

  // 11. Spoon Food (already positioned in spoon local space at bowl center, 1 DC)
  const matSpoonFood = createCeramicMaterial({ map: texProps, color: 0xffffff, shininess: 24 });
  const meshSpoonFood = new Mesh(m.spoon_food || new BufferGeometry(), matSpoonFood);
  meshSpoonFood.visible = false;
  meshSpoonFood.frustumCulled = false;
  meshSpoon.add(meshSpoonFood);
  scene.add(spoonGroup);

  // 12. Table Props Batched (WORLD space, 1 DC)
  if (m.table_props) ensureAttr(m.table_props, 'aPropId', 1);
  const matProps = createTablePropsMaterial({ map: texProps });
  const meshProps = new Mesh(m.table_props || new BufferGeometry(), matProps);
  meshProps.frustumCulled = false;
  scene.add(meshProps);

  // 13. Contact Shadows (WORLD space, shadow cell in atlas_props R channel, 1 DC)
  const matShadows = createShadowMaterial({ map: texProps });
  const meshShadows = new Mesh(m.contact_shadows || new BufferGeometry(), matShadows);
  meshShadows.position.y = 0.001;
  meshShadows.frustumCulled = false;
  scene.add(meshShadows);

  // 14. Street-diner upper backdrop (bgPlane spec, 1 DC)
  const bgMeta = ma.bgPlane || { z: -0.8707, y0: 0.0, height: 0.55, halfWidth: 1.4 };
  const matBg = createBgMaterial({ map: texBg });
  const meshBg = new Mesh(new PlaneGeometry(bgMeta.halfWidth * 2, bgMeta.height, 1, 1), matBg);
  meshBg.position.set(0, bgMeta.y0 + bgMeta.height * 0.5, bgMeta.z);
  meshBg.frustumCulled = false;
  scene.add(meshBg);

  function setLowQuality(isLow) {
    const val = isLow ? 1.0 : 0.0;
    matTable.uniforms.uLowQuality.value = val;
    matSteelPlate.uniforms.uLowQuality.value = val;
  }

  function setPlateOffset(plateKey, vec) {
    if (plateKey === 'porcelain') {
      matPorcelain.uniforms.uOffset.value.copy(vec);
      matFood.uniforms.uPlateOffset0.value.copy(vec);
      matYolk.uniforms.uPlateOffset0.value.copy(vec);
    } else if (plateKey === 'steel') {
      matSteelPlate.uniforms.uOffset.value.copy(vec);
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
