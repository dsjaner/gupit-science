// Shows prices in the visitor's currency. The country comes from the device's own time zone, and nothing is sent anywhere.
{
const F=/*RATES*/null,has=(o,x)=>Object.keys(o).find(k=>(" "+o[k]+" ").includes(" "+x+" "));
const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"",place=/\//.test(tz)&&!/^Etc\//.test(tz);
const land=(navigator.language||"").match(/-([A-Z]{2})\b/)?.[1];
const cur=place?has(F.zones,tz):land&&has(F.lands,land);
if(cur&&Date.now()-Date.parse(F.date)<45*864e5){
const say=usd=>{const v=usd*F.rate[cur],n=v<10?Math.round(v*10)/10:v<1000?Math.round(v):+v.toPrecision(3),d=v<10?2:0;return new Intl.NumberFormat("en",{style:"currency",currency:cur,minimumFractionDigits:d,maximumFractionDigits:d}).format(n)};
document.querySelectorAll("[data-usd]").forEach(e=>{e.textContent=`about ${say(+e.dataset.usd)} (US$${e.dataset.usd})`});
document.querySelectorAll(".fx").forEach(e=>{e.textContent=`The price is set in US dollars. We converted it at the ${new Date(F.date+"T12:00:00Z").toLocaleDateString("en",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})} rate, so what you pay may differ a little.`;e.hidden=false});
}}
