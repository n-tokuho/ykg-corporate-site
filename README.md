# ykg-corporate-site

## 開発

Node.js 22.23.4以上が必要です。

| コマンド          | 内容                                  |
| ----------------- | ------------------------------------- |
| `npm install`     | 依存パッケージのインストール          |
| `npm run dev`     | 開発サーバーの起動                    |
| `npm run build`   | 型チェックと本番ビルド(`dist/`に出力) |
| `npm run preview` | ビルド結果の確認                      |
| `npm test`        | テストの実行                          |
| `npm run format`  | コードの整形                          |

## 環境変数

`.env.example`を`.env`にコピーして設定します。

| 変数                      | 内容                                                                      |
| ------------------------- | ------------------------------------------------------------------------- |
| `SITE_URL`                | 本番の絶対URL。canonicalタグの生成に使用                                  |
| `PUBLIC_CONTACT_FORM_URL` | お問い合わせ用GoogleフォームのURL。未設定時はメール作成リンクになる       |
| `PUBLIC_ALLOW_INDEXING`   | `true`のときだけ検索エンジンのインデックスを許可。未設定時はnoindexを出力 |

### 検索エンジンへの公開(noindex)

- 既定ではnoindexです。`PUBLIC_ALLOW_INDEXING`が未設定、または`true`以外の値のときは`<meta name="robots" content="noindex, nofollow">`を出力します
- 公開するときは、Cloudflareのビルド用の環境変数に`PUBLIC_ALLOW_INDEXING=true`を設定して再デプロイします。コードの変更は不要です
- ビルド時に読み込む変数なので、ランタイムの変数として設定しても反映されません
- 公開時に設定を忘れると本番もnoindexのままになるため、公開手順のチェック項目に入れてください

## 更新方法

- 施工実績の追加: `src/data/works.ts`の配列に1件追加し、画像を`src/assets/images/`に置く
- 会社情報・ナビの変更: `src/config/site.ts`
- 採用情報の変更: `src/data/recruit.ts`
- 代表メッセージの写真の表示切り替え: `src/components/Message.astro`の`SHOW_PORTRAIT`(現在は非表示)
