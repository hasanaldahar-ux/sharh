import json, glob, re, os, runpy
QR='/mnt/project-files/qr-sharh'
files=sorted(glob.glob(QR+'/content/ch*.py'))+sorted(glob.glob(QR+'/build-src/ch5_p*.py'))
banks={}
def walk(o, out):
    if isinstance(o,(list,tuple)):
        if len(o)>=2 and o[0]=='quiz' and isinstance(o[1],(list,tuple)):
            for q in o[1]:
                if isinstance(q,(list,tuple)) and len(q)>=3 and isinstance(q[1],(list,tuple)):
                    out.append({'q':q[0],'o':list(q[1]),'a':int(q[2]),'why':q[3] if len(q)>3 else ''})
            return
        for x in o: walk(x,out)
    elif isinstance(o,dict):
        for x in o.values(): walk(x,out)
for f in files:
    ch=int(re.search(r'ch(\d)',os.path.basename(f)).group(1))
    try: g=runpy.run_path(f)
    except Exception as e: print('ERR',f,e); continue
    out=[]
    for k,v in g.items():
        if k.isupper(): walk(v,out)
    banks.setdefault(ch,[]).extend(out)
    print(os.path.basename(f), len(out))
# ch2 theory self-check
th=json.load(open('/mnt/project-files/exams-2026-12-12/src/theory.json'))
print(type(th[0]), len(th), json.dumps(th[0],ensure_ascii=False)[:200] if not isinstance(th[0],list) else len(th[0]))
json.dump({str(k):v for k,v in banks.items()},open('mcq.json','w'),ensure_ascii=False,indent=0)
print({k:len(v) for k,v in banks.items()})

# ch4 from published html
import html as H
ch4=[]
for f in sorted(glob.glob('/home/user/sharh/4/*/index.html')):
    s=open(f,encoding='utf8').read()
    for qm in re.finditer(r'<div class="q"><div class="qq">(.*?)</div><div class="qo">(.*?)</div><div class="qw">(.*?)</div></div>',s,re.S):
        qq=re.sub(r'^\d+\.\s*','',H.unescape(re.sub('<[^>]+>','',qm.group(1)))).strip()
        opts=re.findall(r'<button data-ok="(\d)">(.*?)</button>',qm.group(2),re.S)
        o=[re.sub(r'^[a-d]\)\s*','',H.unescape(re.sub('<[^>]+>','',t))).strip() for _,t in opts]
        a=[i for i,(k,_) in enumerate(opts) if k=='1']
        if len(a)!=1: continue
        why=H.unescape(re.sub('<[^>]+>','',qm.group(3))).lstrip('✓ ').strip()
        ch4.append({'q':qq,'o':o,'a':a[0],'why':why})
banks[4]=ch4
print('ch4',len(ch4))
json.dump({str(k):banks[k] for k in sorted(banks)},open('mcq.json','w'),ensure_ascii=False)
