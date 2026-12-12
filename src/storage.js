const STORAGE_KEY = 'naiwa_gapao_v1';
const FOOD_PRIORITY = ['meat', 'egg', 'curry', 'cucumber', 'rice'];

export function createDefaultState() {
  const now = Date.now();
  return {
    v: 4,
    bites: 0,
    byFood: { rice: 0, meat: 0, egg: 0, cucumber: 0, curry: 0 },
    clears: 0,
    bestCombo: 0,
    naiwaCoins: 0,
    totalSpent: 0,
    billsPaid: 0,
    sessions: 1,
    firstTs: now,
    lastTs: now,
    muted: false,
    quality: 'auto',
    onboarded: false
  };
}

function mergeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;
  if (typeof raw.bites === 'number' && raw.bites >= 0) base.bites = Math.floor(raw.bites);
  if (raw.byFood && typeof raw.byFood === 'object') {
    for (let i = 0; i < FOOD_PRIORITY.length; i++) {
      const k = FOOD_PRIORITY[i];
      if (typeof raw.byFood[k] === 'number' && raw.byFood[k] >= 0) {
        base.byFood[k] = Math.floor(raw.byFood[k]);
      }
    }
  }
  if (typeof raw.clears === 'number' && raw.clears >= 0) base.clears = Math.floor(raw.clears);
  if (typeof raw.bestCombo === 'number' && raw.bestCombo >= 0) base.bestCombo = Math.floor(raw.bestCombo);
  if (raw.v >= 4 && typeof raw.naiwaCoins === 'number' && raw.naiwaCoins >= 0) {
    base.naiwaCoins = Math.floor(raw.naiwaCoins);
  } else {
    // New v4 economy starts at 0 coins; players earn bills by tapping the lying Naiwa
    base.naiwaCoins = 0;
  }
  if (typeof raw.totalSpent === 'number' && raw.totalSpent >= 0) base.totalSpent = Math.floor(raw.totalSpent);
  if (typeof raw.billsPaid === 'number' && raw.billsPaid >= 0) base.billsPaid = Math.floor(raw.billsPaid);
  if (typeof raw.sessions === 'number' && raw.sessions >= 0) base.sessions = Math.floor(raw.sessions) + 1;
  if (typeof raw.firstTs === 'number' && raw.firstTs > 0) base.firstTs = raw.firstTs;
  base.lastTs = Date.now();
  if (typeof raw.muted === 'boolean') base.muted = raw.muted;
  if (raw.quality === 'auto' || raw.quality === 'mid' || raw.quality === 'low') base.quality = raw.quality;
  if (typeof raw.onboarded === 'boolean') base.onboarded = raw.onboarded;
  return base;
}

function parseMaybeJson(val) {
  if (!val) return null;
  if (typeof val === 'string') {
    try { return JSON.parse(val); } catch (_) { return null; }
  }
  if (typeof val === 'object') {
    if (typeof val.data === 'string') {
      try { return JSON.parse(val.data); } catch (_) { return null; }
    }
    if (val.data && typeof val.data === 'object') return val.data;
    return val;
  }
  return null;
}

function readLocalFallback() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const str = window.localStorage.getItem(STORAGE_KEY);
      if (str) return parseMaybeJson(str);
    }
  } catch (_) {}
  return null;
}

function writeLocalFallback(jsonStr) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, jsonStr);
    }
  } catch (_) {}
}

export function createStorage() {
  let data = createDefaultState();
  let saveTimer = 0;

  function load() {
    return new Promise((resolve) => {
      let settled = false;
      const done = (raw) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        data = mergeState(raw || readLocalFallback());
        resolve(data);
      };

      const timeoutId = setTimeout(() => done(null), 800);

      try {
        const mt = typeof window !== 'undefined' && window.xhs && window.xhs.miniTool;
        if (mt && typeof mt.getStorage === 'function') {
          let called = false;
          const res = mt.getStorage({
            key: STORAGE_KEY,
            success: (r) => {
              called = true;
              done(parseMaybeJson(r));
            },
            fail: () => {
              called = true;
              done(null);
            }
          });
          if (res && typeof res.then === 'function') {
            res.then((r) => done(parseMaybeJson(r)), () => done(null));
          } else if (!called && res !== undefined) {
            done(parseMaybeJson(res));
          }
          return;
        }
      } catch (_) {}
      done(null);
    });
  }

  function flush() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = 0;
    }
    data.lastTs = Date.now();
    let jsonStr = '';
    try {
      jsonStr = JSON.stringify(data);
    } catch (_) {
      return;
    }
    writeLocalFallback(jsonStr);
    try {
      const mt = typeof window !== 'undefined' && window.xhs && window.xhs.miniTool;
      if (mt && typeof mt.setStorage === 'function') {
        const res = mt.setStorage({
          key: STORAGE_KEY,
          data: jsonStr,
          success: () => {},
          fail: () => {}
        });
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  }

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 1500);
  }

  function getFavoriteFood() {
    let bestKey = 'rice';
    let bestVal = -1;
    for (let i = 0; i < FOOD_PRIORITY.length; i++) {
      const k = FOOD_PRIORITY[i];
      const v = data.byFood[k] || 0;
      if (v > bestVal) {
        bestVal = v;
        bestKey = k;
      }
    }
    return bestKey;
  }

  function getTitle() {
    if (data.bites < 20) return '试吃小客';
    if (data.bites < 80) return '常客';
    if (data.bites < 200) return '档口熟面孔';
    return '老板娘的亲戚';
  }

  return {
    load,
    flush,
    scheduleSave,
    get() { return data; },
    getFavoriteFood,
    getTitle
  };
}
