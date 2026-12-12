import { Raycaster, Plane, Vector2, Vector3 } from 'three';

export function createInputSystem(canvas, rendererRig, bus) {
  const raycaster = new Raycaster();
  const tablePlane = new Plane(new Vector3(0, 1, 0), 0);
  const ndc = new Vector2();
  const hitPt = new Vector3();

  let activeId = null;
  let downTime = 0;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  let movedMax = 0;
  let locked = false;

  function screenToGround(sx, sy, out) {
    const { width, height } = rendererRig.getSize();
    ndc.x = (sx / Math.max(width, 1)) * 2 - 1;
    ndc.y = -(sy / Math.max(height, 1)) * 2 + 1;
    raycaster.setFromCamera(ndc, rendererRig.camera);
    const res = raycaster.ray.intersectPlane(tablePlane, out);
    if (!res) {
      out.set(0, 0, 0.1);
    }
    return out;
  }

  function computeAim(sx, sy) {
    const { scale } = rendererRig.getSize();
    // Spoon sits 56px above finger; upward drag gets 1.25 vertical gain
    const dyUp = Math.max(0, downY - sy);
    const aimY = sy - 56 * scale - dyUp * 0.25;
    return { x: sx, y: aimY };
  }

  function onPointerDown(e) {
    if (locked || activeId !== null) return;
    if (e.target && e.target !== canvas) return;
    const { width } = rendererRig.getSize();
    // Ignore 16px edge strips reserved for OS back gesture
    if (e.clientX < 16 || e.clientX > width - 16) return;

    e.preventDefault();
    activeId = e.pointerId;
    try { canvas.setPointerCapture(activeId); } catch (_) {}

    const now = performance.now();
    downTime = now;
    lastTime = now;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    movedMax = 0;

    const aim = computeAim(e.clientX, e.clientY);
    screenToGround(aim.x, aim.y, hitPt);
    const rawGround = new Vector3();
    screenToGround(e.clientX, e.clientY, rawGround);

    bus.emit('input:down', {
      x: e.clientX,
      y: e.clientY,
      aimX: aim.x,
      aimY: aim.y,
      ground: hitPt.clone(),
      rawGround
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

    const aim = computeAim(e.clientX, e.clientY);
    screenToGround(aim.x, aim.y, hitPt);

    bus.emit('input:move', {
      x: e.clientX,
      y: e.clientY,
      aimX: aim.x,
      aimY: aim.y,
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
    const isTap = !canceled && elapsed < 220 && movedMax < 10 * scale;

    const rawGround = new Vector3();
    screenToGround(e.clientX, e.clientY, rawGround);

    bus.emit('input:up', {
      x: e.clientX,
      y: e.clientY,
      isTap,
      rawGround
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
    screenToGround
  };
}
