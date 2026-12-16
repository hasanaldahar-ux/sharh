# نسخة الصف من «كنز الفيزياء» (بلا إنترنت ولا تسجيل دخول، تُفتح من الملف مباشرة على شاشة الصف)
# python3 physics/tools/build_classroom.py OUT_DIR     يكتب النسخة كاملة في OUT_DIR
# python3 physics/tools/build_classroom.py --repo      يكتب الملفات المولَّدة فقط في physics/classroom/ (تُرفع مع المستودع)
#                                                      ومعها files.json: قائمة ملفات النسخة وبصماتها، يقرؤها التحديث من الإنترنت
# تُوضع في «منصة الفيزياء\ملفات-المنصة\منصة» و«كنز الفيزياء\ملفات\منصة» بجانب part1 و part2 (الكتاب التفاعلي: bookBase "../").
# المتصفح لا يقرأ ملفات JSON من file:// فيُجمع المحتوى كله في content.js. roster.js (أسماء الطلاب) لا يُكتب فوقه إن وُجد،
# وليس في files.json فلا يمسّه التحديث أبداً.
# التحديث من الإنترنت (زر «تحديث» في أعلى كل شاشة، app.js: pageUpdate): update.vbs و update.ps1 من tools/kanz-app/update.
# شغّل --repo بعد stamp.js في كل تغيير لملفات المنصة (فحص البيانات «نسخة الصف» يذكّر به).
import hashlib, json, os, re, shutil, sys
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPD = os.path.join(SRC, "tools", "kanz-app", "update")
STATIC = ["app.css", "app.js", "api.js", "grow.js", "basics.js", "snd.js", "dahr-96.png", "dahr-256.png", "umaraa-96.png", "umaraa-256.png"]
DIRS = ["fonts", "lib", "lessons"]  # lessons: دروس المواضيع (نمط الدرس المتصل) بمجلداتها الفرعية وملفات صوتها

def generated():
    """الملفات المولَّدة: { اسمها في النسخة: bytes }"""
    J = lambda p: json.load(open(os.path.join(SRC, "content", p), encoding="utf8"))
    idx = J("index.json"); C = {"index": idx}
    for c in idx: C["ch%d" % c["ch"]] = J("ch%d.json" % c["ch"])
    def group(kind):
        d = os.path.join(SRC, "content", kind)
        return {f[:-5]: json.load(open(os.path.join(d, f), encoding="utf8")) for f in sorted(os.listdir(d)) if re.match(r"ch\d+\.json$", f)} if os.path.isdir(d) else {}
    for k in ["bank", "problems", "wz", "enrich"]: C[k] = group(k)
    C["hwmap"] = J("hwmap.json")  # «أين وصلت»: صفحات مسائل كل درس
    G = {"content.js": ("window.CONTENT=" + json.dumps(C, ensure_ascii=False, separators=(",", ":")) + ";").encode("utf8")}
    FD = os.path.join(SRC, "content", "figs")  # رسوم الأسئلة: window.FIGS (app.js يقرؤها قبل أن يحاول جلب الملف)
    F = {f[:-4]: open(os.path.join(FD, f), encoding="utf8").read() for f in sorted(os.listdir(FD)) if f.endswith(".svg")}
    G["figs.js"] = ("window.FIGS=" + json.dumps(F, ensure_ascii=False, separators=(",", ":")) + ";").encode("utf8")
    G["config.js"] = 'window.PLATFORM_CONFIG = { classroom: true, bookBase: "../" };\n'.encode("utf8")
    h = open(os.path.join(SRC, "index.html"), encoding="utf8").read()
    h = re.sub(r'<link rel="manifest"[^>]*>\n', "", h)
    h = re.sub(r"<script>if \(/\(\^\|\\\.\)fahmiq.*?</script>\n", "", h)
    h = re.sub(r'(<script src="config\.js[^"]*"></script>)', r'\1\n<script src="content.js"></script>\n<script src="figs.js"></script>\n<script src="roster.js"></script>\n<script src="classroom-ver.js"></script>', h)
    G["index.html"] = h.encode("utf8")
    crlf = lambda s: s.replace("\r\n", "\n").replace("\n", "\r\n")
    G["update.vbs"] = b"\xff\xfe" + crlf(open(os.path.join(UPD, "update.vbs"), encoding="utf8").read()).encode("utf-16-le")  # VBScript يقرأ العربية بترميز UTF-16
    G["update.ps1"] = b"\xef\xbb\xbf" + crlf(open(os.path.join(UPD, "update.ps1"), encoding="utf8").read()).encode("utf8")  # PowerShell 5 يحتاج BOM
    return G

def manifest(G):
    """قائمة ملفات النسخة: p اسمه في النسخة، s مساره على الموقع (تحت physics/)، h بصمة SHA1، n حجمه"""
    files = []
    sha = lambda b: hashlib.sha1(b).hexdigest()
    for f in STATIC: b = open(os.path.join(SRC, f), "rb").read(); files.append({"p": f, "s": f, "h": sha(b), "n": len(b)})
    for d in DIRS:
        for root, ds, fs in os.walk(os.path.join(SRC, d)):
            ds.sort()
            for f in sorted(fs):
                r = os.path.relpath(os.path.join(root, f), SRC).replace(os.sep, "/")
                b = open(os.path.join(root, f), "rb").read(); files.append({"p": r, "s": r, "h": sha(b), "n": len(b)})
    for f in sorted(G): files.append({"p": f, "s": "classroom/" + f, "h": sha(G[f]), "n": len(G[f])})
    v = hashlib.sha1("".join(x["p"] + x["h"] for x in files).encode("utf8")).hexdigest()[:10]
    ver = ("window.KANZ_CLASS_V = \"%s\"; // نسخة هذه النسخة (يقارنها زر «تحديث» بالموقع)\n" % v).encode("utf8")
    files.append({"p": "classroom-ver.js", "s": "classroom/classroom-ver.js", "h": sha(ver), "n": len(ver)})
    return v, ver, files

def build():
    G = generated(); v, ver, files = manifest(G); G = dict(G); G["classroom-ver.js"] = ver
    G["files.json"] = (json.dumps({"v": v, "files": files}, ensure_ascii=False, indent=0) + "\n").encode("utf8")
    return G

if __name__ == "__main__":
    G = build()
    if sys.argv[1:] == ["--repo"] or sys.argv[1:] == ["--check"]:
        out = os.path.join(SRC, "classroom"); old = []
        for f, b in G.items():
            p = os.path.join(out, f)
            if not (os.path.exists(p) and open(p, "rb").read() == b): old.append(f)
        if sys.argv[1] == "--check": print("قديم: " + "، ".join(old) if old else "ok"); sys.exit(1 if old else 0)
        if os.path.exists(out): shutil.rmtree(out)
        os.makedirs(out)
        for f, b in G.items(): open(os.path.join(out, f), "wb").write(b)
        print("ok", json.loads(G["files.json"])["v"], sorted(G)); sys.exit(0)
    OUT = sys.argv[1]
    roster = None
    if os.path.exists(os.path.join(OUT, "roster.js")): roster = open(os.path.join(OUT, "roster.js"), encoding="utf8").read()
    if os.path.exists(OUT): shutil.rmtree(OUT)
    os.makedirs(OUT)
    for f in STATIC: shutil.copy(os.path.join(SRC, f), OUT)
    for d in DIRS: shutil.copytree(os.path.join(SRC, d), os.path.join(OUT, d))
    for f, b in G.items(): open(os.path.join(OUT, f), "wb").write(b)
    open(os.path.join(OUT, "roster.js"), "w", encoding="utf8").write(roster or "// أسماء الطلاب حسب الشعب (تبقى على الحاسوب فقط)\nwindow.ROSTER = window.ROSTER || null;\n")
    print("ok", sorted(os.listdir(OUT)))
