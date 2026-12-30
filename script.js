// PEGA AQUÍ los datos de tu proyecto (clave anon / publishable, nunca la secreta)
const SUPABASE_URL='https://ravufejgtawbnwzzelhp.supabase.co',SUPABASE_KEY='sb_publishable_f-fyWeMtCXcRKSKYExDyJw_ZTcj23Jr';
// PEGA AQUÍ los enlaces de tus redes
const TIKTOK='https://www.tiktok.com/',FACEBOOK='https://www.facebook.com/';
let WA='59178323429';
const CATS=['Pisos','Ripados','Pasto sintético','Revestimientos','Accesorios'];
const EJEMPLO=[{"categoria": "Pisos", "nombre": "Piso adhesivo PVC 2 mm", "precio": 75, "unidad": "m2", "colores": ["Beige claro", "Naranja madera", "Gris topo", "Marrón medio", "Gris oscuro", "Nogal", "Gris claro"], "medidas": "Piezas de 1,20 × 0,18 m, 20 por caja", "descripcion": "", "imagen": "img/560b52b2.jpg", "precio_caja": 337.5, "m2_por_caja": 4.5, "id": "ej0"}, {"categoria": "Ripados", "nombre": "Paneles ripados", "precio": null, "unidad": "pieza", "colores": [], "medidas": "", "descripcion": "Varios tonos madera, blanco, negro y gris.", "imagen": "img/47025944.jpg", "id": "ej1"}, {"categoria": "Revestimientos", "nombre": "Láminas tipo mármol 3D", "precio": null, "unidad": "rollo", "colores": ["Gris", "Negro", "Blanco"], "medidas": "", "descripcion": "", "imagen": "img/4129b205.jpg", "id": "ej2"}, {"categoria": "Pisos", "nombre": "Tablas tipo madera", "precio": null, "unidad": "m2", "colores": [], "medidas": "", "descripcion": "Consulta los tonos disponibles.", "imagen": "img/bc2b1b71.jpg", "id": "ej3"}, {"categoria": "Pasto sintético", "nombre": "Pasto sintético", "precio": null, "unidad": "m2", "colores": [], "medidas": "", "descripcion": "", "imagen": "img/6bd0fc1f.jpg", "id": "ej4"}, {"categoria": "Pisos", "nombre": "Tapizón punzonado 2 mm", "precio": 35, "unidad": "m2", "colores": [], "medidas": "", "descripcion": "Para oficinas, hogares y eventos.", "imagen": "img/406e9abd.jpg", "id": "ej5"}, {"categoria": "Pisos", "nombre": "Piso en rollo tipo deck", "precio": null, "unidad": "m2", "colores": [], "medidas": "", "descripcion": "", "imagen": "img/42c41e70.jpg", "id": "ej6"}, {"categoria": "Ripados", "nombre": "Muestrario de ripados", "precio": null, "unidad": "pieza", "colores": [], "medidas": "", "descripcion": "", "imagen": "img/b04c92f5.jpg", "id": "ej7"}, {"categoria": "Pisos", "nombre": "Goma antideslizante", "precio": null, "unidad": "m2", "colores": [], "medidas": "", "descripcion": "", "imagen": "img/bd10211a.jpg", "id": "ej8"}, {"categoria": "Accesorios", "nombre": "Tapete de rulo", "precio": null, "unidad": "m2", "colores": ["Rojo", "Verde", "Azul", "Gris", "Negro"], "medidas": "", "descripcion": "", "imagen": "img/8b8e2bb0.jpg", "id": "ej9"}];
const db=SUPABASE_URL&&window.supabase?supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;
let items=db?[]:EJEMPLO;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const link=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const precio=p=>p.precio==null?'Consultar precio':`Bs ${Number(p.precio)} por ${p.unidad==='m2'?'m²':p.unidad}`;
const ICONOS=[[/limp|lava/i,'soap'],[/instal|coloca/i,'screwdriver-wrench'],[/pared/i,'border-all'],[/niñ|mascota/i,'paw'],[/color/i,'palette'],[/textura|confort/i,'couch'],[/antidesl/i,'shoe-prints'],[/durad|resist/i,'shield-halved'],[/decora/i,'wand-magic-sparkles']];
const dato=(i,t)=>t?`<li><i class="fa-solid fa-${i}" aria-hidden="true"></i>${esc(t)}</li>`:'';
const rasgos=p=>(p.caracteristicas||[]).map(t=>dato((ICONOS.find(x=>x[0].test(t))||[0,'circle-check'])[1],t)).join('');
const links=()=>document.querySelectorAll('[data-wa]').forEach(a=>{a.href=link('Hola Decobol, quiero hacer una consulta.');a.target='_blank'});
function pintar(){
 const q=$('fq').value.toLowerCase(),c=$('fc').value;
 const l=items.filter(p=>(!c||p.categoria===c)&&(p.nombre+' '+(p.colores||[]).join(' ')).toLowerCase().includes(q));
 $('grid').innerHTML=l.map(p=>`<button class="card" data-id="${esc(p.id)}"><span class="top"><span><b>${esc(p.nombre)}</b><small>${esc(precio(p))}</small></span><i aria-hidden="true">↗</i></span><img src="${esc(p.imagen)}" alt="" loading="lazy"><small>${esc(p.categoria)}</small></button>`).join('');
 $('msg').textContent=l.length?'':'No hay productos con ese filtro. Consúltanos por WhatsApp.';
}
$('grid').onclick=e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 const p=items.find(x=>x.id===b.dataset.id),col=p.colores||[];
 $('det').innerHTML=`<button class="x" onclick="det.close()">Cerrar</button><div class="two" style="clear:both"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}"><div class="col"><h3>${esc(p.nombre)}</h3><p class="price">${esc(precio(p))}</p><p>${esc(p.descripcion)}</p><ul class="datos">${p.precio_caja?dato('box-open',`Caja de ${Number(p.m2_por_caja)} m²: Bs ${Number(p.precio_caja)}`):''}${dato('ruler-combined',p.medidas)}</ul><ul class="datos rasgos">${rasgos(p)}</ul>${col.length?`<label class="col">Color o modelo<select id="color">${col.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>`:''}<label class="col">Cantidad (${p.unidad==='m2'?'m²':esc(p.unidad)})<input id="cant" type="number" min="1" value="1"></label><button class="gold" id="pedir">Pedir por WhatsApp</button></div></div>`;
 $('pedir').onclick=()=>open(link(`Hola Decobol, quiero pedir: ${p.nombre}${$('color')?', color '+$('color').value:''}. Cantidad: ${$('cant').value} ${p.unidad}.`),'_blank');
 $('det').showModal();
};
CATS.forEach(c=>{$('fc').add(new Option(c));$('ac').add(new Option(c))});
$('fc').onchange=$('fq').oninput=pintar;
$('cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('fc').value=b.dataset.c;for(const x of $('cats').children)x.setAttribute('aria-pressed',x===b);pintar()};
async function cargar(){
 if(db){
  const{data,error}=await db.from('productos').select('*').order('creado',{ascending:false});
  if(error){items=[];pintar();$('msg').textContent='No se pudo cargar el catálogo. Recarga la página o consúltanos por WhatsApp.';return}
  items=data;
  const{data:a}=await db.from('ajustes').select('*').eq('clave','whatsapp');if(a&&a[0])WA=a[0].valor;links();
 }
 pintar();
}
const aviso=t=>$('aviso').textContent=t;
async function sesion(){
 const{data}=await db.auth.getSession();$('login').hidden=!!data.session;$('admin').hidden=!data.session;
 $('lista').innerHTML=items.filter(p=>!p.id.startsWith('ej')).map(p=>`<div class="row"><span>${esc(p.nombre)}</span><button data-del="${esc(p.id)}">Eliminar</button></div>`).join('');
}
$('adm').onclick=()=>{$('panel').showModal();if(db)sesion();else aviso('Falta conectar Supabase: pega la URL y la clave en este archivo.')};
$('login').onsubmit=async e=>{e.preventDefault();if(!db)return;const f=e.target;const{error}=await db.auth.signInWithPassword({email:f.email.value,password:f.pass.value});aviso(error?'Correo o contraseña incorrectos.':'');sesion()};
$('nuevo').onsubmit=async e=>{
 e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),file=d.foto,btn=f.querySelector('button');delete d.foto;
 btn.disabled=true;aviso('Publicando…');
 const ruta=crypto.randomUUID()+'.'+file.name.split('.').pop().toLowerCase();
 let{error}=await db.storage.from('archivos').upload(ruta,file);
 if(!error){
  d.imagen=db.storage.from('archivos').getPublicUrl(ruta).data.publicUrl;
  d.precio=d.precio===''?null:Number(d.precio);d.colores=d.colores.split(',').map(x=>x.trim()).filter(Boolean);
  ({error}=await db.from('productos').insert(d));
  if(error)await db.storage.from('archivos').remove([ruta]);
 }
 btn.disabled=false;
 if(error)return aviso('No se publicó: '+error.message);
 f.reset();await cargar();await sesion();aviso('Producto publicado.');
};
$('lista').onclick=async e=>{
 const b=e.target.closest('[data-del]');if(!b)return;
 if(b.textContent==='Eliminar'){b.textContent='Confirmar eliminación';return}
 const p=items.find(x=>x.id===b.dataset.del);
 const{data,error}=await db.from('productos').delete().eq('id',p.id).select();
 if(error||!data.length)return aviso('No se pudo eliminar.');
 await db.storage.from('archivos').remove([p.imagen.split('/').pop()]);
 await cargar();await sesion();aviso('Producto eliminado.');
};
document.getElementById('tt').href=TIKTOK;document.getElementById('fb').href=FACEBOOK;
const ir=c=>{[...$('cats').children].find(b=>b.dataset.c===c).click();$('catalogo').scrollIntoView()};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>ir(b.dataset.go));
$('hq').oninput=()=>{$('fq').value=$('hq').value;pintar()};$('buscar').onsubmit=e=>{e.preventDefault();ir('')};
links();cargar();
(()=>{const P=()=>items.filter(p=>p.precio!=null&&p.unidad==='m2');
const n=v=>v.toLocaleString('es-BO',{maximumFractionDigits:2});
function run(){const p=P()[cp.value],a=(+cl.value||0)*(+ca.value||0),t=a*1.1;let r='Ingresa largo y ancho para ver el estimado.',m='Hola Decobol, quiero cotizar un piso.';
if(p&&a>0){let q=n(t)+' m²',c=t*p.precio;if(p.m2_por_caja){const b=Math.ceil(t/p.m2_por_caja-1e-9);q=b+(b===1?' caja':' cajas');c=b*(p.precio_caja||p.m2_por_caja*p.precio)}
r='<strong>Bs '+n(c)+'</strong>'+q+' para '+n(a)+' m². Precio referencial, sin instalación.';m='Hola Decobol, quiero cotizar '+p.nombre+': '+n(a)+' m² ('+q+', aprox. Bs '+n(c)+').'}
co.innerHTML=r;cw.href=link(m)}
function fill(){cp.innerHTML=P().map((p,i)=>'<option value="'+i+'">'+esc(p.nombre)+'</option>').join('');run()}
cf.addEventListener('input',run);cf.addEventListener('focusin',()=>{if(cp.options.length!==P().length)fill()});fill()})();
new IntersectionObserver(e=>document.querySelector('.wa').classList.toggle('oculto',e[0].isIntersecting)).observe(document.querySelector('footer'));
