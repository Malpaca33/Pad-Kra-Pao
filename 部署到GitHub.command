#!/bin/bash
set -e
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

REPO_SLUG="Pad-Kra-Pao"

if ! command -v gh >/dev/null 2>&1; then
  echo "未检测到 GitHub CLI (gh)，请先在终端执行: brew install gh"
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
  echo "检测到已有公开仓库 ${FULL_REPO}，正在推送最新代码..."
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

echo "正在开启 GitHub Pages 自动部署..."
gh api -X POST "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || \
gh api -X PUT "repos/${FULL_REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || true

OWNER_LOWER="$(echo "$OWNER" | tr '[:upper:]' '[:lower:]')"
PAGES_URL="https://${OWNER_LOWER}.github.io/${REPO_SLUG}/"
REPO_URL="https://github.com/${FULL_REPO}"

printf "%s" "$REPO_URL" | pbcopy 2>/dev/null || true

echo ""
echo "部署成功（仓库链接已复制到剪贴板）："
echo "公开仓库: ${REPO_URL}"
echo "在线试玩: ${PAGES_URL} （Actions 约 30-60 秒完成发布）"
open "$REPO_URL"
