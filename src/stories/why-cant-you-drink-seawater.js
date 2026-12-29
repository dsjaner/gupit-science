{const $=s=>document.querySelector(s),v=$("#v"),r=$("#r"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const dots=Array.from({length:26},(_,i)=>({a:i*2.4,p:(i*.37)%1}));let R=100,s=.9,last=0;
const goal=()=>s<.35?158:Math.min(150,100*Math.sqrt(.4+.6*.9/s));
const word=()=>s<.35?"It drank until it popped. Pure water rushes toward the salt inside, and the cell can't say no.":s<.8?"Water is sneaking in. The cell is getting fat.":s<=1.1?"Nobody moves in, nobody moves out. This is why a hospital drip is slightly salty.":s<2.4?"Water is leaving. The salt outside is pulling it out.":"Shriveled. Now picture this in your brain cells, and you see why the ocean is a bad drink.";
const blob=(R,k)=>{let d="";for(let i=0;i<=72;i++){const a=i/72*6.2832,q=R*(1+k*Math.sin(a*9)*.09+.012*Math.sin(a*5));d+=(i?"L":"M")+(240+q*Math.cos(a)).toFixed(1)+" "+(190+q*Math.sin(a)*.96).toFixed(1)}return d+"Z"};
const draw=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;R+=(goal()-R)*(calm?1:Math.min(1,dt*3));const pop=s<.35&&R>152,k=Math.max(0,Math.min(1,(s-1.1)/1.6)),dir=s<.8?-1:s>1.1?1:0;
let h="";for(let i=0;i<Math.round(s*22);i++)h+=`<rect x="${(i*97+13)%470}" y="${(i*61+29+(i*i)%17)%368}" width="7" height="7" fill="#fff" stroke="#10154a"/>`;
if(pop)for(let i=0;i<9;i++)h+=`<path d="${blob(150,0)}" fill="none" stroke="#fff" stroke-width="16" pathLength="9" stroke-dasharray=".7 8.3" stroke-dashoffset="${-i}" transform="translate(${18*Math.cos(i*.7+.3)} ${14*Math.sin(i*.7+.3)})"/><path d="${blob(150,0)}" fill="none" stroke="#1730c8" stroke-width="8" pathLength="9" stroke-dasharray=".66 8.34" stroke-dashoffset="${-i}" transform="translate(${18*Math.cos(i*.7+.3)} ${14*Math.sin(i*.7+.3)})"/>`;
else h+=`<path d="${blob(R+9,k)}" fill="#fff"/><path d="${blob(R,k)}" fill="#1730c8"/><path d="${blob(R*.45,0)}" fill="#d8ff3e"/>`;
for(const o of dots){o.p=(o.p+dt*.35*(dir?1:.0))%1;const q=dir<0?R+80-o.p*110:dir>0?R-25+o.p*110:R+(Math.sin(o.a*3)>0?28:-22);h+=`<path transform="translate(${(240+q*Math.cos(o.a)).toFixed(1)} ${(190+q*Math.sin(o.a)*.92).toFixed(1)})" d="M0-8Q7 1 0 6Q-7 1 0-8Z" fill="#8f9cf0" stroke="#10154a" stroke-width="1.2"/>`}
v.innerHTML=h;if(!calm)requestAnimationFrame(draw)};
const set=()=>{s=+r.value;$("#say").textContent=word();document.querySelectorAll("[data-v]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v==s));if(calm)draw(0)};
r.oninput=set;document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{r.value=b.dataset.v;set()});set();requestAnimationFrame(draw)}
