"""Mesh / texture helpers for the gapao asset pipeline (numpy only). Y-up, metres."""
import math, zlib, struct
import numpy as np


def rotx(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], float)


def roty(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], float)


def rotz(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], float)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def rot_to(axis_from, axis_to):
    a = np.asarray(axis_from, float); a /= np.linalg.norm(a)
    b = np.asarray(axis_to, float); b /= np.linalg.norm(b)
    v = np.cross(a, b); c = float(np.dot(a, b)); s = np.linalg.norm(v)
    if s < 1e-9:
        return np.eye(3) if c > 0 else rotx(math.pi)
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k * ((1 - c) / (s * s))


class Part:
    def __init__(s, pos, tris, uv=None, grp=None, attr=None, col=None, nrm=None):
        s.nrm = None if nrm is None else np.asarray(nrm, float).reshape(-1, 3)
        s.pos = np.asarray(pos, float).reshape(-1, 3)
        s.tris = np.asarray(tris, int).reshape(-1, 3)
        n = len(s.pos)
        s.uv = np.zeros((n, 2)) if uv is None else np.asarray(uv, float).reshape(-1, 2)
        s.grp = np.zeros(n, int) if grp is None else np.broadcast_to(np.asarray(grp, int), (n,)).copy()
        s.attr = np.zeros(n, int) if attr is None else np.broadcast_to(np.asarray(attr, int), (n,)).copy()
        s.col = None if col is None else np.asarray(col, float).reshape(n, 4)

    def xform(s, R=None, t=(0, 0, 0), scale=1.0):
        sc = np.broadcast_to(np.asarray(scale, float), (3,))
        p = s.pos * sc
        if R is not None:
            p = p @ np.asarray(R).T
        s.pos = p + np.asarray(t, float)
        if s.nrm is not None and R is not None:
            s.nrm = s.nrm @ np.asarray(R).T
        return s

    def flip(s):
        s.tris = s.tris[:, ::-1].copy()
        return s

    def volume(s):
        a, b, c = (s.pos[s.tris[:, k]] for k in range(3))
        return float(np.sum(np.einsum('ij,ij->i', a, np.cross(b, c))) / 6.0)

    def closed(s):
        if s.volume() < 0:
            s.flip()
        return s

    def up(s):
        a, b, c = (s.pos[s.tris[:, k]] for k in range(3))
        n = np.cross(b - a, c - a)
        if n[:, 1].sum() < 0:
            s.flip()
        return s

    def mapuv(s, fn):
        s.uv = np.asarray(fn(s.pos, s.uv), float).reshape(-1, 2)
        return s

    def setattr_(s, v):
        s.attr = np.broadcast_to(np.asarray(v, int), (len(s.pos),)).copy()
        return s


def surf(fn, nu, nv, grp=0):
    """Parametric surface fn(U,V)->(N,3); U wraps (nu+1 columns), V rows (nv+1)."""
    U, V = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1))
    U, V = U.ravel(), V.ravel()
    P = np.asarray(fn(U, V), float)
    ids = np.arange((nu + 1) * (nv + 1)).reshape(nv + 1, nu + 1)
    a, b, c, d = ids[:-1, :-1].ravel(), ids[:-1, 1:].ravel(), ids[1:, 1:].ravel(), ids[1:, :-1].ravel()
    tris = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    return Part(P, tris, np.stack([U, V], 1), grp)


def lathe(profile, seg, hard=(), phase=0.0, sweep=2 * math.pi):
    """profile: [(r,y)...]; hard: indices (>0) that start a new smoothing group."""
    prof = np.asarray(profile, float)
    K = len(prof)
    g = np.zeros(K, int)
    for h in hard:
        g[h:] += 1
    th = phase + sweep * np.arange(seg + 1) / seg
    P = np.zeros((K, seg + 1, 3))
    P[..., 0] = prof[:, 0:1] * np.cos(th)[None]
    P[..., 1] = prof[:, 1:2]
    P[..., 2] = prof[:, 0:1] * np.sin(th)[None]
    ids = np.arange(K * (seg + 1)).reshape(K, seg + 1)
    a, b, c, d = ids[:-1, :-1].ravel(), ids[:-1, 1:].ravel(), ids[1:, 1:].ravel(), ids[1:, :-1].ravel()
    tris = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    U = np.tile(np.arange(seg + 1) / seg, K)
    V = np.repeat(np.arange(K) / max(K - 1, 1), seg + 1)
    return Part(P.reshape(-1, 3), tris, np.stack([U, V], 1), np.repeat(g, seg + 1))


def ellipsoid(c, rad, seg=14, rings=8, R=None):
    prof = [(math.sin(math.pi * k / rings), -math.cos(math.pi * k / rings)) for k in range(rings + 1)]
    p = lathe(prof, seg)
    p.xform(R, c, rad)
    return p.closed()


def capsule(p0, p1, r0, r1, seg=10, rings=3):
    """tapered tube with rounded caps from p0 to p1."""
    p0 = np.asarray(p0, float); p1 = np.asarray(p1, float)
    L = np.linalg.norm(p1 - p0)
    prof = []
    for k in range(rings + 1):
        a = -math.pi / 2 + (math.pi / 2) * k / rings
        prof.append((r0 * math.cos(a), r0 * math.sin(a)))
    for k in range(rings + 1):
        a = (math.pi / 2) * k / rings
        prof.append((r1 * math.cos(a), L + r1 * math.sin(a)))
    pr = np.array(prof)
    pr = pr[:, [0, 1]]
    part = lathe([(r, y) for r, y in pr], seg)
    part.xform(rot_to((0, 1, 0), p1 - p0), p0)
    return part.closed()


def rrect(hx, hz, r, n=32):
    """rounded-rect ring (n points CCW from +x, seen from +y down-looking handedness irrelevant)."""
    r = min(r, hx, hz)
    pts = []
    per = n // 4
    cs = [(hx - r, hz - r, 0), (-(hx - r), hz - r, 90), (-(hx - r), -(hz - r), 180), (hx - r, -(hz - r), 270)]
    for cx, cz, a0 in cs:
        for k in range(per):
            a = math.radians(a0 + 90.0 * k / (per - 1))
            pts.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    return np.array(pts)


def loft_rings(rings, y, hard=(), center=None):
    """rings: list of (hx,hz,r) rounded rects at heights y. Radially-fan closed first/last handled by caller."""
    n = 32
    pts = []
    for (hx, hz, r), yy in zip(rings, y):
        rr = rrect(hx, hz, r, n)
        pts.append(np.column_stack([rr[:, 0], np.full(n, yy), rr[:, 1]]))
    K = len(pts)
    P = []
    for p in pts:
        P.append(np.vstack([p, p[:1]]))
    P = np.concatenate(P)
    ids = np.arange(K * (n + 1)).reshape(K, n + 1)
    a, b, c, d = ids[:-1, :-1].ravel(), ids[:-1, 1:].ravel(), ids[1:, 1:].ravel(), ids[1:, :-1].ravel()
    tris = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    g = np.zeros(K, int)
    for h in hard:
        g[h:] += 1
    return Part(P, tris, None, np.repeat(g, n + 1))


class Mesh:
    def __init__(s, name):
        s.name = name
        s.parts = []

    def add(s, *ps):
        for p in ps:
            s.parts.append(p)
        return s

    def build(s):
        pos, uv, grp, attr, col, tris, nrms = [], [], [], [], [], [], []
        off, goff = 0, 0
        anycol = any(p.col is not None for p in s.parts)
        for p in s.parts:
            n_ = len(p.pos); pos.append(p.pos); uv.append(p.uv); grp.append(np.broadcast_to(p.grp, (n_,)) + goff); attr.append(np.broadcast_to(p.attr, (n_,)))
            col.append(p.col if p.col is not None else np.zeros((len(p.pos), 4)))
            nrms.append(p.nrm if p.nrm is not None else np.full((len(p.pos), 3), np.nan))
            tris.append(p.tris + off)
            off += len(p.pos); goff += int(np.max(p.grp)) + 1
        pos = np.concatenate(pos); uv = np.concatenate(uv); grp = np.concatenate(grp)
        attr = np.concatenate(attr); col = np.concatenate(col); tris = np.concatenate(tris); nrms = np.concatenate(nrms)
        a, b, c = pos[tris[:, 0]], pos[tris[:, 1]], pos[tris[:, 2]]
        ar = np.linalg.norm(np.cross(b - a, c - a), axis=1) * 0.5
        tris = tris[ar > 1e-11]
        used = np.unique(tris)
        remap = -np.ones(len(pos), int); remap[used] = np.arange(len(used))
        tris = remap[tris]
        pos, uv, grp, attr, col, nrms = pos[used], uv[used], grp[used], attr[used], col[used], nrms[used]
        _, first = np.unique(tris.ravel(), return_index=True)
        order = tris.ravel()[np.sort(first)]
        rmap = np.empty(len(pos), int); rmap[order] = np.arange(len(order))
        tris = rmap[tris]
        pos, uv, grp, attr, col, nrms = pos[order], uv[order], grp[order], attr[order], col[order], nrms[order]
        nrm = weld_normals(pos, tris, grp)
        have = ~np.isnan(nrms[:, 0])
        if have.any():
            nn = nrms[have]; nn = nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)
            nrm[have] = nn
        return dict(name=s.name, pos=pos, nrm=nrm, uv=np.clip(uv, 0, 1), attr=attr, col=col if anycol else None, tris=tris)


def weld_normals(pos, tris, grp):
    a, b, c = pos[tris[:, 0]], pos[tris[:, 1]], pos[tris[:, 2]]
    fn = np.cross(b - a, c - a)
    key = np.concatenate([np.round(pos * 2e4).astype(np.int64), grp[:, None].astype(np.int64)], 1)
    _, inv = np.unique(key, axis=0, return_inverse=True)
    inv = inv.ravel()
    sums = np.zeros((inv.max() + 1, 3))
    for k in range(3):
        np.add.at(sums, inv[tris[:, k]], fn)
    n = sums[inv]
    l = np.linalg.norm(n, axis=1, keepdims=True)
    l[l < 1e-20] = 1
    return n / l


# ------------------------------------------------------------------ textures
def vnoise(h, w, cells, seed):
    rng = np.random.default_rng(seed)
    g = rng.random((cells + 2, cells + 2))
    ys = np.linspace(0, cells, h, endpoint=False)
    xs = np.linspace(0, cells, w, endpoint=False)
    yi, xi = ys.astype(int), xs.astype(int)
    yf, xf = ys - yi, xs - xi
    yf = yf * yf * (3 - 2 * yf); xf = xf * xf * (3 - 2 * xf)
    g00 = g[yi][:, xi]; g01 = g[yi][:, xi + 1]; g10 = g[yi + 1][:, xi]; g11 = g[yi + 1][:, xi + 1]
    top = g00 * (1 - xf)[None] + g01 * xf[None]
    bot = g10 * (1 - xf)[None] + g11 * xf[None]
    return top * (1 - yf)[:, None] + bot * yf[:, None]


def fbm(h, w, seed, base=4, octs=4):
    out = np.zeros((h, w)); amp = 1.0; tot = 0.0
    for o in range(octs):
        out += amp * vnoise(h, w, base * 2 ** o, seed + o * 17)
        tot += amp; amp *= 0.5
    return out / tot


def bilin(img, xs, ys):
    """img (H,W,C) float top-first; xs,ys pixel coords arrays."""
    H, W = img.shape[:2]
    xs = np.clip(xs, 0, W - 1.001); ys = np.clip(ys, 0, H - 1.001)
    x0 = xs.astype(int); y0 = ys.astype(int); fx = (xs - x0)[..., None]; fy = (ys - y0)[..., None]
    return (img[y0, x0] * (1 - fx) * (1 - fy) + img[y0, x0 + 1] * fx * (1 - fy)
            + img[y0 + 1, x0] * (1 - fx) * fy + img[y0 + 1, x0 + 1] * fx * fy)


def resize(img, w, h):
    H, W = img.shape[:2]
    ys, xs = np.meshgrid((np.arange(h) + 0.5) * H / h - 0.5, (np.arange(w) + 0.5) * W / w - 0.5, indexing='ij')
    if W > 2 * w or H > 2 * h:  # cheap prefilter by box average
        fx, fy = max(1, W // w), max(1, H // h)
        hh, ww = (H // fy) * fy, (W // fx) * fx
        img = img[:hh, :ww].reshape(hh // fy, fy, ww // fx, fx, -1).mean((1, 3))
        H, W = img.shape[:2]
        ys, xs = np.meshgrid((np.arange(h) + 0.5) * H / h - 0.5, (np.arange(w) + 0.5) * W / w - 0.5, indexing='ij')
    return bilin(img, xs, ys)


def png_write(path, arr):
    a = np.clip(np.asarray(arr) * 255 + 0.5, 0, 255).astype(np.uint8) if arr.dtype != np.uint8 else arr
    if a.ndim == 2:
        a = a[..., None]
    h, w, c = a.shape
    ct = {1: 0, 3: 2, 4: 6}[c]
    raw = b''.join(b'\x00' + a[y].tobytes() for y in range(h))

    def chunk(t, d):
        x = struct.pack('>I', len(d)) + t + d
        return x + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, ct, 0, 0, 0))
                           + chunk(b'IDAT', zlib.compress(raw, 6)) + chunk(b'IEND', b''))
