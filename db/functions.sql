-- Función para crear un pedido atómico desde el carrito de un usuario
-- Requiere que se ejecute con permisos elevados (service_role) o crear como SECURITY DEFINER

CREATE OR REPLACE FUNCTION public.create_order_from_cart(
  p_user_id uuid,
  p_nombre_cliente text,
  p_telefono text,
  p_cedula text,
  p_etapa_mzv text,
  p_correo text,
  p_forma_pago text,
  p_comprobante_path text,
  p_sugerencia text
) RETURNS TABLE (pedido_id uuid, numero_pedido text) LANGUAGE plpgsql AS $$
DECLARE
  v_carrito_id uuid;
  v_total numeric := 0;
  v_pedido_uuid uuid;
BEGIN
  -- Obtener carrito del usuario
  SELECT id INTO v_carrito_id FROM public.carritos WHERE user_id = p_user_id LIMIT 1;
  IF v_carrito_id IS NULL THEN
    RAISE EXCEPTION 'Carrito no encontrado para el usuario %', p_user_id;
  END IF;

  -- Verificar si hay items
  IF NOT EXISTS (SELECT 1 FROM public.carrito_items ci WHERE ci.carrito_id = v_carrito_id) THEN
    RAISE EXCEPTION 'El carrito está vacío';
  END IF;

  -- Crear pedido con total temporal 0; numero_pedido se asignará por trigger
  INSERT INTO public.pedidos (user_id, nombre_cliente, telefono, cedula, etapa_mzv, correo, forma_pago, comprobante_path, sugerencia, total, estado)
  VALUES (p_user_id, p_nombre_cliente, p_telefono, p_cedula, p_etapa_mzv, p_correo, p_forma_pago, p_comprobante_path, p_sugerencia, 0, 'PENDIENTE')
  RETURNING id, numero_pedido INTO v_pedido_uuid, numero_pedido;

  -- Copiar items del carrito a detalle_pedido
  FOR rec IN SELECT * FROM public.carrito_items WHERE carrito_id = v_carrito_id LOOP
    INSERT INTO public.detalle_pedido (pedido_id, producto_id, combo_id, nombre, cantidad, precio_unitario, subtotal, especificaciones)
    VALUES (v_pedido_uuid, rec.producto_id, rec.combo_id, rec.nombre, rec.cantidad, rec.precio_unitario, rec.subtotal, NULL);

    v_total := v_total + COALESCE(rec.subtotal,0);
  END LOOP;

  -- Actualizar total en pedidos
  UPDATE public.pedidos SET total = v_total, updated_at = now() WHERE id = v_pedido_uuid;

  -- Vaciar carrito (solo items)
  DELETE FROM public.carrito_items WHERE carrito_id = v_carrito_id;

  -- Retornar id y numero
  pedido_id := v_pedido_uuid;
  RETURN NEXT;
END;
$$;

-- Nota: para evitar restricciones de RLS, crea esta función con SECURITY DEFINER
-- y que el owner sea un role con privilegios. Alternativamente, ejecuta la función
-- desde una Supabase Edge Function usando la service_role key.
