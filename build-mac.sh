#!/bin/bash
set -eu
cd "$(dirname "$0")"
app=.build/Parallax.app/Contents
mkdir -p "$app/MacOS" "$app/Resources"
mkdir -p .build/Parallax.iconset
for size in 16 32 128 256 512; do
  sips -Z "$size" Parallax.png --out ".build/Parallax.iconset/icon_${size}x${size}.png" >/dev/null
  sips -Z "$((2*size))" Parallax.png --out ".build/Parallax.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns .build/Parallax.iconset -o "$app/Resources/Parallax.icns"
cp Parallax.html "$app/Resources/"
cat > "$app/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>CFBundleIconFile</key><string>Parallax.icns</string>
<key>CFBundleName</key><string>Parallax</string>
<key>CFBundleExecutable</key><string>Parallax</string>
<key>CFBundleIdentifier</key><string>local.qw.Parallax</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.1.0</string>
<key>LSMinimumSystemVersion</key><string>14.0</string>
</dict></plist>
PLIST
swiftc -swift-version 5 -target arm64-apple-macosx14.0 -module-cache-path "$PWD/.build/cache" -O main.swift -o "$app/MacOS/Parallax"
codesign -s - --force .build/Parallax.app
codesign --verify --deep --strict .build/Parallax.app
cd .build
./Parallax.app/Contents/MacOS/Parallax --verify
ditto -c -k --keepParent Parallax.app Parallax-Mac-arm64.zip
