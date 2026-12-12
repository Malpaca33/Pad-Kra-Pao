"""Process the Tripo GLBs + refined Naiwa into runtime Parts (Y-up metres, local origin bottom-centre)."""
import os, math
import numpy as np
from nwlib import Part, roty, rotz, rotx, smoothstep, rot_to
import tripo

HERE = os.path.dirname(os.path.abspath(__file__))
DROP = os.path.join(HERE, 'tripo_drop')
REFINED = '/Users/mac/Pictures/Naiwa/01_基准/01_奶蛙3D建模/03_成品模型/奶蛙_抱肚_四边面有色_精修版.glb'
F_DISH1 = os.path.join(DROP, 'thai basil pork 3d model.glb')
F_DISH2 = os.path.join(DROP, 'thai basil pork 3d model (1).glb')
F_CURRY = os.path.join(DROP, 'food items 3d model.glb')
F_SPOON = os.path.join(DROP, 'yellow frog 3d model.glb')
F_PACK = os.path.join(DROP, 'packaged food 3d model.glb')

AW = AH = 1024
SLOT = {'main': dict(dish1=(0, 0, 512, 512), dish2=(512, 0, 512, 512), curry=(0, 512, 512, 512), frog=(512, 512, 512, 512)),
        'props': dict(standspoon=(0, 0, 512, 512), pack=(512, 0, 512, 512))}
TEX = {}  # (atlas, slot) -> 512x512x3 float32


def zup2y(p):
    p = np.asarray(p)
    return np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)


def slot_uv(atlas, slot, uv):
    x0, y0, w, h = SLOT[atlas][slot]
    px = x0 + 0.5 + np.clip(uv[:, 0], 0, 1) * (w - 1)
    py = y0 + 0.5 + (1 - np.clip(uv[:, 1], 0, 1)) * (h - 1)
    return np.stack([px / AW, 1 - py / AH], 1)


def down(tex, s=512, sharpen=0.35):
    f = tex.shape[0] // s
    t = tex[:s * f, :s * f].reshape(s, f, s, f, 3).mean((1, 3)).astype(np.float32)
    if sharpen:
        pad = np.pad(t, ((1, 1), (1, 1), (0, 0)), mode='edge')
        bl = sum(pad[dy:dy + s, dx:dx + s] for dy in range(3) for dx in range(3)) / 9.0
        t = np.clip(t + sharpen * (t - bl), 0, 1)
    return t


def to_part(dec, atlas, slot, scale, yfix=None):
    """dec: Z-up decimated (pos,uv,nrm,tris) in normalised units -> Part in metres, Y-up."""
    pos = dec['pos'] * scale
    p = Part(zup2y(pos), dec['tris'], slot_uv(atlas, slot, dec['uv']), nrm=zup2y(dec['nrm']))
    return p


def finalize(parts, offset):
    for p in parts:
        p.pos = p.pos - offset


def sectors(pos_y, c, n):
    ang = np.arctan2(pos_y[:, 2] - c[1], pos_y[:, 0] - c[0])
    return (np.floor((ang + math.pi) / (2 * math.pi) * n + 1e-6).astype(int)) % n


# ------------------------------------------------------------------ dishes
DISH_CFG = {
    0: dict(file=F_DISH1, slot='dish1', scale=0.26, zf=0.232, k=0.5, tgt=dict(plate=600, rice=280, meat=340, egg=320, cuc=80, yolk=120)),
    1: dict(file=F_DISH2, slot='dish2', scale=0.30, zf=0.062, k=1.0, tgt=dict(plate=1000, rice=380, meat=450, egg=380, cuc=90, yolk=130)),
}


def process_dish(which):
    cfg = DISH_CFG[which]
    d = tripo.load_glb(cfg['file'])
    cls, cen, col, yc, cidx = tripo.classify_dish(d, which)
    TEX[('main', cfg['slot'])] = down(d['tex'])
    zf, k, sc = cfg['zf'], cfg['k'], cfg['scale']
    pz = d['pos'][:, 2]
    d['pos'] = d['pos'].copy()
    d['pos'][:, 2] = np.where(pz < zf, pz * k, zf * k + (pz - zf))
    yc_w = yc.copy(); yc_w[2] = zf * k + (yc[2] - zf)
    base = 100 * which
    parts = {}
    plate_d = tripo.decimate(tripo.sub(d, cls == 0), cfg['tgt']['plate'], crease=80)
    parts['plate'] = to_part(plate_d, 'main', cfg['slot'], sc)
    food = []
    zones = {}

    def cls_part(c, tgt, mask=None):
        m = (cls == c) if mask is None else mask
        if m.sum() < 8:
            return None
        return to_part(tripo.decimate(tripo.sub(d, m), tgt, crease=60), 'main', cfg['slot'], sc)

    ctr_xy = lambda m: (np.array([cen[m][:, 0].mean(), cen[m][:, 1].mean()]) * np.array([1, -1]))  # Z-up xy -> Y-up (x,z=-y)
    rice = cls_part(1, cfg['tgt']['rice'])
    rc = ctr_xy(cls == 1)
    rice.attr = 10 + sectors(rice.pos, rc * sc, 8) + base
    meat = cls_part(2, cfg['tgt']['meat'])
    mc = ctr_xy(cls == 2)
    meat.attr = 20 + sectors(meat.pos, mc * sc, 8) + base
    egg = cls_part(3, cfg['tgt']['egg'])
    ec = np.array([yc[0], -yc[1]])
    egg.attr = 30 + sectors(egg.pos, ec * sc, 3) + base
    food += [rice, meat, egg]
    cuc_centers = []
    for i in range(3):
        m = (cls == 4) & (cidx == i)
        cp = cls_part(4, cfg['tgt']['cuc'], m)
        cp.attr = 40 + i + base
        food.append(cp)
        cuc_centers.append((ctr_xy(m) * sc).tolist())
    yolk = cls_part(5, cfg['tgt']['yolk'])
    yolk.attr = 60 + base
    yw = zup2y(np.array([[yc[0], yc[1], yc_w[2]]]) * sc)[0]
    # footprint radii (metres, plate-local, XZ)
    def rad(m, c):
        p = np.stack([cen[m][:, 0], -cen[m][:, 1]], 1) * sc
        return float(np.percentile(np.linalg.norm(p - c * sc, axis=1), 90))
    zones = dict(rice=dict(c=(rc * sc).tolist(), r=rad(cls == 1, rc)), meat=dict(c=(mc * sc).tolist(), r=rad(cls == 2, mc)),
                 egg=dict(c=(ec * sc).tolist(), r=rad(cls == 3, ec)), cucumbers=cuc_centers,
                 yolk=dict(c=[float(yw[0]), float(yw[1]), float(yw[2])]), floorY=float(zf * k * sc))
    # plate bbox centre -> origin
    return dict(plate=parts['plate'], food=food, yolk=yolk, zones=zones, dims=(sc, float(np.ptp(d['pos'][:, 0])) * sc, float(np.ptp(d['pos'][:, 1])) * sc))


# ------------------------------------------------------------------ curry box + ball
def process_curry():
    d = tripo.load_glb(F_CURRY)
    TEX[('main', 'curry')] = down(d['tex'])
    cen, col = tripo.tri_feats(d)
    lum = col.mean(1); mx = col.max(1); mn = col.min(1); sat = (mx - mn) / np.maximum(mx, 1e-3)
    ball = cen[:, 0] > 0.24
    boxr = ~ball
    sauce = boxr & (sat > 0.5) & (lum < 0.70) & (cen[:, 2] > 0.05)
    boxm = boxr & ~sauce
    bx = d['pos'][np.unique(d['tris'][boxr])]
    bw = np.ptp(bx[:, 0]); bd = np.ptp(bx[:, 1])
    s = 0.20 / bw
    ctr = np.array([(bx[:, 0].min() + bx[:, 0].max()) / 2, (bx[:, 1].min() + bx[:, 1].max()) / 2, bx[:, 2].min()])
    out = {}
    for name, m, tgt in (('box', boxm, 520), ('sauce', sauce, 160), ('ball', ball, 100)):
        dd = tripo.sub(d, m)
        dd['pos'] = dd['pos'] - (ctr if name != 'ball' else 0)
        dec = tripo.decimate(dd, tgt, crease=50)
        out[name] = (dec, m)
    box = to_part(out['box'][0], 'main', 'curry', s)
    sp = to_part(out['sauce'][0], 'main', 'curry', s)
    sp.attr = 50
    sauce_top = float(np.percentile(cen[sauce][:, 2] - ctr[2], 90) * s) if sauce.sum() else 0.03
    # ball unit: centred, diameter 0.028
    bdec = out['ball'][0]
    bp = bdec['pos']; bc = (bp.min(0) + bp.max(0)) / 2
    bs = 0.028 / max(np.ptp(bp[:, 0]), np.ptp(bp[:, 1]), np.ptp(bp[:, 2]))
    ballp = dict(pos=(bdec['pos'] - bc) * bs, uv=slot_uv('main', 'curry', bdec['uv']), nrm=zup2y(bdec['nrm']), tris=bdec['tris'])
    ballp['pos'] = zup2y(ballp['pos'])
    return dict(box=box, sauce=sp, ball=ballp, size=(0.20, float(np.ptp(d['pos'][np.unique(d['tris'][boxr])][:, 2]) * s), float(bd * s)), sauceTop=sauce_top)


# ------------------------------------------------------------------ spoon + stand
def process_spoon_stand():
    d = tripo.load_glb(F_SPOON)
    TEX[('props', 'standspoon')] = down(d['tex'])
    cen, col = tripo.tri_feats(d)
    sp_m = cen[:, 0] < 0.08
    out = {}
    # spoon: long axis Y -> +X (head +Y -> +X) ; rotate -90 about Z
    ds = tripo.sub(d, sp_m)
    P = ds['pos']
    R = rotz(-math.pi / 2)
    Pr = P @ R.T
    L = np.ptp(Pr[:, 0]); s = 0.17 / L
    ctr = np.array([(Pr[:, 0].min() + Pr[:, 0].max()) / 2, (Pr[:, 1].min() + Pr[:, 1].max()) / 2, Pr[:, 2].min()])
    ds['pos'] = Pr - ctr
    dec = tripo.decimate(ds, 760, crease=55)
    sp = to_part(dec, 'props', 'standspoon', s)
    # bowl centre: the end (-X) region centroid
    bowl = sp.pos[sp.pos[:, 0] < sp.pos[:, 0].min() + 0.05]
    out['spoon'] = sp
    out['spoon_info'] = dict(bowl=[float(bowl[:, 0].mean()), float(bowl[:, 1].max()), float(bowl[:, 2].mean())],
                             tip=[float(sp.pos[:, 0].min()), 0.0, 0.0], head=[float(sp.pos[:, 0].max()) - 0.02, float(sp.pos[:, 1].max()) * 0.6, 0.0], x=(float(sp.pos[:, 0].min()), float(sp.pos[:, 0].max())))
    # stand
    dt = tripo.sub(d, ~sp_m)
    P = dt['pos']
    h = P[:, 2].max() - P[:, 2].min(); s2 = 0.115 / h
    c2 = np.array([(P[:, 0].min() + P[:, 0].max()) / 2, (P[:, 1].min() + P[:, 1].max()) / 2, P[:, 2].min()])
    dt['pos'] = P - c2
    dec = tripo.decimate(dt, 1000, crease=70)
    out['stand'] = to_part(dec, 'props', 'standspoon', s2)
    return out


# ------------------------------------------------------------------ condiments
def vol_proxy(P, H):
    v = 0.0
    zs = np.linspace(0, H, 24)
    for a, b in zip(zs[:-1], zs[1:]):
        m = (P[:, 1] >= a) & (P[:, 1] < b)
        if m.sum() > 3:
            r = np.percentile(np.hypot(P[m][:, 0], P[m][:, 2]), 80)
            v += math.pi * r * r * (b - a)
    return v


PACK_RECT = {'carnation': (0, 0, 256, 128), 'chili': (0, 128, 256, 256), 'lime': (256, 0, 256, 256)}


def process_pack():
    d = tripo.load_glb(F_PACK)
    cen, col = tripo.tri_feats(d)
    x = cen[:, 0]
    groups = {'carnation': x < -0.22, 'chili': (x >= -0.22) & (x < 0.2), 'lime': x >= 0.2}
    H = {'carnation': 0.100, 'chili': 0.200, 'lime': 0.245}
    Tg = {'carnation': 360, 'chili': 520, 'lime': 600}
    slot = np.full((512, 512, 3), 0.97, np.float32)
    out = {}
    for nm, m in groups.items():
        dd = tripo.sub(d, m)
        P = dd['pos']
        c = P.mean(0)
        u, sv, vt = np.linalg.svd(P - c, full_matrices=False)
        ax = vt[0] if abs(vt[0][2]) > 0.5 else np.array([0, 0, 1.0])
        if ax[2] < 0:
            ax = -ax
        tilt = math.degrees(math.acos(min(1, ax[2])))
        if 0.8 < tilt < 12:
            P = (P - c) @ rot_to(ax, (0, 0, 1)).T + c
        zh = P[:, 2].max() - P[:, 2].min()
        s = H[nm] / zh
        cxy = np.array([(P[:, 0].min() + P[:, 0].max()) / 2, (P[:, 1].min() + P[:, 1].max()) / 2, P[:, 2].min()])
        dd['pos'] = P - cxy
        x0, y0, w, h = PACK_RECT[nm]
        strip = tripo.bake_cyl(dict(pos=dd['pos'], tris=dd['tris'], uv=dd['uv']), d['tex'], zh, w, h)
        slot[y0:y0 + h, x0:x0 + w] = strip
        dec = tripo.decimate(dd, Tg[nm], crease=50)
        cd = tripo.cyl_uv(dec, zh, (PACK_RECT[nm][0] + 512, PACK_RECT[nm][1], w, h))
        # flat lid: collapse the top-cap UVs onto one texel (median of the strip's top row) so no streaks
        rmax = np.hypot(cd['pos'][:, 0], cd['pos'][:, 1]).max()
        cap = (cd['pos'][:, 2] > 0.985 * zh) & (np.hypot(cd['pos'][:, 0], cd['pos'][:, 1]) < 0.9 * rmax)
        med = np.median(strip[0], axis=0)
        cx_, cy_ = x0 + w // 2, y0 + 1
        slot[cy_ - 1:cy_ + 2, cx_ - 2:cx_ + 3] = med
        cd['uv'][cap] = [(PACK_RECT[nm][0] + 512 + w // 2 + 0.5) / AW, 1 - (y0 + 1.5) / AH]
        part = Part(zup2y(cd['pos'] * s), cd['tris'], cd['uv'], nrm=zup2y(cd['nrm']))
        out[nm] = dict(part=part, tilt=tilt, scale=s, vol=vol_proxy(part.pos, H[nm]), dia=float(2 * np.percentile(np.hypot(part.pos[:, 0], part.pos[:, 2]), 97)))
    TEX[('props', 'pack')] = slot
    return out


# ------------------------------------------------------------------ refined Naiwa
def process_frog(target=4500, height=0.30):
    d = tripo.load_glb(REFINED)
    TEX[('main', 'frog')] = down(d['tex'])
    P = d['pos']
    zmin, zmax = P[:, 2].min(), P[:, 2].max()
    s = height / (zmax - zmin)
    feet = P[P[:, 2] < zmin + 0.02]
    ctr = np.array([(P[:, 0].min() + P[:, 0].max()) / 2, (P[:, 1].min() + P[:, 1].max()) / 2, zmin])
    cen, col = tripo.tri_feats(d)
    # eyes: teal iris in head region
    head = cen[:, 2] > zmin + 0.80 * (zmax - zmin)
    teal = head & (col[:, 1] > col[:, 0] + 0.15) & (col[:, 2] > col[:, 0] + 0.05)
    eyes = []
    for sgn in (-1, 1):
        m = teal & (np.sign(cen[:, 0] - ctr[0]) == sgn)
        if m.sum() > 3:
            c = cen[m].mean(0)
            eyes.append((np.array([(c[0] - ctr[0]), (c[1] - ctr[1]), c[2] - zmin]) * s, float(np.percentile(np.linalg.norm(cen[m] - c, axis=1), 90) * s), int(m.sum())))
            craw = c
    if len(eyes) == 1:
        e = eyes[0][0].copy(); e[0] = -e[0]
        eyes.append((e, eyes[0][1], eyes[0][2]))
    near = np.linalg.norm(cen - craw, axis=1) < 0.5 * eyes[0][1] / s
    lum_t = col.mean(1)
    k = np.where(near)[0][np.argmin(lum_t[near])]
    uvc = d['uv'][d['tris'][k]].mean(0)
    dark_uv = tuple(slot_uv('main', 'frog', uvc[None])[0])
    dd = dict(pos=(P - ctr), uv=d['uv'], tris=d['tris'], tex=None)
    dec = tripo.decimate(dd, target, crease=65)
    part = to_part(dec, 'main', 'frog', s)
    return dict(part=part, eyes=eyes, dark_uv=dark_uv, scale=s, ctr=ctr)
