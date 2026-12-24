#!/usr/bin/env bash
set -euo pipefail

version=$(node -p "require('./package.json').version")
short_sha=$(git rev-parse --short HEAD)
image="zhtangsh/shogun:${version}.${short_sha}"

yarn install --frozen-lockfile --non-interactive
yarn build
printf 'Building %s\n' "$image"
docker build . -t "$image"
docker push "$image"
