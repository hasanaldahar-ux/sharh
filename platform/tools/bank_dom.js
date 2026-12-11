const {chromium}=require('playwright');
const TAGS=['فكّر','النوع a','النوع b','النوع c','النوع d','سؤال','تعريف','علل','ماذا يحصل','علام يعتمد','قارن','صح/خطأ','ما الفائدة','ارسم','اختر','اشتق','نشاط'];
(async()=>{const b=await chromium.launch();const p=await b.newPage();const all={};
for (const part of ['part1','part2']){
await p.goto(`http://localhost:8765/app/${part}/index.html`);await p.waitForTimeout(2500);
const r=await p.evaluate((TAGS)=>{
 const res=[];let ch=0,topic=null;
 const isHead=e=>e.tagName==='SPAN'&&/^\s*\d{1,2}\s*-\s*\d{1,2}\s*$/.test(e.textContent)&&e.children.length===0;
 for (const pg of document.querySelectorAll('.pg')){
  const m=(pg.dataset.src||'').match(/^N(\d)P(\d+)/); if(!m) continue;
  if(+m[1]!==ch){ch=+m[1];topic=null;}
  const els=pg.querySelectorAll('span');
  for (const s of els){
   if(isHead(s)){const par=s.parentElement;const t=par.textContent.trim().replace(/\s+/g,' ');
     if(t.startsWith(s.textContent.trim())&&t.length<160&&!/الجواب|البند/.test(t)){
       const num=s.textContent.replace(/\s/g,''); if(num.endsWith('-'+ch)){ let title=t.slice(s.textContent.trim().length).replace(/[A-Za-z][A-Za-z ,'()\-–:.]*$/,'').trim(); topic={num,title}; }}
     continue;}
   const st=s.getAttribute('style')||''; const tag=s.textContent.trim();
   if(!TAGS.includes(tag)||!/border-radius: 4px/.test(st)) continue;
   const tag0=tag.startsWith('النوع')?'وضّح':tag;
   const qd=s.parentElement; let q=qd.textContent.trim().slice(tag.length).trim();
   let src=''; const k=q.indexOf('وزاري'); if(k>0&&/\d{4}/.test(q.slice(k))){src=q.slice(k).trim();q=q.slice(0,k).trim();}
   let ans=qd.nextElementSibling||qd.parentElement.nextElementSibling; let a='',ah='';
   if(ans){ a=ans.textContent.trim(); ah=ans.outerHTML; }
   else { // answer is the following blocks of an outer ancestor (e.g. list of sub-types)
     let e=qd; while(e&&e.tagName!=='MAIN'&&!e.nextElementSibling) e=e.parentElement;
     const isQ=x=>[...x.querySelectorAll('span')].some(z=>/border-radius: 4px/.test(z.getAttribute('style')||'')&&TAGS.includes(z.textContent.trim())&&!z.textContent.trim().startsWith('النوع'));
     const isH=x=>[...x.querySelectorAll('span')].some(z=>/^\d+-\d+$/.test(z.textContent.replace(/\s/g,'')));
     let n=(e&&e.tagName!=='MAIN')?e.nextElementSibling:null, k=0;
     if(!n){ const nx=pg.nextElementSibling; const mn=nx&&nx.querySelector('main'); if(mn){ n=mn.firstElementChild; while(n&&n.children.length===1&&!n.textContent.trim().startsWith('الجواب')&&n.firstElementChild&&n.firstElementChild.children.length) n=n.firstElementChild; } }
     while(n&&k<8&&!isQ(n)&&!isH(n)){ a+=' '+n.textContent.trim(); ah+=n.outerHTML; n=n.nextElementSibling; k++; }
     a=a.trim();
   }
   let opts=null;
   res.push({ch,page:m[2],topic:topic?topic.num:'',ttitle:topic?topic.title:'',tag:tag0,q,src,a:a.slice(0,300),ah});
  }
 }
 return res;},TAGS);
for(const x of r){(all[x.ch]=all[x.ch]||[]).push(x);}
}
require('fs').writeFileSync('/tmp/qb/bank2.json',JSON.stringify(all));
for(const c in all){const t={};all[c].forEach(x=>{const k=x.topic+' '+x.ttitle;t[k]=(t[k]||0)+1});console.log(c,all[c].length,JSON.stringify(t));}
await b.close();})();
