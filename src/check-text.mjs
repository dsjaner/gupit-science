import fs from "fs";const S=new URL('.',import.meta.url).pathname; // Checks the text files before a build: node src/check-text.mjs
const {parseText,UNITS,COURSES}=new Function(fs.readFileSync(S+'compact.js','utf8')+fs.readFileSync(S+'units.js','utf8')+';return {parseText,UNITS,COURSES}')();
const old=[...(fs.readFileSync(S+'lessons-a.js','utf8')+fs.readFileSync(S+'lessons-b.js','utf8')).matchAll(/\{id:"([^"]+)",s:"(\w+)"/g)].map(m=>[m[1],m[2]]);
const ids=new Map(old);let bad=0;const P=m=>{console.log(m);bad++};const C=new Set();
for(const s of ['math','physics','chemistry','biology','anatomy','geology','oceanography','astronomy'])for(const e of parseText(fs.readFileSync(S+'lessons/'+s+'.txt','utf8'))){const [id,g,c,t]=e.head;if(ids.has(id))P('dup '+id);ids.set(id,s);c.split(', ').forEach(x=>C.add(x));
if(e.head.length!=4||e.idea.length<1||e.parts.length<2||e.rule.length!=2||!e.ex||e.ex[1].length<2||e.q.length!=3||e.q.some(q=>q.length!=2)||!e.lab||!e.lab.see||e.lab.steps.length<3||e.cls.length!=2||!e.mix||!e.src.length||!e.lead)P([id,e.idea.length,e.parts.length,e.rule.length,e.q.map(q=>q.length),e.lab?.steps.length,e.cls.length,!!e.mix,e.src.length].join(' '));
for(const p of e.parts)for(const b of p.b)if(Array.isArray(b)&&b.some(r=>r.length>b[0].length))P(id+' row '+JSON.stringify(b.find(r=>r.length>b[0].length)));
for(const p of e.parts)if(p.b.some(x=>typeof x=='string'&&/^[A-Z] /.test(x)&&!/^[AI] /.test(x)))P(id+' '+p.b.find(x=>typeof x=='string'&&/^[A-Z] /.test(x)));}
const D=parseText(fs.readFileSync(S+'deeper/college.txt','utf8')),dd=new Set(D.map(e=>e.head[0]));
for(const e of D){if(e.head.length!=4||e.q.length!=3||e.q.some(q=>q.length!=2)||e.rule.length!=2||!e.ex||!e.src.length)P('deep '+e.head[0]+' '+e.q.map(q=>q.length));for(const p of e.parts)for(const b of p.b)if(Array.isArray(b)&&b.some(r=>r.length>b[0].length))P(e.head[0]+' row '+JSON.stringify(b.find(r=>r.length>b[0].length)))}
const seen=new Set();for(const [s,us] of Object.entries(UNITS))for(const [u,i,d] of us){for(const x of i.split(' ')){if(ids.get(x)!=s)P('unit '+x);seen.add(x)}for(const x of d.split(' '))if(!dd.has(x))P('deepid '+x)}
for(const x of ids.keys())if(!seen.has(x))P('not in unit '+x);
const E=parseText(fs.readFileSync(S+'experiments.txt','utf8'),1);for(const e of E){if(!e.N||!e.steps||!e.W||!e.A||!e.P||e.V?.length!=4||!ids.has(e.K?.[0].split('/')[1])||!e.lead)P('exp '+e.head[0]+' '+Object.keys(e))}
console.log([...C].filter(c=>!COURSES.includes(c)),ids.size,D.length,E.length,'bad',bad)
