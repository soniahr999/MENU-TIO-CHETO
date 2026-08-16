-- MENÚ TÍO CHETO - RLS Policies para Supabase

-- NOTA: Ajusta las condiciones de role según tu estrategia (tabla roles o metadata JWT).

-- Habilitar RLS en tablas sensibles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carritos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carrito_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.detalle_pedido ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;

-- Helper: condición para admin (usa tabla roles)
-- Expresión: existe una fila en public.roles con role = 'ADMIN' y user_id = auth.uid()

-- profiles: owner can SELECT/INSERT/UPDATE their profile; admin can SELECT/UPDATE
CREATE POLICY "profiles_owner_or_admin" ON public.profiles FOR ALL
USING (user_id = auth.uid() OR EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'))
WITH CHECK (user_id = auth.uid());

-- carritos: only owner may access
CREATE POLICY "carritos_owner_only" ON public.carritos FOR ALL
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- carrito_items: allow if the carrito belongs to the user
CREATE POLICY "carrito_items_owner_only" ON public.carrito_items FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.carritos c WHERE c.id = public.carrito_items.carrito_id AND c.user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.carritos c WHERE c.id = public.carrito_items.carrito_id AND c.user_id = auth.uid()
  )
);

-- pedidos: clients may INSERT (user_id must match auth.uid()); clients may SELECT only their own orders; admins may SELECT/UPDATE all
-- INSERT policy
CREATE POLICY "pedidos_insert_owner" ON public.pedidos FOR INSERT
WITH CHECK (user_id = auth.uid());

-- SELECT policy for owners
CREATE POLICY "pedidos_select_owner" ON public.pedidos FOR SELECT
USING (user_id = auth.uid());

-- UPDATE policy: allow owners to update limited fields? Prefer restrict updates to admins for status changes.
CREATE POLICY "pedidos_update_owner" ON public.pedidos FOR UPDATE
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Admin policies: allow admins to SELECT/UPDATE on pedidos
CREATE POLICY "pedidos_admin_select" ON public.pedidos FOR SELECT
USING (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'));

CREATE POLICY "pedidos_admin_update" ON public.pedidos FOR UPDATE
USING (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'));

-- detalle_pedido: owner can see details through pedido relationship, admin can see all
CREATE POLICY "detalle_pedido_owner_or_admin" ON public.detalle_pedido FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.pedidos p WHERE p.id = public.detalle_pedido.pedido_id AND p.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'
  )
);

-- allow inserting detalle_pedido only by server/admin (no public insert). If you need inserts from functions, create a policy accordingly.
CREATE POLICY "detalle_pedido_no_public_insert" ON public.detalle_pedido FOR INSERT
USING (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'))
WITH CHECK (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'));

-- roles: only admin can insert/update roles (to assign admin)
CREATE POLICY "roles_admin_only" ON public.roles FOR ALL
USING (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'))
WITH CHECK (EXISTS (SELECT 1 FROM public.roles r WHERE r.user_id = auth.uid() AND upper(r.role) = 'ADMIN'));

-- productos, categorias, combos: public SELECT allowed (no RLS required)

-- Observaciones y recomendaciones:
-- 1) Considerar crear stored procedures (pg functions) to perform complex operations atomically: crear pedido desde carrito, copiar items, vaciar carrito.
-- 2) Si usarás Supabase Edge Functions, implementa la lógica sensible en una función que verifique totals y cree pedidos en una transacción.
-- 3) Ajusta las policies según cómo quieras que funcionen updates desde el cliente (p.ej. permitir que cliente solo actualice su perfil, no el user_id).

-- Fin de policies
