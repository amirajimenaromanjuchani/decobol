-- Ejecutar UNA sola vez en SQL Editor
begin;
alter table productos add column caracteristicas text[] default '{}';
create table productos_respaldo as select * from productos;
alter table productos_respaldo enable row level security;
delete from productos;
insert into productos(nombre,categoria,precio,unidad,precio_caja,m2_por_caja,medidas,descripcion,colores,caracteristicas,imagen,imagenes) values
('Piso adhesivo PVC 2 mm','Pisos',75,'m2',337.5,4.5,'Piezas de 1,20 × 0,18 m, 20 por caja','Espesor 2 mm.',array['Beige claro','Naranja madera','Gris topo','Marrón medio','Gris oscuro','Nogal','Gris claro']::text[],'{}'::text[],'img/decobol-piso.jpg',array['img/decobol-piso.jpg']::text[]),
('Adhesivo PVC para pared marmolado','Revestimientos',190,'rollo',null,null,'1,20 m de ancho × 3 m de largo','Diseños modernos para transformar tus espacios.',array['Negro veteado','Blanco con dorado','Blanco veteado','Gris mármol']::text[],array['Fácil instalación','Fácil limpieza','Ideal para pared']::text[],'img/decobol-marmol.jpg',array['img/decobol-marmol.jpg']::text[]),
('Adhesivo PVC para pared ripado','Ripados',220,'rollo',null,null,'1,20 m de ancho × 3 m de largo','Diseños modernos para transformar tus espacios.',array['Gris claro','Madera oscura','Madera clara']::text[],array['Fácil instalación','Fácil limpieza','Ideal para pared']::text[],'img/decobol-marmol.jpg',array['img/decobol-marmol.jpg']::text[]),
('Adhesivos decorativos de PVC','Revestimientos',null,'rollo',null,null,'0,60 × 5 m','Ideal para paredes, muebles, puertas y vidrios.','{}'::text[],array['Fácil de colocar','Resistente y lavable','Práctico y decorativo']::text[],'img/decobol-adhesivos.jpg',array['img/decobol-adhesivos.jpg']::text[]),
('Pasto sintético','Pasto sintético',null,'m2',null,null,'Rollos de 2 m de ancho × 25 m de largo','Ideal para jardines, patios, terrazas, tiendas, canchas y más.','{}'::text[],array['Seguro para niños y mascotas','Fácil de limpiar y mantener']::text[],'img/decobol-pasto.jpg',array['img/decobol-pasto.jpg']::text[]),
('Tapizón punzonado 2 mm','Pisos',35,'m2',null,null,'Espesor 2 mm','Ideal para oficinas, hogares, eventos y más.',array['Gris','Gris claro','Rojo','Negro','Verde','Azul','Beige','Naranja']::text[],array['Duradero','Fácil de limpiar','Variedad de colores','Textura confortable']::text[],'img/decobol-tapizon.jpg',array['img/decobol-tapizon.jpg']::text[]),
('Goma de alto tráfico','Pisos',null,'m2',null,null,'Rollo de 1,60 × 15 m, espesor 3 mm','Ideal para hogares, comercios, oficinas e industrias.',array['Rayado','Botón','Diamante','Goma lisa']::text[],array['Alta resistencia','Antideslizante','Fácil de limpiar']::text[],'img/decobol-goma.jpg',array['img/decobol-goma.jpg','img/decobol-goma2.jpg']::text[]);
delete from categorias where nombre='Accesorios';
commit;
