"""Blender 5.2 entry: build all 12 gapao assets, export mesh JSON + atlases, render asset sheet + poster.
Run: /Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python pipeline/build_gapao_assets.py
"""
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np
import bpy
from nwlib import *
import tex
from tex import cell_uv, pal_uv
import assets as A

ROOT = os.path.dirname(HERE)
BUILD = os.path.join(HERE, 'build'); os.makedirs(BUILD, exist_ok=True)
RENDERS = os.path.join(HERE, 'renders'); os.makedirs(RENDERS, exist_ok=True)
PUB = os.path.join(ROOT, 'public', 'assets'); os.makedirs(PUB, exist_ok=True)
CROPS = os.path.join(ROOT, 'references', '02_crops')
GLB = '/Users/mac/Pictures/Naiwa/01_基准/高保真模型工件/final/naiwa-mesh-lite.glb'
FROG_H = 0.30
TAU = 2 * math.pi

# ------------------------------------------------------------------ camera / layout
FOV, PITCH, ASPECT = 32.0, 52.0, 390.0 / 844.0
tanV = math.tan(math.radians(FOV / 2)); tanH = tanV * ASPECT
PL_X, ST_X = -0.160, 0.170  # plates spread so steel gap >= 0.06W (spec centres overlap with true sizes)
D = ((ST_X + 0.15) - (PL_X - 0.1325)) / 0.92 / (2 * tanH)
sp, cp = math.sin(math.radians(PITCH)), math.cos(math.radians(PITCH))
CF = np.array([0, -sp, -cp]); CU = np.array([0, cp, -sp]); CR = np.array([1.0, 0, 0]); CC = -CF * D


def ray(sx, sy, h=0.0):
    d = CF + CR * (2 * sx - 1) * tanH + CU * (1 - 2 * sy) * tanV
    t = (h - CC[1]) / d[1]
    return CC + d * t


def project(P):
    v = np.asarray(P) - CC
    z = v @ CF
    return np.array([0.5 + 0.5 * (v @ CR) / (z * tanH), 0.5 - 0.5 * (v @ CU) / (z * tanV)])


def load_img(path):
    im = bpy.data.images.load(path)
    w, h = im.size
    a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a)
    a = a.reshape(h, w, 4)[::-1]
    return a[..., :3].astype(np.float64)


# ------------------------------------------------------------------ frog
def build_frog():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=GLB)
    if 'Icosphere' in bpy.data.objects:
        bpy.data.objects.remove(bpy.data.objects['Icosphere'])
    o = bpy.data.objects['naiwa_geo']; m = o.data
    m.calc_loop_triangles()
    nv, nl = len(m.vertices), len(m.loops)
    co = np.empty(nv * 3); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    lv = np.empty(nl, int); m.loops.foreach_get('vertex_index', lv)
    uvl = np.empty(nl * 2); m.uv_layers[0].data.foreach_get('uv', uvl); uvl = uvl.reshape(-1, 2)
    nn = np.empty(nl * 3); m.corner_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3)
    lt = np.empty(len(m.loop_triangles) * 3, int); m.loop_triangles.foreach_get('loops', lt); lt = lt.reshape(-1, 3)
    key = np.concatenate([lv[:, None], np.round(uvl * 1e4), np.round(nn * 1e3)], 1)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    inv = inv.ravel()
    P = co[lv[first]]; N = nn[first]; UV = uvl[first]
    conv = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)
    P, N = conv(P), conv(N)
    tris = inv[lt]
    mn, mx = P.min(0), P.max(0)
    sc = FROG_H / (mx[1] - mn[1])
    org = np.array([(mn[0] + mx[0]) / 2, mn[1], (mn[2] + mx[2]) / 2])
    P = (P - org) * sc
    # albedo for atlas
    alb = bpy.data.images['naiwa_albedo_v12']
    w, h = alb.size
    a = np.empty(w * h * 4, np.float32); alb.pixels.foreach_get(a)
    albedo = a.reshape(h, w, 4)[::-1][..., :3].astype(np.float64)
    # eye / mouth clusters from UV (albedo layout: eyes at y~25px, mouths at y~75px; x~80 & ~275 of 384)
    def cluster(cx, cy, r):
        px = UV[:, 0] * w; py = (1 - UV[:, 1]) * h
        sel = np.hypot(px - cx * w / 384, py - cy * h / 384) < r * w / 384
        return sel
    eyes = []
    for cx in (80, 275):
        s = cluster(cx, 25, 20)
        if s.sum():
            c = P[s].mean(0); n = N[s].mean(0); n /= np.linalg.norm(n)
            hc_ = P[P[:, 1] > FROG_H * 0.80].mean(0)
            if np.dot(n, c - hc_) < 0:
                n = -n
            rad = np.linalg.norm(P[s] - c, axis=1).max()
            eyes.append((c, n, rad))
    mouths = [cluster(80, 75, 22), cluster(275, 75, 22)]
    ms = mouths[0] | mouths[1]
    print('FROG clusters eyes', [(e[0].round(3).tolist(), round(e[2], 4)) for e in eyes], 'mouth verts', int(ms.sum()))
    mc = P[ms].mean(0); mn_ = N[ms].mean(0); mn_ /= np.linalg.norm(mn_)
    if np.dot(mn_, mc - P[P[:, 1] > FROG_H * 0.80].mean(0)) < 0:
        mn_ = -mn_
    mn_ = mn_ * 0.25 + np.array([0, 0, 1.0]); mn_ /= np.linalg.norm(mn_)
    mw = (P[ms][:, 0].max() - P[ms][:, 0].min()) / 2
    # masks
    col = np.zeros((len(P), 4)); col[:, 3] = 1
    d_m = np.linalg.norm(P - mc, axis=1)
    jaw = smoothstep(mc[1] + 0.003, mc[1] - 0.012, P[:, 1]) * smoothstep(0.075, 0.035, d_m) * (P[:, 2] > mc[2] - 0.05)
    col[:, 0] = jaw
    for e in eyes:
        d_e = np.linalg.norm(P - e[0], axis=1)
        col[:, 2] = np.maximum(col[:, 2], smoothstep(e[2] * 2.0, e[2] * 1.0, d_e))
    for e in eyes:
        cc = 0.5 * (mc + e[0]); cc[0] += np.sign(e[0][0]) * 0.012
        col[:, 1] = np.maximum(col[:, 1], smoothstep(0.040, 0.012, np.linalg.norm(P - cc, axis=1)) * (P[:, 2] > cc[2] - 0.04))
    col[:, :3] *= (1 - 0.0)
    print('FROG masks verts R/G/B', [(col[:, k] > 0.05).sum() for k in range(3)], 'mouth', mc.round(3).tolist(), 'mouthW', round(mw, 4))
    uvatlas = cell_uv('food', 'frog', UV[:, 0], 1 - UV[:, 1])
    frog = Part(P, tris, uvatlas, 0, 0, col)
    # eyes + mouth part
    parts = []
    for c, n, rad in eyes:
        d = ellipsoid((0, 0, 0), (rad * 0.58, rad * 0.42, rad * 0.58), 12, 6)
        d.xform(rot_to((0, 1, 0), n), c + n * rad * 0.10)
        A.flat_color(d, 'food', 'gloss_black')
        d.col = np.tile([0, 0, 1, 1.0], (len(d.pos), 1)); parts.append(d)
    r = 0.011
    disc = lathe([(0, -0.0035), (r * 0.5, -0.0022), (r, 0.0)], 14)
    disc.xform(rot_to((0, 1, 0), mn_), mc - mn_ * 0.006)
    disc.up()
    disc.xform(None, (0, 0, 0))
    A.flat_color(disc, 'food', 'mouth_dark'); disc.col = np.tile([0, 0, 0, 1.0], (len(disc.pos), 1)); parts.append(disc)
    info = dict(mouth=mc.tolist(), mouthNormal=mn_.tolist(), eyes=[e[0].tolist() for e in eyes], height=FROG_H,
                head=P[P[:, 1] > FROG_H * 0.80].mean(0).tolist(), neck=[float(P[P[:, 1] > FROG_H * 0.70][:, 0].mean()), FROG_H * 0.70, float(P[P[:, 1] > FROG_H * 0.70][:, 2].mean())])
    return frog, parts, albedo, info


# ------------------------------------------------------------------ main assembly
def rot_y_world(p, yaw, pos):
    p.xform(roty(yaw), pos)
    return p


def main():
    rng = np.random.default_rng(3)
    frog, eyes_parts, albedo, finfo = build_frog()
    photo_plate = load_img(os.path.join(CROPS, 'crop_plate_beige_phedmark.jpg'))
    # ---- atlases
    food_atlas = tex.build_food_atlas(albedo)
    plate_atlas, porcelain_rgb = tex.build_plate_atlas(photo_plate)
    props_atlas = tex.build_props_atlas(
        load_img(os.path.join(CROPS, 'crop_currency_50000_front_flat.jpg')), load_img(os.path.join(CROPS, 'crop_currency_50000_back_flat.jpg')),
        load_img(os.path.join(CROPS, 'crop_chili_sauce_front.jpg')), load_img(os.path.join(CROPS, 'crop_chili_sauce_back.jpg')),
        load_img(os.path.join(CROPS, 'crop_carnation_front.jpg')), load_img(os.path.join(CROPS, 'crop_carnation_back.jpg')),
        load_img(os.path.join(CROPS, 'crop_lime_juice_front.jpg')), load_img(os.path.join(CROPS, 'crop_lime_juice_back.jpg')))
    bg = tex.build_bg()
    for n, im in (('atlas_food', food_atlas), ('atlas_plate', plate_atlas), ('atlas_props', props_atlas), ('bg', bg)):
        png_write(os.path.join(BUILD, n + '.png'), im)

    # ---- layout from the runtime camera
    wp = lambda sx, sy: ray(sx, sy)
    pl_pos = wp(0.30, 0.55); st_pos = wp(0.72, 0.58); pl_pos[0] = PL_X; st_pos[0] = ST_X; bx_pos = wp(0.45, 0.76); sp_pos = wp(0.80, 0.89)
    st_yaw, bx_yaw, sp_yaw = 0.0, -0.05, -math.atan2(0.6, 0.8)
    # frog placement: mouth at (0.56W, 0.30H); faces left-down
    fyaw = math.asin(-0.45)
    mouth_l = np.array(finfo['mouth'])
    base = ray(0.56, 0.42).copy()
    for _ in range(30):
        def mscr(b):
            return project(b + roty(fyaw) @ mouth_l)
        cur = mscr(base); err = np.array([0.56, 0.30]) - cur
        if np.abs(err).max() < 1e-5:
            break
        J = np.zeros((2, 2)); e = 1e-4
        for k, ax in enumerate((0, 2)):
            b2 = base.copy(); b2[ax] += e
            J[:, k] = (mscr(b2) - cur) / e
        dx = np.linalg.solve(J, err); base[0] += dx[0]; base[2] += dx[1]
    base[1] = 0
    frog_pos = base
    mouth_w = frog_pos + roty(fyaw) @ mouth_l
    print('FROG base', frog_pos.round(4), 'mouth screen', project(mouth_w).round(4))

    # ---- table
    z_back = float(ray(0.5, 0.06)[2])
    gx, gz0, gz1 = 1.0, z_back, 1.4
    def tfn(U, V):
        return np.stack([(U * 2 - 1) * gx, 0 * U, gz0 + V * (gz1 - gz0)], -1)
    tab = surf(tfn, 8, 4).up()
    tab.uv = np.stack([tab.pos[:, 0] / (2 * gx) + 0.5, (tab.pos[:, 2] - gz0) / (gz1 - gz0)], 1)
    lip = Part([(-gx, 0, gz0), (gx, 0, gz0), (gx, -0.03, gz0), (-gx, -0.03, gz0)], [(0, 2, 1), (0, 3, 2)], np.zeros((4, 2)))
    lip.up(); lip.flip() if False else None
    meshes = {}
    meshes['table'] = Mesh('table').add(tab, lip)

    # ---- plates, box (local)
    meshes['plate_porcelain'] = Mesh('plate_porcelain').add(A.porcelain())
    meshes['plate_steel'] = Mesh('plate_steel').add(A.steel_oval())
    meshes['curry_box'] = Mesh('curry_box').add(A.curry_box())
    # ---- food (world)
    food, yolks = [], []
    for i, (o, yaw) in enumerate(((pl_pos, 0.0), (st_pos, st_yaw))):
        f, y = A.plate_food(i, np.zeros(3))
        for p in f + [y]:
            p.xform(roty(yaw), o)
        food += f; yolks.append(y)
    # NB plate_food origin offset is applied on rotated coords above (plate-local -> world)
    sauce, balls, ball_piv = A.sauce_and_balls(np.zeros(3))
    for p in [sauce] + balls:
        p.xform(roty(bx_yaw), bx_pos)
    ball_piv = [roty(bx_yaw) @ b + bx_pos for b in ball_piv]
    meshes['food_batch'] = Mesh('food_batch').add(*food)
    meshes['yolk_curry_gloss'] = Mesh('yolk_curry_gloss').add(*yolks, sauce)
    meshes['curry_balls'] = Mesh('curry_balls').add(*balls)
    # ---- frog
    meshes['frog_body'] = Mesh('frog_body').add(frog)
    meshes['frog_eyes_mouth'] = Mesh('frog_eyes_mouth').add(*eyes_parts)
    # ---- spoon
    sp_parts, sp_info = A.spoon()
    meshes['spoon'] = Mesh('spoon').add(*sp_parts)
    sf, sf_c = A.spoon_food()
    meshes['spoon_food'] = Mesh('spoon_food').add(sf)
    # ---- props (world)
    props_cfg = {
        1: ('stand', A.stand(), wp(0.86, 0.405), -0.20),
        2: ('bill50000', A.bill(), wp(0.83, 0.470), 0.18),
        3: ('carnation', [A.tin()], wp(0.085, 0.405), 0.15),
        4: ('chili_sauce', [A.chili_bottle()], wp(0.185, 0.388), -0.10),
        5: ('lime_juice', [A.lime_bottle()], wp(0.295, 0.392), 0.12),
    }
    # volume rule: lime ~2x chili
    vc = A.chili_bottle().volume(); vl = A.lime_bottle().volume()
    print('VOLUME chili', vc, 'lime', vl, 'ratio', vl / vc)
    kscale = math.sqrt(2.0 * vc / vl)
    kscale = min(kscale, 0.086 / 2 / 0.043)  # keep max dia <= 0.086
    props_cfg[5] = ('lime_juice', [A.lime_bottle(kscale)], props_cfg[5][2], props_cfg[5][3])
    vl2 = A.lime_bottle(kscale).volume()
    print('VOLUME lime scaled k=%.4f ratio %.3f' % (kscale, vl2 / vc))
    prop_parts, prop_piv = [], {}
    for pid, (nm, parts, pos, yaw) in props_cfg.items():
        for p in parts:
            p.xform(roty(yaw), pos); p.setattr_(pid); prop_parts.append(p)
        prop_piv[pid] = [nm, pos.tolist()]
    meshes['table_props'] = Mesh('table_props').add(*prop_parts)
    # ---- contact shadows
    sh_items = [
        (frog_pos[0], frog_pos[2], 0.17, 0.13, -fyaw), (pl_pos[0], pl_pos[2], 0.17, 0.17, 0), (st_pos[0], st_pos[2], 0.21, 0.155, 0),
        (bx_pos[0], bx_pos[2], 0.14, 0.105, -bx_yaw), (sp_pos[0], sp_pos[2], 0.115, 0.05, -sp_yaw),
        (props_cfg[3][2][0], props_cfg[3][2][2], 0.05, 0.05, 0), (props_cfg[4][2][0], props_cfg[4][2][2], 0.047, 0.047, 0),
        (props_cfg[5][2][0], props_cfg[5][2][2], 0.058, 0.058, 0), (props_cfg[1][2][0], props_cfg[1][2][2], 0.07, 0.075, 0.2),
        (props_cfg[2][2][0], props_cfg[2][2][2], 0.085, 0.05, -0.18)]
    shp = A.shadow_quads(sh_items).up()
    meshes['contact_shadows'] = Mesh('contact_shadows').add(shp)

    # ---- placements (local meshes -> world) for render + meta
    place = {
        'plate_porcelain': (pl_pos, 0.0), 'plate_steel': (st_pos, st_yaw), 'curry_box': (bx_pos, bx_yaw),
        'frog_body': (frog_pos, fyaw), 'frog_eyes_mouth': (frog_pos, fyaw), 'spoon': (sp_pos, sp_yaw), 'spoon_food': (sp_pos, sp_yaw),
    }

    # ---- build + export
    built = {}
    for name, m in meshes.items():
        b = m.build(); built[name] = b
    tri = {k: len(v['tris']) for k, v in built.items()}
    print('TRIS', tri, 'TOTAL', sum(tri.values()))
    for name, b in built.items():
        d = dict(name=name, pos=np.round(b['pos'], 6).ravel().tolist(), nrm=np.round(b['nrm'], 5).ravel().tolist(),
                 uv=np.round(b['uv'], 6).ravel().tolist(), idx=b['tris'].ravel().tolist(),
                 attr=b['attr'].tolist() if name in ('food_batch', 'yolk_curry_gloss', 'curry_balls', 'table_props') else None,
                 col=np.round(b['col'] * 255).astype(int).ravel().tolist() if b['col'] is not None else None)
        json.dump(d, open(os.path.join(BUILD, 'mesh_%s.json' % name), 'w'))

    # portion pivots (world) for runtime
    fb = built['food_batch']
    portions = {}
    for a in np.unique(fb['attr']):
        sel = fb['attr'] == a
        portions[int(a)] = fb['pos'][sel].mean(0).round(5).tolist()
    meta = dict(
        camera=dict(fov=FOV, pitch=PITCH, aspect=ASPECT, distance=round(D, 4), target=[0, 0, 0], position=CC.round(4).tolist(),
                    fitNote='table content width 0.92W; baseline viewport 390x844; poster rendered with the same camera at 360x640 (side tables bleed)'),
        anchors=dict(
            mouthScreen=[0.56, 0.30], mouthWorld=mouth_w.round(4).tolist(),
            frog=dict(pos=frog_pos.round(4).tolist(), yaw=round(fyaw, 4), mouthLocal=mouth_l.round(4).tolist(), mouthNormal=finfo['mouthNormal'],
                      eyesLocal=finfo['eyes'], head=finfo['head'], neck=finfo['neck'], height=FROG_H),
            platePorcelain=dict(pos=pl_pos.round(4).tolist(), yaw=0, radius=0.132, floorY=0.012),
            plateSteel=dict(pos=st_pos.round(4).tolist(), yaw=st_yaw, semiAxes=[0.15, 0.105], floorY=0.0048),
            curryBox=dict(pos=bx_pos.round(4).tolist(), yaw=bx_yaw, size=[0.2, 0.05, 0.14], sauceY=0.025),
            spoonRest=dict(pos=sp_pos.round(4).tolist(), yaw=round(sp_yaw, 4), bowlLocal=sp_info['bowl'], tipLocal=sp_info['tip'], headLocal=sp_info['head'], foodLocal=list(sf_c),
                           note='local +X = head(handle) end, -X = bowl end; lying flat'),
            curryBalls=[b.round(5).tolist() for b in ball_piv],
            props={str(k): dict(name=v[0], pivot=v[1]) for k, v in prop_piv.items()},
            portions=portions,
            yolkCenters=[[float(y.pos[:, 0].mean()), float(y.pos[:, 1].max()), float(y.pos[:, 2].mean())] for y in yolks],
            tableBack=dict(z=round(z_back, 4)),
            bgPlane=dict(z=round(z_back - 0.02, 4), y0=0.0, height=0.55, halfWidth=1.4, texture='bg.webp'),
        ),
        attrs=dict(food_batch='aPortion: foodType*10+portionIdx, +100 plate2 (steel). foodType 1 rice,2 meat,3 egg white,4 cucumber; rice/meat idx=0..7 angular sector, egg 0..2, cucumber 0..2',
                   yolk_curry_gloss='aPortion: 60(+100)=yolk, 50=curry sauce', curry_balls='aBallId 0..5', table_props='aPropId 1 stand,2 bill50000,3 carnation,4 chili,5 lime'),
        frameNotes=dict(frog_body='RGBA vertex color: R jaw, G cheeks, B eyes', frog_eyes_mouth='RGBA: pupils B=255, mouth disc all 0',
                        contact_shadows='shadow cell stores opacity in R channel (rgb equal); draw as black * tex.r * k',
                        worldSpace='food_batch,yolk_curry_gloss,curry_balls,table_props,contact_shadows,table are baked in WORLD space; plate_*, curry_box, frog_*, spoon, spoon_food are LOCAL (origin bottom-centre) placed by anchors (yaw about +Y)'))
    json.dump(meta, open(os.path.join(BUILD, 'meta.json'), 'w'), indent=1)

    # ---- render
    import render_assets
    render_assets.run(built, place, meta, dict(CC=CC, D=D), BUILD, RENDERS, PUB, dict(frog_pos=frog_pos, fyaw=fyaw))


main()
