-- MENÚ TÍO CHETO - DDL para Supabase (Postgres)
-- Crear tablas principales: profiles, categorias, productos, combos, combo_items, carritos, carrito_items, pedidos, detalle_pedido, roles

-- Nota: Supabase maneja auth.users en el schema `auth`. user_id será UUID y referenciará a auth.users(id).

create extension if not exists "uuid-ossp";

-- profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid NOT NULL,
  nombre text,
  correo text,
  numero text,
  cedula text,
  etapa_mzv text,
  fecha_registro timestamptz DEFAULT now(),
  CONSTRAINT profiles_user_unique UNIQUE (user_id)
);

-- categorias
CREATE TABLE IF NOT EXISTS public.categorias (
  id serial PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  nombre text NOT NULL,
  imagen_path text,
  descripcion text
);

-- productos
CREATE TABLE IF NOT EXISTS public.productos (
  id serial PRIMARY KEY,
  categoria_id integer NOT NULL REFERENCES public.categorias(id) ON DELETE RESTRICT,
  nombre text NOT NULL,
  precio numeric(10,2) NOT NULL,
  imagen_path text,
  disponible boolean DEFAULT true,
  descripcion text
);

-- combos
CREATE TABLE IF NOT EXISTS public.combos (
  id serial PRIMARY KEY,
  nombre text NOT NULL,
  descripcion text,
  precio numeric(10,2) NOT NULL,
  imagen_path text
);

-- combo_items (qué productos incluye cada combo)
CREATE TABLE IF NOT EXISTS public.combo_items (
  id serial PRIMARY KEY,
  combo_id integer NOT NULL REFERENCES public.combos(id) ON DELETE CASCADE,
  producto_id integer NOT NULL REFERENCES public.productos(id) ON DELETE RESTRICT,
  cantidad integer NOT NULL DEFAULT 1
);

-- carritos: un carrito activo por usuario
CREATE TABLE IF NOT EXISTS public.carritos (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid NOT NULL,
  creado_en timestamptz DEFAULT now(),
  actualizado_en timestamptz DEFAULT now(),
  CONSTRAINT carritos_user_unique UNIQUE (user_id)
);

-- carrito_items
CREATE TABLE IF NOT EXISTS public.carrito_items (
  id serial PRIMARY KEY,
  carrito_id uuid NOT NULL REFERENCES public.carritos(id) ON DELETE CASCADE,
  producto_id integer NULL REFERENCES public.productos(id) ON DELETE SET NULL,
  combo_id integer NULL REFERENCES public.combos(id) ON DELETE SET NULL,
  nombre text NOT NULL,
  precio_unitario numeric(10,2) NOT NULL,
  cantidad integer NOT NULL DEFAULT 1,
  subtotal numeric(12,2) NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- pedidos
CREATE TABLE IF NOT EXISTS public.pedidos (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid NOT NULL,
  numero_pedido text UNIQUE,
  fecha date DEFAULT current_date,
  hora time DEFAULT localtime,
  nombre_cliente text,
  telefono text,
  cedula text,
  etapa_mzv text,
  correo text,
  forma_pago text,
  comprobante_path text,
  sugerencia text,
  total numeric(12,2) NOT NULL DEFAULT 0,
  estado text NOT NULL DEFAULT 'PENDIENTE',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- detalle_pedido
CREATE TABLE IF NOT EXISTS public.detalle_pedido (
  id serial PRIMARY KEY,
  pedido_id uuid NOT NULL REFERENCES public.pedidos(id) ON DELETE CASCADE,
  producto_id integer NULL,
  combo_id integer NULL,
  nombre text NOT NULL,
  cantidad integer NOT NULL,
  precio_unitario numeric(10,2) NOT NULL,
  subtotal numeric(12,2) NOT NULL,
  especificaciones text
);

-- roles (opcional): mapear roles si no queremos usar user_metadata
CREATE TABLE IF NOT EXISTS public.roles (
  id serial PRIMARY KEY,
  user_id uuid NOT NULL,
  role text NOT NULL,
  CONSTRAINT roles_user_unique UNIQUE (user_id)
);

-- Helper: tabla para contador de pedidos (para generar numero legible incremental)
CREATE TABLE IF NOT EXISTS public.counters (
  id text PRIMARY KEY,
  seq bigint NOT NULL DEFAULT 0
);

-- Inicializar contador de pedidos si no existe
INSERT INTO public.counters (id, seq)
  VALUES ('pedidos', 0)
  ON CONFLICT (id) DO NOTHING;

-- Función para generar número de pedido (ej: 0001)
CREATE OR REPLACE FUNCTION public.generate_order_number()
RETURNS text LANGUAGE plpgsql AS $$
DECLARE
  vseq bigint;
BEGIN
  UPDATE public.counters SET seq = seq + 1 WHERE id = 'pedidos' RETURNING seq INTO vseq;
  IF vseq IS NULL THEN
    INSERT INTO public.counters (id, seq) VALUES ('pedidos',1);
    vseq := 1;
  END IF;
  RETURN lpad(vseq::text, 4, '0');
END;
$$;

-- Trigger para asignar numero_pedido al insertar pedido
CREATE OR REPLACE FUNCTION public.set_order_number()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.numero_pedido := public.generate_order_number();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_set_order_number ON public.pedidos;
CREATE TRIGGER trg_set_order_number
BEFORE INSERT ON public.pedidos
FOR EACH ROW
EXECUTE FUNCTION public.set_order_number();

-- Indexes relevantes
CREATE INDEX IF NOT EXISTS idx_productos_categoria ON public.productos (categoria_id);
CREATE INDEX IF NOT EXISTS idx_carritos_user ON public.carritos (user_id);
CREATE INDEX IF NOT EXISTS idx_pedidos_user ON public.pedidos (user_id);

-- Fin del DDL
