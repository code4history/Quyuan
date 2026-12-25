# Changelog

このプロジェクトの主な変更を記録します。版数は [Semantic Versioning](https://semver.org/) に従います。

## [Unreleased]

2.0.0 として公開する予定の変更です。1.x からの移行の手順は [docs/api/quyuan.ja.md](https://github.com/code4history/Quyuan/blob/master/docs/api/quyuan.ja.md#20-への移行) を参照してください。

Changes planned for release as 2.0.0. For upgrading from 1.x, see [docs/api/quyuan.md](https://github.com/code4history/Quyuan/blob/master/docs/api/quyuan.md#migrating-to-20).

### 日本語

#### 2.0 の破壊的変更
- テンプレートだけの入口（`@c4h/quyuan/template`・`dist/template.js`）は 1.1.2 と同じで、破壊的変更はない。
- `@c4h/chuci` の optional peer 依存を `^2.0.0` へ更新し、自前のカルーセルと統一ビューアへ追随した。`qy-viewer.open(url, type, attributes)` は `open(items, index, { loop })` に、`qy-swiper.openViewer(imageUrl, imageType, slideIndex)` は `openViewer(index)` に変更した。Chuci のメディア別 `cc-viewer-*` 要素・`setSwiper`・`setCurrentSlideIndex`・`cc-swiper.slider` はなくなり、`qy-swiper` のスライド変更イベントは `slidechange` ではなく `cc-swiper-index-change`（`detail.index`）を使う。`qy-viewer.swiper` プロパティは削除した。
- 変わらないもの: `qy-swiper`・`qy-swiper-slide`・`qy-viewer` のタグ、スライド属性、`currenttype`・`currentslideindex`、`--qy-viewer-z-index`・`--cc-slider-theme-color`・`--cc-slider-navigation-color` は維持する。
- カルーセルと画像・360 度ビューアを Chuci の実装へ替え、Gaussian の描画を Spark へ移した。Swiper・viewer.js・gsplat・A-Frame を使わず、three.js を同梱する（three.js と Spark は必要時に読み込む）。
- ES モジュール版（`dist/quyuan.js`）は入口だけ（数百バイト）になり、本体は `dist/index-*.js`、テンプレートの部分（Nunjucks）は `dist/template-engine-*.js`、パノラマ・3D モデル・Gaussian の描画は必要時に読む chunk（three.js は `dist/three-stage-*.js`、Spark は `dist/gaussian-renderer-*.js` など）に分かれた。画像・動画・YouTube だけのページは three.js を取りに行かない（最初に読む量は gzip で約 27 kB）。ファイル名のハッシュは版ごとに変わる。`dist/quyuan.js` だけを置く配り方は動かないので、移行するときは `dist/` の全ファイルをまとめて同じ場所に置く（版を上げるたびに古い chunk と入れ替える）。テンプレートだけの入口（`@c4h/quyuan/template`・`dist/template.js`）と UMD 版は 1 ファイルのまま。
- `youtube` 種別は YouTube の動画だけを表示する。以前は YouTube と判定できない HTTPS ページもそのまま枠に表示していた。
- ビューアのイベント `close`・`navigate-prev`・`navigate-next`（1.x では `qy-viewer` の外まで届いていた）は出なくなった。`cc-viewer-close`・`cc-viewer-index-change` を使う。
- CSS 変数 `--cc-viewer-z-index-each` と Swiper の `--swiper-*` は読まなくなった。
- スライダーの背景を白から黒（`#000`）に変えた（Chuci 2.0 に追随）。白に戻すには `--cc-slider-background: white` を指定する。
- `thumbnail-url` のないスライドは、元メディアを fetch してサムネイルを自動で作り、IndexedDB に最大 50 MB 保存する（YouTube は `i.ytimg.com` から取得）。`qy-swiper` に `auto-thumbnail="false"` を付けると止まる。
- `qy-swiper` は pointer 系のイベントを部品の外へ、`wheel` をスライドの外へ伝えない（地図のポップアップから地図へ届かない）。`click` とキー操作は伝わる。
- `qy-swiper` は、利用側が付けていなければ `tabindex`・`role="region"`・`aria-roledescription`・`aria-label` を自分に付ける。
- `qy-viewer.open` を 1.x の形で呼ぶと `TypeError` で reject される（`async` なので待たなければ未処理の reject）。
- UMD が約 1.0 MB から約 3.4 MB になった（three.js と Spark を内包）。パノラマの表示には WebGL 2 が要る。

#### 2.0 の追加
- npm のパッケージに `CHANGELOG.md` と日本語の README（`README.ja.md`）を入れた。
- `thumbnail-url` がない `qy-swiper-slide` で、Chuci の IndexedDB キャッシュと自動サムネイル生成を使うようにした。作成ツールは `@c4h/chuci` の `generateThumbnail` と `readMediaItem` を `qy-swiper-slide` にも使える。
- Chuci 2.0 のビューアの操作を受け継ぐ：画像の拡大・縮小・画面に合わせる・回転のボタンとキー（`+` `-` `0` `L` `R`）、操作の説明（「?」）、モーダル（Tab の閉じ込め・裏のスクロール停止）、Enter・Space でスライドを開く、自動送りの停止ボタンと、ホバー・キーボードのフォーカス・動きを減らす設定での停止。
- `qy-viewer.open` は `url` と `type` だけの項目（`MediaItemInput`）も受け取る。
- `image-type="3dmodel"` が glTF 2.0（`.glb`・`.gltf`）も表示する（取り込んだ Chuci の対応）。形式は URL の拡張子、分からないときは Content-Type か先頭のバイトで見分ける。外部のファイルやデコーダを CDN から取りに行かない。Meshopt の圧縮は読め、Draco・KTX2 は読めない（誤りを表示する）。ES 版の配布物は、glTF と Meshopt の読み取り部の 2 ファイルが増えた（使うときだけ読み込む）

#### 2.0 の修正
- `package.json` に `sideEffects` を宣言し、ES モジュール版のテンプレートの部分を表示部品と別の chunk にした。表示部品だけを読み込む利用側（`import("@c4h/quyuan")` で `qy-swiper` などを登録するだけ）を Vite・Rollup で bundle すると、テンプレートの部分は丸ごと落ちる（名前空間を丸ごと残す bundler では、Nunjucks とテンプレートを守る関数が揃って入る）。以前は Nunjucks の読み込みが副作用として残り、テンプレートを守る関数だけが落ちた Nunjucks（呼び出し元のない死んだコード）が利用側の配布物に入っていた。
- 旧 Chuci が先に登録されたページでも `qy-swiper` からビューアを開けるようにした。DOM から外したスライダーでは監視と自動送りを解除する。
- Chuci 2.0 へ追随し、Gaussian の `camera-position`・`camera-target`、3D メッシュの `show-texture`・`fit-to-container` が実際の表示へ反映されない問題を修正。`show-texture` の読み方と動画の `fit-to-container` は 1.x と同じ。

#### デモ
- デモの地図のポップアップ（Leaflet・OpenLayers・MapLibre・renewal-demo）を、幅 390・360px でも前後ボタンと点が見える幅に収めた。

### English

#### 2.0 breaking changes
- The template-only entry (`@c4h/quyuan/template`, `dist/template.js`) is the same as in 1.1.2, with no breaking changes.
- Updated the optional `@c4h/chuci` peer dependency to `^2.0.0` and adopted its own carousel and unified viewer. Replaced `qy-viewer.open(url, type, attributes)` with `open(items, index, { loop })`, and `qy-swiper.openViewer(imageUrl, imageType, slideIndex)` with `openViewer(index)`. Chuci's media-specific `cc-viewer-*` elements, `setSwiper`, `setCurrentSlideIndex`, and `cc-swiper.slider` are gone. `qy-swiper` now emits `cc-swiper-index-change` (`detail.index`) rather than `slidechange`. The `qy-viewer.swiper` property was removed.
- Unchanged: the `qy-swiper`, `qy-swiper-slide`, and `qy-viewer` tags, slide attributes, `currenttype` and `currentslideindex`, and `--qy-viewer-z-index`, `--cc-slider-theme-color`, and `--cc-slider-navigation-color` remain compatible.
- Replaced the carousel and image/panorama viewers with Chuci's implementations and moved Gaussian rendering to Spark. Removed Swiper, viewer.js, gsplat, and A-Frame; three.js is bundled (three.js and Spark load on demand).
- The ES module build (`dist/quyuan.js`) is now only the entry (a few hundred bytes); the code is in `dist/index-*.js`, the template engine (Nunjucks) is in `dist/template-engine-*.js`, and panorama, 3D model and Gaussian rendering is in chunks loaded on demand (three.js in `dist/three-stage-*.js`, Spark in `dist/gaussian-renderer-*.js`, and others). A page of images, videos and YouTube links never fetches three.js (about 27 kB gzipped is loaded up front). The file names carry a hash that changes between versions. Serving `dist/quyuan.js` alone no longer works: when upgrading, deploy every file in `dist/` together in the same place, and replace the old chunks on each upgrade. The template-only entry (`@c4h/quyuan/template`, `dist/template.js`) and the UMD build are still one file each.
- The `youtube` type now displays YouTube videos only. Previously it embedded other HTTPS pages directly in the frame.
- The viewer events `close`, `navigate-prev`, and `navigate-next` (which reached listeners outside `qy-viewer` in 1.x) are no longer fired. Use `cc-viewer-close` and `cc-viewer-index-change`.
- The CSS custom properties `--cc-viewer-z-index-each` and Swiper's `--swiper-*` are no longer read.
- The carousel background changed from white to black (`#000`), following Chuci 2.0. Set `--cc-slider-background: white` to restore the old look.
- Slides without `thumbnail-url` get automatic thumbnails: the source media is fetched and the results are stored in IndexedDB (up to 50 MB); YouTube thumbnails come from `i.ytimg.com`. Add `auto-thumbnail="false"` to `qy-swiper` to turn this off.
- `qy-swiper` keeps pointer events inside the component and `wheel` inside the slides, so they no longer reach the map behind a popup. `click` and keyboard events still propagate.
- Unless the page sets them, `qy-swiper` adds `tabindex`, `role="region"`, `aria-roledescription`, and `aria-label` to itself.
- Calling `qy-viewer.open` the 1.x way rejects with a `TypeError` (an unhandled rejection if not awaited, because the method is `async`).
- The UMD build grew from about 1.0 MB to about 3.4 MB (three.js and Spark are bundled). Panorama viewing requires WebGL 2.

#### 2.0 added
- The npm package now includes `CHANGELOG.md` and the Japanese README (`README.ja.md`).
- Added Chuci's IndexedDB cache and automatic thumbnail generation to `qy-swiper-slide` elements without `thumbnail-url`. Authoring tools can use `@c4h/chuci`'s `generateThumbnail` and `readMediaItem` with `qy-swiper-slide` too.
- Inherited the Chuci 2.0 viewer controls: image zoom, fit to screen, and rotate buttons and keys (`+` `-` `0` `L` `R`), the "?" controls help, a modal viewer (Tab stays inside, the page does not scroll), Enter and Space to open a slide, and an autoplay stop button with pausing on hover, keyboard focus, and reduced motion.
- `qy-viewer.open` accepts items with only `url` and `type` (`MediaItemInput`).
- `image-type="3dmodel"` also shows glTF 2.0 (`.glb`, `.gltf`), supported by the bundled Chuci. The format comes from the URL extension, or from the Content-Type or the first bytes when it does not say. No environment file or decoder is fetched from a CDN. Meshopt compression can be read; Draco and KTX2 cannot (an error is shown). The ES build has two more files, the glTF and Meshopt readers, loaded only when used

#### 2.0 fixed
- Declared `sideEffects` in `package.json` and moved the template code of the ES module build into a chunk of its own. When a consumer that only loads the elements (`import("@c4h/quyuan")` to register `qy-swiper` and the others) is bundled with Vite or Rollup, the template code is now left out entirely (a bundler that keeps the whole namespace includes Nunjucks together with the functions that guard templates). Before, loading Nunjucks stayed in as a side effect, so the consumer's bundle carried a copy of Nunjucks without the functions that guard templates (dead code with no caller).
- The Quyuan viewer opens from `qy-swiper` even when an older Chuci bundle registered its elements first. Removing a carousel now stops its observers and autoplay.
- Followed Chuci 2.0 to apply Gaussian `camera-position` and `camera-target`, and 3D model `show-texture` and `fit-to-container`, to the rendered view. `show-texture` values and video `fit-to-container` are read as in 1.x.

#### Demo
- The demo map popups (Leaflet, OpenLayers, MapLibre, renewal demo) fit at 390 and 360 px wide, keeping the navigation buttons and dots visible.

## [1.1.2] - 2026-12-07

1.1.2-rc.1 と同じ内容の正式版です（版番号と、内部依存の指定を RC から正式版（^1.0.3）へ戻したことだけが違います）。変更点は 1.1.2-rc.1 までの各項を参照してください。

## [1.1.2-rc.1] - 2026-11-26

### Security
- テンプレートが別のテンプレートを読み込めないようにした。テンプレートの環境に読み込み元（loader）を持たせず、別のテンプレートを読み込むタグ（`include`・`import`・`from`・`extends`）を使うテンプレートは描画の前に評価の誤りにする。読み込み先のテンプレートが関所の静的な検査を通らずに評価される経路があったため。文字列でないテンプレートも描画の前に断る
- README に、テンプレートはメインスレッドで時間の上限なく描画されることを書き足した。信頼できる書き手のテンプレートだけを使う前提は変わらない
- 開発用の依存の、脆弱性が報告された推移的な依存（`undici`・`fast-uri`・`minimatch`）を修正済みの版へ上げた。npm パッケージの実行時の依存は変わらない

### Changed
- 同梱する `@c4h/chuci` を Chuci の RC（1.0.3-rc.1）へ追随。1.1.1 の「既知の問題」に書いた、`cc-swiper` を「前へ」で 1 回戻したあと `cc-viewer` で画像を送ると閉じたときに別の画像が表示される不具合は、Chuci 1.0.3 で直った

### Security (English)
- Templates can no longer load other templates. The template environment has no loader, and a template that uses a tag that loads another template (`include`, `import`, `from`, `extends`) is refused before rendering, because a loaded template was evaluated without the static check. Templates that are not strings are refused as well
- The README now states that a template renders on the main thread without a time limit. Only use templates from trusted authors, as before
- Vulnerable transitive development dependencies (`undici`, `fast-uri`, `minimatch`) were raised to patched versions. The runtime dependencies of the npm package do not change

### Changed (English)
- The bundled `@c4h/chuci` follows the Chuci release candidate (1.0.3-rc.1). The known issue listed in 1.1.1 (after going back once with "previous" in `cc-swiper` and then navigating in `cc-viewer`, a different image was shown on close) is fixed in Chuci 1.0.3

## [1.1.1] - 2026-11-02

1.1.1-rc.1 と同じ内容の正式版です（版番号と、内部依存の指定を RC から正式版（^1.0.2）へ戻したことだけが違います）。変更点は 1.1.1-rc.1 までの各項を参照してください。

### 既知の問題
- `@c4h/chuci` の既知の問題の影響を受けます。`cc-swiper` を「前へ」で 1 回戻したあと `cc-viewer` で画像を送ると、閉じたときに別の画像が表示されます。Chuci の修正は次の月次リリースで入ります。

## [1.1.1-rc.1] - 2026-10-26

### Changed
- 同梱する `@c4h/chuci` を Chuci の RC へ追随（Chuci の是正が Quyuan の利用者に届く）。コードは変えません。

### Documentation
- README に「セキュリティ」の節を足した。テンプレートはコードとして実行され、Quyuan も Nunjucks もサンドボックスではないため、信頼できる書き手のテンプレートだけを使うことを明記した

### Fixed
- `qy-swiper`・`qy-viewer` が本番でデバッグ用のログ（`console.log`）を出していたのをやめた（スライダーとビューアを開くたびにコンソールへ出ていた）。描画の時点でスライドが 0 枚のときに出ていた警告も、正常な流れでも出るため外した
- npm パッケージに試験のソースと試験の型定義（`*.test.ts`・`*.test.d.ts`）が入っていたのを外した

### Security
- テンプレートの評価で、`constructor`・`__proto__` などのプロパティや、`valueOf` のように `Object.prototype` から継承した名前の filter・test を辿って任意の JavaScript を実行できた、既知の経路を塞いだ。テンプレートを描画している間だけ、`constructor`・`__proto__`・`prototype`・`call`・`apply`・`bind` などの名前の読み出しは空（undefined）になり、`Function`・`Object`・`Reflect` の値は読み出しも呼び出しもできず、filter・test・global は Nunjucks に登録されたものだけを引く。最上位の名前は、テンプレートで設定したもの・データの属性・Nunjucks の global だけを引き、`{% set __proto__ = … %}` のようにそれらの名前へ代入するテンプレートは評価しない。それらを使うテンプレートは評価の誤りになる。同じプロセスで Nunjucks を直接使う他の利用者には影響しない。これで経路がすべて塞がったとは言えない。Nunjucks はサンドボックスではないため、信頼できない人が書いたテンプレートを評価しない前提は変わらない
- テンプレートの名前（変数・filter・test・`set` の対象など）がエスケープされずに Nunjucks の生成する JavaScript へ入り、`{{ 1 is "…" }}` や `{% set "…" = 1 %}` のように名前の位置へ文字列を置くと任意の JavaScript を実行できた経路を塞いだ。名前に使える文字を、英数字・`_`・`$` と ASCII 以外の文字・結合文字・数字・記号（`名称`・`緯度・経度`・`面積（㎡）` など）に限り、それ以外の ASCII 記号・空白・制御文字を含む名前や、代入先が単純な名前でないテンプレート（`{% set x.y = 1 %}` など）は描画の前に評価の誤りにする。呼び出すメンバーの文字列キーでは、バックスラッシュと改行を断る。`a["住所 詳細"]` のような文字列キーの参照はこれまでどおり使える

## [1.1.0] - 2026-10-05

1.1.0-rc.2 と同じ内容の正式版です。版番号と、依存 `@c4h/chuci` の指定を RC から正式版（`^1.0.1`）へ戻したことだけが違います。変更点は 1.1.0-rc.2 までの各項を参照してください。

## [1.1.0-rc.2] - 2026-10-01

### Fixed
- `qy-swiper` のサムネイル付き表示で、サムネイルをクリックするたびに `TypeError: Cannot read properties of undefined (reading 'swiper')` が出る不具合を修正（継承元の `@c4h/chuci` 1.0.1-rc.2 へ追随。code4history/Chuci#5）
- デモ `test-media.html` で `qy-swiper` のサムネイルが有効になっていなかった（属性名を `hasThumb` と書いていた。正しくは `has-thumb`）不具合を修正

## [1.1.0-rc.1] - 2026-09-28

### Added
- `@c4h/chuci` に依存しない `@c4h/quyuan/template` エントリを追加

### Changed
- `@c4h/chuci` を任意の peer 依存（optional peer）へ移し、1.0.1-rc.1 へ追随。既存エントリの UI 自動登録は維持
- 依存関係を更新
