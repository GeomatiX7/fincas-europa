// Lo que usan todas las pestañas: tema, WhatsApp y entradas suaves.
export const $=i=>document.getElementById(i),ET={lista:"Lista",confirmar:"Por confirmar",corregir:"Por corregir"},wa=t=>"https://wa.me/573150822371?text="+encodeURIComponent(t);
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$("tema").onclick=()=>{const r=document.documentElement,o=(r.dataset.tema||(matchMedia("(prefers-color-scheme:dark)").matches?"oscuro":"claro"))=="oscuro"?"claro":"oscuro";r.dataset.tema=o;try{localStorage.setItem("geomatix-tema",o)}catch{}};
const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add("va");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});document.querySelectorAll(".sube").forEach(e=>io.observe(e));

