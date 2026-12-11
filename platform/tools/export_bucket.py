# يكوّن مجلداً بترتيب المخزن content: OUT/ch2/quiz.json, bank.json, problems.json ... ch9
# python3 tools/export_bucket.py OUT
import os, shutil, sys
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1]
FILES = {"quiz": "content/ch%d.json", "bank": "content/bank/ch%d.json", "problems": "content/problems/ch%d.json"}
for ch in range(2, 10):
    os.makedirs(os.path.join(OUT, "ch%d" % ch), exist_ok=True)
    for kind, pat in FILES.items():
        p = os.path.join(SRC, pat % ch)
        if os.path.exists(p): shutil.copy(p, os.path.join(OUT, "ch%d" % ch, kind + ".json"))
print("ok", OUT)
