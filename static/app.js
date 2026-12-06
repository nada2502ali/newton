const T={en:{home:"Home",physics:"Physics",chemistry:"Chemistry",quiz:"Quizzes",tools:"Tools",dashboard:"My Progress",admin:"Admin",login:"Login",logout:"Logout",foot:"Physics & Chemistry for students",
 h1a:"Explore the",h1b:"Universe of Elements",sub:"Physics and chemistry, made to be seen. A living periodic table, lessons, quizzes and calculators.",search:"Search element...",all:"All",
 alkali:"Alkali metal",alkaline:"Alkaline earth",transition:"Transition metal",post:"Post-transition",metalloid:"Metalloid",nonmetal:"Nonmetal",halogen:"Halogen",noble:"Noble gas",lanthanide:"Lanthanide",actinide:"Actinide",
 number:"Atomic number",mass:"Atomic mass",cat:"Category",period:"Period",group:"Group",shells:"Electrons per shell",shellsNote:"Simplified shell model (a few heavy elements are approximate)",
 lessons:"Lessons",markDone:"Mark as done",doneT:"Completed ✓",email:"Email",pass:"Password",name:"Name",register:"Create account",noAcc:"No account?",haveAcc:"Have an account?",
 start:"Start quiz",submit:"Submit answers",score:"Your score",needLogin:"Please log in first.",welcome:"Welcome",history:"Quiz history",lessonsDone:"Lessons completed",noRes:"No quiz attempts yet.",
 molar:"Molar mass calculator",formula:"Formula (e.g. Ca(OH)2)",calc:"Calculate",kin:"Kinematics (constant acceleration)",ohm:"Ohm's law (leave one empty)",ph:"pH calculator",conc:"[H⁺] in mol/L",
 users:"Users",addLesson:"Add lesson",addQuiz:"Add quiz question",subject:"Subject",titleEn:"Title (EN)",titleAr:"Title (AR)",bodyEn:"Body (EN)",bodyAr:"Body (AR)",save:"Save",del:"Delete",edit:"Edit",
 qEn:"Question (EN)",qAr:"Question (AR)",optsEn:"Options EN (one per line)",optsAr:"Options AR (one per line)",ans:"Correct option number (1,2,3...)",attempts:"Quiz attempts",role:"Role",saved:"Saved",loggedOut:"Logged out",
 build:"Build the elements",pause:"Pause",buildHint:"Press play and watch atoms grow",byCat:"Category",byMass:"Mass heat",lab:"Lab",practice:"Practice",explore:"Explore lessons",tryQ:"Try a quiz",bad:"Wrong",invalid:"Invalid input"},
ar:{home:"الرئيسية",physics:"الفيزياء",chemistry:"الكيمياء",quiz:"الاختبارات",tools:"الأدوات",dashboard:"تقدمي",admin:"لوحة الأدمن",login:"دخول",logout:"خروج",foot:"فيزياء وكيمياء للطلاب",
 h1a:"استكشف",h1b:"عالم العناصر",sub:"جدول دوري تفاعلي ودروس واختبارات وحاسبات لطلبة الفيزياء والكيمياء.",search:"ابحث عن عنصر...",all:"الكل",
 alkali:"فلز قلوي",alkaline:"فلز قلوي ترابي",transition:"فلز انتقالي",post:"فلز ما بعد الانتقالي",metalloid:"شبه فلز",nonmetal:"لا فلز",halogen:"هالوجين",noble:"غاز نبيل",lanthanide:"لانثانيدات",actinide:"أكتينيدات",
 number:"العدد الذري",mass:"الكتلة الذرية",cat:"الفئة",period:"الدورة",group:"المجموعة",shells:"الإلكترونات في كل مستوى",shellsNote:"نموذج مبسط للمستويات (بعض العناصر الثقيلة تقريبية)",
 lessons:"الدروس",markDone:"تم الإنجاز",doneT:"مكتمل ✓",email:"البريد الإلكتروني",pass:"كلمة السر",name:"الاسم",register:"إنشاء حساب",noAcc:"ليس لديك حساب؟",haveAcc:"لديك حساب؟",
 start:"ابدأ الاختبار",submit:"إرسال الإجابات",score:"نتيجتك",needLogin:"سجّل الدخول أولًا.",welcome:"أهلًا",history:"سجل الاختبارات",lessonsDone:"الدروس المكتملة",noRes:"لا توجد محاولات بعد.",
 molar:"حاسبة الكتلة المولية",formula:"الصيغة (مثل Ca(OH)2)",calc:"احسب",kin:"الحركة (تسارع ثابت)",ohm:"قانون أوم (اترك خانة فارغة)",ph:"حاسبة الـ pH",conc:"[H⁺] بالمول/لتر",
 users:"المستخدمون",addLesson:"إضافة درس",addQuiz:"إضافة سؤال",subject:"المادة",titleEn:"العنوان (EN)",titleAr:"العنوان (AR)",bodyEn:"المحتوى (EN)",bodyAr:"المحتوى (AR)",save:"حفظ",del:"حذف",edit:"تعديل",
 qEn:"السؤال (EN)",qAr:"السؤال (AR)",optsEn:"الخيارات EN (كل خيار في سطر)",optsAr:"الخيارات AR (كل خيار في سطر)",ans:"رقم الإجابة الصحيحة (1,2,3...)",attempts:"محاولات الاختبار",role:"الدور",saved:"تم الحفظ",loggedOut:"تم تسجيل الخروج",
 build:"ابنِ العناصر",pause:"إيقاف",buildHint:"اضغط تشغيل وشاهد الذرات تكبر",byCat:"الفئة",byMass:"خريطة الكتلة",lab:"المعمل",practice:"تدرّب",explore:"تصفح الدروس",tryQ:"جرّب اختبارًا",bad:"خطأ",invalid:"مدخلات غير صحيحة"}};
let lang=localStorage.lang||"en",token=localStorage.token||"",user=null,ELS=null;
const $=s=>document.querySelector(s),t=k=>T[lang][k]||k;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const COL={alkali:"#ff6b6b",alkaline:"#ffa94d",transition:"#74c0fc",post:"#9775fa",metalloid:"#63e6be",nonmetal:"#69db7c",halogen:"#f783ac",noble:"#da77f2",lanthanide:"#ffd43b",actinide:"#ff8787"};
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2500)}
async function api(p,o={}){const r=await fetch("/api/"+p,{method:o.method||"GET",headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},body:o.body?JSON.stringify(o.body):undefined});
 let d={};try{d=await r.json()}catch{}
 if(!r.ok){if(r.status===401&&token&&p!=="login"){setAuth("",null)}throw new Error(typeof d.detail==="string"?d.detail:(d.detail?.[0]?.msg||"Error"))}return d}
function setAuth(tk,u){token=tk;user=u;tk?localStorage.token=tk:localStorage.removeItem("token");applyChrome()}
function applyChrome(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));$("#langBtn").textContent=lang==="ar"?"EN":"AR";
 $("#navLogin").hidden=!!user;$("#logoutBtn").hidden=!user;$("#navDash").hidden=!user;$("#navAdmin").hidden=!(user&&user.role==="admin")}
$("#langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";localStorage.lang=lang;applyChrome();route()};
$("#logoutBtn").onclick=async()=>{try{await api("logout",{method:"POST"})}catch{}setAuth("",null);toast(t("loggedOut"));location.hash="#/home"};
$("#burger").onclick=()=>$("#menu").classList.toggle("open");
$("#menu").onclick=e=>{if(e.target.closest("a"))$("#menu").classList.remove("open")};
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").hidden=true};
const nm=e=>lang==="ar"?e.ar:e.en;
// ---------- shells ----------
const ORDER=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]];
const CAP=l=>[2,6,10,14][l];
const EXC={24:[2,8,13,1],29:[2,8,18,1],41:[2,8,18,12,1],42:[2,8,18,13,1],44:[2,8,18,15,1],45:[2,8,18,16,1],46:[2,8,18,18],47:[2,8,18,18,1],78:[2,8,18,32,17,1],79:[2,8,18,32,18,1]};
function shells(z){if(EXC[z])return EXC[z];let r=z,s=[];for(const[n,l]of ORDER){if(r<=0)break;const c=Math.min(r,CAP(l));s[n-1]=(s[n-1]||0)+c;r-=c}return s.map(x=>x||0)}
function bohr(e){const sh=shells(e.z),col=COL[e.cat];let svg=`<svg class="bohr" viewBox="0 0 260 260"><circle cx="130" cy="130" r="${14}" fill="${col}"><animate attributeName="r" values="13;16;13" dur="2s" repeatCount="indefinite"/></circle><text x="130" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#000">${e.z}p</text>`;
 const R=(i)=>26+i*(100/Math.max(sh.length,4)*1.0);
 sh.forEach((n,i)=>{const r=R(i);svg+=`<circle cx="130" cy="130" r="${r}" fill="none" stroke="${col}" stroke-opacity=".35"/>`;
  const dur=(4+i*2.2);let g=`<g class="orbit" style="animation-duration:${dur}s">`;for(let k=0;k<n;k++){const a=2*Math.PI*k/n;g+=`<circle cx="${130+r*Math.cos(a)}" cy="${130+r*Math.sin(a)}" r="3.4" fill="#fff"/>`}svg+=g+"</g>"});
 return svg+"</svg>"}
function showEl(e){const sh=shells(e.z);$("#modalBody").innerHTML=`<button class="close" onclick="document.getElementById('modal').hidden=true">×</button>
 <h2 style="margin-top:0"><span style="color:${COL[e.cat]}">${esc(e.sym)}</span> · ${esc(nm(e))} <small style="color:var(--mut)">${esc(lang==="ar"?e.en:e.ar)}</small></h2>
 <div class="detail">${bohr(e)}<div class="props">
 <div><span>${t("number")}</span><b>${e.z}</b></div><div><span>${t("mass")}</span><b>${e.mass}</b></div><div><span>${t("cat")}</span><b>${t(e.cat)}</b></div>
 <div><span>${t("period")}</span><b>${e.period>7?(e.period===9?6:7):e.period}</b></div><div><span>${t("group")}</span><b>${e.period>=9?"—":e.group}</b></div>
 <div><span>${t("shells")}</span><b dir="ltr">${sh.join(" · ")}</b></div></div></div><p style="color:var(--mut);font-size:.8rem">${t("shellsNote")}</p>`;$("#modal").hidden=false}
// ---------- views ----------
const V=$("#view");
async function home(){
 if(!ELS)ELS=await api("elements");let flt="all",q="",mode="cat",cur=0,timer=null;
 V.innerHTML=`<section class="hero2"><div class="hero-text"><h1 class="mark">Newton</h1><p class="sub">${t("sub")}</p>
  <div class="cta"><a class="btn" href="#/physics">${t("explore")}</a><a class="btn ghost" href="#/quiz">${t("tryQ")}</a></div></div>
  <div class="live" id="live" aria-live="polite"><div id="liveAtom"></div><div class="live-info"><div class="bigz" id="bigz">·</div><div id="liveName">${t("buildHint")}</div>
  <div class="ctl"><button class="btn" id="play">▶ ${t("build")}</button><input type="range" id="zr" min="1" max="118" value="1" aria-label="atomic number"></div></div></div></section>
 <div class="tools-row"><input id="s" placeholder="${t("search")}" aria-label="${t("search")}"><div class="seg"><button class="on" data-m="cat">${t("byCat")}</button><button data-m="mass">${t("byMass")}</button></div></div><div class="legend" id="lg"></div><div class="pt-wrap"><div class="pt" id="pt"></div></div>`;
 const lg=$("#lg"),pt=$("#pt");
 const cats=["all",...Object.keys(COL)];
 lg.innerHTML=cats.map(c=>`<button data-c="${c}" style="--c:${COL[c]||"#aaa"}" class="${c==="all"?"on":""}">${t(c)}</button>`).join("");
 pt.innerHTML=ELS.map(e=>{const r=e.period,c=e.group;const dx=(9.5-c)*62,dy=(5-r)*62;return`<button class="el" data-z="${e.z}" style="--c:${COL[e.cat]};grid-row:${r};grid-column:${c};--dx:${dx}px;--dy:${dy}px;--d:${Math.round(e.z*14)}ms"><span class="z">${e.z}</span><span class="s">${esc(e.sym)}</span><span class="n">${esc(nm(e))}</span></button>`}).join("");
 const mx=Math.max(...ELS.map(e=>e.mass));
 function paint(){pt.querySelectorAll(".el").forEach(b=>{const e=ELS[b.dataset.z-1];
  const ok=(flt==="all"||e.cat===flt)&&(!q||[e.sym,e.en,e.ar,String(e.z)].some(x=>x.toLowerCase().includes(q)));
  b.classList.toggle("dim",!ok||(cur>0&&e.z>cur));b.classList.toggle("cur",e.z===cur);
  b.style.setProperty("--c",mode==="mass"?`hsl(${230-230*Math.sqrt(e.mass/mx)} 90% 62%)`:COL[e.cat])})}
 function setZ(z){cur=z;$("#zr").value=z||1;if(z){const e=ELS[z-1];$("#liveAtom").innerHTML=bohr(e);$("#bigz").textContent=z;$("#liveName").innerHTML=`<b>${esc(e.sym)}</b> ${esc(nm(e))}<br><small>${t("shells")}: ${shells(z).join(" · ")}</small>`}paint()}
 function stop(){clearInterval(timer);timer=null;$("#play").textContent="▶ "+t("build")}
 $("#play").onclick=()=>{if(timer){stop();return}if(cur>=118)cur=0;$("#play").textContent="❚❚ "+t("pause");setZ(cur+1);timer=setInterval(()=>{if(cur>=118){stop();return}setZ(cur+1)},700)};
 $("#zr").oninput=e=>{stop();setZ(+e.target.value)};
 document.querySelector(".seg").onclick=e=>{const m=e.target.dataset.m;if(!m)return;mode=m;e.currentTarget.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));paint()};
 lg.onclick=e=>{const c=e.target.dataset.c;if(!c)return;flt=c;lg.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.c===c));paint()};
 $("#s").oninput=e=>{q=e.target.value.trim().toLowerCase();paint()};
 pt.onclick=e=>{const b=e.target.closest(".el");if(b){stop();showEl(ELS[b.dataset.z-1])}};
 setZ(1);cur=0;paint();$("#bigz").textContent="1";
 V.dataset.cleanup=1;window._stopHome=stop}
async function lessons(subj){const ls=await api("lessons?subject="+subj);let done=[];if(user)try{done=(await api("my/stats")).done}catch{}
 V.innerHTML=`<h1>${t(subj)}</h1><div class="grid">${ls.map(l=>`<article class="card lesson"><span class="tag ${subj}">${t(subj)}</span><h3>${esc(lang==="ar"?l.title_ar:l.title_en)}</h3><pre>${esc(lang==="ar"?l.body_ar:l.body_en)}</pre>
 <p>${done.includes(l.id)?`<span class="done">${t("doneT")}</span>`:(user?`<button class="btn ghost" data-d="${l.id}">${t("markDone")}</button>`:"")}</p></article>`).join("")}</div>`;
 V.onclick=async e=>{const id=e.target.dataset.d;if(id){await api(`lessons/${id}/done`,{method:"POST"});toast(t("saved"));lessons(subj)}}}
async function quiz(){V.innerHTML=`<h1>${t("quiz")}</h1><div class="row2" style="max-width:420px"><button class="btn" data-s="physics">${t("physics")}</button><button class="btn" data-s="chemistry">${t("chemistry")}</button></div><div id="qa"></div>`;
 V.onclick=e=>{if(e.target.dataset.s)runQuiz(e.target.dataset.s)}}
async function runQuiz(subj){if(!user){toast(t("needLogin"));location.hash="#/login";return}
 const qs=await api("quizzes?subject="+subj),ans={};const box=$("#qa");
 box.innerHTML=qs.map((q,i)=>`<div class="card" style="margin:12px 0"><b>${i+1}. ${esc(lang==="ar"?q.q_ar:q.q_en)}</b>${(lang==="ar"?q.opts_ar:q.opts_en).map((o,j)=>`<button class="opt" data-q="${q.id}" data-o="${j}">${esc(o)}</button>`).join("")}</div>`).join("")+`<button class="btn" id="sub">${t("submit")}</button><div id="out"></div>`;
 box.onclick=async e=>{const b=e.target.closest(".opt");if(b&&!box.dataset.done){box.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x=>x.classList.remove("sel"));b.classList.add("sel");ans[b.dataset.q]=+b.dataset.o}
  if(e.target.id==="sub"&&!box.dataset.done){const r=await api("quiz/submit",{method:"POST",body:{subject:subj,answers:ans}});box.dataset.done=1;
   box.querySelectorAll(".opt").forEach(x=>{const c=r.correct[x.dataset.q];if(+x.dataset.o===c)x.classList.add("ok");else if(x.classList.contains("sel"))x.classList.add("no")});
   $("#out").innerHTML=`<div class="card" style="margin-top:12px"><h2>${t("score")}: ${r.score}/${r.total}</h2><div class="bar"><i style="width:${r.total?r.score/r.total*100:0}%"></i></div></div>`}}}
// chemistry formula parser
function molar(f){f=f.trim();if(!f)throw 0;const by={};ELS.forEach(e=>by[e.sym]=e.mass);let i=0;
 function parse(){const m={};while(i<f.length&&f[i]!==")"){if(f[i]==="("){i++;const s=parse();if(f[i]!==")")throw 0;i++;const k=num();for(const x in s)m[x]=(m[x]||0)+s[x]*k}
  else{const mm=/^[A-Z][a-z]?/.exec(f.slice(i));if(!mm||!(mm[0] in by))throw 0;i+=mm[0].length;m[mm[0]]=(m[mm[0]]||0)+num()}}return m}
 function num(){const mm=/^\d+/.exec(f.slice(i));if(!mm)return 1;i+=mm[0].length;return +mm[0]}
 const m=parse();if(i!==f.length)throw 0;return Object.entries(m).reduce((a,[s,n])=>a+by[s]*n,0)}
async function tools(){if(!ELS)ELS=await api("elements");
 V.innerHTML=`<h1>${t("tools")}</h1><div class="grid">
 <div class="card"><h3>🧪 ${t("molar")}</h3><label>${t("formula")}</label><input id="f" value="Ca(OH)2"><button class="btn" id="b1">${t("calc")}</button><div class="res" id="r1"></div></div>
 <div class="card"><h3>🚀 ${t("kin")}</h3><div class="row2"><div><label>u (m/s)</label><input id="ku" type="number" value="0"></div><div><label>a (m/s²)</label><input id="ka" type="number" value="9.81"></div><div><label>t (s)</label><input id="kt" type="number" value="3"></div></div><button class="btn" id="b2">${t("calc")}</button><div class="res" id="r2"></div></div>
 <div class="card"><h3>⚡ ${t("ohm")}</h3><div class="row2"><div><label>V</label><input id="ov" type="number"></div><div><label>I</label><input id="oi" type="number"></div><div><label>R</label><input id="or" type="number"></div></div><button class="btn" id="b3">${t("calc")}</button><div class="res" id="r3"></div></div>
 <div class="card"><h3>🧫 ${t("ph")}</h3><label>${t("conc")}</label><input id="h" type="number" step="any" value="0.001"><button class="btn" id="b4">${t("calc")}</button><div class="res" id="r4"></div></div></div>`;
 const f4=x=>+x.toFixed(4);
 $("#b1").onclick=()=>{try{$("#r1").textContent=f4(molar($("#f").value))+" g/mol"}catch{$("#r1").textContent=t("invalid")}};
 $("#b2").onclick=()=>{const u=+$("#ku").value,a=+$("#ka").value,s=+$("#kt").value;$("#r2").textContent=`v = ${f4(u+a*s)} m/s | s = ${f4(u*s+.5*a*s*s)} m`};
 $("#b3").onclick=()=>{const v=$("#ov").value,i=$("#oi").value,r=$("#or").value;const e=[v,i,r].filter(x=>x==="").length;let o=t("invalid");
  if(e===1){if(v==="")o=`V = ${f4(i*r)} V`;else if(i===""&&+r)o=`I = ${f4(v/r)} A`;else if(r===""&&+i)o=`R = ${f4(v/i)} Ω`}$("#r3").textContent=o};
 $("#b4").onclick=()=>{const h=+$("#h").value;if(!(h>0)){$("#r4").textContent=t("invalid");return}const p=-Math.log10(h);$("#r4").textContent=`pH = ${f4(p)} (${p<7?t("chemistry")+": acid":p>7?"base":"neutral"})`}}
function authForm(reg){V.innerHTML=`<div class="card form"><h2>${t(reg?"register":"login")}</h2>${reg?`<label>${t("name")}</label><input id="n" autocomplete="name">`:""}<label>${t("email")}</label><input id="e" type="email" autocomplete="email"><label>${t("pass")}</label><input id="p" type="password" autocomplete="${reg?"new":"current"}-password">
 <div class="err" id="er"></div><button class="btn" id="go" style="width:100%">${t(reg?"register":"login")}</button><p style="text-align:center">${t(reg?"haveAcc":"noAcc")} <a href="#/${reg?"login":"register"}">${t(reg?"login":"register")}</a></p></div>`;
 const go=async()=>{try{const r=await api(reg?"register":"login",{method:"POST",body:{email:$("#e").value,password:$("#p").value,...(reg?{name:$("#n").value}:{})}});setAuth(r.token,r.user);toast(t("welcome")+" "+r.user.name);location.hash=r.user.role==="admin"?"#/admin":"#/dashboard"}catch(x){$("#er").textContent=x.message}};
 $("#go").onclick=go;V.onkeydown=e=>{if(e.key==="Enter")go()}}
async function dash(){if(!user){location.hash="#/login";return}const s=await api("my/stats");
 V.innerHTML=`<h1>${t("welcome")}, ${esc(user.name)}</h1><div class="grid"><div class="card"><h3>${t("lessonsDone")}</h3><h2>${s.done.length}</h2></div>
 <div class="card"><h3>${t("history")}</h3>${s.results.length?`<table>${s.results.map(r=>`<tr><td>${t(r.subject)}</td><td>${r.score}/${r.total}</td><td>${new Date(r.ts*1000).toLocaleString()}</td></tr>`).join("")}</table>`:`<p>${t("noRes")}</p>`}</div></div>`}
async function adminV(){if(!user||user.role!=="admin"){location.hash="#/login";return}
 const [o,ls]=await Promise.all([api("admin/overview"),api("lessons")]);
 V.innerHTML=`<h1>${t("admin")}</h1><div class="grid"><div class="card"><h3>${t("users")}</h3><h2>${o.users.length}</h2></div><div class="card"><h3>${t("attempts")}</h3><h2>${o.attempts}</h2></div></div>
 <h2>${t("addLesson")}</h2><div class="card"><input type="hidden" id="lid"><label>${t("subject")}</label><select id="ls"><option value="physics">${t("physics")}</option><option value="chemistry">${t("chemistry")}</option></select>
 <label>${t("titleEn")}</label><input id="lte"><label>${t("titleAr")}</label><input id="lta" dir="rtl"><label>${t("bodyEn")}</label><textarea id="lbe" rows="4"></textarea><label>${t("bodyAr")}</label><textarea id="lba" rows="4" dir="rtl"></textarea><button class="btn" id="sl">${t("save")}</button></div>
 <h2>${t("lessons")}</h2><div class="card"><table>${ls.map(l=>`<tr><td>${t(l.subject)}</td><td>${esc(lang==="ar"?l.title_ar:l.title_en)}</td><td><button class="btn ghost" data-e="${l.id}">${t("edit")}</button> <button class="btn danger" data-dl="${l.id}">${t("del")}</button></td></tr>`).join("")}</table></div>
 <h2>${t("addQuiz")}</h2><div class="card"><label>${t("subject")}</label><select id="qs"><option value="physics">${t("physics")}</option><option value="chemistry">${t("chemistry")}</option></select><label>${t("qEn")}</label><input id="qe"><label>${t("qAr")}</label><input id="qa2" dir="rtl">
 <label>${t("optsEn")}</label><textarea id="oe" rows="4"></textarea><label>${t("optsAr")}</label><textarea id="oa" rows="4" dir="rtl"></textarea><label>${t("ans")}</label><input id="an" type="number" min="1"><button class="btn" id="sq">${t("save")}</button></div>
 <div class="card" style="margin-top:12px"><table>${o.quizzes.map(q=>`<tr><td>${t(q.subject)}</td><td>${esc(lang==="ar"?q.q_ar:q.q_en)}</td><td><button class="btn danger" data-dq="${q.id}">${t("del")}</button></td></tr>`).join("")}</table></div>
 <h2>${t("users")}</h2><div class="card" style="overflow:auto"><table><tr><th>${t("name")}</th><th>${t("email")}</th><th>${t("role")}</th><th></th></tr>${o.users.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${esc(u.role)}</td><td>${u.role==="admin"?"":`<button class="btn danger" data-du="${u.id}">${t("del")}</button>`}</td></tr>`).join("")}</table></div>`;
 const lines=x=>x.split("\n").map(s=>s.trim()).filter(Boolean),re=()=>adminV();
 $("#sl").onclick=async()=>{const b={subject:$("#ls").value,title_en:$("#lte").value,title_ar:$("#lta").value,body_en:$("#lbe").value,body_ar:$("#lba").value},id=$("#lid").value;
  try{await api("admin/lessons"+(id?"/"+id:""),{method:id?"PUT":"POST",body:b});toast(t("saved"));re()}catch(x){toast(x.message)}};
 $("#sq").onclick=async()=>{try{await api("admin/quizzes",{method:"POST",body:{subject:$("#qs").value,q_en:$("#qe").value,q_ar:$("#qa2").value,opts_en:lines($("#oe").value),opts_ar:lines($("#oa").value),answer:(+$("#an").value)-1}});toast(t("saved"));re()}catch(x){toast(x.message)}};
 V.onclick=async e=>{const d=e.target.dataset;try{if(d.e){const l=ls.find(x=>x.id==d.e);$("#lid").value=l.id;$("#ls").value=l.subject;$("#lte").value=l.title_en;$("#lta").value=l.title_ar;$("#lbe").value=l.body_en;$("#lba").value=l.body_ar;scrollTo({top:200,behavior:"smooth"})}
  else if(d.dl&&confirm("?")){await api("admin/lessons/"+d.dl,{method:"DELETE"});re()}else if(d.dq&&confirm("?")){await api("admin/quizzes/"+d.dq,{method:"DELETE"});re()}else if(d.du&&confirm("?")){await api("admin/users/"+d.du,{method:"DELETE"});re()}}catch(x){toast(x.message)}}}
// ---------- router ----------
async function route(){const h=(location.hash||"#/home").slice(2);$("#modal").hidden=true;V.onclick=null;V.onkeydown=null;if(window._stopHome){window._stopHome();window._stopHome=null}
 document.querySelectorAll("#menu a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+h));
 try{if(h==="physics"||h==="chemistry")await lessons(h);else if(h==="physics-lab")physicsLab();else if(h==="chemistry-lab")await chemLabLoader();else if(h==="quiz")await quiz();else if(h==="tools")await tools();else if(h==="login")authForm(false);else if(h==="register")authForm(true);
  else if(h==="dashboard")await dash();else if(h==="admin")await adminV();else await home()}catch(e){V.innerHTML=`<div class="card"><p class="err">${esc(e.message)}</p></div>`}document.body.className=h.startsWith("chem")?"t-chem":h.startsWith("phys")?"t-phys":"";document.querySelectorAll("#view .card,#view .formula").forEach((c,i)=>{c.style.setProperty("--i",i);c.classList.add("rv")});scrollTo(0,0)}
async function chemLabLoader(){if(!ELS)ELS=await api("elements");chemistryLab()}
addEventListener("hashchange",route);
// ---------- background particles ----------
(function(){const c=$("#bg"),x=c.getContext("2d");let w,h,P=[];function rs(){w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(70,w/18)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}rs();addEventListener("resize",rs);
 (function f(){x.clearRect(0,0,w,h);P.forEach((p,i)=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.fillStyle="#7da2ff";x.globalAlpha=.7;x.beginPath();x.arc(p.x,p.y,1.6,0,7);x.fill();
  for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.globalAlpha=(1-d/120)*.25;x.strokeStyle="#7da2ff";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});requestAnimationFrame(f)})()})();
(async()=>{if(token)try{user=await api("me")}catch{token=""}applyChrome();route()})();
