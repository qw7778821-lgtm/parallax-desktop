# Parallax · 比照

同一张图改了哪里？拖动中线看两版，再用双放大镜和差异热图找到具体像素。

Slide between two images, compare the same pixel under two loupes and highlight differences. [English →](README.en.md)

**[在线试用](https://qw7778821-lgtm.github.io/Parallax.html)**　·　[Mac · Apple Silicon](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax-Mac-arm64.zip)　·　[Windows x64](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax.exe)　·　[HTML](https://github.com/qw7778821-lgtm/parallax-desktop/releases/latest/download/Parallax.html)

[![同一张图改了哪里？拖动中线看两版，再用双放大镜和差异热图找到具体像素。](demo.gif)](https://qw7778821-lgtm.github.io/Parallax.html)

## 先玩一遍

打开就是一幅山水。把中线往两边拖，日出和暮色会交替出现。点「双放大镜」，移到太阳边缘，查看两张图在同一点的颜色。

1. 一次拖入两张图，或分别点底部 A、B。支持 PNG、JPEG 和 WebP。
2. 点「叠加」，按住 Shift 用方向键移动 B，依次按 1、2、3、4 切换划动、叠加、差异和闪看。
3. 点「差异」，向左调低阈值可看到更细微的变化。橙色标记变化，底部显示变化像素数与比例。按 D 或打开双放大镜，可定位从上到下、从左到右遇到的第一个不同像素。在原始尺寸下，画布会滚动到该位置。
4. 点「导出 PNG」保存当前画面。导出内容包含划动时的分割线或差异图，不包括文件名和操作按钮。

## 选择版本

- Apple 芯片 Mac 下载 Parallax-Mac-arm64.zip，解压打开，需 macOS 14 及以上。
- Windows x64 下载 Parallax.exe，需 Microsoft Edge WebView2 Runtime。
- 无需安装可下载 Parallax.html，在现代浏览器本机打开。

应用使用本地画布处理文件，无账号、联网接口或上传功能。个人开源版本未经 Apple 公证或 Windows 商业签名，请核对来源和 SHA256SUMS.txt。

## 比较规则

两张图片以原始像素居中，透明处铺白。画布宽高分别取两张图的最大值，不拉伸。移动 B 后，画布以外会裁掉。单文件最多 32 MB，合成画布最长边 12000 像素，面积最多 1250 万像素。

任意一个 RGB 通道的绝对差严格大于阈值，该像素就计为变化。统计对象是解码后画布的像素。色彩管理、压缩和抗锯齿都可能带来差异。它适合视觉校对，无法验证原文件是否逐字节相同。

## Build and verify

Parallax is an offline comparison desk with a wipe slider, blend, difference map and paired pixel loupe. No external image services.

- Mac · `bash build-mac.sh` builds, verifies a synthetic 8,000-pixel change in WebKit and packages the Apple Silicon app.
- Windows · .NET 10, `dotnet publish Parallax.csproj -c Release -o dist`. Run `dist/Parallax.exe --verify` in a temporary folder. CI checks the exported PNG.
- Canvas · Node and @napi-rs/canvas, `node verify.cjs`. Run `node icon.cjs` to regenerate both icons.

[Pixelmatch](https://github.com/mapbox/pixelmatch) was an inspiration for comparing screenshots. This app implements its own simple RGB threshold and does not use Pixelmatch's algorithm or source.

如果你用它找到了容易漏看的改动，欢迎点 Star。

---

[Silk Web](https://github.com/qw7778821-lgtm/silk-web)　·　[Veil · 隐墨](https://github.com/qw7778821-lgtm/veil-desktop)　·　[QW Studio](https://qw7778821-lgtm.github.io/)　·　[MIT](LICENSE)
