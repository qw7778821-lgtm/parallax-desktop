# Parallax · 比照

Slide between two images, compare the same pixel under two loupes and highlight differences.

[中文](README.md) · [Demo](https://qw7778821-lgtm.github.io/Parallax.html) · [Mac · Apple Silicon](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax-Mac-arm64.zip)　·　[Windows x64](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax.exe)　·　[HTML](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax.html)

[![Demo](demo.gif)](https://qw7778821-lgtm.github.io/Parallax.html)

## Getting started

1. Try the built-in landscape. Drag the divider, then enable 双放大镜 to sample the same coordinate in both images.
2. Drop two PNG, JPEG or WebP files. Press 1–4 to switch between wipe, blend, difference and blink. In blend mode use Shift + arrow keys to align B.
3. In difference mode, lower the threshold to reveal smaller changes. A pixel counts when any RGB channel differs by more than the threshold. Press D or enable the dual loupe to locate the first changed pixel in row order. At native size the viewport scrolls to the change.

Images are centered at native size over white. Compression and color management can affect the count. Maximum 32 MB per file and 12.5 million pixels on the combined canvas. Run the HTML locally, or use macOS 14+ on Apple Silicon or Windows x64 with WebView2.

The Mac build is not notarized and the Windows build is unsigned. Verify the source before opening.

If this helped, a star makes the project easier to find again.

---

[Silk Web](https://github.com/qw7778821-lgtm/silk-web)　·　[Veil · 隐墨](https://github.com/qw7778821-lgtm/veil-desktop)　·　[QW Studio](https://qw7778821-lgtm.github.io/)　·　[MIT](LICENSE)
