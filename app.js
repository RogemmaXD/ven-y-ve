{
"use strict";
const {TEMAS,VERSOS,VX,EMO,CAMP}=window.VYV;
const {FORMATOS,BYID,build,motif,esc,strip,pick}=window.VYVF;
const $=id=>document.getElementById(id);
const byId=id=>CAMP.find(c=>c.id===id)||CAMP[0];
const FW={"Anybody":860,"Shrikhand":400,"Unbounded":800,"DM Serif Display":400,"Barlow Condensed":800,"Young Serif":400,"Sora":800,"Space Grotesk":700,"Abril Fatface":400,"Fraunces":700,"Alfa Slab One":400,"Bebas Neue":400,"Kalam":700};
const fdStyle=c=>c.fd==="Anybody"?"font-family:Anybody,sans-serif;font-variation-settings:'wdth' 78,'wght' 860":`font-family:'${c.fd}',serif;font-weight:${FW[c.fd]}`;
const NATIVO={tarjetas:"semaforo",separador:"puerta",mini:"ruta",carta:"luz",afiche:"pan"};
CAMP.forEach(c=>{NATIVO[c.fmt]=c.id});
const img=id=>`img/p-${id}.webp`;

/* ============ PERFIL Y TEXTOS ============ */
const DEF={nombre:"Iglesia Casa de Esperanza",corto:"Casa de Esperanza",ciudad:"Ciudad Ejemplo",direccion:"Calle Los Almendros 214, barrio Centro",horarios:"Miércoles 19:30 · Oración\nSábado 17:00 · Jóvenes\nDomingo 10:00 · Servicio familiar",resumen:"Domingos 10:00",whatsapp:"593900000000",pastores:"Pr. Andrés Molina y Pra. Lucía Paredes",web:"https://tu-usuario.github.io/tu-iglesia/",instagram:"",facebook:"",youtube:"",bienvenida:"No tienes que arreglar tu vida primero. Queremos conocerte, orar contigo y caminar juntos en el amor de Jesús."};
const KEYS=Object.keys(DEF),LS="vyv-perfil-v2",LT="vyv-textos-v1",DBP=uid=>"data/users/"+uid+"/vyv/perfil-v2";
let perfil={...DEF},textos={};
try{const s=JSON.parse(localStorage.getItem(LS)||"null");if(s&&typeof s==="object")for(const k of KEYS)if(typeof s[k]==="string")perfil[k]=s[k]}catch(e){}
try{const s=JSON.parse(localStorage.getItem(LT)||"null");if(s&&typeof s==="object")textos=s}catch(e){}
const ig=()=>{const p=perfil;return{nombre:p.nombre,corto:p.corto||p.nombre,ciudad:p.ciudad,direccion:p.direccion,horarios:(p.horarios||"").split("\n").map(s=>s.trim()).filter(Boolean),resumen:p.resumen,whatsapp:(p.whatsapp||"").replace(/\D/g,""),pastores:p.pastores,instagram:p.instagram,facebook:p.facebook,youtube:p.youtube,bienvenida:p.bienvenida}};
function baseWeb(){let w=(perfil.web||"").trim();if(!w)return"";if(!/^https?:\/\//.test(w))w="https://"+w.replace(/^\/+/,"");if(!w.endsWith("/")&&!/\.html?$/.test(w))w+="/";return w}
const url=c=>baseWeb()+"?c="+c.id;

/* Valores por defecto de cada diseño cuando no es el de la campaña */
const FBASE={
 ticket:c=>({titulo:c.nombre,mensaje:"YA FUE PAGADO",verso:"ro5_8",llamado:"Escanea tu ticket · 40 s"}),
 etiqueta:c=>({titulo:c.nombre.toUpperCase(),mensaje:"Información para el alma",llamado:"Escanea · 40 s"}),
 noche:()=>({titulo:"Si no puedes dormir, lee esto.",mensaje:"Para leer despacio, con la luz bajita",verso:"sal4_8",llamado:"Mañana, o ahora mismo: escanea"}),
 boleto:c=>({titulo:"RUTA "+c.nombre.toUpperCase(),mensaje:"Ya fue pagada",llamado:"Escanea tu ruta · 40 s"}),
 colgador:c=>({titulo:"Hoy oramos por esta casa.",mensaje:"Jesús contó de un hijo que se fue lejos. Cuando volvió, su padre *corrió a abrazarlo* antes de que dijera una palabra."}),
 respira:()=>({titulo:"Respira.",mensaje:"Sigue el borde con el dedo. Cuenta hasta 4 en cada lado.",verso:"mt11_28",llamado:"¿Una pausa más larga? Escanea"}),
 wifi:()=>({titulo:"Wi‑Fi para el alma",mensaje:"Él siempre tiene señal para ti.",verso:"jer33_3",llamado:"Escanea para conectarte"}),
 vale:()=>({titulo:"Vale de regalo",mensaje:"Ya está pagado. Solo tienes que recibirlo.",verso:"ro6_23",llamado:"Canjéalo aquí · 40 s"}),
 adorno:c=>({titulo:"Feliz Navidad",mensaje:"El cumpleañero *te invita a su fiesta*.",verso:"lc2_10",llamado:"Escanea"}),
 semillas:()=>({titulo:"Semillas de esperanza",mensaje:"Siémbrala, riégala y espera. Así obra Dios en una vida.",verso:"ga6_9",llamado:"Escanea mientras crece · 40 s"}),
 tablero:()=>({titulo:"Cambio",mensaje:"Todavía queda partido.",verso:"2co5_17",llamado:"Escanea y entra a la cancha"}),
 postit:()=>({titulo:"Pendientes de hoy",mensaje:"Lo más importante ya está hecho.",verso:"1pe5_7",llamado:"Escanea · 40 s"}),
 carta:c=>({titulo:"Querido amigo, querida amiga:",mensaje:"Con amor eterno, tu Padre",verso:c.ancla,llamado:"Escanea · 40 s"}),
 mini:c=>({titulo:c.hero.titulo,mensaje:"40 segundos para ti. Ven como estás: nadie te pide dinero.",llamado:"Escanea"}),
 afiche:c=>({titulo:c.afiche.titulo,mensaje:c.afiche.mensaje,verso:c.ancla})
};
const WEBF=[["titulo","Título principal"],["sub","Subtítulo"],["cta","Texto del botón"],["pregunta","Pregunta"],["verso","Versículo central"],["nota","Frase bajo el versículo"]];
const LBL={titulo:"Título",mensaje:"Mensaje",verso:"Versículo",llamado:"Texto junto al QR"};
const key=(c,m)=>c.id+":"+m;

function valores(c,m){const saved=textos[key(c,m)]||{};
 if(m==="web")return{titulo:c.hero.titulo,sub:c.hero.sub,cta:c.hero.cta,pregunta:c.pregunta,verso:c.ancla,nota:c.nota,...saved};
 if(m==="texto")return{texto:genTextoBase(c),...saved};
 const f=BYID[m];const nativo=c.fmt===f.id;
 const base=nativo?{...c.tx}:{titulo:c.hero.titulo,mensaje:c.afiche.mensaje,verso:c.ancla,llamado:"Escanea · 40 segundos",...(FBASE[f.id]?FBASE[f.id](c):{})};
 if(f.id==="afiche")Object.assign(base,FBASE.afiche(c));
 return{...base,...f.def(c),...(nativo?c.tx:{}),...saved}}
function verso(v){if(v.verso==="propio")return{t:v.versoT||"",cita:v.versoC||""};const x=VX[v.verso]||VX.jn3_16;return{t:x.t,cita:x.cita}}

/* ============ QR ============ */
function qrSvg(text){try{if(typeof qrcode!=="function")throw 0;const q=qrcode(0,"M");q.addData(text);q.make();const n=q.getModuleCount(),m=2;let d="";
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+m} ${r+m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*m} ${n+2*m}" width="100%" height="100%" shape-rendering="crispEdges" role="img" aria-label="Código QR"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
  catch(e){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="100%" height="100%"><rect width="10" height="10" fill="#fff" stroke="#000" stroke-width=".2"/><text x="5" y="5.6" font-size="1.6" text-anchor="middle" font-family="sans-serif">QR</text></svg>`}}

/* ============ GENERADORES ============ */
function genPrint(c,m,bn){const f=BYID[m],v=valores(c,m);const t={...v,verso:verso(v)};return build(f,{c,t,I:ig(),bn,q:qrSvg(url(c))})}
function onColor(acc,bg){return pick(acc,[bg,"#1A1714","#FFFFFF"],4.5)}
function genWeb(c){const I=ig();
 const camps=CAMP.map(x=>{const v=valores(x,"web"),av=verso(v);return{id:x.id,nombre:x.nombre,cita:x.cita,ui:x.ui,pal:x.pal,on:onColor(x.pal.acc,x.pal.bg),
  fdcss:x.fd==="Anybody"?"Anybody,sans-serif":`'${x.fd}',serif`,fw:FW[x.fd],motif:motif(x,false),
  hero:{titulo:strip(v.titulo),sub:strip(v.sub),cta:strip(v.cta)},pregunta:strip(v.pregunta),revelado:x.revelado,nota:strip(v.nota),
  ancla:{t:"\""+av.t+"\"",cita:av.cita+(v.verso==="propio"?"":" · RV 1909")},senales:x.senales.map(s=>s.split("|"))}});
 const emo=EMO.map(e=>({nombre:e.nombre,entra:e.entra,frase:e.frase,puente:e.puente,verso:"\""+VX[e.v].t+"\"",cita:VX[e.v].cita+" · RV 1909"}));
 const json=JSON.stringify({def:c.id,campanas:camps,emociones:emo,iglesia:I}).replace(/</g,"\\u003c");
 return `<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Ven y ve · ${esc(I.corto)}</title>\n<meta name="description" content="Ven y ve (Juan 1:46). Una pausa de 40 segundos. ${esc(I.nombre)}${I.ciudad?", "+esc(I.ciudad):""}.">\n<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="${$("gfonts").href}" rel="stylesheet">\n<style>${$("tpl-css").textContent}</style>\n</head>\n<body>\n${$("tpl-body").textContent}\n<script type="application/json" id="vyv-data">${json}<\/script>\n<script>${$("tpl-js").textContent}<\/script>\n</body>\n</html>\n`}
function genTextoBase(c){const I=ig(),s=c.senales[0].split("|");return `${c.hero.titulo}\n${strip(s[0])} (${s[1]})\n\n"${VX[c.ancla].t}"\n${VX[c.ancla].cita}\n\nTómate 40 segundos: ${url(c)}\n\n${I.corto}${I.resumen?" · "+I.resumen:""}\n${I.direccion}${I.ciudad?", "+I.ciudad:""}\n#VenYVe · Juan 1:46`}
const DIG=[{id:"web",nombre:"Página web"},{id:"texto",nombre:"Texto para WhatsApp"},{id:"qr",nombre:"Código QR"}];
function generar(){const c=byId(st.camp),bn=st.tinta==="bn";
 if(st.mat==="web")return genWeb(c);
 if(st.mat==="texto")return valores(c,"texto").texto;
 if(st.mat==="qr")return qrSvg(url(c)).replace('width="100%" height="100%"','width="1000" height="1000"');
 return genPrint(c,st.mat,bn)}

/* ============ PORTADA ============ */
const st={camp:"semaforo",mat:"visera",tinta:"color",vtema:"",vq:"",vopen:false};
$("nCamp").textContent=CAMP.length;$("nFmt").textContent=FORMATOS.length;$("nVer").textContent=VERSOS.length;
const fallback=id=>`<div style="width:120px;height:120px">${motif(byId(NATIVO[id]||"semaforo"),false)}</div>`;
window.vyvImgErr=el=>{const id=el.dataset.f;el.outerHTML=fallback(id)};
const imgTag=(id,alt,style)=>`<img src="${img(id)}" alt="${esc(alt)}" loading="lazy" data-f="${id}" onerror="vyvImgErr(this)"${style?` style="${style}"`:""}>`;
/* mesa */
(function(){const P=[["visera",4,5,13,-5],["adorno",1,60,19,3],["ticket",18,20,15,4],["etiqueta",33,3,42,-3],["wifi",36,30,27,3],["tablero",62,52,22,-6],["postit",69,22,22,7],["vale",16,68,46,-2],["colgador",86,3,12,4]];
 $("mesa").insertAdjacentHTML("afterbegin",P.map(([id,x,y,w,r],i)=>`<a class="pieza" href="#crear" data-fmt="${id}" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg;--dl:${(i*0.06).toFixed(2)}s;z-index:${i+1}" title="${esc(BYID[id].nombre)}">${imgTag(id,BYID[id].nombre)}</a>`).join(""));
 $("mesa").addEventListener("click",e=>{const a=e.target.closest("[data-fmt]");if(a){const id=a.dataset.fmt;st.mat=id;st.camp=NATIVO[id]||st.camp;pintar();render()}})})();
/* campañas */
$("camps").innerHTML=CAMP.map((c,i)=>`<article class="cc rv" style="--dl:${(i%3)*0.06}s"><div class="pv" style="background:${c.pal.bg}">${imgTag(c.fmt,BYID[c.fmt].nombre,`--r:${i%2?3:-3}deg`)}</div>
 <div class="bd"><h3 style="${fdStyle(c)};color:var(--ink)">${esc(c.nombre)}</h3><p class="tono">${esc(c.tono)}</p>
 <p class="m"><b>Para:</b> ${esc(c.quien)}</p><p class="m"><b>Dónde:</b> ${esc(c.donde)}</p><p class="m"><b>Tratado:</b> ${esc(BYID[c.fmt].nombre)} · ${esc(c.cita)}</p>
 <a class="btn q" href="#crear" data-usar="${c.id}">Crear con esta campaña</a></div></article>`).join("");
$("camps").addEventListener("click",e=>{const b=e.target.closest("[data-usar]");if(b){st.camp=b.dataset.usar;st.mat=byId(st.camp).fmt;pintar();render()}});
/* diseños */
const GR=[["todos","Todos"],["tratado","Tratados"],["tarjeta","Tarjetas y separadores"],["afiche","Afiche"]];let gsel="todos";
function disenos(){$("filtros").innerHTML=GR.map(([k,n])=>`<button type="button" class="fb" data-g="${k}" aria-pressed="${k===gsel}">${n}</button>`).join("");
 $("disenosGrid").innerHTML=FORMATOS.filter(f=>gsel==="todos"||f.grupo===gsel).map((f,i)=>`<button type="button" class="dz" data-fmt="${f.id}" style="animation:ent .4s var(--e) both;animation-delay:${i*0.03}s"><div class="im">${imgTag(f.id,f.nombre)}</div><div class="tx"><b>${esc(f.nombre)}</b><small>${esc(f.piezas)}</small><span>${esc(f.uso)}</span></div></button>`).join("")}
disenos();
$("filtros").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(b){gsel=b.dataset.g;disenos()}});
$("disenosGrid").addEventListener("click",e=>{const b=e.target.closest("[data-fmt]");if(b){st.mat=b.dataset.fmt;pintar();render();$("crear").scrollIntoView({behavior:"smooth"})}});
/* versículos */
let tsel="amor";
function temas(){$("temas").innerHTML=TEMAS.map(([k,n])=>`<button type="button" class="tm" data-t="${k}" aria-pressed="${k===tsel}">${esc(n)}<small>${VERSOS.filter(v=>v.temas.includes(k)).length}</small></button>`).join("");
 $("vl").innerHTML=VERSOS.filter(v=>v.temas.includes(tsel)).map((v,i)=>`<div class="vc" style="animation-delay:${i*0.03}s"><p>"${esc(v.t)}"</p><b>${esc(v.cita)}</b></div>`).join("")}
temas();$("temas").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b){tsel=b.dataset.t;temas()}});
if(!/github\.io$/.test(location.hostname)&&location.protocol!=="file:")$("linkIeca").href="https://rogemmaxd.github.io/ven-y-ve/ieca/?q=semaforo";

/* ============ FORMULARIO DE LA IGLESIA ============ */
const form=$("perfil");
function llenar(){for(const k of KEYS){const el=form.elements[k];if(el&&document.activeElement!==el)el.value=perfil[k]??""}resumen()}
function esEjemplo(){return perfil.nombre===DEF.nombre||perfil.whatsapp===DEF.whatsapp||/tu-usuario/.test(perfil.web)}
function resumen(){$("igNom").textContent=perfil.nombre||"Sin nombre";$("igSub").textContent=[perfil.ciudad,perfil.resumen].filter(Boolean).join(" · ");$("avisoEj").hidden=!esEjemplo()}
let db=null,uid=null,listo=false,tmo=null,rtm=null;
const estado=t=>$("estado").textContent=t;
function guardar(){try{localStorage.setItem(LS,JSON.stringify(perfil));localStorage.setItem(LT,JSON.stringify(textos))}catch(e){}
 clearTimeout(tmo);tmo=setTimeout(async()=>{if(db&&uid&&listo){try{await db.doc(DBP(uid)).set({...perfil,textos:JSON.stringify(textos)});estado("Guardado en tu cuenta")}catch(e){estado("Guardado en este navegador")}}else estado("Guardado en este navegador")},700)}
const reRender=()=>{clearTimeout(rtm);rtm=setTimeout(render,320)};
form.addEventListener("input",e=>{const k=e.target.name;if(!k)return;perfil[k]=e.target.value;estado("Guardando…");resumen();guardar();reRender()});
form.addEventListener("submit",e=>e.preventDefault());
$("bCopiar").onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify({...perfil,textos}));estado("Respaldo copiado")}catch(e){estado("No se pudo copiar")}};
$("bPegar").onclick=()=>{$("cajaPegar").hidden=!$("cajaPegar").hidden};
$("bAplicar").onclick=()=>{try{const d=JSON.parse($("txtPegar").value);for(const k of KEYS)if(typeof d[k]==="string")perfil[k]=d[k];if(d.textos&&typeof d.textos==="object")textos=d.textos;llenar();guardar();campos();render();estado("Respaldo aplicado")}catch(e){estado("Ese texto no es un respaldo válido")}};
$("bEjemplo").onclick=()=>{perfil={...DEF};llenar();guardar();render();estado("Datos de ejemplo restaurados")};
(async()=>{try{if(!window.claude||!claude.use)return;const u=await claude.use("user");db=await claude.use("db");if(!u||!db)return;uid=await u.id();
 const snap=await db.doc(DBP(uid)).get();if(snap.exists){const d=snap.data();for(const k of KEYS)if(typeof d[k]==="string")perfil[k]=d[k];if(typeof d.textos==="string"){try{textos=JSON.parse(d.textos)||{}}catch(e){}}llenar();campos();render();try{localStorage.setItem(LS,JSON.stringify(perfil));localStorage.setItem(LT,JSON.stringify(textos))}catch(e){}estado("Datos cargados de tu cuenta")}
 listo=true}catch(e){}})();

/* ============ SELECTORES ============ */
function pintar(){const c=byId(st.camp);
 $("selCamp").innerHTML=CAMP.map(x=>`<button type="button" class="cb" data-c="${x.id}" aria-pressed="${x.id===st.camp}"><i style="background:${x.pal.bg};box-shadow:inset 0 0 0 3px ${x.pal.acc}"></i><span><b>${esc(x.nombre)}</b><small>${esc(BYID[x.fmt].nombre)}</small></span></button>`).join("");
 const orden=[BYID[c.fmt],...FORMATOS.filter(f=>f.id!==c.fmt)];
 $("selFmt").innerHTML=orden.map(f=>`<button type="button" class="fx" data-m="${f.id}" aria-pressed="${f.id===st.mat}">${f.id===c.fmt?"<em>Recomendado</em>":""}<span class="t">${imgTag(f.id,f.nombre)}</span><span>${esc(f.nombre)}</span></button>`).join("");
 $("recom").textContent="";
 $("selDig").innerHTML=DIG.map(d=>`<button type="button" class="mb" data-m="${d.id}" aria-pressed="${d.id===st.mat}">${d.nombre}</button>`).join("");
 const print=!!BYID[st.mat];document.querySelectorAll("#selTinta .mb").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.t===st.tinta);b.disabled=!print});
 campos()}
$("selCamp").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){st.camp=b.dataset.c;pintar();render()}});
const selM=e=>{const b=e.target.closest("[data-m]");if(b){st.mat=b.dataset.m;pintar();render()}};
$("selFmt").addEventListener("click",selM);$("selDig").addEventListener("click",selM);
$("selTinta").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b&&!b.disabled){st.tinta=b.dataset.t;pintar();render()}});

/* ============ PERSONALIZACIÓN ============ */
function defs(){const c=byId(st.camp),m=st.mat;
 if(m==="web")return WEBF.map(([k,l])=>({k,l,a:k==="sub"||k==="nota"}));
 if(m==="texto")return[{k:"texto",l:"Texto del mensaje",a:1}];
 if(m==="qr")return[];
 const f=BYID[m];return[...f.usa.map(k=>({k,l:(f.etq&&f.etq[k])||LBL[k],a:k==="mensaje"})),...f.campos]}
function campos(){const c=byId(st.camp),m=st.mat,v=valores(c,m),D=defs();
 if(!D.length){$("campos").innerHTML=`<p class="ayuda">El código QR no tiene textos. Abre: ${esc(url(c))}</p>`;return}
 $("campos").innerHTML=D.map(d=>{const id="fld-"+d.k;
  if(d.k==="verso"){const vv=verso(v);return `<div class="f"><label>${esc(d.l)}</label><div class="vsel"><p id="vsT">"${esc(vv.t)}"</p><b id="vsC">${esc(vv.cita)}</b></div>
   <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px"><button type="button" class="mb" id="vAbrir" aria-expanded="${st.vopen}">${st.vopen?"Cerrar":"Elegir otro versículo"}</button></div>
   <div class="vpick" id="vpick" ${st.vopen?"":"hidden"}>
    <input id="vq" placeholder="Buscar palabra o cita" value="${esc(st.vq)}" style="min-height:44px;padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:var(--s1);font-size:16px">
    <div class="vtem" id="vtem"><button type="button" data-vt="" aria-pressed="${!st.vtema}">Todos</button>${TEMAS.map(([k,n])=>`<button type="button" data-vt="${k}" aria-pressed="${st.vtema===k}">${esc(n)}</button>`).join("")}</div>
    <div class="vlist" id="vlist"></div>
    <details ${v.verso==="propio"?"open":""}><summary style="cursor:pointer;font-size:14px;font-weight:700;min-height:36px">Escribir mi propio versículo</summary>
     <div class="f" style="margin-top:8px"><label for="fld-versoT">Texto</label><textarea id="fld-versoT" data-k="versoT">${esc(v.versoT||"")}</textarea></div>
     <div class="f" style="margin-top:8px"><label for="fld-versoC">Cita</label><input id="fld-versoC" data-k="versoC" value="${esc(v.versoC||"")}" placeholder="Ej. Juan 3:16 · NVI"></div></details></div></div>`}
  if(d.tipo==="tema")return `<div class="f"><label for="${id}">${esc(d.l)}</label><select id="${id}" data-k="${d.k}">${TEMAS.map(([k,n])=>`<option value="${k}"${v[d.k]===k?" selected":""}>${esc(n)}</option>`).join("")}</select></div>`;
  return `<div class="f"><label for="${id}">${esc(d.l)}</label>${d.a?`<textarea id="${id}" data-k="${d.k}">${esc(v[d.k]??"")}</textarea>`:`<input id="${id}" data-k="${d.k}" value="${esc(v[d.k]??"")}">`}</div>`}).join("");
 if($("vlist"))lista()}
function lista(){const c=byId(st.camp),v=valores(c,st.mat),q=st.vq.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
 const L=VERSOS.filter(x=>(!st.vtema||x.temas.includes(st.vtema))&&(!q||norm(x.t+" "+x.cita).includes(q)));
 $("vlist").innerHTML=L.length?L.map(x=>`<button type="button" class="vo" data-v="${x.id}" aria-pressed="${v.verso===x.id}"><b>${esc(x.cita)}</b>${esc(x.t)}</button>`).join(""):`<p class="ayuda">No hay versículos con esa búsqueda.</p>`}
function setv(k,val){const c=byId(st.camp),kk=key(c,st.mat);textos[kk]={...(textos[kk]||{}),[k]:val};guardar();reRender()}
$("campos").addEventListener("input",e=>{const el=e.target;
 if(el.id==="vq"){st.vq=el.value;lista();return}
 const k=el.dataset.k;if(!k)return;setv(k,el.value);
 if(k==="versoT"||k==="versoC"){setv("verso","propio");const v=valores(byId(st.camp),st.mat),vv=verso(v);$("vsT").textContent='"'+vv.t+'"';$("vsC").textContent=vv.cita}});
$("campos").addEventListener("change",e=>{const el=e.target;if(el.tagName==="SELECT"&&el.dataset.k){setv(el.dataset.k,el.value)}});
$("campos").addEventListener("click",e=>{
 if(e.target.closest("#vAbrir")){st.vopen=!st.vopen;campos();if(st.vopen)$("vq").focus();return}
 const t=e.target.closest("[data-vt]");if(t){st.vtema=t.dataset.vt;document.querySelectorAll("#vtem [data-vt]").forEach(b=>b.setAttribute("aria-pressed",b===t));lista();return}
 const o=e.target.closest("[data-v]");if(o){setv("verso",o.dataset.v);const x=VX[o.dataset.v];$("vsT").textContent='"'+x.t+'"';$("vsC").textContent=x.cita;document.querySelectorAll("#vlist .vo").forEach(b=>b.setAttribute("aria-pressed",b===o))}});
$("bRestaurar").onclick=()=>{const c=byId(st.camp);delete textos[key(c,st.mat)];guardar();campos();render();$("msg").textContent="Textos originales restaurados"};

/* ============ VISTA PREVIA ============ */
let ultimo="";
function render(){const c=byId(st.camp),f=BYID[st.mat],bn=st.tinta==="bn"&&!!f;
 if(f){$("desc").innerHTML=`<b>${esc(f.nombre)}</b> · ${esc(f.piezas)}. ${esc(f.uso)}`;$("pvT").textContent=f.nombre;$("pvS").textContent=c.nombre+(bn?" · blanco y negro":" · a color")}
 else{const d=DIG.find(x=>x.id===st.mat);$("pvT").textContent=d.nombre;$("pvS").textContent=c.nombre;
  $("desc").innerHTML=st.mat==="web"?`<b>La página que abre cada QR.</b> Un solo archivo index.html con las ${CAMP.length} campañas, tus datos y los textos que personalices. La vista previa muestra "${esc(c.nombre)}".`:st.mat==="texto"?`<b>Texto listo</b> para Estados, grupos o mensajes personales, con el enlace de la campaña.`:`<b>El QR de la campaña</b> en SVG, nítido a cualquier tamaño, para tus propios diseños.`}
 const b=baseWeb();$("qrline").textContent=b?"Los QR abren "+url(c)+(/tu-usuario/.test(b)?" (cambia esta dirección por la tuya en Tu iglesia)":""):"Escribe la dirección de tu página web para que los QR funcionen";
 ultimo=generar();const fr=$("frame");fr.classList.remove("ok");
 if(st.mat==="qr"||st.mat==="texto"){fr.srcdoc=st.mat==="qr"?`<!DOCTYPE html><html><body style="margin:0;display:grid;place-items:center;height:100vh;background:#fff"><div style="width:78%;aspect-ratio:1">${ultimo.replace('width="1000" height="1000"','width="100%" height="100%"')}</div></body></html>`:`<!DOCTYPE html><html><body style="margin:0;padding:20px;font:16px/1.6 system-ui;white-space:pre-wrap;background:#fff;color:#111">${esc(ultimo)}</body></html>`;fit(560,560);return}
 fr.srcdoc=ultimo;fit(...(st.mat==="web"?[390,844]:f.hoja==="A3"?[1123,1587]:[794,1123]))}
$("frame").addEventListener("load",()=>$("frame").classList.add("ok"));
function fit(w,h){const f=$("frame"),box=$("pbox");const W=Math.max(200,box.parentElement.clientWidth-32);const s=Math.min(1,W/w);f.style.width=w+"px";f.style.height=h+"px";f.style.transform=`scale(${s})`;box.style.width=Math.round(w*s)+"px";box.style.height=Math.round(h*s)+"px";fit.last=[w,h]}
new ResizeObserver(()=>{if(fit.last)fit(...fit.last)}).observe(document.querySelector(".prev"));

/* ============ DESCARGAS ============ */
let dl=null;(async()=>{try{if(window.claude&&claude.use)dl=await claude.use("downloads")}catch(e){}})();
const msg=t=>$("msg").textContent=t;
function nombreArchivo(){const c=byId(st.camp);if(st.mat==="web")return"index.html";if(st.mat==="texto")return`vyv-${c.id}-whatsapp.txt`;if(st.mat==="qr")return`qr-${c.id}.svg`;return`vyv-${c.id}-${st.mat}${st.tinta==="bn"?"-bn":""}.html`}
$("bDesc").onclick=async()=>{const name=nombreArchivo();
 if(dl){try{await dl.save({filename:name,data:ultimo});msg("Descargado: "+name)}catch(e){msg(e&&e.code==="declined"?"Descarga cancelada":"No se pudo descargar. Usa Copiar código")}return}
 try{const type=name.endsWith(".svg")?"image/svg+xml":name.endsWith(".txt")?"text/plain":"text/html";const u=URL.createObjectURL(new Blob([ultimo],{type:type+";charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);msg("Descargado: "+name)}catch(e){msg("No se pudo descargar. Usa Copiar código")}};
$("bCop").onclick=async()=>{try{await navigator.clipboard.writeText(ultimo);msg(st.mat==="texto"?"Texto copiado. Pégalo en WhatsApp":"Código copiado")}catch(e){msg("No se pudo copiar")}};

/* ============ ANIMACIONES ============ */
(function(){const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;const els=document.querySelectorAll(".rv, #mesa, #tel");
 if(reduce||!("IntersectionObserver" in window)){els.forEach(x=>x.classList.add("in"));return}
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{rootMargin:"0px 0px -10% 0px"});
 els.forEach(x=>io.observe(x));new MutationObserver(()=>document.querySelectorAll(".rv:not(.in)").forEach(x=>io.observe(x))).observe($("camps"),{childList:true})})();

llenar();pintar();render();
}
