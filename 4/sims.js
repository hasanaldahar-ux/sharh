/* Interactive simulations for the explanation pages. Each <div class="sim" data-sim="NAME"> gets a canvas + controls. */
(function(){
const PU='#2e1a7a',OR='#f5a623',RED='#d6336c',BLUE='#1c7ed6',GR='#2b8a3e';
function setup(box,h,controls){
  box.innerHTML='';
  const c=document.createElement('canvas');c.style.width='100%';c.style.height=h+'px';c.style.display='block';
  c.style.background='#fbfaff';c.style.borderRadius='10px';box.appendChild(c);
  const bar=document.createElement('div');bar.className='simbar';box.appendChild(bar);
  const ctx=c.getContext('2d');const st={w:0,h:h,run:true,visible:true};
  function size(){const r=window.devicePixelRatio||1;st.w=c.clientWidth;c.width=st.w*r;c.height=h*r;ctx.setTransform(r,0,0,r,0,0)}
  new ResizeObserver(size).observe(c);size();
  new IntersectionObserver(e=>{st.visible=e[0].isIntersecting}).observe(c);
  const add={btn(t,f){const b=document.createElement('button');b.textContent=t;b.onclick=()=>f(b);bar.appendChild(b);return b},
    range(lbl,min,max,val,step,f){const l=document.createElement('label');l.textContent=lbl+' ';const r=document.createElement('input');
      r.type='range';r.min=min;r.max=max;r.value=val;r.step=step||1;r.oninput=()=>f(+r.value);l.appendChild(r);bar.appendChild(l);return r},
    info(){const d=document.createElement('div');d.className='siminfo';bar.appendChild(d);return d}};
  return {c,ctx,st,add};
}
function loop(st,draw){let t0=performance.now(),t=0;(function f(now){const dt=Math.min(.05,(now-t0)/1000);t0=now;if(st.run&&st.visible)t+=dt;if(st.visible)draw(t);requestAnimationFrame(f)})(t0)}
function txt(ctx,s,x,y,col,size,align){ctx.fillStyle=col||'#333';ctx.font=(size||13)+'px Cairo,sans-serif';ctx.textAlign=align||'center';ctx.direction='rtl';ctx.fillText(s,x,y)}
function arrow(ctx,x1,y1,x2,y2,col,w){ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=w||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const a=Math.atan2(y2-y1,x2-x1),L=8;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-L*Math.cos(a-.4),y2-L*Math.sin(a-.4));ctx.lineTo(x2-L*Math.cos(a+.4),y2-L*Math.sin(a+.4));ctx.fill()}
function pauseBtn(add,st){add.btn('⏸ إيقاف مؤقت',b=>{st.run=!st.run;b.textContent=st.run?'⏸ إيقاف مؤقت':'▶ تشغيل'})}

const SIMS={
/* 1. stone in a pond: ripples travel, the cork only bobs */
pond(box){const {ctx,st,add}=setup(box,230);let drops=[{t0:0}];
  add.btn('🪨 ارمِ حجراً',()=>drops.push({t0:T}));pauseBtn(add,st);let T=0;
  loop(st,t=>{T=t;const W=st.w,H=st.h,cx=W*.25,cy=H*.55;ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#dbeafe';ctx.fillRect(0,30,W,H-30);
    let y=0;drops=drops.filter(d=>t-d.t0<8);
    for(const d of drops){const age=t-d.t0;for(let k=0;k<4;k++){const r=(age-k*.35)*70;if(r<=0)continue;const a=Math.max(0,1-r/(W*.9));
      ctx.strokeStyle='rgba(28,126,214,'+a+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy,r,r*.35,0,0,7);ctx.stroke()}
      const dist=W*.45;const ph=age*70-dist;if(ph>0&&ph<4*.35*70+40)y+=Math.sin(ph/12)*10*Math.max(0,1-ph/200)}
    const fx=cx+W*.45;ctx.fillStyle=OR;ctx.beginPath();ctx.ellipse(fx,cy-y,12,7,0,0,7);ctx.fill();
    ctx.strokeStyle='#999';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(fx,cy-30);ctx.lineTo(fx,cy+30);ctx.stroke();ctx.setLineDash([]);
    txt(ctx,'مكان سقوط الحجر',cx,H*.55+50,PU,12);txt(ctx,'قطعة فلين: تهتز في مكانها فقط',Math.min(fx,W-95),20,'#b36b00',12);
    txt(ctx,'الطاقة تنتقل مبتعدة، والماء لا ينتقل معها',W/2,H-10,PU,14)})},

/* 2. sound needs a medium */
sound(box){const {ctx,st,add}=setup(box,200);let air=true;
  const bA=add.btn('🌍 في الهواء',()=>{air=true});const bV=add.btn('🌑 في الفراغ',()=>{air=false});pauseBtn(add,st);
  const N=26,M=6;
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);bA.className=air?'on':'';bV.className=air?'':'on';
    const x0=W-70,x1=60;/* speaker at right (RTL reading), ear at left */
    ctx.fillStyle=PU;ctx.fillRect(x0+Math.sin(t*12)*4,H/2-30,14,60);txt(ctx,'مصدر الصوت',x0+7,H/2-40,PU);
    txt(ctx,'👂',x1-25,H/2+8,'#000',30);
    if(air){for(let i=0;i<N;i++){const bx=x0-20-(i+.5)*(x0-20-x1)/N;for(let j=0;j<M;j++){
      const by=H/2-40+j*16+((i*7)%5);const dx=Math.sin(t*12-(x0-bx)/18)*6;ctx.fillStyle=BLUE;ctx.beginPath();ctx.arc(bx+dx,by,3,0,7);ctx.fill()}}
      txt(ctx,'جزيئات الهواء تهتز ذهاباً وإياباً',W/2,H-26,GR,12);txt(ctx,'بنفس اتجاه الانتشار، فيصل الصوت',W/2,H-10,GR,12)}
    else{txt(ctx,'لا توجد جزيئات تنقل الاهتزاز',W/2,H-26,RED,12);txt(ctx,'فلا يصل الصوت',W/2,H-10,RED,12);
      ctx.strokeStyle=RED;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1-40,H/2-25);ctx.lineTo(x1-10,H/2+25);ctx.stroke()}
    txt(ctx,air?'موجة طولية':'الفراغ',W/2,22,PU,14)})},

/* 3. electromagnetic wave: E and B perpendicular, in phase */
emwave(box){const {ctx,st,add}=setup(box,290);let f=1,showE=true,showB=true;
  add.range('التردد',0.5,3,1,0.1,v=>f=v);
  add.btn('المجال الكهربائي',b=>{showE=!showE;b.className=showE?'':'off'});
  add.btn('المجال المغناطيسي',b=>{showB=!showB;b.className=showB?'':'off'});pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h,A=Math.min(70,H*.24),D=A*.75,ox=20+D*.7,oy=H*.5,L=W-40-D*1.4;ctx.clearRect(0,0,W,H);
    const P=(x,y,z)=>[ox+x-z*.7,oy-y+z*.55];/* z = depth (toward viewer, down-left) */
    const k=2*Math.PI/(L/(1.5*f)),w=4*f;
    if(showB){ctx.fillStyle='rgba(28,126,214,.07)';ctx.beginPath();ctx.moveTo(...P(0,0,-D));ctx.lineTo(...P(L,0,-D));ctx.lineTo(...P(L,0,D));ctx.lineTo(...P(0,0,D));ctx.fill()}
    if(showE){ctx.fillStyle='rgba(214,51,108,.06)';ctx.fillRect(ox,oy-A,L,2*A)}
    if(showB){for(let x=0;x<=L;x+=16){const v=D*Math.sin(k*x-w*t);ctx.strokeStyle='rgba(28,126,214,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...P(x,0,0));ctx.lineTo(...P(x,0,v));ctx.stroke()}
      ctx.strokeStyle=BLUE;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=L;x+=3){const [a,b]=P(x,0,D*Math.sin(k*x-w*t));x?ctx.lineTo(a,b):ctx.moveTo(a,b)}ctx.stroke()}
    arrow(ctx,ox,oy,ox+L+18,oy,'#444',1.5);
    if(showE){for(let x=0;x<=L;x+=16){const v=A*Math.sin(k*x-w*t);ctx.strokeStyle='rgba(214,51,108,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...P(x,0,0));ctx.lineTo(...P(x,v,0));ctx.stroke()}
      ctx.strokeStyle=RED;ctx.lineWidth=2.5;ctx.beginPath();for(let x=0;x<=L;x+=3){const [a,b]=P(x,A*Math.sin(k*x-w*t),0);x?ctx.lineTo(a,b):ctx.moveTo(a,b)}ctx.stroke()}
    txt(ctx,'المجال الكهربائي: يهتز للأعلى والأسفل',W/2,16,RED,12);
    txt(ctx,'المجال المغناطيسي: يهتز أفقياً (عمودي على الكهربائي)',W/2,H-6,BLUE,12);
    txt(ctx,'الانتشار',ox+L+6,oy-8,'#444',11,'right')})},

/* 4. electromagnetic spectrum explorer */
spectrum(box){const {ctx,st,add}=setup(box,230);const B=[
  ['الموجات الراديوية','الإذاعة والتلفاز والهاتف المحمول','أطول طول موجي، تولدها الشحنات المتذبذبة في الهوائي'],
  ['الموجات الدقيقة (المايكروويف)','الرادار وفرن المايكروويف والأقمار الصناعية','تسير بخطوط مستقيمة'],
  ['الأشعة تحت الحمراء','الحرارة، وجهاز التحكم عن بعد','نحسها حرارة ولا نراها'],
  ['الضوء المرئي','الألوان التي تراها عيوننا','جزء صغير جداً من الطيف'],
  ['الأشعة فوق البنفسجية','أشعة الشمس التي تسمّر البشرة','طاقتها أعلى من الضوء المرئي'],
  ['الأشعة السينية','تصوير العظام','تخترق جسم الإنسان'],
  ['أشعة كاما','تنبعث من نوى الذرات','أقصر طول موجي وأعلى طاقة']];
  let s=0;const info=add.info();add.range('حرّك المؤشر',0,6,0,0.01,v=>s=v);
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);const bw=(W-20)/7;
    for(let i=0;i<7;i++){const x=W-10-(i+1)*bw;/* RTL: radio on the right */
      if(i===3){const g=ctx.createLinearGradient(x,0,x+bw,0);['#8b00ff','#0000ff','#00a0ff','#00c000','#ffe000','#ff8000','#ff0000'].forEach((c,j)=>g.addColorStop(j/6,c));ctx.fillStyle=g}
      else ctx.fillStyle=i<3?'#e9e3fb':'#f3e8ff';ctx.fillRect(x,10,bw-2,40)}
    const i=Math.round(s),px=W-10-(s+.5)*bw;ctx.fillStyle=OR;ctx.beginPath();ctx.moveTo(px,54);ctx.lineTo(px-8,66);ctx.lineTo(px+8,66);ctx.fill();
    txt(ctx,'طول موجي أطول',W-50,84,'#666',11,'center');txt(ctx,'طول موجي أقصر',50,84,'#666',11,'center');
    const lam=Math.max(6,(W*.45)*Math.pow(0.55,s*1.1));ctx.strokeStyle=i===3?'#7b2ff7':PU;ctx.lineWidth=2;ctx.beginPath();
    for(let x=10;x<W-10;x+=1){const y=150+28*Math.sin(2*Math.PI*(x/lam)-t*4);x>10?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
    txt(ctx,B[i][0],W/2,108,PU,16);
    info.textContent='أمثلة: '+B[i][1]+'. '+B[i][2]+'. وكلها تسير في الفراغ بسرعة الضوء نفسها.'})},
};
window.SIMS=SIMS;window.SIMLIB={setup,loop,txt,arrow,pauseBtn,PU,OR,RED,BLUE,GR};
window.initSims=function(){document.querySelectorAll('.sim[data-sim]').forEach(b=>{const f=SIMS[b.dataset.sim];if(f)f(b,b.dataset.mode)})};
})();

/* More simulations (chapter 4). Uses window.SIMLIB from sims.js */
(function(){
const {setup,loop,txt,arrow,pauseBtn,PU,OR,RED,BLUE,GR}=window.SIMLIB;const S=window.SIMS;
const fmt=(x,d)=>{if(!isFinite(x))return '—';const e=Math.floor(Math.log10(Math.abs(x)));const m=x/Math.pow(10,e);return (Math.round(m*Math.pow(10,d||3))/Math.pow(10,d||3))+'×10^'+e};
const sup=s=>s.replace(/\^(-?\d+)/g,(m,e)=>e.split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||'⁻').join(''));
function circ(ctx,x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}}
function chg(ctx,x,y,s){circ(ctx,x,y,8,s>0?RED:BLUE);txt(ctx,s>0?'+':'−',x,y+5,'#fff',14)}
function meter(ctx,x,y,w,v,label){ctx.fillStyle='#eee';ctx.fillRect(x,y,w,12);ctx.fillStyle=v>.8?GR:v>.4?OR:'#c92a2a';ctx.fillRect(x+w*(1-v),y,w*v,12);txt(ctx,label,x+w/2,y-4,'#333',12)}

/* capacitor on AC: E between plates, B circles around (displacement current) */
S.capacitor=function(box){const {ctx,st,add}=setup(box,240);pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h,cx=W/2,cy=H/2+5;ctx.clearRect(0,0,W,H);const ph=Math.sin(t*2.5),dph=Math.cos(t*2.5);
    const gap=60;ctx.fillStyle='#555';ctx.fillRect(cx-gap/2-8,cy-60,8,120);ctx.fillRect(cx+gap/2,cy-60,8,120);
    ctx.strokeStyle='#777';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-gap/2-4,cy-60);ctx.lineTo(cx-gap/2-4,cy-90);ctx.lineTo(40,cy-90);ctx.lineTo(40,cy+90);ctx.lineTo(cx+gap/2+4,cy+90);ctx.lineTo(cx+gap/2+4,cy+60);ctx.stroke();
    circ(ctx,40,cy,16,'#fff','#777');txt(ctx,'~',40,cy+6,'#333',20);txt(ctx,'مصدر متناوب',40,cy+36,'#555',11);
    txt(ctx,ph>0?'+':'−',cx-gap/2-24,cy+5,ph>0?RED:BLUE,18);txt(ctx,ph>0?'−':'+',cx+gap/2+24,cy+5,ph>0?BLUE:RED,18);
    for(let k=-2;k<=2;k++){const y=cy+k*22,L=gap-10;const len=L*ph;if(Math.abs(len)>4)arrow(ctx,cx-len/2,y,cx+len/2,y,RED,2)}
    const bs=Math.abs(dph);for(let r=1;r<=3;r++){ctx.strokeStyle='rgba(28,126,214,'+(bs*.9)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy,gap/2+20+r*14,70+r*10,0,0,7);ctx.stroke()}
    txt(ctx,'المجال الكهربائي E',cx,22,RED,12);txt(ctx,'المجال المغناطيسي B (يولده تيار الإزاحة)',cx,H-8,BLUE,12)})};

/* charges: static / constant velocity / oscillating */
S.charges=function(box){const {ctx,st,add}=setup(box,230);let m=0;const bs=[];
  ['ساكنة','سرعة ثابتة','متذبذبة (معجلة)'].forEach((n,i)=>bs.push(add.btn(n,()=>{m=i})));pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);bs.forEach((b,i)=>b.className=i===m?'on':'');
    let x=W/2,y=H/2;if(m===1)x=40+((t*60)%(W-80));if(m===2)y=H/2+Math.sin(t*5)*30;
    for(let a=0;a<12;a++){const an=a*Math.PI/6;arrow(ctx,x+14*Math.cos(an),y+14*Math.sin(an),x+45*Math.cos(an),y+45*Math.sin(an),'rgba(214,51,108,.7)',1.5)}
    if(m===1){for(let r=1;r<=2;r++){ctx.strokeStyle='rgba(28,126,214,.6)';ctx.beginPath();ctx.ellipse(x,y,10,25*r,0,0,7);ctx.stroke()}}
    if(m===2){for(let k=0;k<6;k++){const r=((t*70+k*45)%300);ctx.strokeStyle=(k%2?'rgba(214,51,108,':'rgba(28,126,214,')+Math.max(0,1-r/300)+')';ctx.lineWidth=2;circ(ctx,W/2,H/2,r+50,null,ctx.strokeStyle)}}
    chg(ctx,x,y,1);
    txt(ctx,['مجال كهربائي فقط، ولا موجة','مجالان كهربائي ومغناطيسي ثابتان، ولا موجة','مجالان متذبذبان ينتشران: موجة كهرومغناطيسية'][m],W/2,H-10,m===2?GR:PU,13)})};

/* dipole antenna emitting field loops */
S.dipole=function(box){const {ctx,st,add}=setup(box,280);pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h,cx=W-60,cy=H/2;ctx.clearRect(0,0,W,H);const w=2.2,ph=Math.sin(w*t);
    ctx.fillStyle='#666';ctx.fillRect(cx-3,cy-90,6,80);ctx.fillRect(cx-3,cy+10,6,80);circ(ctx,cx+28,cy,10,'#fff','#666');txt(ctx,'~',cx+28,cy+5,'#333',14);
    ctx.strokeStyle='#666';ctx.beginPath();ctx.moveTo(cx,cy-10);ctx.lineTo(cx+28,cy-10);ctx.lineTo(cx+28,cy-10);ctx.moveTo(cx,cy+10);ctx.lineTo(cx+28,cy+10);ctx.stroke();
    const d=15+65*Math.abs(ph);chg(ctx,cx,cy-d,ph>=0?1:-1);chg(ctx,cx,cy+d,ph>=0?-1:1);
    const T=Math.PI/w;for(let k=0;k<8;k++){const age=(t%T)+k*T;const r=age*55;if(r<20||r>cx)continue;const sign=(Math.floor(t/T)-k)%2===0?1:-1;
      const a=Math.max(0,1-r/cx);ctx.strokeStyle=(sign>0?'rgba(214,51,108,':'rgba(28,126,214,')+a+')';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(cx-r,cy-r*.45,Math.max(6,r*.35),r*.42,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(cx-r,cy+r*.45,Math.max(6,r*.35),r*.42,0,0,7);ctx.stroke()}
    txt(ctx,'هوائي ثنائي القطب',cx-10,18,PU,12,'center');txt(ctx,'← حلقات المجال تنفصل وتبتعد',W/2-30,H-10,PU,12)})};

/* LC circuit: energy sloshing, fr from L and C */
S.lc=function(box){const {ctx,st,add}=setup(box,240);let L=4,C=4;
  add.range('السعة C',1,10,4,1,v=>C=v);add.range('المحاثة L',1,10,4,1,v=>L=v);const info=add.info();pauseBtn(add,st);let ph=0,last=0;
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);const w=6/Math.sqrt(L*C);ph+=w*(t-last);last=t;
    const q=Math.cos(ph),i=Math.sin(ph),Ue=q*q,Um=i*i;const cx=W*.7,lx=W*.3,cy=H/2-10;
    ctx.fillStyle='#555';ctx.fillRect(cx-25,cy-30,50,6);ctx.fillRect(cx-25,cy+24,50,6);
    txt(ctx,q>0?'+ + +':'− − −',cx,cy-36,q>0?RED:BLUE,13);txt(ctx,q>0?'− − −':'+ + +',cx,cy+46,q>0?BLUE:RED,13);
    for(let k=-1;k<=1;k++){const len=40*q;if(Math.abs(len)>4)arrow(ctx,cx+k*15,cy-len/2,cx+k*15,cy+len/2,'rgba(214,51,108,.8)',2)}
    ctx.strokeStyle='#555';ctx.lineWidth=2;for(let k=0;k<5;k++){ctx.beginPath();ctx.ellipse(lx,cy-28+k*14,18,8,0,0,7);ctx.stroke()}
    ctx.strokeStyle='rgba(28,126,214,'+Um+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(lx,cy,40,55,0,0,7);ctx.stroke();
    ctx.strokeStyle='#999';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(lx,cy-35);ctx.lineTo(lx,cy-60);ctx.lineTo(cx,cy-60);ctx.lineTo(cx,cy-30);ctx.moveTo(lx,cy+35);ctx.lineTo(lx,cy+60);ctx.lineTo(cx,cy+60);ctx.lineTo(cx,cy+30);ctx.stroke();
    if(Math.abs(i)>.1)arrow(ctx,W/2-15*Math.sign(i),cy-60,W/2+15*Math.sign(i),cy-60,OR,2.5);
    txt(ctx,'الملف L',lx,H-36,'#333',12);txt(ctx,'المتسعة C',cx,H-36,'#333',12);
    meter(ctx,lx-45,H-22,90,Um,'');meter(ctx,cx-45,H-22,90,Ue,'');txt(ctx,'طاقة مغناطيسية',lx,H-25,BLUE,11);txt(ctx,'طاقة كهربائية',cx,H-25,RED,11);
    const fr=1/(2*Math.PI*Math.sqrt(L*1e-6*C*1e-12));info.textContent=sup('L = '+L+' μH ، C = '+C+' pF  ⟵  fr = 1/(2π√LC) ≈ '+fmt(fr,2)+' Hz')})};

/* antenna standing wave: half-wave vs grounded quarter-wave */
S.antenna=function(box){const {ctx,st,add}=setup(box,270);let q=false;
  const b1=add.btn('هوائي نصف الموجة',()=>q=false),b2=add.btn('هوائي ربع الموجة المؤرض',()=>q=true);pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h,cx=W/2;ctx.clearRect(0,0,W,H);b1.className=q?'':'on';b2.className=q?'on':'';
    const top=20,bot=q?H/2+10:H-30,mid=q?bot:(top+bot)/2,len=bot-top;const osc=Math.cos(t*3);
    ctx.fillStyle='#666';ctx.fillRect(cx-3,top,6,bot-top);
    if(q){ctx.fillStyle='#8d6e63';ctx.fillRect(0,bot,W,6);txt(ctx,'الأرض',30,bot+20,'#6d4c41',12);
      ctx.setLineDash([5,5]);ctx.strokeStyle='#aaa';ctx.strokeRect(cx-3,bot+6,6,len-6);ctx.setLineDash([]);txt(ctx,'صورة القطب في الأرض',cx+70,bot+40,'#888',11)}
    const yr=q?[top,bot+len]:[top,bot],L=yr[1]-yr[0];
    ctx.lineWidth=2.5;ctx.strokeStyle=BLUE;ctx.beginPath();for(let y=yr[0];y<=yr[1];y+=2){const u=(y-yr[0])/L;const I=Math.sin(Math.PI*u)*osc*70;if(q&&y>bot)ctx.globalAlpha=.3;ctx.lineTo(cx+I,y)}ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=RED;ctx.beginPath();for(let y=yr[0];y<=yr[1];y+=2){const u=(y-yr[0])/L;const V=Math.cos(Math.PI*u)*Math.sin(t*3)*70;ctx.lineTo(cx-V,y)}ctx.stroke();
    circ(ctx,cx,mid,6,OR);txt(ctx,'نقطة التغذية',cx+60,mid+4,'#b36b00',12,'center');
    txt(ctx,'التيار I: أعظم في المنتصف',W-80,16,BLUE,11);txt(ctx,'الفولطية V: عظمى عند الطرفين',80,16,RED,11);
    txt(ctx,q?'ℓ = λ/4':'ℓ = λ/2',40,H/2,PU,16)})};

/* tuning: change C, receive station at resonance */
S.tuning=function(box){const {ctx,st,add}=setup(box,200);let C=200;const L=0.2e-3;const stations=[[600,'محطة 600 kHz'],[900,'محطة 900 kHz'],[1400,'محطة 1400 kHz']];
  add.range('سعة المتسعة (pF)',40,500,200,1,v=>C=v);const info=add.info();
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);const fr=1/(2*Math.PI*Math.sqrt(L*C*1e-12))/1e3;
    const x0=20,x1=W-20,fx=f=>x1-(f-400)/(1700-400)*(x1-x0);ctx.fillStyle='#eee';ctx.fillRect(x0,60,x1-x0,6);
    let best=0,bn='';for(const [f,n] of stations){const x=fx(f);ctx.fillStyle=PU;ctx.fillRect(x-2,50,4,26);txt(ctx,f+'',x,44,PU,11);const s=Math.exp(-Math.pow((fr-f)/25,2));if(s>best){best=s;bn=n}}
    const px=fx(fr);ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(px,80);ctx.lineTo(px-7,92);ctx.lineTo(px+7,92);ctx.fill();txt(ctx,'التردد الرنيني للدائرة',px,108,RED,11);
    meter(ctx,W/2-90,150,180,best,'قوة الإشارة');ctx.globalAlpha=best;txt(ctx,'🔊',W/2+110,165,'#000',22);ctx.globalAlpha=1;
    info.textContent='fr ≈ '+fr.toFixed(0)+' kHz'+(best>.8?' ⟵ رنين! تستقبل '+bn:'')})};

/* loop antenna orientation */
S.loop=function(box){const {ctx,st,add}=setup(box,230);let ang=0;add.range('دوّر الراديو (درجة)',0,180,0,1,v=>ang=v);
  loop(st,t=>{const W=st.w,H=st.h,cx=W/2,cy=H/2-5;ctx.clearRect(0,0,W,H);const s=Math.abs(Math.cos(ang*Math.PI/180));
    for(let k=0;k<5;k++){const x=40+((t*60+k*(W-80)/5)%(W-80));const a=Math.sin(t*4+k);arrow(ctx,x,cy-60*a*.0+0,x,cy+0,'rgba(0,0,0,0)',0)}
    for(let y=cy-70;y<=cy+70;y+=28){const o=Math.sin(t*3)*0.5+0.5;ctx.strokeStyle='rgba(28,126,214,'+(.3+.5*o)+')';arrow(ctx,20,y,W-20,y,ctx.strokeStyle,1.5)}
    txt(ctx,'خطوط الفيض المغناطيسي للموجة',W/2,16,BLUE,12);
    const rx=Math.max(3,55*Math.abs(Math.sin(ang*Math.PI/180)));ctx.fillStyle='rgba(46,26,122,.12)';ctx.beginPath();ctx.ellipse(cx,cy,rx,55,0,0,7);ctx.fill();ctx.strokeStyle=PU;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(cx,cy,rx,55,0,0,7);ctx.stroke();
    meter(ctx,W/2-80,H-26,160,s,'');txt(ctx,'قوة الاستقبال',W/2,H-30,'#333',12);
    txt(ctx,s>.95?'الحلقة تواجه الخطوط (مستواها عمودي على الفيض): أفضل استقبال':s<.1?'مستوى الحلقة موازٍ للخطوط: لا استقبال':'',W/2,36,s>.95?GR:RED,12)})};

/* modulation: message, carrier, AM / FM / PM */
S.modulation=function(box,mode){const {ctx,st,add}=setup(box,300);let m=mode||'am',amp=.6;const bs={};
  [['am','سعوي AM'],['fm','ترددي FM'],['pm','طوري PM']].forEach(([k,n])=>bs[k]=add.btn(n,()=>m=k));add.range('قوة الصوت',0.1,1,.6,.05,v=>amp=v);pauseBtn(add,st);
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);for(const k in bs)bs[k].className=k===m?'on':'';
    const fm=1.2/W,fc=14/W,sh=t*40;const msg=x=>amp*Math.sin(2*Math.PI*fm*(x+sh));
    const row=(y0,f,col,lab,alpha)=>{ctx.strokeStyle=col;ctx.globalAlpha=alpha||1;ctx.lineWidth=2;ctx.beginPath();for(let x=10;x<W-10;x+=1){const y=y0-f(x);x>10?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.globalAlpha=1;if(lab)txt(ctx,lab,W-12,y0-38,col,12,'right')};
    row(50,x=>28*msg(x),GR,'الموجة المحمولة (الصوت، تردد واطئ)');
    row(130,x=>28*Math.sin(2*Math.PI*fc*x),'#888','الموجة الحاملة (تردد عالٍ)');
    let f;if(m==='am')f=x=>28*(1+msg(x)*.8)*Math.sin(2*Math.PI*fc*x)*.75;
    else if(m==='fm'){f=x=>{/* integrate phase */return 0};const ph=[];let p=0;for(let x=0;x<W;x++){p+=2*Math.PI*fc*(1+.6*msg(x));ph[x]=p}f=x=>28*Math.sin(ph[Math.floor(x)])}
    else f=x=>28*Math.sin(2*Math.PI*fc*x+2.2*msg(x));
    if(m==='pm')row(240,x=>28*Math.sin(2*Math.PI*fc*x),'#ccc');
    row(240,f,PU,'الموجة المضمنة');
    if(m==='am'){ctx.setLineDash([4,4]);row(240,x=>28*(1+msg(x)*.8)*.75,OR);row(240,x=>-28*(1+msg(x)*.8)*.75,OR);ctx.setLineDash([])}
    txt(ctx,{am:'تتغير السعة، والتردد ثابت',fm:'يتغير التردد، والسعة ثابتة',pm:'يتغير الطور، والسعة ثابتة'}[m],W/2,H-6,PU,13)})};

/* wave speed in media */
S.medium=function(box){const {ctx,st,add}=setup(box,200);const M=[['الفراغ',1],['الهواء',1.0003],['الماء',1.33],['الزجاج',1.5]];let i=0;const bs=[];
  M.forEach((m,k)=>bs.push(add.btn(m[0],()=>i=k)));const info=add.info();
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);bs.forEach((b,k)=>b.className=k===i?'on':'');const n=M[i][1];
    ctx.fillStyle=['#fff','#f1f8ff','#d0ebff','#e6fcf5'][i];ctx.fillRect(0,20,W,H-60);
    const lam=90/n;ctx.strokeStyle=PU;ctx.lineWidth=2.5;ctx.beginPath();for(let x=10;x<W-10;x++){const y=H/2-10+40*Math.sin(2*Math.PI*(x/lam)-t*2*Math.PI*.6);x>10?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
    const v=3e8/n;txt(ctx,'v ≈ '+(v/1e8).toFixed(2)+' × 10⁸ m/s',W/2,H-14,PU,15);
    info.textContent=i<2?'في الفراغ والهواء تقريباً سرعة الضوء.':'في '+M[i][0]+' تكون السماحية الكهربائية أكبر، فتقل السرعة ويقصر الطول الموجي، ويبقى التردد نفسه.'})};

/* ionosphere: ground / sky / space waves, day / night */
S.iono=function(box){const {ctx,st,add}=setup(box,280);let m=1,night=false;const bm=[];
  ['أرضية','سماوية','فضائية'].forEach((n,k)=>bm.push(add.btn('موجة '+n,()=>{m=k;T0=T})));const bd=add.btn('☀️ نهار',b=>{night=!night;b.textContent=night?'🌙 ليل':'☀️ نهار';T0=T});let T=0,T0=0;
  loop(st,t=>{T=t;const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);bm.forEach((b,k)=>b.className=k===m?'on':'');
    ctx.fillStyle=night?'#1b1f3b':'#e7f5ff';ctx.fillRect(0,0,W,H);
    const R=W*1.6,ecx=W/2,ecy=H+R-60;const surf=x=>ecy-Math.sqrt(R*R-(x-ecx)*(x-ecx));
    const hD=night?null:110,hF=60;
    if(!night){ctx.fillStyle='rgba(255,170,0,.25)';ctx.fillRect(0,hD-8,W,16);txt(ctx,'طبقة D',W-30,hD+4,'#b36b00',11)}
    ctx.fillStyle='rgba(150,80,255,.25)';ctx.fillRect(0,hF-8,W,16);txt(ctx,'طبقة F',W-30,hF+4,night?'#d0bfff':'#6741d9',11);
    ctx.fillStyle='#69db7c';ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=4)ctx.lineTo(x,surf(x));ctx.lineTo(W,H);ctx.fill();
    const tx=W-40;ctx.fillStyle='#333';ctx.fillRect(tx-2,surf(tx)-30,4,30);txt(ctx,'المرسل',tx,surf(tx)+16,'#222',11);
    const p=Math.min(1,(t-T0)/3);ctx.strokeStyle=OR;ctx.lineWidth=3;ctx.beginPath();
    if(m===0){const end=tx-(W*.45)*p;ctx.moveTo(tx,surf(tx)-6);for(let x=tx;x>=end;x-=3)ctx.lineTo(x,surf(x)-6);ctx.stroke();if(p>=1)txt(ctx,'مدى محدود، يتبع انحناء الأرض',W/2,H-8,'#1b4332',12)}
    else if(m===1){const h=night?hF:hD,rx=tx-(surf(tx)-h)*1.1,end=rx-(rx-(tx-(rx-tx)*-1))*0;const gx=2*rx-tx;
      const pts=[[tx,surf(tx)-30],[rx,h],[gx,surf(gx)]];const tot=2;let k=p*tot;ctx.moveTo(...pts[0]);
      if(k<=1)ctx.lineTo(pts[0][0]+(pts[1][0]-pts[0][0])*k,pts[0][1]+(pts[1][1]-pts[0][1])*k);else{ctx.lineTo(...pts[1]);k-=1;ctx.lineTo(pts[1][0]+(pts[2][0]-pts[1][0])*k,pts[1][1]+(pts[2][1]-pts[1][1])*k)}ctx.stroke();
      if(p>=1){circ(ctx,gx,surf(gx)-4,6,RED);txt(ctx,night?'ليلاً: انعكاس عن F، مدى أبعد':'نهاراً: انعكاس عن D، مدى أقل',W/2,H-8,night?'#fff':'#1b4332',12)}}
    else{const sx=W*.5,sy=18;ctx.moveTo(tx,surf(tx)-30);const k=p*2;if(k<=1)ctx.lineTo(tx+(sx-tx)*k,surf(tx)-30+(sy-surf(tx)+30)*k);else{ctx.lineTo(sx,sy);const gx=40,gy=surf(40)-20;ctx.lineTo(sx+(gx-sx)*(k-1),sy+(gy-sy)*(k-1))}ctx.stroke();
      txt(ctx,'🛰️',sx,sy+8,'#000',20);if(p>=1)txt(ctx,'تنفذ من الأيونوسفير، والقمر يعيد بثها',W/2,H-8,'#1b4332',12)}})};

/* radar screen */
S.radar=function(box){const {ctx,st,add}=setup(box,300);let fixed=false,sel=null;const tg=[[.55,.8,.02],[.3,2.6,-.015],[.8,4.2,.01]];
  const bf=add.btn('إظهار الأهداف الثابتة',b=>{fixed=!fixed;b.className=fixed?'on':''});const info=add.info();info.textContent='اضغط على نقطة مضيئة على الشاشة.';
  const c=box.querySelector('canvas');c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;const W=c.clientWidth,H=300,cx=W/2,cy=H/2,R=Math.min(W,H)/2-14;
    sel=null;tg.forEach(g=>{const gx=cx+g[0]*R*Math.cos(g[1]),gy=cy+g[0]*R*Math.sin(g[1]);if(Math.hypot(gx-x,gy-y)<22)sel=g});
    if(sel){const d=sel[0]*150e3,tt=2*d/3e8;info.textContent='زمن الذهاب والإياب t = '+(tt*1e6).toFixed(0)+' مايكروثانية، والبعد = c × t ÷ 2 = '+(d/1000).toFixed(0)+' كم'}});
  loop(st,t=>{const W=st.w,H=st.h,cx=W/2,cy=H/2,R=Math.min(W,H)/2-14;ctx.clearRect(0,0,W,H);ctx.fillStyle='#04240f';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
    ctx.strokeStyle='rgba(80,255,120,.3)';for(let k=1;k<=3;k++){ctx.beginPath();ctx.arc(cx,cy,R*k/3,0,7);ctx.stroke()}
    const sw=(t*1.2)%(2*Math.PI);const g=ctx.createConicGradient?ctx.createConicGradient(sw-.6,cx,cy):null;
    ctx.strokeStyle='rgba(80,255,120,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(sw),cy+R*Math.sin(sw));ctx.stroke();
    tg.forEach(g=>{g[1]+=g[2]*.02;const gx=cx+g[0]*R*Math.cos(g[1]),gy=cy+g[0]*R*Math.sin(g[1]);let da=(sw-g[1])%(2*Math.PI);if(da<0)da+=2*Math.PI;const a=Math.max(.15,1-da/4);circ(ctx,gx,gy,g===sel?7:5,'rgba(120,255,150,'+a+')')});
    if(fixed){for(let k=0;k<40;k++){const an=k*2.4,rr=R*(.2+.75*((k*37)%100)/100);circ(ctx,cx+rr*Math.cos(an),cy+rr*Math.sin(an),3,'rgba(255,255,120,.6)')}txt(ctx,'بدون معالج الإشارة: الشاشة مزدحمة',cx,cy+R+12,RED,12)}})};

/* remote sensing: active vs passive */
S.sensing=function(box){const {ctx,st,add}=setup(box,240);let a=true;const b1=add.btn('صورة نشطة',()=>{a=true}),b2=add.btn('صورة غير نشطة',()=>{a=false});
  loop(st,t=>{const W=st.w,H=st.h;ctx.clearRect(0,0,W,H);b1.className=a?'on':'';b2.className=a?'':'on';ctx.fillStyle='#69db7c';ctx.fillRect(0,H-40,W,40);
    const sx=W*.7,sy=34,gx=W*.35,gy=H-50;txt(ctx,'🛰️',sx,sy+8,'#000',26);txt(ctx,'🏠',gx,gy+6,'#000',26);txt(ctx,'القمر',sx,sy+30,PU,11);txt(ctx,'الهدف',gx,H-12,'#1b4332',12);
    const p=(t*.6)%1;const L=(x1,y1,x2,y2,c,pp)=>{for(let k=0;k<4;k++){const q=(pp+k/4)%1;circ(ctx,x1+(x2-x1)*q,y1+(y2-y1)*q,4,c)}ctx.strokeStyle=c;ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.globalAlpha=1};
    if(a){L(sx-6,sy+16,gx+6,gy-14,OR,p);L(gx-6,gy-14,sx-14,sy+16,'#e8590c',(p+.5)%1);txt(ctx,'القمر يرسل الطاقة ويستقبل المنعكس',W*.3,30,PU,13)}
    else{L(gx,gy-14,sx-10,sy+16,RED,p);txt(ctx,'الهدف نفسه يشع، والقمر يستقبل فقط',W*.3,30,PU,13);ctx.globalAlpha=.3+.3*Math.sin(t*4);circ(ctx,gx,gy-4,26,'rgba(255,80,80,.5)');ctx.globalAlpha=1}})};

/* calculators */
function calcUI(box,html){box.innerHTML='<div class="calc">'+html+'<div class="steps"></div></div>';return box.querySelector('.calc')}
const UN={Hz:1,kHz:1e3,MHz:1e6};
const nf=x=>{const e=Math.floor(Math.log10(Math.abs(x)));return (e>=-2&&e<=4)?String(+x.toPrecision(4)):sup(fmt(x))};
const M=x=>'<span class="m" dir="ltr">'+x+'</span>';
const row=(lab,f,res)=>'<div'+(res?' class="res"':'')+'>'+lab+' '+M(f)+'</div>';
S.calc_lambda=function(box){const c=calcUI(box,'<label>التردد <input type="number" inputmode="decimal" value="540" step="any"></label> <select><option>Hz</option><option selected>kHz</option><option>MHz</option></select>');
  const i=c.querySelector('input'),s=c.querySelector('select'),o=c.querySelector('.steps');
  const go=()=>{const f=+i.value*UN[s.value];if(!(f>0)){o.textContent='أدخل تردداً موجباً';return}const l=3e8/f;
    o.innerHTML=row('١) التحويل:','f = '+i.value+' '+s.value+' = '+nf(f)+' Hz')+row('٢) القانون:','λ = c / f')+row('٣) التعويض:','λ = 3×10⁸ ÷ '+nf(f))+row('الناتج:','λ = '+nf(l)+' m'+(l>=1000?' = '+nf(l/1000)+' km':''),1)};
  i.oninput=s.onchange=go;go()};
const LU={μH:1e-6,mH:1e-3,H:1},CU={pF:1e-12,nF:1e-9,μF:1e-6};
S.calc_res=function(box){const c=calcUI(box,'<label>المحاثة L <input type="number" inputmode="decimal" value="6.4" step="any"></label> <select class="l"><option selected>μH</option><option>mH</option><option>H</option></select><br><label>السعة C <input type="number" inputmode="decimal" value="1.9" step="any"></label> <select class="c"><option selected>pF</option><option>nF</option><option>μF</option></select>');
  const [a,b]=c.querySelectorAll('input'),sl=c.querySelector('.l'),sc=c.querySelector('.c'),o=c.querySelector('.steps');
  const go=()=>{const L=+a.value*LU[sl.value],C=+b.value*CU[sc.value];if(!(L>0&&C>0)){o.textContent='أدخل قيماً موجبة';return}const LC=L*C,r=Math.sqrt(LC),fr=1/(2*Math.PI*r);
    o.innerHTML=row('١) التحويل:','L = '+nf(L)+' H ، C = '+nf(C)+' F')+row('٢) الضرب ثم الجذر:','LC = '+nf(LC)+' ، √LC = '+nf(r))+row('٣) التعويض:','fr = 1 / (2 × 3.14 × '+nf(r)+')')+row('الناتج:','fr ≈ '+nf(fr)+' Hz',1)+row('٤) الطول الموجي:','λ = c / fr = 3×10⁸ ÷ '+nf(fr))+row('الناتج:','λ ≈ '+nf(3e8/fr)+' m',1)};
  a.oninput=b.oninput=sl.onchange=sc.onchange=go;go()};
S.calc_ant=function(box){const c=calcUI(box,'<label>التردد <input type="number" inputmode="decimal" value="200" step="any"></label> <select><option>Hz</option><option>kHz</option><option selected>MHz</option></select><canvas style="width:100%;height:110px;display:block;margin-top:8px"></canvas>');
  const i=c.querySelector('input'),s=c.querySelector('select'),o=c.querySelector('.steps'),cv=c.querySelector('canvas'),ctx=cv.getContext('2d');
  const nice=m=>m>=1000?nf(m/1000)+' km':m>=1?nf(m)+' m':nf(m*100)+' cm';
  const go=()=>{const f=+i.value*UN[s.value];if(!(f>0)){o.textContent='أدخل تردداً موجباً';return}const lam=3e8/f;
    o.innerHTML=row('١) الطول الموجي:','λ = c / f = 3×10⁸ ÷ '+nf(f)+' = '+nice(lam))+row('نصف الموجة (غير مؤرض):','ℓ = λ/2 = '+nice(lam/2),1)+row('ربع الموجة (مؤرض):','ℓ = λ/4 = '+nice(lam/4),1)+'<div>'+(lam/2>50?'⚠️ طول لا يمكن استعماله عملياً، فنلجأ إلى التضمين.':'✓ طول مناسب عملياً.')+'</div>';
    const r=window.devicePixelRatio||1,W=cv.clientWidth,H=110;cv.width=W*r;cv.height=H*r;ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,W,H);
    const hum=1.7,mx=Math.max(hum,lam/2),sc=(H-25)/mx;ctx.fillStyle=PU;const ah=Math.max(1,lam/2*sc);ctx.fillRect(W*.65,H-12-ah,8,ah);
    txt(ctx,'🧍',W*.35,H-12,'#000',Math.max(6,hum*sc));txt(ctx,'إنسان 1.7 m',W*.35,H-1,'#555',10);txt(ctx,'الهوائي (نصف موجة)',W*.65,H-1,PU,10)};
  i.oninput=s.onchange=go;go()};
})();
