#!/bin/sh
# Compiles each brand's Android XML resources with aapt2, the tool Android builds use.
# aapt2 comes with the Android SDK (ANDROID_HOME); GitHub's Ubuntu runners have it.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
dist="$here/../../dist/android"

aapt2=""
if [ -n "${ANDROID_HOME:-}" ] && [ -d "$ANDROID_HOME/build-tools" ]; then
  version=$(ls "$ANDROID_HOME/build-tools" | sort -V | tail -1)
  aapt2="$ANDROID_HOME/build-tools/$version/aapt2"
fi
if [ -z "$aapt2" ] || [ ! -x "$aapt2" ]; then
  echo "aapt2 not found: set ANDROID_HOME to an Android SDK with build-tools installed." >&2
  exit 1
fi

out=$(mktemp -d)
for res in "$dist"/*/res; do
  brand=$(basename "$(dirname "$res")")
  "$aapt2" compile --dir "$res" -o "$out/$brand.zip"
  echo "✔ $brand: Android resources compile with aapt2 $version"
done
