# نسخة المنصة للشاشات بدون إنترنت: تُوضع داخل مجلد «نسخة-الشاشة» باسم «منصة»
# python3 tools/build_offline.py OUT_DIR
import json, os, shutil, sys
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1]
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
for f in ["index.html", "app.css", "app.js", "api.js", "logo.png", "icon-192.png", "icon-180.png"]:
    shutil.copy(os.path.join(SRC, f), OUT)
C = {"index": json.load(open(os.path.join(SRC, "content/index.json"), encoding="utf8"))}
for c in C["index"]:
    C["ch%d" % c["ch"]] = json.load(open(os.path.join(SRC, "content/ch%d.json" % c["ch"]), encoding="utf8"))
open(os.path.join(OUT, "content.js"), "w", encoding="utf8").write("window.CONTENT=" + json.dumps(C, ensure_ascii=False, separators=(",", ":")) + ";")
open(os.path.join(OUT, "config.js"), "w", encoding="utf8").write(
    'window.PLATFORM_CONFIG = { classroom: true, bookBase: "../" };\n')
h = open(os.path.join(OUT, "index.html"), encoding="utf8").read()
h = h.replace('<script src="config.js"></script>', '<script src="config.js"></script>\n<script src="content.js"></script>')
h = h.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(h)
print("ok", sorted(os.listdir(OUT)))
