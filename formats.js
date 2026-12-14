/* Ven y ve · biblioteca de diseños imprimibles. Cada diseño tiene su material, su forma de usarse y su tono. */
window.VYVF=(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const strip=s=>String(s||"").replace(/\*/g,"");
const hl=(s,st)=>esc(s).replace(/\*([^*]+)\*/g,(m,x)=>`<mark style="${st}">${x}</mark>`);
const lines=s=>String(s||"").split("\n").map(x=>x.trim()).filter(Boolean);
const pipe=l=>{const i=l.indexOf("|");return i<0?[l.trim(),""]:[l.slice(0,i).trim(),l.slice(i+1).trim()]};
const fz=(t,base,ideal)=>{const n=strip(t).length||1;return +(base*Math.max(.6,Math.min(1,Math.sqrt(ideal/n)))).toFixed(2)};
const FW={"Shrikhand":400,"Unbounded":800,"DM Serif Display":400,"Barlow Condensed":800,"Young Serif":400,"Sora":800,"Space Grotesk":700,"Abril Fatface":400,"Fraunces":700,"Alfa Slab One":400,"Bebas Neue":400,"Kalam":700};
const FD=(c,w)=>c.fd==="Anybody"?`font-family:Anybody,sans-serif;font-variation-settings:'wdth' ${w||70},'wght' 860;font-weight:860;`:`font-family:'${c.fd}',serif;font-weight:${FW[c.fd]||400};`;
function lum(h){h=String(h).replace("#","");const n=[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*n[0]+.7152*n[1]+.0722*n[2]}
const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const pick=(bg,list,min)=>{for(const x of list)if(x&&cr(x,bg)>=(min||3))return x;return list[list.length-1]};
const foot=(I,extra)=>`${esc(I.corto)} · ${esc(I.direccion)}${I.resumen?" · "+esc(I.resumen):""}${extra||""}`;
const wa=I=>I.whatsapp?"+"+I.whatsapp:"";

/* Motivo de cada campaña (SVG 100×100). bn = solo trazo */
function motif(c,bn,bgOver){
 const p=c.pal,k=bn?"#000":null,A=k||p.acc,B=k||p.acc2,S=k||p.soft,BG=bgOver||(bn?"#fff":p.bg),I=k||p.ink;
 const f=col=>bn?`fill="none" stroke="#000" stroke-width="3"`:`fill="${col}"`;
 const s={
  semaforo:`<rect x="30" y="4" width="40" height="92" rx="12" fill="${bn?"none":"#151E2E"}" stroke="${bn?"#000":"#ffffff30"}" stroke-width="2"/><circle cx="50" cy="24" r="12" ${f(B)}/><circle cx="50" cy="50" r="12" ${f(A)}/><circle cx="50" cy="76" r="12" ${f(S)}/>`,
  pan:`<path d="M8 66 C8 36 30 22 50 22 C70 22 92 36 92 66 Q92 78 80 78 L20 78 Q8 78 8 66Z" ${f(A)}/><path d="M30 40 L38 58 M46 34 L54 56 M62 36 L70 56" stroke="${bn?"#000":B}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  agua:`<path d="M50 6 C38 26 20 44 20 64 a30 30 0 0 0 60 0 C80 44 62 26 50 6Z" ${f(A)}/><path d="M34 66 q8 8 16 0 q8 -8 16 0" stroke="${bn?"#000":BG}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  luz:`<path d="M58 16 A34 34 0 1 0 84 70 A28 28 0 1 1 58 16Z" ${f(A)}/><circle cx="80" cy="18" r="3" ${f(I)}/><circle cx="18" cy="22" r="2" ${f(I)}/><circle cx="88" cy="40" r="2.4" ${f(I)}/>`,
  ruta:`<path d="M14 86 C44 86 26 52 54 50 S84 22 86 12" stroke="${bn?"#000":A}" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="14" cy="86" r="8" ${f(B)}/><path d="M86 2 a10 10 0 0 1 10 10 c0 8 -10 18 -10 18 s-10 -10 -10 -18 a10 10 0 0 1 10 -10Z" ${f(S)}/>`,
  puerta:`<rect x="26" y="8" width="48" height="86" rx="3" fill="none" stroke="${bn?"#000":I}" stroke-width="3"/><path d="M26 8 L52 16 L52 98 L26 94Z" ${f(A)}/><path d="M74 8 L96 96 L74 94Z" fill="${bn?"none":B}" opacity="${bn?1:.55}" ${bn?'stroke="#000" stroke-width="2" stroke-dasharray="3 3"':""}/><circle cx="46" cy="56" r="2.6" fill="${bn?"#000":BG}"/>`,
  respira:`<rect x="16" y="16" width="68" height="68" rx="6" fill="none" stroke="${bn?"#000":A}" stroke-width="5"/><circle cx="16" cy="16" r="7" ${f(B)}/><circle cx="50" cy="50" r="14" fill="none" stroke="${bn?"#000":S}" stroke-width="3"/>`,
  wifi:`<path d="M10 40 a56 56 0 0 1 80 0" stroke="${bn?"#000":S}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M24 54 a36 36 0 0 1 52 0" stroke="${bn?"#000":A}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M37 67 a17 17 0 0 1 26 0" stroke="${bn?"#000":A}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="50" cy="80" r="6" ${f(B)}/>`,
  regalo:`<rect x="14" y="40" width="72" height="52" rx="3" ${f(B)}/><rect x="8" y="28" width="84" height="16" rx="3" ${f(B)}/><rect x="45" y="28" width="10" height="64" ${f(A)}/><path d="M50 28 C40 8 18 14 30 26 Z M50 28 C60 8 82 14 70 26 Z" ${f(A)}/>`,
  navidad:`<path d="M50 4 L61 36 L95 37 L68 57 L78 90 L50 70 L22 90 L32 57 L5 37 L39 36Z" ${f(A)}/>`,
  semilla:`<path d="M50 92 L50 46" stroke="${bn?"#000":S}" stroke-width="5" stroke-linecap="round"/><path d="M50 52 C30 52 18 38 18 20 C38 20 50 32 50 52Z" ${f(A)}/><path d="M50 44 C66 44 82 32 82 14 C62 14 50 26 50 44Z" ${f(A)}/><ellipse cx="50" cy="93" rx="22" ry="5" ${f(B)}/>`,
  segundo:`<rect x="10" y="10" width="80" height="80" rx="10" fill="${bn?"none":"#111"}" stroke="${bn?"#000":"#ffffff40"}" stroke-width="2"/><path d="M30 44 L50 24 L70 44 Z" ${f(S)}/><path d="M30 56 L50 76 L70 56 Z" ${f(B)}/>`,
  pendientes:`<rect x="12" y="12" width="76" height="76" rx="4" ${f(A)} transform="rotate(-4 50 50)"/><path d="M28 50 L44 66 L74 32" stroke="${bn?"#000":"#fff"}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
 }[c.id]||"";
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" width="100%" height="100%">${s}</svg>`;
}

/* Documento imprimible */
function fontsLink(){const el=document.getElementById("gfonts");return el?`<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="${el.href}" rel="stylesheet">`:""}
function doc(title,size,body,css){return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>${fontsLink()}<style>
@page{size:${size};margin:0}*{box-sizing:border-box}html,body{margin:0}body{font-family:"Atkinson Hyperlegible",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#d9d1c4;color:#1A1714}
p{margin:0}h1,h2,h3{margin:0;font-weight:400}mark{color:inherit}.hoja{margin:0 auto;background:#fff;overflow:hidden;position:relative}.mono{font-family:"Space Mono",monospace}.pz{position:relative;overflow:hidden;min-height:0;min-width:0}
.ayuda{max-width:900px;margin:0 auto;padding:10px 16px;font:13px/1.4 system-ui;color:#1A1714}@media print{.ayuda{display:none}body{background:#fff}}${css||""}</style></head><body>
<p class="ayuda">Para imprimir: Ctrl+P (o Cmd+P) · ${esc(size.split(" ")[0])} · Escala 100 % · Márgenes: ninguno · Activa "Gráficos de fondo".</p>${body}</body></html>`}
const A4=(inner,nota,bg)=>`<div class="hoja" style="width:210mm;height:297mm;padding:5mm;display:flex;flex-direction:column;gap:1.5mm;background:${bg||"#fff"}"><div style="font-size:2.8mm;color:#555">✂ ${esc(nota)}</div><div style="flex:1;display:flex;flex-direction:column;min-height:0">${inner}</div></div>`;
const cut=bn=>`border:0.3mm dashed ${bn?"#000":"#8a8a8a"};margin:-0.15mm;`;
const qrBox=(q,mm,pad)=>`<div style="width:${mm}mm;height:${mm}mm;flex:none;background:#fff;padding:${pad==null?1.2:pad}mm;border-radius:1.6mm">${q}</div>`;
const grid=(cols,rows,html)=>`<div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">${html}</div>`;
const rep=(n,s)=>Array.from({length:n},()=>s).join("");

/* ====== DISEÑOS ====== */
const F=[];

F.push({id:"visera",nombre:"Tarjeta para la visera",uso:"Se entrega por la ventana del carro y se sujeta a la visera con una liga. Se lee en cada rojo.",piezas:"3 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],campos:[{k:"antes",l:"Texto antes del versículo"},{k:"luces",l:"Las tres luces: etiqueta | frase",a:1}],
 def:()=>({antes:"Mientras esperas el verde, Jesús te dice:",luces:"PARA | Respira. Dios conoce tu nombre.\nSUELTA | Lo que cargas, entrégaselo.\nSIGUE | Camina con Jesús: Él es el camino."}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#0D1420",ink=bn?"#000":"#F7EFE3",acc=bn?"#000":pick(bg,[c.pal.acc,"#F5C438"],4.5);const cols=["#E5372A","#F5C438","#1FCB7A"];
  const L=lines(t.luces).slice(0,3).map(pipe);
  const luz=(l,i)=>`<div style="display:flex;align-items:center;gap:3mm"><div style="flex:none;width:17mm;height:17mm;border-radius:50%;${bn?"border:0.8mm solid #000":`background:${cols[i]};box-shadow:0 0 0 1.2mm ${cols[i]}30`};display:grid;place-items:center;font-family:Anybody;font-variation-settings:'wdth' 78,'wght' 900;font-size:${l[0].length>6?2.8:3.3}mm;color:${bn?"#000":"#1A1714"}">${esc(l[0])}</div><p style="font-size:3.15mm;line-height:1.3">${esc(l[1])}</p></div>`;
  const one=`<div class="pz" style="flex:1;${cut(bn)}background:${bg};color:${ink};padding:5mm 4.5mm 4.5mm;display:flex;flex-direction:column;gap:3.2mm">
   <div style="align-self:center;width:32mm;height:4mm;border:0.4mm dashed ${bn?"#000":"#F7EFE399"};border-radius:2mm"></div>
   <p style="text-align:center;font-size:2.5mm;opacity:.75;margin-top:-2mm">Corta la ranura y sujétala a la visera</p>
   <h2 style="${FD(c,66)}font-size:${fz(t.titulo,11.5,14)}mm;line-height:.96">${esc(strip(t.titulo))}</h2>
   <div style="border-radius:7mm;padding:3.5mm;display:flex;flex-direction:column;gap:2.6mm;${bn?"border:0.6mm solid #000":"background:#151E2E;border:0.3mm solid #ffffff1f"}">${L.map(luz).join("")}</div>
   <p style="font-size:${fz(t.mensaje,3.6,70)}mm;line-height:1.38">${hl(t.mensaje,`background:${acc};color:${bn?"#fff":"#1A1714"};padding:0 1mm;border-radius:1mm`)}</p>
   <div style="border-top:0.3mm solid ${bn?"#000":"#F7EFE340"};padding-top:2.6mm"><p style="font-size:2.7mm;opacity:.85">${esc(t.antes)}</p><p style="${FD(c,88)}font-size:${fz(t.verso.t,4.3,80)}mm;line-height:1.25;margin-top:1.2mm">"${esc(t.verso.t)}"</p><p style="font-size:2.8mm;margin-top:1mm;color:${acc}">${esc(t.verso.cita)}</p></div>
   <div style="margin-top:auto;display:flex;flex-direction:column;align-items:center;gap:1.8mm">${qrBox(q,40,1.4)}<p style="font-size:3mm;font-weight:700;text-align:center">${esc(t.llamado)}</p></div>
   <p style="font-size:2.6mm;line-height:1.3;text-align:center;opacity:.9">${foot(I)}</p></div>`;
  return A4(`<div style="flex:1;display:flex">${rep(3,one)}</div>`,"Recorta las 3 tarjetas y la ranura · Tarjeta para la visera")}});

F.push({id:"ticket",nombre:"Ticket de compra",uso:"Se entrega con el pan, en la caja o en la fila. Parece un ticket: el total es 0,00 porque ya fue pagado.",piezas:"3 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Nombre en el ticket",mensaje:"Texto del sello"},campos:[{k:"items",l:"Productos: nombre | cita",a:1}],
 def:c=>({items:(c.id==="pan"?"Pan de vida | Juan 6:35\n":"")+"Perdón completo | Romanos 8:1\nLugar en la mesa | Salmo 23:5\nVida en abundancia | Juan 10:10\nPaz que guarda | Filipenses 4:7"+(c.id==="pan"?"":"\nFamilia nueva | Salmo 68:6")}),
 render({c,t,I,bn,q}){const st=bn?"#000":pick("#fff",[c.pal.acc2,c.pal.acc,"#B3261E"],4.5);
  const zz=`<svg viewBox="0 0 60 3" preserveAspectRatio="none" style="display:block;width:100%;height:2.4mm"><path d="M0 3 ${Array.from({length:20},(_,i)=>`L${i*3+1.5} 0 L${i*3+3} 3`).join(" ")}Z" fill="#fff"/></svg>`;
  const hr=`<div style="border-top:0.35mm dashed #000;margin:2mm 0"></div>`;
  const it=lines(t.items).slice(0,7).map(pipe).map(([n,s])=>`<div style="display:flex;justify-content:space-between;gap:2mm"><span>1 × ${esc(n)}</span><span>0,00</span></div>${s?`<div style="font-size:2.6mm;color:#444;margin:0 0 1.2mm 5mm">${esc(s)}</div>`:""}`).join("");
  const one=`<div class="pz" style="flex:1;display:flex;flex-direction:column;margin:0 2mm;${bn?"outline:0.3mm dashed #000;":"filter:drop-shadow(0 0 0.25mm #999);"}">${bn?"":zz}<div class="mono" style="flex:1;background:#fff;padding:3mm 4.5mm;font-size:3.2mm;line-height:1.38;display:flex;flex-direction:column;color:#1A1714">
   <div style="display:flex;justify-content:center;height:11mm">${motif(c,bn,"#fff")}</div>
   <div style="text-align:center;${FD(c,80)}font-size:${fz(t.titulo,7,12)}mm;line-height:1.05;margin-top:1.2mm;color:${st}">${esc(strip(t.titulo))}</div>
   <div style="text-align:center;font-size:2.8mm">Ven y ve · ${esc(I.corto)}</div>${hr}
   <div style="display:flex;justify-content:space-between;gap:2mm;flex-wrap:wrap"><span>N.º 0635</span><span>Mesa: la tuya</span></div><div>Atendido por: Jesús</div>${hr}${it}${hr}
   <div style="display:flex;justify-content:space-between;font-weight:700;font-size:4.6mm"><span>TOTAL</span><span>0,00</span></div>
   <div style="align-self:center;margin:3mm 0 1mm;padding:1.2mm 3mm;border:0.6mm double ${st};outline:0.35mm solid ${st};outline-offset:0.8mm;color:${st};font-weight:700;letter-spacing:.05em;transform:rotate(-5deg);text-align:center;font-size:${fz(t.mensaje,3.6,14)}mm">${esc(strip(t.mensaje).toUpperCase())}</div>
   <p style="margin-top:2.4mm;font-size:${fz(t.verso.t,2.9,90)}mm;line-height:1.38">"${esc(t.verso.t)}" ${esc(t.verso.cita)}</p>${hr}
   <div style="display:flex;justify-content:center">${qrBox(q,32,0)}</div>
   <p style="text-align:center;font-size:2.9mm;margin-top:1mm">${esc(t.llamado)}</p>${hr}
   <p style="text-align:center;font-size:2.8mm;margin-top:auto">Gracias por tu visita.<br>Vuelve el domingo: ${esc(I.resumen)}<br>${esc(I.direccion)}${wa(I)?"<br>WhatsApp "+esc(wa(I)):""}</p></div>${bn?"":`<div style="transform:scaleY(-1)">${zz}</div>`}</div>`;
  return A4(`<div style="flex:1;display:flex;padding:2mm 0">${rep(3,one)}</div>`,"Recorta cada ticket por su borde · Ticket de compra",bn?"#fff":"#ece6dc")}});

F.push({id:"etiqueta",nombre:"Etiqueta para botella",uso:"Se pega alrededor de botellas de agua que regalas en canchas o paradas. Papel adhesivo o cinta.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Marca de la etiqueta",mensaje:"Título de la tabla"},campos:[{k:"tabla",l:"Tabla: nombre | valor",a:1}],
 def:()=>({tabla:"Paz | 100 %\nPerdón | 100 %\nEsperanza | 100 %\nCulpa | 0 %\nCosto | 0,00"}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":c.pal.bg,ink=bn?"#000":c.pal.ink,acc=bn?"#000":pick(bg,[c.pal.acc,c.pal.ink],3);
  const rows=lines(t.tabla).slice(0,6).map(pipe).map(([k,v])=>`<div style="display:flex;justify-content:space-between;border-bottom:0.25mm solid #0D2A3A;padding:0.45mm 0"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
  const one=`<div class="pz" style="height:66mm;display:grid;grid-template-columns:56mm minmax(0,1fr) 44mm;${cut(bn)}background:${bg};color:${ink}">
   <div style="padding:5mm;display:flex;flex-direction:column;justify-content:space-between;border-right:0.3mm solid ${bn?"#000":"#ffffff33"}">
    <div style="width:15mm;height:15mm">${motif(c,bn)}</div>
    <div><div style="${FD(c,80)}font-size:${fz(t.titulo,8.4,9)}mm;line-height:.98;color:${acc}">${esc(strip(t.titulo))}</div><div style="font-size:2.8mm;margin-top:1.5mm">Ven y ve · ${esc(c.cita)}</div></div></div>
   <div style="padding:4mm 5mm;background:#FAFAF7;color:#0D2A3A;font-size:2.8mm;line-height:1.3;display:flex;flex-direction:column;gap:1mm">
    <div style="font-weight:700;font-size:3.6mm;border-bottom:0.8mm solid #0D2A3A;padding-bottom:0.8mm;color:#000">${esc(strip(t.mensaje))}</div>${rows}
    <p style="margin-top:auto;font-size:${fz(t.verso.t,2.8,110)}mm"><b>Ingredientes:</b> gracia, verdad y vida. "${esc(t.verso.t)}" ${esc(t.verso.cita)}</p></div>
   <div style="padding:4mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6mm;text-align:center">${qrBox(q,30,1)}
    <b style="font-size:3.2mm;line-height:1.2">${esc(t.llamado)}</b><span style="font-size:2.5mm;line-height:1.25">${esc(I.corto)}</span></div></div>`;
  return A4(`<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between">${rep(4,one)}</div>`,"Recorta las 4 etiquetas · Rodea la botella y pega el extremo · Etiqueta para botella")}});

F.push({id:"noche",nombre:"Tarjeta para la mesa de noche",uso:"Para dejar junto a la cama de un hospital o regalar a quien trabaja de noche. Se lee despacio.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{mensaje:"Línea pequeña de arriba"},campos:[{k:"pasos",l:"Tres pasos, uno por línea",a:1}],
 def:()=>({pasos:"Respira hondo tres veces. No tienes que resolver nada esta noche.\nRepite despacio el versículo de abajo, una frase por respiración.\nDile a Dios lo que te quita el sueño. Él no duerme."}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#0B0A24",ink=bn?"#000":"#F3EEFF",acc=bn?"#000":pick(bg,[c.pal.acc,c.pal.soft,"#FFD84D"],4.5);
  const moon=motif({id:"luz",pal:{acc,acc2:acc,soft:acc,ink,bg}},bn);
  const stars=bn?"":Array.from({length:16},(_,i)=>`<i style="position:absolute;left:${(i*37)%96}%;top:${1+(i*53)%8}%;width:${0.6+(i%3)*0.4}mm;height:${0.6+(i%3)*0.4}mm;border-radius:50%;background:#fff;opacity:${0.3+(i%4)*0.15}"></i>`).join("");
  const P=lines(t.pasos).slice(0,3).map((s,i)=>`<div style="display:flex;gap:3mm"><span style="font-family:'DM Serif Display';font-size:6mm;line-height:1;color:${acc};flex:none;width:4mm">${i+1}</span><p style="font-size:3.3mm;line-height:1.4">${esc(s)}</p></div>`).join("");
  const one=`<div class="pz" style="${cut(bn)}background:${bg};color:${ink};padding:7mm 7mm 5mm;display:flex;flex-direction:column;gap:2.6mm">${stars}
   <div style="position:absolute;right:6mm;top:6mm;width:20mm;height:20mm">${moon}</div>
   <p style="position:relative;font-size:3mm;opacity:.85;max-width:60mm">${esc(strip(t.mensaje))}</p>
   <h2 style="position:relative;${FD(c,74)}font-size:${fz(t.titulo,9.2,30)}mm;line-height:1.04;max-width:64mm">${esc(strip(t.titulo))}</h2>${P}
   <div style="border-left:0.8mm solid ${acc};padding-left:3mm"><p style="font-family:'DM Serif Display';font-size:${fz(t.verso.t,3.9,90)}mm;line-height:1.28">"${esc(t.verso.t)}"</p><p style="font-size:2.9mm;margin-top:1mm;color:${acc}">${esc(t.verso.cita)}</p></div>
   <div style="margin-top:auto;display:flex;gap:4mm;align-items:center;border-top:0.3mm solid ${bn?"#000":"#ffffff33"};padding-top:2.4mm">${qrBox(q,21,1)}
    <p style="font-size:3mm;line-height:1.35"><b style="font-size:3.5mm;color:${acc}">${esc(t.llamado)}</b><br>${foot(I)}</p></div></div>`;
  return A4(grid(2,2,rep(4,one)),"Recorta las 4 tarjetas · Tarjeta para la mesa de noche")}});

F.push({id:"boleto",nombre:"Boleto de bus",uso:"Se reparte en terminales y paradas. La persona arranca el talón con el QR y se queda con su ruta.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Nombre de la ruta",mensaje:"Tarifa"},campos:[{k:"origen",l:"Origen"},{k:"destino",l:"Destino"},{k:"paradas",l:"Paradas"}],
 def:()=>({origen:"Perdido",destino:"Vida en abundancia",paradas:"Admite · Cree · Sigue"}),
 render({c,t,I,bn,q}){const head=bn?"#000":(lum(c.pal.bg)<.08?c.pal.bg:"#14213D");const acc=bn?"#000":pick("#fff",[c.pal.acc,"#2F6BFF"],3),red=bn?"#000":pick("#fff",[c.pal.acc2,"#E5372A"],2.5),grn=bn?"#000":pick("#fff",[c.pal.soft,"#1E9E62"],2.5);
  const fld=(k,v)=>`<div><div style="font-size:2.3mm;color:#555;letter-spacing:.04em">${k}</div><div style="font-family:'Barlow Condensed';font-weight:800;font-size:${fz(v,4.5,22)}mm;line-height:1.05">${esc(v)}</div></div>`;
  const one=`<div class="pz" style="height:64mm;display:grid;grid-template-columns:minmax(0,1fr) 46mm;background:#fff;color:#14213D;${cut(bn)}">
   <div style="display:flex;flex-direction:column">
    <div style="background:${head};color:#fff;display:flex;justify-content:space-between;align-items:center;gap:3mm;padding:2.2mm 5mm"><b style="font-family:'Barlow Condensed';font-weight:800;font-size:${fz(t.titulo,5.2,26)}mm;letter-spacing:.03em">${esc(strip(t.titulo))}</b><span class="mono" style="font-size:2.8mm;flex:none">N.º 001406</span></div>
    <div style="flex:1;padding:3.5mm 5mm;display:flex;flex-direction:column;gap:2.6mm">
     <div style="display:flex;align-items:center;gap:3mm"><div>${fld("ORIGEN",t.origen)}</div><div style="flex:1;position:relative;height:5mm"><div style="position:absolute;left:0;right:0;top:2.3mm;border-top:0.7mm dashed ${acc}"></div><i style="position:absolute;left:0;top:0.8mm;width:3.4mm;height:3.4mm;border-radius:50%;background:${red}"></i><i style="position:absolute;right:0;top:0.8mm;width:3.4mm;height:3.4mm;border-radius:50%;background:${grn}"></i></div><div style="text-align:right">${fld("DESTINO",t.destino)}</div></div>
     <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.2mm">${fld("PASAJERO","Tú")}${fld("TARIFA",strip(t.mensaje))}${fld("ASIENTO","Reservado")}${fld("PARADAS",t.paradas)}${fld("SALIDA",I.resumen||"Domingo")}${fld("ANDÉN",I.corto)}</div>
     <p style="font-size:${fz(t.verso.t,2.9,90)}mm;line-height:1.35;margin-top:auto"><b>Conductor:</b> Jesús. "${esc(t.verso.t)}" ${esc(t.verso.cita)}</p></div></div>
   <div style="border-left:0.5mm dashed #000;padding:3.5mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4mm;text-align:center">
    <div style="font-size:2.3mm;color:#555">Arranca aquí ✂</div>${qrBox(q,29,0)}
    <b style="font-family:'Barlow Condensed';font-weight:800;font-size:4.2mm;line-height:1">${esc(t.llamado)}</b><span style="font-size:2.3mm;line-height:1.25">${esc(I.direccion)}</span></div></div>`;
  return A4(`<div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${rep(4,one)}</div>`,"Recorta los 4 boletos · Dobla y arranca el talón por la línea · Boleto de bus")}});

F.push({id:"colgador",nombre:"Colgador de puerta",uso:"Se cuelga en las manijas al recorrer el barrio orando por cada casa. Deja el WhatsApp para pedir oración.",piezas:"3 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],campos:[{k:"nota",l:"Frase escrita a mano"},{k:"lista",l:"Pedimos por: uno por línea",a:1}],
 def:()=>({nota:"pasamos por tu barrio",lista:"Paz en tu hogar\nSalud para los tuyos\nTrabajo y provisión\nFamilias unidas"}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#FFF4E6",ink=bn?"#000":"#2A1E16",acc=bn?"#000":pick(bg,[c.pal.acc,c.pal.acc2,"#C2481F"],4),grn=bn?"#000":pick(bg,[c.pal.soft,"#2E7D5B"],4);
  const door=motif({id:"puerta",pal:{acc,acc2:"#F2A541",soft:grn,ink,bg}},bn);
  const one=`<div class="pz" style="flex:1;${cut(bn)}background:${bg};color:${ink};padding:6mm 5mm 5mm;display:flex;flex-direction:column;gap:2.8mm">
   <div style="align-self:center;position:relative;width:30mm;height:30mm;border-radius:50%;border:0.4mm dashed ${bn?"#000":"#2A1E1699"};background:#fff"><div style="position:absolute;left:50%;top:-6mm;height:7mm;border-left:0.4mm dashed ${bn?"#000":"#2A1E1699"}"></div></div>
   <div style="font-family:Caveat;font-weight:600;font-size:6mm;color:${acc};line-height:1;text-align:center">${esc(t.nota)}</div>
   <h2 style="${FD(c,78)}font-size:${fz(t.titulo,9.6,24)}mm;line-height:1.04;text-align:center">${esc(strip(t.titulo))}</h2>
   <div style="height:24mm;display:flex;justify-content:center">${door}</div>
   <p style="font-size:${fz(t.mensaje,3.9,130)}mm;line-height:1.45">${hl(t.mensaje,`background:none;font-weight:700;color:${acc}`)}</p>
   <p style="font-size:${fz(t.verso.t,3.7,110)}mm;line-height:1.45;border-left:0.8mm solid ${acc};padding-left:2.5mm">"${esc(t.verso.t)}" <b>${esc(t.verso.cita)}</b></p>
   <div style="font-size:3.5mm;line-height:1.6"><b>Hoy pedimos a Dios por tu casa:</b><br>${lines(t.lista).slice(0,5).map(x=>`<span style="display:inline-block;margin-right:2mm">○ ${esc(x)}</span>`).join("")}</div>
   <div style="margin-top:auto;text-align:center;border:0.5mm solid ${grn};border-radius:3mm;padding:2.2mm"><div style="font-size:3mm">¿Necesitas oración? Escríbenos</div><div style="${FD(c,90)}font-size:4.8mm;color:${grn}">${esc(wa(I)||"WhatsApp")}</div></div>
   <div style="display:flex;gap:3mm;align-items:center">${qrBox(q,26,0)}<p style="font-size:2.9mm;line-height:1.35"><b>${esc(t.llamado)}</b><br>${foot(I)}</p></div></div>`;
  return A4(`<div style="flex:1;display:flex">${rep(3,one)}</div>`,"Recorta los 3 colgadores y el círculo para la manija · Colgador de puerta")}});

F.push({id:"respira",nombre:"Tarjeta para respirar",uso:"Para salas de espera. La persona sigue el cuadrado con el dedo: cuatro tiempos, cuatro frases.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{mensaje:"Instrucción"},campos:[{k:"lados",l:"Cuatro lados: tiempo | frase",a:1}],
 def:()=>({lados:"Inhala · 4 | \"Venid á mí\"\nSostén · 4 | todos los cargados\nExhala · 4 | \"y yo os haré\"\nSuelta · 4 | descansar"}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#E7F1EA",ink=bn?"#000":"#10261C",acc=bn?"#000":pick(bg,[c.pal.acc,"#1E8A5A"],3.5),o=bn?"#000":pick(bg,[c.pal.acc2,"#E08A1E"],2);
  const L=lines(t.lados).slice(0,4).map(pipe);while(L.length<4)L.push(["",""]);
  const lado=(pos,l)=>`<div style="position:absolute;${pos};font-size:2.8mm;line-height:1.25;text-align:center"><b style="font-family:Sora;font-weight:800;font-size:3.1mm;color:${acc}">${esc(l[0])}</b><br>${esc(l[1])}</div>`;
  const one=`<div class="pz" style="${cut(bn)}background:${bg};color:${ink};padding:7mm 7mm 5mm;display:flex;flex-direction:column;gap:2mm">
   <h2 style="${FD(c,80)}font-size:${fz(t.titulo,8.6,10)}mm;line-height:1">${esc(strip(t.titulo))}</h2>
   <p style="font-size:3.1mm">${esc(strip(t.mensaje))}</p>
   <div style="position:relative;height:76mm;margin:3mm 0">
    <div style="position:absolute;left:15mm;right:15mm;top:9mm;bottom:9mm;border:1.4mm solid ${acc};border-radius:2.5mm"></div>
    <i style="position:absolute;left:13mm;top:7mm;width:5.4mm;height:5.4mm;border-radius:50%;background:${o}"></i>
    ${lado("left:15mm;right:15mm;top:0",L[0])}${lado("right:0;top:30mm;width:15mm",L[1])}${lado("left:15mm;right:15mm;bottom:0",L[2])}${lado("left:0;top:30mm;width:15mm",L[3])}
    <div style="position:absolute;left:21mm;right:21mm;top:19mm;bottom:19mm;display:grid;place-items:center;text-align:center;font-size:${fz(t.verso.t,3.3,90)}mm;line-height:1.38">"${esc(t.verso.t)}"<br><b>${esc(t.verso.cita)}</b></div></div>
   <div style="margin-top:auto;display:flex;gap:3mm;align-items:center">${qrBox(q,24,0)}<p style="font-size:2.9mm;line-height:1.35"><b>${esc(t.llamado)}</b><br>${foot(I)}</p></div></div>`;
  return A4(grid(2,2,rep(4,one)),"Recorta las 4 tarjetas · Tarjeta para respirar")}});

F.push({id:"wifi",nombre:"Tarjeta Wi‑Fi",uso:"Como la tarjeta con la clave del Wi‑Fi de un café. Se deja en mesas, cibers y salas de espera, con permiso del local.",piezas:"8 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Encabezado",mensaje:"Frase"},campos:[{k:"red",l:"Nombre de la red"},{k:"clave",l:"Contraseña"}],
 def:c=>({red:c.tx&&c.tx.red||"JESUS_TE_ESCUCHA",clave:c.tx&&c.tx.clave||"no la necesitas"}),
 render({c,t,I,bn,q}){const top=bn?"#000":"#0E1116",acc=bn?"#000":pick("#fff",[c.pal.acc,"#1E9E62"],3),sig=bn?"#fff":pick(top,[c.pal.acc,"#3DDC97"],4.5);
  const bars=`<span style="display:inline-flex;gap:0.6mm;align-items:flex-end;height:3.4mm">${[1.2,2,2.8,3.4].map(h=>`<i style="display:block;width:1mm;height:${h}mm;background:${acc}"></i>`).join("")}</span>`;
  const row=(k,v,big)=>`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:2mm;border-bottom:0.25mm solid #d8d8d8;padding:0.8mm 0"><span style="font-size:2.5mm;color:#555">${k}</span><b class="mono" style="font-size:${big?fz(v,3.6,16):3}mm;text-align:right;overflow-wrap:anywhere">${esc(v)}</b></div>`;
  const one=`<div class="pz" style="${cut(bn)}background:#fff;color:#111;display:flex;flex-direction:column">
   <div style="background:${top};color:#fff;display:flex;align-items:center;gap:2.4mm;padding:2mm 4mm"><span style="width:6mm;height:6mm">${motif({id:"wifi",pal:{acc:sig,acc2:sig,soft:sig,ink:"#fff",bg:top}},false)}</span><b style="font-family:'Space Grotesk';font-weight:700;font-size:${fz(t.titulo,4,18)}mm">${esc(strip(t.titulo))}</b><span style="margin-left:auto;font-size:2.4mm;opacity:.8">Ven y ve</span></div>
   <div style="flex:1;display:grid;grid-template-columns:minmax(0,1fr) 27mm;gap:3mm;padding:2.6mm 4mm 3mm">
    <div style="display:flex;flex-direction:column;gap:0.6mm">${row("Red",t.red,1)}${row("Contraseña",t.clave)}<div style="display:flex;justify-content:space-between;align-items:center;padding:0.8mm 0"><span style="font-size:2.5mm;color:#555">Señal</span><span style="display:flex;gap:1.5mm;align-items:center">${bars}<b style="font-size:2.8mm">siempre</b></span></div>
     <p style="font-size:${fz(t.mensaje,3,40)}mm;font-weight:700;margin-top:0.6mm">${hl(t.mensaje,`background:none;color:${acc}`)}</p>
     <p style="font-size:${fz(t.verso.t,2.6,70)}mm;line-height:1.3;color:#333;margin-top:auto">"${esc(t.verso.t)}" ${esc(t.verso.cita)}</p></div>
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1mm;text-align:center">${qrBox(q,24,0)}<span style="font-size:2.4mm;font-weight:700;line-height:1.2">${esc(t.llamado)}</span><span style="font-size:2.1mm;line-height:1.2;color:#444">${esc(I.corto)}</span></div></div></div>`;
  return A4(grid(2,4,rep(8,one)),"Recorta las 8 tarjetas · Tarjeta Wi‑Fi")}});

F.push({id:"vale",nombre:"Vale de regalo",uso:"Un vale para regalar en ferias, cumpleaños o visitas. Tiene espacio para escribir a quién se lo das.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Encabezado",mensaje:"Frase"},campos:[{k:"valepor",l:"Vale por"},{k:"vence",l:"Vence"}],
 def:c=>({valepor:c.tx&&c.tx.valepor||"Una vida nueva",vence:c.tx&&c.tx.vence||"Nunca"}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#3B0D1C",ink=bn?"#000":"#FFF1E6",gold=bn?"#000":"#F4C26B";
  const one=`<div class="pz" style="height:64mm;display:grid;grid-template-columns:minmax(0,1fr) 50mm;${cut(bn)}background:${bg};color:${ink}">
   <div style="margin:3mm;border:0.5mm solid ${gold};outline:0.25mm solid ${gold};outline-offset:-1.6mm;padding:4mm 5mm;display:flex;flex-direction:column;gap:1.8mm">
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:3mm"><span style="font-family:'Abril Fatface';font-size:12mm;line-height:.9;color:${gold}">VALE</span><span style="font-size:2.6mm;letter-spacing:.08em">${esc(strip(t.titulo).toUpperCase())}</span></div>
    <div style="font-size:2.8mm">Vale por</div><div style="${FD(c,90)}font-size:${fz(t.valepor,7.4,18)}mm;line-height:1">${esc(t.valepor)}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;font-size:2.8mm;margin-top:1mm"><span>Para: <span style="display:inline-block;width:70%;border-bottom:0.3mm solid ${gold}"></span></span><span>De: <span style="display:inline-block;width:75%;border-bottom:0.3mm solid ${gold}"></span></span></div>
    <div style="font-size:2.8mm">Precio: ya pagado · Vence: ${esc(t.vence)}</div>
    <p style="font-size:${fz(t.verso.t,2.8,90)}mm;line-height:1.35;margin-top:auto;opacity:.95">"${esc(t.verso.t)}" ${esc(t.verso.cita)}</p></div>
   <div style="border-left:0.5mm dashed ${gold};padding:4mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6mm;text-align:center">${qrBox(q,28,1)}
    <b style="font-size:3.2mm;line-height:1.2">${esc(t.llamado)}</b><span style="font-size:2.5mm;line-height:1.25">${hl(t.mensaje,"background:none;font-weight:700")}</span><span style="font-size:2.3mm;opacity:.85">${esc(I.corto)}</span></div></div>`;
  return A4(`<div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${rep(4,one)}</div>`,"Recorta los 4 vales · Escribe a quién se lo regalas · Vale de regalo")}});

F.push({id:"adorno",nombre:"Adorno para el árbol",uso:"Un adorno redondo para colgar en árboles de Navidad de casas, locales o ferias. Se cuelga con un hilo.",piezas:"6 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],campos:[],def:()=>({}),
 render({c,t,I,bn,q}){const col=bn?"#fff":pick("#fff",[c.pal.acc2,"#9E1F2B"],4.5),ink=bn?"#000":"#FFF7EC",gold=bn?"#000":"#E9B949";
  const star=motif({id:"navidad",pal:{acc:gold,acc2:gold,soft:gold,ink,bg:col}},bn);
  const one=`<div class="pz" style="display:flex;flex-direction:column;align-items:center;justify-content:center">
   <div style="width:13mm;height:6mm;border:0.4mm solid ${bn?"#000":"#9a7b2e"};background:${bn?"#fff":"#D9B45A"};border-radius:1.2mm 1.2mm 0 0;display:grid;place-items:center"><i style="display:block;width:2.6mm;height:2.6mm;border-radius:50%;border:0.4mm solid #000;background:#fff"></i></div>
   <div style="width:84mm;height:84mm;border-radius:50%;background:${col};color:${ink};${bn?"border:0.4mm dashed #000;":`box-shadow:inset -5mm -6mm 0 0 #00000022,inset 3mm 3mm 0 0 #ffffff1a;`}display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:9mm 13mm;gap:1.6mm">
    <div style="width:8mm;height:8mm">${star}</div>
    <h2 style="${FD(c,80)}font-size:${fz(t.titulo,5.6,22)}mm;line-height:1.05">${esc(strip(t.titulo))}</h2>
    <p style="font-size:${fz(t.mensaje,2.9,50)}mm;line-height:1.3">${hl(t.mensaje,`background:none;color:${gold};font-weight:700`)}</p>
    <p style="font-size:${fz(t.verso.t,2.5,90)}mm;line-height:1.3;opacity:.95">"${esc(t.verso.t)}" ${esc(t.verso.cita)}</p>
    ${qrBox(q,17,0.8)}<span style="font-size:2.2mm;line-height:1.2">${esc(t.llamado)} · ${esc(I.corto)}</span></div></div>`;
  return A4(grid(2,3,rep(6,one)),"Recorta los círculos, perfora la tapita y cuélgalos con un hilo · Adorno para el árbol")}});

F.push({id:"semillas",nombre:"Sobre de semillas",uso:"Se dobla y se pega como un sobre. Mete unas semillas reales adentro y regálalo en ferias, escuelas o mercados.",piezas:"2 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{mensaje:"Frase del frente"},campos:[{k:"variedad",l:"Variedad de semilla"},{k:"pasos",l:"Cómo sembrar: paso | texto",a:1}],
 def:c=>({variedad:c.tx&&c.tx.variedad||"Girasol",pasos:"Siembra | Entierra la semilla a dos dedos de profundidad.\nRiega | Un poco de agua cada día, sin ahogarla.\nEspera | En unos días verás el brote. Así obra Dios en una vida."}),
 render({c,t,I,bn,q}){const kraft=bn?"#fff":"#E9DCC4",ink=bn?"#000":"#2D2416",grn=bn?"#000":pick(kraft,[c.pal.acc,"#4F7A28"],4),org=bn?"#000":pick(kraft,[c.pal.acc2,"#B5611A"],3);
  const sprout=motif({id:"semilla",pal:{acc:grn,acc2:org,soft:grn,ink,bg:kraft}},bn);
  const P=lines(t.pasos).slice(0,3).map(pipe).map(([k,v])=>`<div><b style="font-family:'Alfa Slab One';font-weight:400;font-size:3.4mm;color:${grn}">${esc(k)}</b><p style="font-size:2.9mm;line-height:1.35">${esc(v)}</p></div>`).join("");
  const flap=side=>`<div style="background:${bn?"#fff":"#efe5d3"};border:0.3mm dashed #777;clip-path:polygon(${side==="l"?"100% 0,100% 100%,0 94%,0 6%":"0 0,100% 6%,100% 94%,0 100%"});display:grid;place-items:center"><span style="writing-mode:vertical-rl;font-size:2.2mm;color:#666">pegar</span></div>`;
  const one=`<div class="pz" style="width:96mm;display:grid;grid-template-columns:8mm 80mm 8mm;grid-template-rows:20mm 116mm 116mm">
   <div></div><div style="background:${bn?"#fff":"#efe5d3"};border:0.3mm dashed #777;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);display:grid;place-items:center;font-size:2.4mm;color:#666">dobla aquí y cierra</div><div></div>
   <div></div><div style="background:${kraft};color:${ink};border:0.3mm solid ${bn?"#000":"#b9a682"};padding:4mm;display:flex;flex-direction:column">
    <div style="border:0.6mm solid ${ink};outline:0.25mm solid ${ink};outline-offset:-1.4mm;flex:1;padding:4mm;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2mm">
     <span style="font-size:2.6mm;letter-spacing:.12em">SEMILLAS · VEN Y VE</span>
     <div style="font-family:'Alfa Slab One';font-size:${fz(t.variedad,9,8)}mm;line-height:1;color:${org}">${esc(t.variedad.toUpperCase())}</div>
     <div style="width:36mm;height:36mm;margin:1mm 0">${sprout}</div>
     <h2 style="${FD(c,80)}font-size:${fz(t.titulo,6,20)}mm;line-height:1.05">${esc(strip(t.titulo))}</h2>
     <p style="font-size:${fz(t.mensaje,3.1,60)}mm;line-height:1.35">${hl(t.mensaje,`background:none;color:${grn};font-weight:700`)}</p>
     <span style="margin-top:auto;font-size:2.6mm">Contiene: semillas y una promesa · ${esc(I.corto)}</span></div></div><div></div>
   ${flap("l")}<div style="background:${kraft};color:${ink};border:0.3mm solid ${bn?"#000":"#b9a682"};border-top:0.4mm dashed #000;padding:6mm 6mm 5mm;transform:rotate(180deg);display:flex;flex-direction:column;gap:2.4mm">
     <b style="font-family:'Alfa Slab One';font-weight:400;font-size:4.6mm">Cómo sembrar</b>${P}
     <p style="font-size:${fz(t.verso.t,3.1,90)}mm;line-height:1.38;border-left:0.8mm solid ${grn};padding-left:2.4mm">"${esc(t.verso.t)}" <b>${esc(t.verso.cita)}</b></p>
     <div style="margin-top:auto;display:flex;gap:3mm;align-items:center">${qrBox(q,24,0)}<p style="font-size:2.7mm;line-height:1.35"><b>${esc(t.llamado)}</b><br>${foot(I)}</p></div></div>${flap("r")}</div>`;
  return A4(`<div style="flex:1;display:flex;justify-content:space-between;align-items:flex-start">${one}${one}</div>`,"Recorta por el borde, dobla por la línea del medio, pega las aletas y cierra · Sobre de semillas")}});

F.push({id:"tablero",nombre:"Tablero de cambio",uso:"Como el tablero del cuarto árbitro. Se reparte en canchas y ligas: sale lo que pesa, entra Jesús.",piezas:"4 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],campos:[{k:"sale",l:"Sale"},{k:"entra",l:"Entra"}],
 def:c=>({sale:c.tx&&c.tx.sale||"Culpa",entra:c.tx&&c.tx.entra||"Perdón"}),
 render({c,t,I,bn,q}){const bg=bn?"#fff":"#0B3D2E",ink=bn?"#000":"#F2FFF7",red=bn?"#000":"#FF4D4D",grn=bn?"#000":"#5CFF9D",gold=bn?"#000":pick(bg,[c.pal.acc,"#FFD23F"],4.5);
  const panel=(lab,v,col,up)=>`<div style="flex:1;display:flex;align-items:center;gap:4mm;padding:4mm 4mm;border:0.4mm solid ${bn?"#000":"#333"};border-radius:1.6mm;background:${bn?"#fff":"#050505"}">
    <svg viewBox="0 0 20 20" width="11mm" height="11mm" aria-hidden="true"><path d="${up?"M10 2 L18 12 H13 V18 H7 V12 H2Z":"M10 18 L18 8 H13 V2 H7 V8 H2Z"}" fill="${bn?"none":col}" stroke="${col}" stroke-width="${bn?1.2:0}"/></svg>
    <div><div style="font-family:'Bebas Neue';font-size:4.2mm;letter-spacing:.1em;color:${col}">${lab}</div><div style="font-family:'Bebas Neue';font-size:${fz(v,15,8)}mm;line-height:.9;color:${col};${bn?"":`text-shadow:0 0 1.2mm ${col}66`}">${esc(v.toUpperCase())}</div></div></div>`;
  const one=`<div class="pz" style="${cut(bn)}background:${bg};color:${ink};padding:6mm;display:flex;flex-direction:column;gap:2.6mm">
   <div style="align-self:center;width:18mm;height:3mm;border-radius:1.5mm 1.5mm 0 0;background:${bn?"#fff":"#222"};border:0.4mm solid ${bn?"#000":"#444"};border-bottom:0"></div>
   <div style="margin-top:-2.6mm;padding:3mm;border-radius:3mm;background:${bn?"#fff":"#151515"};border:0.5mm solid ${bn?"#000":"#333"};display:flex;flex-direction:column;gap:2mm">${panel("SALE",t.sale,red,false)}${panel("ENTRA",t.entra,grn,true)}</div>
   <h2 style="font-family:'Bebas Neue';font-size:${fz(t.titulo,11,12)}mm;line-height:.95;color:${gold};margin-top:1.5mm">${esc(strip(t.titulo))}</h2>
   <p style="font-size:${fz(t.mensaje,3.4,60)}mm;line-height:1.35;font-weight:700">${hl(t.mensaje,`background:none;color:${gold}`)}</p>
   <p style="font-size:${fz(t.verso.t,3.4,100)}mm;line-height:1.4">"${esc(t.verso.t)}" <b>${esc(t.verso.cita)}</b></p>
   <div style="margin-top:auto;display:flex;gap:3mm;align-items:center">${qrBox(q,24,1)}<p style="font-size:2.8mm;line-height:1.35"><b style="color:${gold}">${esc(t.llamado)}</b><br>${foot(I)}</p></div></div>`;
  return A4(grid(2,2,rep(4,one)),"Recorta los 4 tableros · Tablero de cambio")}});

F.push({id:"postit",nombre:"Nota adhesiva",uso:"Una nota de pendientes para pegar en escritorios, casilleros o refrigeradores. El último pendiente ya está hecho.",piezas:"6 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{mensaje:"Frase en tinta roja"},campos:[{k:"lista",l:"Pendientes (empieza con x los que ya están hechos)",a:1}],
 def:c=>({lista:c.tx&&c.tx.lista||"Pagar las cuentas\nResponder mensajes\nTerminar el informe\nx Ser amado por Dios (Juan 3:16)"}),
 render({c,t,I,bn,q}){const y=bn?"#fff":"#FFE873",ink=bn?"#000":"#2B2A1F",red=bn?"#000":"#D63E25";
  const it=lines(t.lista).slice(0,5).map(s=>{const d=/^x\s+/i.test(s);s=s.replace(/^x\s+/i,"");return `<div style="display:flex;gap:2.2mm;align-items:flex-start"><span style="flex:none;width:3.6mm;height:3.6mm;margin-top:0.9mm;border:0.45mm solid ${ink};border-radius:0.6mm;position:relative">${d?`<svg viewBox="0 0 10 10" style="position:absolute;left:-0.6mm;top:-1.6mm;width:5mm;height:5mm"><path d="M1 5 L4 8 L9 1" stroke="${red}" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`:""}</span><span style="${d?`color:${red};font-weight:700`:""}">${esc(s)}</span></div>`}).join("");
  const one=`<div class="pz" style="display:grid;place-items:center"><div style="width:86mm;height:84mm;background:${y};color:${ink};${bn?"border:0.4mm dashed #000;":"box-shadow:0 1.2mm 2mm #0002;"}clip-path:polygon(0 0,100% 0,100% 88%,88% 100%,0 100%);position:relative;padding:5mm 6mm;display:flex;flex-direction:column;gap:1.6mm;font-family:Kalam;transform:rotate(${bn?0:-1}deg)">
    <i style="position:absolute;right:0;bottom:0;width:10.3mm;height:10.3mm;background:${bn?"#fff":"#E9CF4F"};${bn?"border-left:0.4mm dashed #000;border-top:0.4mm dashed #000;":""}"></i>
    <h2 style="font-family:Kalam;font-weight:700;font-size:${fz(t.titulo,6,18)}mm;line-height:1;text-decoration:underline;text-decoration-thickness:0.4mm;text-underline-offset:1mm">${esc(strip(t.titulo))}</h2>
    <div style="font-size:3.9mm;line-height:1.3;display:flex;flex-direction:column;gap:0.6mm">${it}</div>
    <p style="font-size:${fz(t.mensaje,3.8,34)}mm;color:${red};font-weight:700;line-height:1.2">${esc(strip(t.mensaje))}</p>
    <div style="margin-top:auto;display:flex;gap:2.4mm;align-items:flex-end;padding-right:9mm"><p style="flex:1;font-family:'Atkinson Hyperlegible';font-size:${fz(t.verso.t,2.4,70)}mm;line-height:1.3">"${esc(t.verso.t)}" ${esc(t.verso.cita)}<br><b>${esc(t.llamado)}</b> · ${esc(I.corto)}</p>${qrBox(q,18,0.6)}</div></div></div>`;
  return A4(grid(2,3,rep(6,one)),"Recorta las 6 notas · Pégalas con cinta · Nota adhesiva")}});

F.push({id:"carta",nombre:"Carta para ti",uso:"Una carta en hoja completa que se dobla en tres y se entrega en un sobre. Ideal para visitas, hospitales y personas que se alejaron.",piezas:"1 por hoja",grupo:"tratado",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Saludo",mensaje:"Firma"},campos:[{k:"cuerpo",l:"Texto de la carta (un párrafo por línea)",a:1},{k:"pd",l:"Posdata de la iglesia",a:1}],
 def:()=>({cuerpo:"Te conozco desde antes de que nacieras. Sé cuántas veces te has levantado cansado y cuántas veces lloraste sin que nadie lo notara.\nNo estás aquí por accidente: eres hechura mía (Efesios 2:10). Con amor eterno te he amado (Jeremías 31:3).\nNo te pido que arregles tu vida primero. Mi Hijo vino a buscarte tal como estás (Lucas 19:10) y dio su vida por ti cuando aún no lo conocías (Romanos 5:8).\nSi estás cansado, ven: yo te haré descansar (Mateo 11:28). Si te sientes lejos, la puerta sigue abierta (Apocalipsis 3:20).\nTe espero con los brazos abiertos, como el padre que corrió a abrazar a su hijo cuando volvió a casa (Lucas 15:20).",pd:"Somos una iglesia del barrio y nos encantaría conocerte. Puedes escribirnos para pedir oración o hacer una pregunta, sin compromiso."}),
 render({c,t,I,bn,q}){const acc=bn?"#000":pick("#fff",[c.pal.acc,c.pal.acc2,c.pal.ink,"#1A1714"],4.5);
  const fold=y=>`<i style="position:absolute;left:0;top:${y}mm;width:6mm;border-top:0.3mm solid #999"></i><i style="position:absolute;right:0;top:${y}mm;width:6mm;border-top:0.3mm solid #999"></i>`;
  const tot=lines(t.cuerpo).join(" ").length;const P=lines(t.cuerpo).map(s=>`<p style="font-size:${tot>1100?3.8:tot>800?4.3:4.7}mm;line-height:1.68;margin-bottom:4mm">${esc(s)}</p>`).join("");
  const body=`<div class="hoja pz" style="width:210mm;height:297mm;padding:16mm 20mm 12mm;display:flex;flex-direction:column;color:#1A1714">${fold(99)}${fold(198)}
   <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10mm"><div style="font-size:3mm;color:#666">Para: ______________________</div><div style="width:20mm;height:20mm">${motif(c,bn,"#fff")}</div></div>
   <h1 style="${FD(c,84)}font-size:${fz(t.titulo,11,26)}mm;line-height:1.05;margin:8mm 0 8mm;color:${acc}">${esc(strip(t.titulo))}</h1>${P}
   <p style="font-family:Caveat;font-weight:600;font-size:8.4mm;margin-top:3mm">${esc(strip(t.mensaje))}</p>
   <div style="margin-top:auto;border-top:0.4mm solid ${acc};padding-top:5mm;display:grid;grid-template-columns:minmax(0,1fr) 34mm;gap:8mm;align-items:center">
    <div><p style="font-size:3.4mm;line-height:1.5"><b>P. D.</b> ${esc(t.pd)}</p><p style="font-size:3.2mm;line-height:1.5;margin-top:2mm;font-style:italic">"${esc(t.verso.t)}" ${esc(t.verso.cita)}</p><p style="font-size:3.1mm;line-height:1.5;margin-top:2mm"><b>${esc(I.nombre)}</b> · ${esc(I.direccion)}${I.resumen?" · "+esc(I.resumen):""}${wa(I)?" · WhatsApp "+esc(wa(I)):""}</p></div>
    <div style="text-align:center">${qrBox(q,34,0)}<p style="font-size:2.8mm;font-weight:700;margin-top:1.4mm">${esc(t.llamado)}</p></div></div></div>`;
  return body}});

F.push({id:"tarjetas",nombre:"8 tarjetas para regalar",uso:"Tarjetas pequeñas con frases distintas, para regalar en mano o dejar en lugares públicos.",piezas:"8 por hoja",grupo:"tarjeta",
 usa:["llamado"],campos:[{k:"frases",l:"Ocho frases: frase con *resaltado* | cita",a:1}],
 def:c=>({frases:[...c.senales,`*${c.hero.titulo.replace(/\*/g,"")}*|${c.cita}`,`${c.afiche.mensaje}|${c.cita}`,"*Ven y ve.*|Juan 1:46"].slice(0,8).join("\n")}),
 render({c,t,I,bn,q}){const p=c.pal;
  const cards=lines(t.frases).slice(0,8).map(pipe).map(([m,ci],i)=>`<div class="pz" style="${cut(bn)}display:flex;flex-direction:column;background:#fff">
   <div style="height:2.4mm;background:${bn?"#000":[p.acc2,p.acc,p.soft][i%3]}"></div>
   <div style="flex:1;padding:3.6mm 5mm 3mm;display:flex;flex-direction:column;gap:2.4mm">
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:3mm;font-weight:700"><span>Ven y ve · ${esc(c.nombre)}</span><span style="width:6mm;height:6mm">${motif(c,bn,"#fff")}</span></div>
    <div style="flex:1;display:flex;gap:3.5mm;align-items:center"><div style="flex:1;display:flex;flex-direction:column;gap:2mm">
     <p style="${FD(c,88)}font-size:${fz(m,5.4,46)}mm;line-height:1.18">${hl(m,`background:${bn?"#000":p.acc};color:${bn?"#fff":"#1A1714"};padding:0 1.2mm;box-decoration-break:clone;-webkit-box-decoration-break:clone`)}</p>
     <p style="font-size:3.1mm;font-weight:700">${esc(ci)}</p></div>
     <div style="flex:none;text-align:center">${qrBox(q,24,0)}<div style="font-size:2.8mm;font-weight:700">${esc(t.llamado)}</div></div></div>
    <div style="font-size:2.7mm;border-top:0.3mm solid #000;padding-top:1.5mm">${foot(I)}</div></div></div>`).join("");
  return A4(grid(2,4,cards),"Recorta las 8 tarjetas · "+c.nombre)}});

F.push({id:"separador",nombre:"Separadores de libro",uso:"Seis separadores con versículos de un mismo tema. Se regalan en librerías, colegios y bibliotecas.",piezas:"6 por hoja",grupo:"tarjeta",
 usa:["llamado"],campos:[{k:"tema",l:"Tema de los versículos",tipo:"tema"}],
 def:c=>({tema:(VYV.VX[c.ancla]||{temas:["esperanza"]}).temas[0]}),
 render({c,t,I,bn,q}){const p=c.pal;const T=VYV.TEMAS.find(x=>x[0]===t.tema)||VYV.TEMAS[0];
  const vs=VYV.VERSOS.filter(v=>v.temas.includes(T[0])).slice(0,6);while(vs.length<6)vs.push(VYV.VX.jn3_16);
  const cards=vs.map((v,i)=>{const dark=!bn&&i%2===0;const bg=bn?"#fff":dark?p.bg:"#fff",ink=bn?"#000":dark?p.ink:"#1A1714",acc=bn?"#000":pick(bg,[p.acc,p.acc2,p.ink,dark?"#FFFFFF":"#1A1714"],3);
   return `<div class="pz" style="${cut(bn)}background:${bg};color:${ink};padding:6mm 5mm 4mm;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2.4mm">
    <i style="display:block;width:5mm;height:5mm;border-radius:50%;border:0.4mm dashed ${bn?"#000":ink}"></i>
    <span style="font-size:2.7mm;letter-spacing:.06em;color:${acc}">${esc(T[1])}</span>
    <div style="width:10mm;height:10mm">${motif(c,bn,bg)}</div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:2.4mm"><p style="${FD(c,92)}font-size:${fz(v.t,5,70)}mm;line-height:1.28">"${esc(v.t)}"</p>
    <b style="font-size:3.2mm;color:${acc}">${esc(v.cita)}</b></div>
    <div>${qrBox(q,20,1)}</div><span style="font-size:2.5mm;line-height:1.25">${esc(t.llamado)}<br>${esc(I.corto)}</span></div>`}).join("");
  return A4(grid(3,2,cards),"Recorta los 6 separadores · Tema: "+T[1])}});

F.push({id:"mini",nombre:"Mini tratado A6",uso:"El tratado clásico de bolsillo: una pregunta, tres pasos con la Palabra y la invitación.",piezas:"4 por hoja",grupo:"tarjeta",
 usa:["titulo","mensaje","verso","llamado"],etq:{titulo:"Pregunta",mensaje:"Texto junto al QR"},campos:[{k:"pasos",l:"Tres pasos: etiqueta | texto",a:1}],
 def:c=>({pasos:`Detente | ${c.senales[0].split("|")[0].replace(/\*/g,"")}\nEntrega | Lo que cargas, déjalo en sus manos: él tiene cuidado de ti.\nSigue | Jesús dijo: "Yo soy el camino, y la verdad, y la vida."`}),
 render({c,t,I,bn,q}){const p=c.pal;const acc=bn?"#000":pick("#fff",[p.acc2,p.acc,p.ink,"#1A1714"],3.5);
  const S=lines(t.pasos).slice(0,3).map(pipe).map(([k,v],i)=>`<div style="display:flex;gap:3mm;align-items:flex-start"><span style="flex:none;width:6mm;height:6mm;border-radius:50%;${bn?"border:0.5mm solid #000":"background:"+[p.acc2,p.acc,p.soft][i]};display:grid;place-items:center;font-weight:700;font-size:3.2mm;color:${bn?"#000":"#1A1714"}">${i+1}</span><div><div style="${FD(c,90)}font-size:4mm">${esc(k)}</div><div style="font-size:3.1mm;line-height:1.36">${esc(v)}</div></div></div>`).join("");
  const one=`<div class="pz" style="${cut(bn)}background:#fff;color:#1A1714;padding:6mm 6.5mm 4.5mm;display:flex;flex-direction:column;gap:2.6mm">
   <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:0.9mm solid ${acc};padding-bottom:2mm"><span style="font-size:3mm;font-weight:700">Ven y ve · ${esc(c.nombre)}</span><span style="width:7mm;height:7mm">${motif(c,bn,"#fff")}</span></div>
   <h2 style="${FD(c,72)}font-size:${fz(t.titulo,7,26)}mm;line-height:1.05">${esc(strip(t.titulo))}</h2>
   <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:2.8mm">${S}
   <p style="font-size:${fz(t.verso.t,3.1,110)}mm;line-height:1.38;border-left:0.8mm solid ${acc};padding-left:2.6mm">"${esc(t.verso.t)}" <b>${esc(t.verso.cita)}</b></p></div>
   <div style="display:flex;gap:3.5mm;align-items:center;border:0.5mm solid #1A1714;border-radius:3mm;padding:2.2mm">${qrBox(q,20,0)}<div><div style="${FD(c,80)}font-size:5mm;line-height:1">${esc(t.llamado)}</div><div style="font-size:3.1mm;font-weight:700;line-height:1.3;margin-top:1mm">${hl(t.mensaje,"background:none")}</div></div></div>
   <div style="font-size:2.9mm;line-height:1.35">${foot(I,wa(I)?" · WhatsApp "+esc(wa(I)):"")}</div></div>`;
  return A4(grid(2,2,rep(4,one)),"Recorta los 4 mini tratados · "+c.nombre)}});

F.push({id:"afiche",nombre:"Afiche A3",uso:"Para paredes, carteleras y vitrinas. El QR se lee a varios metros.",piezas:"1 por hoja A3",grupo:"afiche",hoja:"A3",
 usa:["titulo","mensaje","verso"],etq:{mensaje:"Frase resaltada"},campos:[{k:"escanea",l:"Texto junto al QR"},{k:"aviso",l:"Aviso pequeño"}],
 def:c=>({escanea:c.afiche.escanea,aviso:c.afiche.aviso}),
 render({c,t,I,bn,q}){const p=c.pal;const bg=bn?"#fff":p.bg,ink=bn?"#000":p.ink,acc=bn?"#000":pick(bg,[p.acc,p.ink],3);
  return `<div class="hoja pz" style="width:297mm;height:420mm;background:${bg};color:${ink};padding:22mm 22mm 0;display:flex;flex-direction:column">
  <div style="position:absolute;top:-6mm;right:-18mm;width:150mm;height:150mm">${motif(c,bn)}</div>
  <div style="position:relative;display:flex;align-items:center;gap:5mm;font-size:7mm;font-weight:700"><span style="display:inline-flex;gap:2mm">${[p.acc2,p.acc,p.soft].map(x=>`<i style="display:block;width:6mm;height:6mm;border-radius:50%;${bn?"border:1mm solid #000":"background:"+x}"></i>`).join("")}</span>Ven y ve · ${esc(c.nombre)}</div>
  <h1 style="position:relative;margin-top:58mm;${FD(c,66)}font-size:${fz(t.titulo,44,16)}mm;line-height:.95;max-width:240mm">${esc(strip(t.titulo))}</h1>
  <p style="position:relative;margin-top:10mm;font-size:${fz(t.mensaje,13,40)}mm;line-height:1.2;font-weight:700;max-width:245mm">${hl(t.mensaje,`background:${acc};color:${bn?"#fff":bg};padding:0 3mm;border-radius:2mm;box-decoration-break:clone;-webkit-box-decoration-break:clone`)}</p>
  <p style="position:relative;margin-top:9mm;font-size:${fz(t.verso.t,7.4,110)}mm;line-height:1.35;max-width:235mm">"${esc(t.verso.t)}" <b>${esc(t.verso.cita)}</b></p>
  <div style="position:relative;margin-top:auto;margin-bottom:14mm;display:flex;align-items:center;gap:12mm">${qrBox(q,96,5)}
   <div><div style="${FD(c,70)}font-size:20mm;line-height:1;color:${acc}">Escanea</div><p style="margin-top:4mm;font-size:8.5mm;font-weight:700;line-height:1.3">${esc(t.escanea)}</p><p style="margin-top:3mm;font-size:6mm;line-height:1.35">${esc(t.aviso)}</p></div></div>
  <div style="position:relative;margin:0 -22mm;padding:8mm 22mm 10mm;background:${bn?"#fff":"#F7EFE3"};color:#1A1714;${bn?"border-top:1mm solid #000;":""}display:flex;justify-content:space-between;align-items:center;gap:8mm;flex-wrap:wrap">
   <div><div style="font-size:10mm;font-weight:700">${esc(I.corto)}</div><div style="font-size:6mm">${esc(I.direccion)}${I.ciudad?" · "+esc(I.ciudad):""}</div></div>
   <div style="text-align:right"><div style="font-size:7.5mm;font-weight:700">${esc(I.resumen)}</div><div style="font-size:6mm">${wa(I)?"WhatsApp "+esc(wa(I)):""}</div></div></div></div>`}});

const BYID=Object.fromEntries(F.map(f=>[f.id,f]));
function build(f,ctx){const html=f.render(ctx);return doc(f.nombre+" · "+ctx.c.nombre,(f.hoja||"A4")+" portrait",html)}
return {FORMATOS:F,BYID,build,motif,esc,hl,strip,lines,pipe,FD,pick};
})();
