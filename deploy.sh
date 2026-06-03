#!/usr/bin/env bash
# Re-deploy do site para o GitHub Pages (branch gh-pages).
# Uso: bash deploy.sh   (rode na raiz do projeto, via Git Bash)
set -e

echo "==> Buildando..."
npm run build

echo "==> Publicando dist/ na branch gh-pages..."
cd dist
touch .nojekyll
rm -rf .git
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="CaiqueCrepaldi" -c user.email="caique.crepaldi7@gmail.com" \
  commit -qm "deploy: $(date '+%Y-%m-%d %H:%M')"
git remote add origin https://github.com/CaiqueCrepaldi/FifaWorldCup.git
git push -f origin gh-pages

echo "==> Pronto! Site atualizado em https://caiquecrepaldi.github.io/FifaWorldCup/"
