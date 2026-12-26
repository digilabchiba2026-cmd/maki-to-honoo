# 薪と炎と愚痴の夜

愚痴を燃やして眠る、焚き火のiPhoneアプリ。

- `web/` … アプリの中身（ここを直す）
- `tools/build.py` … `web/` を `ios-app/www/` にまとめる（書体を同梱し、通信なしで動く形にする）
- `ios-app/` … iPhoneのプロジェクト（Capacitor）
- `codemagic.yaml` … Codemagic でビルドし、TestFlight に送る設定（Mac は不要）
- `index.html` `support.html` `privacy.html` … GitHub Pages で公開する案内ページ
- `store/` … App Store 用の画像

無料版の設定は `web/index.html` の `const FREE=true`。
