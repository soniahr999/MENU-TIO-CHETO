-- Seeds: productos
INSERT INTO public.productos (id, categoria_id, nombre, precio, imagen_path, disponible, descripcion) VALUES
(1, 1, 'Ceviche', 6.50, '/images/productos/producto-placeholder.svg', true, 'Ceviche fresco tradicional'),
(2, 1, 'Arroz con pollo', 5.00, '/images/productos/producto-placeholder.svg', true, 'Porción grande'),
(3, 2, 'Jugo de maracuyá', 2.00, '/images/productos/producto-placeholder.svg', true, 'Refrescante')
ON CONFLICT (id) DO NOTHING;
