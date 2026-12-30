import {$,ET} from "./comun.js";
/* ---------- recorrido ---------- */
const V=$("viaje"),P=[...V.querySelectorAll(".p")],riel=$("riel");P.forEach(()=>riel.append(document.createElement("i")));let mundo,ya=true,el=FINCAS.findIndex(f=>f.n=="El Ocho");
function mover(){const m=innerHeight/2;let p=0;const c=P.map(e=>{const r=e.getBoundingClientRect();return e==P[0]?r.top+Math.min(r.height,innerHeight)/2:r.top+r.height/2});for(let i=0;i<c.length-1;i++)if(c[i]<=m)p=i+Math.min(1,(m-c[i])/(c[i+1]-c[i]));const n=Math.round(p);P.forEach((e,i)=>e.classList.toggle("aqui",i==n));[...riel.children].forEach((e,i)=>e.classList.toggle("on",i==n));V.classList.toggle("fin3d",n==6);V.dataset.n=n;mundo?.paso(p)}
addEventListener("scroll",mover,{passive:true});addEventListener("resize",mover);mover();
function ficha(){const f=FINCAS[el],a=f.n=="Alto Bonito";$("fe").textContent=ya?f.n+" · "+ET[f.e]:f.n;$("fh").textContent=ya?f.q+". "+f.h:a?"No aparece en el mapa.":"Así venía en la lista, sin ningún aviso."}
const poner=v=>{ya=v;$("antes").setAttribute("aria-pressed",!v);$("despues").setAttribute("aria-pressed",v);mundo?.ya(v);ficha()};$("antes").onclick=()=>poner(false);$("despues").onclick=()=>poner(true);
const ver=i=>{el=i;mundo?.ver(i);ficha()};$("otra").onclick=()=>ver((el+1)%FINCAS.length);ficha();
const arrancar=async()=>{if(navigator.connection?.saveData)return;try{const c=document.createElement("canvas");if(!(c.getContext("webgl2")))return;const m=await import("./mundo.js");mundo=await m.crear($("escena"),FINCAS,ver);V.classList.add("lista3d");mover()}catch(e){console.warn("Sin 3D:",e.message)}};
// el 3D empieza cuando la página ya se ve y se puede usar
const luego=()=>setTimeout(arrancar,60);document.readyState=="complete"?luego():addEventListener("load",luego,{once:true});

