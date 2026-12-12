import {
  ShaderMaterial,
  Vector2,
  Vector3,
  Color,
  DoubleSide,
  FrontSide,
  NormalBlending
} from 'three';

const LIGHT_DIR = new Vector3(0.35, 0.85, 0.42).normalize();
const WARM_TOP = new Color(0xfff3de);
const COOL_SIDE = new Color(0xc9d2da);

export function createSteelMaterial(opts) {
  const isRadial = Boolean(opts && opts.radial);
  const center = (opts && opts.center) ? opts.center : new Vector3(0, 0, 0);
  return new ShaderMaterial({
    uniforms: {
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uRadial: { value: isRadial ? 1.0 : 0.0 },
      uLowQuality: { value: (opts && opts.lowQuality) ? 1.0 : 0.0 },
      uCenter: { value: center.clone() },
      uOffset: { value: new Vector3(0, 0, 0) },
      uBaseColor: { value: new Color(isRadial ? 0xa9aeb2 : 0x9fa4a8) }
    },
    vertexShader: `
      precision mediump float;
      uniform vec3 uOffset;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position + uOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uRadial;
      uniform float uLowQuality;
      uniform vec3 uCenter;
      uniform vec3 uBaseColor;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec3 vLocalPos;

      float ashikhminShirley(vec3 N, vec3 T, vec3 B, vec3 L, vec3 V, float ax, float ay) {
        vec3 H = normalize(L + V);
        float NdotH = max(dot(N, H), 0.001);
        float NdotL = max(dot(N, L), 0.0);
        float NdotV = max(dot(N, V), 0.001);
        float HdotT = dot(H, T);
        float HdotB = dot(H, B);
        float denom = max(1.0 - NdotH * NdotH, 0.0005);
        float nu = 2.0 / (ax * ax) - 2.0;
        float nv = 2.0 / (ay * ay) - 2.0;
        float expo = (nu * HdotT * HdotT + nv * HdotB * HdotB) / denom;
        float d = pow(NdotH, min(expo, 128.0));
        float normFactor = sqrt((nu + 1.0) * (nv + 1.0)) / 25.1327;
        return clamp(normFactor * d / max(NdotL, NdotV), 0.0, 2.2) * NdotL;
      }

      vec2 fishScaleSwirl(vec2 p, out float ringMask) {
        // Staggered hex cells, radius = 0.05m; higher (-z -> smaller p.y) cell wins overlap
        float r = 0.05;
        float dx = r * 1.45;
        float dy = r * 0.86;
        float row = floor(p.y / dy);
        vec2 bestDir = vec2(1.0, 0.0);
        float bestY = -1e6;
        float bestDist = 1.0;

        for (int j = -1; j <= 1; j++) {
          float rr = row + float(j);
          float shift = mod(rr, 2.0) * 0.5 * dx;
          float col = floor((p.x - shift) / dx + 0.5);
          for (int i = -1; i <= 1; i++) {
            float cc = col + float(i);
            vec2 cellCenter = vec2(cc * dx + shift, rr * dy);
            // Center of concentric arcs sits near cell top edge
            vec2 arcOrigin = cellCenter + vec2(0.0, -r * 0.18);
            vec2 d = p - arcOrigin;
            float dist = length(d);
            if (dist < r * 1.08 && (-cellCenter.y) > bestY) {
              bestY = -cellCenter.y;
              bestDist = dist;
              vec2 rad = d / max(dist, 0.0005);
              bestDir = vec2(-rad.y, rad.x);
            }
          }
        }
        ringMask = 0.5 + 0.5 * sin(bestDist * 260.0);
        return normalize(bestDir);
      }

      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);

        vec3 T;
        float brushTex = 0.5;
        if (uRadial > 0.5) {
          vec2 rel = vLocalPos.xz - uCenter.xz;
          float radLen = length(rel);
          vec2 t2 = radLen > 0.0005 ? vec2(-rel.y, rel.x) / radLen : vec2(1.0, 0.0);
          T = normalize(vec3(t2.x, 0.0, t2.y));
          T = normalize(T - N * dot(T, N));
          brushTex = 0.5 + 0.5 * sin(radLen * 680.0);
        } else {
          vec2 t2 = fishScaleSwirl(vWorldPos.xz, brushTex);
          T = normalize(vec3(t2.x, 0.0, t2.y));
          T = normalize(T - N * dot(T, N));
        }
        vec3 B = normalize(cross(N, T));

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;

        float spec1 = ashikhminShirley(N, T, B, L, V, 0.20, 0.62);
        float spec2 = 0.0;
        if (uLowQuality < 0.5) {
          vec3 L2 = normalize(vec3(-0.55, 0.65, -0.35));
          spec2 = ashikhminShirley(N, T, B, L2, V, 0.26, 0.66) * 0.34;
        }

        float grain = fract(sin(dot(floor(vWorldPos.xz * 900.0), vec2(12.9898, 78.233))) * 43758.5453);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 base = uBaseColor * (0.95 + 0.05 * brushTex) * (0.985 + 0.03 * grain);
        vec3 col = base * (ambient + NdotL * 0.46)
                 + vec3(1.0, 0.97, 0.92) * (min(spec1, 1.0) * 0.44 + min(spec2, 1.0) * 0.28)
                 + uCoolSide * fresnel * 0.12;

        // Subtle vignette on tabletop edges
        if (uRadial < 0.5) {
          float edge = smoothstep(0.65, 1.25, length(vWorldPos.xz));
          col *= (1.0 - edge * 0.28);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createCeramicMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  const color = opts && opts.color ? new Color(opts.color) : new Color(0xf3ead8);
  const shininess = (opts && opts.shininess) ? opts.shininess : 80.0;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uColor: { value: color },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uShininess: { value: shininess },
      uOffset: { value: new Vector3(0, 0, 0) }
    },
    vertexShader: `
      precision mediump float;
      uniform vec3 uOffset;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position + uOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uColor;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uShininess;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = uColor;
        if (uHasMap > 0.5) {
          albedo *= texture2D(uMap, vUv).rgb;
        }

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;
        float spec = pow(max(dot(N, H), 0.0), uShininess) * 0.42;
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2) * 0.22;

        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.98, 0.94) * (spec + fresnel);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createFoodMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uPlateOffset0: { value: new Vector3(0, 0, 0) },
      uPlateOffset1: { value: new Vector3(0, 0, 0) },
      uRiceFill: { value: new Vector2(1, 1) },
      uMeatFill: { value: new Vector2(1, 1) },
      uEggFill: { value: new Vector2(1, 1) },
      uCucMask0: { value: new Vector3(1, 1, 1) },
      uCucMask1: { value: new Vector3(1, 1, 1) },
      uYolkSpread: { value: new Vector2(0, 0) },
      uYolkCenter0: { value: new Vector3(-0.14, 0.025, 0.04) },
      uYolkCenter1: { value: new Vector3(0.15, 0.025, 0.06) }
    },
    vertexShader: `
      precision mediump float;
      attribute float aPortion;
      uniform vec3 uPlateOffset0;
      uniform vec3 uPlateOffset1;
      uniform vec2 uRiceFill;
      uniform vec2 uMeatFill;
      uniform vec2 uEggFill;
      uniform vec3 uCucMask0;
      uniform vec3 uCucMask1;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFoodType;
      varying float vPlateIdx;
      varying float vHidden;

      void main() {
        vUv = uv;
        float plateIdx = step(99.5, aPortion);
        float localId = aPortion - plateIdx * 100.0;
        float foodType = floor(localId / 10.0 + 0.001);
        float pIdx = mod(localId, 10.0);
        vFoodType = foodType;
        vPlateIdx = plateIdx;

        vec3 pos = position;
        float hidden = 0.0;

        if (foodType > 0.5 && foodType < 1.5) {
          // 1 = Rice: 8 angular sectors (10..17)
          float fill = plateIdx < 0.5 ? uRiceFill.x : uRiceFill.y;
          float thresh = pIdx / 8.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos.y = -0.5;
          } else {
            pos.y *= (0.52 + 0.48 * fill);
          }
        } else if (foodType > 1.5 && foodType < 2.5) {
          // 2 = Meat: 8 angular sectors (20..27)
          float fill = plateIdx < 0.5 ? uMeatFill.x : uMeatFill.y;
          float thresh = pIdx / 8.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos.y = -0.5;
          } else {
            pos.y *= (0.55 + 0.45 * fill);
          }
        } else if (foodType > 2.5 && foodType < 3.5) {
          // 3 = Egg white: 3 portions (30..32)
          float fill = plateIdx < 0.5 ? uEggFill.x : uEggFill.y;
          float thresh = pIdx / 3.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos.y = -0.5;
          } else {
            pos.y *= (0.62 + 0.38 * fill);
          }
        } else if (foodType > 3.5) {
          // 4 = Cucumber: 3 individual slices (40..42)
          vec3 cm = plateIdx < 0.5 ? uCucMask0 : uCucMask1;
          float vis = pIdx < 0.5 ? cm.x : (pIdx < 1.5 ? cm.y : cm.z);
          if (vis < 0.5) {
            hidden = 1.0;
            pos.y = -0.5;
          }
        }

        vHidden = hidden;
        vec3 offset = plateIdx < 0.5 ? uPlateOffset0 : uPlateOffset1;
        vec4 wp = modelMatrix * vec4(pos + offset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform vec2 uYolkSpread;
      uniform vec3 uYolkCenter0;
      uniform vec3 uYolkCenter1;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFoodType;
      varying float vPlateIdx;
      varying float vHidden;

      void main() {
        if (vHidden > 0.5) discard;
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.92, 0.87, 0.78);
        if (uHasMap > 0.5) {
          albedo = texture2D(uMap, vUv).rgb;
        }

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;

        // Subtle oil sheen on spicy minced pork (foodType == 2)
        float oilSheen = 0.0;
        if (vFoodType > 1.5 && vFoodType < 2.5) {
          oilSheen = pow(max(dot(N, H), 0.0), 28.0) * 0.24;
        }

        // Extra-juicy runny egg yolk spread over rice, meat & egg white when poked
        float spread = vPlateIdx < 0.5 ? uYolkSpread.x : uYolkSpread.y;
        vec3 yolkCol = vec3(0.97, 0.65, 0.09);
        float yolkWetSpec = 0.0;
        if (spread > 0.005 && vFoodType < 3.5) {
          vec3 yc = vPlateIdx < 0.5 ? uYolkCenter0 : uYolkCenter1;
          vec2 d = vWorldPos.xz - yc.xz;
          float ang = atan(d.y, d.x);
          float organic = 1.0 + 0.18 * sin(ang * 5.0 + spread * 2.0) + 0.10 * cos(ang * 9.0);
          float dist = length(d) / organic;
          float radius = 0.018 + 0.072 * spread;
          float mask = (1.0 - smoothstep(radius * 0.68, radius, dist)) * smoothstep(0.0, 0.18, spread);
          float rim = smoothstep(radius * 0.62, radius * 0.86, dist) * (1.0 - smoothstep(radius * 0.86, radius, dist));
          albedo = mix(albedo, yolkCol * (0.94 + 0.14 * rim), mask * 0.84);
          yolkWetSpec = pow(max(dot(N, H), 0.0), 56.0) * mask * 0.55;
        }

        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.95, 0.82) * (oilSheen + yolkWetSpec);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createYolkGlossMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uPlateOffset0: { value: new Vector3(0, 0, 0) },
      uPlateOffset1: { value: new Vector3(0, 0, 0) },
      uBoxOffset: { value: new Vector3(0, 0, 0) },
      uYolkBurst: { value: new Vector2(0, 0) },
      uEggFill: { value: new Vector2(1, 1) },
      uCurryFill: { value: 1.0 }
    },
    vertexShader: `
      precision mediump float;
      attribute float aPortion;
      uniform vec3 uPlateOffset0;
      uniform vec3 uPlateOffset1;
      uniform vec3 uBoxOffset;
      uniform vec2 uYolkBurst;
      uniform vec2 uEggFill;
      uniform float uCurryFill;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float hidden = 0.0;
        vec3 offset = vec3(0.0);

        if (aPortion > 55.0 && aPortion < 100.0) {
          // 60 = Plate 0 yolk
          offset = uPlateOffset0;
          if (uEggFill.x <= 0.01) { hidden = 1.0; pos.y = -0.5; }
          else {
            float b = uYolkBurst.x;
            pos.y = mix(pos.y, 0.044, b * 0.65);
          }
        } else if (aPortion >= 100.0) {
          // 160 = Plate 1 yolk
          offset = uPlateOffset1;
          if (uEggFill.y <= 0.01) { hidden = 1.0; pos.y = -0.5; }
          else {
            float b = uYolkBurst.y;
            pos.y = mix(pos.y, 0.038, b * 0.65);
          }
        } else {
          // 50 = Curry sauce in box
          offset = uBoxOffset;
          if (uCurryFill <= 0.01) { hidden = 1.0; pos.y = -0.5; }
          else { pos.y *= (0.45 + 0.55 * uCurryFill); }
        }

        vHidden = hidden;
        vec4 wp = modelMatrix * vec4(pos + offset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        if (vHidden > 0.5) discard;
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.96, 0.62, 0.08);
        if (uHasMap > 0.5) {
          albedo = texture2D(uMap, vUv).rgb;
        }
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;
        float spec = pow(max(dot(N, H), 0.0), 72.0) * 0.72;
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.25;
        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.97, 0.86) * (spec + fresnel);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createCurryBallsMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uBoxOffset: { value: new Vector3(0, 0, 0) },
      uBallVis: { value: [1, 1, 1, 1, 1, 1] }
    },
    vertexShader: `
      precision mediump float;
      attribute float aBallId;
      uniform vec3 uBoxOffset;
      uniform float uBallVis[6];
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        vUv = uv;
        int idx = int(clamp(floor(aBallId + 0.5), 0.0, 5.0));
        float vis = 1.0;
        for (int i = 0; i < 6; i++) {
          if (i == idx) vis = uBallVis[i];
        }
        vec3 pos = position;
        vHidden = vis < 0.5 ? 1.0 : 0.0;
        if (vHidden > 0.5) pos.y = -0.5;
        vec4 wp = modelMatrix * vec4(pos + uBoxOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        if (vHidden > 0.5) discard;
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        vec3 albedo = vec3(0.88, 0.62, 0.16);
        if (uHasMap > 0.5) albedo = texture2D(uMap, vUv).rgb;
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;
        float spec = pow(max(dot(N, H), 0.0), 42.0) * 0.45;
        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.94, 0.78) * spec;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createFrogBodyMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uMouthOpen: { value: 0.0 },
      uCheekPuff: { value: 0.0 },
      uEyeScaleY: { value: 1.0 },
      uBlush: { value: 0.0 },
      uBreath: { value: 0.0 },
      uSquash: { value: 0.0 },
      uSway: { value: 0.0 },
      uHeadYaw: { value: 0.0 },
      uHeadPitch: { value: 0.0 }
    },
    vertexShader: `
      precision mediump float;
      attribute vec4 color;
      uniform float uMouthOpen;
      uniform float uCheekPuff;
      uniform float uEyeScaleY;
      uniform float uBreath;
      uniform float uSquash;
      uniform float uSway;
      uniform float uHeadYaw;
      uniform float uHeadPitch;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vCheekMask;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vUv = uv;
        vCheekMask = color.g;
        vec3 pos = position;
        vec3 nrm = normal;

        // Vertex-color expression masks: R=jaw, G=cheeks, B=eyes
        pos.y -= color.r * uMouthOpen * 0.022;
        pos.z += color.r * uMouthOpen * 0.008;
        pos += nrm * (color.g * uCheekPuff * 0.016);
        if (color.b > 0.05) {
          float eyeMidY = 0.280;
          pos.y = mix(pos.y, eyeMidY + (pos.y - eyeMidY) * uEyeScaleY, color.b);
        }

        // Head yaw & pitch (smoothly weighted above neck y=0.21)
        float headW = smoothstep(0.18, 0.24, pos.y);
        if (headW > 0.001) {
          vec3 pivot = vec3(0.0, 0.21, 0.013);
          vec3 rel = pos - pivot;
          rel.yz = rot2(uHeadPitch * headW) * rel.yz;
          rel.xz = rot2(uHeadYaw * headW) * rel.xz;
          pos = pivot + rel;
          nrm.yz = rot2(uHeadPitch * headW) * nrm.yz;
          nrm.xz = rot2(uHeadYaw * headW) * nrm.xz;
        }

        // Breath + Chew squash + Sway
        float sy = 1.0 + uBreath * 0.015 + uSquash;
        float sxz = 1.0 / sqrt(max(sy, 0.7));
        pos.y *= sy;
        pos.x *= sxz;
        pos.z *= sxz;
        pos.xy = rot2(uSway) * pos.xy;

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * nrm);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uBlush;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vCheekMask;
      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.957, 0.769, 0.192);
        if (uHasMap > 0.5) albedo = texture2D(uMap, vUv).rgb;
        // Spicy cheek blush
        albedo = mix(albedo, vec3(0.86, 0.28, 0.18), vCheekMask * uBlush * 0.75);

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.58;
        float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.22;
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.18;

        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.97, 0.88) * (spec + rim);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createFrogEyesMouthMaterial(frogBodyUniforms) {
  return new ShaderMaterial({
    uniforms: {
      uLightDir: { value: LIGHT_DIR },
      uMouthOpen: frogBodyUniforms.uMouthOpen,
      uEyeScaleY: frogBodyUniforms.uEyeScaleY,
      uBreath: frogBodyUniforms.uBreath,
      uSquash: frogBodyUniforms.uSquash,
      uSway: frogBodyUniforms.uSway,
      uHeadYaw: frogBodyUniforms.uHeadYaw,
      uHeadPitch: frogBodyUniforms.uHeadPitch
    },
    vertexShader: `
      precision mediump float;
      attribute vec4 color;
      uniform float uMouthOpen;
      uniform float uEyeScaleY;
      uniform float uBreath;
      uniform float uSquash;
      uniform float uSway;
      uniform float uHeadYaw;
      uniform float uHeadPitch;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vIsMouth;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = position;
        vec3 nrm = normal;
        // pupils have B=255 (1.0), mouth disc has RGB=0
        vIsMouth = 1.0 - step(0.5, color.b);

        if (vIsMouth > 0.5) {
          // Oral cavity disc scales open with uMouthOpen
          float s = 0.15 + 0.85 * uMouthOpen;
          pos.y = mix(0.276, pos.y, s);
          if (uMouthOpen < 0.04) pos.y = -0.5;
        } else {
          float eyeMidY = 0.280;
          pos.y = eyeMidY + (pos.y - eyeMidY) * uEyeScaleY;
        }

        float headW = smoothstep(0.18, 0.24, pos.y);
        if (headW > 0.001) {
          vec3 pivot = vec3(0.0, 0.21, 0.013);
          vec3 rel = pos - pivot;
          rel.yz = rot2(uHeadPitch * headW) * rel.yz;
          rel.xz = rot2(uHeadYaw * headW) * rel.xz;
          pos = pivot + rel;
          nrm.yz = rot2(uHeadPitch * headW) * nrm.yz;
          nrm.xz = rot2(uHeadYaw * headW) * nrm.xz;
        }

        float sy = 1.0 + uBreath * 0.015 + uSquash;
        float sxz = 1.0 / sqrt(max(sy, 0.7));
        pos.y *= sy;
        pos.x *= sxz;
        pos.z *= sxz;
        pos.xy = rot2(uSway) * pos.xy;

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * nrm);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform vec3 uLightDir;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vIsMouth;
      void main() {
        if (vWorldPos.y < -0.2) discard;
        if (vIsMouth > 0.5) {
          gl_FragColor = vec4(0.22, 0.07, 0.08, 1.0);
          return;
        }
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0) * 0.9;
        vec3 col = vec3(0.09, 0.08, 0.08) + vec3(1.0) * spec;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createTablePropsMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uLightDir: { value: LIGHT_DIR },
      uWarmTop: { value: WARM_TOP },
      uCoolSide: { value: COOL_SIDE },
      uPropBounce: { value: [0, 0, 0, 0, 0] }
    },
    side: DoubleSide,
    vertexShader: `
      precision mediump float;
      attribute float aPropId;
      uniform float uPropBounce[5];
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vUv = uv;
        int pid = int(clamp(floor(aPropId + 0.5) - 1.0, 0.0, 4.0));
        float b = 0.0;
        for (int i = 0; i < 5; i++) {
          if (i == pid) b = uPropBounce[i];
        }
        vec3 pos = position;
        if (abs(b) > 0.001) {
          float h = max(pos.y, 0.0);
          pos.y += abs(b) * 0.012;
          pos.x += b * h * 0.18;
          pos.z += b * 0.006 * sin(pos.x * 40.0);
        }
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        vec3 albedo = vec3(0.86, 0.82, 0.74);
        if (uHasMap > 0.5) albedo = texture2D(uMap, vUv).rgb;
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;
        float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.28;
        vec3 col = albedo * (ambient * 0.8 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.98, 0.92) * spec;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createShadowMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: NormalBlending,
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 }
    },
    vertexShader: `
      precision mediump float;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      varying vec2 vUv;
      void main() {
        float a = 0.0;
        if (uHasMap > 0.5) {
          // Shadow cell stores opacity in R channel
          a = texture2D(uMap, vUv).r * 0.55;
        } else {
          float d = length(vUv - vec2(0.5)) * 2.0;
          a = (1.0 - smoothstep(0.25, 1.0, d)) * 0.34;
        }
        gl_FragColor = vec4(0.11, 0.09, 0.08, a);
      }
    `
  });
}

export function createBgMaterial(opts) {
  const map = opts && opts.map ? opts.map : null;
  return new ShaderMaterial({
    depthWrite: false,
    side: FrontSide,
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 }
    },
    vertexShader: `
      precision mediump float;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      varying vec2 vUv;
      void main() {
        vec3 col = vec3(0.165, 0.149, 0.133);
        if (uHasMap > 0.5) {
          col = texture2D(uMap, vUv).rgb;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export function createParticleMaterial() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uScale: { value: 1.0 }
    },
    vertexShader: `
      precision mediump float;
      attribute float aSize;
      attribute vec3 aColor;
      attribute float aAlpha;
      uniform float uScale;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uScale / max(-mvPos.z, 0.1), 1.0, 42.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        float alpha = (1.0 - smoothstep(0.45, 1.0, d)) * vAlpha;
        if (alpha <= 0.01) discard;
        gl_FragColor = vec4(vColor, alpha);
      }
    `
  });
}
