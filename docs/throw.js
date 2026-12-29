// Projectile motion. Throw a ball at an angle and see where it lands.
// THROW holds the physics with no page code, so it can be checked on its own. Units: meters, seconds, degrees. Air is ignored.
const THROW={
G:{earth:9.8,moon:1.6,mars:3.7},   // NASA planetary fact sheet, meters per second squared
parts(speed,angle){const a=angle*Math.PI/180;return {x:angle==90?0:speed*Math.cos(a),y:speed*Math.sin(a)}},
time(speed,angle,h,g){const {y}=this.parts(speed,angle);return (y+Math.sqrt(y*y+2*g*h))/g},
at(speed,angle,h,g,t){const p=this.parts(speed,angle);return {x:p.x*t,y:h+p.y*t-g*t*t/2,vx:p.x,vy:p.y-g*t}},
range(speed,angle,h,g){return this.parts(speed,angle).x*this.time(speed,angle,h,g)},
top(speed,angle,h,g){const {y}=this.parts(speed,angle);return h+y*y/(2*g)}
};
if(typeof document!="undefined"&&document.querySelector("#pm")){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const NAME={earth:"Earth",moon:"the Moon",mars:"Mars"},WIDE=[6,9,12,16,20,25,35,45,60,90,130,180,280];
let world="earth",past=[],fly=null,goal=0,aim=false;
const cv=$("#pc"),c=cv.getContext("2d"),ball=new Image;ball.src=$("#pb").src;ball.onload=()=>draw();
const val=id=>+$("#"+id).value,now=()=>({v:val("pv"),a:val("pa"),h:val("ph"),g:THROW.G[world],world});
// The view is wide enough for any angle at this speed, so its size never gives the answer away
const wide=()=>{const o=now(),need=Math.max(THROW.range(o.v,45,o.h,o.g),goal,...past.map(p=>p.r),2)*1.08;return WIDE.find(w=>w>=need)||need};
let W=0,H=0,S=1;const X=x=>54+x*S,Y=y=>H-40-y*S;
const size=()=>{const d=Math.min(2,devicePixelRatio||1),b=cv.clientWidth;if(!b)return;W=b;H=Math.round(Math.max(300,Math.min(480,b*.6)));cv.style.height=H+"px";cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)};
const line=(p,to,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let j=0;j<=60;j++){const q=THROW.at(p.v,p.a,p.h,p.g,to*j/60);j?c.lineTo(X(q.x),Y(q.y)):c.moveTo(X(q.x),Y(q.y))}c.stroke()};
const arrow=(x,y,dx,dy,col)=>{const n=Math.hypot(dx,dy);if(n<5)return;const a=Math.atan2(dy,dx);c.lineCap=c.lineJoin="round";for(const [s,w] of [["#fff",10],[col,5]]){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.moveTo(x+dx-11*Math.cos(a-.5),y+dy-11*Math.sin(a-.5));c.lineTo(x+dx,y+dy);c.lineTo(x+dx-11*Math.cos(a+.5),y+dy-11*Math.sin(a+.5));c.stroke()}};
const tag=(s,x,y,al="center",bg)=>{c.font="600 14px 'Libre Franklin',sans-serif";c.textAlign=al;c.textBaseline="middle";if(bg){const w=c.measureText(s).width;c.fillStyle="#fff";c.fillRect(al=="center"?x-w/2-5:x-5,y-11,w+10,22);c.fillStyle="#10154a"}c.fillText(s,x,y)};
const hot=()=>world=="moon"?"#d8ff3e":"#1730c8";
const draw=()=>{if(!W)size();if(!W)return;const o=now(),w=wide(),ink=world=="moon"?"#fff":"#10154a",high=Math.max(THROW.top(o.v,90,o.h,o.g),...past.map(p=>p.top));
S=Math.min((W-84)/w,(H-90)/high);c.clearRect(0,0,W,H);
c.fillStyle={earth:"#1730c8",moon:"#5a64bb",mars:"#10154a"}[world];c.beginPath();c.moveTo(0,H);c.lineTo(0,H-38);for(let x=0;x<=W+22;x+=22)c.lineTo(x,H-38+(x*7%5)-2);c.lineTo(W+22,H);c.fill();c.strokeStyle="#fff";c.lineWidth=4;c.stroke();
const seen=(W-64)/S,gap=[1,2,5,10,20,50,100,200].find(n=>n*S>=58)||500;c.fillStyle="#fff";for(let m=0;m<=seen;m+=gap){c.fillRect(X(m)-1,H-36,3,8);tag(m?m+" m":"0",X(m),H-16)}
if(goal){const x=X(goal),r=Math.max(9,THROW_NEAR()*S);c.fillStyle="#fff";c.fillRect(x-r-3,H-45,2*r+6,12);c.fillStyle="#d8ff3e";c.fillRect(x-r,H-42,2*r,7);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(x,H-42);c.lineTo(x,H-86);c.stroke();c.fillStyle=hot();c.beginPath();c.moveTo(x,H-86);c.lineTo(x+30,H-76);c.lineTo(x,H-66);c.fill()}
if(o.h){c.fillStyle="#10154a";c.fillRect(X(0)-19,Y(o.h)+13,38,Math.max(0,H-38-Y(o.h)-13))}
past.forEach((p,j)=>{const last=!fly&&j==past.length-1;c.globalAlpha=last?1:.45;c.setLineDash(last?[]:[7,7]);line(p,p.t,last?hot():ink,4);c.setLineDash([]);c.globalAlpha=1});
if(!fly){const a=o.a*Math.PI/180,n=46+o.v*2.4;arrow(X(0),Y(o.h),n*Math.cos(a),-n*Math.sin(a),"#1d4fd0");c.fillStyle="#10154a";tag(o.a+"\u00b0",X(0)+n*Math.cos(a)+(o.a>60?30:10),Y(o.h)-n*Math.sin(a)-14,"center",1)}
let q={x:0,y:o.h};if(fly){const {p,t}=fly;line(p,t,hot(),5);for(let u=0;u<=t;u+=p.t/8){const z=THROW.at(p.v,p.a,p.h,p.g,u);c.fillStyle="#d8ff3e";c.strokeStyle="#10154a";c.lineWidth=1.5;c.beginPath();c.arc(X(z.x),Y(z.y),5,0,7);c.fill();c.stroke()}q=THROW.at(p.v,p.a,p.h,p.g,t)}
else if(past.length&&!aim){const p=past.at(-1),z=THROW.at(p.v,p.a,p.h,p.g,p.t);ballAt(X(z.x),Y(0)-6)}
ballAt(X(q.x),Y(q.y));if(fly){const f=62/Math.max(6,fly.p.v);arrow(X(q.x),Y(q.y),q.vx*f,0,"#0f8f8c");arrow(X(q.x),Y(q.y),0,-q.vy*f,"#1d4fd0")}};
const ballAt=(x,y)=>{if(ball.complete&&ball.naturalWidth)c.drawImage(ball,x-15,y-15,30,30)};
const THROW_NEAR=()=>Math.max(.5,goal*.03);
const f=(n,d=1)=>n.toFixed(d);
const land=p=>{past.push(p);past=past.slice(-5);$("#r1").textContent=f(p.r)+" m";$("#r2").textContent=f(p.top)+" m";$("#r3").textContent=f(p.t)+" s";
let say=`It landed ${f(p.r)} meters away.`;if(goal){const d=p.r-goal;say=Math.abs(d)<=THROW_NEAR()?`Hit! You landed ${f(p.r)} meters away.`:`${f(Math.abs(d))} meters too ${d>0?"far":"short"}. Change one thing and try again.`}$("#pr").textContent=say;
$("#plog").innerHTML=past.slice().reverse().map(q=>`<tr><td>${NAME[q.world].replace("the ","")}</td><td>${q.a}\u00b0</td><td>${q.v} m/s</td><td>${q.h} m</td><td>${f(q.r)} m</td><td>${f(q.top)} m</td><td>${f(q.t)} s</td></tr>`).join("");$("#pt").hidden=false};
const go=()=>{if(fly)return;const o=now();if(past.length&&past[0].world!=world)past=[];const p={...o,t:THROW.time(o.v,o.a,o.h,o.g),r:THROW.range(o.v,o.a,o.h,o.g),top:THROW.top(o.v,o.a,o.h,o.g)};aim=false;
if(still){land(p);draw();return}
const fast=Math.max(1,Math.ceil(p.t/5));$("#pr").textContent=fast>1?`Shown ${fast} times faster than real life.`:"";$("#go").disabled=true;let s=0;const tick=n=>{s||=n;const t=Math.min(p.t,(n-s)/1e3*fast);fly={p,t};if(t>=p.t){fly=null;$("#go").disabled=false;land(p);draw();return}draw();requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const words=()=>{$("#oa").textContent=val("pa")+"\u00b0";$("#ov").textContent=val("pv")+" m/s ("+Math.round(val("pv")*3.6)+" km/h)";$("#oh").textContent=val("ph")?val("ph")+" m above the ground":"from the ground"};
all("#pm input").forEach(e=>e.oninput=()=>{aim=true;words();if(!fly)draw()});
all("[data-w]").forEach(b=>b.onclick=()=>{if(fly||world==b.dataset.w)return;world=b.dataset.w;past=[];if(goal)newGoal();show()});
// A target you can reach from the ground, always a whole number of meters
const newGoal=()=>{const far=THROW.range(20,45,0,THROW.G[world]);let n;do n=Math.round(far*(.15+.75*Math.random()));while(n==goal);goal=n;$("#pr").textContent=`The flag is ${goal} meters away.`};
$("#pg").onclick=()=>{if(fly)return;newGoal();past=[];draw()};$("#px").onclick=()=>{if(fly)return;past=[];goal=0;aim=false;$("#pr").textContent="";$("#plog").innerHTML="";$("#pt").hidden=true;for(const r of ["r1","r2","r3"])$("#"+r).textContent="\u2013";draw()};
$("#go").onclick=go;$("#pp2").onclick=()=>print();
const show=()=>{all("[data-w]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.w==world));$("#pm").dataset.world=world;words();draw()};
// Aim by dragging in the picture
const turn=e=>{const b=cv.getBoundingClientRect(),a=Math.atan2(Y(val("ph"))-(e.clientY-b.top),e.clientX-b.left-X(0))*180/Math.PI;$("#pa").value=Math.round(Math.max(0,Math.min(90,a)));aim=true;words();draw()};
let hold=false;cv.addEventListener("pointerdown",e=>{const b=cv.getBoundingClientRect();if(fly||Math.hypot(e.clientX-b.left-X(0),e.clientY-b.top-Y(val("ph")))>130)return;hold=true;cv.setPointerCapture(e.pointerId);turn(e)});cv.addEventListener("pointermove",e=>hold&&turn(e));for(const x of ["pointerup","pointercancel"])cv.addEventListener(x,()=>hold=false);
cv.addEventListener("touchstart",e=>{const b=cv.getBoundingClientRect(),q=e.touches[0];if(Math.hypot(q.clientX-b.left-X(0),q.clientY-b.top-Y(val("ph")))<130)e.preventDefault()},{passive:false});
addEventListener("resize",()=>{size();draw()});document.fonts?.ready.then(()=>draw());size();show();
}
