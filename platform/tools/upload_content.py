# رفع محتوى الفصول المدفوعة إلى المخزن الخاص content في Supabase (مرة واحدة، وبعد كل تحديث للأسئلة)
#   set SUPABASE_URL=https://xxxx.supabase.co
#   set SUPABASE_SERVICE_ROLE_KEY=...   (من Settings > API، لا تضعه في أي ملف ولا ترسله لأحد)
#   python tools/upload_content.py
# بديل بلا أوامر: tools/export_bucket.py يكوّن مجلداً جاهزاً تسحبه إلى المخزن من لوحة Supabase.
import json, os, sys, urllib.request
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL, KEY = os.environ.get("SUPABASE_URL", "").rstrip("/"), os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
if not URL or not KEY: sys.exit("اضبط SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY أولاً")
FILES = {"quiz": "content/ch%d.json", "bank": "content/bank/ch%d.json", "problems": "content/problems/ch%d.json"}
for ch in range(2, 10):
    for kind, pat in FILES.items():
        p = os.path.join(SRC, pat % ch)
        if not os.path.exists(p): continue
        body = open(p, "rb").read(); json.loads(body)
        req = urllib.request.Request(f"{URL}/storage/v1/object/content/ch{ch}/{kind}.json", data=body, method="POST",
            headers={"Authorization": "Bearer " + KEY, "apikey": KEY, "Content-Type": "application/json", "x-upsert": "true"})
        urllib.request.urlopen(req).read(); print("ok", ch, kind)
