#!/usr/bin/env python3
"""web/ の中身を ios-app/www/ にまとめる。書体は外から読み込まず、アプリに入れる（通信なしで動く）"""
import pathlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
app, www = root / "ios-app", root / "ios-app" / "www"
shutil.rmtree(www, ignore_errors=True)
(www / "fonts").mkdir(parents=True)
for f in ("i18n.js", "sky.js", "fire.js", "logs.js", "props.js", "wood.js", "sound.js"):
    shutil.copy(root / "web" / f, www / f)
shutil.copy(app / "node_modules/@capacitor/core/dist/capacitor.js", www / "capacitor.js")
faces = [("Klee One", 600, "klee-one"), ("Zen Maru Gothic", 500, "zen-maru-gothic"), ("Zen Maru Gothic", 700, "zen-maru-gothic")]
css = ""
for name, w, pkg in faces:
    for sub, rng in (("japanese", ""), ("latin", "unicode-range:U+0000-00FF,U+0152-0153,U+2000-206F,U+2190-2193;")):
        fn = f"{pkg}-{sub}-{w}-normal.woff2"
        shutil.copy(app / f"node_modules/@fontsource/{pkg}/files/{fn}", www / "fonts" / fn)
        css += f'@font-face{{font-family:"{name}";font-weight:{w};font-display:swap;src:url(fonts/{fn}) format("woff2");{rng}}}\n'
(www / "fonts" / "OFL.txt").write_text("Klee One / Zen Maru Gothic: SIL Open Font License 1.1 (https://openfontlicense.org)\n", encoding="utf-8")
s = (root / "web/index.html").read_text(encoding="utf-8")
i = s.index('<link rel="stylesheet" href="https://fonts.googleapis.com'); j = s.index("\n", i)
s = s[:i] + "<style>\n" + css + "</style>" + s[j:]
# 端末の記録が消えていたら、iPhone側の控えから戻す
boot = '''<script src="capacitor.js"></script>
<script>window.BOOTED=true;(async()=>{try{const K='takibi2',C=window.Capacitor;if(!C||!C.isNativePlatform()||localStorage.getItem(K))return;window.BOOTED=false;const v=(await C.registerPlugin('Preferences').get({key:K})).value;if(v){localStorage.setItem(K,v);location.reload();return}}catch{}window.BOOTED=true})()</script>
'''
s = s.replace('<script src="fire.js">', boot + '<script src="fire.js">', 1)
assert "googleapis" not in s
(www / "index.html").write_text(s, encoding="utf-8")
print("www:", sum(f.stat().st_size for f in www.rglob("*") if f.is_file()) // 1024, "KB")
