#!/bin/bash
set -e
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

REPO_NAME="naiwa-gapao-rice"

if ! command -v gh >/dev/null 2>&1; then
  echo "未检测到 GitHub CLI (gh)，请先执行: brew install gh"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "正在打开浏览器登录 GitHub..."
  gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"
fi

OWNER="$(gh api user -q .login)"
FULL_REPO="${OWNER}/${REPO_NAME}"

if gh repo view "$FULL_REPO" >/dev/null 2>&1; then
  echo "检测到已有仓库 ${FULL_REPO}，正在推送最新提交..."
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "https://github.com/${FULL_REPO}.git"
  else
    git remote add origin "https://github.com/${FULL_REPO}.git"
  fi
  git push -u origin main
else
  echo "正在创建公开仓库 ${FULL_REPO} 并推送代码..."
  gh repo create "$FULL_REPO" --public --description "嘎抛饭喂奶蛙 — 离线 3D 交互小工具" --source=. --remote=origin --push
fi

echo "正在开启 GitHub Pages 自动部署 (Actions Workflow)..."
gh api -X POST "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || \
gh api -X PUT "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || true

OWNER_LOWER="$(echo "$OWNER" | tr '[:upper:]' '[:lower:]')"
PAGES_URL="https://${OWNER_LOWER}.github.io/${REPO_NAME}/"
REPO_URL="https://github.com/${FULL_REPO}"

echo ""
echo "部署完成："
echo "仓库地址: ${REPO_URL}"
echo "在线试玩: ${PAGES_URL} （GitHub Actions 约 30-60 秒完成首次发布）"
open "$REPO_URL"
