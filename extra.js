let coti=[];
try{coti=JSON.parse(localStorage.getItem('coti'))||[]}catch(e){}
const unidad=u=>u==='m2'?'m²':u;
function guardar(){
 try{localStorage.setItem('coti',JSON.stringify(coti))}catch(e){}
 $('micoti').hidden=!coti.length;$('micoti').textContent=`Mi cotización (${coti.length})`;
}
function verCoti(){
 const total=coti.reduce((t,x)=>t+(x.precio||0)*x.cant,0),faltan=coti.some(x=>x.precio==null);
 $('coti').innerHTML=`<button class="x" data-cerrar>Cerrar</button><h3>Mi cotización</h3>`+(coti.length?coti.map((x,i)=>`<div class="item"><span><b>${esc(x.nombre)}</b><br>${x.color?esc(x.color)+' · ':''}${x.cant} ${esc(unidad(x.unidad))}</span><button data-quitar="${i}">Quitar</button></div>`).join('')+(total?`<p class="price">Total referencial: Bs ${Math.round(total*100)/100}</p>`:'')+(faltan?'<p>Algunos precios se confirman por WhatsApp.</p>':'')+'<button class="gold" data-enviar>Enviar por WhatsApp</button>':'<p>Aún no añadiste productos.</p>');
}
$('micoti').onclick=()=>{verCoti();$('coti').showModal()};
$('coti').onclick=e=>{
 const d=e.target.dataset;
 if('cerrar'in d)$('coti').close();
 if('quitar'in d){coti.splice(+d.quitar,1);guardar();verCoti()}
 if('enviar'in d)open(link('Hola Decobol, quiero cotizar:\n'+coti.map(x=>`• ${x.nombre}${x.color?' ('+x.color+')':''}: ${x.cant} ${unidad(x.unidad)}`).join('\n')),'_blank');
};
$('grid').addEventListener('click',e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 const p=items.find(x=>x.id===b.dataset.id),btn=document.createElement('button');
 btn.className='line';btn.textContent='Añadir a mi cotización';
 btn.onclick=()=>{
  coti.push({nombre:p.nombre,color:$('color')?.value||'',cant:Math.max(1,+$('cant').value||1),unidad:p.unidad,precio:p.precio==null?null:Number(p.precio)});
  guardar();btn.textContent='Añadido ✓';btn.disabled=true;
 };
 $('pedir').after(btn);
});
guardar();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ver=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visto');ver.unobserve(x.target)}}),{threshold:.1});
 document.querySelectorAll('.intro,.why,.oferta,.nuevos,.calc,.faq').forEach(el=>{el.classList.add('aparece');ver.observe(el)});
}
// Carrusel de fotos en la ventana del producto
$('grid').addEventListener('click',e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 const l=fotosDe(items.find(p=>p.id===b.dataset.id)),img=$('det').querySelector('.two>img');
 $('det').querySelector('.mini')?.remove();
 const c=document.createElement('div');c.className='carrusel';
 c.innerHTML=`<div class="pista">${l.map((u,i)=>`<img src="${esc(u)}" alt="Foto ${i+1}">`).join('')}</div>`+(l.length>1?`<button class="ant" aria-label="Foto anterior">‹</button><button class="sig" aria-label="Foto siguiente">›</button><span class="num">1 / ${l.length}</span>`:'');
 img.replaceWith(c);
 const pista=c.firstElementChild,actual=()=>Math.round(pista.scrollLeft/(pista.clientWidth||1));
 const ir=i=>pista.scrollTo({left:(i+l.length)%l.length*pista.clientWidth,behavior:'smooth'});
 pista.onscroll=()=>{const n=c.querySelector('.num');if(n)n.textContent=`${actual()+1} / ${l.length}`};
 if(l.length>1){c.querySelector('.ant').onclick=()=>ir(actual()-1);c.querySelector('.sig').onclick=()=>ir(actual()+1)}
 $('det').scrollTop=0;pista.scrollLeft=0;
});

// Videos: solo se muestran los que existan en la carpeta "videos"
const sinMovimiento=matchMedia('(prefers-reduced-motion: reduce)').matches;
const alVer=new IntersectionObserver(l=>l.forEach(x=>{
 if(x.isIntersecting&&!sinMovimiento)x.target.play().catch(()=>{});else x.target.pause();
}),{threshold:.3});
document.querySelectorAll('.videos video').forEach(v=>{
 v.onloadedmetadata=()=>{v.closest('section').hidden=false;v.controls=sinMovimiento;alVer.observe(v)};
 v.onerror=()=>v.closest('figure').remove();
 v.src=v.dataset.src;
});
// Video de portada (opcional): videos/portada.mp4 reemplaza la foto
const portada=document.createElement('video');
Object.assign(portada,{muted:true,loop:true,playsInline:true,className:'fondo'});
portada.onloadeddata=()=>{document.querySelector('.hero .foto').prepend(portada);document.getElementById('grande').hidden=true;document.querySelector('.minis').hidden=true;if(!sinMovimiento)portada.play().catch(()=>{})};
if(!sinMovimiento)portada.src='videos/portada.mp4';
$('pormayor').href=link('Hola Decobol, quiero cotizar por mayor.');

// Efectos visuales de la página
(() => {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 document.body.classList.add('fx');

 // Barra de avance
 const barra = document.createElement('div');
 barra.id = 'barra';
 document.body.append(barra);
 addEventListener('scroll', () => {
  const m = document.documentElement.scrollHeight - innerHeight;
  barra.style.scale = (m ? scrollY / m : 0) + ' 1';
 });

 // Entrada escalonada al bajar
 const obs = new IntersectionObserver(l => l.filter(x => x.isIntersecting).forEach((x, i) => {
  const e = x.target;
  e.style.transitionDelay = i * 90 + 'ms';
  e.classList.add('entra');
  e.classList.remove('sale');
  obs.unobserve(e);
  setTimeout(() => { e.classList.remove('entra'); e.style.transitionDelay = '' }, 1200);
 }));
 const revelar = s => document.querySelectorAll(s).forEach(e => { e.classList.add('sale'); obs.observe(e) });
 revelar('.why li,.nuevos article,.mayor>*');

 // Cinta con los nombres de los productos
 const cinta = document.createElement('div');
 cinta.className = 'cinta';
 cinta.setAttribute('aria-hidden', 'true');
 cinta.hidden = true;
 document.querySelector('.datos').before(cinta);
 const actualizar = () => {
  revelar('#grid .card:not(.sale)');
  if (cinta.hidden && items.length) {
   const n = items.map(p => `<span>${esc(p.nombre)}</span>`).join('');
   cinta.innerHTML = `<div>${n}${n}</div>`;
   cinta.hidden = false;
  }
 };
 new MutationObserver(actualizar).observe($('grid'), { childList: true });
 actualizar();
})();

// Sección "¿Qué espacio quieres renovar?"
document.querySelectorAll('[data-esp]').forEach(b=>b.onclick=()=>{
 document.querySelector('#cats [data-c=""]').click();$('fq').value='';pintar();
 const r=new RegExp(b.dataset.esp,'i');
 document.querySelectorAll('#grid .card').forEach(c=>{c.hidden=!r.test(c.querySelector('b').textContent);c.classList.remove('sale')});
 $('msg').textContent='Mostrando: '+b.querySelector('b').textContent+'. Toca "Todo" para ver el catálogo completo.';
 $('catalogo').scrollIntoView();
});
(()=>{const s=document.querySelector('.espacios'),p=[...s.querySelectorAll('button')];let i=0,t;
p.forEach(b=>b.querySelector('span').insertAdjacentHTML('beforeend','<i>Ver productos →</i>'));
const abrir=n=>{i=n;p.forEach((b,k)=>b.classList.toggle('abierto',k===n))};
const girar=()=>{clearInterval(t);t=setInterval(()=>abrir((i+1)%p.length),2800)};
p.forEach((b,k)=>{b.onpointerenter=()=>{clearInterval(t);abrir(k)};b.onpointerleave=girar});
new IntersectionObserver(e=>{const v=e[0].isIntersecting;s.classList.toggle('ver',v);if(v){abrir(0);girar()}else clearInterval(t)},{threshold:.25}).observe(s)})();

// Videos en abanico
(()=>{const c=document.querySelector('.videos>div');c.classList.add('abanico');
const medir=()=>[...c.children].forEach((g,i)=>{g.dataset.n=i+1;g.style.setProperty('--x',(c.clientWidth/2-(g.offsetLeft-c.offsetLeft)-g.offsetWidth/2)+'px');g.style.setProperty('--y',(c.clientHeight/2-(g.offsetTop-c.offsetTop)-g.offsetHeight/2)+'px');g.style.setProperty('--r',[-16,-6,6,16][i%4]+'deg');g.style.setProperty('--d',i*.14+'s')});
new ResizeObserver(medir).observe(c);
new IntersectionObserver(e=>{const v=e[0].intersectionRatio>.25;if(v)c.classList.add('ver');else if(!e[0].isIntersecting)c.classList.remove('ver')},{threshold:[0,.25]}).observe(c)})();

// Ficha del producto: opciones como botones, cantidad, descripción plegable y barra de compra
$('grid').addEventListener('click',e=>{
 if(!e.target.closest('[data-id]'))return;
 const det=$('det'),col=det.querySelector('.two>.col');
 det.querySelector('.x').setAttribute('aria-label','Cerrar');
 // descripción: dos líneas a la vista y el resto plegado
 const desc=col.querySelector('.price+p'),lineas=desc.textContent.split('\n').map(x=>x.trim()).filter(Boolean);
 if(lineas.length>2){
  desc.textContent=lineas.slice(0,2).join(' ');
  desc.insertAdjacentHTML('afterend',`<details class="mas"><summary>Ver descripción completa</summary><ul>${lineas.slice(2).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`);
 }
 // colores o modelos como botones
 const sel=$('color');
 if(sel){
  const chips=document.createElement('div');chips.className='opciones';
  chips.innerHTML=[...sel.options].map((o,i)=>`<button type="button" aria-pressed="${!i}">${esc(o.value)}</button>`).join('');
  sel.after(chips);sel.hidden=true;
  chips.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;sel.value=b.textContent;[...chips.children].forEach(x=>x.setAttribute('aria-pressed',x===b));sel.dispatchEvent(new Event('change'))};
 }
 // cantidad con botones − y +
 const cant=$('cant'),paso=document.createElement('div');paso.className='paso';
 cant.before(paso);paso.append(cant);
 cant.insertAdjacentHTML('beforebegin','<button type="button" data-p="-1" aria-label="Menos">−</button>');
 cant.insertAdjacentHTML('afterend','<button type="button" data-p="1" aria-label="Más">+</button>');
 paso.onclick=ev=>{const d=+ev.target.dataset.p;if(d){ev.preventDefault();cant.value=Math.max(1,(+cant.value||1)+d)}};
 // barra de compra siempre visible
 const barra=document.createElement('div');barra.className='compra';
 const pedir=$('pedir'),anadir=pedir.nextElementSibling;
 barra.append(anadir,pedir);col.append(barra);
 anadir.textContent='+ Cotización';
 det.scrollTop=0;col.scrollTop=0;
});
