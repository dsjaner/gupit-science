// The solar system shrunk to any size. Shared by the build (first view of each table) and the page.
const SCALE=(()=>{
// average distance in million km and diameter in km, from NASA's planetary, Sun and Moon fact sheets
const SUN=1391400, STAR=4.25*9.4607e12;
const P=[["Mercury",57.9,4879],["Venus",108.2,12104],["Earth",149.6,12756],["Moon",.384,3475],["Mars",228,6792],["Jupiter",778.5,142984],["Saturn",1432,120536],["Uranus",2867,51118],["Neptune",4515,49528],["Pluto",5906.4,2376]];
const BALLS=[["Ping-pong ball",4],["Tennis ball",6.7],["Basketball",24],["Exercise ball",65]];
const SPACES=[["Classroom",8],["Basketball court",28],["Football pitch",105],["1 km walk",1000]];
// everyday things and their rough width in mm
const THINGS=[["a grain of salt",.4],["a pinhead",1.5],["a sesame seed",2.5],["a peppercorn",5],["a pea",8],["a marble",16],["a grape",21],["a ping-pong ball",40],["a tennis ball",67],["a grapefruit",110],["a football",220],["an exercise ball",650]];
const nf=(v,d=0)=>v.toLocaleString("en-US",{maximumFractionDigits:d});
const sig=(v,n,f=Math.round)=>{const k=10**(Math.floor(Math.log10(v))-n+1);return f(+(v/k).toFixed(6))*k};
const digits=v=>v>=100?0:v>=10?1:v>=1?1:Math.min(8,1-Math.floor(Math.log10(v)));
const show=(v,u)=>nf(v,digits(v))+" "+u;
// lengths come in as meters
const size=(m,us)=>us?(m>=.3048*3?show(m/.3048,"ft"):show(m/.0254,"in")):m>=1?show(m,"m"):m>=.01?show(m*100,"cm"):show(m*1000,"mm");
const dist=(m,us)=>us?(m>=1609.344?show(m/1609.344,"mi"):m>=.3048?show(m/.3048,"ft"):show(m/.0254,"in")):m>=1000?show(m/1000,"km"):m>=1?show(m,"m"):m>=.01?show(m*100,"cm"):show(m*1000,"mm");
const like=m=>{const mm=m*1000;if(mm<.2)return"a tiny speck";const t=THINGS.reduce((a,b)=>Math.abs(Math.log(b[1]/mm))<Math.abs(Math.log(a[1]/mm))?b:a);return Math.max(t[1]/mm,mm/t[1])<=1.5?t[0]:""};
// how many times smaller the model is, to 3 figures so a class can use it by hand
const bySun=m=>sig(SUN*1e3/m,3), bySpace=m=>sig(4515e9/m,3,Math.ceil);
const model=n=>({n,sun:SUN*1e3/n,star:STAR*1e3/n,rows:P.map(([name,d,w])=>({name,w:w*1e3/n,d:d*1e9/n}))});
const ratio=n=>n>=1e6?nf(+(n/10**(3*Math.floor(Math.log10(n)/3))).toPrecision(3),2)+" "+["million","billion","trillion","quadrillion"][Math.min(3,Math.floor(Math.log10(n)/3)-2)]:nf(n);
// short table on the home page and in the story
const scaleT=i=>{const m=model(bySun(BALLS[i][1]/100));return`<table><thead><tr><th>Planet</th><th>Its width</th><th>From the ball</th></tr></thead><tbody>${m.rows.filter(r=>r.name!="Moon"&&r.name!="Pluto").map(r=>`<tr><td>${r.name}</td><td>${size(r.w)}</td><td>${dist(r.d)}</td></tr>`).join("")}</tbody></table><p style="margin:14px 0 0">And the nearest star after the Sun is</p><div class="big">${nf(sig(m.star/1000,2))} km away</div>`};
// full table of the calculator page
const full=(n,us)=>{const m=model(n),sub=t=>t?`<small>${t}</small>`:"",steps=d=>d<1.5?"":`${nf(d/.75<100?Math.round(d/.75):sig(d/.75,2))} steps`,far=m.star/(us?1609.344:1000);
return`<p class="ratio">Your Sun is <b>${size(m.sun,us)}</b> wide. Everything is <b>${ratio(n)}</b> times smaller than in real life.</p><table><thead><tr><th scope="col">Object</th><th scope="col">Model width</th><th scope="col">Distance from the Sun</th></tr></thead><tbody>${m.rows.map(r=>`<tr><th scope="row">${r.name}${r.name=="Pluto"?sub("dwarf planet"):""}</th><td>${size(r.w,us)}${sub(like(r.w)&&(like(r.w)=="a tiny speck"?"":"like ")+like(r.w))}</td><td>${dist(r.d,us)}${sub(r.name=="Moon"?"from Earth":steps(r.d))}</td></tr>`).join("")}</tbody></table><p style="margin:16px 0 0">The nearest star after the Sun, Proxima Centauri, would be</p><div class="big">${far>=1?nf(sig(far,2)):nf(far,2)} ${us?"miles":"km"} away</div>`};
return {BALLS,SPACES,scaleT,full,bySun,bySpace};
})();
