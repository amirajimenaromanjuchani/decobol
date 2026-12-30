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
