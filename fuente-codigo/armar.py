# Arma las cuatro pestañas de la página con la misma cabecera y el mismo pie.
# Uso (desde la carpeta pagina): python fuente-codigo/armar.py
import pathlib,re
B="https://geomatix7.github.io/fincas-europa/"
PEST=[("index.html","Inicio"),("revisar.html","Revisar mi lista"),("entrega.html","Qué recibe"),("norma.html","La norma")]
ACT=' aria-current="page"'
aqui=pathlib.Path(__file__).parent
def armar(arch,titulo,desc,cuerpo,js,extra="",pie=True):
    url=B+("" if arch=="index.html" else arch)
    nav="".join(f'<a href="{"./" if a=="index.html" else a}"{ACT if a==arch else ""}>{n}</a>' for a,n in PEST)
    return f'''<!doctype html>
<html lang="es-CO">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{titulo}</title>
<meta name="description" content="{desc}">
<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#F5F7FA" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0B1020" media="(prefers-color-scheme: dark)">
<link rel="icon" href="icono.png"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO"><meta property="og:url" content="{url}"><meta property="og:title" content="{titulo}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{B}tarjeta.jpg"><meta name="twitter:card" content="summary_large_image">
<script>(function(){{var r=document.documentElement;r.classList.add("js");try{{var t=localStorage.getItem("geomatix-tema");if(t==="claro"||t==="oscuro")r.setAttribute("data-tema",t)}}catch(e){{}}}})()</script>
<link rel="preload" href="fuentes/Bricolage.woff2" as="font" type="font/woff2" crossorigin>
{extra}<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="pagina.css">
<script type="speculationrules">{{"prefetch":[{{"where":{{"selector_matches":".cab nav a"}},"eagerness":"moderate"}}]}}</script>
</head>
<body>
<a class="salto" href="#contenido">Ir al contenido</a>
<header class="cab"><a class="marca" href="https://geomatix7.github.io/" aria-label="GeomatiX, ir al portafolio">GEOMATI<span>X</span></a>
<nav aria-label="Pestañas">{nav}</nav>
<div class="acc"><button class="tema" id="tema" type="button" aria-label="Cambiar entre modo claro y oscuro"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button><a class="boton" data-wa="Hola, Jhon. Vi la página de fincas para Europa y quiero preguntarle algo." href="https://wa.me/573150822371">Escríbame</a></div></header>
<main id="contenido">
{cuerpo.strip()}
</main>
<footer class="pie azul" id="contacto"><div class="w"><h2>Empecemos con 5 fincas gratis</h2><p>Mándeme las que más problemas le den, sin nombres de productores. Le muestro qué tiene cada una y cómo se corrige.</p><div class="accion"><a class="boton" data-wa="Hola, Jhon. Quiero la muestra gratis de 5 fincas." href="https://wa.me/573150822371">WhatsApp +57 315 082 2371</a><a class="boton sec" href="mailto:geomatix.7@gmail.com?subject=Muestra%20de%205%20fincas">geomatix.7@gmail.com</a></div>
<p class="leg">Jhon Quevedo · <a href="https://geomatix7.github.io/">Portafolio GeomatiX</a> · <a href="https://www.linkedin.com/in/jhon-quevedooh/">LinkedIn</a><br>Reglamento (UE) 2023/1115. Datos de prueba: IGAC, Base Catastral Pública, noviembre de 2026 (CC BY-SA 4.0). Pérdida de árboles: Hansen/UMD/Google/USGS/NASA. Relieve: © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, suministrado por Copernicus, Unión Europea y ESA. Color: datos modificados de Copernicus Sentinel, 2024.</p></div></footer>
{js}
</body></html>
'''
P={
"index.html":("Fincas para Europa · GeomatiX","Reviso su lista de fincas y le devuelvo el archivo de ubicación (GeoJSON) que recibe el sistema europeo contra la deforestación.",
 '<script src="fincas.js"></script><script type="module" src="comun.js"></script><script type="module" src="portada.js"></script>',
 '<script>if(location.hash=="#revisor")location.replace("revisar.html");if(location.hash=="#preguntas")location.replace("norma.html#preguntas")</script>\n<link rel="preload" as="image" type="image/avif" href="mundo/portada.avif" imagesrcset="mundo/portada-960.avif 960w, mundo/portada.avif 1600w" imagesizes="100vw" fetchpriority="high">\n'),
"revisar.html":("Revise su lista de fincas gratis · GeomatiX","Suelte su Excel, KML o GeoJSON y mire qué fincas tienen problemas para el Reglamento europeo. Se revisa en su navegador, sin subir nada a internet.",'<script type="module" src="comun.js"></script><script type="module" src="revisar.js"></script>','<link rel="modulepreload" href="revisor.js">\n'),
"entrega.html":("Qué recibe · Fincas para Europa","El informe con el mapa, el archivo GeoJSON para el comprador y la tabla de correcciones, finca por finca.",'<script type="module" src="comun.js"></script>',""),
"norma.html":("La norma europea explicada · Fincas para Europa","Qué pide el Reglamento europeo contra la deforestación sobre la ubicación de las fincas, desde cuándo y para qué productos.",'<script type="module" src="comun.js"></script>',""),
}
for a,(t,d,js,ex) in P.items():
    c=(aqui/"pestanas"/a).read_text("utf8")
    (aqui.parent/a).write_text(armar(a,t,d,c,js,ex),"utf8",newline="\n");print(a,(aqui.parent/a).stat().st_size)
