import {
  Points,
  BufferGeometry,
  BufferAttribute
} from 'three';
import { createParticleMaterial } from './materials.js';

const MAX_PARTICLES = 96;

export function createFxSystem(scene, bus) {
  const pos = new Float32Array(MAX_PARTICLES * 3);
  const vel = new Float32Array(MAX_PARTICLES * 3);
  const col = new Float32Array(MAX_PARTICLES * 3);
  const size = new Float32Array(MAX_PARTICLES);
  const alpha = new Float32Array(MAX_PARTICLES);
  const life = new Float32Array(MAX_PARTICLES);
  const maxLife = new Float32Array(MAX_PARTICLES);
  const grav = new Float32Array(MAX_PARTICLES);

  const geo = new BufferGeometry();
  const attrPos = new BufferAttribute(pos, 3);
  const attrCol = new BufferAttribute(col, 3);
  const attrSize = new BufferAttribute(size, 1);
  const attrAlpha = new BufferAttribute(alpha, 1);
  geo.setAttribute('position', attrPos);
  geo.setAttribute('aColor', attrCol);
  geo.setAttribute('aSize', attrSize);
  geo.setAttribute('aAlpha', attrAlpha);

  const mat = createParticleMaterial();
  const points = new Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  let cursor = 0;
  let activeCap = MAX_PARTICLES;

  function spawnOne(x, y, z, vx, vy, vz, r, g, b, sz, dur, gr) {
    const i = cursor % activeCap;
    cursor = (cursor + 1) % activeCap;
    const i3 = i * 3;
    pos[i3] = x; pos[i3 + 1] = y; pos[i3 + 2] = z;
    vel[i3] = vx; vel[i3 + 1] = vy; vel[i3 + 2] = vz;
    col[i3] = r; col[i3 + 1] = g; col[i3 + 2] = b;
    size[i] = sz;
    alpha[i] = 1.0;
    life[i] = dur;
    maxLife[i] = dur;
    grav[i] = gr;
  }

  function burst(kind, origin, countOverride) {
    const ox = origin ? origin.x : 0;
    const oy = origin ? origin.y : 0.05;
    const oz = origin ? origin.z : 0;
    const scaleCount = activeCap < MAX_PARTICLES ? 0.5 : 1.0;

    if (kind === 'steam') {
      const n = Math.max(2, Math.round((countOverride || 4) * scaleCount));
      for (let i = 0; i < n; i++) {
        spawnOne(
          ox + (Math.random() - 0.5) * 0.06,
          oy + 0.04,
          oz + (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.05,
          0.16 + Math.random() * 0.12,
          (Math.random() - 0.5) * 0.04,
          0.96, 0.94, 0.90,
          18 + Math.random() * 10,
          0.65 + Math.random() * 0.25,
          -0.08
        );
      }
      return;
    }

    let r = 0.96, g = 0.92, b = 0.84, n = countOverride || 3, sz = 7.5, gr = 1.6;
    if (kind === 'meat') { r = 0.72; g = 0.26; b = 0.14; sz = 7.5; }
    else if (kind === 'egg' || kind === 'sparkle') { r = 0.98; g = 0.72; b = 0.14; n = countOverride || 6; sz = 9.5; gr = 0.35; }
    else if (kind === 'curry') { r = 0.85; g = 0.60; b = 0.15; n = countOverride || 3; sz = 8.5; gr = 1.9; }
    else if (kind === 'cucumber') { r = 0.42; g = 0.72; b = 0.34; n = countOverride || 4; sz = 8.0; gr = 1.8; }

    const total = Math.max(1, Math.round(n * scaleCount));
    for (let i = 0; i < total; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.08 + Math.random() * 0.16;
      spawnOne(
        ox + (Math.random() - 0.5) * 0.025,
        oy + 0.015,
        oz + (Math.random() - 0.5) * 0.025,
        Math.cos(a) * sp,
        0.15 + Math.random() * 0.18,
        Math.sin(a) * sp,
        r, g, b,
        sz + Math.random() * 3,
        0.42 + Math.random() * 0.22,
        gr
      );
    }
  }

  function pour(color, origin, n) {
    const scaleCount = activeCap < MAX_PARTICLES ? 0.5 : 1.0;
    const total = Math.max(1, Math.round((n || 3) * scaleCount));
    for (let i = 0; i < total; i++) {
      spawnOne(
        origin.x + (Math.random() - 0.5) * 0.008,
        origin.y,
        origin.z + (Math.random() - 0.5) * 0.008,
        (Math.random() - 0.5) * 0.03,
        -0.06 - Math.random() * 0.05,
        (Math.random() - 0.5) * 0.03,
        color[0], color[1], color[2],
        26 + Math.random() * 8,
        0.55 + Math.random() * 0.2,
        1.0
      );
    }
  }

  function update(dt) {
    let any = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (life[i] <= 0) {
        if (alpha[i] > 0) {
          alpha[i] = 0;
          any = true;
        }
        continue;
      }
      any = true;
      life[i] -= dt;
      const i3 = i * 3;
      vel[i3 + 1] -= grav[i] * dt;
      pos[i3] += vel[i3] * dt;
      pos[i3 + 1] += vel[i3 + 1] * dt;
      pos[i3 + 2] += vel[i3 + 2] * dt;
      alpha[i] = Math.max(0, life[i] / maxLife[i]);
    }
    points.visible = any;
    if (any) {
      attrPos.needsUpdate = true;
      attrCol.needsUpdate = true;
      attrSize.needsUpdate = true;
      attrAlpha.needsUpdate = true;
    }
  }

  function setLowQuality(isLow) {
    activeCap = isLow ? 48 : MAX_PARTICLES;
  }

  function setDprScale(dpr) {
    mat.uniforms.uScale.value = Math.max(1.0, dpr);
  }

  bus.on('pour:drip', (e) => pour(e.color, e.pos, e.n));
  bus.on('yolk:poke', (e) => burst('egg', e.pos, 8));

  return {
    burst,
    pour,
    update,
    setLowQuality,
    setDprScale
  };
}
