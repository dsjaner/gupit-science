{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const mb=$("#mb");
mb.onclick=()=>{const o=$("#ln").classList.toggle("on");mb.setAttribute("aria-expanded",o)};
all(".sub").forEach(sub=>{const sb=sub.querySelector(".sb"),open=o=>{sub.classList.toggle("on",o);sb.setAttribute("aria-expanded",o)};
sb.onclick=()=>open(!sub.classList.contains("on"));
document.addEventListener("click",e=>sub.contains(e.target)||open(false));
sub.addEventListener("focusout",e=>sub.contains(e.relatedTarget)||open(false));
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&sub.classList.contains("on")){open(false);sb.focus()}})});
all("[data-print]").forEach(b=>b.onclick=()=>print());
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
if(document.querySelector("#fq")){
// Search box on the students page. Runs in the visitor's browser and sends nothing anywhere.
const $=s=>document.querySelector(s),src=$("#fq").dataset.src,base=src.split("find.json")[0],low=s=>s.toLowerCase();let I=[],asked;
const load=()=>asked||(asked=fetch(src).then(r=>r.json()).then(d=>{I=d;run()}).catch(()=>{asked=0;$("#fs").textContent="The search did not load. Check your connection and try again."}));
const skip=new Set("the and are was were what why how who when where which does did can could would should for from with that this its our you your about into have has had not but there they them than then is it in on of to do we if an be as at or by me my so tell explain".split(" "));
const has=(t,w)=>(" "+low(t).replace(/[^\p{L}\p{N}]+/gu," ")).includes(" "+w);
const run=()=>{const q=$("#fq").value.trim(),ws=[...new Set(low(q).split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1&&!skip.has(w)).map(w=>w.length>4?w.replace(/(ies|es|s|y)$/,""):w))];
const r=ws.length?I.map(x=>{let n=0,p=0;for(const w of ws){const v=has(x[1],w)?6:has(x[3],w)?3:has(x[4],w)?1:0;n+=v>0;p+=v}return {x,n,p}}).filter(o=>o.n>=Math.ceil(ws.length/2)&&o.n>0).sort((a,b)=>b.n-a.n||b.p-a.p).slice(0,8):[];
$("#fr").replaceChildren(...r.map(({x})=>{const li=document.createElement("li"),h=document.createElement("h3"),a=document.createElement("a"),s=document.createElement("small"),p=document.createElement("p");a.href=base+x[0]+"/";a.textContent=x[1];h.append(a);s.textContent=x[2];p.textContent=x[3];li.append(h,s,p);return li}));
$("#fs").textContent=q&&!I.length?"Searching...":!q?"Search every lesson, college topic, experiment and article on this site.":r.length&&r[0].n<ws.length?"Nothing on exactly that yet, but these come close."+($("#ask")?" You can also ask us below.":""):r.length?(r.length==1?"1 page":r.length+" pages")+" to read":ws.length?"We don't have that one yet."+($("#ask")?" Ask us below, and it might become our next story.":""):"Type a topic, like gravity or atoms."};
$("#fq").onfocus=load;$("#fq").oninput=()=>{load();run()}}

// Full screen for the simulators: fills the window, and the whole screen where the browser allows it (not on iPhone)
for(const b of document.querySelectorAll("[data-full]")){const box=document.getElementById(b.dataset.full);
const set=o=>{box.classList.toggle("full",o);document.documentElement.classList.toggle("nofs",o);b.textContent=o?"Close full screen":"Full screen";dispatchEvent(new Event("resize"))};
b.onclick=()=>{const o=!box.classList.contains("full");set(o);if(o)box.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()};
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&box.classList.contains("full"))set(false);else dispatchEvent(new Event("resize"))});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&box.classList.contains("full"))set(false)})}
{const t=document.querySelector(".slide");if(t){const n=t.children.length,at=()=>Math.round(t.scrollLeft/(t.clientWidth+20)),say=document.querySelector("#sln");
const go=i=>{busy=Date.now()+1200;t.scrollTo({left:((i+n)%n)*(t.clientWidth+20)})};let i=0,to,busy=0;
const show=()=>{say.textContent=t.children[i].dataset.n+", "+(i+1)+" of "+n};
document.querySelector("#nx").onclick=()=>{i=(i+1)%n;go(i);show()};document.querySelector("#pv").onclick=()=>{i=(i-1+n)%n;go(i);show()};
t.addEventListener("scroll",()=>{clearTimeout(to);to=setTimeout(()=>{if(Date.now()>busy&&i!=at()){i=at();show()}},160)});addEventListener("resize",()=>{t.style.scrollBehavior="auto";go(i);t.style.scrollBehavior=""});show()}}
