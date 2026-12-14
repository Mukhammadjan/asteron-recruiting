{
// ===== Namuna vakansiyalar — haqiqiy ma'lumot bilan almashtiring =====
const JOBS=[
 {t:"Midwest Regional Dry Van",eq:"Dry Van",rt:"Regional",pay:"$1,550–1,850 / week",home:"Home weekly",exp:1,sap:false,st:"IL · IN · OH"},
 {t:"OTR Reefer — Team or Solo",eq:"Reefer",rt:"OTR",pay:"$0.62–0.70 / mile",home:"Out 2–3 weeks",exp:1,sap:true,st:"Nationwide"},
 {t:"Flatbed Regional + Tarp Pay",eq:"Flatbed",rt:"Regional",pay:"$1,700–2,100 / week",home:"Home weekends",exp:2,sap:false,st:"TX · OK · LA"},
 {t:"Local Dry Van — Home Daily",eq:"Dry Van",rt:"Local",pay:"$27–30 / hour",home:"Home daily",exp:1,sap:false,st:"Dallas, TX"},
 {t:"Dedicated Retail Lanes",eq:"Dry Van",rt:"Dedicated",pay:"$1,450–1,650 / week",home:"Home 2×/week",exp:0,sap:true,st:"GA · FL · AL"},
 {t:"Power Only OTR",eq:"Power Only",rt:"OTR",pay:"75% of load",home:"Flexible",exp:2,sap:false,st:"Nationwide"},
 {t:"Tanker — Liquid Bulk",eq:"Tanker",rt:"Regional",pay:"$0.68–0.75 / mile",home:"Home weekly",exp:2,sap:false,st:"TX · NM · AZ"},
 {t:"Car Hauler — 9-car Rig",eq:"Car Hauler",rt:"OTR",pay:"$2,000–2,600 / week",home:"Out 2 weeks",exp:2,sap:false,st:"Nationwide"},
 {t:"Step Deck — Machinery",eq:"Step Deck",rt:"OTR",pay:"$0.65–0.72 / mile",home:"Out 2 weeks",exp:2,sap:true,st:"Nationwide"},
 {t:"New CDL Grad — Paid Training",eq:"Dry Van",rt:"OTR",pay:"$1,100–1,300 / week",home:"Out 3 weeks",exp:0,sap:false,st:"Nationwide"},
 {t:"Reefer Regional Southeast",eq:"Reefer",rt:"Regional",pay:"$1,500–1,750 / week",home:"Home weekly",exp:1,sap:true,st:"GA · SC · NC"},
 {t:"Local Flatbed — Building Supply",eq:"Flatbed",rt:"Local",pay:"$26–29 / hour",home:"Home daily",exp:1,sap:false,st:"Phoenix, AZ"},
 {t:"Dedicated Reefer — Grocery",eq:"Reefer",rt:"Dedicated",pay:"$1,600–1,800 / week",home:"Home 3×/week",exp:1,sap:false,st:"CA · NV"},
 {t:"SAP Friendly Dry Van OTR",eq:"Dry Van",rt:"OTR",pay:"$0.58–0.64 / mile",home:"Out 2 weeks",exp:1,sap:true,st:"Nationwide"}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const expTxt=["No experience OK","6+ months","1+ year"];
const jobCard=j=>`<article class="job"><div class="jt"><span class="tag">${esc(j.eq)}</span><span class="tag t2">${esc(j.rt)}</span>${j.sap?'<span class="tag t3">SAP OK</span>':''}</div><h3>${esc(j.t)}</h3><div class="pay">${esc(j.pay)}</div><ul><li>${esc(j.home)}</li><li>${esc(j.st)}</li><li>${expTxt[j.exp]}</li></ul><a class="btn btn-ghost" href="apply.html">Apply for this job</a></article>`;

// mobile nav
const bg=$(".burger");bg&&bg.addEventListener("click",()=>{const m=$(".mnav");m.classList.toggle("open");bg.setAttribute("aria-expanded",m.classList.contains("open"))});

// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));

// chip toggles
$$(".chips").forEach(g=>g.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;
 if(g.dataset.single!==undefined)$$(".chip",g).forEach(x=>x.setAttribute("aria-pressed","false"));
 b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"&&g.dataset.single===undefined?"false":"true");g.dispatchEvent(new Event("change"))}));
const picked=g=>$$('.chip[aria-pressed=true]',g).map(b=>b.dataset.v);

// offers board
const board=$("#jobs-board");
if(board){const fe=$("#f-eq"),fr=$("#f-rt"),fs=$("#f-sap");
 const draw=()=>{const L=JOBS.filter(j=>(!fe.value||j.eq===fe.value)&&(!fr.value||j.rt===fr.value)&&(!fs.checked||j.sap));
  board.innerHTML=L.length?L.map(jobCard).join(""):'<p class="empty">No openings match these filters right now. <a class="gold" href="apply.html">Leave your profile</a> and we will call you first.</p>';
  $("#count").textContent=L.length};
 [fe,fr,fs].forEach(x=>x.addEventListener("change",draw));draw()}

// matcher
const mt=$("#matcher-form");
if(mt){const res=$("#m-result");
 const run=()=>{const cdl=picked($("#m-cdl"))[0],ex=+(picked($("#m-exp"))[0]??-1),eq=picked($("#m-eq")),rt=picked($("#m-rt"))[0],sap=picked($("#m-sap"))[0];
  let L=JOBS.filter(j=>(ex<0||j.exp<=ex)&&(!eq.length||eq.includes(j.eq))&&(!rt||j.rt===rt)&&(sap!=="yes"||j.sap));
  if(cdl==="none")L=L.filter(j=>j.exp===0);
  $("#m-num").textContent=L.length;
  $("#m-list").innerHTML=L.slice(0,3).map(j=>`<li><b>${esc(j.t)}</b><span>${esc(j.pay)} · ${esc(j.home)}</span></li>`).join("")||"<li><span>Nothing exact yet — recruiters still search the full network for you.</span></li>";
  res.classList.add("live")};
 $$(".chips",mt).forEach(g=>g.addEventListener("change",run));run()}

// multi-step apply
const ap=$("#apply-form");
if(ap){let step=0;const steps=$$(".step",ap),dots=$$(".prog li");
 const show=()=>{steps.forEach((s,i)=>s.hidden=i!==step);dots.forEach((d,i)=>{d.classList.toggle("on",i<=step)});$("#back").hidden=step===0;$("#next").textContent=step===steps.length-1?"Submit application":"Continue"};
 const valid=()=>{let ok=true;$$(".field[data-req]",steps[step]).forEach(f=>{const i=$("input,select",f),c=$(".chips",f);let v=c?picked(c).length:(i.value||"").trim();
   if(i&&i.type==="email"&&v&&!/^\S+@\S+\.\S+$/.test(v))v="";if(i&&i.type==="tel"&&v&&v.replace(/\D/g,"").length<10)v="";
   f.classList.toggle("bad",!v);if(!v)ok=false});return ok};
 $("#next").addEventListener("click",()=>{if(!valid())return;if(step<steps.length-1){step++;show();ap.scrollIntoView({block:"start"})}else{ap.hidden=true;$("#done").hidden=false;$("#done").scrollIntoView({block:"center"})}});
 $("#back").addEventListener("click",()=>{step--;show()});
 ap.addEventListener("submit",e=>e.preventDefault());
 const fi=$("#resume");fi&&fi.addEventListener("change",()=>{$("#rname").textContent=fi.files[0]?fi.files[0].name:"PDF or DOC, optional"});
 show()}

// company request form
const cf=$("#company-form");
if(cf)cf.addEventListener("submit",e=>{e.preventDefault();let ok=true;$$(".field[data-req]",cf).forEach(f=>{const i=$("input,select",f);const v=i.value.trim();f.classList.toggle("bad",!v);if(!v)ok=false});
 if(ok){cf.hidden=true;$("#cdone").hidden=false}});

// drivers board (companies page) — namuna profillar
const db=$("#drivers");
if(db){const D=[["Dry Van","CDL-A","5+ yrs","Regional","TX"],["Reefer","CDL-A","3–5 yrs","OTR","GA"],["Flatbed","CDL-A","2–3 yrs","Regional","OK"],["Tanker","CDL-A","5+ yrs","Local","AZ"],["Dry Van","CDL-A","1–2 yrs","OTR","IL"],["Power Only","CDL-A","3–5 yrs","OTR","OH"],["Car Hauler","CDL-A","5+ yrs","OTR","FL"],["Step Deck","CDL-A","2–3 yrs","Dedicated","TN"],["Reefer","CDL-A","1–2 yrs","Regional","CA"]];
 const fe=$("#d-eq");const draw=()=>{const L=D.filter(d=>!fe.value||d[0]===fe.value);
  db.innerHTML=L.map((d,i)=>`<article class="drv"><div class="av">${esc(d[0][0])}${i+1}</div><div><b>Driver #${(1040+i*7)}</b><span>${esc(d[1])} · ${esc(d[2])} · ${esc(d[3])}</span><span class="loc">Based in ${esc(d[4])} · MVR checked</span></div><span class="tag">${esc(d[0])}</span><a class="btn btn-ghost" href="#contact">Request intro</a></article>`).join("");$("#dcount").textContent=L.length};
 fe.addEventListener("change",draw);draw()}

$$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
}
