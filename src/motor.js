// Motor and generator. One coil between two magnets: turn it and it makes a voltage, or feed it a current and it turns.
// MOTOR holds the physics with no page code, so it can be checked on its own. Units: volts, amperes, teslas, seconds, radians.
const MOTOR={
AREA:.01,        // a coil 10 cm by 10 cm, in square meters
OHMS:3,DRAG:.4/3,INERTIA:.08,   // the motor's coil and axle: made-up but steady values, slow enough to watch
k(turns,tesla){return turns*tesla*this.AREA},
// angle: how far the coil has turned counterclockwise from lying flat along the field. pole: 1 with north on the left, -1 with north on the right.
// Volts are positive when they push current away from you in the wire marked A.
volts(k,pole,speed,angle){return k*pole*speed*Math.cos(angle)},
peak(k,speed){return Math.abs(k*speed)},
// The commutator swaps the wires every half turn, so the current in the right-hand wire always flows the same way.
current(k,pole,battery,speed,angle){return (battery-pole*k*speed*Math.abs(Math.cos(angle)))/this.OHMS},
step(s,k,pole,battery,dt){const i=this.current(k,pole,battery,s.speed,s.angle),turn=k*pole*i*Math.abs(Math.cos(s.angle));
s.speed+=(turn-this.DRAG*s.speed)/this.INERTIA*dt;s.angle+=s.speed*dt;return i}
};
if(typeof document!="undefined"&&document.querySelector("#mg")){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],TAU=2*Math.PI,TOP=1.5;
let mode="gen",pole=1,batt=1,run=!matchMedia("(prefers-reduced-motion: reduce)").matches,grab=null,last=0,t=0,heat=0,flow=0,i=0,v=0,note=0;
const s={angle:.5,speed:0},plot=[];
const val=id=>+$("#"+id).value,k=()=>MOTOR.k(val("mt"),val("mb2")/10);
// A simple slanted view: x to the right, y up, z away from you
const P=(x,y,z)=>[330+x+z*.42,178-y-z*.3],pt=a=>a.map(n=>n.toFixed(1)).join(" "),poly=a=>"M"+a.map(pt).join("L")+"Z";
const set=(id,o)=>{const e=$("#"+id);for(const n in o)e.setAttribute(n,o[n])};
const D=70,W=112,H=62,GAP=140,RAD=88;
const block=(x)=>({f:poly([P(x,-H,-D),P(x+W,-H,-D),P(x+W,H,-D),P(x,H,-D)]),t:poly([P(x,H,-D),P(x+W,H,-D),P(x+W,H,D),P(x,H,D)]),s:poly([P(x+W,-H,-D),P(x+W,H,-D),P(x+W,H,D),P(x+W,-H,D)])});
for(const [n,x] of [["l",-GAP-W],["r",GAP]]){const b=block(x);for(const f in b)set("m"+n+f,{d:b[f]});const [a,c]=P(x+W/2,0,-D);set("m"+n+"n",{x:a,y:c+22})}
const field=()=>{const N=pole>0;for(const [n,north] of [["l",N],["r",!N]]){$("#m"+n).setAttribute("class",north?"north":"south");$("#m"+n+"n").textContent=north?"N":"S"}
$("#fld").innerHTML=[-40,0,40].map(y=>{const a=P(-GAP+8,y,0),b=P(GAP-14,y,0),[p,q]=N?[a,b]:[b,a],d=N?-11:11;return `<path d="M${pt(p)}L${pt(q)}M${q[0]+d} ${q[1]-7}L${pt(q)}L${q[0]+d} ${q[1]+7}"/>`}).join("")};
const arrow=(x,y,z,up)=>{const [a,b]=P(x,y,z),e=b-up,d=Math.sign(up)*9;return Math.abs(up)<4?"":`M${a} ${b}L${a} ${e}M${a-8} ${e+d}L${a} ${e}L${a+8} ${e+d}`};
const draw=()=>{const c=Math.cos(s.angle),n=Math.sin(s.angle),A=[RAD*c,RAD*n],B=[-A[0],-A[1]];
const loop=[P(...A,-D),P(...A,D),P(...B,D),P(...B,-D)];
set("coil",{d:poly(loop)});set("coil2",{d:poly(loop)});set("face",{d:poly(loop)});
const e=$("#coil"),L=e.getTotalLength();let dots="";
if(Math.abs(i)>.01)for(let j=0;j<14;j++){const q=e.getPointAtLength((((j/14+flow)%1+1)%1)*L);dots+=`<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="5"/>`}
$("#dots").innerHTML=dots;
// The push on each long wire: current times field. Shown in the motor, where the pushes do the turning.
const f=mode=="mot"?-i*pole*k()*70:0,cap=x=>Math.max(-58,Math.min(58,x));
set("push",{d:arrow(...A,0,cap(f))+arrow(...B,0,cap(-f))});
for(const [id,w] of [["tagA",A],["tagB",B]]){const [x,y]=P(w[0]*1.24,w[1]*1.24,-D-12);set(id,{x,y:y+8})}
const g=Math.min(1,heat/2.4);set("glow",{opacity:(g*.95).toFixed(3),r:(26+g*46).toFixed(1)});set("glass",{fill:`rgb(${Math.round(251+4*g)},${Math.round(248-20*g)},${Math.round(240-130*g)})`});
const cv=$("#gr"),x=cv.getContext("2d"),w=cv.width=Math.round(cv.clientWidth*2)||1200,h=cv.height=320,top=mode=="gen"?6:1.5;x.clearRect(0,0,w,h);x.lineWidth=2;x.strokeStyle="rgba(16,21,74,.35)";x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();
x.strokeStyle="#1730c8";x.lineWidth=6;x.lineJoin="round";x.beginPath();plot.forEach(([a,b],j)=>{const X=w-(t-a)/6*w,Y=h/2-Math.max(-1,Math.min(1,b/top))*(h/2-8);j?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();x.fillStyle="#10154a";x.font="600 "+Math.round(15*w/cv.clientWidth)+"px sans-serif";x.textBaseline="top";const u=mode=="gen"?" V":" turns a second";x.fillText("+"+top+u,10,8);x.textBaseline="bottom";x.fillText("\u2212"+top+u,10,h-8)};
const say=()=>{const r=Math.abs(s.speed)/TAU;
if(mode=="gen"){$("#o1").textContent=(Math.abs(v)<.005?0:v).toFixed(2)+" V";$("#o2").textContent=MOTOR.peak(k(),s.speed).toFixed(2)+" V";$("#o3").textContent=r.toFixed(2)}
else{$("#o1").textContent=r.toFixed(2);$("#o2").textContent=r<.01?"stopped":s.speed>0?"counterclockwise":"clockwise";$("#o3").textContent=Math.abs(i).toFixed(2)+" A"}};
const step=dt=>{t+=dt;
if(mode=="gen"){if(!grab)s.speed+=(val("ms")*TAU-s.speed)*Math.min(1,dt*5);if(!grab)s.angle+=s.speed*dt;v=MOTOR.volts(k(),pole,s.speed,s.angle);i=v;heat=Math.sqrt(heat*heat+(v*v-heat*heat)*Math.min(1,dt/.35))}
else{i=0;const n=8;for(let j=0;j<n;j++)i=MOTOR.step(s,k(),pole,batt*val("mv"),dt/n);v=0;heat=0;i*=-Math.sign(Math.cos(s.angle))}
flow+=Math.max(-.5,Math.min(.5,i*.16))*dt;plot.push([t,mode=="gen"?v:s.speed/TAU]);while(plot.length&&plot[0][0]<t-6.1)plot.shift()};
const tick=now=>{const dt=Math.min(.05,(now-last)/1e3||0);last=now;if(run||grab)step(dt);draw();if(now-note>150){note=now;say()}requestAnimationFrame(tick)};
const words=()=>{$("#vb").textContent=["","weak","medium","strong"][val("mb2")]+" ("+(val("mb2")/10).toFixed(1)+" T)";$("#vt").textContent=val("mt")+" turns";$("#vs").textContent=val("ms")==0?"stopped":val("ms").toFixed(2)+" turns a second";$("#vv").textContent=val("mv")==0?"off":val("mv").toFixed(1)+" volts"};
const show=()=>{all("[data-g]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.g==mode));all("[data-in]").forEach(e=>e.toggleAttribute("hidden",e.dataset.in!=mode));
$("#mg").dataset.mode=mode;$("#pp").textContent=run?"Pause":"Play";$("#l1").textContent=mode=="gen"?"Voltage now":"Turns a second";$("#l2").textContent=mode=="gen"?"Highest voltage":"Direction";$("#l3").textContent=mode=="gen"?"Turns a second":"Current in the coil";
$("#gl").textContent=mode=="gen"?"Voltage over the last 6 seconds":"Speed over the last 6 seconds (above the line is counterclockwise)";$("#pos").textContent=batt>0?"+":"\u2212";$("#neg").textContent=batt>0?"\u2212":"+";
words();field();draw();say()};
all("[data-g]").forEach(b=>b.onclick=()=>{if(mode==b.dataset.g)return;mode=b.dataset.g;plot.length=0;heat=0;i=v=0;if(mode=="mot"){s.speed=0;s.angle=.5}show()});
all("#mg input").forEach(e=>e.oninput=words);
$("#fm").onclick=()=>{pole=-pole;show()};$("#fb").onclick=()=>{batt=-batt;show()};$("#pp").onclick=()=>{run=!run;show()};$("#mp").onclick=()=>print();
// Turn the coil by hand in the generator
const svg=$("#sc"),at=e=>{const m=svg.getScreenCTM().inverse(),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return Math.atan2(178-q.y,q.x-330)};
$("#hand").addEventListener("pointerdown",e=>{if(mode!="gen")return;e.preventDefault();$("#hand").setPointerCapture(e.pointerId);grab={a:at(e),n:performance.now()};s.speed=0});
$("#hand").addEventListener("pointermove",e=>{if(!grab)return;const a=at(e),n=performance.now(),d=Math.atan2(Math.sin(a-grab.a),Math.cos(a-grab.a)),dt=Math.max(.008,(n-grab.n)/1e3);s.angle+=d;const w=Math.max(-TOP*TAU,Math.min(TOP*TAU,d/dt));s.speed+=(w-s.speed)*.4;grab={a,n}});
setInterval(()=>{if(grab&&performance.now()-grab.n>90)s.speed*=.5},60);
for(const x of ["pointerup","pointercancel","lostpointercapture"])$("#hand").addEventListener(x,()=>grab=null);
let slow=0;setInterval(()=>{slow=run&&mode=="mot"&&val("mv")>0&&Math.abs(s.speed)<.12?slow+1:0;$("#stuck").hidden=slow<8},300);
show();requestAnimationFrame(n=>{last=n;tick(n)});
}
