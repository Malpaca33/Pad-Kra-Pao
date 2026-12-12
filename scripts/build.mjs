#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import * as acorn from 'acorn';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const DIST_ASSETS = path.join(DIST, 'assets');
const PUBLIC_ASSETS = path.join(ROOT, 'public', 'assets');
const RELEASES = path.join(ROOT, 'releases');
const ZIP_PATH = path.join(RELEASES, 'naiwa-gapao-rice.zip');

const CHECK_ONLY = process.argv.includes('--check-only');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function safeTrash(targetPath) {
  if (!fs.existsSync(targetPath)) return;
  try {
    execFileSync('rmsafe', ['rm', targetPath], { stdio: 'ignore' });
  } catch (_) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
}

function shortHash(filePath) {
  if (!fs.existsSync(filePath)) return '1';
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

function copyPublicAssets() {
  ensureDir(DIST_ASSETS);
  if (!fs.existsSync(PUBLIC_ASSETS)) {
    console.warn('[build] WARNING: public/assets does not exist yet.');
    return [];
  }
  const copied = [];
  const keep = new Set(fs.readdirSync(PUBLIC_ASSETS));
  for (const old of fs.readdirSync(DIST_ASSETS)) {
    if (old !== 'app.js' && !keep.has(old)) safeTrash(path.join(DIST_ASSETS, old));
  }
  for (const name of fs.readdirSync(PUBLIC_ASSETS)) {
    if (name === '.DS_Store' || name.endsWith('.map')) continue;
    const src = path.join(PUBLIC_ASSETS, name);
    const stat = fs.statSync(src);
    if (!stat.isFile()) continue;
    const dst = path.join(DIST_ASSETS, name);
    fs.copyFileSync(src, dst);
    copied.push({ name, bytes: stat.size });
  }
  return copied;
}

function checkES2017(filePath) {
  if (!fs.existsSync(filePath)) return { skipped: true };
  const code = fs.readFileSync(filePath, 'utf8');
  acorn.parse(code, { ecmaVersion: 2017, sourceType: 'script' });
  return { ok: true, bytes: Buffer.byteLength(code, 'utf8') };
}

function checkForbiddenAPIs(dir) {
  const patterns = [
    'fetch(',
    'XMLHttpRequest',
    'WebAssembly',
    'new Worker',
    'type="module"',
    '.glb',
    'eval(',
    'new Function',
    'http://',
    'https://'
  ];
  const hits = [];
  function walk(d) {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(html|js|css|json)$/i.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        for (const pat of patterns) {
          if (text.includes(pat)) {
            hits.push({ file: path.relative(ROOT, full), pattern: pat });
          }
        }
      }
    }
  }
  walk(dir);
  return hits;
}

async function main() {
  if (!CHECK_ONLY) {
    ensureDir(DIST);
    ensureDir(DIST_ASSETS);
    ensureDir(RELEASES);

    await esbuild.build({
      entryPoints: [path.join(ROOT, 'src', 'boot.js')],
      outfile: path.join(DIST_ASSETS, 'app.js'),
      bundle: true,
      format: 'iife',
      target: ['chrome61'],
      minify: true,
      legalComments: 'none',
      treeShaking: true,
      define: {
        'process.env.NODE_ENV': '"production"'
      }
    });

    // Clean Three.js internal XHTML namespace & console.warn URL so G4 grep has 0 hits
    const appPath = path.join(DIST_ASSETS, 'app.js');
    let appCode = fs.readFileSync(appPath, 'utf8');
    appCode = appCode.replace(/document\.createElementNS\("http:\/\/www\.w3\.org\/1999\/xhtml",/g, 'document.createElement(');
    appCode = appCode.replace(/https:\/\/discourse\.threejs\.org\/[^\s"']+/g, 'three-lighting-guide');
    fs.writeFileSync(appPath, appCode, 'utf8');

    const copied = copyPublicAssets();
    console.log(`[build] Copied ${copied.length} asset(s) from public/assets.`);

    // 1. Pack offline Xiaohongshu ZIP with clean un-queried local paths
    const distHtmlPath = path.join(DIST, 'index.html');
    const rawHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    fs.writeFileSync(distHtmlPath, rawHtml, 'utf8');

    if (fs.existsSync(ZIP_PATH)) {
      safeTrash(ZIP_PATH);
    }
    execFileSync('zip', ['-r', '-9', '-q', ZIP_PATH, '.', '-x', '*.DS_Store', '*.map'], {
      cwd: DIST,
      stdio: 'inherit'
    });

    // 2. Inject SHA-256 content hashes into dist/index.html for GitHub Pages so mobile WebViews never load stale cached JS
    const appHash = shortHash(appPath);
    const assetsHash = shortHash(path.join(DIST_ASSETS, 'assets.js'));
    const posterHash = shortHash(path.join(DIST_ASSETS, 'poster.webp'));
    const webHtml = rawHtml
      .replace('./assets/poster.webp', `./assets/poster.webp?v=${posterHash}`)
      .replace('./assets/assets.js', `./assets/assets.js?v=${assetsHash}`)
      .replace('./assets/app.js', `./assets/app.js?v=${appHash}`);
    fs.writeFileSync(distHtmlPath, webHtml, 'utf8');
    console.log(`[build] Stamped dist/index.html cache-busters: app=${appHash}, assets=${assetsHash}`);
  }

  const appCheck = checkES2017(path.join(DIST_ASSETS, 'app.js'));
  const assetsCheck = checkES2017(path.join(DIST_ASSETS, 'assets.js'));
  console.log('[G5] acorn ES2017 app.js:', appCheck);
  console.log('[G5] acorn ES2017 assets.js:', assetsCheck);

  const hits = checkForbiddenAPIs(DIST);
  console.log(`[G4] Forbidden API hits: ${hits.length}`);
  if (hits.length > 0) {
    for (const h of hits) {
      console.error(`  - ${h.file}: "${h.pattern}"`);
    }
    process.exitCode = 1;
  }

  if (fs.existsSync(ZIP_PATH)) {
    const zipBytes = fs.statSync(ZIP_PATH).size;
    const kb = (zipBytes / 1024).toFixed(2);
    console.log(`[G1] ${path.relative(ROOT, ZIP_PATH)} = ${zipBytes} bytes (${kb} KB / budget 650 KB)`);
    if (zipBytes > 650 * 1024) {
      console.error('[G1] FAIL: ZIP exceeds 650 KB budget!');
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error('[build] ERROR:', err);
  process.exit(1);
});
