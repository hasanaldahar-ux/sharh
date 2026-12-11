import json, runpy
import sys
OUT='/home/user/sharh/platform/content/'
INCLUDE_EXAMS='--with-exams' in sys.argv
TITLES=["المتسعات","الحث الكهرومغناطيسي","التيار المتناوب","الموجات الكهرومغناطيسية","البصريات الفيزيائية","الفيزياء الحديثة","إلكترونيات الحالة الصلبة","الأطياف الذرية والليزر","الفيزياء النووية"]
mcq=json.load(open('mcq.json'))
th=json.load(open('/mnt/project-files/exams-2026-12-12/src/theory.json'))
seen=set(); theory=[]
for model in th:
    for q in model:
        k=q['q'].strip()
        if k in seen: continue
        seen.add(k); theory.append({'q':k,'a':q['a'],'y':q.get('y','')})
P=runpy.run_path('/mnt/project-files/exams-2026-12-12/src/probs.py')['PROBS']
probs=[]
for m in P:
    for q in m['q']:
        probs.append({'kind':q['kind'],'t':q['t'],'d':q['d'],'hint':q.get('hint',''),'sol':q['sol']})
index=[]
for ch in range(1,10):
    d={'ch':ch,'title':TITLES[ch-1],'mcq':mcq.get(str(ch),[])}
    # أسئلة الإنشاء (ف2) والمسائل (ف3) مأخوذة من امتحان 2026-12-12: تُضاف بعد الامتحان فقط
    if INCLUDE_EXAMS and ch==2: d['theory']=theory
    if INCLUDE_EXAMS and ch==3: d['prob']=probs
    json.dump(d,open(OUT+f'ch{ch}.json','w'),ensure_ascii=False,separators=(',',':'))
    index.append({'ch':ch,'title':TITLES[ch-1],'part':1 if ch<=4 else 2,'mcq':len(d['mcq']),'theory':len(d.get('theory',[])),'prob':len(d.get('prob',[]))})
json.dump(index,open(OUT+'index.json','w'),ensure_ascii=False,indent=0)
print(index)
