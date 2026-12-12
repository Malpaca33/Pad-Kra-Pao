import {
  BufferGeometry,
  BufferAttribute,
  Texture,
  LinearFilter,
  ClampToEdgeWrapping,
  SRGBColorSpace
} from 'three';

function decodeBase64ToBytes(b64) {
  const bin = window.atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function decodeOctNormal(octX, octY, out, idx) {
  let x = octX / 127;
  let y = octY / 127;
  let z = 1 - Math.abs(x) - Math.abs(y);
  if (z < 0) {
    const ox = x;
    const oy = y;
    x = (1 - Math.abs(oy)) * (ox >= 0 ? 1 : -1);
    y = (1 - Math.abs(ox)) * (oy >= 0 ? 1 : -1);
  }
  const invLen = 1 / (Math.sqrt(x * x + y * y + z * z) || 1);
  out[idx] = x * invLen;
  out[idx + 1] = y * invLen;
  out[idx + 2] = z * invLen;
}

export function decodeMesh(entry) {
  const geo = new BufferGeometry();
  if (!entry || !entry.b64) return geo;

  const bytes = decodeBase64ToBytes(entry.b64);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const vCount = entry.vCount | 0;
  const iCount = entry.iCount | 0;
  const min = entry.min || [0, 0, 0];
  const span = entry.span || [1, 1, 1];

  let offset = 0;

  // 1. Positions: Int16Array(vCount * 3)
  const pos = new Float32Array(vCount * 3);
  const sx = span[0] / 65535;
  const sy = span[1] / 65535;
  const sz = span[2] / 65535;
  for (let i = 0; i < vCount; i++) {
    const qx = dv.getInt16(offset, true); offset += 2;
    const qy = dv.getInt16(offset, true); offset += 2;
    const qz = dv.getInt16(offset, true); offset += 2;
    const i3 = i * 3;
    pos[i3] = min[0] + (qx + 32768) * sx;
    pos[i3 + 1] = min[1] + (qy + 32768) * sy;
    pos[i3 + 2] = min[2] + (qz + 32768) * sz;
  }
  geo.setAttribute('position', new BufferAttribute(pos, 3));

  // 2. Normals: Int8Array(vCount * 2) octahedral
  const norm = new Float32Array(vCount * 3);
  for (let i = 0; i < vCount; i++) {
    const ox = dv.getInt8(offset); offset += 1;
    const oy = dv.getInt8(offset); offset += 1;
    decodeOctNormal(ox, oy, norm, i * 3);
  }
  if (offset & 1) offset += 1;
  geo.setAttribute('normal', new BufferAttribute(norm, 3));

  // 3. UVs: Uint16Array(vCount * 2)
  const uv = new Float32Array(vCount * 2);
  const invU16 = 1 / 65535;
  for (let i = 0; i < vCount; i++) {
    const qu = dv.getUint16(offset, true); offset += 2;
    const qv = dv.getUint16(offset, true); offset += 2;
    const i2 = i * 2;
    uv[i2] = qu * invU16;
    uv[i2 + 1] = qv * invU16;
  }
  geo.setAttribute('uv', new BufferAttribute(uv, 2));

  // 4. Optional color (Uint8x4) or scalar attr (Uint8x1 + pad if odd)
  if (entry.hasColor) {
    const col = new Float32Array(vCount * 4);
    const inv255 = 1 / 255;
    for (let i = 0; i < vCount * 4; i++) {
      col[i] = bytes[offset++] * inv255;
    }
    geo.setAttribute('color', new BufferAttribute(col, 4));
  } else if (entry.hasAttr) {
    const attrName = typeof entry.hasAttr === 'string' ? entry.hasAttr : (entry.attrName || 'aAttr');
    const arr = new Float32Array(vCount);
    for (let i = 0; i < vCount; i++) {
      arr[i] = bytes[offset++];
    }
    if (offset & 1) offset += 1;
    geo.setAttribute(attrName, new BufferAttribute(arr, 1));
  }

  // 5. Indices: Uint16Array(iCount)
  if (iCount > 0 && offset + iCount * 2 <= bytes.byteLength) {
    const idx = new Uint16Array(iCount);
    for (let i = 0; i < iCount; i++) {
      idx[i] = dv.getUint16(offset, true);
      offset += 2;
    }
    geo.setIndex(new BufferAttribute(idx, 1));
  }

  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

export function loadTexture(url, srgb) {
  const tex = new Texture();
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  tex.wrapS = ClampToEdgeWrapping;
  tex.wrapT = ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.flipY = true;
  if (srgb !== false) {
    tex.colorSpace = SRGBColorSpace;
  }

  const img = new Image();
  img.onload = function onLoad() {
    tex.image = img;
    tex.needsUpdate = true;
  };
  img.src = url;
  return tex;
}

export function decodeAllAssets() {
  const pack = (typeof window !== 'undefined' && window.__NW_ASSETS) ? window.__NW_ASSETS : null;
  const meshes = Object.create(null);
  const meta = (pack && pack.meta) ? pack.meta : {};

  if (pack && pack.meshes) {
    const keys = Object.keys(pack.meshes);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      meshes[k] = decodeMesh(pack.meshes[k]);
    }
  }

  return { meta, meshes, hasPack: Boolean(pack && pack.meshes) };
}
