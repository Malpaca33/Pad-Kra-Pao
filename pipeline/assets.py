"""Geometry builders for A02-A12. Y-up metres; every builder returns Parts (local coords unless stated)."""
import math
import numpy as np
from nwlib import *
import tex
from tex import pal_uv, cell_uv

TAU = 2 * math.pi


def join(parts):
    pos, tris, uv, grp, attr, off, g0 = [], [], [], [], [], 0, 0
    for p in parts:
        pos.append(p.pos); tris.append(p.tris + off); uv.append(p.uv); grp.append(p.grp + g0); attr.append(p.attr)
        off += len(p.pos); g0 += int(p.grp.max()) + 1
    return Part(np.concatenate(pos), np.concatenate(tris), np.concatenate(uv), np.concatenate(grp), np.concatenate(attr))


def flat_color(part, atlas, name):
    uv = pal_uv(atlas, name)
    part.uv = np.tile(np.array(uv), (len(part.pos), 1))
    return part


# ------------------------------------------------------------ plates
PORC_R = 0.1325


def porcelain():
    prof = [(0, 0.0120), (0.060, 0.0120), (0.082, 0.0130), (0.098, 0.0165), (0.112, 0.0215), (0.124, 0.0245),
            (0.1295, 0.0252), (0.1320, 0.0235), (0.1320, 0.0235), (0.1318, 0.0205), (0.120, 0.0150),
            (0.080, 0.0060), (0.058, 0.0020), (0.055, 0.0), (0.047, 0.0), (0.045, 0.0045), (0, 0.0050)]
    p = lathe(prof, 48, hard=[8]).closed()
    K = len(prof); seg1 = 49
    top = (np.arange(len(p.pos)) // seg1) < 8
    S = 2 * PORC_R
    lu = p.pos[:, 0] / S + 0.5; lv = p.pos[:, 2] / S + 0.5
    uvt = cell_uv('plate', 'top', lu, lv); uvb = cell_uv('plate', 'bottom', lu, lv)
    p.uv = np.where(top[:, None], uvt, uvb)
    return p


def steel_oval():
    prof = [(0, 0.0), (0.118, 0.0), (0.132, 0.004), (0.147, 0.0185), (0.1500, 0.0205), (0.1505, 0.0225), (0.1492, 0.0243),
            (0.1470, 0.0246), (0.1450, 0.0236), (0.1405, 0.0215), (0.1250, 0.0100), (0.1130, 0.0052), (0.1000, 0.0048), (0, 0.0048)]
    p = lathe(prof, 48).closed()
    p.xform(None, (0, 0, 0), (1, 1, 0.70))
    p.uv = np.stack([p.pos[:, 0] / 0.30 + 0.5, p.pos[:, 2] / 0.21 + 0.5], 1)
    return p


# ------------------------------------------------------------ box
def curry_box():
    rings = [((0.090, 0.060, 0.012), 0.000), ((0.097, 0.067, 0.014), 0.006), ((0.099, 0.069, 0.015), 0.044),
             ((0.102, 0.072, 0.016), 0.0485), ((0.102, 0.072, 0.016), 0.0505), ((0.0985, 0.0685, 0.015), 0.0505),
             ((0.0955, 0.0655, 0.014), 0.0485), ((0.092, 0.062, 0.013), 0.040), ((0.0875, 0.0575, 0.0125), 0.006),
             ((0.080, 0.050, 0.010), 0.004)]
    lf = loft_rings([r for r, _ in rings], [y for _, y in rings], hard=[3, 6])
    n = 33
    # caps
    pos = lf.pos.copy()
    c0 = len(pos)
    pos = np.vstack([pos, [0, 0.0, 0], [0, 0.004, 0]])
    tris = [lf.tris]
    r0 = np.arange(33); rN = (len(rings) - 1) * 33 + np.arange(33)
    cap0 = np.stack([np.full(32, c0), r0[:32], r0[1:]], 1)
    cap1 = np.stack([np.full(32, c0 + 1), rN[:32], rN[1:]], 1)
    uv = np.zeros((len(pos), 2))
    grp = np.concatenate([lf.grp, [0, 0]])
    p = Part(pos, np.concatenate([lf.tris, cap0, cap1]), uv, grp).closed()
    lu = (np.arange(len(pos)) % 33) / 32.0
    ring_id = np.arange(len(pos)) // 33
    # planar for caps; wall: u around, v by height
    yv = pos[:, 1] / 0.0505
    u = np.where(ring_id < len(rings), lu, pos[:, 0] / 0.2 + 0.5)
    v = np.where(ring_id < len(rings), 1 - yv, pos[:, 2] / 0.14 + 0.5)
    p.uv = cell_uv('food', 'box', u, v)
    return p


# ------------------------------------------------------------ food on plates
def lump(th, a, b):
    return 0.5 * np.sin(3 * th + a) + 0.5 * np.sin(5 * th + b)


def rice_y(floor, H, R, x, z, c):
    rho = np.sqrt((x - c[0]) ** 2 + (z - c[1]) ** 2)
    t = np.clip(rho / R, 0, 1)
    return floor + H * (1 - t ** 2.2) ** 0.6


def food_rice(c, R, H, floor, plate_i, seed):
    def fn(U, V):
        th = U * TAU
        rho = R * (1 + 0.08 * lump(th, seed, seed * 2)) * V ** 0.85
        x = c[0] + rho * np.cos(th); z = c[1] + rho * np.sin(th)
        y = rice_y(floor, H, R, x, z, c) + 0.0022 * np.sin(7 * th + 9 * V + seed) * np.sin(np.pi * np.clip(V, 0, 1)) + 0.0004
        return np.stack([x, y, z], -1)
    p = surf(fn, 32, 6).up()
    th = p.uv[:, 0] * TAU
    p.attr = (1 * 10 + (np.floor(p.uv[:, 0] * 8 + 1e-6).astype(int) % 8)) + 100 * plate_i
    p.uv = cell_uv('food', 'rice', (p.pos[:, 0] - c[0]) / (2.2 * R) + 0.5, (p.pos[:, 2] - c[1]) / (2.2 * R) + 0.5)
    return p


def food_meat(c, a, b, rot, H, floor, plate_i, seed):
    cr, sr = math.cos(rot), math.sin(rot)

    def fn(U, V):
        th = U * TAU
        w = 1 + 0.10 * np.sin(3 * th + seed) + 0.06 * np.sin(5 * th + 2 * seed)
        k = V ** 0.8
        lx, lz = a * w * k * np.cos(th), b * w * k * np.sin(th)
        x = c[0] + lx * cr - lz * sr; z = c[1] + lx * sr + lz * cr
        dome = H * (1 - V ** 2.0) ** 0.55
        bump = 0.0035 * np.sin(11 * th + 6 * V + seed) * np.sin(7 * V * 3 + th) * np.sin(np.pi * V) ** 0.5
        y = floor + 0.0006 + dome + bump
        return np.stack([x, y, z], -1)
    p = surf(fn, 32, 5).up()
    p.attr = (2 * 10 + (np.floor(p.uv[:, 0] * 8 + 1e-6).astype(int) % 8)) + 100 * plate_i
    p.uv = cell_uv('food', 'meat', (p.pos[:, 0] - c[0]) / (2.2 * a) + 0.5, (p.pos[:, 2] - c[1]) / (2.2 * a) + 0.5)
    return p


EGG_R = 0.0525


def egg_top(floor, rc, rR, rH, ec, x, z):
    base = np.maximum(floor, rice_y(floor, rH, rR, x, z, rc)) + 0.0028
    rho = np.sqrt((x - ec[0]) ** 2 + (z - ec[1]) ** 2)
    return base + 0.0035 * np.clip(1 - rho / 0.024, 0, 1) ** 1.5


def food_egg(ec, floor, rc, rR, rH, plate_i, seed):
    def fn(U, V):
        th = U * TAU
        w = 1 + 0.07 * np.sin(7 * th + 1.3 + seed) + 0.05 * np.sin(11 * th + 0.4) + 0.035 * np.sin(17 * th + seed)
        rho = EGG_R * w * V
        x = ec[0] + rho * np.cos(th); z = ec[1] + rho * np.sin(th)
        y = egg_top(floor, rc, rR, rH, ec, x, z)
        ruffle = 0.0042 * np.sin(9 * th + seed) * smoothstep(0.78, 1.0, V) + 0.0025 * np.sin(23 * th) * smoothstep(0.9, 1.0, V)
        y = y + ruffle - 0.0012 * smoothstep(0.95, 1.0, V)
        return np.stack([x, y, z], -1)
    p = surf(fn, 44, 7).up()
    p.attr = (3 * 10 + (np.floor(p.uv[:, 0] * 3 + 1e-6).astype(int) % 3)) + 100 * plate_i
    p.uv = cell_uv('food', 'egg', (p.pos[:, 0] - ec[0]) / (2 * EGG_R * 1.12) + 0.5, (p.pos[:, 2] - ec[1]) / (2 * EGG_R * 1.12) + 0.5)
    return p


def food_yolk(yc, floor, rc, rR, rH, ec, plate_i):
    R, Hd = 0.0168, 0.0115
    prof = [(0, Hd), (0.38 * R, Hd * 0.94), (0.72 * R, Hd * 0.74), (0.93 * R, Hd * 0.36), (R, 0.0)]
    p = lathe(prof, 20)
    base = float(egg_top(floor, rc, rR, rH, ec, np.array(yc[0]), np.array(yc[1]))) - 0.0006
    p.xform(None, (yc[0], base, yc[1]))
    p.up()
    p.attr = 6 * 10 + 100 * plate_i
    p.uv = cell_uv('food', 'yolk', (p.pos[:, 0] - yc[0]) / (2 * R) + 0.5, (p.pos[:, 2] - yc[1]) / (2 * R) + 0.5)
    return p


def food_cuc(c, rot, tilt, floor, plate_i, idx):
    a, b, t = 0.0265, 0.0188, 0.0046
    prof = [(0, t), (0.88, t), (1.0, 0.55 * t), (1.0, 0.0)]
    p = lathe(prof, 18)
    p.uv = cell_uv('food', 'cuc', p.pos[:, 0] * 0.5 + 0.5, p.pos[:, 2] * 0.5 + 0.5)
    p.xform(None, (0, 0, 0), (a, 1, b))
    p.xform(rotz(tilt) @ roty(rot), (c[0], floor + 0.0004 + 0.003 * math.sin(tilt) * 3, c[1]))
    p.up()
    p.attr = 4 * 10 + idx + 100 * plate_i
    return p


PLATE_LAYOUT = {
    0: dict(floor=0.0120, rice=((-0.020, 0.012), 0.058, 0.034), egg=(-0.022, -0.004), yolk=(-0.017, -0.009),
            meat=((0.040, -0.052), 0.052, 0.030, -0.25, 0.020),
            cuc=[((-0.084, -0.056), 0.35, 0.10), ((-0.098, -0.024), -0.25, -0.12), ((-0.102, 0.012), 0.1, 0.09)]),
    1: dict(floor=0.0050, rice=((-0.070, 0.002), 0.056, 0.034), egg=(-0.072, -0.004), yolk=(-0.068, -0.009),
            meat=((0.046, 0.022), 0.062, 0.040, 0.18, 0.020),
            cuc=[((-0.010, -0.058), 0.25, 0.10), ((0.014, -0.064), -0.05, -0.1), ((0.038, -0.058), -0.35, 0.12)]),
}


def plate_food(i, origin):
    L = PLATE_LAYOUT[i]
    f = L['floor']; rc, rR, rH = L['rice']
    rice = food_rice(rc, rR, rH, f, i, 3 + i * 5)
    mc, ma, mb, mr, mh = L['meat']
    meat = food_meat(mc, ma, mb, mr, mh, f, i, 4 + i)
    egg = food_egg(L['egg'], f, rc, rR, rH, i, 2 + i)
    yolk = food_yolk(L['yolk'], f, rc, rR, rH, L['egg'], i)
    cucs = [food_cuc(c, r, t, f, i, k) for k, (c, r, t) in enumerate(L['cuc'])]
    food = [rice, meat, egg] + cucs
    for p in food + [yolk]:
        p.xform(None, origin)
    return food, yolk


# ------------------------------------------------------------ curry
def sauce_and_balls(box_origin):
    n = 32
    rr = rrect(0.0895, 0.0595, 0.013, n)
    ring = np.column_stack([rr[:, 0], np.full(n, 0.0250), rr[:, 1]])
    pos = np.vstack([ring, ring[:1], [[0, 0.0250, 0]]])
    c = n + 1
    tris = [(c, k, k + 1) for k in range(n)]
    p = Part(pos, tris).up()
    p.attr = 5 * 10
    p.uv = cell_uv('food', 'sauce', p.pos[:, 0] / 0.2 + 0.5, p.pos[:, 2] / 0.14 + 0.5)
    p.xform(None, box_origin)
    rng = np.random.default_rng(5)
    balls = []
    slots = [(-0.052, -0.026), (0.0, -0.028), (0.052, -0.024), (-0.050, 0.027), (0.002, 0.026), (0.052, 0.028)]
    for k, (bx, bz) in enumerate(slots):
        e = ellipsoid((0, 0, 0), (0.014, 0.0135, 0.014), seg=14, rings=9)
        e.uv = cell_uv('food', 'ball', e.uv[:, 0], e.uv[:, 1])
        e.xform(roty(rng.random() * TAU), (bx + rng.uniform(-.004, .004), 0.0250 + 0.0078, bz + rng.uniform(-.003, .003)))
        e.xform(None, box_origin)
        e.attr = k
        balls.append(e)
    return p, balls, [np.array([b.pos[:, 0].mean(), b.pos[:, 1].mean(), b.pos[:, 2].mean()]) for b in balls]


# ------------------------------------------------------------ spoon (local: bowl -X, head +X, lying flat)
SP_X0, SP_X1 = -0.085, 0.060


def spoon():
    parts = []
    ns, nk = 20, 16

    def prof(s):
        w = np.where(s < 0.19, 0.0190 * np.sqrt(np.clip(1 - ((0.19 - s) / 0.19) ** 2, 0, 1)),
                     np.where(s < 0.40, 0.0190, 0.0190 + (0.0085 - 0.0190) * smoothstep(0.40, 0.60, s)))
        w = np.where(s >= 0.60, 0.0085 + 0.0010 * (s - 0.6) / 0.4, w)
        yc = 0.0085 + 0.0075 * smoothstep(0.40, 1.0, s)
        dish = 0.0095 * (1 - smoothstep(0.30, 0.48, s)) * np.clip(1 - ((s - 0.2) / 0.22) ** 2, 0.0, 1)
        dish = np.where((s > 0.02) & (s < 0.48), dish, 0.0)
        return w, yc, dish
    th_top, th_bot = 0.0046, 0.0046

    def fn(U, V):
        w, yc, dish = prof(V)
        phi = U * TAU
        sn, cs = np.sin(phi), np.cos(phi)
        x = SP_X0 + V * (SP_X1 - SP_X0)
        z = w * cs
        y = yc + np.where(sn > 0, th_top * sn - dish * sn * (1 - cs ** 2), (0.0085 * 0 + th_bot + 0.0036 * (1 - smoothstep(0.4, 0.6, V))) * sn)
        return np.stack([x, y, z], -1)
    body = surf(fn, nk, ns).closed()
    top = np.sin(body.uv[:, 0] * TAU) > 0.15
    inbowl = body.uv[:, 1] < 0.45
    pink_hi = pal_uv('food', 'spoon_pink_hi'); pink = pal_uv('food', 'spoon_pink')
    body.uv = np.where((top & inbowl)[:, None], np.array(pink_hi), np.array(pink))
    parts.append(body)
    # head
    hc = np.array([0.067, 0.0165, 0.0])
    head = ellipsoid((0, 0, 0), (0.0175, 0.0150, 0.0180), seg=16, rings=8)
    head.xform(None, hc); flat_color(head, 'food', 'spoon_yellow'); parts.append(head)
    for sgn in (-1, 1):
        ec = hc + np.array([0.004, 0.0132, sgn * 0.0088])
        rim = ellipsoid((0, 0, 0), (0.0070, 0.0026, 0.0070), seg=10, rings=4); rim.xform(None, ec)
        flat_color(rim, 'food', 'eye_green'); parts.append(rim)
        pu = ellipsoid((0, 0, 0), (0.0043, 0.0034, 0.0043), seg=8, rings=4); pu.xform(None, ec + np.array([0, 0.0014, 0]))
        flat_color(pu, 'food', 'black'); parts.append(pu)
    for p in parts:
        p.attr = np.zeros(len(p.pos), int)
    return parts, dict(bowl=[SP_X0 + 0.25 * (SP_X1 - SP_X0), 0.0085, 0.0], tip=[SP_X0, 0.0, 0.0], head=hc.tolist())


def spoon_food():
    c = (SP_X0 + 0.24 * (SP_X1 - SP_X0), 0.0070, 0.0)
    p = ellipsoid((0, 0, 0), (0.0150, 0.0105, 0.0150), seg=12, rings=6)
    p.uv = cell_uv('food', 'rice', p.pos[:, 0] / 0.03 + 0.5, p.pos[:, 2] / 0.03 + 0.5)
    p.xform(None, c)
    return p, c


# ------------------------------------------------------------ props
def stand():
    P = []
    def col(p, name):
        return flat_color(p, 'props', name)
    torso = ellipsoid((0, 0.031, -0.012), (0.030, 0.026, 0.040), 12, 7, R=rotx(0.22)); P.append(col(torso, 'frog_yellow'))
    head = ellipsoid((0, 0.0265, 0.040), (0.025, 0.0245, 0.0240), 14, 8); P.append(col(head, 'frog_yellow'))
    hc = np.array([0, 0.0265, 0.040])
    for s in (-1, 1):
        d = np.array([s * 0.52, 0.30, 0.80]); d /= np.linalg.norm(d)
        ec = hc + d * np.array([0.025, 0.0245, 0.024]) * 0.97
        Rm = rot_to((0, 1, 0), d)
        rim = ellipsoid((0, 0, 0), (0.0088, 0.0024, 0.0088), 10, 4, R=None); rim.xform(Rm, ec); P.append(col(rim, 'eye_green'))
        pu = ellipsoid((0, 0, 0), (0.0055, 0.0034, 0.0055), 8, 4); pu.xform(Rm, ec + d * 0.0012); P.append(col(pu, 'black'))
        hand = ellipsoid((s * 0.021, 0.017, 0.054), (0.0085, 0.0095, 0.0075), 8, 5, R=roty(-s * 0.4)); P.append(col(hand, 'frog_brown'))
        arm = capsule((s * 0.030, 0.026, 0.008), (s * 0.023, 0.016, 0.048), 0.0090, 0.0075, 8, 2); P.append(col(arm, 'frog_yellow'))
        leg = capsule((s * 0.021, 0.040, -0.040), (s * 0.026, 0.093, -0.058), 0.0108, 0.0088, 8, 2); P.append(col(leg, 'frog_yellow'))
        foot = ellipsoid((s * 0.026, 0.101, -0.060), (0.0115, 0.0075, 0.0090), 8, 5); P.append(col(foot, 'frog_brown'))
    return P


def bill():
    L, Wd = 0.14, 0.068
    def curl(x, z):
        return 0.0009 + 0.0095 * (x / (L / 2)) ** 2 + 0.0030 * (z / (Wd / 2)) * (x / (L / 2))
    def fn(U, V):
        x = (U - 0.5) * L; z = (V - 0.5) * Wd
        return np.stack([x, curl(x, z), z], -1)
    f = surf(fn, 8, 1).up()
    f.uv = cell_uv('props', 'bill_f', f.uv[:, 0], f.uv[:, 1])
    def fn2(U, V):
        x = (U - 0.5) * L; z = (V - 0.5) * Wd
        return np.stack([x, curl(x, z) - 0.0004, z], -1)
    b = surf(fn2, 8, 1)
    b.pos = b.pos; b.up(); b.flip()
    b.uv = cell_uv('props', 'bill_b', 1 - b.uv[:, 0], b.uv[:, 1])
    return [f, b]


def wrapped(profile, cell, H, seg=16, hard=()):
    p = lathe(profile, seg, hard=hard).closed()
    U = p.uv[:, 0]
    p.uv = cell_uv('props', cell, U, 1 - np.clip(p.pos[:, 1] / H, 0, 1))
    return p


def tin():
    prof = [(0, 0), (0.0335, 0), (0.0375, 0.0015), (0.0375, 0.006), (0.0363, 0.0075), (0.0363, 0.0925), (0.0375, 0.094),
            (0.0375, 0.0985), (0.0372, 0.100), (0.0335, 0.100), (0.0335, 0.0975), (0, 0.0975)]
    return wrapped(prof, 'tin', 0.100, 16, hard=[9])


def chili_bottle():
    prof = [(0, 0), (0.026, 0), (0.0305, 0.003), (0.032, 0.010), (0.032, 0.128), (0.0295, 0.144), (0.0205, 0.160),
            (0.0125, 0.171), (0.0115, 0.180), (0.0145, 0.181), (0.0145, 0.196), (0.0135, 0.200), (0, 0.200)]
    return wrapped(prof, 'chili', 0.200, 16)


def lime_bottle(k=1.0):
    prof = [(0, 0), (0.034, 0), (0.040, 0.004), (0.043, 0.012)]
    y = 0.022
    for i in range(5):
        prof += [(0.0405, y), (0.0430, y + 0.0085)]
        y += 0.0170
    prof += [(0.0430, 0.130), (0.0430, 0.188), (0.0415, 0.196), (0.0320, 0.208), (0.0185, 0.2175), (0.0150, 0.222), (0.0175, 0.225),
             (0.0185, 0.2265), (0.0185, 0.243), (0.0170, 0.245), (0, 0.245)]
    prof = [(r * k, yy) for r, yy in prof]
    return wrapped(prof, 'lime', 0.245, 16)


def shadow_quads(items):
    """items: (cx,cz,hx,hz,yaw) -> one Part of quads in the shadow cell."""
    pos, uv, tris = [], [], []
    for cx, cz, hx, hz, yaw in items:
        c, s = math.cos(yaw), math.sin(yaw)
        k = len(pos)
        for lx, lz, u, v in ((-hx, -hz, 0, 0), (hx, -hz, 1, 0), (hx, hz, 1, 1), (-hx, hz, 0, 1)):
            pos.append((cx + lx * c + lz * s, 0.0006, cz - lx * s + lz * c)); uv.append(cell_uv('props', 'shadow', u, v))
        tris += [(k, k + 3, k + 2), (k, k + 2, k + 1)]
    return Part(pos, tris, uv)
