{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const mb=$("#mb");
mb.onclick=()=>{const o=$("#ln").classList.toggle("on");mb.setAttribute("aria-expanded",o)};
all("[data-b]").forEach(b=>b.onclick=()=>{$("#st").innerHTML=SCALE.scaleT(+b.dataset.b);all("[data-b]").forEach(x=>x.setAttribute("aria-pressed",x==b))});
if($("#q")){let topic="all";
const run=()=>{const q=$("#q").value.toLowerCase().trim();let n=0;all("#ls li").forEach(l=>{const ok=(topic=="all"||l.dataset.topic==topic)&&l.dataset.text.includes(q);l.hidden=!ok;n+=ok});$("#none").hidden=n>0};
$("#q").oninput=run;
all("[data-t]").forEach(b=>b.onclick=()=>{topic=b.dataset.t;all("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x==b));run()})}
}
