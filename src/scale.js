// The solar system shrunk to the ball you pick.
const SCALE=(()=>{
// distances in million km, sizes in km (NASA planetary fact sheet)
const SUN=1392700, P=[["Mercury",57.9,4879,"#a9a19a"],["Venus",108.2,12104,"#e8c27a"],["Earth",149.6,12756,"#3f8ee0"],["Mars",228,6792,"#d8582f"],["Jupiter",778.5,142984,"#d9975a"],["Saturn",1432,120536,"#e8cf8d"],["Uranus",2867,51118,"#8fdcec"],["Neptune",4515,49528,"#3a62e0"]];
const BALLS=[["Ping-pong ball",4],["Tennis ball",6.7],["Basketball",24],["Exercise ball",65]];
const nf=(v,d=0)=>v.toLocaleString("en-US",{maximumFractionDigits:d});
const dist=m=>m>=1000?nf(m/1000,m>=1e5?0:1)+" km":nf(m,m<10?1:0)+" m", size=mm=>mm>=10?nf(mm/10,1)+" cm":nf(mm,mm<1?2:1)+" mm";
const row=(p,cm)=>[dist(p[1]*1e6/SUN*cm/100),size(p[2]/SUN*cm*10)];
const scaleT=i=>{const[c,cm]=BALLS[i],star=4.24*9.4607e12/SUN*cm/1e5;return`<table><thead><tr><th>Planet</th><th>Its width</th><th>From the ball</th></tr></thead><tbody>${P.map(p=>{const r=row(p,cm);return`<tr><td>${p[0]}</td><td>${r[1]}</td><td>${r[0]}</td></tr>`}).join("")}</tbody></table><p style="margin:14px 0 0">And the nearest star after the Sun is</p><div class="big">${nf(Math.round(star/50)*50)} km away</div>`};
return {BALLS,scaleT};
})();
