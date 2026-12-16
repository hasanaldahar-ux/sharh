# يستخرج نصوص الشرح والأسئلة من صفحة درس (lessons/<ك>/index.html) إلى JSON لتوليد الصوت.
# python3 physics/tools/lessons/narr.py physics/lessons/1-1/index.html > narr.json   ثم على حاسوب يصل إلى edge-tts:
# python gen_voice.py narr.json audio   (صوت فتاة ar-SA-ZariyahNeural)، وتوضع ملفات audio/NNn.mp3 و NNq.mp3 بجانب الصفحة.
import html, json, re, sys
s = open(sys.argv[1], encoding="utf8").read()
segs = re.findall(r'<div class="seg"([^>]*)>(.*?)(?=<div class="seg"|</section>)', s, flags=re.S)
out = []
for i, (attr, body) in enumerate(segs):
    q = re.search(r'data-say="([^"]*)"', body)
    out.append({"i": i, "n": html.unescape(re.search(r'data-n="([^"]*)"', attr).group(1)), "q": html.unescape(q.group(1)) if q else ""})
print(json.dumps(out, ensure_ascii=False, indent=1))
