// Worksheets to download, one for each unit in src/units.js. The problems are in src/worksheets/<subject>.txt:
// @ unit title, M multiple choice (the right option first), P problem | answer | optional check "sum=value", W think and explain
// node src/pdf.js makes the PDFs. Run it again after you change a unit, a lesson's practice questions or a problem.
const parseSheets=(txt,k)=>{const out=[];for(const l of txt.split("\n")){if(!l.trim())continue;
if(l[0]=="@"){out.push({s:k,t:l.slice(2).trim(),M:[],P:[],W:[]});continue}
const p=fmt(l.slice(2)).split(" | ").map(x=>x.trim()),u=out.at(-1);
if(l[0]=="M"){if(p.length!=5)throw Error("5 parts? "+l);// The right answer moves around in a fixed way, so a new PDF keeps the same letters
const at=("CADBBDAC"+"DBCAACBD"+"BADCDACB")[(out.length*5+u.M.length+k.length*3)%24],o=p.slice(2);if(u.M.length%2)o.reverse();o.splice("ABCD".indexOf(at),0,p[1]);u.M.push([p[0],o,o.indexOf(p[1])])}
else u[l[0]].push(p)}return out};
const sheetFile=u=>u.s.replace("anatomy","human-body")+"-"+u.t.toLowerCase().replace(/[^a-z]+/g,"-")+"-worksheet.pdf";
const SHEET_CSS=`@font-face{font-family:B;font-weight:600;src:url(FONTS/bodoni-moda.woff2)}@font-face{font-family:F;font-weight:100 900;src:url(FONTS/libre-franklin.woff2)}
*{box-sizing:border-box}body{margin:0;font:12.6px/1.45 F,"DejaVu Sans",sans-serif;color:#10154a}h1,h2{font-family:B,serif;font-weight:600;line-height:1.05;margin:0}
.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #1730c8;padding-bottom:10px;gap:20px}h1{font-size:29px}.top small{font-size:11.5px;display:block;margin-bottom:4px}
.logo{font:600 17px/1 B,serif;white-space:nowrap}.logo span{background:#d8ff3e;padding:4px 5px 5px;margin-right:2px;clip-path:polygon(4% 0,100% 6%,94% 100%,0 93%);display:inline-block}
.who{display:grid;grid-template-columns:2.4fr 1.3fr 1fr;gap:16px;margin:16px 0 4px}.who b{display:flex;gap:8px;font-weight:600}.who b::after{content:"";flex:1;border-bottom:1px solid #10154a}
h2{font-size:19px;margin:20px 0 2px;break-after:avoid}.how{margin:0 0 9px;break-after:avoid}ol{margin:0;padding-left:22px}li{padding-left:3px;break-inside:avoid}li::marker{font-weight:700}
.mc{columns:2;column-gap:30px}.mc>li{margin-bottom:11px}.mc ol{list-style:upper-alpha;padding-left:19px}.mc ol li::marker{font-weight:400}
.pr>li{margin-bottom:7px}.sp{height:54px}.ln{height:25px;border-bottom:1px solid #9aa3d8}.pr p{margin:0}
h3{font-size:13px;margin:11px 0 3px;break-after:avoid}.more li{margin-bottom:5px}.gap{height:34px}
.key{break-before:page}.key ol{columns:2;column-gap:30px}.key li{margin-bottom:4px}.key .ab{display:flex;gap:22px;margin:4px 0 0;font-weight:700;list-style:none;padding:0}sup,sub{line-height:0;font-size:.75em}.end{margin-top:18px;border-top:1px solid #9aa3d8;padding-top:8px}`;
const sheetHtml=(u,ls,name,fonts)=>{const top=x=>`<div class="top"><div><small>${name}</small><h1>${u.t}${x}</h1></div><div class="logo"><span>G</span>upit Science</div></div>`;let n=0;
return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${name}: ${u.t}, worksheet with answers</title><style>${SHEET_CSS.replace(/FONTS/g,fonts)}</style></head><body>${top("")}
<div class="who"><b>Name</b><b>Class</b><b>Date</b></div>
<h2>A. Pick the best answer</h2><p class="how">Circle one letter.</p><ol class="mc">${u.M.map(m=>`<li>${m[0]}<ol>${m[1].map(o=>`<li>${o}</li>`).join("")}</ol></li>`).join("")}</ol>
<h2>B. Work it out</h2><p class="how">Show how you got there. Include the units.</p><ol class="pr">${u.P.map(p=>`<li>${p[0]}<div class="sp"></div></li>`).join("")}</ol>
<h2>C. Think and explain</h2><p class="how">Two or three sentences in your own words.</p><ol class="pr">${u.W.map(p=>`<li style="margin-bottom:16px">${p[0]}${'<div class="ln"></div>'.repeat(4)}</li>`).join("")}</ol>
<h2>D. More practice, lesson by lesson</h2><p class="how">Use your notebook if you need more room.</p>${ls.map(l=>{const s=n+1;n+=l.q.length;return `<h3>${l.t}</h3><ol class="more" start="${s}">${l.q.map(q=>`<li>${q[0]}<div class="gap"></div></li>`).join("")}</ol>`}).join("")}
<div class="key">${top(": answers")}<h2>A</h2><p class="ab">${u.M.map((m,i)=>`<span>${i+1}. ${"ABCD"[m[2]]}</span>`).join("")}</p>
<h2>B</h2><ol>${u.P.map(p=>`<li>${p[1]}</li>`).join("")}</ol><h2>C</h2><p class="how">Many answers can be right. A good one says something like this.</p><ol style="columns:1">${u.W.map(p=>`<li>${p[1]}</li>`).join("")}</ol>
<h2>D</h2><ol>${ls.flatMap(l=>l.q).map(q=>`<li>${q[1]}</li>`).join("")}</ol>
<p class="end">Free to print and copy for class. The lessons are at gupitscience.com/${u.s}. These problems were written with AI help and no teacher has reviewed them yet, so look them over first. Found a mistake? kwentovideostudio@gmail.com</p></div></body></html>`};
