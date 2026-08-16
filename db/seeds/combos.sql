-- Seeds: combos + combo_items
INSERT INTO public.combos (id, nombre, descripcion, precio, imagen_path) VALUES
(1, 'Combo Básico', 'Plato + bebida', 7.00, '/images/combos/combo-placeholder.svg'),
(2, 'Combo Familiar', '2 platos + 2 bebidas', 18.00, '/images/combos/combo-placeholder.svg')
ON CONFLICT (id) DO NOTHING;

-- combo_items (referenciar productos existentes)
INSERT INTO public.combo_items (combo_id, producto_id, cantidad) VALUES
(1, 1, 1),
(1, 3, 1),
(2, 1, 2),
(2, 2, 2);
