// Reads the lessons, college pages and experiments written as plain text (src/lessons, src/deeper, src/experiments.txt).
// First letter of a line: @ start, & idea, ## section, | table row, = rule, ? worked problem, - step, Q practice, L activity, T for teachers, M mix-up, S sources
const BOOK={c:["chemistry-2e","Chemistry"],p:["college-physics-2e","College Physics"],b:["biology-2e","Biology"],a:["anatomy-and-physiology-2e","Anatomy and Physiology"],s:["astronomy-2e","Astronomy"],m:["algebra-and-trigonometry-2e","Algebra and Trigonometry"],k:["calculus-volume-1","Calculus, volume 1"],k2:["calculus-volume-2","Calculus, volume 2"],k3:["calculus-volume-3","Calculus, volume 3"],i:["introductory-statistics-2e","Introductory Statistics"],t:["introductory-statistics-2e","Introductory Statistics"],u1:["university-physics-volume-1","University Physics, volume 1"],u2:["university-physics-volume-2","University Physics, volume 2"],u3:["university-physics-volume-3","University Physics, volume 3"],o:["organic-chemistry","Organic Chemistry"]};
const OWN={chateliers:"Châtelier's",le:"Le",newtons:"Newton's",keplers:"Kepler's",kirchhoffs:"Kirchhoff's",pascals:"Pascal's",bernoullis:"Bernoulli's",archimedes:"Archimedes'",coulombs:"Coulomb's",faradays:"Faraday's",lenzs:"Lenz's",amperes:"Ampère's",einsteins:"Einstein's",bohrs:"Bohr's",youngs:"Young's",cramers:"Cramer's",gausss:"Gauss's",maxwells:"Maxwell's",zaitsevs:"Zaitsev's",earths:"Earth's",dna:"DNA",atp:"ATP",rlc:"RLC",ac:"AC",schrodinger:"Schrödinger",heisenberg:"Heisenberg",bronsted:"Brønsted",lowry:"Lowry",lewis:"Lewis",gibbs:"Gibbs",taylor:"Taylor",maclaurin:"Maclaurin",carnot:"Carnot",doppler:"Doppler",sn1:"SN1",sn2:"SN2",pythagorean:"Pythagorean"};
const srcOf=x=>{const [k,r]=[x.slice(0,x.indexOf(" ")),x.slice(x.indexOf(" ")+1).trim()];
if(k=="u"||k=="w"){const i=r.indexOf(" ");return [r.slice(i+1),r.slice(0,i)]}
if(!BOOK[k])throw Error("source? "+x);
const w=r.replace(/^\d+-\d+-/,"").replace("h-r-diagram","H·R-diagram").split("-").map(a=>OWN[a]||a.replace("·","-")).join(" ");
return ["OpenStax "+BOOK[k][1]+": "+w[0].toUpperCase()+w.slice(1),"https://openstax.org/books/"+BOOK[k][0]+"/pages/"+r]};
const fmt=s=>s.replace(/(k_B|C_d)(?=[A-Za-z])/g,m=>m[0]+"<sub>"+m[2]+"</sub>").replace(/([A-Za-zμρπΦδŽ])_([A-Za-zℓ]+)/g,"$1<sub>$2</sub>").replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g,"<sup>$1</sup>").replace(/\^([\w.−]*\w)/g,"<sup>$1</sup>");
const cells=l=>l.replace(/^\|\s?/,"").split("|").map(c=>c.trim());
const parseText=(txt,exp)=>{const out=[];let e,st;
for(let l of txt.split("\n")){if(!l.trim())continue;l=l.replace(/\|([^\s|](?:[^|]{0,14}[^\s|])?)\|/g,"∣$1∣");
if(l.startsWith("@ ")){const p=cells(l.slice(2));e={head:p,idea:[],parts:[],rule:[],q:[],cls:[],src:[],see:[]};out.push(e);st="lead";continue}
if(l.startsWith("S ")){e.src=l.slice(2).split(" ; ").map(x=>srcOf(x.trim()));continue}
if(/^[VK] /.test(l)){e[l[0]]=cells(l.slice(2));continue}
l=fmt(l);const v=l.slice(2);
if(l.startsWith("## ")){e.parts.push({h:l.slice(3),b:[]});st="part"}
else if(l.startsWith("& "))e.idea.push(v);
else if(l[0]=="|"){const b=e.parts.at(-1).b,t=b.at(-1);const r=cells(l);Array.isArray(t)?t.push(r):b.push([r])}
else if(l.startsWith("= "))e.rule=(i=>[v.slice(0,i).trim(),v.slice(i+1).trim()])(v.lastIndexOf("|"));
else if(l.startsWith("? ")){e.ex=[v,[]]}
else if(l.startsWith("- ")){e.ex?e.ex[1].push(v):(e.steps||(e.steps=[])).push(v)}
else if(l.startsWith("Q "))e.q.push(cells(v));
else if(l.startsWith("L ")){const [t,need,s,c,see,safe]=cells(v);e.lab={t,need:need.replace(/\.$/,""),steps:s.split(" ; "),cols:c.split(", "),see,safe}}
else if(l.startsWith("T "))e.cls.push(v);
else if(l.startsWith("M "))e.mix=v;
else if(exp&&e.lead&&/^[NWAPD] /.test(l))e[l[0]]=v;
else if(st=="lead"&&!e.lead)e.lead=l;
else if(st=="part")e.parts.at(-1).b.push(l);
else throw Error("line? "+l)}
return out};
