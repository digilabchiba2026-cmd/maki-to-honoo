# 薪と炎と愚痴の夜

愚痴を燃やして眠る、焚き火のiPhoneアプリ。

- `web/` … アプリの中身（ここを直す）
- `tools/build.py` … `web/` を `ios-app/www/` にまとめる（書体を同梱し、通信なしで動く形にする）
- `ios-app/` … iPhoneのプロジェクト（Capacitor）
- `codemagic.yaml` … Codemagic でビルドし、TestFlight に送る設定（Mac は不要）
- `index.html` `support.html` `privacy.html` … GitHub Pages で公開する案内ページ
- `store/` … App Store 用の画像

無料版の設定は `web/index.html` の `const FREE=true`。

## 言葉

日本語・英語・フランス語（カナダ）・スペイン語（中南米）。訳は `web/i18n.js`。文を足したら `node tools/check_i18n.js` で訳し忘れを調べる。
案内ページ（`en/` `fr/` `es/`）は `python3 tools/pages.py` で作る。ストアの文は `store/listing-*.md`、画像は `store/en` など。
