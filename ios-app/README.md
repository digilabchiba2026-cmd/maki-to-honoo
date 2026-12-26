# 薪と炎と愚痴の夜 iPhoneアプリ版

中身はリポジトリ直下の `web/` にあります。`python3 ../tools/build.py` で `www/` を作り、`npx cap sync ios` で iPhone のプロジェクトへ移します。
ビルドと TestFlight への送信は、リポジトリ直下の `codemagic.yaml` で行います。

アプリだけの機能：振動、お知らせ（通知）、画面を消さない設定、記録の控え。
