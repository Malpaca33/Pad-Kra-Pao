"""Atlas painters for the gapao assets. All images are float RGB(A) 0..1, top-first rows."""
import math
import numpy as np
from nwlib import fbm, vnoise, bilin, resize, smoothstep

# ---- atlas layouts (pixel rects x,y,w,h; origin top-left)
FOOD_W = FOOD_H = 1024
FOOD = dict(rice=(0, 0, 256, 256), meat=(256, 0, 256, 256), egg=(512, 0, 256, 256), cuc=(768, 0, 256, 256),
            yolk=(0, 256, 256, 256), sauce=(256, 256, 256, 256), ball=(512, 256, 256, 256),
            box=(768, 256, 256, 256), frog=(0, 512, 256, 256))
FOOD_PAL = ['spoon_pink', 'spoon_pink_hi', 'spoon_pink_dark', 'spoon_yellow', 'eye_green', 'black', 'white', 'mouth_dark', 'gloss_black']
FOOD_PAL_RGB = [(233, 152, 165), (244, 178, 188), (205, 116, 134), (238, 196, 38), (62, 132, 72), (14, 12, 12), (246, 243, 236), (72, 22, 28), (8, 8, 10)]
PLATE_W, PLATE_H = 512, 1024
PLATE = dict(top=(0, 0, 512, 512), bottom=(0, 512, 512, 512))
PROPS_W = PROPS_H = 1024
PROPS = dict(bill_f=(0, 512, 256, 118), bill_b=(0, 630, 256, 118), shadow=(512, 512, 80, 80))
PROPS_PAL = ['rice_white', 'black', 'white']
PROPS_PAL_RGB = [(238, 236, 226), (14, 12, 12), (246, 243, 236)]
PAL_Y0 = {'food': 960, 'props': 400}


def pal_uv(atlas, name):
    """uv (u,v, v up) for the centre of palette swatch."""
    if atlas == 'food':
        k = FOOD_PAL.index(name); x = (k % 32) * 32 + 16; y = 960 + (k // 32) * 32 + 16; W = H = 1024
    else:
        k = PROPS_PAL.index(name); x = 512 + (k % 16) * 16 + 8; y = 620 + (k // 16) * 16 + 8; W = H = 1024
    return (x / W, 1 - y / H)


def cell_uv(atlas, cell, lu, lv):
    """local (lu right 0..1, lv down 0..1) -> atlas uv, 1px inset."""
    d = dict(food=(FOOD, FOOD_W, FOOD_H), plate=(PLATE, PLATE_W, PLATE_H), props=(PROPS, PROPS_W, PROPS_H))[atlas]
    x, y, w, h = d[0][cell]
    lu = np.clip(lu, 0, 1); lv = np.clip(lv, 0, 1)
    px = x + 1 + lu * (w - 2); py = y + 1 + lv * (h - 2)
    return np.stack([px / d[1], 1 - py / d[2]], -1)


def put(atlas_img, rect, img):
    x, y, w, h = rect
    atlas_img[y:y + h, x:x + w, :3] = img[..., :3]


def blobs(img, rng, n, color, rx, ry, soft=0.6, region=None, jitter=0.0):
    H, W = img.shape[:2]
    for _ in range(n):
        cx, cy = rng.random() * W, rng.random() * H
        if region is not None:
            cx, cy = region(rng)
        a = rng.random() * math.pi
        r1 = rng.uniform(*rx) if isinstance(rx, tuple) else rx
        r2 = rng.uniform(*ry) if isinstance(ry, tuple) else ry
        m = int(max(r1, r2)) + 2
        x0, x1, y0, y1 = int(cx) - m, int(cx) + m + 1, int(cy) - m, int(cy) + m + 1
        if x0 < 0 or y0 < 0 or x1 > W or y1 > H:
            continue
        yy, xx = np.mgrid[y0:y1, x0:x1]
        dx, dy = xx - cx, yy - cy
        u = (dx * math.cos(a) + dy * math.sin(a)) / r1
        v = (-dx * math.sin(a) + dy * math.cos(a)) / r2
        d = np.sqrt(u * u + v * v)
        w = np.clip((1 - d) / max(soft, 1e-3), 0, 1)[..., None]
        col = np.asarray(color, float) / 255 * (1 + rng.uniform(-jitter, jitter))
        img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - w) + col * w


def n3(h, w, seed, base, octs=3):
    return fbm(h, w, seed, base, octs)[..., None]


def paint_rice(s=256):
    rng = np.random.default_rng(1)
    img = np.ones((s, s, 3)) * (np.array([238, 235, 222]) / 255) * (0.95 + 0.07 * n3(s, s, 3, 8))
    blobs(img, rng, 520, (205, 198, 180), (3, 5), (1.2, 2.0), 0.9)
    blobs(img, rng, 900, (252, 250, 243), (3, 6), (1.3, 2.2), 0.9)
    return img


def paint_meat(s=256):
    rng = np.random.default_rng(2)
    img = np.ones((s, s, 3)) * (np.array([100, 58, 34]) / 255) * (0.65 + 0.7 * n3(s, s, 5, 10, 4))
    blobs(img, rng, 260, (52, 26, 14), (3, 6), (2, 4), 0.8)
    blobs(img, rng, 220, (150, 92, 52), (2, 5), (2, 3.5), 0.8)
    blobs(img, rng, 48, (118, 172, 58), (6, 9), (2.2, 3.2), 0.5, jitter=0.15)  # green beans
    blobs(img, rng, 30, (214, 48, 30), (4, 6), (3, 4), 0.5)  # chili
    blobs(img, rng, 18, (38, 66, 28), (8, 13), (3, 5), 0.6)  # basil
    return img


def _disc(s):
    yy, xx = np.mgrid[0:s, 0:s]
    return np.sqrt(((xx + 0.5) / s * 2 - 1) ** 2 + ((yy + 0.5) / s * 2 - 1) ** 2)


def paint_egg(s=256):
    d = _disc(s)
    nz = fbm(s, s, 9, 6, 4)
    ang = np.arctan2(*(np.mgrid[0:s, 0:s] - s / 2)) if False else 0
    lace = smoothstep(0.50 + 0.12 * nz, 0.90, d)
    white = np.array([251, 249, 243]) / 255
    gold = np.array([226, 176, 86]) / 255
    brown = np.array([158, 98, 36]) / 255
    img = white * (1 - lace[..., None]) + gold * (lace[..., None]) * (0.7 + 0.3 * nz[..., None])
    img = img * (1 - smoothstep(0.70, 0.95, d + 0.12 * (nz - 0.5))[..., None] * 0.8) + brown * (smoothstep(0.70, 0.95, d + 0.12 * (nz - 0.5))[..., None] * 0.8)
    img *= 0.96 + 0.06 * n3(s, s, 11, 14)
    return np.clip(img, 0, 1)


def paint_cuc(s=256):
    rng = np.random.default_rng(4)
    d = _disc(s)
    nz = fbm(s, s, 7, 8, 3)
    flesh = np.array([196, 222, 150]) / 255 * (0.94 + 0.1 * nz[..., None])
    core = np.array([224, 236, 186]) / 255
    skin = np.array([48, 104, 40]) / 255
    img = flesh.copy()
    cm = smoothstep(0.60, 0.5, d)[..., None]
    img = img * (1 - cm * 0.8) + core * cm * 0.8
    blobs(img, rng, 18, (232, 238, 190), (5, 8), (3, 4.5), 0.6, region=lambda r: tuple(128 + (r.random(2) - .5) * 110))
    rim = smoothstep(0.82, 0.9, d)[..., None]
    img = img * (1 - rim) + skin * rim * (0.85 + 0.3 * nz[..., None])
    return np.clip(img, 0, 1)


def paint_yolk(s=256):
    rng = np.random.default_rng(6)
    d = _disc(s)
    c0 = np.array([255, 150, 24]) / 255; c1 = np.array([226, 92, 8]) / 255
    img = c0 * (1 - d[..., None]) + c1 * d[..., None]
    img *= 0.96 + 0.08 * n3(s, s, 13, 6)
    blobs(img, rng, 14, (22, 18, 16), (6, 9), (3.2, 4.4), 0.45,
          region=lambda r: tuple(128 + (r.random(2) - .5) * 150))
    return np.clip(img, 0, 1)


def paint_sauce(s=256):
    rng = np.random.default_rng(8)
    nz = fbm(s, s, 21, 5, 4)[..., None]
    img = np.array([208, 142, 30]) / 255 * (0.8 + 0.45 * nz)
    blobs(img, rng, 60, (170, 112, 24), (5, 12), (2, 4), 0.7)
    blobs(img, rng, 40, (238, 184, 70), (4, 9), (1.5, 3), 0.7)
    return np.clip(img, 0, 1)


def paint_ball(s=256):
    rng = np.random.default_rng(10)
    nz = fbm(s, s, 33, 8, 4)[..., None]
    img = np.array([226, 164, 46]) / 255 * (0.82 + 0.38 * nz)
    blobs(img, rng, 260, (176, 114, 30), (2, 5), (1.5, 3), 0.7)
    blobs(img, rng, 120, (244, 200, 96), (2, 4), (1.5, 2.5), 0.7)
    return np.clip(img, 0, 1)


def paint_box(s=256):
    rng = np.random.default_rng(12)
    nz = fbm(s, s, 41, 4, 3)[..., None]
    img = np.array([226, 208, 174]) / 255 * (0.93 + 0.12 * nz)
    blobs(img, rng, 300, (205, 184, 148), (6, 18), (0.8, 1.3), 0.9)
    blobs(img, rng, 200, (240, 226, 196), (6, 18), (0.8, 1.3), 0.9)
    return np.clip(img, 0, 1)


def paint_palette(rgbs, sw, W, per_row):
    n = len(rgbs)
    rows = (n + per_row - 1) // per_row
    out = np.zeros((rows * sw, W, 3))
    for k, c in enumerate(rgbs):
        x, y = (k % per_row) * sw, (k // per_row) * sw
        out[y:y + sw, x:x + sw] = np.array(c) / 255
    return out


def build_food_atlas(frog_albedo):
    A = np.ones((FOOD_H, FOOD_W, 3)) * 0.5
    put(A, FOOD['rice'], paint_rice()); put(A, FOOD['meat'], paint_meat()); put(A, FOOD['egg'], paint_egg())
    put(A, FOOD['cuc'], paint_cuc()); put(A, FOOD['yolk'], paint_yolk()); put(A, FOOD['sauce'], paint_sauce())
    put(A, FOOD['ball'], paint_ball()); put(A, FOOD['box'], paint_box())
    put(A, FOOD['frog'], resize(frog_albedo[..., :3], 256, 256))
    pal = paint_palette(FOOD_PAL_RGB, 32, 1024, 32)
    A[960:960 + pal.shape[0]] = pal
    return A


def build_plate_atlas(photo):
    """photo: top-down beige phedmark crop float (H,W,3)."""
    S = 512
    H, W = photo.shape[:2]
    cx, cy, a, b = 358.0, 321.0, 309.0, 276.0
    yy, xx = np.mgrid[0:S, 0:S]
    nx = (xx + 0.5) / S * 2 - 1
    ny = (yy + 0.5) / S * 2 - 1
    r = np.sqrt(nx * nx + ny * ny)
    src = bilin(photo, cx + nx * a, cy + ny * b)
    lum = src.mean(-1)
    sel = (r > 0.45) & (r < 0.62) & (lum > np.percentile(lum[(r > 0.45) & (r < 0.62)], 70))
    clean = src[sel].mean(0)
    shade = 0.985 + 0.03 * fbm(S, S, 51, 3, 3)[..., None]
    m = smoothstep(0.66, 0.74, r)[..., None]
    top = clean * shade * (1 - m) + src * m
    edge = smoothstep(0.985, 1.0, r)[..., None]
    top = top * (1 - edge) + clean * 0.93 * edge
    # bottom: white glaze + grit + red stamp rings
    nz = fbm(S, S, 61, 40, 3)[..., None]
    bot = clean * (0.97 + 0.05 * nz)
    rr = np.sqrt(nx * nx + ny * ny)
    for rad, wd in ((0.30, 0.012), (0.26, 0.008)):
        ring = np.exp(-((rr - rad) / wd) ** 2)[..., None]
        bot = bot * (1 - 0.8 * ring) + np.array([196, 52, 40]) / 255 * 0.8 * ring
    bot = bot * (1 - smoothstep(0.62, 0.70, rr)[..., None] * 0.04)
    A = np.zeros((PLATE_H, PLATE_W, 3))
    A[:512] = np.clip(top, 0, 1); A[512:] = np.clip(bot, 0, 1)
    return A, clean


def _spans(img, thr=0.92):
    lum = img.mean(-1)
    m = lum < thr
    H, W = m.shape
    left = np.where(m.any(1), m.argmax(1), 0).astype(float)
    right = np.where(m.any(1), W - 1 - m[:, ::-1].argmax(1), W - 1).astype(float)
    k = np.ones(15) / 15
    pad = lambda a: np.convolve(np.pad(a, 7, mode='edge'), k, mode='valid')
    left, right = pad(left), pad(right)
    bad = (right - left) < 0.25 * W
    left[bad] = 0; right[bad] = W - 1
    return left, right


def wrap_strip(front, back, w, h, fit=False):
    """orthographic-to-cylinder wrap: u = theta/2pi (theta=0 at +x, front faces +z at 90 deg).
    fit=True remaps each source row to its silhouette span (removes white photo background at the sides)."""
    cols = np.arange(w)
    th = (cols + 0.5) / w * 2 * math.pi
    out = np.zeros((h, w, 3))
    fh, fw = front.shape[:2]
    bh, bw = back.shape[:2]
    ys_f, ys_b = (np.arange(h) + 0.5) / h * fh, (np.arange(h) + 0.5) / h * bh
    if fit:
        lf, rf = _spans(front); lb, rb = _spans(back)
        lf, rf = lf[ys_f.astype(int)], rf[ys_f.astype(int)]
        lb, rb = lb[ys_b.astype(int)], rb[ys_b.astype(int)]
    else:
        lf = lb = np.zeros(h); rf = np.full(h, fw - 1.0); rb = np.full(h, bw - 1.0)
    for j in range(w):
        c = math.cos(th[j])
        if math.sin(th[j]) >= 0:
            fr = 0.5 + 0.5 * c
            out[:, j] = bilin(front, lf + fr * (rf - lf), ys_f)
        else:
            fr = 0.5 - 0.5 * c
            out[:, j] = bilin(back, lb + fr * (rb - lb), ys_b)
    return out


def shadow_cell(n=80):
    d = _disc(n)
    a = np.clip(1 - d, 0, 1)
    a = a * a * (3 - 2 * a)
    return np.repeat(a[..., None], 3, -1)


def build_props_atlas(bill_f, bill_b, chili_f, chili_b, tin_f, tin_b, lime_f, lime_b):
    A = np.ones((PROPS_H, PROPS_W, 3)) * 0.5
    put(A, PROPS['bill_f'], resize(bill_f, 256, 118)); put(A, PROPS['bill_b'], resize(bill_b, 256, 118))
    put(A, PROPS['chili'], wrap_strip(chili_f, chili_b, 256, 272, fit=True))
    put(A, PROPS['tin'], wrap_strip(tin_f, tin_b, 256, 112))
    put(A, PROPS['lime'], wrap_strip(lime_f, lime_b, 256, 288, fit=True))
    pal = paint_palette(PROPS_PAL_RGB, 16, 256, 16)
    A[400:400 + pal.shape[0], 256:512] = pal
    put(A, PROPS['shadow'], shadow_cell(80))
    return A


def build_bg(w=512, h=256):
    rng = np.random.default_rng(77)
    yy, xx = np.mgrid[0:h, 0:w]
    t = yy / h
    img = np.zeros((h, w, 3))
    top = np.array([26, 22, 22]) / 255; bot = np.array([54, 44, 38]) / 255
    img[:] = top * (1 - t[..., None]) + bot * t[..., None]
    # shop awnings / signs
    for k in range(6):
        x0 = int(k * w / 6 + rng.integers(0, 20)); ww = int(rng.integers(50, 80))
        col = [(176, 52, 40), (46, 90, 150), (210, 160, 50), (60, 120, 80), (190, 90, 40), (90, 60, 120)][k]
        y0 = int(rng.integers(30, 90)); hh = int(rng.integers(40, 80))
        img[y0:y0 + hh, x0:x0 + ww] = np.array(col) / 255 * 0.45
    # plastic stools
    for k in range(7):
        cx = int(rng.integers(20, w - 20)); cy = int(h * 0.78 + rng.integers(-8, 10))
        col = [(200, 60, 48), (60, 110, 190), (230, 170, 60)][k % 3]
        m = ((xx - cx) / 26.0) ** 2 + ((yy - cy) / 14.0) ** 2 < 1
        img[m] = np.array(col) / 255 * 0.55
    # warm lamps (bokeh)
    for k in range(18):
        cx, cy = rng.random() * w, rng.random() * h * 0.6
        r = rng.uniform(6, 18)
        d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r
        g = np.clip(1 - d, 0, 1)[..., None] ** 1.5
        img += g * np.array([255, 200, 120]) / 255 * 0.5
    img = img * (0.9 + 0.2 * fbm(h, w, 5, 6, 3)[..., None])
    # box blur for depth-of-field feeling
    k = 3
    pad = np.pad(img, ((k, k), (k, k), (0, 0)), mode='edge')
    acc = np.zeros_like(img)
    for dy in range(2 * k + 1):
        for dx in range(2 * k + 1):
            acc += pad[dy:dy + h, dx:dx + w]
    img = acc / (2 * k + 1) ** 2
    return np.clip(img, 0, 1)


def build_main_atlas(TEX, SLOT):
    A = np.full((1024, 1024, 3), 0.5)
    for nm, (x, y, w, h) in SLOT['main'].items():
        A[y:y + h, x:x + w] = TEX[('main', nm)]
    return A


def build_props_atlas2(TEX, SLOT, bill_f, bill_b):
    A = np.full((1024, 1024, 3), 0.5)
    for nm, (x, y, w, h) in SLOT['props'].items():
        A[y:y + h, x:x + w] = TEX[('props', nm)]
    put(A, PROPS['bill_f'], resize(bill_f, 256, 118)); put(A, PROPS['bill_b'], resize(bill_b, 256, 118))
    put(A, PROPS['shadow'], shadow_cell(80))
    pal = paint_palette(PROPS_PAL_RGB, 16, 256, 16)
    A[620:620 + pal.shape[0], 512:768] = pal
    return A
