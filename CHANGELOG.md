# Changelog

## 0.18.3 - 2027-01-02

- 数値と選択肢の編集を `@kubohiroya/turbowarp-extension-data-editor` の `fixedNumberBinding` と `fixedChoiceBinding` から作り、複製を外した。ブロックと保存される値は変わらない。

## 0.18.2 - 2027-01-02

- 別の作品を開いたとき、ブロックの編集画面を登録し直せなくても、作品の読み込みを止めないようにした。切り戻しは `@kubohiroya/turbowarp-svg-text@0.18.1` に固定。

## 0.18.1 - 2026-12-30

- エディターが作品の拡張の版を更新するときに照合する `dist/extension-package.json` を配布物に追加。API と実行時の動作は変わらない。切り戻しは `@kubohiroya/turbowarp-svg-text@0.18.0` に固定。

## 0.18.0 - 2026-12-21

- リッチテキストの各ランに解決済みの文字色と太さを指定できるようにした。ルビと既存の文字列入力を維持する。切り戻しは `@kubohiroya/turbowarp-svg-text@0.17.3` に固定。

## 0.17.3 - 2026-12-14

- Node.js 22.18.0 以降で使えるようにした（`engines.node` を `^22.18.0 || >=24` に広げ、CI に Node.js 22.18.0 のジョブを追加）。API と実行時の動作は変わらない。切り戻しは `@kubohiroya/turbowarp-svg-text@0.17.2` に固定。

## 0.17.2 - 2026-12-14

- README に書かれていなかった機能を文書に追記（kubohiroya/turbowarp-plus-packages#201）。コードの変更はない。切り戻しは `@kubohiroya/turbowarp-svg-text@0.17.1` に固定。

## 0.17.1 - 2026-11-24

- family依存を更新（`turbowarp-extension-data-editor` ^0.11.4）。切り戻しは `@kubohiroya/turbowarp-svg-text@0.16.0` に固定。

## 0.17.0 - 2026-11-22

- family依存を更新（`turbowarp-extension-data-editor` ^0.11.2、`turbowarp-extension-manifest` ^0.6.0）。切り戻しは `@kubohiroya/turbowarp-svg-text@0.16.0` に固定。

## 0.16.1 - 2026-11-21

- パッケージにリソース利用宣言を追加。切り戻しは `@kubohiroya/turbowarp-svg-text@0.16.0` に固定。

## 0.16.0 - 2026-11-20

- family依存を更新。ロールバックは @kubohiroya/turbowarp-svg-text@0.15.0 へ固定。

## 0.15.0 - 2026-11-16

- 拡張機能の `getLayoutCapability()` に `layoutRichText()` を追加。名前付きスタイルで、ルビを含む content run をレイアウトする。検証は composition の `layoutRichText()` と同じ。TurboWarp Bubble の SVG overlay が、単独で読み込まれた SVG Text でもルビ付きの吹き出しを描けるようにするため。
- ロールバックは `@kubohiroya/turbowarp-svg-text@0.14.1` への固定。

## 0.14.1 - 2026-11-15

- 別の作品を開いたあとも、ブロックの編集ダイアログを開けるように修正。
- ロールバックは `@kubohiroya/turbowarp-svg-text@0.14.0` への固定。

## 0.14.0 - 2026-11-07

- ビルド依存を vite-plugin 0.11.0 と data-editor 0.8.1 に更新。
- ロールバックは `@kubohiroya/turbowarp-svg-text@0.13.0` への固定。

## 0.13.0 - 2026-10-29

- 製作者情報を name: `Hiroya Kubo`、email: `hiroya@cuc.ac.jp`、url: `https://github.com/kubohiroya` のオブジェクトへ統一。
- ビルド依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.4.0` から `^0.5.0` へ更新。
- ビルド依存 `@kubohiroya/turbowarp-extension-manifest` を `^0.4.0` から `^0.5.0` へ更新。
- ビルド依存 `@kubohiroya/vite-plugin-turbowarp-extension` を `^0.9.0` から `^0.10.0` へ更新。
- ロールバック: `@kubohiroya/turbowarp-svg-text@0.12.1` を固定して利用する。

## 0.12.1 - 2026-10-28

- Pagesで動作するsamplesデモを追加しました。npm公開物のAPI・拡張ID・既定値は変わりません。

## 0.12.0 - 2026-10-27

- ビルド依存をmanifest 0.4.0 / plugin 0.9.0 / data-editor 0.4.0へ更新。
- 既存公開APIとフラグの既定値を維持。切り戻しは0.11.0へ固定。

## 0.11.0 - 2026-10-26

- ビルド依存をplugin 0.8.0 / data-editor 0.3.4へ更新。
- 既存の公開APIとフラグの既定値を維持。切り戻しは0.10.1へ固定。

## 0.10.1 - 2026-10-19

- Publish the selected Git source with explicit base revision metadata and exact latest internal npm dependencies.
- Preserve public APIs and block data contracts; prior release history is retained below.

## 0.10.0 - 2026-09-10

- Migrate the repository scripts from `.mjs` to TypeScript and run them with Node's native type stripping.
- Raise `engines.node` to `>=22.18.0`, the first release that runs TypeScript sources without a flag.
- Move the build to Vite 8 and `vite-plugin-turbowarp-extension` 0.3.0; the tracked extension bundle is regenerated.
- Keep the SVG Text runtime API, Extension ID, opcodes, and Composition API unchanged.
- Roll back by pinning `@kubohiroya/turbowarp-svg-text@0.9.0`.

## 0.9.0 - 2026-08-25

- Replace the root LICENSE with the full Mozilla Public License 2.0 text.
- Align README, Pages, package metadata, and downstream integration links with the current TurboWarp-SVG-Text and TM Kamishibai names.
- Add repository policy checks for license, versioned install/CDN examples, bundle metadata, package archive contents, and Composition API artifacts.
- Keep plain/ruby layout, skin generation, Standalone capability handoff, extension ID, opcodes, and public Composition API unchanged.
- Roll back by pinning `@kubohiroya/turbowarp-svg-text@0.8.1`.
