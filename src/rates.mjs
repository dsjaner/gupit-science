// Refreshes src/rates.json, the exchange rates behind the prices shown in a visitor's own currency.
// Run: node src/rates.mjs && node src/build.mjs. The site goes back to US dollars only when the rates are over 45 days old.
// Rates: @fawazahmed0/currency-api on npm. Country currencies: country-to-currency on npm. Time zones: this computer's tz database.
import fs from "node:fs";import os from "node:os";import path from "node:path";import {execFileSync as run} from "node:child_process";
const D=import.meta.dirname,T=fs.mkdtempSync(path.join(os.tmpdir(),"rates-"));
const get=n=>{const d=path.join(T,n.replace(/\W/g,"-"));fs.mkdirSync(d);const f=run("npm",["pack","-s",n,"--pack-destination",d]).toString().trim().split("\n").pop();run("tar",["xzf",path.join(d,path.basename(f)),"-C",d]);return path.join(d,"package")};
const {date,usd}=JSON.parse(fs.readFileSync(path.join(get("@fawazahmed0/currency-api"),"v1/currencies/usd.json"),"utf8"));
const lib=fs.readFileSync(path.join(get("country-to-currency"),"index.js"),"utf8");
const cc=Object.fromEntries([...lib.matchAll(/\b([A-Z]{2})"?:\s*"([A-Z]{3})"/g)].map(m=>[m[1],m[2]]));
// Places where the official and the everyday rate are far apart, so a converted price would mislead
const skip=new Set("KPW IRR SYP LBP CUP SSP VES VED ZWG ZWL MMK YER SDG".split(" "));
const Z="/usr/share/zoneinfo/",zone={};
for(const l of fs.readFileSync(Z+"zone.tab","utf8").split("\n"))if(l&&l[0]!="#"){const [c,,z]=l.split("\t");zone[z]=c}
for(const l of fs.readFileSync(Z+"tzdata.zi","utf8").split("\n"))if(l.startsWith("L ")){const [,to,from]=l.split(" ");if(!zone[from]&&zone[to]&&from.includes("/"))zone[from]=zone[to]}
const rate={},zones={},lands={};
const ok=c=>{const k=cc[c];return k&&k!="USD"&&!skip.has(k)&&usd[k.toLowerCase()]?k:""};
for(const [z,c] of Object.entries(zone)){const k=ok(c);if(k){(zones[k]??=[]).push(z);rate[k]=+usd[k.toLowerCase()].toPrecision(5)}}
for(const c in cc){const k=ok(c);if(k){(lands[k]??=[]).push(c);rate[k]=+usd[k.toLowerCase()].toPrecision(5)}}
if(!(rate.PHP>30&&rate.PHP<120&&rate.EUR>.5&&rate.EUR<1.6&&Object.keys(rate).length>100))throw Error("These rates look wrong, so nothing was saved.");
const flat=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.join(" ")]));
fs.writeFileSync(path.join(D,"rates.json"),JSON.stringify({date,rate,zones:flat(zones),lands:flat(lands)}));fs.rmSync(T,{recursive:true});
console.log(date,Object.keys(rate).length,"currencies, PHP",rate.PHP);
