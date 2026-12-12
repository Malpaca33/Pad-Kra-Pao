const FOOD_LABELS = {
  rice: '香喷喷泰米饭',
  meat: '嘎抛辣肉末',
  egg: '焦脆流心蛋',
  cucumber: '脆爽青瓜片',
  curry: '咖喱鱼蛋丸'
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createCardSystem({ rendererRig, rig, storage, audio, bus }) {
  const elModal = document.getElementById('card-modal');
  const elSheet = document.getElementById('card-sheet');
  const elImg = document.getElementById('card-img');
  const elBtnClose = document.getElementById('btn-card-close');
  const elBtnSave = document.getElementById('btn-save');
  const elBtnPost = document.getElementById('btn-post');

  function setHint(txt) {
    if (elSheet) elSheet.setAttribute('data-hint', txt || '');
  }

  let lastDataUrl = '';
  let isOpen = false;
  let lastTriggerEl = null;

  function open() {
    if (isOpen) return;
    isOpen = true;
    lastTriggerEl = document.activeElement;
    bus.emit('loop:pause', true);

    lastDataUrl = renderReceiptDataUrl();
    if (elImg && lastDataUrl) elImg.src = lastDataUrl;
    setHint('');
    if (elBtnSave) {
      elBtnSave.classList.remove('is-saved');
      elBtnSave.textContent = '保存图片';
    }
    if (elModal) elModal.classList.add('is-open');
    if (elBtnPost) elBtnPost.focus();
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

  function renderReceiptDataUrl() {
    const W = 1080;
    const H = 1440;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    if (!ctx) return '';

    // 1. Kraft paper receipt background
    ctx.fillStyle = '#D6BF98';
    ctx.fillRect(0, 0, W, H);

    // Subtle paper grain dots
    ctx.fillStyle = 'rgba(31, 26, 23, 0.035)';
    for (let i = 0; i < 180; i++) {
      const gx = (i * 197) % W;
      const gy = (i * 313) % H;
      ctx.fillRect(gx, gy, 3, 3);
    }

    const pad = 48;
    const fontMain = '"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif';
    const fontNum = '"DIN Alternate","Roboto Condensed",' + fontMain;

    // 2. Header row
    const d = new Date();
    const dateStr = d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
    ctx.fillStyle = '#1F1A17';
    ctx.font = '700 40px ' + fontMain;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText('ผัดกะเพรา · 奶蛙干饭档', pad, pad);
    ctx.textAlign = 'right';
    ctx.font = '700 34px ' + fontNum;
    ctx.fillStyle = 'rgba(31, 26, 23, 0.72)';
    ctx.fillText(dateStr, W - pad, pad + 4);

    // 3. Dashed divider
    ctx.save();
    ctx.strokeStyle = 'rgba(31, 26, 23, 0.4)';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(pad, 114);
    ctx.lineTo(W - pad, 114);
    ctx.stroke();
    ctx.restore();

    // 4. Capture 3D snapshot in same tick using temporary hero camera
    const { renderer, camera } = rendererRig;
    const savedPos = camera.position.clone();
    const savedQuat = camera.quaternion.clone();
    const savedAspect = camera.aspect;

    camera.position.set(0.05, 0.65, 0.66);
    camera.lookAt(0.03, 0.16, -0.04);
    camera.aspect = 984 / 720;
    camera.updateProjectionMatrix();
    renderer.render(rig.scene, camera);

    // Draw into rounded porcelain frame (984x720)
    const fx = pad;
    const fy = 142;
    const fw = 984;
    const fh = 720;
    ctx.save();
    drawRoundRect(ctx, fx, fy, fw, fh, 24);
    ctx.fillStyle = '#F3EAD8';
    ctx.fill();
    ctx.clip();
    try {
      ctx.drawImage(renderer.domElement, fx + 10, fy + 10, fw - 20, fh - 20);
    } catch (_) {}
    ctx.restore();

    // Restore runtime camera immediately and re-render background portrait frame
    camera.position.copy(savedPos);
    camera.quaternion.copy(savedQuat);
    camera.aspect = savedAspect;
    camera.updateProjectionMatrix();
    renderer.render(rig.scene, camera);

    // Frame stroke
    ctx.save();
    drawRoundRect(ctx, fx, fy, fw, fh, 24);
    ctx.strokeStyle = '#1F1A17';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    // 5. Stats block
    const st = storage.get();
    const favKey = storage.getFavoriteFood();
    const favName = FOOD_LABELS[favKey] || '嘎抛辣肉末';
    const title = storage.getTitle();

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(31, 26, 23, 0.65)';
    ctx.font = '500 36px ' + fontMain;
    ctx.fillText('已喂', pad, 924);
    ctx.fillStyle = '#1F1A17';
    ctx.font = '800 96px ' + fontNum;
    ctx.fillText(st.bites + ' 口', pad + 150, 892);

    ctx.fillStyle = 'rgba(31, 26, 23, 0.65)';
    ctx.font = '500 36px ' + fontMain;
    ctx.fillText('最爱', pad, 1044);
    ctx.fillStyle = '#D3432A';
    ctx.font = '800 56px ' + fontMain;
    ctx.fillText(favName, pad + 150, 1028);

    ctx.fillStyle = '#1F1A17';
    ctx.font = '700 38px ' + fontNum;
    ctx.fillText('光盘  ' + st.clears + ' 次', pad, 1134);
    ctx.fillText('奶币消费  ' + (st.totalSpent || 0).toLocaleString(), pad + 380, 1134);

    // Dashed divider 2
    ctx.save();
    ctx.strokeStyle = 'rgba(31, 26, 23, 0.4)';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(pad, 1212);
    ctx.lineTo(W - pad, 1212);
    ctx.stroke();
    ctx.restore();

    // 6. Title & Footer
    ctx.fillStyle = '#1F1A17';
    ctx.font = '700 42px ' + fontMain;
    ctx.fillText('称号：' + title, pad, 1252);

    ctx.fillStyle = 'rgba(31, 26, 23, 0.6)';
    ctx.font = '500 28px ' + fontMain;
    ctx.fillText('小红书搜「嘎抛饭喂奶蛙」', pad, 1344);

    // 7. Red double-ring "光盘" stamp
    ctx.save();
    ctx.translate(W - pad - 110, 1300);
    ctx.rotate(-12 * Math.PI / 180);
    ctx.strokeStyle = '#D3432A';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#D3432A';
    ctx.font = '800 44px ' + fontMain;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('光盘', 0, 2);
    ctx.restore();

    try {
      return c.toDataURL('image/jpeg', 0.88);
    } catch (_) {
      return '';
    }
  }

  function onSaveSuccess() {
    if (elBtnSave) {
      elBtnSave.classList.add('is-saved');
      elBtnSave.textContent = '已保存 ✓';
    }
    setHint('战绩卡已保存到相册');
    audio.saveOk();
  }

  function onFallbackLongPress() {
    setHint('长按图片保存');
  }

  function handleSave() {
    if (!lastDataUrl) return;
    try {
      const mt = window.xhs && window.xhs.miniTool;
      if (mt && typeof mt.saveImageToPhotosAlbum === 'function') {
        const res = mt.saveImageToPhotosAlbum({
          filePath: lastDataUrl,
          base64: lastDataUrl,
          success: onSaveSuccess,
          fail: onFallbackLongPress
        });
        if (res && typeof res.then === 'function') {
          res.then(onSaveSuccess, onFallbackLongPress);
        }
        return;
      }
    } catch (_) {}
    onFallbackLongPress();
  }

  function handlePost() {
    if (!lastDataUrl) return;
    try {
      const mt = window.xhs && window.xhs.miniTool;
      if (mt && typeof mt.postNote === 'function') {
        const st = storage.get();
        const res = mt.postNote({
          title: '我给奶蛙喂了 ' + st.bites + ' 口嘎抛饭！',
          image: lastDataUrl,
          images: [lastDataUrl],
          success: onSaveSuccess,
          fail: onFallbackLongPress
        });
        if (res && typeof res.then === 'function') {
          res.then(onSaveSuccess, onFallbackLongPress);
        }
        return;
      }
    } catch (_) {}
    onFallbackLongPress();
  }

  if (elBtnClose) elBtnClose.addEventListener('click', close);
  if (elBtnSave) elBtnSave.addEventListener('click', handleSave);
  if (elBtnPost) elBtnPost.addEventListener('click', handlePost);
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
