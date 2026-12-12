#!/usr/bin/env python3
"""Phase 2: WebP conversion + quantised assets.js packer (pure stdlib; needs cwebp on PATH).
Usage: python3 pipeline/pack_assets.py
Binary layout per mesh (little-endian): pos Int16[v*3] | norm Int8[v*2] (octahedral) | uv Uint16[v*2] |
extra (Uint8[v*4] RGBA if hasColor, else Uint8[v] padded to even if hasAttr) | idx Uint16[i]
"""
import os, sys, json, math, struct, base64, gzip, subprocess, zipfile, io

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
BUILD = os.path.join(HERE, 'build')
OUT = os.path.join(ROOT, 'public', 'assets')
os.makedirs(OUT, exist_ok=True)
ORDER = ['table', 'plate_porcelain', 'plate_steel', 'curry_box', 'food_batch', 'yolk_curry_gloss', 'curry_balls',
         'frog_body', 'frog_eyes_mouth', 'spoon', 'spoon_food', 'table_props', 'contact_shadows']
ATTR_NAME = {'food_batch': 'aPortion', 'yolk_curry_gloss': 'aPortion', 'curry_balls': 'aBallId', 'table_props': 'aPropId'}
BUDGET_TRIS, BUDGET_JS_KB, BUDGET_TEX_KB, BUDGET_POSTER_KB = 21500, 235, 190, 35


def webp(src, dst, q, size=None):
    cmd = ['cwebp', '-quiet', '-q', str(q), '-m', '6', '-pass', '10', src, '-o', dst]
    subprocess.check_call(cmd)
    return os.path.getsize(dst)


def oct_enc(n):
    x, y, z = n
    l = abs(x) + abs(y) + abs(z) or 1.0
    x, y, z = x / l, y / l, z / l
    if z < 0:
        x, y = (1 - abs(y)) * (1 if x >= 0 else -1), (1 - abs(x)) * (1 if y >= 0 else -1)
    return int(round(x * 127)), int(round(y * 127))


def pack_mesh(name):
    d = json.load(open(os.path.join(BUILD, 'mesh_%s.json' % name)))
    pos, nrm, uv, idx = d['pos'], d['nrm'], d['uv'], d['idx']
    v = len(pos) // 3
    mn = [min(pos[k::3]) for k in range(3)]
    mx = [max(pos[k::3]) for k in range(3)]
    span = [max(mx[k] - mn[k], 1e-6) for k in range(3)]
    buf = bytearray()
    q = []
    for i in range(v):
        for k in range(3):
            q.append(int(round((pos[i * 3 + k] - mn[k]) / span[k] * 65535)) - 32768)
    buf += struct.pack('<%dh' % len(q), *q)
    on = []
    for i in range(v):
        on += oct_enc(nrm[i * 3:i * 3 + 3])
    buf += struct.pack('<%db' % len(on), *on)
    if len(buf) % 2:
        buf += b'\x00'
    buf += struct.pack('<%dH' % (v * 2), *[int(round(min(max(u, 0.0), 1.0) * 65535)) for u in uv])
    has_color = d.get('col') is not None
    has_attr = (not has_color) and d.get('attr') is not None
    if has_color:
        buf += bytes(d['col'])
    elif has_attr:
        buf += bytes(d['attr'])
        if len(buf) % 2:
            buf += b'\x00'
    buf += struct.pack('<%dH' % len(idx), *idx)
    ent = dict(vCount=v, iCount=len(idx), tris=len(idx) // 3, min=[round(x, 6) for x in mn], span=[round(x, 6) for x in span],
               hasColor=has_color, hasAttr=has_attr, b64=base64.b64encode(bytes(buf)).decode('ascii'))
    if has_attr:
        ent['attrName'] = ATTR_NAME[name]
    return ent


def main():
    report = {}
    # ---- textures
    tex_kb = 0
    for src, dst, q in (('atlas_food.png', 'atlas_food.webp', 72), ('atlas_plate.png', 'atlas_plate.webp', 72),
                        ('atlas_props.png', 'atlas_props.webp', 72), ('bg.png', 'bg.webp', 72)):
        sz = webp(os.path.join(BUILD, src), os.path.join(OUT, dst), q)
        report[dst] = sz; tex_kb += sz
    q = 60
    psz = webp(os.path.join(BUILD, 'poster_final.png'), os.path.join(OUT, 'poster.webp'), q)
    while psz > BUDGET_POSTER_KB * 1024 and q > 30:
        q -= 4
        psz = webp(os.path.join(BUILD, 'poster_final.png'), os.path.join(OUT, 'poster.webp'), q)
    report['poster.webp'] = psz; report['poster_q'] = q
    # ---- meshes
    meta = json.load(open(os.path.join(BUILD, 'meta.json')))
    meshes = {n: pack_mesh(n) for n in ORDER}
    total_tris = sum(m['tris'] for m in meshes.values())
    meta['textures'] = dict(food='atlas_food.webp', plate='atlas_plate.webp', props='atlas_props.webp', bg='bg.webp', poster='poster.webp',
                            sizes=dict(food=[1024, 1024], plate=[512, 1024], props=[512, 512], bg=[512, 256]))
    meta['atlasLayout'] = dict(
        foodCells=dict(rice=[0, 0, 256, 256], meat=[256, 0, 256, 256], egg=[512, 0, 256, 256], cucumber=[768, 0, 256, 256], yolk=[0, 256, 256, 256],
                       sauce=[256, 256, 256, 256], ball=[512, 256, 256, 256], box=[768, 256, 256, 256], frog=[0, 512, 256, 256], paletteRowY=960),
        propsCells=dict(billFront=[0, 0, 256, 118], billBack=[0, 118, 256, 118], chili=[0, 236, 256, 272], tin=[256, 0, 256, 112], lime=[256, 112, 256, 288],
                        shadow=[256, 432, 80, 80], paletteOrigin=[256, 400]),
        plateCells=dict(top=[0, 0, 512, 512], bottom=[0, 512, 512, 512]))
    meta['budget'] = dict(totalTris=total_tris, trisByMesh={n: m['tris'] for n, m in meshes.items()})
    js = 'window.__NW_ASSETS=' + json.dumps(dict(meta=meta, meshes=meshes), separators=(',', ':')) + ';\n'
    open(os.path.join(OUT, 'assets.js'), 'w').write(js)
    gz = len(gzip.compress(js.encode(), 9))
    zbuf = io.BytesIO()
    with zipfile.ZipFile(zbuf, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr('assets.js', js)
    report.update(assets_js_raw=len(js), assets_js_gzip=gz, assets_js_zip=len(zbuf.getvalue()), total_tris=total_tris,
                  textures_total_no_poster=tex_kb, tris=dict((n, m['tris']) for n, m in meshes.items()),
                  verts=dict((n, m['vCount']) for n, m in meshes.items()))
    ok = (total_tris <= BUDGET_TRIS, gz <= BUDGET_JS_KB * 1024, tex_kb <= BUDGET_TEX_KB * 1024, psz <= BUDGET_POSTER_KB * 1024)
    report['budget_ok'] = dict(zip(('tris', 'assets_js', 'textures', 'poster'), ok))
    json.dump(report, open(os.path.join(HERE, 'build', 'pack_report.json'), 'w'), indent=1)
    print(json.dumps(report, indent=1))
    return 0 if all(ok) else 2


if __name__ == '__main__':
    sys.exit(main())
