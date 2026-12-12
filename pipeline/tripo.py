"""Tripo GLB helpers (Blender Z-up inside, callers convert). Needs bpy."""
import os, math
import numpy as np
import bpy, bmesh


def load_glb(path, mesh_name=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    o = objs[0]
    m = o.data
    m.calc_loop_triangles()
    wm = np.array(o.matrix_world)
    nv, nl = len(m.vertices), len(m.loops)
    co = np.empty(nv * 3); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3) @ wm[:3, :3].T + wm[:3, 3]
    lv = np.empty(nl, int); m.loops.foreach_get('vertex_index', lv)
    uv = np.empty(nl * 2); m.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    lt = np.empty(len(m.loop_triangles) * 3, int); m.loop_triangles.foreach_get('loops', lt); lt = lt.reshape(-1, 3)
    key = np.concatenate([lv[:, None], np.round(uv * 1e5)], 1)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    inv = inv.ravel()
    pos = co[lv[first]]; uvv = uv[first]; tris = inv[lt]
    img = None
    for i in bpy.data.images:
        if 'basecolor' in i.name:
            img = i
    w, h = img.size
    a = np.empty(w * h * 4, np.float32); img.pixels.foreach_get(a)
    tex = a.reshape(h, w, 4)[::-1][..., :3]  # top-first
    return dict(pos=pos, uv=uvv, tris=tris, tex=tex)


def sample(tex, uv):
    h, w = tex.shape[:2]
    x = np.clip((uv[:, 0] * w).astype(int), 0, w - 1)
    y = np.clip(((1 - uv[:, 1]) * h).astype(int), 0, h - 1)
    return tex[y, x]


def tri_feats(d):
    p, t, uv = d['pos'], d['tris'], d['uv']
    cen = p[t].mean(1)
    uvc = uv[t].mean(1)
    col = sample(d['tex'], uvc)
    return cen, col


def sub(d, mask):
    """subset triangles, compact vertices"""
    t = d['tris'][mask]
    used = np.unique(t)
    rm = -np.ones(len(d['pos']), int); rm[used] = np.arange(len(used))
    return dict(pos=d['pos'][used], uv=d['uv'][used], tris=rm[t], tex=d.get('tex'))


def decimate(d, target, crease=50.0, weld=2e-5):
    """Blender collapse decimate to ~target tris, then split verts by (vertex, uv, normal). Returns pos,uv,nrm,tris (Z-up)."""
    n = len(d['tris'])
    me = bpy.data.meshes.new('dec')
    me.from_pydata(d['pos'].tolist(), [], d['tris'].tolist()); me.update()
    lv = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', lv)
    u = me.uv_layers.new(name='UV'); u.data.foreach_set('uv', d['uv'][lv].ravel())
    if weld:
        bm0 = bmesh.new(); bm0.from_mesh(me)
        bmesh.ops.remove_doubles(bm0, verts=bm0.verts, dist=weld)
        bm0.to_mesh(me); bm0.free(); me.update()
    ob = bpy.data.objects.new('dec', me); bpy.context.scene.collection.objects.link(ob)
    if target < n:
        md = ob.modifiers.new('d', 'DECIMATE'); md.decimate_type = 'COLLAPSE'; md.ratio = max(target / n, 0.002)
        md.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg); em = bpy.data.meshes.new_from_object(ev)
    bm = bmesh.new(); bm.from_mesh(em)
    bm.edges.ensure_lookup_table()
    lim = math.radians(crease)
    for e in bm.edges:
        e.smooth = True
        if len(e.link_faces) == 2 and e.calc_face_angle(0) > lim:
            e.smooth = False
    bm.to_mesh(em); bm.free()
    for f in em.polygons:
        f.use_smooth = True
    em.calc_loop_triangles()
    nv, nl = len(em.vertices), len(em.loops)
    co = np.empty(nv * 3); em.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    lvv = np.empty(nl, int); em.loops.foreach_get('vertex_index', lvv)
    uvl = np.empty(nl * 2); em.uv_layers[0].data.foreach_get('uv', uvl); uvl = uvl.reshape(-1, 2)
    nn = np.empty(nl * 3); em.corner_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3)
    lt = np.empty(len(em.loop_triangles) * 3, int); em.loop_triangles.foreach_get('loops', lt); lt = lt.reshape(-1, 3)
    key = np.concatenate([lvv[:, None], np.round(uvl * 1e4), np.round(nn * 1e3)], 1)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    inv = inv.ravel()
    out = dict(pos=co[lvv[first]], uv=uvl[first], nrm=nn[first], tris=inv[lt])
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); bpy.data.meshes.remove(em)
    return out


# ---------------------------------------------------------------- dish classification
CLS = dict(plate=0, rice=1, meat=2, egg=3, cuc=4, yolk=5)
DISH = {
    0: dict(zf=0.232, ell=(0.41, 0.41), cuc=[(-0.17, 0.335), (-0.29, 0.275), (-0.37, 0.146)], plate_gray=False),
    1: dict(zf=0.062, ell=(0.47, 0.36), cuc=[(-0.06, 0.29), (0.06, 0.26), (0.17, 0.20)], plate_gray=True),
}


def classify_dish(d, which):
    cfg = DISH[which]; zf = cfg['zf']; ell = cfg['ell']
    cen, col = tri_feats(d)
    lum = col.mean(1); mx = col.max(1); mn = col.min(1)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    inside = (cen[:, 0] / ell[0]) ** 2 + (cen[:, 1] / ell[1]) ** 2 < 1.0
    if cfg['plate_gray']:
        steel = (np.abs(col[:, 0] - col[:, 2]) < 0.08) & (lum > 0.40) & (sat < 0.14)
        cand = inside & (cen[:, 2] > zf + 0.004) & ~steel
    else:
        nonplate = (lum < 0.55) | (sat > 0.47)
        cand = inside & ((cen[:, 2] > zf + 0.012) | ((cen[:, 2] > zf - 0.010) & nonplate))
    cls = np.zeros(len(cen), int)
    orange = (col[:, 0] > 0.7) & (col[:, 1] > 0.28) & (col[:, 1] < 0.72) & (col[:, 2] < 0.30) & (col[:, 0] - col[:, 2] > 0.45)
    ytri = cand & orange & (cen[:, 2] > zf + 0.07)
    yc0 = np.median(cen[ytri], 0)
    ytri = ytri & (np.hypot(cen[:, 0] - yc0[0], cen[:, 1] - yc0[1]) < 0.09)
    yc = cen[ytri].mean(0)
    cls[ytri] = CLS['yolk']
    rest = cand & ~ytri
    dy = np.hypot(cen[:, 0] - yc[0], cen[:, 1] - yc[1])
    egg = rest & (dy < 0.17) & (cen[:, 2] > yc[2] - 0.075)
    cls[egg] = CLS['egg']
    rest2 = rest & ~egg
    cc = np.array(cfg['cuc'])
    dc = np.hypot(cen[:, 0, None] - cc[None, :, 0], cen[:, 1, None] - cc[None, :, 1])
    cuc = rest2 & (dc.min(1) < 0.085) & (cen[:, 2] < yc[2] - 0.02) & (cen[:, 2] > zf - 0.004)
    cls[cuc] = CLS['cuc']
    cidx = dc.argmin(1)
    rest3 = rest2 & ~cuc
    meat = rest3 & ((lum < 0.52) | (sat > 0.5))
    cls[meat] = CLS['meat']
    cls[rest3 & ~meat] = CLS['rice']
    return cls, cen, col, yc, cidx


# ---------------------------------------------------------------- cylindrical re-bake (labels survive decimation)
CYL_THETA0 = math.pi / 2  # seam at the back (Blender +Y)
CYL_DELTA = 0.45


def bake_cyl(hi, tex, H, w, h):
    """hi: dict(pos (Z-up, axis through origin, base z=0), tris, uv). returns (h,w,3) strip; u spans 2pi+delta from theta0."""
    from mathutils.bvhtree import BVHTree
    pos, tris, uv = hi['pos'], hi['tris'], hi['uv']
    bvh = BVHTree.FromPolygons([tuple(p) for p in pos.tolist()], [tuple(t) for t in tris.tolist()])
    th = CYL_THETA0 + (np.arange(w) + 0.5) / w * (2 * math.pi + CYL_DELTA)
    zs = H * (1 - (np.arange(h) + 0.5) / h)
    R = 0.9
    from mathutils import Vector
    out = np.zeros((h, w, 3), np.float32); ok = np.zeros((h, w), bool)
    th_tex, tw_tex = tex.shape[:2]
    for j in range(w):
        c, s = math.cos(th[j]), math.sin(th[j])
        dvec = Vector((-c, -s, 0))
        for i in range(h):
            loc, nrm, fi, dist = bvh.ray_cast(Vector((R * c, R * s, zs[i])), dvec)
            if fi is None:
                continue
            t = tris[fi]
            a, b, cc = pos[t[0]], pos[t[1]], pos[t[2]]
            p = np.array(loc)
            v0, v1, v2 = b - a, cc - a, p - a
            d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1
            den = d00 * d11 - d01 * d01
            if abs(den) < 1e-18:
                continue
            bv = (d11 * d20 - d01 * d21) / den; bw = (d00 * d21 - d01 * d20) / den; bu = 1 - bv - bw
            q = uv[t[0]] * bu + uv[t[1]] * bv + uv[t[2]] * bw
            x = int(np.clip(q[0] * tw_tex, 0, tw_tex - 1)); y = int(np.clip((1 - q[1]) * th_tex, 0, th_tex - 1))
            out[i, j] = tex[y, x]; ok[i, j] = True
    # fill misses: nearest valid pixel along rows then columns
    for i in range(h):
        if ok[i].any():
            idx = np.where(ok[i])[0]
            for j in range(w):
                if not ok[i, j]:
                    out[i, j] = out[i, idx[np.argmin(np.abs(idx - j))]]
    rows = np.where(ok.any(1))[0]
    for i in range(h):
        if not ok[i].any():
            out[i] = out[rows[np.argmin(np.abs(rows - i))]]
    return out


def cyl_uv(dec, H, rect, AW=1024, AH=1024):
    """dec: decimated dict (Z-up). Returns pos,nrm,uv,tris with per-corner unwrapped cylinder UVs (seam duplicated)."""
    P = dec['pos']; N = dec['nrm']; T = dec['tris']
    th = np.mod(np.arctan2(P[:, 1], P[:, 0]) - CYL_THETA0, 2 * math.pi)
    t = th[T]
    fix = (t.max(1) - t.min(1)) > math.pi
    shift = (fix[:, None] & (t < math.pi)).astype(int)
    key = T * 2 + shift
    uk, inv = np.unique(key.ravel(), return_inverse=True)
    vid = uk // 2; sh = uk % 2
    pos = P[vid]; nrm = N[vid]
    u = (th[vid] + sh * 2 * math.pi) / (2 * math.pi + CYL_DELTA)
    v = 1 - np.clip(P[vid][:, 2] / H, 0, 1)
    x0, y0, w, h = rect
    px = x0 + 0.5 + np.clip(u, 0, 1) * (w - 1); py = y0 + 0.5 + v * (h - 1)
    uv = np.stack([px / AW, 1 - py / AH], 1)
    return dict(pos=pos, nrm=nrm, uv=uv, tris=inv.reshape(-1, 3))
