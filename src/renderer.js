import {
  WebGLRenderer,
  PerspectiveCamera,
  Vector3,
  SRGBColorSpace
} from 'three';

export function createRenderer(canvas, metaCamera) {
  const renderer = new WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'default',
    preserveDrawingBuffer: false,
    stencil: false
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x2a2622, 1);

  const fov = (metaCamera && metaCamera.fov) ? metaCamera.fov : 32;
  const camera = new PerspectiveCamera(fov, 390 / 844, 0.05, 10);

  const baseTarget = new Vector3(
    metaCamera && metaCamera.target ? metaCamera.target[0] : 0.0,
    metaCamera && metaCamera.target ? metaCamera.target[1] : 0.03,
    metaCamera && metaCamera.target ? metaCamera.target[2] : 0.05
  );
  const basePos = new Vector3(
    metaCamera && metaCamera.pos ? metaCamera.pos[0] : 0.0,
    metaCamera && metaCamera.pos ? metaCamera.pos[1] : 1.05,
    metaCamera && metaCamera.pos ? metaCamera.pos[2] : 0.87
  );
  const baseDir = basePos.clone().sub(baseTarget);
  const baseDist = baseDir.length();
  baseDir.normalize();

  let currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = window.innerWidth || 390;
  let height = window.innerHeight || 844;
  let zoomPulse = 0;

  function applyCamera() {
    const aspect = width / Math.max(height, 1);
    const refAspect = 390 / 844;
    // Maintain table width = 0.92W across narrow or wider screens without stretching
    let distScale = 1.0;
    if (aspect < refAspect) {
      distScale = refAspect / aspect;
    } else if (aspect > 0.72) {
      distScale = 1.08;
    }
    const dist = baseDist * distScale * (1 - zoomPulse * 0.015);
    camera.aspect = aspect;
    camera.position.copy(baseTarget).addScaledVector(baseDir, dist);
    camera.lookAt(baseTarget);
    camera.updateProjectionMatrix();
  }

  function resize() {
    width = window.innerWidth || 390;
    height = window.innerHeight || 844;
    document.documentElement.style.setProperty('--vh', (height * 0.01) + 'px');

    // Respect pixel budget (<= 2M pixels)
    let effDpr = currentDpr;
    const pixels = width * height * effDpr * effDpr;
    if (pixels > 2000000) {
      effDpr = Math.sqrt(2000000 / Math.max(width * height, 1));
    }
    renderer.setPixelRatio(effDpr);
    renderer.setSize(width, height, false);
    applyCamera();
  }

  function setDprCap(cap) {
    currentDpr = Math.min(window.devicePixelRatio || 1, cap);
    resize();
  }

  function setZoomPulse(v) {
    zoomPulse = v;
    applyCamera();
  }

  resize();

  return {
    renderer,
    camera,
    baseTarget,
    basePos,
    resize,
    setDprCap,
    setZoomPulse,
    getSize() {
      return { width, height, scale: width / 390 };
    },
    getDprCap() {
      return currentDpr;
    }
  };
}
