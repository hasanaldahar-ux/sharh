# نسخة الصف من «كنز الفيزياء» (بلا إنترنت ولا تسجيل دخول، تُفتح من الملف مباشرة على شاشة الصف)
# python3 physics/tools/build_classroom.py OUT_DIR
# تُوضع في «منصة الفيزياء\ملفات-المنصة\منصة» بجانب part1 و part2 (الكتاب التفاعلي ومختبراته: bookBase "../").
# المتصفح لا يقرأ ملفات JSON من file:// فيُجمع المحتوى كله في content.js. roster.js (أسماء الطلاب) لا يُكتب فوقه إن وُجد.
import json, os, re, shutil, sys
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1]
roster = None
if os.path.exists(os.path.join(OUT, "roster.js")): roster = open(os.path.join(OUT, "roster.js"), encoding="utf8").read()
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
for f in ["app.css", "app.js", "api.js", "grow.js", "basics.js", "dahr-96.png", "dahr-256.png", "umaraa-96.png", "umaraa-256.png"]:
    shutil.copy(os.path.join(SRC, f), OUT)
for d in ["fonts", "lib"]:
    shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d))
J = lambda p: json.load(open(os.path.join(SRC, "content", p), encoding="utf8"))
idx = J("index.json"); C = {"index": idx}
for c in idx: C["ch%d" % c["ch"]] = J("ch%d.json" % c["ch"])
def group(kind):
    d = os.path.join(SRC, "content", kind)
    return {f[:-5]: json.load(open(os.path.join(d, f), encoding="utf8")) for f in sorted(os.listdir(d)) if re.match(r"ch\d+\.json$", f)} if os.path.isdir(d) else {}
for k in ["bank", "problems", "wz", "enrich"]: C[k] = group(k)
C["hwmap"] = J("hwmap.json")  # «أين وصلت»: صفحات مسائل كل درس
open(os.path.join(OUT, "content.js"), "w", encoding="utf8").write("window.CONTENT=" + json.dumps(C, ensure_ascii=False, separators=(",", ":")) + ";")
FD = os.path.join(SRC, "content", "figs")  # رسوم الأسئلة: window.FIGS (app.js يقرؤها قبل أن يحاول جلب الملف)
F = {f[:-4]: open(os.path.join(FD, f), encoding="utf8").read() for f in sorted(os.listdir(FD)) if f.endswith(".svg")}
open(os.path.join(OUT, "figs.js"), "w", encoding="utf8").write("window.FIGS=" + json.dumps(F, ensure_ascii=False, separators=(",", ":")) + ";")
open(os.path.join(OUT, "config.js"), "w", encoding="utf8").write('window.PLATFORM_CONFIG = { classroom: true, bookBase: "../" };\n')
h = open(os.path.join(SRC, "index.html"), encoding="utf8").read()
h = re.sub(r'<link rel="manifest"[^>]*>\n', "", h)
h = re.sub(r"<script>if \(/\(\^\|\\\.\)fahmiq.*?</script>\n", "", h)
h = re.sub(r'(<script src="config\.js[^"]*"></script>)', r'\1\n<script src="content.js"></script>\n<script src="figs.js"></script>\n<script src="roster.js"></script>', h)
open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(h)
open(os.path.join(OUT, "roster.js"), "w", encoding="utf8").write(roster or "// أسماء الطلاب حسب الشعب (تبقى على الحاسوب فقط)\nwindow.ROSTER = window.ROSTER || null;\n")
print("ok", sorted(os.listdir(OUT)))
