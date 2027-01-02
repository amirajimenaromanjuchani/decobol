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
