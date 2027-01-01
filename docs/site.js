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
const $=s=>document.querySelector(s),src=$("#fq").dataset.src,base=src.split("find.json")[0],low=s=>s.toLowerCase();let I=[],asked;const first=$("#fs").textContent;
const load=()=>asked||(asked=fetch(src).then(r=>r.json()).then(d=>{I=d;run()}).catch(()=>{asked=0;$("#fs").textContent="The search did not load. Check your connection and try again."}));
const skip=new Set("the and are was were what why how who when where which does did can could would should for from with that this its our you your about into have has had not but there they them than then is it in on of to do we if an be as at or by me my so tell explain".split(" "));
const has=(t,w)=>(" "+low(t).replace(/[^\p{L}\p{N}]+/gu," ")).includes(" "+w);
const run=()=>{const q=$("#fq").value.trim(),ws=[...new Set(low(q).split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1&&!skip.has(w)).map(w=>w.length>4?w.replace(/(ies|es|s|y)$/,""):w))];
const r=ws.length?I.map(x=>{let n=0,p=0;for(const w of ws){const v=has(x[1],w)?6:has(x[3],w)?3:has(x[4],w)?1:0;n+=v>0;p+=v}return {x,n,p}}).filter(o=>o.n>=Math.ceil(ws.length/2)&&o.n>0).sort((a,b)=>b.n-a.n||b.p-a.p).slice(0,8):[];
$("#fr").replaceChildren(...r.map(({x})=>{const li=document.createElement("li"),h=document.createElement("h3"),a=document.createElement("a"),s=document.createElement("small"),p=document.createElement("p");a.href=base+x[0]+"/";a.textContent=x[1];h.append(a);s.textContent=x[2];p.textContent=x[3];li.append(h,s,p);return li}));
$("#fs").textContent=q&&!I.length?"Searching...":!q?first:r.length&&r[0].n<ws.length?"Nothing on exactly that yet, but these come close."+($("#ask")?" You can also ask us below.":""):r.length?(r.length==1?"1 page":r.length+" pages")+" to read":ws.length?"We don't have that one yet."+($("#ask")?" Ask us below, and it might become our next story.":""):"Type a topic, like gravity or atoms."};
$("#fq").onfocus=load;$("#fq").oninput=()=>{load();run()}}

// Full screen for the simulators: fills the window, and the whole screen where the browser allows it (not on iPhone)
for(const b of document.querySelectorAll("[data-full]")){const box=document.getElementById(b.dataset.full);
const set=o=>{box.classList.toggle("full",o);document.documentElement.classList.toggle("nofs",o);b.textContent=o?"Close full screen":"Full screen";dispatchEvent(new Event("resize"))};
b.onclick=()=>{const o=!box.classList.contains("full");set(o);if(o)box.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()};
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&box.classList.contains("full"))set(false);else dispatchEvent(new Event("resize"))});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&box.classList.contains("full"))set(false)})}
document.querySelectorAll(".sld").forEach(box=>{const t=box.querySelector(".slide"),n=t.children.length,w=()=>t.clientWidth+20,say=box.querySelector(".sln");let i=0,to,busy=0;
const go=()=>{busy=Date.now()+1200;t.scrollTo({left:i*w()})},show=()=>{say.textContent=t.children[i].dataset.n+", "+(i+1)+" of "+n},step=d=>{i=(i+d+n)%n;go();show()};
box.querySelector(".anx").onclick=()=>step(1);box.querySelector(".apv").onclick=()=>step(-1);
t.addEventListener("scroll",()=>{clearTimeout(to);to=setTimeout(()=>{const a=Math.round(t.scrollLeft/w());if(Date.now()>busy&&i!=a){i=a;show()}},160)});
addEventListener("resize",()=>{t.style.scrollBehavior="auto";go();t.style.scrollBehavior=""});show()});
{const box=document.querySelector("#path");if(box)fetch(box.dataset.src).then(r=>r.json()).then(D=>{
// The flow chart on the students page. Each answer adds the next question under it. Nothing is saved or sent.
const flow=box.querySelector("#flow"),R=box.dataset.r;flow.textContent="";
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const add=(node,from)=>{while(from&&flow.lastElementChild!=from)flow.lastElementChild.remove();flow.append(node);return node};
const ask=(q,opts,from)=>{const d=el("div","nd"),p=el("div","pts");d.append(el("h3","",q),p);d.setAttribute("role","group");d.setAttribute("aria-label",q);
opts.forEach(([t,f])=>{const b=el("button","",t);b.setAttribute("aria-pressed",false);b.onclick=()=>{[...p.children].forEach(x=>x.setAttribute("aria-pressed",x==b));const nx=f(d);nx&&nx.scrollIntoView({block:"nearest"})};p.append(b)});return add(d,from)};
const end=(h,links,more,from)=>{const d=el("div","nd end"),u=el("ul");d.setAttribute("role","status");d.append(el("h3","",h),u);links.forEach(([a,t])=>{const l=el("li"),k=el("a","",t);k.href=R+a+"/";l.append(k);u.append(l)});
const m=el("p");more.forEach(([a,t])=>{const k=el("a","btn k",t);k.href=R+a;m.append(k)});d.append(m);return add(d,from)};
const subj=(list,name,done)=>from=>ask("Which subject?",D.s.filter(s=>list.some(l=>l[2]==s[0])).map(s=>[s[1],f=>done(s,list.filter(l=>l[2]==s[0]),f)]),from);
const high=(lv,say)=>subj(D.l.filter(l=>l[3].includes(lv)),say,(s,a,f)=>end(`${s[1]} for ${say}`,a,[["worksheets/"+D.w[s[0]],"Download the worksheets"],["experiments/#"+s[0],"Try an experiment"]],f));
const basics=subj(D.l,"",(s,a,f)=>end(s[1]+", from the start",a,D.c.length?[["deeper/#"+s[0],"Then go deeper"]]:[["worksheets/"+D.w[s[0]],"Download the worksheets"]],f)),college=subj(D.c,"",(s,a,f)=>end(s[2],a,[[s[0]+"/","Review the basics"]],f));
const grade=[...["7","8","9","10"].map(g=>["Grade "+g,high(g,"Grade "+g)]),["Senior high",high("s","senior high")]],done=["Done with school, just curious",f=>end("Then start with a story",D.y,[["episodes/","All the episodes"],["simulations/","Play with a simulation"]],f)];
if(D.c.length)ask("Are you in college?",[["Yes",f=>ask("Do you want to review the basics first?",[["Yes, start easy",basics],["No, college level",college]],f)],["Not yet",f=>ask("What grade are you in?",grade,f)],done]);else ask("What grade are you in?",[...grade,["In college, or just reviewing",basics],done])}).catch(()=>{})}
