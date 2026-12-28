{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const mb=$("#mb");
mb.onclick=()=>{const o=$("#ln").classList.toggle("on");mb.setAttribute("aria-expanded",o)};
const sub=$(".sub"),sb=$("#sb"),open=o=>{sub.classList.toggle("on",o);sb.setAttribute("aria-expanded",o)};
sb.onclick=()=>open(!sub.classList.contains("on"));
document.addEventListener("click",e=>sub.contains(e.target)||open(false));
sub.addEventListener("focusout",e=>sub.contains(e.relatedTarget)||open(false));
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&sub.classList.contains("on")){open(false);sb.focus()}});
all("[data-b]").forEach(b=>b.onclick=()=>{$("#st").innerHTML=SCALE.scaleT(+b.dataset.b);all("[data-b]").forEach(x=>x.setAttribute("aria-pressed",x==b))});
if($("#q")){let topic="all";
const run=()=>{const q=$("#q").value.toLowerCase().trim();let n=0;all("#ls li").forEach(l=>{const ok=(topic=="all"||l.dataset.topic==topic)&&l.dataset.text.includes(q);l.hidden=!ok;n+=ok});$("#none").hidden=n>0};
$("#q").oninput=run;
all("[data-t]").forEach(b=>b.onclick=()=>{topic=b.dataset.t;all("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x==b));run()})}
}
if(document.querySelector("#calc")){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
// m is the size typed, always kept in meters
let mode="sun",us=false,m=.24;
const unit=()=>mode=="sun"?(us?.0254:.01):(us?.3048:1);
const draw=typing=>{
if(!typing)$("#cv").value=+(m/unit()).toPrecision(4);
$("#cu").textContent=mode=="sun"?(us?"inches":"cm"):(us?"feet":"meters");
$("#cl").textContent=mode=="sun"?"How wide is your Sun?":"How much space do you have, from the Sun to Neptune?";
all("[data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==mode));all("[data-u]").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.u=="us")==us));
all("[data-for]").forEach(g=>g.hidden=g.dataset.for!=mode);all("[data-p]").forEach(b=>b.setAttribute("aria-pressed",b.closest("[data-for]").dataset.for==mode&&Math.abs(b.dataset.p-m)<1e-9));
const ok=m>=1e-4&&m<=1e6;$("#ce").hidden=ok;$("#cr").hidden=!ok;$("#cp").disabled=!ok;
if(ok){$("#cr").innerHTML=SCALE.full(mode=="sun"?SCALE.bySun(m):SCALE.bySpace(m),us);history.replaceState(null,"",`#${mode}=${+m.toPrecision(6)}${us?"&us":""}`)}};
const h=location.hash.match(/^#(sun|space)=([\d.e+-]+)(&us)?$/);if(h){mode=h[1];m=+h[2];us=!!h[3];draw()}
$("#cv").oninput=e=>{m=parseFloat(e.target.value)*unit();draw(true)};
all("[data-m]").forEach(b=>b.onclick=()=>{if(mode==b.dataset.m)return;mode=b.dataset.m;m=mode=="sun"?.24:105;draw()});
all("[data-u]").forEach(b=>b.onclick=()=>{us=b.dataset.u=="us";draw()});
all("[data-p]").forEach(b=>b.onclick=()=>{m=+b.dataset.p;draw()});
$("#cp").onclick=()=>print();
}
