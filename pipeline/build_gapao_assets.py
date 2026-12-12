"""Blender 5.2 entry (v2, Tripo PBR textures): build all 12 gapao assets, export mesh JSON + atlases, render sheet + poster.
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
import tripo_assets as T

ROOT = os.path.dirname(HERE)
BUILD = os.path.join(HERE, 'build'); os.makedirs(BUILD, exist_ok=True)
RENDERS = os.path.join(HERE, 'renders'); os.makedirs(RENDERS, exist_ok=True)
PUB = os.path.join(ROOT, 'public', 'assets'); os.makedirs(PUB, exist_ok=True)
CROPS = os.path.join(ROOT, 'references', '02_crops')
FROG_H = 0.30
TAU = 2 * math.pi

# ------------------------------------------------------------------ camera / layout
FOV, PITCH, ASPECT = 32.0, 52.0, 390.0 / 844.0
tanV = math.tan(math.radians(FOV / 2)); tanH = tanV * ASPECT
PL_X, ST_X = -0.1803, 0.1603  # plate gap = 0.09W (spec §1.1 needs >= 0.06W; user asked for roomier table)
D = ((ST_X + 0.15) - (PL_X - 0.13)) / 0.92 / (2 * tanH)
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
    return a.reshape(h, w, 4)[::-1][..., :3].astype(np.float64)


def vcolor_part(part, name):
    return A.flat_color(part, 'props', name)


def make_frog(fr):
    """Frog Part (local Y-up) + masks + eyes/mouth parts + info."""
    part = fr['part']
    P = part.pos; N = part.nrm
    eyes = []
    for (e, rad, n) in fr['eyes']:
        e = np.array([e[0], e[2], -e[1]])  # Z-up-ish (x,y_bl,z_bl) -> Y-up
        # snap to nearest surface vertex
        k = np.argmin(np.linalg.norm(P - e, axis=1))
        nn = N[k] / np.linalg.norm(N[k])
        eyes.append((P[k].copy(), nn, rad))
    em = np.mean([e[0] for e in eyes], 0)
    sep = abs(eyes[0][0][0] - eyes[1][0][0])
    ty = em[1] - 0.62 * sep
    cand = np.where((np.abs(P[:, 0]) < 0.010) & (np.abs(P[:, 1] - ty) < 0.012) & (P[:, 2] > 0.0))[0]
    k = cand[np.argmax(P[cand, 2])]
    mc = P[k].copy()
    mn = N[k] / np.linalg.norm(N[k]); mn = mn * 0.25 + np.array([0, 0, 1.0]); mn /= np.linalg.norm(mn)
    col = np.zeros((len(P), 4)); col[:, 3] = 1
    d_m = np.linalg.norm(P - mc, axis=1)
    col[:, 0] = smoothstep(mc[1] + 0.003, mc[1] - 0.012, P[:, 1]) * smoothstep(0.075, 0.035, d_m) * (P[:, 2] > mc[2] - 0.05)
    for (ep, nn, rad) in eyes:
        col[:, 2] = np.maximum(col[:, 2], smoothstep(rad * 2.0, rad * 1.0, np.linalg.norm(P - ep, axis=1)))
        cc = 0.5 * (mc + ep); cc[0] += np.sign(ep[0]) * 0.012
        col[:, 1] = np.maximum(col[:, 1], smoothstep(0.040, 0.012, np.linalg.norm(P - cc, axis=1)) * (P[:, 2] > cc[2] - 0.04))
    part.col = col
    parts = []
    for (ep, nn, rad) in eyes:
        d = ellipsoid((0, 0, 0), (rad * 0.62, rad * 0.46, rad * 0.62), 10, 5)
        d.xform(rot_to((0, 1, 0), nn), ep + nn * rad * 0.06)
        d.uv = np.tile(np.array(fr['dark_uv']), (len(d.pos), 1))
        d.col = np.tile([0, 0, 1, 1.0], (len(d.pos), 1)); parts.append(d)
    disc = lathe([(0, -0.0035), (0.0055, -0.0022), (0.011, 0.0)], 14)
    disc.xform(rot_to((0, 1, 0), mn), mc - mn * 0.006); disc.up()
    disc.uv = np.tile(np.array(fr['dark_uv']), (len(disc.pos), 1))
    disc.col = np.tile([0, 0, 0, 1.0], (len(disc.pos), 1)); parts.append(disc)
    info = dict(mouth=mc.tolist(), mouthNormal=mn.tolist(), eyes=[e[0].tolist() for e in eyes], height=FROG_H,
                head=P[P[:, 1] > FROG_H * 0.80].mean(0).tolist(),
                neck=[float(P[P[:, 1] > FROG_H * 0.70][:, 0].mean()), FROG_H * 0.70, float(P[P[:, 1] > FROG_H * 0.70][:, 2].mean())])
    return part, parts, info


def main():
    rng = np.random.default_rng(3)
    # ---- Tripo processing (fills T.TEX)
    dishes = [T.process_dish(0), T.process_dish(1)]
    curry = T.process_curry()
    spst = T.process_spoon_stand()
    pack = T.process_pack()
    frog_raw = T.process_frog(4500, FROG_H)
    frog, eyes_parts, finfo = make_frog(frog_raw)
    bill_f = load_img(os.path.join(CROPS, 'crop_currency_50000_front_flat.jpg'))
    bill_b = load_img(os.path.join(CROPS, 'crop_currency_50000_back_flat.jpg'))
    main_atlas = tex.build_main_atlas(T.TEX, T.SLOT)
    props_atlas = tex.build_props_atlas2(T.TEX, T.SLOT, bill_f, bill_b)
    bg = tex.build_bg()
    for n, im in (('atlas_food', main_atlas), ('atlas_props', props_atlas), ('bg', bg)):
        png_write(os.path.join(BUILD, n + '.png'), im)

    # ---- layout from the runtime camera
    wp = lambda sx, sy: ray(sx, sy)
    pl_pos = wp(0.30, 0.55); st_pos = wp(0.72, 0.58); pl_pos[0] = PL_X; st_pos[0] = ST_X
    bx_pos = wp(0.45, 0.775); sp_pos = wp(0.80, 0.90)
    st_yaw, bx_yaw, sp_yaw, pl_yaw = 0.0, -0.05, -math.atan2(0.6, 0.8), 0.0
    fyaw = math.asin(-0.45)
    mouth_l = np.array(finfo['mouth'])
    base = ray(0.56, 0.42).copy()
    for _ in range(40):
        mscr = lambda b: project(b + roty(fyaw) @ mouth_l)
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

    meshes = {}
    # ---- table
    z_back = float(ray(0.5, 0.06)[2])
    gx, gz0, gz1 = 1.0, z_back, 1.4
    tab = surf(lambda U, V: np.stack([(U * 2 - 1) * gx, 0 * U, gz0 + V * (gz1 - gz0)], -1), 8, 4).up()
    tab.uv = np.stack([tab.pos[:, 0] / (2 * gx) + 0.5, (tab.pos[:, 2] - gz0) / (gz1 - gz0)], 1)
    lip = Part([(-gx, 0, gz0), (gx, 0, gz0), (gx, -0.03, gz0), (-gx, -0.03, gz0)], [(0, 2, 1), (0, 3, 2)], np.zeros((4, 2))).up()
    meshes['table'] = Mesh('table').add(tab, lip)
    meshes['plate_porcelain'] = Mesh('plate_porcelain').add(dishes[0]['plate'])
    meshes['plate_steel'] = Mesh('plate_steel').add(dishes[1]['plate'])
    meshes['curry_box'] = Mesh('curry_box').add(curry['box'])
    # ---- food (world)
    food, yolks, yolk_centers = [], [], []
    for i, (o, yaw) in enumerate(((pl_pos, pl_yaw), (st_pos, st_yaw))):
        for p in dishes[i]['food'] + [dishes[i]['yolk']]:
            p.xform(roty(yaw), o)
        food += dishes[i]['food']; yolks.append(dishes[i]['yolk'])
        yc = np.array(dishes[i]['zones']['yolk']['c'])
        yolk_centers.append((roty(yaw) @ yc + o).tolist())
    sauce = curry['sauce']; sauce.xform(roty(bx_yaw), bx_pos)
    # balls
    balls, ball_piv = [], []
    bd = curry['ball']; sy = curry['sauceTop'] + 0.004
    slots = [(-0.058, -0.030), (0.0, -0.034), (0.058, -0.028), (-0.056, 0.030), (0.002, 0.030), (0.058, 0.032)]
    for k, (bx_, bz_) in enumerate(slots):
        b = Part(bd['pos'].copy(), bd['tris'].copy(), bd['uv'].copy(), nrm=bd['nrm'].copy())
        b.xform(roty(rng.random() * TAU), (bx_ + rng.uniform(-.004, .004), sy, bz_ + rng.uniform(-.003, .003)))
        b.xform(roty(bx_yaw), bx_pos)
        b.attr = k
        balls.append(b)
        ball_piv.append(b.pos.mean(0))
    meshes['food_batch'] = Mesh('food_batch').add(*food)
    meshes['yolk_curry_gloss'] = Mesh('yolk_curry_gloss').add(*yolks, sauce)
    meshes['curry_balls'] = Mesh('curry_balls').add(*balls)
    meshes['frog_body'] = Mesh('frog_body').add(frog)
    meshes['frog_eyes_mouth'] = Mesh('frog_eyes_mouth').add(*eyes_parts)
    meshes['spoon'] = Mesh('spoon').add(spst['spoon'])
    sinfo = spst['spoon_info']
    bc = (sinfo['bowl'][0], sinfo['bowl'][1] - 0.006, sinfo['bowl'][2])
    sf = ellipsoid((0, 0, 0), (0.0155, 0.0105, 0.0155), 10, 5)
    sf.uv = np.tile(np.array(pal_uv('props', 'rice_white')), (len(sf.pos), 1))
    sf.xform(None, bc)
    meshes['spoon_food'] = Mesh('spoon_food').add(sf)
    # ---- props (world)
    ratio_raw = pack['lime']['vol'] / pack['chili']['vol']
    k = math.sqrt(2.0 * pack['chili']['vol'] / pack['lime']['vol'])
    limep = pack['lime']['part']
    limep.pos = limep.pos * np.array([k, 1, k])
    print('VOLUME ratio raw %.3f -> xy scale %.4f, lime dia %.4f' % (ratio_raw, k, pack['lime']['dia'] * k))
    billp = A.bill()
    props_cfg = {
        1: ('stand', [spst['stand']], wp(0.875, 0.375), -0.20),
        2: ('bill50000', billp, wp(0.83, 0.468), 0.18),
        3: ('carnation', [pack['carnation']['part']], wp(0.10, 0.425), 0.15),
        4: ('chili_sauce', [pack['chili']['part']], wp(0.205, 0.395), -0.10),
        5: ('lime_juice', [limep], wp(0.305, 0.362), 0.12),
    }
    prop_parts, prop_piv = [], {}
    for pid, (nm, parts, pos, yaw) in props_cfg.items():
        for p in parts:
            p.xform(roty(yaw), pos); p.setattr_(pid); prop_parts.append(p)
        prop_piv[pid] = [nm, pos.tolist()]
    meshes['table_props'] = Mesh('table_props').add(*prop_parts)
    sh_items = [
        (frog_pos[0], frog_pos[2], 0.17, 0.13, -fyaw), (pl_pos[0], pl_pos[2], 0.17, 0.17, 0), (st_pos[0], st_pos[2], 0.21, 0.155, 0),
        (bx_pos[0], bx_pos[2], 0.14, 0.11, -bx_yaw), (sp_pos[0], sp_pos[2], 0.115, 0.05, -sp_yaw),
        (props_cfg[3][2][0], props_cfg[3][2][2], 0.05, 0.05, 0), (props_cfg[4][2][0], props_cfg[4][2][2], 0.047, 0.047, 0),
        (props_cfg[5][2][0], props_cfg[5][2][2], 0.058, 0.058, 0), (props_cfg[1][2][0], props_cfg[1][2][2], 0.075, 0.085, 0.2),
        (props_cfg[2][2][0], props_cfg[2][2][2], 0.085, 0.05, -0.18)]
    meshes['contact_shadows'] = Mesh('contact_shadows').add(A.shadow_quads(sh_items).up())

    place = {
        'plate_porcelain': (pl_pos, pl_yaw), 'plate_steel': (st_pos, st_yaw), 'curry_box': (bx_pos, bx_yaw),
        'frog_body': (frog_pos, fyaw), 'frog_eyes_mouth': (frog_pos, fyaw), 'spoon': (sp_pos, sp_yaw), 'spoon_food': (sp_pos, sp_yaw),
    }
    built = {n: m.build() for n, m in meshes.items()}
    tri = {k_: len(v['tris']) for k_, v in built.items()}
    print('TRIS', tri, 'TOTAL', sum(tri.values()))
    for name, b in built.items():
        d = dict(name=name, pos=np.round(b['pos'], 6).ravel().tolist(), nrm=np.round(b['nrm'], 5).ravel().tolist(),
                 uv=np.round(b['uv'], 6).ravel().tolist(), idx=b['tris'].ravel().tolist(),
                 attr=b['attr'].tolist() if name in ('food_batch', 'yolk_curry_gloss', 'curry_balls', 'table_props') else None,
                 col=np.round(b['col'] * 255).astype(int).ravel().tolist() if b['col'] is not None else None)
        json.dump(d, open(os.path.join(BUILD, 'mesh_%s.json' % name), 'w'))
    fb = built['food_batch']
    portions = {int(a): fb['pos'][fb['attr'] == a].mean(0).round(5).tolist() for a in np.unique(fb['attr'])}
    meta = dict(
        camera=dict(fov=FOV, pitch=PITCH, aspect=ASPECT, distance=round(D, 4), target=[0, 0, 0], position=CC.round(4).tolist(),
                    fitNote='table content width 0.92W; baseline viewport 390x844; poster rendered with the same camera at 360x640 (side tables bleed)'),
        anchors=dict(
            mouthScreen=[0.56, 0.30], mouthWorld=mouth_w.round(4).tolist(),
            frog=dict(pos=frog_pos.round(4).tolist(), yaw=round(fyaw, 4), mouthLocal=mouth_l.round(4).tolist(), mouthNormal=finfo['mouthNormal'],
                      eyesLocal=finfo['eyes'], head=finfo['head'], neck=finfo['neck'], height=FROG_H),
            platePorcelain=dict(pos=pl_pos.round(4).tolist(), yaw=pl_yaw, radius=0.13, floorY=dishes[0]['zones']['floorY']),
            plateSteel=dict(pos=st_pos.round(4).tolist(), yaw=st_yaw, semiAxes=[0.149, 0.113], floorY=dishes[1]['zones']['floorY']),
            curryBox=dict(pos=bx_pos.round(4).tolist(), yaw=bx_yaw, size=[0.2, curry['size'][1], curry['size'][2]], sauceY=curry['sauceTop']),
            spoonRest=dict(pos=sp_pos.round(4).tolist(), yaw=round(sp_yaw, 4), bowlLocal=sinfo['bowl'], tipLocal=sinfo['tip'], headLocal=sinfo['head'], foodLocal=list(bc),
                           note='local +X = head(handle) end, -X = bowl end; lying flat'),
            curryBalls=[b.round(5).tolist() for b in ball_piv],
            props={str(k_): dict(name=v[0], pivot=v[1]) for k_, v in prop_piv.items()},
            portions=portions,
            yolkCenters=yolk_centers,
            dishZones=[dict(plate='porcelain', **dishes[0]['zones']), dict(plate='steel', **dishes[1]['zones'])],
            tableBack=dict(z=round(z_back, 4)),
            bgPlane=dict(z=round(z_back - 0.02, 4), y0=0.0, height=0.55, halfWidth=1.4, texture='bg.webp'),
        ),
        attrs=dict(food_batch='aPortion: foodType*10+portionIdx, +100 plate2 (steel). foodType 1 rice,2 meat,3 egg white,4 cucumber; rice/meat idx=0..7 angular sector around dishZones centre, egg 0..2, cucumber 0..2',
                   yolk_curry_gloss='aPortion: 60(+100)=yolk, 50=curry sauce', curry_balls='aBallId 0..5', table_props='aPropId 1 stand,2 bill50000,3 carnation,4 chili,5 lime'),
        frameNotes=dict(frog_body='RGBA vertex color: R jaw, G cheeks, B eyes', frog_eyes_mouth='RGBA: pupils B=255, mouth disc rgb=0',
                        contact_shadows='shadow cell stores opacity in R channel (rgb equal); draw as black * tex.r * k',
                        textures='ALL plates/food/yolk/sauce/box/balls/frog/eyes use atlas_food.webp (1024x1024: dish1|dish2 / curry|frog); spoon/spoon_food/table_props/contact_shadows use atlas_props.webp (1024x1024). atlas_plate.webp is retired.',
                        worldSpace='food_batch,yolk_curry_gloss,curry_balls,table_props,contact_shadows,table are baked in WORLD space; plate_*, curry_box, frog_*, spoon, spoon_food are LOCAL (origin bottom-centre) placed by anchors (yaw about +Y)'))
    json.dump(meta, open(os.path.join(BUILD, 'meta.json'), 'w'), indent=1)
    import render_assets
    render_assets.run(built, place, meta, dict(CC=CC, D=D), BUILD, RENDERS, PUB, dict(frog_pos=frog_pos, fyaw=fyaw))


main()
