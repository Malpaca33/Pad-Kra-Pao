# 嘎抛饭喂奶蛙（Naiwa Gapao Rice）

小红书离线 3D 交互小工具：鱼鳞旋纹不锈钢桌上的曼谷街边干饭体验。拖动粉舌瓷勺舀起焦边流心蛋嘎抛饭与大颗咖喱鱼蛋喂给奶蛙，戳旁边躺平的奶蛙吐出 3D 奶币，捡币入账后手动结账并生成干饭战绩卡。

## 运行与构建

- **本地一键启动**：双击根目录 `一键启动.command`（自动分配空闲本地端口并用浏览器打开 `dist/`）。
- **构建离线包与合规检查**：
  ```bash
  npm run build
  npm run verify:es2017
  ```
- **发布产物**：`releases/naiwa-gapao-rice.zip`（ES2017 兼容、零外链请求、体积 `< 650 KB`）及 `dist/` 静态站点（已接入 GitHub Pages 自动部署）。

## 目录结构

```text
naiwa-gapao-rice_嘎抛饭喂奶蛙/
├── index.html                    # 界面入口与 UI/UX 设计令牌样式
├── src/                          # Three.js 运行时源码（状态机、3D 射线拾取、离线音效、账单与战绩卡）
├── public/assets/                # 离线量化网格包与 WebP 贴图图集
├── dist/                         # 构建输出目录（GitHub Pages 静态部署源）
├── releases/                     # 小红书离线交付压缩包 naiwa-gapao-rice.zip
├── pipeline/                     # Blender 资产管线与实录音频切片打包脚本
├── scripts/build.mjs             # esbuild 打包与 ES2017 / 禁用 API / 体积门禁校验
└── 一键启动.command               # macOS 本地双击启动脚本
```
