# بنك «أسئلة اليوم»: أسئلة الملزمة نفسها مصنفة بحسب مواضيع كل فصل
# 1) node tools/bank_dom.js  (يستخرج من app/part1, part2 عبر خادم محلي) -> /tmp/qb/bank2.json
# 2) python3 tools/build_bank.py /tmp/qb/bank2.json
import json, re, sys, os
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(sys.argv[1], encoding='utf8'))
def clean_title(t):
    t = re.sub(r'[A-Za-z][^؀-ۿ]*$', '', t).strip()
    t = re.sub(r'[\s(]+$', '', t)
    return t
for ch, qs in d.items():
    topics, out = [], []
    for i, x in enumerate(qs):
        if not x['topic'] or not x['ah']: continue
        if x['topic'] not in [t['num'] for t in topics]:
            topics.append({'num': x['topic'], 'title': clean_title(x['ttitle']), 'n': 0})
        t = next(t for t in topics if t['num'] == x['topic']); t['n'] += 1
        q = re.sub(r'\s+', ' ', x['q']).strip()
        item = {'id': f"{ch}-{i}", 't': x['topic'], 'tag': x['tag'], 'q': q, 'src': re.sub(r'\s+', ' ', x['src']).replace('وزاري', '').strip(), 'a': x['ah']}
        if x['tag'] == 'اختر': item['o'] = x['ah'].replace('✓', '')
        out.append(item)
    json.dump({'ch': int(ch), 'topics': topics, 'qs': out}, open(os.path.join(SRC, 'content/bank/ch%s.json' % ch), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print(ch, len(out), [(t['num'], t['n']) for t in topics])
