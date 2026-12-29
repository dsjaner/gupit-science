{const $=s=>document.querySelector(s),r=$("#r");
const tip=(x,k,name)=>{const w=70,top=70;let h=`<path d="M${x-w} 380V${top+70}C${x-w} ${top-20} ${x+w} ${top-20} ${x+w} ${top+70}V380Z" fill="#fff" stroke="#10154a" stroke-width="3"/>`;
for(const s of [-1,1])h+=`<path d="M${x+s*22} 380V150" stroke="#1730c8" stroke-width="${16-11*k}" stroke-linecap="round" fill="none"/>`;
[[-46,122,110],[-30,92,140],[-10,82,118],[12,82,130],[32,94,112],[48,124,130]].forEach(([a,y,l],i)=>{const b=9*k*(i%2?1:-1);h+=`<path d="M${x+a} ${top+y-54}q${b} ${l/4} 0 ${l/2}t0 ${l/2}" stroke="#10154a" stroke-width="${7*k}" stroke-linecap="round" fill="none" opacity="${k?1:0}"/>`});
return h+`<text x="${x}" y="30" text-anchor="middle" font-size="19" font-weight="700" fill="#10154a">${name}</text>`};
const set=()=>{const m=+r.value,k=Math.max(0,Math.min(1,(m-4)/20));$("#v").innerHTML=`<rect y="110" width="480" height="270" fill="#8f9cf0"/>`+tip(125,k,"Nerve works")+tip(355,0,"Nerve damaged");
$("#say").textContent=m<5?"Two fingers go into the water. Move the slider and see who wrinkles.":m<16?`${m} minutes. On the left, the nerve is telling the blood vessels to squeeze. They're the blue lines. Watch them get thin.`:`${m} minutes. The left one is a prune. The right one got just as wet, and nothing happened.`};
r.oninput=set;set()}
