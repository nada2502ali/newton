/* Newton labs: physics + chemistry interactive features */
const L=(en,ar)=>lang==="ar"?ar:en;
const FORMULAS=[
["physics","v = u + at",["Final velocity","السرعة النهائية"]],["physics","s = ut + ½at²",["Displacement","الإزاحة"]],["physics","v² = u² + 2as",["Velocity-displacement","العلاقة بين السرعة والإزاحة"]],
["physics","F = ma",["Newton's second law","قانون نيوتن الثاني"]],["physics","W = Fd cosθ",["Work","الشغل"]],["physics","KE = ½mv²",["Kinetic energy","طاقة الحركة"]],["physics","PE = mgh",["Gravitational potential energy","طاقة الوضع"]],
["physics","P = W/t",["Power","القدرة"]],["physics","p = mv",["Momentum","كمية الحركة"]],["physics","V = IR",["Ohm's law","قانون أوم"]],["physics","P = VI",["Electric power","القدرة الكهربية"]],
["physics","T = 2π√(L/g)",["Pendulum period","زمن الدورة للبندول"]],["physics","F = Gm₁m₂/r²",["Universal gravitation","الجذب الكوني"]],["physics","v = fλ",["Wave speed","سرعة الموجة"]],["physics","F = kx",["Hooke's law","قانون هوك"]],["physics","E = mc²",["Mass-energy","تكافؤ الكتلة والطاقة"]],
["chemistry","n = m/M",["Moles","عدد المولات"]],["chemistry","PV = nRT",["Ideal gas law","قانون الغاز المثالي"]],["chemistry","pH = −log[H⁺]",["pH","الأس الهيدروجيني"]],["chemistry","M = n/V",["Molarity","التركيز المولاري"]],
["chemistry","M₁V₁ = M₂V₂",["Dilution","التخفيف"]],["chemistry","ΔG = ΔH − TΔS",["Gibbs free energy","طاقة جيبس الحرة"]],["chemistry","q = mcΔT",["Heat transfer","انتقال الحرارة"]],["chemistry","Kw = [H⁺][OH⁻] = 10⁻¹⁴",["Water ion product","حاصل ضرب أيونات الماء"]],["chemistry","% yield = actual/theoretical × 100",["Percent yield","النسبة المئوية للناتج"]],["chemistry","P₁V₁ = P₂V₂",["Boyle's law","قانون بويل"]]];
function formulaSheet(subj){return `<h2>${L("Formula sheet","ورقة القوانين")}</h2><input id="fs" placeholder="${L("Search formulas...","ابحث في القوانين...")}" aria-label="search"><div class="grid" id="fg">${FORMULAS.filter(f=>f[0]===subj).map(f=>`<button class="formula" data-f="${esc(f[1])}"><code>${esc(f[1])}</code><span>${esc(f[2][lang==="ar"?1:0])}</span></button>`).join("")}</div>`}
function bindFormulas(){const fs=$("#fs");if(!fs)return;fs.oninput=()=>{const q=fs.value.toLowerCase();document.querySelectorAll(".formula").forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q))};
 $("#fg").onclick=e=>{const b=e.target.closest(".formula");if(b){navigator.clipboard?.writeText(b.dataset.f);toast(L("Copied","تم النسخ"))}}}
function loop(fn){let on=true;const f=ts=>{if(!on)return;fn(ts);requestAnimationFrame(f)};requestAnimationFrame(f);window._stopHome=()=>{on=false}}
function slider(id,label,min,max,val,step,unit){return `<label for="${id}">${label}: <b id="${id}v">${val}</b> ${unit}</label><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step}">`}
function bindSliders(ids,cb){ids.forEach(i=>{const e=$("#"+i);e.oninput=()=>{$("#"+i+"v").textContent=e.value;cb&&cb()}})}

/* ---------- Physics lab ---------- */
function physicsLab(){
 V.innerHTML=`<h1 class="subj physics">${L("Physics Lab","معمل الفيزياء")}</h1>
 <div class="lab-grid"><section class="card"><h3>${L("Projectile launcher","مقذوفات")}</h3>
 <canvas id="pc" width="760" height="320"></canvas>
 <div class="row2">${"<div>"+slider("pv",L("Speed","السرعة"),5,60,28,1,"m/s")+"</div><div>"+slider("pa",L("Angle","الزاوية"),5,85,45,1,"°")+"</div>"}<div><label>${L("Planet","الكوكب")}</label><select id="pg"><option value="9.81">${L("Earth","الأرض")}</option><option value="1.62">${L("Moon","القمر")}</option><option value="3.71">${L("Mars","المريخ")}</option><option value="24.79">${L("Jupiter","المشتري")}</option></select></div></div>
 <button class="btn" id="fire">${L("Launch","إطلاق")}</button><div class="res" id="pres"></div></section>
 <section class="card"><h3>${L("Pendulum","البندول")}</h3><canvas id="bc" width="460" height="320"></canvas>
 <div class="row2"><div>${slider("bl",L("Length","الطول"),0.3,2,1,0.05,"m")}</div><div>${slider("bt",L("Start angle","زاوية البداية"),5,80,40,1,"°")}</div><div><label>${L("Planet","الكوكب")}</label><select id="bgr"><option value="9.81">${L("Earth","الأرض")}</option><option value="1.62">${L("Moon","القمر")}</option><option value="3.71">${L("Mars","المريخ")}</option></select></div></div>
 <div class="res" id="bres"></div></section></div>${formulaSheet("physics")}`;
 bindFormulas();
 // projectile
 const pc=$("#pc"),px=pc.getContext("2d");let shots=[];
 bindSliders(["pv","pa"]);
 function pcalc(){const v=+$("#pv").value,a=+$("#pa").value*Math.PI/180,g=+$("#pg").value;return{v,a,g,T:2*v*Math.sin(a)/g,R:v*v*Math.sin(2*a)/g,H:(v*Math.sin(a))**2/(2*g)}}
 $("#fire").onclick=()=>{const p=pcalc();shots.push({...p,t0:performance.now()});if(shots.length>4)shots.shift();
  $("#pres").textContent=`${L("Range","المدى")}: ${p.R.toFixed(1)} m | ${L("Max height","أقصى ارتفاع")}: ${p.H.toFixed(1)} m | ${L("Flight time","زمن الطيران")}: ${p.T.toFixed(2)} s`};
 // pendulum
 const bc=$("#bc"),bx=bc.getContext("2d");let th=0,w=0,last=0,cross=[],per=0,t0=0;
 function reset(){th=+$("#bt").value*Math.PI/180;w=0;cross=[];per=0;last=0}
 bindSliders(["bl","bt"],reset);$("#bgr").onchange=reset;reset();
 $("#pg").onchange=()=>{};
 loop(ts=>{
  const sc=Math.min(pc.width/1,1);px.clearRect(0,0,pc.width,pc.height);
  const ref=pcalc(),R=Math.max(ref.R,10),Hh=Math.max(ref.H,4),s=Math.min((pc.width-60)/R,(pc.height-50)/Hh/1.2);
  px.fillStyle="#13204d";px.fillRect(0,pc.height-30,pc.width,30);px.strokeStyle="#ffc46b55";px.setLineDash([6,6]);px.beginPath();
  for(let t=0;t<=ref.T;t+=ref.T/60){const x=30+ref.v*Math.cos(ref.a)*t*s,y=pc.height-30-(ref.v*Math.sin(ref.a)*t-.5*ref.g*t*t)*s;t?px.lineTo(x,y):px.moveTo(x,y)}px.stroke();px.setLineDash([]);
  shots.forEach((p,i)=>{const sp=Math.max(1,p.T/3.5),t=Math.min((ts-p.t0)/1000*sp,p.T),s2=Math.min((pc.width-60)/Math.max(p.R,10),(pc.height-50)/Math.max(p.H,4)/1.2);
   px.fillStyle=`hsla(${30+i*70},95%,65%,.35)`;for(let k=0;k<=t;k+=p.T/50){px.beginPath();px.arc(30+p.v*Math.cos(p.a)*k*s2,pc.height-30-(p.v*Math.sin(p.a)*k-.5*p.g*k*k)*s2,2.4,0,7);px.fill()}
   px.fillStyle=`hsl(${30+i*70},95%,65%)`;px.shadowColor=px.fillStyle;px.shadowBlur=14;px.beginPath();px.arc(30+p.v*Math.cos(p.a)*t*s2,pc.height-30-(p.v*Math.sin(p.a)*t-.5*p.g*t*t)*s2,7,0,7);px.fill();px.shadowBlur=0});
  // pendulum
  const Lm=+$("#bl").value,g=+$("#bgr").value,dt=1/240;if(last===0)last=ts;let steps=Math.min(8,Math.round((ts-last)/1000/dt));last=ts;
  for(let i=0;i<steps;i++){const pw=w;w+=-(g/Lm)*Math.sin(th)*dt;th+=w*dt;if(pw<0&&w>=0){const n=performance.now();if(cross.length)per=(n-cross[cross.length-1])/1000;cross.push(n);}}
  bx.clearRect(0,0,bc.width,bc.height);const ox=bc.width/2,oy=30,len=Lm*140,bxp=ox+len*Math.sin(th),byp=oy+len*Math.cos(th);
  bx.strokeStyle="#8f9bc7";bx.lineWidth=2;bx.beginPath();bx.moveTo(ox,oy);bx.lineTo(bxp,byp);bx.stroke();
  bx.fillStyle="#ffc46b";bx.shadowColor="#ffc46b";bx.shadowBlur=18;bx.beginPath();bx.arc(bxp,byp,15,0,7);bx.fill();bx.shadowBlur=0;
  const PE=g*Lm*(1-Math.cos(th)),KE=.5*Lm*Lm*w*w,E=PE+KE||1;
  bx.fillStyle="#5b8cff";bx.fillRect(14,bc.height-14-100*PE/E,16,100*PE/E);bx.fillStyle="#ff6b6b";bx.fillRect(36,bc.height-14-100*KE/E,16,100*KE/E);bx.fillStyle="#8f9bc7";bx.font="11px sans-serif";bx.fillText("PE",12,bc.height-2);bx.fillText("KE",36,bc.height-2);
  $("#bres").textContent=`T = 2π√(L/g) = ${(2*Math.PI*Math.sqrt(Lm/g)).toFixed(2)} s | ${L("measured","المقاس")}: ${per?per.toFixed(2)+" s":"…"}`});
}
/* ---------- Chemistry lab ---------- */
function parseF(f){let i=0;function num(){const m=/^\d+/.exec(f.slice(i));if(!m)return 1;i+=m[0].length;return +m[0]}
 function p(){const m={};while(i<f.length&&f[i]!==")"){if(f[i]==="("){i++;const s=p();if(f[i]!==")")throw 0;i++;const k=num();for(const x in s)m[x]=(m[x]||0)+s[x]*k}else{const mm=/^[A-Z][a-z]?/.exec(f.slice(i));if(!mm)throw 0;i+=mm[0].length;m[mm[0]]=(m[mm[0]]||0)+num()}}return m}
 const r=p();if(i!==f.length)throw 0;return r}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function balance(eq){const sides=eq.split(/->|→|=/);if(sides.length!==2)throw 0;const sp=s=>s.split("+").map(x=>x.trim().replace(/^\d+\s*/,"")).filter(Boolean);
 const R=sp(sides[0]),P=sp(sides[1]),all=[...R,...P],ms=all.map(parseF),els=[...new Set(ms.flatMap(m=>Object.keys(m)))];
 let M=els.map(e=>ms.map((m,j)=>[(m[e]||0)*(j<R.length?1:-1),1]));
 const fr={add:(a,b)=>nz([a[0]*b[1]+b[0]*a[1],a[1]*b[1]]),mul:(a,b)=>nz([a[0]*b[0],a[1]*b[1]]),div:(a,b)=>nz([a[0]*b[1],a[1]*b[0]])};function nz(a){if(a[1]<0)a=[-a[0],-a[1]];const g=gcd(a[0],a[1])||1;return[a[0]/g,a[1]/g]}
 const rows=M.length,cols=all.length;let piv=[],r=0;
 for(let c=0;c<cols&&r<rows;c++){let k=r;while(k<rows&&M[k][c][0]===0)k++;if(k===rows)continue;[M[r],M[k]]=[M[k],M[r]];const d=M[r][c];M[r]=M[r].map(x=>fr.div(x,d));
  for(let i=0;i<rows;i++)if(i!==r&&M[i][c][0]!==0){const f=M[i][c];M[i]=M[i].map((x,j)=>fr.add(x,fr.mul([-f[0],f[1]],M[r][j])))}piv.push(c);r++}
 const free=[...Array(cols).keys()].filter(c=>!piv.includes(c));if(free.length!==1)throw 0;
 const sol=Array(cols).fill([0,1]);sol[free[0]]=[1,1];piv.forEach((c,i)=>sol[c]=nz([-M[i][free[0]][0],M[i][free[0]][1]]));
 let l=1;sol.forEach(x=>l=l*x[1]/gcd(l,x[1]));const co=sol.map(x=>x[0]*l/x[1]);if(co.some(x=>x<=0))throw 0;const g=co.reduce(gcd);const c2=co.map(x=>x/g);
 const fm=(a,b)=>a.map((s,i)=>(c2[b+i]>1?c2[b+i]:"")+s).join(" + ");return fm(R,0)+" → "+fm(P,R.length)}
const SUB=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];const sub=s=>s.replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+[...d].map(x=>SUB[+x]).join(""));
const PHC=[[0,"#ff2d2d"],[2,"#ff6a2d"],[4,"#ffb52d"],[6,"#e6e63a"],[7,"#4ddb6b"],[8,"#2dc7a0"],[10,"#2d8bff"],[12,"#6b4dff"],[14,"#8a1fd6"]];
function phColor(p){for(let i=1;i<PHC.length;i++)if(p<=PHC[i][0]){const a=PHC[i-1],b=PHC[i],f=(p-a[0])/(b[0]-a[0]),h=x=>[1,3,5].map(k=>parseInt(x.slice(k,k+2),16));const A=h(a[1]),B=h(b[1]);return`rgb(${A.map((v,k)=>Math.round(v+(B[k]-v)*f)).join(",")})`}return PHC[8][1]}
const PHS=[[0.5,"Battery acid","حمض البطارية"],[2,"Lemon juice","عصير الليمون"],[3,"Cola","كولا"],[5,"Coffee","القهوة"],[7,"Pure water","ماء نقي"],[7.4,"Blood","الدم"],[9,"Baking soda","بيكربونات الصوديوم"],[11,"Ammonia","النشادر"],[13,"Bleach","المبيض"]];
function econfig(z){const ORD=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]],ltr="spdf";let r=z,o=[];for(const[n,l]of ORD){if(r<=0)break;const c=Math.min(r,[2,6,10,14][l]);o.push(n+ltr[l]+"<sup>"+c+"</sup>");r-=c}return o.join(" ")}
function chemistryLab(){
 V.innerHTML=`<h1 class="subj chemistry">${L("Chemistry Lab","معمل الكيمياء")}</h1><div class="lab-grid">
 <section class="card"><h3>${L("Equation balancer","موازنة المعادلات")}</h3><label>${L("Write an equation","اكتب معادلة")}</label><input id="eq" dir="ltr" value="Fe + O2 -> Fe2O3"><button class="btn" id="bal">${L("Balance","وازن")}</button><div class="res big" id="eqr" dir="ltr"></div>
  <div class="chips"><button class="chip" data-e="H2 + O2 -> H2O">H₂O</button><button class="chip" data-e="C3H8 + O2 -> CO2 + H2O">C₃H₈</button><button class="chip" data-e="Al + HCl -> AlCl3 + H2">Al+HCl</button><button class="chip" data-e="KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2">KMnO₄</button></div></section>
 <section class="card"><h3>${L("pH beaker","كأس الـ pH")}</h3><div class="ph-wrap"><svg viewBox="0 0 140 170" class="beaker"><path d="M20 20 L20 150 Q20 160 30 160 L110 160 Q120 160 120 150 L120 20" fill="none" stroke="#9fb3ff" stroke-width="3"/><clipPath id="bk"><path d="M22 20 L22 150 Q22 158 30 158 L110 158 Q118 158 118 150 L118 20Z"/></clipPath><g clip-path="url(#bk)"><rect id="liq" x="0" y="50" width="140" height="120" fill="#4ddb6b"/><circle class="bub" cx="45" cy="150" r="4"/><circle class="bub b2" cx="80" cy="150" r="3"/><circle class="bub b3" cx="100" cy="150" r="5"/></g></svg>
  <div class="ph-info"><div class="bigz" id="phn">7</div><div id="phs"></div></div></div>${slider("phr","pH",0,14,7,0.1,"")}<div class="phbar"><i></i></div></section>
 <section class="card"><h3>${L("Gas laws","قوانين الغازات")}</h3><canvas id="gc" width="520" height="260"></canvas><div class="row2"><div>${slider("gt",L("Temperature","الحرارة"),100,1000,300,10,"K")}</div><div>${slider("gv",L("Volume","الحجم"),1,10,5,0.5,"L")}</div><div>${slider("gn",L("Amount","الكمية"),0.2,3,1,0.1,"mol")}</div></div><div class="res" id="gr"></div></section>
 <section class="card"><h3>${L("Electron configuration","التوزيع الإلكتروني")}</h3><label>${L("Symbol or atomic number","الرمز أو العدد الذري")}</label><input id="ec" value="Fe" dir="ltr"><div class="res big" id="ecr" dir="ltr"></div><small>${L("Standard filling order (a few elements have exceptions).","ترتيب الملء القياسي (بعض العناصر لها استثناءات).")}</small></section></div>${formulaSheet("chemistry")}`;
 bindFormulas();
 const run=()=>{try{$("#eqr").innerHTML=sub(balance($("#eq").value))}catch{$("#eqr").textContent=L("Could not balance. Check the formulas.","تعذرت الموازنة. راجع الصيغ.")}};
 $("#bal").onclick=run;document.querySelector(".chips").onclick=e=>{const d=e.target.dataset.e;if(d){$("#eq").value=d;run()}};run();
 const ph=()=>{const p=+$("#phr").value;$("#liq").setAttribute("fill",phColor(p));$("#phn").textContent=p.toFixed(1);const best=PHS.reduce((a,b)=>Math.abs(b[0]-p)<Math.abs(a[0]-p)?b:a);
  $("#phs").innerHTML=`${p<6.9?L("Acid","حمض"):p>7.1?L("Base","قاعدة"):L("Neutral","متعادل")}<br>[H⁺] = ${(10**-p).toExponential(1)}<br><small>${L("Like","مثل")}: ${esc(lang==="ar"?best[2]:best[1])}</small>`};
 bindSliders(["phr"],ph);ph();
 // gas
 const gc=$("#gc"),gx=gc.getContext("2d");const P=Array.from({length:120},()=>({x:Math.random(),y:Math.random(),a:Math.random()*6.28}));let hits=0,hr=0,lt=performance.now();
 bindSliders(["gt","gv","gn"]);
 loop(ts=>{const T=+$("#gt").value,Vv=+$("#gv").value,n=+$("#gn").value,N=Math.round(n*40),w=gc.width*Vv/10,sp=Math.sqrt(T/300)*2.6;
  gx.clearRect(0,0,gc.width,gc.height);gx.strokeStyle="#9fb3ff";gx.lineWidth=3;gx.strokeRect(2,2,w,gc.height-4);gx.fillStyle="#ffc46b";gx.fillRect(w,2,8,gc.height-4);
  for(let i=0;i<N;i++){const p=P[i];p.px=(p.px??p.x*w);p.py=(p.py??p.y*gc.height);p.px+=Math.cos(p.a)*sp;p.py+=Math.sin(p.a)*sp;
   if(p.px<8){p.px=8;p.a=Math.PI-p.a;hits++}if(p.px>w-8){p.px=w-8;p.a=Math.PI-p.a;hits++}if(p.py<8){p.py=8;p.a=-p.a;hits++}if(p.py>gc.height-8){p.py=gc.height-8;p.a=-p.a;hits++}
   gx.fillStyle=`hsl(${220-T/5},90%,65%)`;gx.beginPath();gx.arc(p.px,p.py,4,0,7);gx.fill()}
  if(ts-lt>500){hr=hits*2;hits=0;lt=ts}
  $("#gr").textContent=`P = nRT/V = ${(n*0.0821*T/Vv).toFixed(2)} atm | ${L("wall hits/s","اصطدامات/ث")}: ${hr}`});
 const ecf=()=>{const v=$("#ec").value.trim();let z=+v;if(!z){const e=ELS.find(e=>e.sym.toLowerCase()===v.toLowerCase()||e.en.toLowerCase()===v.toLowerCase());z=e?e.z:0}$("#ecr").innerHTML=z>=1&&z<=118?econfig(z):L("Not found","غير موجود")};
 $("#ec").oninput=ecf;ecf();
}
