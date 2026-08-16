-- Seeds: categorias
INSERT INTO public.categorias (id, slug, nombre, imagen_path, descripcion) VALUES
(1, 'comidas', 'Comidas', '/images/categorias/categoria-placeholder.svg', 'Platos principales'),
(2, 'bebidas', 'Bebidas', '/images/categorias/categoria-placeholder.svg', 'Bebidas frías y calientes'),
(3, 'postres', 'Postres', '/images/categorias/categoria-placeholder.svg', 'Dulces y postres')
ON CONFLICT (id) DO NOTHING;
