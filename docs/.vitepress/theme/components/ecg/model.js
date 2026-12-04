// 12 導程心電圖：心臟電向量模型與心電圖紙繪製（Ch.22 互動元件共用）
const gs=(t,c,s)=>Math.exp(-(((t-c)/s)**2)/2);
/* heart vector model: x = patient left, y = inferior, z = anterior (mV) */
const COMP=[{c:90,s:22,v:[.09,.156,.036]},{c:215,s:8,v:[-.15,.025,.2]},{c:240,s:10,v:[.84,.77,-.36]},{c:265,s:9,v:[-.105,-.21,-.14]},{c:430,s:40,v:[.21,.21,.12],f:1}];
const MAIN=COMP[2].v;
function vecAt(l,rr){const f=Math.sqrt(rr/800);const o=[0,0,0];for(const k of COMP){const c=k.f?285+(k.c-285)*f:k.c,s=k.f?k.s*f:k.s,w=gs(l,c,s);o[0]+=k.v[0]*w;o[1]+=k.v[1]*w;o[2]+=k.v[2]*w}return o}
function beat(t,rr){const l=((t%rr)+rr)%rr,a=vecAt(l,rr),b=vecAt(l+rr,rr);return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
const rad=a=>a*Math.PI/180;
const TER={inf:['下壁','多為右冠狀動脈 RCA'],lat:['側壁','多為左迴旋支 LCx'],sep:['中隔','左前降支 LAD'],ant:['前壁','左前降支 LAD'],avr:['特殊','看心腔內部']};
const LEADS=[
 ['I',0,'f','lat','LA − RA','從左側看心臟'],['II',60,'f','inf','LL − RA','從左下方看，最常用來看節律'],['III',120,'f','inf','LL − LA','從右下方看'],
 ['aVR',-150,'f','avr','右肩電極','從右上方看，正常時波形全部向下'],['aVL',-30,'f','lat','左肩電極','從左上方看'],['aVF',90,'f','inf','左腳電極','從正下方看'],
 ['V1',115,'h','sep','胸骨右緣第 4 肋間','從右前方看'],['V2',95,'h','sep','胸骨左緣第 4 肋間','從正前方看'],['V3',75,'h','ant','V2 與 V4 的中間','從左前方看'],
 ['V4',60,'h','ant','左鎖骨中線第 5 肋間','從左前方看心尖'],['V5',30,'h','lat','左前腋線，與 V4 同高','從左側看'],['V6',0,'h','lat','左腋中線，與 V4 同高','從正左側看']
].map(([n,a,p,t,pos,see])=>({n,a,p,t,pos,see,d:p==='f'?[Math.cos(rad(a)),Math.sin(rad(a)),0]:[1.6*Math.cos(rad(a)),0,1.6*Math.sin(rad(a))]}));
const L=Object.fromEntries(LEADS.map(l=>[l.n,l]));
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const lv=(n,t,rr)=>dot(L[n].d,beat(t,rr));
function bounds(rr){const f=Math.sqrt(rr/800);return{P:[40,140],PR:[40,200],QRS:[200,285],ST:[285,285+75*f],T:[285+75*f,285+255*f],QT:[200,285+255*f],RR:[240,240+rr]}}
function range(n,rr,step){let mn=0,mx=0;for(let t=0;t<rr;t+=4){const v=lv(n,t,rr);if(v<mn)mn=v;if(v>mx)mx=v}return[Math.floor((mn-.1)/step)*step,Math.ceil((mx+.1)/step)*step]}

/* draw ECG paper at true proportions: square boxes, height follows width */
function paper(svg,o){
  const W=svg.parentNode.clientWidth;if(!W)return null;
  const gain=o.gain||10,p=W/((o.t1-o.t0)*.025),H=Math.round((o.mv1-o.mv0)*gain*p);
  const X=t=>(t-o.t0)*.025*p,Y=v=>(o.mv1-v)*gain*p;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';const x0=X(0),y0=Y(0);
  for(let k=Math.ceil(-x0/p);x0+k*p<=W;k++){const x=x0+k*p,ma=k%5===0;if(ma||p>=5)s+=`<line class="${ma?'ma':'mi'}" x1="${x}" y1="0" x2="${x}" y2="${H}"/>`}
  for(let k=Math.ceil(-y0/p);y0+k*p<=H;k++){const y=y0+k*p,ma=k%5===0;if(ma||p>=5)s+=`<line class="${ma?'ma':'mi'}" x1="0" y1="${y}" x2="${W}" y2="${y}"/>`}
  const F=o.fn||(t=>lv(o.lead,t,o.rr));
  const pts=(a,b,fn=F)=>{let d='';for(let x=Math.max(0,X(a));x<=Math.min(W,X(b));x+=1){const t=o.t0+x/(.025*p);d+=(d?'L':'M')+x.toFixed(1)+','+Y(fn(t)).toFixed(1)}return d};
  for(const [a,b] of o.hl||[])for(let k=Math.floor(o.t0/o.rr)-1;k*o.rr<o.t1;k++)s+=`<rect class="hb" x="${X(k*o.rr+a)}" y="0" width="${X(k*o.rr+b)-X(k*o.rr+a)}" height="${H}"/>`;
  let ts=o.t0;
  if(o.cal){/* 校準方波：1 mV 高（半增益時只有一半），真實報告每格開頭都有 */
    const cw=Math.min(200,(o.t1-o.t0)*.12),a=o.t0+30,b=a+cw;ts=b+30;
    s+=`<path class="cal" d="M${X(o.t0)},${Y(0)}H${X(a)}V${Y(1)}H${X(b)}V${Y(0)}H${X(ts)}"/>`;}
  if(o.ghost)s+=`<path class="gh" d="${pts(ts,o.t1,o.ghost)}"/>`;
  s+=`<path class="tr${o.trc?' '+o.trc:''}" d="${pts(ts,o.t1)}"/>`;
  for(const [a,b] of o.hl||[])for(let k=Math.floor(o.t0/o.rr)-1;k*o.rr<o.t1;k++){const d=pts(k*o.rr+a,k*o.rr+b);if(d)s+=`<path class="hl" d="${d}"/>`}
  const g={X,Y,W,H,p};if(o.extra)s+=o.extra(g);
  svg.innerHTML=s;return g;
}
function watchWidth(el,fn){let w=0;const ro=new ResizeObserver(()=>{const nw=el.clientWidth;if(nw!==w){w=nw;fn()}});ro.observe(el);return ro}


const COL={inf:'var(--inf)',lat:'var(--lat)',sep:'var(--sep)',ant:'var(--ant)',avr:'var(--avr)'};
const PV=COMP[0].v,QV=COMP[1].v,RV=COMP[2].v,SV=COMP[3].v,TV=COMP[4].v;
const WR=[-.6,.9,.7],WT=[.2,-.28,-.2];
const sig=x=>1/(1+Math.exp(-x));
function sinus(rr,t1){const q=[];for(let t=200-rr;t<t1+rr;t+=rr)q.push(t);return{p:q.map(t=>t-110),q}}
function maker(lead,ev,o={}){
  const d=L[lead].d,pv=dot(d,PV)*(o.pk??1),qv=dot(d,QV),rv=dot(d,RV),sv=dot(d,SV),tv=dot(d,TV)*(o.tk??1),ts=40*(o.ts??1);
  const wr=dot(d,WR),ws=dot(d,[.24,.36,.28])*-1,wt=dot(d,WT),st=(o.st||{})[lead]||0;
  return t=>{let v=0;
    for(const p of ev.p){if(Math.abs(t-p)<120)v+=pv*gs(t,p,22)}
    for(const q of ev.q){const x=t-q;if(x<-80||x>700)continue;
      if(o.wide){v+=wr*gs(x,70,28)+ws*gs(x,140,30)+wt*gs(x,330,55)}
      else{v+=qv*gs(x,15,8)+rv*gs(x,40,10)+sv*gs(x,65,9)+tv*gs(x,230,ts);if(st)v+=st*sig((x-82)/5)*sig((330-x)/28)}}
    if(o.noise)v+=o.noise(t);return v}}
const AFRR=[620,470,760,540,900,450,700,520,830,600,480,740];
function afib(t1){const q=[];let t=150;let i=0;while(t<t1+900){q.push(t);t+=AFRR[i++%AFRR.length]}return{p:[],q}}
const vf=t=>.55*Math.sin(2*Math.PI*t/190+.6*Math.sin(t/650))*(.55+.45*Math.sin(t/820))+.22*Math.sin(2*Math.PI*t/133+1.3)+.12*Math.sin(2*Math.PI*t/97);
const STI={II:.22,III:.3,aVF:.26,aVL:-.16,I:-.06},STA={V1:.18,V2:.34,V3:.36,V4:.26,V5:.1,II:-.06,III:-.08,aVF:-.07};
const STL={I:.24,aVL:.28,V5:.24,V6:.22,II:-.08,III:-.18,aVF:-.13};
/* 解剖區域篩選：其餘導程變淡 */
const REGIONS=[['all','全部'],['inf','下壁'],['sep','中隔'],['ant','前壁'],['lat','側壁'],['avr','aVR']];
const stClass=v=>v>=.1?'up':v<=-.05?'dn':'';
const boxes=v=>(Math.round(Math.abs(v)*20)/2).toString();

export {STL,REGIONS,stClass,boxes,gs,COMP,MAIN,vecAt,beat,rad,TER,LEADS,L,dot,lv,bounds,range,paper,watchWidth,COL,PV,QV,RV,SV,TV,WR,WT,sig,sinus,maker,AFRR,afib,vf,STI,STA};
