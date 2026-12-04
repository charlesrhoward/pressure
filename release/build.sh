#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist/aarch64-apple-darwin dist/x86_64-apple-darwin

bun build --compile --target=bun-darwin-arm64 src/index.ts \
    --outfile dist/aarch64-apple-darwin/pressure
bun build --compile --target=bun-darwin-x64 src/index.ts \
    --outfile dist/x86_64-apple-darwin/pressure
