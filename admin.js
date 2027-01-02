const BUCKET='archivos',MAX=5;
let cats=CATS.map(nombre=>({nombre,descripcion:'',imagenes:[]})),tipo='productos',actual=null,fotos=[],quitadas=[];
const fotosDe=p=>p.imagenes?.length?p.imagenes:p.imagen?[p.imagen]:[];
const galeria=l=>l.map(u=>`<img src="${esc(u)}" alt="">`).join('');
const CAMPOS={
 productos:['nombre','categoria','precio','unidad','precio_caja','m2_por_caja','medidas','colores','caracteristicas','descripcion'],
 categorias:['nombre','descripcion'],
 ajustes:['whatsapp','facebook','tiktok','direccion']};
const ETIQUETAS={nombre:'Nombre',categoria:'Categoría',precio:'Precio en Bs',unidad:'Unidad',precio_caja:'Precio por caja (Bs)',m2_por_caja:'m² por caja',medidas:'Medidas',colores:'Colores o modelos (separados por coma)',caracteristicas:'Características con icono (separadas por coma)',descripcion:'Descripción',whatsapp:'WhatsApp con código 591',facebook:'Enlace de Facebook',tiktok:'Enlace de TikTok',direccion:'Dirección para el mapa'};
const NUM=['precio','precio_caja','m2_por_caja'];
$('cats').insertAdjacentHTML('afterend','<div id="info"></div>');
function info(){const c=cats.find(x=>x.nombre===$('fc').value);$('info').innerHTML=c?`<p>${esc(c.descripcion)}</p><div class="galeria">${galeria(c.imagenes||[])}</div>`:''}
$('cats').addEventListener('click',info);
$('grid').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;const l=fotosDe(items.find(p=>p.id===b.dataset.id));if(l.length<2)return;
 const img=$('det').querySelector('.two img');img.insertAdjacentHTML('afterend',`<div class="galeria mini">${galeria(l)}</div>`);
 img.nextElementSibling.onclick=ev=>{if(ev.target.src)img.src=ev.target.src}});
function pintarCats(){
 CATS.splice(0,CATS.length,...cats.map(c=>c.nombre));
 $('fc').length=1;CATS.forEach(c=>$('fc').add(new Option(c)));
 $('cats').innerHTML=['',...CATS].map((c,i)=>`<button aria-pressed="${!i}" data-c="${esc(c)}">${esc(c||'Todo')}</button>`).join('');
 const nav=document.querySelector('.cnav');nav.innerHTML=CATS.map(c=>`<button data-go="${esc(c)}">${esc(c)}</button>`).join('')+'<a href="#contacto">Ubicación</a>';
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>ir(b.dataset.go));
}
let ajustes={};
const base=cargar;
cargar=async()=>{await base();if(!db)return;
 const[c,a]=await Promise.all([db.from('categorias').select('*').order('orden'),db.from('ajustes').select('*')]);
 if(c.data?.length){cats=c.data;pintarCats()}
 ajustes=Object.fromEntries((a.data||[]).map(x=>[x.clave,x.valor]));
 if(ajustes.whatsapp){WA=ajustes.whatsapp;links()}
 if(ajustes.facebook)$('fb').href=ajustes.facebook;
 if(ajustes.tiktok)$('tt').href=ajustes.tiktok;
 if(ajustes.direccion){const q=encodeURIComponent(ajustes.direccion);document.querySelector('iframe').src=`https://maps.google.com/maps?q=${q}&z=16&output=embed`;document.querySelector('[aria-label="Cómo llegar"]').href=`https://www.google.com/maps/dir//${q}`}
};
$('admin').innerHTML=`<h3>Administrar la tienda</h3><div class="row" id="tabs"><button data-t="productos">Productos</button><button data-t="categorias">Categorías</button><button data-t="ajustes">Datos de la tienda</button></div><div id="lista" class="col"></div><form id="ed" class="col"></form>`;
const filas=()=>tipo==='categorias'?cats.filter(c=>c.id):items.filter(p=>!p.id.startsWith('ej'));
function campo(k,v){
 const t=`name="${k}"`;let x;
 if(k==='categoria'||k==='unidad')x=`<select ${t}>${(k==='unidad'?['m2','caja','rollo','pieza','docena']:CATS).map(o=>`<option${o===v?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
 else if(k==='descripcion')x=`<textarea ${t} rows="3">${esc(v)}</textarea>`;
 else x=`<input ${t} value="${esc(v)}"${NUM.includes(k)?' type="number" step="0.01" min="0"':''}${k==='nombre'?' required':''}>`;
 return `<label class="col">${ETIQUETAS[k]}${x}</label>`;
}
function verFotos(){$('fotos').innerHTML=fotos.map((u,i)=>`<span><img src="${esc(u)}" alt=""><button type="button" data-q="${i}">Quitar</button></span>`).join('')}
function formulario(fila){
 actual=fila;quitadas=[];
 const v=tipo==='ajustes'?ajustes:fila||{};
 fotos=fila?[...(tipo==='productos'?fotosDe(fila):fila.imagenes||[])]:[];
 $('ed').innerHTML=CAMPOS[tipo].map(k=>campo(k,k==='colores'||k==='caracteristicas'?(v[k]||[]).join(', '):v[k]??'')).join('')+(tipo==='ajustes'?'':`<div id="fotos" class="galeria"></div><label class="col">Agregar fotos (máximo ${MAX} en total)<input name="nuevas" type="file" accept="image/*" multiple></label>`)+'<button class="gold">Guardar</button>';
 if(tipo!=='ajustes')verFotos();
}
function lista(){
 $('lista').innerHTML=tipo==='ajustes'?'':'<button data-nuevo>+ Agregar</button>'+filas().map(f=>`<div class="row"><span>${esc(f.nombre)}</span><span><button data-ed="${esc(f.id)}">Editar</button> <button data-del="${esc(f.id)}">Eliminar</button></span></div>`).join('');
}
sesion=async()=>{const{data}=await db.auth.getSession();$('login').hidden=!!data.session;$('admin').hidden=!data.session;lista();formulario(null)};
$('tabs').onclick=e=>{const t=e.target.dataset.t;if(!t)return;tipo=t;aviso('');lista();formulario(null)};
const borrarArchivos=urls=>{const r=urls.filter(u=>u.includes('/'+BUCKET+'/')).map(u=>u.split('#')[0].split('/').pop());if(r.length)return db.storage.from(BUCKET).remove(r)};
async function refrescar(msg){await cargar();lista();formulario(null);aviso(msg)}
$('lista').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;const{ed,del}=b.dataset;
 if('nuevo'in b.dataset)return formulario(null);
 if(ed)return formulario(filas().find(f=>f.id===ed));
 if(b.textContent==='Eliminar'){b.textContent='Confirmar eliminación';return}
 const f=filas().find(x=>x.id===del),{data,error}=await db.from(tipo).delete().eq('id',del).select();
 if(error||!data.length)return aviso(tipo==='categorias'?'No se eliminó. Primero mueve o elimina sus productos.':'No se pudo eliminar.');
 await borrarArchivos(tipo==='productos'?fotosDe(f):f.imagenes||[]);await refrescar('Eliminado.');
};
$('ed').onclick=e=>{const i=e.target.dataset.q;if(i===undefined)return;quitadas.push(...fotos.splice(+i,1));verFotos()};
$('ed').onsubmit=async e=>{
 e.preventDefault();const f=e.target,btn=f.querySelector('.gold'),d={};
 CAMPOS[tipo].forEach(k=>d[k]=f.elements[k].value.trim());
 if(tipo==='ajustes'){const{error}=await db.from('ajustes').upsert(Object.entries(d).map(([clave,valor])=>({clave,valor})));return error?aviso('No se guardó: '+error.message):refrescar('Datos guardados.')}
 const files=[...f.elements.nuevas.files],total=fotos.length+files.length;
 if(total>MAX)return aviso(`Solo se permiten ${MAX} fotos.`);
 if(tipo==='productos'&&!total)return aviso('El producto necesita al menos una foto.');
 btn.disabled=true;aviso('Guardando…');
 const subidas=[];let error;
 for(const file of files){
  const ruta=crypto.randomUUID()+'.'+file.name.split('.').pop().toLowerCase();
  ({error}=await db.storage.from(BUCKET).upload(ruta,file));if(error)break;
  subidas.push(db.storage.from(BUCKET).getPublicUrl(ruta).data.publicUrl);
 }
 if(!error){
  d.imagenes=[...fotos,...subidas];
  if(tipo==='productos'){d.imagen=d.imagenes[0];NUM.forEach(k=>d[k]=d[k]===''?null:Number(d[k]));['colores','caracteristicas'].forEach(k=>d[k]=d[k].split(',').map(x=>x.trim()).filter(Boolean))}
  else if(!actual)d.orden=cats.length+1;
  const t=db.from(tipo);
  const r=await(actual?t.update(d).eq('id',actual.id):t.insert(d)).select();
  error=r.error||(!r.data.length&&{message:'tu usuario no tiene permiso de administrador.'});
 }
 btn.disabled=false;
 if(error){await borrarArchivos(subidas);return aviso('No se guardó: '+error.message)}
 await borrarArchivos(quitadas);await refrescar('Cambios guardados.');
};
cargar();
const abrirAdmin=()=>{if(location.hash==='#admin'&&!$('panel').open)$('adm').click()};
addEventListener('hashchange',abrirAdmin);abrirAdmin();
$('panel').addEventListener('close',()=>{if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search)});
