import {
  Scene,
  Mesh,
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
  const metaAnchors = (decoded.meta && decoded.meta.anchors) ? decoded.meta.anchors : {};

  const anchors = {
    frogPos: v3(metaAnchors.frogPos, [0.05, 0.0, -0.22]),
    mouth: v3(metaAnchors.mouth, [0.05, 0.20, -0.17]),
    platePorcelain: v3(metaAnchors.platePorcelain, [-0.145, 0.0, 0.035]),
    plateSteel: v3(metaAnchors.plateSteel, [0.155, 0.0, 0.065]),
    curryBox: v3(metaAnchors.curryBox, [-0.03, 0.0, 0.255]),
    yolk0: v3(metaAnchors.yolk0, [-0.14, 0.028, 0.04]),
    yolk1: v3(metaAnchors.yolk1, [0.15, 0.028, 0.065]),
    spoonRest: v3(metaAnchors.spoonRest, [0.22, 0.015, 0.34]),
    propStand: v3(metaAnchors.propStand, [-0.21, 0.0, -0.22]),
    propBill: v3(metaAnchors.propBill, [0.23, 0.0, -0.16])
  };

  // Load packed WebP textures using plain Image() (0 fetch / XHR)
  const texFood = loadTexture('./assets/atlas_food.webp', true);
  const texPlate = loadTexture('./assets/atlas_plate.webp', true);
  const texProps = loadTexture('./assets/atlas_props.webp', true);
  const texBg = loadTexture('./assets/bg.webp', true);

  const lowQ = quality === 'low';

  // 1. Table (1 DC)
  const matTable = createSteelMaterial({ radial: false, lowQuality: lowQ });
  const meshTable = new Mesh(m.table || ensureFallbackPlane(1.8, 2.2), matTable);
  meshTable.frustumCulled = false;
  scene.add(meshTable);

  // 2. Porcelain Plate (1 DC)
  const matPorcelain = createCeramicMaterial({ map: texPlate, color: 0xffffff, shininess: 80 });
  const meshPorcelain = new Mesh(m.plate_porcelain || new BufferGeometry(), matPorcelain);
  meshPorcelain.frustumCulled = false;
  scene.add(meshPorcelain);

  // 3. Steel Oval Plate (1 DC)
  const matSteelPlate = createSteelMaterial({ radial: true, center: anchors.plateSteel, lowQuality: lowQ });
  const meshSteelPlate = new Mesh(m.plate_steel || new BufferGeometry(), matSteelPlate);
  meshSteelPlate.frustumCulled = false;
  scene.add(meshSteelPlate);

  // 4. Curry Box (1 DC)
  const matBox = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 18 });
  const meshBox = new Mesh(m.curry_box || new BufferGeometry(), matBox);
  meshBox.frustumCulled = false;
  scene.add(meshBox);

  // 5. Food Batch (1 DC)
  if (m.food_batch) ensureAttr(m.food_batch, 'aPortion', 0);
  const matFood = createFoodMaterial({ map: texFood });
  matFood.uniforms.uYolkCenter0.value.copy(anchors.yolk0);
  matFood.uniforms.uYolkCenter1.value.copy(anchors.yolk1);
  const meshFood = new Mesh(m.food_batch || new BufferGeometry(), matFood);
  meshFood.frustumCulled = false;
  scene.add(meshFood);

  // 6. Yolk & Curry Gloss (1 DC)
  if (m.yolk_curry_gloss) ensureAttr(m.yolk_curry_gloss, 'aPortion', 0);
  const matYolk = createYolkGlossMaterial({ map: texFood });
  const meshYolk = new Mesh(m.yolk_curry_gloss || new BufferGeometry(), matYolk);
  meshYolk.frustumCulled = false;
  scene.add(meshYolk);

  // 7. Curry Balls (1 DC)
  if (m.curry_balls) ensureAttr(m.curry_balls, 'aBallId', 0);
  const matBalls = createCurryBallsMaterial({ map: texFood });
  const meshBalls = new Mesh(m.curry_balls || new BufferGeometry(), matBalls);
  meshBalls.frustumCulled = false;
  scene.add(meshBalls);

  // 8. Frog Body (1 DC)
  if (m.frog_body) ensureColorAttr(m.frog_body);
  const matFrogBody = createFrogBodyMaterial({ map: null });
  const meshFrogBody = new Mesh(m.frog_body || new BufferGeometry(), matFrogBody);
  meshFrogBody.position.copy(anchors.frogPos);
  meshFrogBody.frustumCulled = false;
  scene.add(meshFrogBody);

  // 9. Frog Eyes & Mouth (1 DC)
  if (m.frog_eyes_mouth) ensureColorAttr(m.frog_eyes_mouth);
  const matFrogEyes = createFrogEyesMouthMaterial(matFrogBody.uniforms);
  const meshFrogEyes = new Mesh(m.frog_eyes_mouth || new BufferGeometry(), matFrogEyes);
  meshFrogEyes.position.copy(anchors.frogPos);
  meshFrogEyes.frustumCulled = false;
  scene.add(meshFrogEyes);

  // 10. Spoon (1 DC)
  const matSpoon = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 90 });
  const meshSpoon = new Mesh(m.spoon || new BufferGeometry(), matSpoon);
  meshSpoon.position.copy(anchors.spoonRest);
  meshSpoon.frustumCulled = false;
  scene.add(meshSpoon);

  // 11. Spoon Food (1 DC)
  const matSpoonFood = createCeramicMaterial({ map: texFood, color: 0xffffff, shininess: 24 });
  const meshSpoonFood = new Mesh(m.spoon_food || new BufferGeometry(), matSpoonFood);
  meshSpoonFood.visible = false;
  meshSpoonFood.frustumCulled = false;
  meshSpoon.add(meshSpoonFood);

  // 12. Table Props Batched (1 DC)
  if (m.table_props) ensureAttr(m.table_props, 'aPropId', 1);
  const matProps = createTablePropsMaterial({ map: texProps });
  const meshProps = new Mesh(m.table_props || new BufferGeometry(), matProps);
  meshProps.frustumCulled = false;
  scene.add(meshProps);

  // 13. Contact Shadows (1 DC)
  const matShadows = createShadowMaterial({ map: null });
  const meshShadows = new Mesh(m.contact_shadows || new BufferGeometry(), matShadows);
  meshShadows.position.y = 0.001;
  meshShadows.frustumCulled = false;
  scene.add(meshShadows);

  // 14. Street-diner upper backdrop (1 DC)
  const matBg = createBgMaterial({ map: texBg });
  const meshBg = new Mesh(new PlaneGeometry(2.6, 1.1, 1, 1), matBg);
  meshBg.position.set(0, 0.22, -0.78);
  meshBg.rotation.x = -0.18;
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
      spoon: meshSpoon,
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
