const FOOD_LABELS = {
  rice: '香喷喷泰米饭',
  meat: '嘎抛辣肉末',
  egg: '焦脆流心蛋',
  cucumber: '脆爽青瓜片',
  curry: '大颗咖喱鱼蛋'
};

const MONTHS_EN = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSpacedText(ctx, text, cx, y, spacing) {
  const chars = Array.from(text);
  let totalW = 0;
  const widths = [];
  for (let i = 0; i < chars.length; i++) {
    const w = ctx.measureText(chars[i]).width;
    widths.push(w);
    totalW += w + (i < chars.length - 1 ? spacing : 0);
  }
  let x = cx - totalW * 0.5;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + spacing;
  }
}

function drawStar(ctx, cx, cy, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = (i % 2 === 0) ? outerR : innerR;
    const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawReceiptPolygon(ctx, rx, ry, rw, rh, teethCount, toothH) {
  const step = rw / teethCount;
  ctx.beginPath();
  ctx.moveTo(rx, ry);
  ctx.lineTo(rx + rw, ry);
  ctx.lineTo(rx + rw, ry + rh);
  for (let i = teethCount; i >= 1; i--) {
    const xRight = rx + i * step;
    const xMid = rx + (i - 0.5) * step;
    const xLeft = rx + (i - 1) * step;
    ctx.lineTo(xRight, ry + rh);
    ctx.lineTo(xMid, ry + rh - toothH);
    ctx.lineTo(xLeft, ry + rh);
  }
  ctx.closePath();
}

function drawBarcode(ctx, x, y, w, h, seedNum) {
  const modules = [];
  let s = (seedNum * 2654435761) >>> 0;
  modules.push(2, 1, 1, 2, 1, 3);
  let sum = 10;
  while (sum < 168) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const bar = 1 + (s % 4);
    const gap = 1 + ((s >>> 4) % 3);
    modules.push(bar, gap);
    sum += bar + gap;
  }
  modules.push(3, 1, 1, 2, 2);
  sum += 9;

  const unit = w / sum;
  let curX = x;
  ctx.fillStyle = '#181513';
  for (let i = 0; i < modules.length; i++) {
    const bw = modules[i] * unit;
    if (i % 2 === 0) {
      ctx.fillRect(curX, y, Math.max(1.5, bw - 0.25), h);
    }
    curX += bw;
  }
}

export function createCardSystem({ rendererRig, rig, storage, audio, bus }) {
  const elModal = document.getElementById('card-modal');
  const elSheet = document.getElementById('card-sheet');
  const elImg = document.getElementById('card-img');
  const elBtnClose = document.getElementById('btn-card-close');
  const elBtnSave = document.getElementById('btn-save');

  function setHint(txt) {
    if (elSheet) elSheet.setAttribute('data-hint', txt || '');
  }

  let lastDataUrl = '';
  let isOpen = false;
  let lastTriggerEl = null;

  function renderReceiptDataUrl() {
    const W = 1080;
    const H = 1520;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    if (!ctx) return '';

    const fontImpact = '"Impact","Arial Black","DIN Condensed","Helvetica Neue","PingFang SC",sans-serif';
    const fontSans = '"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif';
    const fontMono = '"SF Mono","Menlo","Courier New",monospace,' + fontSans;

    // 1. Vibrant Poster Vermilion Red Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#D7261B');
    bgGrad.addColorStop(1, '#C51E14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255, 246, 234, 0.025)';
    for (let i = 0; i < 240; i++) {
      const gx = (i * 211) % W;
      const gy = (i * 337) % H;
      ctx.fillRect(gx, gy, 3, 3);
    }

    // 2. Oversized Stacked White Poster Display Headline
    ctx.save();
    ctx.fillStyle = '#FAF6EE';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.translate(W * 0.5, 48);
    ctx.scale(0.84, 1.12);
    ctx.font = '900 112px ' + fontImpact;
    ctx.fillText('PAD KRA PAO', 0, 0);
    ctx.restore();

    ctx.fillStyle = '#FAF6EE';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '800 64px ' + fontSans;
    ctx.fillText('嘎抛饭喂奶蛙', W * 0.5, 190);

    // 3. 3D Brushed-Metal Thermal Receipt Dispenser Bezel
    const slotX = 88;
    const slotY = 294;
    const slotW = W - 176;
    const slotH = 104;

    ctx.save();
    ctx.shadowColor = 'rgba(20, 6, 4, 0.42)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 12;
    drawRoundRect(ctx, slotX, slotY, slotW, slotH, 18);
    const metalGrad = ctx.createLinearGradient(0, slotY, 0, slotY + slotH);
    metalGrad.addColorStop(0.00, '#E7EAEE');
    metalGrad.addColorStop(0.16, '#C8CDD3');
    metalGrad.addColorStop(0.52, '#A7AEB6');
    metalGrad.addColorStop(0.86, '#7E858D');
    metalGrad.addColorStop(1.00, '#5E646B');
    ctx.fillStyle = metalGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundRect(ctx, slotX + 3, slotY + 3, slotW - 6, slotH - 6, 15);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    const slitX = slotX + 64;
    const slitY = slotY + 54;
    const slitW = slotW - 128;
    const slitH = 18;
    drawRoundRect(ctx, slitX, slitY, slitW, slitH, 8);
    ctx.fillStyle = '#181412';
    ctx.fill();

    // 4. Crisp Thermal Paper Receipt Emerging from Slit
    const rx = 148;
    const ry = slitY + 7;
    const rw = W - 296;
    const rh = 1018;
    const teeth = 26;
    const toothH = 18;

    ctx.save();
    ctx.shadowColor = 'rgba(18, 6, 4, 0.36)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 16;
    drawReceiptPolygon(ctx, rx, ry, rw, rh, teeth, toothH);
    const paperGrad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
    paperGrad.addColorStop(0, '#F5F0E6');
    paperGrad.addColorStop(0.5, '#FAF6EE');
    paperGrad.addColorStop(1, '#EDE6D8');
    ctx.fillStyle = paperGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawReceiptPolygon(ctx, rx, ry, rw, rh, teeth, toothH);
    ctx.clip();

    const exitShadow = ctx.createLinearGradient(0, ry, 0, ry + 56);
    exitShadow.addColorStop(0, 'rgba(22, 17, 15, 0.44)');
    exitShadow.addColorStop(0.45, 'rgba(22, 17, 15, 0.14)');
    exitShadow.addColorStop(1, 'rgba(22, 17, 15, 0)');
    ctx.fillStyle = exitShadow;
    ctx.fillRect(rx, ry, rw, 56);

    const leftCurl = ctx.createLinearGradient(rx, 0, rx + 36, 0);
    leftCurl.addColorStop(0, 'rgba(30, 24, 20, 0.10)');
    leftCurl.addColorStop(1, 'rgba(30, 24, 20, 0)');
    ctx.fillStyle = leftCurl;
    ctx.fillRect(rx, ry, 36, rh);

    const rightCurl = ctx.createLinearGradient(rx + rw - 36, 0, rx + rw, 0);
    rightCurl.addColorStop(0, 'rgba(30, 24, 20, 0)');
    rightCurl.addColorStop(1, 'rgba(30, 24, 20, 0.12)');
    ctx.fillStyle = rightCurl;
    ctx.fillRect(rx + rw - 36, ry, 36, rh);

    // 5. Receipt Top Spaced Kicker
    ctx.fillStyle = '#1B1715';
    ctx.textBaseline = 'top';
    ctx.font = '800 26px ' + fontSans;
    drawSpacedText(ctx, 'BANGKOK STREET DINER', W * 0.5, ry + 30, 6);
    ctx.font = '700 22px ' + fontSans;
    drawSpacedText(ctx, 'NAIWA TABLE NO.05', W * 0.5, ry + 64, 5);

    // 6. Poster-Red Hero Graphic Frame with Live 3D Table Snapshot
    const hx = rx + 40;
    const hy = ry + 104;
    const hw = rw - 80;
    const hh = 446;

    ctx.fillStyle = '#D12419';
    ctx.fillRect(hx, hy, hw, hh);

    ctx.save();
    ctx.fillStyle = '#FAF6EE';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.translate(W * 0.5, hy + 12);
    ctx.scale(0.82, 1.05);
    ctx.font = '900 52px ' + fontImpact;
    ctx.fillText("NAIWA'S POV", 0, 0);
    ctx.restore();

    const { renderer, camera } = rendererRig;
    const savedPos = camera.position.clone();
    const savedQuat = camera.quaternion.clone();
    const savedAspect = camera.aspect;

    const snapX = hx + 22;
    const snapY = hy + 76;
    const snapW = hw - 44;
    const snapH = hh - 134;

    camera.position.set(0.04, 0.56, 0.68);
    camera.lookAt(0.02, 0.14, -0.05);
    camera.aspect = snapW / snapH;
    camera.updateProjectionMatrix();
    renderer.render(rig.scene, camera);

    ctx.save();
    drawRoundRect(ctx, snapX, snapY, snapW, snapH, 10);
    ctx.fillStyle = '#24201C';
    ctx.fill();
    ctx.clip();
    try {
      ctx.drawImage(renderer.domElement, snapX, snapY, snapW, snapH);
    } catch (_) {}
    ctx.restore();

    camera.position.copy(savedPos);
    camera.quaternion.copy(savedQuat);
    camera.aspect = savedAspect;
    camera.updateProjectionMatrix();
    renderer.render(rig.scene, camera);

    ctx.fillStyle = '#181412';
    ctx.font = '800 30px ' + fontSans;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('ผัดกะเพรา · 曼谷街边干饭实录', snapX, snapY + snapH + 13);

    const st = storage.get();
    ctx.textAlign = 'right';
    ctx.font = '800 28px ' + fontMono;
    ctx.fillText('#' + String(Math.max(1, st.sessions)).padStart(3, '0'), snapX + snapW, snapY + snapH + 14);

    // 7. Crisp Rule + Editorial Asymmetric Stats + 5-Star Rating
    const rule1Y = hy + hh + 24;
    ctx.fillStyle = '#1B1715';
    ctx.fillRect(hx + 24, rule1Y, hw - 48, 3);

    const favKey = storage.getFavoriteFood();
    const favName = FOOD_LABELS[favKey] || '嘎抛辣肉末';
    const title = storage.getTitle();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1B1715';
    ctx.font = '800 38px ' + fontSans;
    ctx.fillText('已投喂 ' + st.bites + ' 口  ·  光盘 ' + st.clears + ' 盘', hx + 12, rule1Y + 22);

    ctx.font = '700 30px ' + fontSans;
    ctx.fillStyle = '#4A413B';
    ctx.fillText('本桌偏爱：' + favName, hx + 12, rule1Y + 74);

    const filledStars = Math.min(5, Math.max(3, 2 + Math.ceil(st.bites / 8) + (st.clears > 0 ? 1 : 0)));
    const starBaseX = hx + hw - 178;
    const starY = rule1Y + 88;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i < filledStars ? '#1B1715' : 'rgba(27, 23, 21, 0.22)';
      drawStar(ctx, starBaseX + i * 36, starY, 14, 6);
    }

    const d = new Date();
    const dayStr = d.getDate() + ' ' + MONTHS_EN[d.getMonth()] + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    const metaY = rule1Y + 128;
    ctx.fillStyle = '#1B1715';
    ctx.font = '600 28px ' + fontMono;
    ctx.textAlign = 'left';
    ctx.fillText(dayStr + '  ·  ' + title, hx + 12, metaY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#D12419';
    ctx.font = '700 28px ' + fontMono;
    ctx.fillText((st.totalSpent || 0).toLocaleString() + ' 奶币', hx + hw - 12, metaY);

    const rule2Y = metaY + 42;
    ctx.fillStyle = 'rgba(27, 23, 21, 0.35)';
    ctx.fillRect(hx + 12, rule2Y, hw - 24, 2);

    // 8. Full-Width Crisp Vertical Barcode
    const bcY = rule2Y + 20;
    drawBarcode(ctx, hx + 8, bcY, hw - 16, 118, st.bites * 31 + st.clears * 7 + d.getDate());

    // 9. Bold Slanted Ticket Callout above Serrated Teeth
    ctx.save();
    ctx.fillStyle = '#1B1715';
    ctx.font = 'italic 800 26px ' + fontSans;
    ctx.textAlign = 'center';
    ctx.fillText('FEED NAIWA EVERYDAY', W * 0.5, bcY + 134);
    ctx.font = '700 23px ' + fontSans;
    ctx.fillStyle = '#4A413B';
    ctx.fillText('Pad Kra Pao · 嘎抛饭喂奶蛙', W * 0.5, bcY + 166);
    ctx.restore();

    ctx.restore(); // End receipt clip

    // 10. Clean White Underlined Poster Signature at Bottom
    const footText = 'PAD KRA PAO  ·  NAIWA STREET DINER';
    ctx.fillStyle = '#FAF6EE';
    ctx.font = '800 30px ' + fontSans;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(footText, W * 0.5, ry + rh + 30);
    const fw = ctx.measureText(footText).width;
    ctx.fillRect((W - fw) * 0.5, ry + rh + 68, fw, 4);

    try {
      return c.toDataURL('image/jpeg', 0.90);
    } catch (_) {
      return '';
    }
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    lastTriggerEl = document.activeElement;
    bus.emit('loop:pause', true);

    lastDataUrl = renderReceiptDataUrl();
    if (elImg && lastDataUrl) elImg.src = lastDataUrl;
    setHint('点击下方保存，或直接长按图片存相册');
    if (elBtnSave) {
      elBtnSave.classList.remove('is-saved');
      elBtnSave.textContent = '保存战绩卡';
    }
    if (elModal) elModal.classList.add('is-open');
    if (elBtnSave) elBtnSave.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    if (elModal) elModal.classList.remove('is-open');
    bus.emit('loop:pause', false);
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    if (parts.length < 2) return null;
    const bin = window.atob(parts[1]);
    const len = bin.length;
    const arr = new Uint8Array(len);
    for (let i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: 'image/jpeg' });
  }

  function onSaveSuccess(hintMsg, toastMsg) {
    if (elBtnSave) {
      elBtnSave.classList.add('is-saved');
      elBtnSave.textContent = '保存成功';
    }
    setHint(hintMsg || '战绩卡保存成功');
    audio.saveOk();
    bus.emit('hud:toast', { text: toastMsg || '战绩卡保存成功', duration: 2600 });
  }

  function onFallbackLongPress() {
    setHint('当前内置浏览器请直接长按上方图片保存');
    bus.emit('hud:toast', { text: '请长按上方战绩卡图片保存到相册', duration: 2800 });
  }

  function triggerBlobAnchorDownload(blob) {
    if (!window.URL || typeof window.URL.createObjectURL !== 'function') {
      onFallbackLongPress();
      return;
    }
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PadKraPao-Naiwa-' + Date.now() + '.jpg';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => { window.URL.revokeObjectURL(url); }, 8000);
    onSaveSuccess('已保存战绩卡（如在内置浏览器也可长按图片）', '战绩卡保存成功');
  }

  function triggerBrowserSave() {
    try {
      const blob = dataUrlToBlob(lastDataUrl);
      if (!blob) {
        onFallbackLongPress();
        return;
      }
      const ua = navigator.userAgent || '';
      const isIOSOrWeChat = /iPhone|iPad|iPod|MicroMessenger/i.test(ua);
      if (isIOSOrWeChat && navigator.canShare && typeof File === 'function') {
        const file = new File([blob], 'PadKraPao-Naiwa.jpg', { type: 'image/jpeg' });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'Pad Kra Pao 战绩卡' }).then(() => {
            onSaveSuccess('战绩卡保存成功', '战绩卡保存成功');
          }, (err) => {
            if (err && err.name === 'AbortError') return;
            triggerBlobAnchorDownload(blob);
          });
          return;
        }
      }
      triggerBlobAnchorDownload(blob);
    } catch (_) {
      onFallbackLongPress();
    }
  }

  function handleSave() {
    audio.unlock();
    if (!lastDataUrl) return;
    try {
      const mt = window.xhs && window.xhs.miniTool;
      if (mt && typeof mt.saveImageToPhotosAlbum === 'function') {
        const res = mt.saveImageToPhotosAlbum({
          filePath: lastDataUrl,
          base64: lastDataUrl,
          success: () => onSaveSuccess('已保存到系统相册', '战绩卡已保存到相册'),
          fail: triggerBrowserSave
        });
        if (res && typeof res.then === 'function') {
          res.then(() => onSaveSuccess('已保存到系统相册', '战绩卡已保存到相册'), triggerBrowserSave);
        }
        return;
      }
    } catch (_) {}
    triggerBrowserSave();
  }

  if (elBtnClose) elBtnClose.addEventListener('click', close);
  if (elBtnSave) elBtnSave.addEventListener('click', handleSave);
  if (elModal) {
    elModal.addEventListener('click', (e) => {
      if (e.target === elModal) close();
    });
  }

  bus.on('card:open', open);

  return {
    open,
    close,
    isOpen() { return isOpen; },
    getLastDataUrl() { return lastDataUrl; }
  };
}
