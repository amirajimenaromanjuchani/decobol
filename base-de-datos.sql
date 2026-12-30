create table admins(user_id uuid primary key references auth.users);
create table categorias(id uuid primary key default gen_random_uuid(),nombre text unique not null,descripcion text default '',imagenes text[] default '{}' check(cardinality(imagenes)<=5),orden int default 0);
create table productos(id uuid primary key default gen_random_uuid(),nombre text not null,categoria text references categorias(nombre) on update cascade,precio numeric,unidad text default 'm2',precio_caja numeric,m2_por_caja numeric,medidas text default '',colores text[] default '{}',descripcion text default '',imagen text,imagenes text[] default '{}' check(cardinality(imagenes)<=5),creado timestamptz default now());
create table ajustes(clave text primary key,valor text);
insert into categorias(nombre,orden) values('Pisos',1),('Ripados',2),('Pasto sintético',3),('Revestimientos',4),('Accesorios',5);
create function es_admin() returns boolean language sql security definer set search_path=public as $$select exists(select 1 from admins where user_id=auth.uid())$$;
alter table admins enable row level security;
do $$ declare t text; begin foreach t in array array['categorias','productos','ajustes'] loop
 execute format('alter table %I enable row level security',t);
 execute format('create policy ver on %I for select using(true)',t);
 execute format('create policy editar on %I for all using(es_admin()) with check(es_admin())',t);
end loop; end $$;
insert into storage.buckets(id,name,public) values('archivos','archivos',true);
create policy archivos_admin on storage.objects for all using(bucket_id='archivos' and es_admin()) with check(bucket_id='archivos' and es_admin());
-- Después de crear tu usuario en Authentication, ejecuta (con tu correo):
-- insert into admins select id from auth.users where email='TU_CORREO';

-- Productos actuales (se editan uno por uno desde el panel)
insert into productos(nombre,categoria,precio,unidad,precio_caja,m2_por_caja,medidas,descripcion,imagen,colores,imagenes) values
('Piso adhesivo PVC 2 mm','Pisos',75,'m2',337.5,4.5,'Piezas de 1,20 × 0,18 m, 20 por caja','','img/560b52b2.jpg',array['Beige claro','Naranja madera','Gris topo','Marrón medio','Gris oscuro','Nogal','Gris claro'],array['img/560b52b2.jpg']),
('Paneles ripados','Ripados',null,'pieza',null,null,'','Varios tonos madera, blanco, negro y gris.','img/47025944.jpg','{}',array['img/47025944.jpg']),
('Láminas tipo mármol 3D','Revestimientos',null,'rollo',null,null,'','','img/4129b205.jpg',array['Gris','Negro','Blanco'],array['img/4129b205.jpg']),
('Tablas tipo madera','Pisos',null,'m2',null,null,'','Consulta los tonos disponibles.','img/bc2b1b71.jpg','{}',array['img/bc2b1b71.jpg']),
('Pasto sintético','Pasto sintético',null,'m2',null,null,'','','img/6bd0fc1f.jpg','{}',array['img/6bd0fc1f.jpg']),
('Tapizón punzonado 2 mm','Pisos',35,'m2',null,null,'','Para oficinas, hogares y eventos.','img/406e9abd.jpg','{}',array['img/406e9abd.jpg']),
('Piso en rollo tipo deck','Pisos',null,'m2',null,null,'','','img/42c41e70.jpg','{}',array['img/42c41e70.jpg']),
('Muestrario de ripados','Ripados',null,'pieza',null,null,'','','img/b04c92f5.jpg','{}',array['img/b04c92f5.jpg']),
('Goma antideslizante','Pisos',null,'m2',null,null,'','','img/bd10211a.jpg','{}',array['img/bd10211a.jpg']),
('Tapete de rulo','Accesorios',null,'m2',null,null,'','','img/8b8e2bb0.jpg',array['Rojo','Verde','Azul','Gris','Negro'],array['img/8b8e2bb0.jpg']);
