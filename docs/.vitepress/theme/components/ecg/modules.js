// 四個互動區的行為：每個 init 函式回傳清除函式，元件卸載時呼叫
import {STL,REGIONS,stClass,boxes,gs,COMP,MAIN,vecAt,beat,rad,TER,LEADS,L,dot,lv,bounds,range,paper,watchWidth,COL,PV,QV,RV,SV,TV,WR,WT,sig,sinus,maker,AFRR,afib,vf,STI,STA} from './model.js';

export function initConduction(root){
const $=s=>root.querySelector(s);
const ros=[];const watch=(el,fn)=>ros.push(watchWidth(el,fn));let dead=false;
/* ── Module 1 ── */
const STEPS=[
 {k:'sa',n:'竇房結放電',w:'看不到',r:[0,40],d:'竇房結自動產生電訊號，正常每分鐘 60–100 次。它太小了，皮膚上的電極量不到，所以這一刻的線還是平的。'},
 {k:'atria',n:'心房去極化',w:'P 波',r:[40,140],d:'電訊號擴散到左右心房，心房收縮把血推進心室。心房肌肉薄，所以 P 波又小又圓。'},
 {k:'av',n:'房室結延遲',w:'PR 段',r:[140,200],d:'電被纖維環擋住，只能慢慢通過房室結。這段延遲讓心室有時間裝滿血。電量太小，線回到平的。'},
 {k:'vent',n:'心室去極化',w:'QRS 波',r:[200,285],d:'電沿著希氏束、束支、浦金氏纖維高速傳遍心室，心室收縮把血打出去。心室肌肉最厚，所以波最高最尖。心房的恢復也在這時發生，被 QRS 蓋掉了。'},
 {k:'plateau',n:'心室維持收縮',w:'ST 段',r:[285,360],d:'整個心室都處在興奮狀態，各處沒有電位差，所以線是平的。心肌缺血或梗塞時，這段會抬高或下降。'},
 {k:'repol',n:'心室復極化',w:'T 波',r:[360,540],d:'心室肌肉恢復電位，準備下一次跳動。T 波通常和 QRS 主波同方向。'},
 {k:'rest',n:'心臟休息',w:'平線',r:[540,800],d:'心臟放鬆、血液回流，等竇房結下一次放電。這段的長短決定心跳快慢：心跳越快，這段越短。'}
];
let ph=0,cur=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,g1=null,last=0;
$('#steps').innerHTML=STEPS.map((s,i)=>`<button class="step" data-i="${i}" aria-pressed="false"><span class="n">${i+1}</span><span>${s.n}</span><span class="w">${s.w}</span></button>`).join('');
function draw1(){g1=paper($('#p1'),{lead:'II',rr:800,t0:-200,t1:1600,mv0:-.5,mv1:1.5,hl:STEPS[cur].k==='rest'?[]:[STEPS[cur].r],extra:g=>`<line class="mk" id="mk" x1="${g.X(ph)}" x2="${g.X(ph)}" y1="0" y2="${g.H}"/>`})}
function setStep(i){cur=i;$('#heart').dataset.s=STEPS[i].k;for(const b of root.querySelectorAll('.step'))b.setAttribute('aria-pressed',b.dataset.i==i);$('#d1').innerHTML=`<h3>${STEPS[i].n}｜${STEPS[i].w}</h3><p>${STEPS[i].d}</p>`;draw1()}
function tick(now){if(playing){ph=(ph+(now-(last||now))/5)%800;const i=STEPS.findIndex(s=>ph>=s.r[0]&&ph<s.r[1]);if(i!==cur&&i>=0)setStep(i);const m=$('#mk');if(m&&g1){const x=g1.X(ph);m.setAttribute('x1',x);m.setAttribute('x2',x)}}last=now;if(!dead)requestAnimationFrame(tick)}
function setPlay(v){playing=v;$('#play').textContent=v?'暫停動畫':'播放動畫';$('#play').className=v?'btn':'btn ghost'}
$('#steps').addEventListener('click',e=>{const b=e.target.closest('.step');if(!b)return;const i=+b.dataset.i;setPlay(false);ph=(STEPS[i].r[0]+STEPS[i].r[1])/2;setStep(i)});
$('#play').addEventListener('click',()=>setPlay(!playing));
setPlay(playing);setStep(0);watch($('#w1'),draw1);requestAnimationFrame(tick);


return()=>{dead=true;ros.forEach(r=>r.disconnect())};
}
export function initWaveform(root){
const $=s=>root.querySelector(s);
const ros=[];const watch=(el,fn)=>ros.push(watchWidth(el,fn));let dead=false;
/* ── Module 2 ── */
const SEGS=[
 {k:'P',n:'P 波',mean:'心房去極化',norm:'< 120 毫秒（< 3 小格），高度 < 2.5 mm',tip:'P 波消失、基線變成不規則的小抖動，要想到心房顫動。'},
 {k:'PR',n:'PR 間期',mean:'從心房開始興奮到心室開始興奮，主要是房室結延遲',norm:'120–200 毫秒（3–5 小格）',tip:'超過 200 毫秒（5 小格）是一度房室傳導阻滯。'},
 {k:'QRS',n:'QRS 波',mean:'心室去極化',norm:'< 120 毫秒（< 3 小格）',tip:'QRS 變寬，表示電沒走高速公路，例如束支傳導阻滯或心室起源的節律。'},
 {k:'ST',n:'ST 段',mean:'心室全部處在興奮狀態',norm:'和基線同高（等電位）',tip:'相鄰兩個導程抬高 ≥ 1 mm（V2–V3 標準更高），要懷疑急性心肌梗塞 STEMI。'},
 {k:'T',n:'T 波',mean:'心室復極化',norm:'方向通常和 QRS 主波相同',tip:'又高又尖可能是高血鉀；倒置可能是心肌缺血。'},
 {k:'QT',n:'QT 間期',mean:'心室從興奮到完全恢復的總時間',norm:'校正後 QTc 男性 < 450、女性 < 470 毫秒',tip:'QT 會隨心跳變快而縮短，所以要用心跳校正。太長容易引發致命心律不整。'},
 {k:'RR',n:'R–R 間隔',mean:'兩次心跳之間的時間，用來算心跳',norm:'60–100 次/分 = 3–5 大格',tip:'300 ÷ 大格數 = 心跳；要更準就用 1500 ÷ 小格數。'}
];
let seg='PR',rr=800;
$('#segs').innerHTML=SEGS.map(s=>`<button class="chip" data-k="${s.k}" aria-pressed="false">${s.n}</button>`).join('');
function draw2(){
  const b=bounds(rr),[a,c]=b[seg],t1=Math.ceil((rr+650)/200)*200,ms=Math.round(c-a);
  paper($('#p2'),{lead:'II',rr,t0:-200,t1,mv0:-.5,mv1:1.5,hl:seg==='RR'?[]:[[a,c]],extra:g=>{
    const y=g.Y(1.32),x1=g.X(a),x2=g.X(c),lbl=`${ms} 毫秒 · ${(ms/40).toFixed(1).replace('.0','')} 小格`;
    const tx=Math.min(Math.max((x1+x2)/2,70),g.W-70);
    return `<path class="br" d="M${x1},${y+8}V${y}H${x2}V${y+8}"/><text class="bt" x="${tx}" y="${y-8}" text-anchor="middle">${lbl}</text>`}});
}
function info2(){
  const b=bounds(rr),S=SEGS.find(s=>s.k===seg),[a,c]=b[seg],ms=Math.round(c-a),hr=Math.round(60000/rr);
  const qt=b.QT[1]-b.QT[0],qtc=Math.round(qt/Math.sqrt(rr/1000)),big=(rr/200);
  $('#f2').innerHTML=[
    ['這個例子量到',`${ms}<small> 毫秒</small>`],['換算格數',`${(ms/40).toFixed(1).replace('.0','')}<small> 小格</small>`],
    ['心跳',`${hr}<small> 次/分</small>`],['R–R 間隔',`${big.toFixed(1).replace('.0','')}<small> 大格</small>`],
    ['QTc（Bazett）',`${qtc}<small> 毫秒</small>`]
  ].map(([k,v])=>`<div class="fact"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  const rate=hr<60?'心跳低於 60，稱為心搏過緩。':hr>100?'心跳超過 100，稱為心搏過速。':'心跳在正常範圍。';
  $('#d2').innerHTML=`<h3>${S.n}｜${S.mean}</h3><p><b>正常值：</b>${S.norm}</p><p style="margin-top:6px">${S.tip}</p><p class="cap">${seg==='RR'?`300 ÷ ${big.toFixed(1).replace('.0','')} 大格 ≈ ${Math.round(300/big)} 次/分。${rate}`:rate}</p>`;
  $('#hrv').textContent=`${hr} 次/分`;
  for(const ch of root.querySelectorAll('#segs .chip'))ch.setAttribute('aria-pressed',ch.dataset.k===seg);
}
$('#segs').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;seg=b.dataset.k;info2();draw2()});
$('#hr').addEventListener('input',e=>{rr=60000/+e.target.value;info2();draw2()});
info2();watch($('#w2'),draw2);


return()=>{dead=true;ros.forEach(r=>r.disconnect())};
}
export function initLeads(root){
const $=s=>root.querySelector(s);
const ros=[];const watch=(el,fn)=>ros.push(watchWidth(el,fn));let dead=false;
/* ── Module 3 ── */
let sel='II';
const EL=[['RA',78,110,'aVR'],['LA',222,110,'aVL'],['LL',214,338,'aVF'],['RL',86,338,null],['V1',132,184,'V1'],['V2',160,184,'V2'],['V3',174,209,'V3'],['V4',184,234,'V4'],['V5',212,238,'V5'],['V6',240,242,'V6']];
const LIMBUSE={I:['RA','LA'],II:['RA','LL'],III:['LA','LL'],aVR:['RA'],aVL:['LA'],aVF:['LL']};
$('#torso').innerHTML=`<circle class="body" cx="150" cy="36" r="24"/><path class="body" d="M100,70 C80,74 50,84 40,110 C34,150 40,200 50,240 C56,290 60,330 66,372 L234,372 C240,330 244,290 250,240 C260,200 266,150 260,110 C250,84 220,74 200,70 C188,80 112,80 100,70Z"/><path class="hrt" d="M150,190 C140,175 120,185 128,210 C136,235 175,262 200,262 C222,250 232,222 220,205 C210,190 190,192 180,200 C172,188 160,184 150,190Z"/>`+
 EL.map(([n,x,y,l])=>`<g class="el${l?'':' gnd'}" data-l="${l||''}" data-n="${n}" ${l?'tabindex="0" role="button" aria-label="'+n+' 電極"':''}><circle cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y}">${n}</text></g>`).join('')+
 `<text x="86" y="364" style="font-size:12px;fill:var(--mute);text-anchor:middle">接地</text>`;
$('#g12').innerHTML=['I','aVR','V1','V4','II','aVL','V2','V5','III','aVF','V3','V6'].map(n=>`<button class="cell" data-l="${n}" aria-pressed="false" style="--c:${COL[L[n].t]}" aria-label="導程 ${n}"><svg class="paper"></svg><span>${n}</span></button>`).join('');
$('#leg').innerHTML=Object.entries(TER).map(([k,[a,b]])=>`<span><i style="background:${COL[k]}"></i>${a}：${LEADS.filter(l=>l.t===k).map(l=>l.n).join('、')}（${b}）</span>`).join('');
let reg3='all';
$('#reg3').innerHTML=REGIONS.map(([k,n])=>`<button class="chip" data-r="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('');
function dim3(){for(const c of root.querySelectorAll('#g12 .cell'))c.classList.toggle('dim',reg3!=='all'&&L[c.dataset.l].t!==reg3);for(const b of root.querySelectorAll('#reg3 .chip'))b.setAttribute('aria-pressed',b.dataset.r===reg3)}
$('#reg3').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){reg3=b.dataset.r;dim3()}});
function drawMinis(){let mn=0,mx=0;for(const l of LEADS){const[a,b]=range(l.n,800,.5);mn=Math.min(mn,a);mx=Math.max(mx,b)}
  for(const c of root.querySelectorAll('.cell'))paper(c.firstElementChild,{lead:c.dataset.l,rr:800,t0:-240,t1:760,mv0:mn,mv1:mx,gain:5,hl:[],cal:1});dim3()}
function drawBig(){const[a,b]=range(sel,800,.5);paper($('#p3'),{lead:sel,rr:800,t0:-400,t1:1600,mv0:Math.min(a,-.5),mv1:Math.max(b,1),hl:[[200,285]],cal:1})}
function drawView(){
  const s=$('#view'),W=s.clientWidth,H=s.clientHeight,cx=W/2,cy=H/2,R=Math.min(W,H)/2-34,l=L[sel];let o='';
  const P=(ang,r,fr)=>fr?[cx+r*Math.cos(rad(ang)),cy+r*Math.sin(rad(ang))]:[cx+r*Math.cos(rad(ang)),cy-r*Math.sin(rad(ang))];
  const fr=l.p==='f';
  if(fr){o+=`<circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/>`}else{o+=`<circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/><text x="12" y="14" style="text-anchor:start">上方是前胸</text><text x="${cx}" y="${cy+R+16}">背</text>`}
  for(const m of LEADS.filter(m=>m.p===l.p)){const[x,y]=P(m.a,R,fr),[nx,ny]=P(m.a+180,R*.6,fr),on=m.n===sel;
    o+=`<line class="neg" x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"/><line class="${on?'on':'ax'}" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
    const[tx,ty]=P(m.a,R+18,fr);o+=`<text class="${on?'on':''}" x="${tx}" y="${ty}">${m.n}</text>`}
  const vx=MAIN[0],vy=fr?MAIN[1]:-MAIN[2],len=Math.hypot(vx,vy),ex=cx+vx/len*R*.72,ey=cy+vy/len*R*.72,ang=Math.atan2(ey-cy,ex-cx);
  o+=`<line class="vc" x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}"/><path fill="var(--zap)" d="M${ex+9*Math.cos(ang)},${ey+9*Math.sin(ang)} L${ex+8*Math.cos(ang+2.5)},${ey+8*Math.sin(ang+2.5)} L${ex+8*Math.cos(ang-2.5)},${ey+8*Math.sin(ang-2.5)}Z"/>`;
  s.innerHTML=o;
  $('#vcap').textContent=fr?'額狀面（從正面看）。紅色箭頭是心室電流的主要方向，藍線是目前導程的觀察方向。':'水平面（從腳往頭看，左邊是病人的右邊）。紅色箭頭是心室電流的主要方向，藍線是目前導程的觀察方向。';
}
function select(n){sel=n;const l=L[n],[t1,t2]=TER[l.t];
  $('#ln').textContent=n;$('#lt').textContent=`${t1}`;$('#lt').style.background=COL[l.t];
  $('#lf').textContent=l.p==='f'?`${l.pos}｜${l.see}`:`貼在${l.pos}｜${l.see}`;
  const cos=dot(l.d,MAIN)/Math.hypot(...MAIN)/Math.hypot(...l.d),deg=Math.round(Math.acos(cos)*180/Math.PI);
  const verdict=deg<70?'小於 90°，電流朝這台相機跑來，所以 QRS 大尖峰向上。':deg>110?'大於 90°，電流離這台相機遠去，所以 QRS 大尖峰向下。':'接近 90°，電流從這台相機面前橫著經過，所以 QRS 一半向上、一半向下。';
  $('#why').innerHTML=`<span style="color:var(--zap);font-weight:600">紅色箭頭</span>（心室電流）和<span style="color:var(--brand);font-weight:600">藍線</span>（${n} 導程的視線）的夾角約 <b class="mono">${deg}°</b>。${verdict}${l.t==='avr'?'':` 這個導程看的是${t1}（${t2}）。`}`;
  for(const c of root.querySelectorAll('.cell'))c.setAttribute('aria-pressed',c.dataset.l===n);
  const use=LIMBUSE[n]||[n];for(const g of root.querySelectorAll('.torso .el'))g.classList.toggle('on',use.includes(g.dataset.n));
  drawBig();drawView();
}
$('#g12').addEventListener('click',e=>{const c=e.target.closest('.cell');if(c)select(c.dataset.l)});
$('#torso').addEventListener('click',e=>{const g=e.target.closest('.el');if(g&&g.dataset.l)select(g.dataset.l)});
$('#torso').addEventListener('keydown',e=>{const g=e.target.closest('.el');if(g&&g.dataset.l&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(g.dataset.l)}});
select('II');watch($('#w3'),drawBig);watch($('#g12'),drawMinis);const roV=new ResizeObserver(drawView);roV.observe($('#view'));ros.push(roV);

return()=>{dead=true;ros.forEach(r=>r.disconnect())};
}
export function initAbnormal(root){
const $=s=>root.querySelector(s);
const ros=[];const watch=(el,fn)=>ros.push(watchWidth(el,fn));let dead=false;
/* ── Module 4 ── */
const PATS=[
 {k:'nsr',ab:'NSR',en:'Normal Sinus Rhythm',one:'竇房結正常指揮，每個 P 波後面接一個窄 QRS，間隔整齊。',n:'正常竇性節律',kind:'strip',ev:t1=>sinus(800,t1),o:{},five:['約 75 次/分','規則','有，每個 P 後都有 QRS','窄','正常'],
  what:'所有判讀的起點：竇房結發號施令，每個 P 波後面接一個窄 QRS，間隔整齊，心跳 60–100。',why:'先把正常的樣子記熟，其他異常都是「哪裡跟它不一樣」。',act:'無需處置。'},
 {k:'af',ab:'AFib',en:'Atrial Fibrillation',one:'沒有 P 波，心跳完全不規則。',n:'心房顫動',kind:'strip',ev:afib,o:{noise:t=>.045*(Math.sin(2*Math.PI*t/151)+.7*Math.sin(2*Math.PI*t/109+1)+.5*Math.sin(2*Math.PI*t/173+2))},five:['不一定，常 100 以上','完全不規則','沒有，基線細碎抖動','窄','—'],
  what:'找不到 P 波，基線是細碎的抖動；R–R 間隔長短完全沒有規律。',why:'心房裡很多地方同時亂放電（每分鐘 350 次以上），心房只會顫抖、不會收縮。房室結隨機放一部分訊號下去，所以心室跳得忽快忽慢。',act:'評估是否穩定（血壓、意識、胸痛）。心房血流停滯容易形成血栓，是中風的重要原因。不穩定時需要高級救護處理。'},
 {k:'vt',ab:'VT',en:'Ventricular Tachycardia',one:'又快又寬的 QRS，排得很整齊。',n:'心室頻脈',kind:'strip',ev:t1=>{const q=[];for(let t=100;t<t1+400;t+=330)q.push(t);return{p:[],q}},o:{wide:1},five:['約 180 次/分','規則','看不到','寬（> 3 小格）','—'],
  what:'一連串又寬又大的 QRS，排得整整齊齊，速度很快，看不到 P 波。',why:'心室自己的某一點搶走指揮權，電不經過高速公路，而是在心室肌肉裡慢慢擴散，所以 QRS 變寬。心跳太快，心室來不及裝血，輸出量大減。',act:'先摸脈搏。沒有脈搏就是心跳停止：立即 CPR 並用 AED，這是 AED 會建議電擊的節律。有脈搏但不穩定，同樣是緊急狀況。'},
 {k:'vf',ab:'VF',en:'Ventricular Fibrillation',one:'找不到 QRS，只有亂波，等於心跳停止。',n:'心室顫動',kind:'strip',fn:()=>vf,five:['無法計算','完全混亂','沒有','沒有 QRS','—'],
  what:'找不到任何 P 波或 QRS，只有大小、形狀都不規則的亂波。',why:'整個心室的細胞各自亂放電，心肌只是在抖動，完全沒有把血打出去。',act:'這就是心跳停止。立即 CPR，AED 到場馬上電擊；每延遲一分鐘，存活率都在下降。'},
 {k:'chb',ab:'3° AVB',en:'Third-degree AV Block，又稱 CHB（Complete Heart Block）',one:'P 波和 QRS 各跳各的，彼此沒有關係。',n:'三度房室阻滯',kind:'strip',ev:t1=>{const p=[],q=[];for(let t=80;t<t1+700;t+=700)p.push(t);for(let t=420;t<t1+1500;t+=1450)q.push(t);return{p,q}},o:{},five:['心房約 86、心室約 41','兩者各自規則','有，但和 QRS 無關','窄（本例）','—'],
  what:'P 波規律地出現，QRS 也規律地出現，但兩者完全對不上：有的 P 落在 QRS 裡、有的後面什麼都沒接。',why:'房室結完全斷線，心房的訊號傳不下去。心室只好靠下方的備用節律點自己跳，所以又慢又和 P 波無關。',act:'心跳過慢可能導致昏厥、休克。需要持續監測並盡快送醫，可能需要體外節律器。'},
 {k:'inf',ab:'Inferior STEMI',en:'ST-Elevation Myocardial Infarction，ST 段抬高型心肌梗塞',one:'II、III、aVF 的 ST 段抬高，心臟下壁正在梗塞。',n:'下壁 STEMI',kind:'12',o:{st:STI},hot:['II','III','aVF'],rec:['aVL','I'],five:['約 75 次/分','規則','有','窄','II、III、aVF 抬高'],
  what:'II、III、aVF 三個看下壁的導程，ST 段都往上抬，和 T 波連成一個弧形。aVL 反而往下壓（對側變化）。',why:'STEMI 代表一條冠狀動脈完全塞住、心肌正在壞死。供應心臟下壁的血管（多為右冠狀動脈 RCA）塞住，那面牆的心肌受損，電位在 ST 段就不再回到基線。從對面看的 aVL，就看到反方向的變化。',act:'盡早傳送 12 導程心電圖並送往能做心導管的醫院。下壁梗塞可能合併右心室梗塞，血壓偏低時要特別小心硝化甘油。'},
 {k:'ant',ab:'Anterior STEMI',en:'ST-Elevation Myocardial Infarction，ST 段抬高型心肌梗塞',one:'V1–V4 的 ST 段抬高，心臟前壁正在梗塞。',n:'前壁 STEMI',kind:'12',o:{st:STA},hot:['V1','V2','V3','V4'],rec:['II','III','aVF'],five:['約 75 次/分','規則','有','窄','V1–V4 抬高'],
  what:'V1 到 V4 的 ST 段明顯抬高，V2、V3 最明顯。',why:'左前降支 LAD 塞住。它供應心臟前壁和中隔，範圍最大，所以前壁梗塞特別容易引發休克和致命心律不整。',act:'和所有 STEMI 一樣：時間就是心肌。盡早通報、傳送心電圖、送往能做心導管的醫院，並準備好 AED。'},
 {k:'lat',ab:'Lateral STEMI',en:'ST-Elevation Myocardial Infarction，ST 段抬高型心肌梗塞',one:'I、aVL、V5、V6 的 ST 段抬高，心臟側壁正在梗塞。',n:'側壁 STEMI',kind:'12',o:{st:STL},hot:['I','aVL','V5','V6'],rec:['III','aVF','II'],five:['約 75 次/分','規則','有','窄','I、aVL、V5、V6 抬高'],
  what:'看側壁的 I、aVL（高側壁）和 V5、V6（低側壁）ST 段抬高；看下壁的 III、aVF 反而往下壓（對側變化）。',why:'多為左迴旋支 LCx 阻塞，高側壁也可能來自左前降支的分支。受損心肌產生的損傷電流朝左上方與左側衝出，正對側壁的導程就看到 ST 抬高。',act:'側壁判讀很依賴 V5、V6 的位置：左前腋線、左腋中線，和 V4 同高，女性貼在乳房下緣。其餘同所有 STEMI：盡早傳送心電圖、送往能做心導管的醫院。'},
 {k:'hk',ab:'Hyper-K',en:'Hyperkalemia，血中鉀離子 K⁺ 過高',one:'T 波又高又尖。',n:'高血鉀',kind:'12',o:{tk:2.6,ts:.55,pk:.6},hot:['II','V2','V3','V4'],rec:[],five:['約 75 次/分','規則','變小','早期仍窄','T 波高尖'],
  what:'T 波變得又高又尖、左右對稱、底部窄，胸前導程最明顯；P 波變小。',why:'血中鉀離子太高，讓細胞的「充電」（復極化）變快變急，T 波就被拉成尖帳篷狀。再嚴重下去 QRS 會變寬，最後可能變成心室顫動。',act:'常見於腎衰竭，以及肢體長時間受壓後解除的擠壓症候群。看到高尖 T 波要提高警覺、持續監測並盡快送醫。'}
];
let pat='nsr',prevK='';
$('#pats').innerHTML=PATS.map(x=>`<button class="chip" data-k="${x.k}" aria-pressed="false">${x.n}${x.ab.includes('STEMI')?'':` <span class="mono" style="font-size:13px">${x.ab}</span>`}</button>`).join('');
const ORDER=['I','aVR','V1','V4','II','aVL','V2','V5','III','aVF','V3','V6'];
$('#g4').innerHTML=ORDER.map(n=>`<button class="cell" data-l="${n}" style="--c:${COL[L[n].t]}" aria-pressed="false" aria-label="放大導程 ${n}"><svg class="paper"></svg><span>${n}</span><b class="bd"></b></button>`).join('');
let reg4='all',zsel='II';
$('#reg4').innerHTML=REGIONS.map(([k,n])=>`<button class="chip" data-r="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('');
$('#reg4').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){reg4=b.dataset.r;draw4()}});
$('#g4').addEventListener('click',e=>{const c=e.target.closest('.cell');if(c){zsel=c.dataset.l;draw4()}});
function zoom4(P,gh){
  const st=(P.o.st||{})[zsel]||0,fn=maker(zsel,sinus(800,1800),P.o);let mn=0,mx=0;
  for(let t=0;t<800;t+=4){const v=fn(t);mn=Math.min(mn,v);mx=Math.max(mx,v)}
  mn=Math.min(-.5,Math.floor((mn-.15)*2)/2);mx=Math.max(1,Math.ceil((mx+.45)*2)/2);
  paper($('#z4'),{t0:-400,t1:1600,mv0:mn,mv1:mx,fn,ghost:gh?maker(zsel,sinus(800,1800)):null,hl:[],cal:1,trc:stClass(st),extra:g=>{
    let o='';const y=g.Y(mx)+22,x1=g.X(240),x2=g.X(1040);
    o+=`<path class="br" d="M${x1},${y+8}V${y}H${x2}V${y+8}"/><text class="bt" x="${(x1+x2)/2}" y="${y-7}" text-anchor="middle">R–R 4 大格 → 300 ÷ 4 = 75 次/分</text>`;
    if(stClass(st)){const xs=g.X(330),ys=g.Y(st),up=st>0,yl=up?ys-26:ys+30;
      o+=`<line class="sta ${up?'up':'dn'}" x1="${xs}" y1="${g.Y(0)}" x2="${xs}" y2="${ys}"/><text class="stt ${up?'up':'dn'}" x="${xs+8}" y="${yl}">${up?'▲ ST 抬高':'▼ 對側壓低'} 約 ${boxes(st)} 小格（${boxes(st)} mm）</text>`}
    return o}});
  const l=L[zsel],[tn]=TER[l.t];
  $('#z4cap').textContent=`放大：${zsel} 導程（${tn}）｜${stClass(st)==='up'?`ST 段抬高約 ${boxes(st)} 小格，損傷電流朝向這個導程`:stClass(st)==='dn'?`ST 段壓低約 ${boxes(st)} 小格，是對側變化`:'ST 段沒有明顯偏移'}。點上方任一格可換導程。`;
}
function draw4(){
  const P=PATS.find(x=>x.k===pat),gh=$('#ghost').checked;
  if(P.kind==='strip'){
    const W=$('#w4').clientWidth,t1=W<600?3000:6000,ev=P.ev?P.ev(t1):null,fn=P.fn?P.fn():maker('II',ev,P.o);
    paper($('#p4'),{t0:0,t1,mv0:-1,mv1:1.5,fn,ghost:gh&&pat!=='nsr'?maker('II',sinus(800,t1)):null,hl:[]});
  }else{
    let mn=-1.5,mx=1.5;
    for(const c of root.querySelectorAll('#g4 .cell')){const n=c.dataset.l,st=(P.o.st||{})[n]||0,k=stClass(st);c.classList.toggle('hot',P.hot.includes(n));
      c.classList.toggle('dim',reg4!=='all'&&L[n].t!==reg4);c.setAttribute('aria-pressed',n===zsel);
      const bd=c.querySelector('.bd');bd.className='bd '+k;bd.textContent=k==='up'?'▲ ST 抬高':k==='dn'?'▼ 對側壓低':'';
      paper(c.firstElementChild,{t0:-240,t1:760,mv0:mn,mv1:mx,gain:5,fn:maker(n,sinus(800,800),P.o),ghost:gh?maker(n,sinus(800,800)):null,hl:[],cal:1,trc:k})}
    for(const b of root.querySelectorAll('#reg4 .chip'))b.setAttribute('aria-pressed',b.dataset.r===reg4);
    zoom4(P,gh);
  }
}
function select4(k){pat=k;const P=PATS.find(x=>x.k===k);
  for(const c of root.querySelectorAll('#pats .chip'))c.setAttribute('aria-pressed',c.dataset.k===k);
  if(P.kind!==(PATS.find(x=>x.k===prevK)||{}).kind)$('#ghost').checked=P.kind!=='strip';if(P.kind==='12'&&k!==prevK)zsel=P.hot[0];prevK=k;$('#w4').hidden=P.kind!=='strip';$('#g4').hidden=P.kind==='strip';$('#reg4').hidden=P.kind==='strip';$('#zw4').hidden=P.kind==='strip';
  $('#pcap').textContent=P.kind==='strip'?'導程 II 節律條，每一大格 0.2 秒':`紅框是異常的導程；紅色波形是 ST 抬高、橘色是對側壓低。點任一格放大檢視`;
  const Q=['心跳多快','規律嗎','有 P 波嗎','QRS 寬窄','ST 段／T 波'];
  $('#five').innerHTML=P.five.map((v,i)=>`<div class="fact"><div class="k">${i+1}. ${Q[i]}</div><div class="v">${v}</div></div>`).join('');
  $('#d4').innerHTML=`<h3 style="font-size:20px">${P.n}　<span class="abbr">${P.ab}</span></h3><div class="en">${P.en}</div><p class="one">${P.one}</p><dl><dt>看到什麼</dt><dd>${P.what}</dd><dt>為什麼</dt><dd>${P.why}</dd><dt>現場重點</dt><dd>${P.act}</dd></dl>`;
  draw4();
}
$('#pats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)select4(b.dataset.k)});
$('#ghost').addEventListener('change',draw4);
select4('nsr');watch(root,draw4);


return()=>{dead=true;ros.forEach(r=>r.disconnect())};
}
