# نسخة المنصة للشاشات بدون إنترنت: تُوضع داخل مجلد «نسخة-الشاشة» باسم «منصة»
# python3 tools/build_offline.py OUT_DIR
import json, os, shutil, sys
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1]
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
for f in ["index.html", "app.css", "app.js", "api.js", "logo.png", "fahm-96.png", "fahm-512.png", "icon-192.png", "icon-180.png"]:
    shutil.copy(os.path.join(SRC, f), OUT)
shutil.copytree(os.path.join(SRC, "fonts"), os.path.join(OUT, "fonts"))
C = {"index": json.load(open(os.path.join(SRC, "content/index.json"), encoding="utf8"))}
for c in C["index"]:
    C["ch%d" % c["ch"]] = json.load(open(os.path.join(SRC, "content/ch%d.json" % c["ch"]), encoding="utf8"))
C["bank"] = {"ch%d" % c["ch"]: json.load(open(os.path.join(SRC, "content/bank/ch%d.json" % c["ch"]), encoding="utf8")) for c in C["index"]}
PD = os.path.join(SRC, "content/problems")
C["problems"] = {f[:-5]: json.load(open(os.path.join(PD, f), encoding="utf8")) for f in sorted(os.listdir(PD)) if f.endswith(".json")} if os.path.isdir(PD) else {}
open(os.path.join(OUT, "content.js"), "w", encoding="utf8").write("window.CONTENT=" + json.dumps(C, ensure_ascii=False, separators=(",", ":")) + ";")
open(os.path.join(OUT, "config.js"), "w", encoding="utf8").write(
    'window.PLATFORM_CONFIG = { classroom: true, bookBase: "../" };\n')
h = open(os.path.join(OUT, "index.html"), encoding="utf8").read()
h = h.replace('<script src="config.js"></script>', '<script src="config.js"></script>\n<script src="content.js"></script>\n<script src="roster.js"></script>')
h = h.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(h)
if not os.path.exists(os.path.join(OUT, "roster.js")):
    open(os.path.join(OUT, "roster.js"), "w", encoding="utf8").write("// أسماء الطلاب حسب الشعب (تبقى على الحاسوب فقط)\nwindow.ROSTER = window.ROSTER || null;\n")
print("ok", sorted(os.listdir(OUT)))
