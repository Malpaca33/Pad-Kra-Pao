# 嘎抛饭喂奶蛙 · 阶段状态与断点日志（STATUS）

> 每次里程碑完成均实时更新本文件并做本地 `git commit`，防止长流程中断丢状态。

- **项目目录**：`/Users/mac/Projects/NaiwaIP/naiwa-gapao-rice_嘎抛饭喂奶蛙`
- **执行模式**：`/swarm`（`Gemini 4 Neon (Medium)` 并行管线）
- **最后更新时间**：2026-12-12 13:58

## 阶段总览

| 阶段 | 状态 | 负责人 | 关键产出与验收指标 |
| :--- | :--- | :--- | :--- |
| **阶段 0 · 立项、参考归档、UIUX 规范与基准确认** | ✅ 已完成 | coordinator + Opus 5.5 | `references/01_raw`~`04_annotated`、`docs/UI_UX_EXECUTION_SPEC.md`、`docs/PLAN.md` |
| **阶段 1 · Blender 5.2 全量建模（A01–A12）** | ✅ 已完成（2026-12-12） | `assets-3d` | `pipeline/build_gapao_assets.py`、实渲 `asset_sheet.png`、`poster.webp`（含新增精确 50000 奶币、精化圆盘/流心荷包蛋、酸柑水≈2×甜辣酱体积） |
| **阶段 2 · WebP 图集与零 `.glb` 量化打包** | ✅ 已完成（2026-12-12） | `assets-3d` | `public/assets/assets.js` + `atlas_*.webp` + `bg.webp` + `poster.webp`（三角面 ≤ 22k） |
| **阶段 3 · Three.js r162 单文件运行时 + 交互/ASMR/HUD** | ✅ 已完成（2026-12-12） | `runtime-web` | `index.html`、`src/`（16 模块）、`scripts/build.mjs`、`dist/`、`releases/naiwa-gapao-rice.zip`（393.63 KB ≤ 650 KB，G4 0 命中，G5 acorn ES2017 0 报错） |
| **阶段 4 · G1–G12 全门禁与小红书审计** | ⏳ 待验收 | `verifier` | `audit_artifact.py` 0 ERROR、G1–G12 实测数据、4 尺寸零遮挡截图 |

## 关键纠偏与用户追加要求（已锁定）
1. **奶币精准素材**：使用 `/Users/mac/Downloads/嘎抛饭参考图/` 中 `13:53` 新增的 3 张高清正反面图（`4DF1914D...jpg`、`9AF9E1EE...jpg`、`45CDBAEDE...jpg`）。
2. **米色圆盘子**：严格还原用户实拍 `crop_plate_beige_phedmark.jpg` 的浅宽边陶盘轮廓与复古泰文红绿花卉盘缘贴图。
3. **荷包蛋流心**：焦脆波浪蕾丝蛋白边 + 饱满橙黄高光蛋黄 + 黑芝麻，轻点戳破触发 1.2s 金黄蛋液沿米饭真实扩散。
4. **酸柑水与甜辣酱比例**：酸柑水塑料瓶体积约等于泰式甜辣酱玻璃瓶的 **2 倍**（例如甜辣酱高 `0.20 m` / 半径 `0.032 m`，酸柑水高 `0.245 m` / 半径 `0.043 m`）。

## 阶段 1/2 实测数据（assets-3d）
- 三角面合计 **14,048** / 21,500：table 66｜陶盘 1,344｜钢盘 1,152｜纸盒 640｜food_batch 2,964｜yolk_curry_gloss 312｜丸子 1,344｜奶蛙 2,216（官方 lite 原样，未精简）｜眼口 282｜勺 1,080｜勺中食物 120｜table_props 2,508｜接触阴影 20
- `assets.js` 原始 292,944 B，gzip 159,566 B（≤235 KB）；贴图合计 73,868 B（food 29,072 / plate 13,554 / props 29,124 / bg 2,118，≤190 KB）；`poster.webp` 18,642 B（q60，≤35 KB）
- 酸柑水/甜辣酱体积比 2.000（酸柑水径向缩放 0.927，最大直径约 0.080 m，高 0.245 m）
- 重建：`Blender --background --factory-startup --python pipeline/build_gapao_assets.py && python3 pipeline/pack_assets.py && node pipeline/verify_assets.mjs`
- 渲染：`pipeline/renders/asset_sheet.png`、`public/assets/poster.webp`（运行时机位 FOV32°/俯角52°，360×640，奶蛙嘴 (0.56W,0.30H)）
- 世界坐标网格：table / food_batch / yolk_curry_gloss / curry_balls / table_props / contact_shadows；局部坐标网格（原点底面中心，靠 `meta.anchors` 摆放）：plate_*、curry_box、frog_*、spoon、spoon_food

- 修订（verifier #6）：陶盘/钢盘 X 锚点拉开为 -0.160/+0.170（净缝 0.0525 m ≈ 0.079W，相机距离按内容宽 0.92W 重解为 2.5123 m），海报勺内食物已隐藏，酸柑水/甜辣酱贴图已按轮廓归一去白边；assets.js gzip 159496 B，贴图 79112 B，poster 19286 B。

## 阶段 3 实测数据（runtime-web）
- 最终包体（G1）：`releases/naiwa-gapao-rice.zip` = **403,076 B（393.63 KB / 预算 650 KB）**
- 单文件打包：`dist/assets/app.js`（Three.js r162 tree-shaken + 16 运行时模块，ES2017 classic IIFE）原始 541,476 B，`assets.js` 原始 292,888 B
- 语法门禁（G5）：`acorn --ecma2017` 解析 `app.js` 与 `assets.js` 均为 **0 报错**
- 禁用 API 门禁（G4）：`dist/` 全量扫描 **0 命中**（无 `fetch(`/`XMLHttpRequest`/`WebAssembly`/`new Worker`/`type="module"`/`.glb`/`eval(`/`new Function`/`http://`/`https://`）
- 小红书审计：`audit_artifact.py ./dist` 与 `audit_artifact.py ./releases/naiwa-gapao-rice.zip` 均 `PASS: 8 file(s), 0 warning(s)`
- DOM 节点：`index.html` 静态 **39** 节点（运行时移除 `#poster` 后 **37**，≤ 40）；设计 Draw Calls 上限 **15**（≤ 16）；已暴露 `window.__GAPAO_DEBUG__` 供 verifier 跑 G2/G3/G7/G11 实测
