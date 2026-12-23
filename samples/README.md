# Svg Textの最小デモ

- 配布: [`style-hello-text.sb3`](https://kubohiroya.github.io/turbowarp-svg-text/samples/style-hello-text.sb3)
- 起動: [TurboWarp Plus Editor](https://kubohiroya.github.io/turbowarp-plus-editor/editor.html?lang=ja&project_url=https%3A%2F%2Fkubohiroya.github.io%2Fturbowarp-svg-text%2Fsamples%2Fstyle-hello-text.sb3)
- 操作: 緑の旗を押します。
- 内容: `defineStyle`・`setText`でスプライトを文字へ変更し、色とサイズを確認
- 期待結果: The sprite changes to blue styled Hello, TurboWarp! text.

`manifest.json`に拡張ID・JSパス・sandbox条件・期待結果を記録しています。
`style-hello-text/project.json`と自作SVGを編集し、次のコマンドで再生成します。

```bash
pnpm run samples:build
pnpm run samples:check
pnpm run pages:build
```

Node.jsは`.nvmrc`指定版を使います。サンプル生成に追加依存はありません。
生成したSB3もコミットし、`_site/`のdocs・dist・SB3をPagesへ公開します。
拡張は検証対象JSをSB3へ同梱し、配布JSをそのまま使うため、TurboWarp Plus Editorでは確認画面なしに開きます。
sandbox互換の拡張はPages上のJSを参照します。

緑の旗で毎回入力から結果を生成します。停止してから再実行できます。

切戻しはサンプル・READMEリンク・Pages配信設定の追加をrevertします。
