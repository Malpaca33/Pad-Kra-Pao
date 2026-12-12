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

  // Lower, closer, seated-across-the-table perspective (pitch ~33 deg)
  const feedPitchRad = 33 * Math.PI / 180;
  const feedTarget = new Vector3(0.0, 0.085, 0.055);
  const feedDir = new Vector3(0.0, Math.sin(feedPitchRad), Math.cos(feedPitchRad)).normalize();
  const feedBaseDist = 1.66;

  // Intimate eye-level perspective for close-up Naiwa reaction (pitch ~15 deg)
  const chatPitchRad = 15 * Math.PI / 180;
  const chatTarget = new Vector3(0.045, 0.195, -0.16);
  const chatDir = new Vector3(0.02, Math.sin(chatPitchRad), Math.cos(chatPitchRad)).normalize();
  const chatBaseDist = 0.88;

  const curTarget = feedTarget.clone();
  const curDir = feedDir.clone();
  let curDist = feedBaseDist;
  let chatBlend = 0;
  let targetChatBlend = 0;

  let currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = window.innerWidth || 390;
  let height = window.innerHeight || 844;
  let zoomPulse = 0;

  function computeDistScale(aspect) {
    const refAspect = 390 / 844;
    if (aspect < refAspect) {
      return refAspect / Math.max(aspect, 0.35);
    }
    if (aspect > 0.72) {
      return 0.78 + 0.10 * Math.min(aspect - 0.72, 1.2);
    }
    return 1.0 - (aspect - refAspect) * 0.45;
  }

  function applyCamera() {
    const aspect = width / Math.max(height, 1);
    const distScale = computeDistScale(aspect);

    const t = chatBlend;
    const smoothT = t * t * (3 - 2 * t);

    curTarget.copy(feedTarget).lerp(chatTarget, smoothT);
    curDir.copy(feedDir).lerp(chatDir, smoothT).normalize();

    const feedD = feedBaseDist * distScale;
    const chatD = chatBaseDist * (aspect > 0.72 ? 0.92 : Math.max(1.0, distScale * 0.96));
    curDist = (feedD + (chatD - feedD) * smoothT) * (1 - zoomPulse * 0.015);

    camera.aspect = aspect;
    camera.position.copy(curTarget).addScaledVector(curDir, curDist);
    camera.lookAt(curTarget);
    camera.updateProjectionMatrix();
  }

  function resize() {
    width = window.innerWidth || 390;
    height = window.innerHeight || 844;
    document.documentElement.style.setProperty('--vh', (height * 0.01) + 'px');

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

  function setChatMode(enabled) {
    targetChatBlend = enabled ? 1 : 0;
  }

  function update(dt) {
    if (Math.abs(chatBlend - targetChatBlend) > 0.0005) {
      // Exiting closeup moves briskly so returning to the table feels instantaneous
      const speed = targetChatBlend < chatBlend ? 11.5 : 7.5;
      const k = 1 - Math.exp(-dt * speed);
      chatBlend += (targetChatBlend - chatBlend) * k;
      if (Math.abs(chatBlend - targetChatBlend) <= 0.0005) {
        chatBlend = targetChatBlend;
      }
      applyCamera();
    }
  }

  resize();

  return {
    renderer,
    camera,
    baseTarget: feedTarget,
    basePos: camera.position,
    resize,
    setDprCap,
    setZoomPulse,
    setChatMode,
    update,
    getSize() {
      const minDim = Math.min(width, height);
      const uiScale = Math.max(0.85, Math.min(1.45, minDim / 390));
      return { width, height, scale: uiScale, rawScale: width / 390 };
    },
    getDprCap() {
      return currentDpr;
    },
    getChatBlend() {
      return chatBlend;
    }
  };
}
