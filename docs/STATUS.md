# 嘎抛饭喂奶蛙 · 阶段状态与断点日志（STATUS）

> 每次里程碑完成均实时更新本文件并做本地 `git commit`，防止长流程中断丢状态。

- **项目目录**：`/Users/mac/Projects/NaiwaIP/naiwa-gapao-rice_嘎抛饭喂奶蛙`
- **执行模式**：`/swarm`（`Gemini 4 Neon (Medium)` 并行管线）
- **最后更新时间**：2026-12-12 14:25

## 阶段总览

| 阶段 | 状态 | 负责人 | 关键产出与验收指标 |
| :--- | :--- | :--- | :--- |
| **阶段 0 · 立项、参考归档、UIUX 规范与基准确认** | ✅ 已完成 | coordinator + Opus 5.5 | `references/01_raw`~`04_annotated`、`docs/UI_UX_EXECUTION_SPEC.md`、`docs/PLAN.md` |
| **阶段 1 · Blender 5.2 全量建模（A01–A12）** | ✅ 已完成（2026-12-12） | `assets-3d` | `pipeline/build_gapao_assets.py`、实渲 `asset_sheet.png`、`poster.webp`（含新增精确 50000 奶币、精化圆盘/流心荷包蛋、酸柑水≈2×甜辣酱体积） |
| **阶段 2 · WebP 图集与零 `.glb` 量化打包** | ✅ 已完成（2026-12-12） | `assets-3d` | `public/assets/assets.js` + `atlas_*.webp` + `bg.webp` + `poster.webp`（三角面 ≤ 22k） |
| **阶段 3 · Three.js r162 单文件运行时 + 交互/ASMR/HUD** | ✅ 已完成（2026-12-12） | `runtime-web` | `index.html`、`src/`（16 模块）、`scripts/build.mjs`、`dist/`、`releases/naiwa-gapao-rice.zip`（393.63 KB ≤ 650 KB，G4 0 命中，G5 acorn ES2017 0 报错） |
| **阶段 4 · G1–G12 全门禁与小红书审计** | ✅ 已完成（2026-12-12） | `verifier` | `audit_artifact.py` 0 ERROR / 0 WARNING、G1–G11 全通过（G12 真机未实测）、4 尺寸零遮挡截图实测通过 |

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

## 阶段 4 门禁实测总表（verifier，2026-12-12）

| # | 门禁 | 实测结果 | 阈值 / 判定 |
| :--- | :--- | :--- | :--- |
| **G1** | 包体 & 审计 | `releases/naiwa-gapao-rice.zip` = **403,076 B（393.63 KB）**；`audit_artifact.py` 对 `./dist` 与 `./releases/naiwa-gapao-rice.zip` 均 `PASS: 8 file(s), 0 warning(s)` | ✅ 通过（≤ 650 KB） |
| **G2** | Draw Call | Headless Chrome WebGL 实测 idle & `REFILL` 峰值 `renderer.info.render.calls` = **14** | ✅ 通过（≤ 16） |
| **G3** | 三角面 | Headless Chrome WebGL 实测峰值 `renderer.info.render.triangles` = **13,930**（离线资产总量 14,048） | ✅ 通过（≤ 22,000） |
| **G4** | 禁用 API | `grep -rnF` 扫描 `dist/` 10 项禁用项（`fetch(`/`XMLHttpRequest`/`WebAssembly`/`new Worker`/`type="module"`/`.glb`/`eval(`/`new Function`/`http://`/`https://`）全 **0 命中** | ✅ 通过（0 命中） |
| **G5** | ES2017 语法 | `npx acorn --ecma2017 --silent` 解析 `dist/assets/app.js` 与 `dist/assets/assets.js` 均 **0 报错** | ✅ 通过（0 报错） |
| **G6** | 静态首屏 | 禁用 JS 打开 `index.html`：`#poster` 加载 `poster.webp` 可见 + HUD 胶囊与 `正在摆盘…` 正常渲染，DOM 39 节点 | ✅ 通过 |
| **G7** | 交互状态机 | 真指针拖拽实测 `IDLE → SCOOPING → CARRYING → ANTICIPATION → CHEWING → REFILL → IDLE` 全 6 态；戳破蛋黄流心扩散、5 食材表情贴纸（`辣！`/`流心～`/`咔嚓`/`Q 弹`）、躺娃支架/奶币点击弹跳、戳奶蛙均通过 | ✅ 通过 |
| **G8** | 4 尺寸零遮挡 | `390×844`、`360×780`、`414×896`、`768×1024` 实拍截图目视 + 包围盒检测：HUD 严格位于 Z1/Z5，零遮挡嘴部锚点/菜盘/勺停放点，0 报错 | ✅ 通过 |
| **G9** | 生命周期 | `visibilitychange` 隐藏/恢复 + `WEBGL_lose_context` 模拟丢上下文显示 `#poster` 并 `restoreContext()` 自动恢复渲染，0 报错 | ✅ 通过 |
| **G10** | 存储降级 | 删除 `window.xhs` 且 `localStorage` 抛 `SecurityError` 条件下可正常游玩喂食，0 报错 | ✅ 通过 |
| **G11** | 战绩卡 | 生成 `1080×1440` JPEG 点菜票据卡，画框内奶蛙头顶留白充足且背景主相机即时恢复不拉伸；无 `window.xhs` 时点击保存降级显示 `长按图片保存` 且 0 `alert` | ✅ 通过 |
| **G12** | 真机帧率 | 无物理中端安卓真机环境 | ⚠️ 未实测（需真机扫码补测） |

## 升级：Tripo PBR + 精修奶蛙 + 疏朗布局（assets-3d，2026-12-12）
- 输入：5 个 Tripo GLB（`pipeline/tripo_drop/`）+ `奶蛙_抱肚_四边面有色_精修版.glb`；管线 `pipeline/tripo.py`（焊接 + Blender 塌陷精简 + 折痕法线 + 按三角形颜色/高度分类）、`pipeline/tripo_assets.py`（各批次处理）、`pipeline/build_gapao_assets.py`（装配/渲染）。
- 分类：两盘按 颜色+高度 拆成 盘 / 米饭 / 肉末 / 蛋白 / 青瓜×3 / 蛋黄，写入 `aPortion`；咖喱批次拆 纸盒 / 咖喱汁 / 单颗丸子（克隆 6 颗，`aBallId` 0..5）；勺 / 躺卧支架按空间拆分；调料三件按 x 聚类并做圆柱重烘焙（标签不被精简撕裂）。
- 贴图：`atlas_food.webp` 1024²（dish1｜dish2／curry｜frog 四个 512 槽，q76）、`atlas_props.webp` 1024²（勺+支架｜三调料条带／奶币正反+阴影+色板，q76）；`atlas_plate.webp` 退役。
- 酸柑水/甜辣酱体积比 2.000（酸柑水径向 ×1.024，直径≈0.074 m）；两盘净缝 0.09W（陶盘 x=-0.1803、钢盘 x=+0.1603，相机距离重解 2.5455 m）。
- 实测：三角面 12956｜assets.js gzip 227755 B（≤235 KB）｜贴图 153348 B（≤190 KB）｜poster 20320 B。

- 修订（verifier #21）：钢盘 999 面（crease 80°）、两盘食物面数上调、躺卧支架 1000 面、罐头盖 UV 收拢为单一银色纹素；量化改为 pos 11-bit / uv 12-bit / 法线 4 的倍数（解码公式不变）。实测 三角面 13925｜assets.js gzip 236714 B｜贴图 153322 B｜poster 20344 B。

## 阶段 4 复验（Tripo PBR 升级版，verifier，commit 5ed6634）
- G1：ZIP **555,037 B（542 KB）**；`audit_artifact.py` dist/zip 均 `PASS: 7 file(s), 0 warning(s)`
- G2/G3：峰值 calls **14**，triangles **13,847**
- G4 0 命中；G5 acorn ES2017 0 报错；G6 静态首屏通过；G7 6 态+5 食材贴纸通过；G8 四尺寸零遮挡、0 报错；G9/G10/G11 通过
- G12：未实测（无真机）
- 视觉：钢桌回银灰、勺粉/奶蛙黄（ColorManagement 修复）、钢盘平滑；截图 `brain/2ea4b333-.../g8_*.png`

## 新机制与 Draw Call 整改（runtime-web）
- Draw Call：陶盘/钢盘内底并入盘体网格（-2）；钞票池改 InstancedMesh（任意张数 1 次）；口腔仅张嘴时绘制、粒子仅活跃时绘制 → 峰值预期 <= 15（待 verifier 实测）。
- 味觉炼金：点三花淡奶/甜辣酱/酸柑水 → 下一口（或勺中食物）带风味；酸=脸部内爆 0.45s，辣=红晕升级，奶=灭火，三合一=面瘫 1.8s 后推出 50000 奶币。
- 喜剧三拍：撤回勺（5s 内）第 1 次眨眼 `？`、第 2 次眯眼 `盯…`、第 3 次扑咬吸勺 `别晃了！`；咖喱丸子慢移经过躺蛙 0.45s → `截胡！`。
- 吃撑发福：每桌 36 口充满（`uBelly` 顶点着色器），满腹拒绝喂食 `吃撑了！`；结账扣币 / 再来一桌 / 轻点满腹奶蛙 → 打嗝放气。
- UX：触屏瞄准偏移 20→44px；闭眼特写期间触摸不再被吞掉。

## 阶段 4 复验（condiment/tease/heist/belly 版，verifier，HEAD eb39272）
- G1 ZIP **640,983 B（625.96 KB，余量仅 ~24 KB）**；audit_artifact dist/zip 均 PASS 0 warn｜G2 峰值 **14** calls（此前 HEAD 0a9918e 曾 16/17，已修）｜G3 **19,297** tris｜G4 0 命中｜G5 acorn OK
- G6/G8（4 尺寸零遮挡、0 报错）/G9/G10 通过；G7 六态全触发；调料倒入、酸到内爆、虚晃三拍吸勺、36 口吃撑 `吃撑了！`、结账面板均实测触发
- 已知偏差（非门禁）：DOM 节点 94（>规范 40）；战绩卡 1080×1520（规范 1440）；食材贴纸文案已改版
- 待改：镜头过紧致瓷盘/淡奶罐/躺蛙/勺停放点被边缘裁切；`下一口加三花淡奶` 贴纸左侧出屏；G12 未实测
