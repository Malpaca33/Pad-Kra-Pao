import { Raycaster, Plane, Vector2, Vector3 } from 'three';

export function createInputSystem(canvas, rendererRig, bus) {
  const raycaster = new Raycaster();
  const horizPlane = new Plane(new Vector3(0, 1, 0), 0);
  const ndc = new Vector2();
  const hitPt = new Vector3();

  let activeId = null;
  let activePointerType = 'mouse';
  let downTime = 0;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  let movedMax = 0;
  let locked = false;

  function updateRaycaster(sx, sy) {
    const { width, height } = rendererRig.getSize();
    ndc.x = (sx / Math.max(width, 1)) * 2 - 1;
    ndc.y = -(sy / Math.max(height, 1)) * 2 + 1;
    raycaster.setFromCamera(ndc, rendererRig.camera);
    return raycaster.ray;
  }

  // Clamped plane projection strictly for spoon dragging comfort
  function screenToPlaneY(sx, sy, planeY, out) {
    const ray = updateRaycaster(sx, sy);
    horizPlane.constant = -(planeY || 0);
    const res = ray.intersectPlane(horizPlane, out);
    if (!res) {
      out.set(0, planeY || 0, 0.1);
    }
    out.x = Math.max(-0.48, Math.min(0.48, out.x));
    out.z = Math.max(-0.24, Math.min(0.74, out.z));
    return out;
  }

  // Unclamped plane intersection for accurate tap hit-testing (never maps sky/background onto props)
  function screenToPlaneUnclamped(sx, sy, planeY, out) {
    const ray = updateRaycaster(sx, sy);
    horizPlane.constant = -(planeY || 0);
    const res = ray.intersectPlane(horizPlane, out);
    return Boolean(res);
  }

  function screenToGround(sx, sy, out) {
    return screenToPlaneY(sx, sy, 0, out);
  }

  function computeAim(sx, sy, pointerType) {
    if (pointerType === 'touch') {
      const { scale } = rendererRig.getSize();
      const offset = Math.min(28, 20 * scale);
      return { x: sx, y: sy - offset };
    }
    return { x: sx, y: sy };
  }

  function snapshotRay(sx, sy) {
    const ray = updateRaycaster(sx, sy);
    const rawGround = new Vector3();
    const hasGround = screenToPlaneUnclamped(sx, sy, 0.02, rawGround);
    return {
      rayOrigin: ray.origin.clone(),
      rayDir: ray.direction.clone(),
      rawGround: hasGround ? rawGround : null
    };
  }

  function onPointerDown(e) {
    if (locked || activeId !== null) return;
    if (e.target && e.target !== canvas) return;
    const isTouch = e.pointerType === 'touch';
    const { width } = rendererRig.getSize();
    if (isTouch && (e.clientX < 12 || e.clientX > width - 12)) return;

    e.preventDefault();
    activeId = e.pointerId;
    activePointerType = e.pointerType || 'mouse';
    try { canvas.setPointerCapture(activeId); } catch (_) {}

    const now = performance.now();
    downTime = now;
    lastTime = now;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    movedMax = 0;

    const aim = computeAim(e.clientX, e.clientY, activePointerType);
    screenToPlaneY(aim.x, aim.y, 0.04, hitPt);
    const pick = snapshotRay(e.clientX, e.clientY);

    bus.emit('input:down', {
      x: e.clientX,
      y: e.clientY,
      aimX: aim.x,
      aimY: aim.y,
      pointerType: activePointerType,
      ground: hitPt.clone(),
      rawGround: pick.rawGround,
      rayOrigin: pick.rayOrigin,
      rayDir: pick.rayDir
    });
  }

  function onPointerMove(e) {
    if (activeId === null || e.pointerId !== activeId) return;
    e.preventDefault();
    const now = performance.now();
    const dtMs = Math.max(now - lastTime, 1);
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    const stepPx = Math.hypot(dx, dy);
    const speedPxMs = stepPx / dtMs;
    const distFromDown = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (distFromDown > movedMax) movedMax = distFromDown;

    lastX = e.clientX;
    lastY = e.clientY;
    lastTime = now;

    const aim = computeAim(e.clientX, e.clientY, activePointerType);
    screenToPlaneY(aim.x, aim.y, 0.04, hitPt);

    bus.emit('input:move', {
      x: e.clientX,
      y: e.clientY,
      aimX: aim.x,
      aimY: aim.y,
      pointerType: activePointerType,
      ground: hitPt.clone(),
      stepPx,
      speedPxMs,
      movedMax
    });
  }

  function endPointer(e, canceled) {
    if (activeId === null || e.pointerId !== activeId) return;
    e.preventDefault();
    try { canvas.releasePointerCapture(activeId); } catch (_) {}
    activeId = null;

    const { scale } = rendererRig.getSize();
    const elapsed = performance.now() - downTime;
    const isTap = !canceled && elapsed < 260 && movedMax < 10 * scale;
    const pick = snapshotRay(e.clientX, e.clientY);

    bus.emit('input:up', {
      x: e.clientX,
      y: e.clientY,
      isTap,
      movedMax,
      pointerType: activePointerType,
      rawGround: pick.rawGround,
      rayOrigin: pick.rayOrigin,
      rayDir: pick.rayDir
    });
  }

  function onTouchMove(e) {
    if (e.target === canvas) e.preventDefault();
  }

  canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
  canvas.addEventListener('pointermove', onPointerMove, { passive: false });
  canvas.addEventListener('pointerup', (e) => endPointer(e, false), { passive: false });
  canvas.addEventListener('pointercancel', (e) => endPointer(e, true), { passive: false });
  canvas.addEventListener('touchmove', onTouchMove, { passive: false });

  return {
    setLocked(v) { locked = Boolean(v); },
    screenToGround,
    screenToPlaneY,
    screenToPlaneUnclamped
  };
}
