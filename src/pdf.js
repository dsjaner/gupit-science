// Makes the worksheet PDFs: node src/pdf.js [part of a file name]. Needs Playwright (set PLAYWRIGHT to its folder) and pypdf for the whole-subject files.
const {chromium}=require(process.env.PLAYWRIGHT||"playwright"),{execFileSync}=require("child_process"),fs=require("fs"),path=require("path"),os=require("os");
(async()=>{const T=fs.mkdtempSync(path.join(os.tmpdir(),"sheets-")),OUT=path.join(__dirname,"../docs/worksheets"),only=process.argv[2]||"";
execFileSync("node",[path.join(__dirname,"build.mjs")],{env:{...process.env,SHEETS:T}});fs.mkdirSync(OUT,{recursive:true});
const b=await chromium.launch(),fs_=fs.readdirSync(T).filter(f=>f.includes(only));
const foot=`<div style="font:8px sans-serif;width:100%;padding:0 15mm;display:flex;justify-content:space-between;color:#10154a"><span>gupitscience.com</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;
await Promise.all([0,1,2,3].map(async w=>{const p=await b.newPage();for(let i=w;i<fs_.length;i+=4){await p.goto("file://"+T+"/"+fs_[i]);await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:path.join(OUT,fs_[i].replace(".html",".pdf")),format:"A4",tagged:true,margin:{top:"13mm",bottom:"15mm",left:"15mm",right:"15mm"},displayHeaderFooter:true,headerTemplate:"<span></span>",footerTemplate:foot,printBackground:true})}}));
await b.close();
const all=fs.readdirSync(T).map(f=>f.replace(".html",".pdf"));
for(const s of ["math","physics","chemistry","biology","human-body","geology","oceanography","astronomy"]){if(only&&!only.startsWith(s))continue;const order=JSON.parse(fs.readFileSync(path.join(OUT,"order.json")))[s].map(f=>path.join(OUT,f));
execFileSync("python3",["-c","import sys,pypdf\nw=pypdf.PdfWriter()\nfor f in sys.argv[2:]: w.append(f)\nw.compress_identical_objects()\nw.write(sys.argv[1])",path.join(OUT,`all-${s}-worksheets.pdf`),...order])}
fs.rmSync(path.join(OUT,"order.json"));fs.rmSync(T,{recursive:true});console.log(all.length,"units")})();
