// Builds the site into docs/. Run: node src/build.mjs
import fs from "node:fs"; import path from "node:path";
const D=path.dirname(new URL(import.meta.url).pathname), OUT=path.join(D,"../docs");
const rd=f=>fs.readFileSync(path.join(D,f),"utf8");
const {SITE,EMAIL,PACK,FACEBOOK}=JSON.parse(rd("config.json"));   // public address of the site, contact email or "", classroom pack link or ""
const {TOPICS,EPISODES}=new Function(rd("episodes.js")+";return {TOPICS,EPISODES}")();
const SEO=JSON.parse(rd("seo.json"));   // search title, search description and picture description of each story
const POSTED={"solar-system-to-scale":"2026-12-28"};   // when each video was posted
const PUBLISHED="2026-12-28", TODAY=new Date(Date.now()+8*36e5).toISOString().slice(0,10);
const SCALE=new Function(rd("scale.js")+";return SCALE")();
const esc=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
let R="";
const tear=(n,c)=>`<svg class="tear" style="color:${c}" aria-hidden="true"><use href="#t${n}"/></svg>`;
const img=(f,x="")=>`<img src="${R}img/${f}" ${x}>`;
const strip=t=>`<span class="strip">${t}</span>`;
const label=e=>(e.video?(e.special||"Episode "+e.n)+", ":"")+TOPICS[e.topic];
const text=e=>esc((e.title+" "+e.dek+" "+e.body.join(" ")).toLowerCase());
const card=(e,f=false)=>`<li${f===true?` data-topic="${e.topic}" data-text="${text(e)}"`:""}><a class="card" href="${R}${e.id}/">${img(e.pic.replace(".webp","-s.webp"),'alt="" loading="lazy" width="360" height="640"')}<h3>${e.title}</h3><small>${label(e)}</small></a></li>`;
const facts=e=>`<ul class="facts">${e.facts.map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join("")}</ul>`;
const player=e=>`<div class="phone">${e.video?`<video controls playsinline preload="none" poster="${R}img/${e.pic}" src="${R}img/${e.video}" aria-label="${esc(e.title)}"></video>`:img(e.pic,`alt="${esc(SEO[e.id][2])}" width="540" height="960"`)}</div>`;
const scale=()=>`<section class="scale" aria-label="Solar system scale tool"><h3 style="font-size:26px">Pick a ball to be the Sun</h3><div class="tools">${SCALE.BALLS.map((b,i)=>`<button data-b="${i}" aria-pressed="${i==2}">${b[0]}</button>`).join("")}</div><div id="st" aria-live="polite">${SCALE.scaleT(2)}</div></section>`;
const head=(cls,h,lead,im,t=1,back="")=>`<header class="band top ${cls} page"><div class="in hd"><div>${back}<h1>${strip(h)}</h1><p class="lead">${lead}</p></div>${im?img(im,'alt=""'):""}</div>${tear(t,"var(--bg)")}</header>`;
const mail=`<p class="email"><a href="mailto:${EMAIL}">${EMAIL}</a></p>`;

const home=()=>{const e=EPISODES[0];return `<section class="hero dark x-night band">
${["h-sun c-sun","h-jup c-jupiter","h-earth c-earth","h-moon c-moon","h-as c-astro","h-ev c-everest","h-ball c-ball","h-tv c-tv"].map(x=>x.split(" ")).map(([c,f])=>img(f+".webp",`class="${c}" alt=""`)).join("")}
<div class="mid"><h1 class="name">${img("t-gupit.webp",'alt="Gupit" width="760" height="206"')}${img("t-science.webp",'alt="Science" width="760" height="137"')}</h1><p class="tag">${strip("Big science, cut down to size.")}</p><a class="btn" href="episodes/">See the episodes</a></div>${tear(1,"var(--sky)")}</section>
<section class="band sky"><div class="in feat">${player(e)}<div><h2>${e.title}</h2><p class="lead" style="margin:0">${e.dek}</p>${facts(e)}<a class="btn y" href="${e.id}/">Read the story</a></div></div></section>
<section class="band"><div class="in"><div class="head"><h2>One question at a time</h2><a href="episodes/" style="font-weight:700">See all ${EPISODES.length}</a></div><ul class="grid">${[13,11,5,7,12,3,9,8].map(n=>card(EPISODES.find(x=>x.n==n))).join("")}</ul></div></section>
<section class="band x-yellow" style="padding-bottom:clamp(80px,10vw,140px)"><div class="in two tool2"><div><h2 style="margin-bottom:16px">Build a solar system in your street</h2><p style="font-size:19px">Put a ball on the ground and call it the Sun. Here is how big each planet would be, and how far you would have to walk to reach it.</p>${img("c-ball.webp",'alt="" style="width:min(56%,260px);margin:26px auto 0"')}</div>${scale()}</div>${tear(3,"var(--navy)")}</section>`};

const eps=()=>{const used=Object.entries(TOPICS).filter(([k])=>EPISODES.some(e=>e.topic==k));return head("x-teal","Episodes","One big question each, with the short answer, the numbers and where they come from.","c-dino.webp",2)+`<section class="band" style="padding-top:24px"><div class="in"><label for="q" style="font-weight:700">Search</label><input type="search" id="q" placeholder="Try volcano, light or iron"><div class="tools">${[["all","All"],...used].map(([k,v])=>`<button data-t="${k}" aria-pressed="${k=="all"}">${v}</button>`).join("")}</div><ul class="grid" id="ls">${EPISODES.map(e=>card(e,true)).join("")}</ul><p id="none" hidden>Nothing here matches yet. Try another word.</p></div></section>`};

const COL={space:"dark x-night",earth:"x-sky",atoms:"x-orange",life:"x-teal",air:"x-sky",people:"x-yellow"};
const art=e=>{const more=EPISODES.filter(x=>x!=e).sort((a,b)=>(b.topic==e.topic)-(a.topic==e.topic)).slice(0,4);
return `<article>${head(COL[e.topic],e.title,e.dek,e.cut,2,`<a class="back" href="../episodes/">All episodes</a>`)}<div class="band" style="padding-top:24px"><div class="in art"><div class="txt">${facts(e)}${e.body.map(p=>`<p>${p}</p>`).join("")}${e.tool?scale():""}${e.tool&&PACK?`<h2 style="font-size:28px;margin-top:34px">Do this with a class</h2><p>Our printable pack for ages 11 to 14 has two lessons, planet cards at model size, student sheets and a Sun poster. <a href="${PACK}">See the pack on Gumroad</a>, from $5.</p>`:""}<section class="src"><h2 style="font-size:22px">Where this comes from</h2><ul>${e.src.map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join("")}</ul>${e.calc?`<p>${e.calc}</p>`:""}</section></div><aside>${player(e)}</aside></div></div></article><section class="band" style="padding-top:0"><div class="in"><h2 style="font-size:30px;margin-bottom:22px">Cut another one</h2><ul class="grid">${more.map(x=>card(x)).join("")}</ul></div></section>`};

const wrap=b=>`<section class="band page" style="padding-top:20px"><div class="in">${b}</div></section>`;
const about=()=>head("dark x-night","Science you can picture","Gupit Science takes one big idea at a time and cuts it down to something you can hold.","c-sat.webp")+wrap(`<div class="two" style="align-items:start"><div class="txt"><p>Numbers like 4.5 billion years or 40 trillion kilometers are true, and almost impossible to feel. So we turn them into a basketball, a calendar or an old television, and tell the story in about a minute.</p><p>Gupit means cut. Everything on screen is made to look snipped from old magazines, and the narrator is a computer-made voice.</p><h2>How an episode is made</h2><p>We start from a question. We write our own script, check the facts against their sources, and do the arithmetic for the comparisons ourselves. If scientists are not sure yet, we say so.</p>${EMAIL?`<h2>Found a mistake?</h2><p>Please tell us, and we will correct the page.</p>${mail}`:""}</div>${img("c-book.webp",'alt="Paper cut-out of an old notebook labeled M. Curie, Paris, 1897 to 1900" style="margin:auto;max-width:min(80%,340px);transform:rotate(3deg)"')}</div>`);
const work=()=>head("x-orange","Work with us","We turn published science into paper cut-out art, and we list our sources. We would like to work with brands, museums, schools and publishers who want people to understand something, and remember it.","c-atom.webp")+wrap(`<div class="cols"><div><h3>Sponsor an episode</h3><p>Your name on a one-minute video and its page. We choose the facts and check them, and the sponsorship is always labeled.</p></div><div><h3>Commission a video explainer</h3><p>You have a hard idea to explain. We write it, cut it and voice it in the same paper style.</p></div><div><h3>Teach with it</h3><p>Tell us which episode would help your class, and what you would need to use it.${PACK?` Our first <a href="${PACK}">printable classroom pack</a> is on Gumroad.`:""}</p></div></div><div class="two"><div class="txt"><h2 style="margin-top:0">Choosing topics</h2><p>We have the right to decline a topic.</p>${EMAIL?`<h2>Start a conversation</h2>${mail}`:""}</div>${img("c-bear.webp",'alt="Paper cut-out of a teddy bear" style="margin:auto;max-width:min(60%,250px)"')}</div>`);
const priv=()=>head("dark x-night","Privacy","What we collect, in plain words.","")+wrap(`<div class="txt"><h2>If you only read or watch</h2><p>We do not ask for your name, set cookies or count visits. The site is hosted by GitHub, which <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">logs the IP address of visitors for security</a>. We do not use those logs.</p>${EMAIL?`<h2>If you write to us</h2><p>We see your email address and whatever you tell us. We use it to answer you, and we do not sell it or add you to a list. You can ask us to delete it at the same address.</p>${mail}`:""}<h2>Links</h2><p>Our sources are on other websites, which have their own privacy rules.${PACK?" Our classroom pack is sold on Gumroad, which handles the payment and your details under its own rules.":""}</p><p>Last changed December 28, 2026.</p></div>`);

const ver=Date.now().toString(36);
const doc=(dir,title,desc,body,cur,type="website",ld="",share="share.jpg")=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${dir===null?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${SITE}${dir}">`}
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Gupit Science"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${dir||""}"><meta property="og:image" content="${SITE}img/${share}"><meta name="twitter:card" content="summary_large_image">
${body.includes("hero dark")||body.includes("x-night")?`<link rel="preload" as="image" fetchpriority="high" href="${R}img/x-night.webp">`:""}<link rel="preload" as="font" type="font/woff2" crossorigin href="${R}fonts/anton.woff2"><link rel="icon" href="${R}img/icon.png"><link rel="stylesheet" href="${R}style.css?${ver}">${ld}</head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${rd("tears.svg")}</svg>
<nav class="dark" aria-label="Main"><div class="in"><a class="logo" href="${R||"./"}" aria-label="Gupit Science, home">${img("t-gupit-s.webp",'alt="" width="760" height="206"')}${img("t-science-s.webp",'alt="" width="760" height="137"')}</a><button id="mb" aria-expanded="false" aria-controls="ln">Menu</button><div class="links" id="ln">${[["episodes","Episodes"],["about","About"],["work-with-us","Work with us"]].map(([k,v])=>`<a href="${R}${k}/"${cur==k?' aria-current="page"':""}>${v}</a>`).join("")}</div></div></nav>
<main>${body}</main>
<footer class="dark band foot"><div class="in"><div><b>Gupit Science</b><p>Big science, cut down to size.</p><p>By Kwento Video Studio</p></div><div><a href="${R}episodes/">Episodes</a><a href="${R}about/">About</a>${FACEBOOK?`<a href="${FACEBOOK}">Facebook</a>`:""}</div><div><a href="${R}work-with-us/">Work with us</a><a href="${R}privacy/">Privacy</a></div></div></footer>
<script src="${R}scale.js?${ver}"></script><script src="${R}site.js?${ver}"></script></body></html>`;
const put=(f,s)=>{f=path.join(OUT,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
for(const f of fs.readdirSync(OUT))if(!["img","fonts"].includes(f))fs.rmSync(path.join(OUT,f),{recursive:true});
const urls=[""];
put("index.html",doc("","Gupit Science: big science, cut down to size","Big science questions answered in about a minute with paper cut-outs. Short stories, real numbers and the sources behind them.",home(),"","website",`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"Gupit Science",url:SITE})}</script>`));
R="../";
const pg=(d,t,desc,b,c=d,...x)=>{urls.push(d+"/");put(d+"/index.html",doc(d+"/",t,desc,b,c,...x))};
pg("episodes","Episodes | Gupit Science","Browse every Gupit Science story by topic, from space and atoms to the Earth under your feet.",eps());
pg("about","About | Gupit Science","How Gupit Science turns big, hard-to-feel numbers into paper cut-out stories you can picture.",about());
pg("work-with-us","Work with us | Gupit Science","Sponsor an episode, commission a video explainer, or teach with Gupit Science.",work());
pg("privacy","Privacy | Gupit Science","What Gupit Science collects from visitors, in plain words.",priv());
const org={"@type":"Organization",name:"Gupit Science",url:SITE,logo:SITE+"img/icon.png",...(FACEBOOK?{sameAs:[FACEBOOK]}:{})};
const json=o=>`<script type="application/ld+json">${JSON.stringify(o)}</script>`;
for(const e of EPISODES){const [t,d]=SEO[e.id],u=SITE+e.id+"/",share=`share-${e.id}.jpg`;
pg(e.id,t,d,art(e),"episodes","article",json({"@context":"https://schema.org","@graph":[
{"@type":"Article",headline:e.title,description:d,url:u,image:SITE+"img/"+share,datePublished:PUBLISHED,author:org,publisher:org,citation:e.src.map(s=>s[1])},
{"@type":"BreadcrumbList",itemListElement:[["Episodes",SITE+"episodes/"],[e.title,u]].map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))},
...(e.video?[{"@type":"VideoObject",name:e.title,description:d,thumbnailUrl:SITE+"img/"+share,contentUrl:SITE+"img/"+e.video,uploadDate:POSTED[e.id]+"T12:00:00+08:00",duration:"PT1M5S"}]:[])]}),share)}
R=new URL(SITE).pathname;
put("404.html",doc(null,"Page not found | Gupit Science","This page was cut out.",head("dark x-night","This page was cut out","Try the episodes instead.","c-astro.webp")+wrap(`<a class="btn" href="${R}episodes/">See the episodes</a>`),""));
put("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("")}</urlset>`);
put("robots.txt",`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);put(".nojekyll","");
const host=new URL(SITE).hostname; if(!host.endsWith("github.io"))put("CNAME",host+"\n");
for(const f of ["style.css","site.js","scale.js"])put(f,rd(f));
console.log(urls.length,"pages");
