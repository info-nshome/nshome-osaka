# NSHOME リニューアル公開

公開ソースは `website/`。ルートの旧HTMLは旧版の記録として残していますが、新しいNetlify設定では公開されません。既存ブログはwebsite/publicへ引き継いでいます。

## 接続先

- GitHub: info-nshome/nshome-osaka / main
- Netlify: effulgent-sundae-aada1d
- Site ID: e8c0cda9-28e9-4b91-8c23-b0bcd0f65a04
- 本番URL: https://nshome-osaka.com
- 更新ブランチ: codex/corporate-renewal

## 更新と確認

1. website/public/mediaへ写真を追加し、website/lib内の対応設定を編集。
2. websiteでnpm ci、npm test、npm run buildを実行。
3. ブランチをpushし、Netlify Deploy PreviewでPC・スマートフォン表示とリンクを確認。
4. お問い合わせは確認画面から送信し、Gmailで受信を確認する。迷惑メールフォルダーとNetlifyの通知先確認メールも確認。
5. mainへ反映すると既存ドメインへ自動公開。本番のHTTPS・各ページ・フォームを確認。

本番の検索許可はNetlifyのCONTEXT=productionで自動生成します。プレビューはnoindexです。DNS変更は通常不要です。

## 旧版の記録

- リニューアル前のコミット: 711317d36ceed8dce093824d7f3c628548069bc7
- リニューアル前のNetlify deploy: 6a4b8d5bdec03d0008cab769

問題が出た場合は変更をrevertした新しいコミットをmainに反映し、Git連携から再ビルドします。履歴の強制書き換えやNetlifyの古いdeploy復元は行いません。

## 公開前に確認すること

- フォーム送信とGmail受信：2026年12月24日、Netlify Formsへの保存・完了表示を確認。ユーザーがGmail正常受信を確認。
- 代表の会社情報・プライバシーポリシーの最終確認
- Deploy Previewの成功、画像・リンク・旧URLの確認

写真・施工事例の更新手順はwebsite/PHOTO_AND_RELEASE_GUIDE.mdとwebsite/WORKS_GUIDE.mdを参照。
