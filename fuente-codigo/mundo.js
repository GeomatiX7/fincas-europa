// Mundo 3D de la portada. Relieve real (Copernicus) y textura hecha en Blender (video3d/escena.py). Fincas inventadas.
// Compilar: esbuild fuente-codigo/mundo.js --bundle --minify --format=esm --outfile=mundo.js
import {WebGLRenderer,Scene,PerspectiveCamera,PlaneGeometry,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Mesh,Points,TextureLoader,CanvasTexture,SRGBColorSpace,Vector3,LinearFilter,LinearMipmapLinearFilter,Color} from "three";
import {Line2} from "three/examples/jsm/lines/Line2.js";
import {LineGeometry} from "three/examples/jsm/lines/LineGeometry.js";
import {LineMaterial} from "three/examples/jsm/lines/LineMaterial.js";
const LADO=5400,PASO=20,NG=271,TEX=3600,COL={antes:"#ffffff",lista:"#8fa6ff",confirmar:"#ffd43b",corregir:"#ff6a55"},T={lista:"Lista",confirmar:"Por confirmar",corregir:"Por corregir"};
// fx, fy (como en fincas.js), distancia, rumbo, inclinación, fincas que se nombran
export const VISTAS=[[-100,-20,2150,338,30],[20,20,2800,2,52],[-750,75,600,18,46],[-190,175,640,340,46],[-416,-700,760,350,48],[-1095,-467,760,28,46],[130,20,3650,0,58]];
// en el celular la cámara se aleja más para que cada finca quepa a lo ancho
const LEJOS=[1.3,1.7,1.45,1.65,1.4,1.65,1.9];
const SOLO=[[],[],["El Ocho"],["El Mirador","Santa Rita"],["La Esperanza"],["Las Brisas"],null];
export async function crear(caja,FINCAS,alTocar){
  const respira=()=>new Promise(r=>setTimeout(r)),titulo=document.querySelector(".p:last-child .t"),quieto=matchMedia("(prefers-reduced-motion:reduce)").matches,chico=innerWidth<820;
  const H=new Int16Array(await(await fetch("mundo/alturas.bin")).arrayBuffer());
  const alt=(x,z)=>{const c=Math.min(NG-1.001,Math.max(0,(x+LADO/2)/PASO)),f=Math.min(NG-1.001,Math.max(0,(z+LADO/2)/PASO)),i=f|0,j=c|0,a=f-i,b=c-j,h=(p,q)=>H[p*NG+q]/10;return(h(i,j)*(1-b)+h(i,j+1)*b)*(1-a)+(h(i+1,j)*(1-b)+h(i+1,j+1)*b)*a};
  const R=new WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});R.setPixelRatio(Math.min(devicePixelRatio,chico?1.5:1.75));caja.append(R.domElement);R.domElement.setAttribute("aria-hidden","true");
  const E=new Scene,C=new PerspectiveCamera(36,1,20,12000);
  const tx=await new TextureLoader().loadAsync("mundo/suelo-1024.avif").catch(()=>new TextureLoader().loadAsync("mundo/suelo-2048.webp"));const afinar=x=>{x.colorSpace=SRGBColorSpace;x.anisotropy=R.capabilities.getMaxAnisotropy();x.minFilter=LinearMipmapLinearFilter;return x};afinar(tx);
  const lz=document.createElement("canvas"),nl=chico?1024:2048;lz.width=lz.height=nl;const g=lz.getContext("2d"),capa=new CanvasTexture(lz);capa.colorSpace=SRGBColorSpace;capa.magFilter=LinearFilter;capa.premultiplyAlpha=true;
  const G=new PlaneGeometry(TEX,TEX,180,180).rotateX(-Math.PI/2),q=G.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,alt(q.getX(i),q.getZ(i)));
  const mat=new ShaderMaterial({transparent:true,uniforms:{m:{value:tx},c:{value:capa},k:{value:0},b:{value:0},fo:{value:new Vector3(0,0,1e5)}},
    vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:`uniform sampler2D m,c;uniform float k,b;uniform vec3 fo;varying vec2 u;varying vec3 w;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){vec3 t=texture2D(m,u).rgb;t=pow(t,vec3(.92))*vec3(1.12,1.08,1.0);float L=dot(t,vec3(.3,.59,.11));float d=distance(w.xz,fo.xy);t=mix(t,mix(vec3(L),t,.55)*.5,b*smoothstep(fo.z,fo.z*1.5,d));
    vec4 f=texture2D(c,u);t=t*(1.-f.a*k)+f.rgb*k;float r=length(w.xz)/1800.+(n(w.xz*.006)-.5)*.16+(n(w.xz*.03)-.5)*.05;float a=1.-smoothstep(.80,.93,r);if(a<.01)discard;gl_FragColor=vec4(t,a);
    #include <colorspace_fragment>
    }`});
  E.add(new Mesh(G,mat));await respira();
  {const v=[],s=chico?72:54;for(let x=-LADO/2;x<=LADO/2;x+=s)for(let z=-LADO/2;z<=LADO/2;z+=s){const r=Math.hypot(x,z);if(r>1250&&r<2680)v.push(x,alt(x,z),z)}const b=new BufferGeometry;b.setAttribute("position",new Float32BufferAttribute(v,3));
   E.add(new Points(b,new ShaderMaterial({transparent:true,depthWrite:false,uniforms:{e:{value:1}},vertexShader:"uniform float e;varying float a;void main(){float r=length(position.xz);a=smoothstep(1350.,1650.,r)*(1.-smoothstep(1800.,2650.,r));vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=e*clamp(9500./-p.z,1.5,9.);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.84,.87,1.,a*.8*smoothstep(.5,.35,d));}"})));E.children.at(-1).material.uniforms.e.value=R.getPixelRatio()}
  // linderos
  const pos=p=>[p[0]+100,p[1]],ln=[];
  const linea=(pts,cerrar,o={})=>{const a=[],P=cerrar?[...pts,pts[0]]:pts;for(let i=0;i<P.length-1;i++){const[x,z]=pos(P[i]),[u,w]=pos(P[i+1]),n=Math.max(1,Math.ceil(Math.hypot(u-x,w-z)/9));for(let k=i?1:0;k<=n;k++){const X=x+(u-x)*k/n,Z=z+(w-z)*k/n;a.push(X,alt(X,Z)+7,Z)}}
    const ge=new LineGeometry;ge.setPositions(a);const m=new LineMaterial({color:"#fff",linewidth:o.w||3.4,dashed:true,transparent:true,depthTest:false});const l=new Line2(ge,m);l.computeLineDistances();let L=0;for(let i=3;i<a.length;i+=3)L+=Math.hypot(a[i]-a[i-3],a[i+1]-a[i-2],a[i+2]-a[i-1]);l.L=L;l.renderOrder=3;E.add(l);return l};
  const circ=(x,y,r,rx=1)=>Array.from({length:60},(_,i)=>[x+r*rx*Math.cos(i/60*6.2832),y+r*Math.sin(i/60*6.2832)]);
  await respira();
  FINCAS.forEach((f,i)=>{const b=document.createElement("button");b.type="button";b.className="rot";b.innerHTML="<span></span>";b.firstChild.textContent=f.n;b.addEventListener("click",()=>alTocar(i));caja.append(b);f.rot=b;f.i=i;f.col=new Color("#fff");
    const pts=f.a[0].map(p=>[p[0],p[1]]),cer=pts.length>2&&String(pts[0])==String(pts.at(-1));if(cer)pts.pop();f.lin=f.t=="Point"?[linea(circ(...f.a[0][0],16),true,{w:5})]:f.a.map((r,k)=>k?linea(r.slice(0,-1),true):linea(pts,cer));f.pts=pts;
    if(f.n=="Buenavista")f.cierre=linea([pts.at(-1),pts[0]],false);
    const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,[X,Z]=pos([cx,cy]);f.d={"Santa Rita":[34,-30],"El Mirador":[-26,26],"Alto Bonito":[0,-26],"Villa Luz":[0,30]}[f.n]||[0,0];f.c=new Vector3(X,alt(X,Z)+(f.t=="Point"?26:12),Z)});
  const extra={3:null,4:linea(circ(-416,-700,150),true,{w:3}),5:linea(circ(-1095,-467,58,1.15),true,{w:3.4})};
  extra[4].material.color.set(COL.corregir);extra[5].material.color.set("#fff");
  const px=v=>(v+TEX/2)/TEX*nl;
  function pintar(){g.clearRect(0,0,nl,nl);for(const f of FINCAS){if(f.t!="Polygon")continue;g.beginPath();for(const r of f.a){r.forEach((p,k)=>{const[x,z]=pos(p);k?g.lineTo(px(x),px(z)):g.moveTo(px(x),px(z))});g.closePath()}g.fillStyle=COL[f.e]+"73";g.fill("evenodd")}capa.needsUpdate=true}
  pintar();
  let paso=0,ya=true,sel=-1,giro=0,incl=0,vg=0,tam=[0,0],viva=true,t0=performance.now(),nac=quieto?1:0,vista=VISTAS[0].slice(),kf=0,foco=0,ult=t0,lento=16,cu=0;
  const medir=()=>{const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return;tam=[w,h];R.setSize(w,h,false);C.aspect=w/h;const a=w<820;C.fov=a?46:36;C.setViewOffset(w,h,a?0:-w*(w<1200?.23:.2),a?h*(h<720?.25:.2):0,w,h);C.updateProjectionMatrix();E.traverse(o=>o.material?.resolution?.set(w,h))};
  new ResizeObserver(()=>{medir();pide()}).observe(caja);medir();
  const S=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,v3=new Vector3;let pend=false;const pide=()=>{if(!pend&&viva){pend=true;requestAnimationFrame(cuadro)}};
  function cuadro(ah){pend=false;const real=ah-ult,dt=Math.min(.05,real/1e3);ult=ah;
    // si el equipo va lento, baja un poco la resolución en vez de trabarse
    if(real<400&&!quieto){lento=lento*.95+real*.05;if(++cu>90&&lento>30&&R.getPixelRatio()>1){R.setPixelRatio(Math.max(1,R.getPixelRatio()-.25));medir();cu=0}}const t=(ah-t0)/1e3;if(nac<1)nac=Math.min(1,nac+dt/3.4);
    const i=Math.min(VISTAS.length-2,Math.floor(paso)),k=S(.22,.78,paso-i);let A=VISTAS[i],B=VISTAS[i+1],obj=A.map((a,j)=>{let b=B[j];if(j==3)b=a+((b-a+540)%360-180);return j==2?Math.exp(mix(Math.log(a),Math.log(b),k)):mix(a,b,k)});
    const cerca=Math.round(paso);if(cerca==6&&sel>=0){const f=FINCAS[sel];obj=[f.c.x-100,f.c.z,900,obj[3],48]}
    const sua=quieto?1:1-Math.exp(-dt*7);vista=vista.map((v,j)=>mix(v,obj[j]+(j==3?Math.round((v-obj[j])/360)*360:0),sua));giro+=vg*dt;vg*=Math.exp(-dt*3);if(cerca!=6){giro*=1-sua*.6;incl*=1-sua*.6}
    const[x0,z0,di,ru,inc]=vista,esc=tam[0]<820?mix(LEJOS[i],LEJOS[i+1],k):Math.max(1,1.62/(tam[0]/tam[1])),D=di*esc,rr=(ru+giro+(quieto?0:Math.sin(t*.16)*(cerca==0?7:2.2)))*Math.PI/180,ii=Math.min(80,Math.max(16,inc+incl))*Math.PI/180,X=x0+100,Z=z0,Y=alt(X,Z);
    C.position.set(X-D*Math.cos(ii)*Math.sin(rr),Y+D*Math.sin(ii),Z+D*Math.cos(ii)*Math.cos(rr));C.position.y=Math.max(C.position.y,alt(C.position.x,C.position.z)+60);C.lookAt(X,Y,Z);C.updateMatrixWorld();const tope=cerca==6&&tam[0]<820&&titulo?(titulo.getBoundingClientRect().top-caja.getBoundingClientRect().top-22)/tam[1]:9;
    const fin=S(5.4,5.9,paso)*(ya?1:0);kf=mix(kf,fin,sua);mat.uniforms.k.value=kf;const enf=cerca>=2&&cerca<=5;foco=mix(foco,enf?1:0,sua);mat.uniforms.b.value=foco;if(enf){const f=FINCAS.find(f=>f.n==SOLO[cerca][0]);mat.uniforms.fo.value.set(f.c.x,f.c.z,cerca==5?230:cerca==4?230:210)}
    FINCAS.forEach((f,j)=>{const den=SOLO[cerca]?.includes(f.n),mal=den&&enf,col=COL[(cerca==6&&ya)||mal?f.e:"antes"];f.col.lerp(tmp.set(col),sua);const pr=S(j*.05,j*.05+.5,nac),ve=enf&&!den?.28:1,ali=f.n=="Alto Bonito"&&!(cerca==6&&ya)?0:1;
      [...f.lin,f.cierre].forEach((l,h)=>{if(!l)return;const m=l.material,p=l===f.cierre?kf:pr;m.color.copy(f.col);m.dashSize=l.L*p+.01;m.gapSize=l.L*3;f.op=mix(f.op??1,ve*ali,quieto?1:sua*.5);m.opacity=f.op;m.linewidth=sel==j&&cerca==6?6:mal?5:l.L<110?5:3.2;l.visible=f.op>.02&&p>.005&&!(cerca==5&&h==1)});
      v3.copy(f.c).project(C);const vis=(cerca==6?(ya||ali):den)&&v3.z<1&&Math.abs(v3.x)<1.05&&ali&&nac>.8&&!(cerca==6&&tam[0]<820&&(1-v3.y)/2>tope);f.rot.style.opacity=vis?1:0;f.rot.style.visibility=vis?"visible":"hidden";f.rot.dataset.e=cerca==6&&!ya?"":f.e;f.rot.classList.toggle("sel",sel==j&&cerca==6);if(vis)f.rot.style.transform=`translate(${Math.max(62-f.d[0],Math.min(tam[0]-68-f.d[0],(v3.x+1)/2*tam[0])).toFixed(1)}px,${((1-v3.y)/2*tam[1]).toFixed(1)}px) translate(calc(-50% + ${f.d[0]}px),calc(-50% + ${f.d[1]+(f.n=="La Palma"&&tam[0]<820?30:0)}px))`});
    for(const n of[4,5]){const l=extra[n];l.p=mix(l.p||0,cerca==n?1:0,sua*.6);l.visible=l.p>.02;l.material.opacity=l.p;l.material.dashSize=n==4?22:l.L*l.p;l.material.gapSize=n==4?16:l.L*3}
    R.render(E,C);if(!quieto||Math.abs(vista[2]-obj[2])>.5)pide()}
  const tmp=new Color;
  // arrastrar para girar (solo en la última escena)
  let ar=null;R.domElement.addEventListener("pointerdown",e=>{if(Math.round(paso)!=6)return;ar=[e.clientX,e.clientY];R.domElement.setPointerCapture(e.pointerId)});R.domElement.addEventListener("pointermove",e=>{if(!ar)return;const dx=e.clientX-ar[0],dy=e.clientY-ar[1];ar=[e.clientX,e.clientY];giro+=dx*.25;vg=dx*6;if(e.pointerType=="mouse")incl+=dy*.15;incl=Math.max(-26,Math.min(24,incl));pide()});for(const n of["pointerup","pointercancel"])R.domElement.addEventListener(n,()=>ar=null);
  new IntersectionObserver(([e])=>{viva=e.isIntersecting;ult=performance.now();pide()}).observe(caja);
  // el sombreado y la textura se suben antes de mostrar
  await respira();R.initTexture(tx);await respira();await R.compileAsync(E,C);pide();
  // primero la textura liviana; la nítida llega después y se cambia sin que se note
  setTimeout(()=>new TextureLoader().loadAsync(chico?"mundo/suelo-2048.webp":"mundo/suelo.webp").then(x=>(window.requestIdleCallback||setTimeout)(()=>{R.initTexture(afinar(x));mat.uniforms.m.value=x;tx.dispose();caja.dataset.nitida=1;pide()})).catch(()=>{}),400);
  return{paso:p=>{paso=Math.max(0,Math.min(6,p));if(Math.round(paso)!=6)sel=-1;pide()},ya:v=>{ya=v;pide()},ver:j=>{sel=j;pide()},giro:v=>{vg=v;pide()}}
}
