"""Blender rendering: asset sheet + poster. Called from build_gapao_assets.main()."""
import os, math, shutil
import numpy as np
import bpy
from mathutils import Vector
from nwlib import png_write, roty, smoothstep, fbm

BRAIN = '/Users/mac/.gemini/antigravity/brain/e073806c-7404-46b4-be81-0f4ef3a6fc19'


def bl(p):
    p = np.asarray(p)
    return np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)


def swirl_tex(n=1024, x0=-1.0, x1=1.0, z0=-0.9, z1=1.4):
    xs = np.linspace(x0, x1, n); zs = np.linspace(z0, z1, n)
    X, Z = np.meshgrid(xs, zs)
    rho = 0.05; dx = rho * math.sqrt(3); dz = rho * 0.9
    j = np.round(Z / dz)
    best = None
    for dj in (-1, 0, 1):
        r = j + dj
        off = (r % 2) * dx / 2
        cx = np.round((X - off) / dx) * dx + off
        cz = r * dz
        d = np.hypot(X - cx, Z - cz)
        if best is None:
            best = (d, cx, cz)
        else:
            m = d < best[0]
            best = (np.where(m, d, best[0]), np.where(m, cx, best[1]), np.where(m, cz, best[2]))
    d, cx, cz = best
    th = np.arctan2(Z - cz, X - cx)
    dd = np.clip(d / (rho * 1.05), 0, 1)
    v = 0.60 + 0.24 * np.cos(2 * th - 0.9) * (0.35 + 0.65 * dd) + 0.04 * np.sin(dd * 70)
    v = v * (0.96 + 0.08 * fbm(n, n, 7, 30, 2))
    col = np.stack([v * 0.74, v * 0.77, v * 0.79], -1)
    col = np.where((dd > 0.97)[..., None], col * 0.7, col)
    return np.clip(col, 0, 1)


def img_from(path, name):
    im = bpy.data.images.load(path); im.name = name
    return im


def np_to_image(name, arr):
    h, w = arr.shape[:2]
    im = bpy.data.images.new(name, w, h, alpha=False)
    rgba = np.concatenate([arr[..., :3], np.ones((h, w, 1))], -1).astype(np.float32)
    im.pixels.foreach_set(rgba.ravel()); im.pack()
    return im


def mk_mat(name, image=None, rough=0.5, metal=0.0, spec=0.5, color=(0.8, 0.8, 0.8), coat=0.0, emit=False, shadow=False, attr=None, emit_tex=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    if emit or attr:
        em = nt.nodes.new('ShaderNodeEmission')
        if attr:
            an = nt.nodes.new('ShaderNodeAttribute'); an.attribute_name = attr
            nt.links.new(an.outputs['Color'], em.inputs['Color'])
        else:
            t = nt.nodes.new('ShaderNodeTexImage'); t.image = image
            nt.links.new(t.outputs['Color'], em.inputs['Color'])
        nt.links.new(em.outputs[0], out.inputs[0])
        return m
    if shadow:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = image
        tr = nt.nodes.new('ShaderNodeBsdfTransparent'); bk = nt.nodes.new('ShaderNodeBsdfDiffuse'); bk.inputs['Color'].default_value = (0, 0, 0, 1)
        mx = nt.nodes.new('ShaderNodeMixShader')
        sp = nt.nodes.new('ShaderNodeSeparateColor')
        mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 0.55
        nt.links.new(t.outputs['Color'], sp.inputs[0]); nt.links.new(sp.outputs[0], mul.inputs[0])
        nt.links.new(mul.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(bk.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], out.inputs[0])
        return m
    b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if 'Specular IOR Level' in b.inputs:
        b.inputs['Specular IOR Level'].default_value = spec
    if coat and 'Coat Weight' in b.inputs:
        b.inputs['Coat Weight'].default_value = coat
    if image is not None:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = image; t.interpolation = 'Linear'; t.extension = 'EXTEND'
        nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
        if emit_tex:
            nt.links.new(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = emit_tex
    else:
        b.inputs['Base Color'].default_value = (*color, 1)
    nt.links.new(b.outputs[0], out.inputs[0])
    return m


def mk_obj(name, pos, nrm, uv, tris, mat, col=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(bl(pos).tolist(), [], tris.tolist()); me.update()
    lv = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', lv)
    u = me.uv_layers.new(name='UV'); u.data.foreach_set('uv', uv[lv].ravel())
    try:
        me.normals_split_custom_set_from_vertices(bl(nrm).tolist())
    except Exception as e:
        print('normals fail', e)
    if col is not None:
        ca = me.color_attributes.new('col', 'FLOAT_COLOR', 'POINT')
        ca.data.foreach_set('color', np.concatenate([col[:, :3], np.ones((len(col), 1))], 1).ravel())
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    return ob


def read_png(path):
    im = bpy.data.images.load(path); w, h = im.size
    a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a)
    return a.reshape(h, w, 4)[::-1][..., :3]


def run(built, place, meta, cam_info, BUILD, RENDERS, PUB, extra):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
        try:
            sc.render.engine = eng; break
        except TypeError:
            continue
    try:
        sc.eevee.taa_render_samples = 24
    except Exception:
        pass
    sc.view_settings.view_transform = 'Standard'
    sc.render.image_settings.file_format = 'PNG'
    sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True
    bgn = sc.world.node_tree.nodes['Background']; bgn.inputs[0].default_value = (0.30, 0.27, 0.24, 1); bgn.inputs[1].default_value = 1.0

    food = img_from(os.path.join(BUILD, 'atlas_food.png'), 'food'); plate = img_from(os.path.join(BUILD, 'atlas_plate.png'), 'plate')
    props = img_from(os.path.join(BUILD, 'atlas_props.png'), 'props'); bgi = img_from(os.path.join(BUILD, 'bg.png'), 'bg')
    swim = np_to_image('swirl', swirl_tex())
    M = dict(
        table=mk_mat('table', swim, 0.4, 0.45, 0.8, emit_tex=0.55), plate_porcelain=mk_mat('porc', plate, 0.16, 0.0, 0.7, coat=0.4),
        plate_steel=mk_mat('steel', None, 0.28, 1.0, 0.8, color=(0.72, 0.74, 0.76)), curry_box=mk_mat('box', food, 0.8),
        food_batch=mk_mat('food', food, 0.6), yolk_curry_gloss=mk_mat('yolk', food, 0.1, 0.0, 0.8, coat=0.8), curry_balls=mk_mat('balls', food, 0.55),
        frog_body=mk_mat('frog', food, 0.5), frog_eyes_mouth=mk_mat('eyes', food, 0.05, 0.0, 1.0, coat=1.0), spoon=mk_mat('spoon', food, 0.07, 0.0, 0.9, coat=0.8),
        spoon_food=mk_mat('spfood', food, 0.7), table_props=mk_mat('props', props, 0.3, 0.0, 0.6, coat=0.2),
        contact_shadows=mk_mat('shadow', props, shadow=True))
    objs = {}
    for name, b in built.items():
        pos, nrm = b['pos'], b['nrm']
        if name in place:
            p0, yaw = place[name]
            R = roty(yaw)
            pos = pos @ R.T + p0; nrm = nrm @ R.T
        objs[name] = mk_obj(name, pos, nrm, b['uv'], b['tris'], M[name], None)
    fb = built['frog_body']; p0, yaw = place['frog_body']; R = roty(yaw)
    objs['frog_mask'] = mk_obj('frog_mask', fb['pos'] @ R.T + p0, fb['nrm'] @ R.T, fb['uv'], fb['tris'], mk_mat('mask', attr='col'), col=fb['col'])
    zb = meta['anchors']['bgPlane']['z']; hw = meta['anchors']['bgPlane']['halfWidth']; hh = meta['anchors']['bgPlane']['height']
    quad = np.array([[-hw, 0, zb], [hw, 0, zb], [hw, hh, zb], [-hw, hh, zb]])
    objs['bg'] = mk_obj('bg', quad, np.tile([0, 0, 1.0], (4, 1)), np.array([[0, 0], [1, 0], [1, 1], [0, 1]], float), np.array([[0, 1, 2], [0, 2, 3]]), mk_mat('bg', bgi, emit=True))
    g = np.array([[-3, 0, -3], [3, 0, -3], [3, 0, 3], [-3, 0, 3]], float)
    objs['ground'] = mk_obj('ground', g, np.tile([0, 1.0, 0], (4, 1)), np.zeros((4, 2)), np.array([[0, 3, 2], [0, 2, 1]]), mk_mat('ground', None, 0.9, color=(0.55, 0.54, 0.52)))

    def light(kind, rot, energy, color=(1, 1, 1)):
        l = bpy.data.lights.new(kind, kind); l.energy = energy; l.color = color
        o = bpy.data.objects.new(kind, l); o.rotation_euler = rot; o.location = (0, 0, 3); sc.collection.objects.link(o)
    light('SUN', (math.radians(48), math.radians(8), math.radians(-28)), 3.2, (1.0, 0.95, 0.86))
    light('SUN', (math.radians(60), 0, math.radians(150)), 0.9, (0.80, 0.86, 1.0))
    cam_d = bpy.data.cameras.new('cam'); cam_d.sensor_fit = 'VERTICAL'
    cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
    CC = np.asarray(meta['camera']['position'])

    def set_cam_runtime():
        cam.location = (CC[0], -CC[2], CC[1]); cam.rotation_euler = (math.radians(90 - 52), 0, 0)
        cam_d.angle_y = math.radians(32.0); cam_d.clip_start = 0.05; cam_d.clip_end = 20

    def show(names):
        for n, o in objs.items():
            o.hide_render = n not in names

    # ---------------- poster (exact runtime camera)
    show((set(built) - {'spoon_food'}) | {'bg'})
    set_cam_runtime()
    sc.render.resolution_x, sc.render.resolution_y = 360, 640
    sc.render.filepath = os.path.join(BUILD, 'poster_raw.png'); bpy.ops.render.render(write_still=True)
    pa = read_png(os.path.join(BUILD, 'poster_raw.png'))
    png_write(os.path.join(BUILD, 'poster_final.png'), pa)
    # ---------------- tiles
    A = meta['anchors']
    fp = np.array(A['frog']['pos']); sp_ = np.array(A['spoonRest']['pos']); pl = np.array(A['platePorcelain']['pos']); st = np.array(A['plateSteel']['pos'])
    bx = np.array(A['curryBox']['pos']); P = {k: np.array(v['pivot']) for k, v in A['props'].items()}
    yc = np.array(A['yolkCenters'][0])
    foodset = ['food_batch', 'yolk_curry_gloss']
    tiles = [
        ('A01 Naiwa', ['frog_body', 'frog_eyes_mouth'], fp + [0, 0.15, 0], 0.22, (0.35, 0.25, 0.9)),
        ('A01 mask RGB', ['frog_mask'], fp + [0, 0.15, 0], 0.22, (0.35, 0.25, 0.9)),
        ('A02 spoon', ['spoon'], sp_ + [0, 0.01, 0], 0.11, (-0.3, 0.7, 0.7)),
        ('A03 plate', ['plate_porcelain'] + foodset, pl + [0, 0.02, 0], 0.18, (0.0, 0.95, 0.35)),
        ('A04 steel', ['plate_steel'] + foodset, st + [0, 0.02, 0], 0.20, (0.0, 0.95, 0.35)),
        ('A05 egg', foodset + ['plate_porcelain'], yc + [0, -0.01, 0], 0.075, (0.0, 0.8, 0.6)),
        ('A06 box+balls', ['curry_box', 'curry_balls'] + foodset, bx + [0, 0.02, 0], 0.14, (0.0, 0.9, 0.45)),
        ('A07 stand', ['table_props'], P['1'] + [0, 0.05, 0], 0.075, (0.5, 0.35, 0.85)),
        ('A08 50000', ['table_props'], P['2'] + [0, 0.0, 0], 0.085, (0.0, 1.0, 0.4)),
        ('A09 carnation', ['table_props'], P['3'] + [0, 0.05, 0], 0.075, (0.0, 0.2, 1.0)),
        ('A10+A11 chili/lime', ['table_props'], (P['4'] + P['5']) / 2 + [0, 0.12, 0], 0.17, (0.0, 0.15, 1.0)),
        ('A12 table+shadows', ['table', 'contact_shadows', 'spoon_food', 'bg'], None, None, None),
        ('frog head', ['frog_body', 'frog_eyes_mouth'], fp + roty(extra['fyaw']) @ np.array(A['frog']['head']), 0.07, tuple(roty(extra['fyaw']) @ np.array([0.2, 0.15, 1.0]))),
        ('A10 chili', ['table_props'], P['4'] + [0, 0.10, 0], 0.13, (0.0, 0.1, 1.0)),
        ('A11 lime', ['table_props'], P['5'] + [0, 0.12, 0], 0.15, (0.0, 0.1, 1.0)),
    ]
    tw = 320
    sc.render.resolution_x = sc.render.resolution_y = tw
    txt_curve = bpy.data.curves.new('t', 'FONT'); txt = bpy.data.objects.new('t', txt_curve); sc.collection.objects.link(txt)
    txt.parent = cam; txt.location = (-0.42, -0.50, -1.6); txt.scale = (0.12, 0.12, 0.12)
    tm = mk_mat('txt', None, 1.0, color=(1, 1, 1)); txt_curve.materials.append(tm)
    pb = tm.node_tree.nodes['Principled BSDF']
    pb.inputs['Emission Color'].default_value = (1, 1, 1, 1); pb.inputs['Emission Strength'].default_value = 1.0
    tile_imgs = []
    for i, (lab, names, ctr, r, dirv) in enumerate(tiles):
        show(set(names) | {'ground'})
        if lab.startswith('A12'):
            objs['ground'].hide_render = True
            set_cam_runtime(); cam_d.angle_y = math.radians(32)
        else:
            d = np.array(dirv, float); d /= np.linalg.norm(d)
            loc = ctr + d * (r / math.tan(math.radians(15)) * 1.02)
            cam.location = tuple(bl(loc))
            cam.rotation_euler = Vector(bl(ctr - loc)).to_track_quat('-Z', 'Y').to_euler()
            cam_d.angle_y = math.radians(30)
        cam_d.clip_start = 0.02
        txt_curve.body = lab
        sc.render.filepath = os.path.join(BUILD, 'tile_%02d.png' % i); bpy.ops.render.render(write_still=True)
        tile_imgs.append(os.path.join(BUILD, 'tile_%02d.png' % i))
    sheet = np.zeros((4 * tw, 4 * tw, 3)) + 0.12
    for i, pth in enumerate(tile_imgs):
        r_, c_ = divmod(i, 4)
        sheet[r_ * tw:(r_ + 1) * tw, c_ * tw:(c_ + 1) * tw] = read_png(pth)
    ph, pw = pa.shape[:2]
    k = tw / ph
    ys = (np.arange(tw) / k).astype(int).clip(0, ph - 1); wnew = int(pw * k)
    xs = (np.arange(wnew) / k).astype(int).clip(0, pw - 1)
    pt = pa[ys][:, xs]
    sheet[3 * tw:4 * tw, 3 * tw + (tw - wnew) // 2:3 * tw + (tw - wnew) // 2 + wnew] = pt
    png_write(os.path.join(RENDERS, 'asset_sheet.png'), sheet)
    os.makedirs(BRAIN, exist_ok=True)
    shutil.copy(os.path.join(RENDERS, 'asset_sheet.png'), os.path.join(BRAIN, 'asset_sheet.png'))
    shutil.copy(os.path.join(BUILD, 'poster_final.png'), os.path.join(BRAIN, 'poster_preview.png'))
    print('RENDER DONE')
