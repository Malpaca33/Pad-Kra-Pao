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
  const camera = new PerspectiveCamera(fov, 390 / 844, 0.05, 12);

  // Seated-across-the-table perspective (pitch ~34 deg), centered slightly right to balance Carnation (-0.33) & lying Naiwa (+0.35)
  const feedPitchRad = 34 * Math.PI / 180;
  const feedTarget = new Vector3(0.012, 0.078, 0.075);
  const feedDir = new Vector3(0.0, Math.sin(feedPitchRad), Math.cos(feedPitchRad)).normalize();

  // Intimate eye-level perspective for close-up Naiwa reaction (pitch ~15 deg)
  const chatPitchRad = 15 * Math.PI / 180;
  const chatTarget = new Vector3(0.048, 0.190, -0.16);
  const chatDir = new Vector3(0.02, Math.sin(chatPitchRad), Math.cos(chatPitchRad)).normalize();

  const curTarget = feedTarget.clone();
  const curDir = feedDir.clone();
  const spoonFocusTarget = feedTarget.clone();
  const spoonFocusCur = feedTarget.clone();
  let curDist = 2.4;
  let chatBlend = 0;
  let targetChatBlend = 0;
  let spoonZoomTarget = 0;
  let spoonZoomCur = 0;

  let currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = window.innerWidth || 390;
  let height = window.innerHeight || 844;
  let zoomPulse = 0;

  // Exact frustum-fit distances: guarantees BOTH full horizontal tabletop span ([-0.41..+0.43])
  // AND full vertical span (frog head to front curry box & spoon) fit on every phone & desktop aspect ratio.
  function computeFitDistances(aspect) {
    const safeAspect = Math.max(aspect, 0.34);
    const tanV = Math.tan((fov * 0.5) * Math.PI / 180);
    const tanH = tanV * safeAspect;

    const portraitT = Math.max(0, Math.min(1, (0.95 - safeAspect) / 0.45));
    const feedHalfW = 0.345 - portraitT * 0.080;
    const feedDistW = feedHalfW / tanH;
    const feedDistH = 0.355 / tanV;
    const feedD = Math.max(feedDistW, feedDistH);

    const chatHalfW = 0.205 - portraitT * 0.040;
    const chatDistW = chatHalfW / tanH;
    const chatDistH = 0.225 / tanV;
    const chatD = Math.max(chatDistW, chatDistH);

    return { feedD, chatD };
  }

  function applyCamera() {
    const aspect = width / Math.max(height, 1);
    const { feedD, chatD } = computeFitDistances(aspect);

    const t = chatBlend;
    const smoothT = t * t * (3 - 2 * t);

    curTarget.copy(spoonFocusCur).lerp(chatTarget, smoothT);
    curDir.copy(feedDir).lerp(chatDir, smoothT).normalize();

    const effectiveFeedD = feedD * (1 - spoonZoomCur * (1 - smoothT));
    curDist = (effectiveFeedD + (chatD - effectiveFeedD) * smoothT) * (1 - zoomPulse * 0.015);

    camera.aspect = aspect;
    camera.position.copy(curTarget).addScaledVector(curDir, curDist);
    camera.lookAt(curTarget);
    camera.updateProjectionMatrix();
  }

  function resize() {
    const vv = window.visualViewport;
    width = Math.round((vv && vv.width) ? vv.width : (window.innerWidth || 390));
    height = Math.round((vv && vv.height) ? vv.height : (window.innerHeight || 844));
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

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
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

  function setSpoonFocus(worldPos, zoomStrength) {
    if (worldPos && zoomStrength > 0) {
      const aspect = width / Math.max(height, 1);
      const portraitT = Math.max(0, Math.min(1, (0.95 - aspect) / 0.45));
      const gainX = 0.35 + portraitT * 0.23;
      const maxX = 0.14 + portraitT * 0.10;
      const gainZ = 0.26 + portraitT * 0.10;
      const maxZ = 0.11 + portraitT * 0.05;
      const dx = Math.max(-maxX, Math.min(maxX, (worldPos.x - feedTarget.x) * gainX));
      const dy = Math.max(-0.030, Math.min(0.080, (worldPos.y - feedTarget.y) * 0.25));
      const dz = Math.max(-maxZ, Math.min(maxZ, (worldPos.z - feedTarget.z) * gainZ));
      spoonFocusTarget.set(feedTarget.x + dx, feedTarget.y + dy, feedTarget.z + dz);
      spoonZoomTarget = Math.max(0, Math.min(0.26, zoomStrength));
    } else {
      spoonFocusTarget.copy(feedTarget);
      spoonZoomTarget = 0;
    }
  }

  function update(dt) {
    let dirty = false;
    if (Math.abs(chatBlend - targetChatBlend) > 0.0005) {
      const speed = targetChatBlend < chatBlend ? 11.5 : 7.5;
      const k = 1 - Math.exp(-dt * speed);
      chatBlend += (targetChatBlend - chatBlend) * k;
      if (Math.abs(chatBlend - targetChatBlend) <= 0.0005) {
        chatBlend = targetChatBlend;
      }
      dirty = true;
    }
    if (spoonFocusCur.distanceToSquared(spoonFocusTarget) > 0.0000002) {
      const kPos = 1 - Math.exp(-dt * 4.8);
      spoonFocusCur.lerp(spoonFocusTarget, kPos);
      if (spoonFocusCur.distanceToSquared(spoonFocusTarget) <= 0.0000002) {
        spoonFocusCur.copy(spoonFocusTarget);
      }
      dirty = true;
    }
    if (Math.abs(spoonZoomCur - spoonZoomTarget) > 0.0003) {
      const zSpeed = spoonZoomTarget > spoonZoomCur ? 5.2 : 3.6;
      const kZoom = 1 - Math.exp(-dt * zSpeed);
      spoonZoomCur += (spoonZoomTarget - spoonZoomCur) * kZoom;
      if (Math.abs(spoonZoomCur - spoonZoomTarget) <= 0.0003) {
        spoonZoomCur = spoonZoomTarget;
      }
      dirty = true;
    }
    if (dirty) {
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
    setSpoonFocus,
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
