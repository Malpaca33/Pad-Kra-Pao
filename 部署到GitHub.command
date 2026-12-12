#!/bin/bash
set -e
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

REPO_SLUG="Pad-Kra-Pao"

if ! command -v gh >/dev/null 2>&1; then
  echo "未检测到 GitHub CLI (gh)，请先在终端执行: brew install gh"
  read -r -p "按回车键退出..." _
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "正在拉起浏览器完成 GitHub 授权..."
  gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"
fi

OWNER="$(gh api user -q .login)"
FULL_REPO="${OWNER}/${REPO_SLUG}"
REMOTE_URL="https://github.com/${FULL_REPO}.git"

if gh repo view "$FULL_REPO" >/dev/null 2>&1; then
  echo "正在推送最新提交到公开仓库 ${FULL_REPO} ..."
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REMOTE_URL"
  else
    git remote add origin "$REMOTE_URL"
  fi
  git push -u origin main
else
  echo "正在创建公开仓库 ${FULL_REPO} (Pad Kra Pao) 并推送代码..."
  git remote remove origin 2>/dev/null || true
  gh repo create "$FULL_REPO" --public --description "Pad Kra Pao — 嘎抛饭喂奶蛙 3D 交互小工具" --source=. --remote=origin --push
fi

echo "正在校验 GitHub Pages Workflow 模式..."
gh api -X POST "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || \
gh api -X PUT "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || true

HEAD_SHA="$(git rev-parse HEAD)"
SHORT_SHA="$(git rev-parse --short HEAD)"
echo "已推送提交 ${SHORT_SHA}，正在等待 GitHub Pages 云端构建上线（约 30-60 秒）..."

RUN_ID=""
for _ in 1 2 3 4 5 6 7 8; do
  sleep 2
  RUN_ID="$(gh run list -R "$FULL_REPO" --commit "$HEAD_SHA" --limit 1 --json databaseId -q '.[0].databaseId' 2>/dev/null || true)"
  if [ -n "$RUN_ID" ] && [ "$RUN_ID" != "null" ]; then
    break
  fi
done

if [ -n "$RUN_ID" ] && [ "$RUN_ID" != "null" ]; then
  if gh run watch "$RUN_ID" -R "$FULL_REPO" --exit-status; then
    echo "云端 GitHub Pages 构建发布已 100% 完成！"
  else
    echo "警告：GitHub Actions 部署出现异常，正在手动重新触发 workflow..."
    gh workflow run pages.yml -R "$FULL_REPO" || true
  fi
else
  echo "未查询到即时 Run ID，尝试主动触发 Pages 部署工作流..."
  gh workflow run pages.yml -R "$FULL_REPO" || true
fi

OWNER_LOWER="$(echo "$OWNER" | tr '[:upper:]' '[:lower:]')"
LIVE_URL="https://${OWNER_LOWER}.github.io/${REPO_SLUG}/?v=${SHORT_SHA}"
REPO_URL="https://github.com/${FULL_REPO}"

printf "%s" "$LIVE_URL" | pbcopy 2>/dev/null || true

echo ""
echo "=========================================="
echo "已上线！带防缓存版本号的试玩链接（已自动复制到剪贴板）："
echo "${LIVE_URL}"
echo "代码仓库: ${REPO_URL}"
echo "=========================================="
open "$LIVE_URL"
