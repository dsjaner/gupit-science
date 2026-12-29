{const $=s=>document.querySelector(s),v=$("#v"),r=$("#r");
/* Same stars every time. Near ones are big and few, far ones are small and many. */
let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647,N=1500,S=Array.from({length:N},(_,i)=>{const d=i/N;return{x:rnd()*480,y:rnd()*360,r:i<14?3.4+rnd()*2:1.1+rnd()*1.3+(d>.35?9*(d-.35):0),c:["#fff","#fff","#d8ff3e","#d5dcff"][i%4]}});
const word=t=>t<20?"Only light from the closest stars has made it. It's a very lonely sky.":t<45?"This is us. Some light has arrived, most of it hasn't, and the gaps look black.":t<70?"A much older universe. Light from farther stars is coming in, and the gaps are closing.":t<97?"Now it's hard to find a dark spot. Forget about sleeping.":"Every direction ends at a star. The whole sky is as bright as the Sun, and there is no night.";
const set=()=>{const t=+r.value,n=t<=30?Math.round(8+t*5):Math.round(158+(N-158)*Math.pow((t-30)/70,1.25)),g=Math.max(0,(t-70)/30);
let h='<rect width="480" height="360" fill="#10154a"/>';for(let i=0;i<n;i++){const s=S[i];h+=`<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r.toFixed(1)}" fill="${s.c}"/>`}
if(g)h+=`<rect width="480" height="360" fill="#fffbe0" opacity="${g.toFixed(2)}"/>`;
h+='<path d="M0 360V322Q120 296 250 312T480 300V360Z" fill="#1730c8" stroke="#fff" stroke-width="5"/><g fill="#d8ff3e" stroke="#10154a" stroke-width="2"><circle cx="240" cy="262" r="11"/><path d="M229 314L231 276H249L251 314Z"/></g>';
v.innerHTML=h;$("#say").textContent=word(t);document.querySelectorAll("[data-v]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v==t))};
r.oninput=set;document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{r.value=b.dataset.v;set()});set()}
