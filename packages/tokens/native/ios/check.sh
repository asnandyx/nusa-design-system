#!/bin/sh
# Type-checks the generated SwiftUI token files in Swift 6 language mode.
#   macOS with Xcode: against the real iOS SDK.
#   Linux:            against SwiftUIStandIn.swift (SwiftUI only exists on Apple platforms).
set -eu
here=$(cd "$(dirname "$0")" && pwd)
dist="$here/../../dist/ios"

if command -v xcrun >/dev/null 2>&1; then
  sdk=$(xcrun --sdk iphonesimulator --show-sdk-path)
  xcrun --sdk iphonesimulator swiftc -typecheck -swift-version 6 \
    -sdk "$sdk" -target arm64-apple-ios16.0-simulator "$dist"/*.swift
  echo "✔ iOS tokens type-check against the iOS $(xcrun --sdk iphonesimulator --show-sdk-version) SDK"
else
  out=$(mktemp -d)
  swiftc -parse-as-library -swift-version 6 -emit-module -module-name SwiftUI \
    -emit-module-path "$out/SwiftUI.swiftmodule" "$here/SwiftUIStandIn.swift"
  swiftc -typecheck -swift-version 6 -I "$out" "$dist"/*.swift
  echo "✔ iOS tokens type-check against the SwiftUI stand-in ($(swiftc --version 2>&1 | head -1))"
fi
