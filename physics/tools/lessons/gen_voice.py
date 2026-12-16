# يولّد ملفات صوت الدرس بصوت فتاة (edge-tts). التشغيل: python gen_voice.py narr.json audio
import asyncio, json, sys, os
import edge_tts
VOICE = os.environ.get("VOICE", "ar-SA-ZariyahNeural")
async def main(src, out):
    os.makedirs(out, exist_ok=True)
    items = json.load(open(src, encoding="utf-8"))
    for it in items:
        for key in ("n", "q"):
            t = it[key].strip()
            if not t: continue
            f = os.path.join(out, f"{it['i']:02d}{key}.mp3")
            if os.path.exists(f) and os.path.getsize(f) > 1000: continue
            await edge_tts.Communicate(t, VOICE, rate="-4%").save(f)
            print("ok", f)
asyncio.run(main(sys.argv[1], sys.argv[2]))
