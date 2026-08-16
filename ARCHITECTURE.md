# MENÚ TÍO CHETO — Arquitectura y Estructura

## 🏗️ Stack Tecnológico Actual

**Frontend:**
- React 18 con Vite
- Tailwind CSS para estilos
- React Router para navegación
- JWT en localStorage para autenticación

**Backend:**
- Node.js con Express.js
- Better-SQLite3 para base de datos
- JWT (jsonwebtoken) para auth
- Multer para uploads
- CORS habilitado

**Base de datos:**
- SQLite (desarrollo)
- PostgreSQL (producción, opcional)

**Despliegue:**
- Vercel para frontend
- Vercel o Railway para backend
- Cloudinary/Vercel Blob para uploads

---

## 📂 Estructura de Carpetas

```
MENU TIO CHETO/
├── server/
│   ├── index.js          # API Express completa
│   ├── db.js             # SQLite schema + seeders
│   └── api.test.js       # Pruebas unitarias
│
├── src/
│   ├── App.jsx           # Rutas principales
│   ├── main.jsx          # Entry point con AuthProvider
│   ├── index.css         # Estilos globales
│   │
│   ├── pages/
│   │   ├── Home.jsx          # Catálogo + filtros
│   │   ├── Login.jsx         # Autenticación
│   │   ├── Register.jsx      # Registro de usuario
│   │   ├── CartPage.jsx      # Carrito per-usuario
│   │   ├── Checkout.jsx      # Confirmación de pedido
│   │   ├── Orders.jsx        # Historial de pedidos
│   │   ├── Profile.jsx       # Perfil del usuario
│   │   └── Admin/
│   │       └── OrdersAdmin.jsx  # Panel de cocina
│   │
│   ├── components/
│   │   ├── Header.jsx        # Navegación
│   │   └── ProductCard.jsx   # Tarjeta de producto
│   │
│   ├── hooks/
│   │   ├── useAuth.js        # Context de autenticación
│   │   └── useCart.js        # Lógica simple de carrito
│   │
│   └── services/
│       └── api.js            # Cliente HTTP unificado
│
├── public/
│   ├── images/
│   │   ├── categorias/       # Imágenes de categorías
│   │   ├── productos/        # Imágenes de productos
│   │   ├── combos/           # Imágenes de combos
│   │   └── logo/             # Branding
│   └── manifest.json         # PWA manifest
│
├── db/
│   ├── schema.sql        # Esquema SQL original (referencia)
│   └── seeds/            # Scripts SQL originales (referencia)
│
├── vite.config.js        # Configuración Vite + proxy /api
├── tailwind.config.cjs   # Configuración Tailwind
├── package.json          # Dependencias y scripts
├── README.md             # Documentación principal
├── IMAGES_GUIDE.md       # Guía de imágenes
├── DEPLOYMENT.md         # Instrucciones de despliegue
├── ARCHITECTURE.md       # Este archivo
└── .env.example          # Template de variables
```

---

## 🔄 Flujo de Datos

### 1. Registro/Login
```
Usuario → Formulario → POST /api/auth/register
                    → Servidor valida
                    → Crea usuario + JWT
                    → Retorna token
Usuario guarda token en localStorage
```

### 2. Navegar al Home
```
App carga → AuthProvider chequea localStorage
         → GET /api/auth/me con token
         → Obtiene usuario actual
Home carga → GET /api/catalog
          → Muestra categorías/productos/combos
```

### 3. Agregar al Carrito
```
Usuario click "Agregar" → POST /api/cart/items {productId, comboId, quantity}
                       → Servidor crea/actualiza cart_item
                       → Aislado por user_id
                       → Retorna item actualizado
Frontend renderiza actualización
```

### 4. Checkout
```
Usuario va a /checkout → GET /api/cart obtiene items
                      → Usuario completa formulario
                      → POST /api/orders con datos
                      → Servidor:
                         1. Valida carrito no vacío
                         2. Crea orden con snapshot
                         3. Inserta order_items
                         4. Vacía cart_items del usuario
                      → Redirige a /orders
```

### 5. Panel Admin
```
Admin va a /admin/orders → GET /api/admin/orders (requiere admin=1)
                         → Muestra todos los pedidos
Admin click estado → PATCH /api/admin/orders/:id/status
                  → Servidor valida admin role
                  → Actualiza estado
                  → Retorna orden actualizada
```

---

## 🗄️ Esquema de Base de Datos

### users
```sql
id (PK)
nombre, apellido, cedula (UNIQUE), email (UNIQUE)
password_hash, is_admin, created_at
```

### categories
```sql
id (PK)
nombre (UNIQUE), slug (UNIQUE), descripcion, image
```

### products
```sql
id (PK)
category_id (FK)
nombre, descripcion, precio, image, activo
```

### combos
```sql
id (PK)
nombre (UNIQUE), descripcion, precio, image, activo
```

### cart_items
```sql
id (PK)
user_id (FK, UNIQUE per item), product_id (FK), combo_id (FK)
nombre, unit_price, quantity, subtotal
created_at, updated_at
```

### orders
```sql
id (PK)
user_id (FK), numero_pedido (UNIQUE)
nombre, apellido, cedula, telefono, etapa_mz, correo
forma_pago, comprobante_path, sugerencia
total, estado, created_at, updated_at
```

### order_items
```sql
id (PK)
order_id (FK), product_id (FK), combo_id (FK)
nombre, quantity, unit_price, subtotal
```

### uploads
```sql
id (PK)
user_id (FK), original_name, storage_name, mime_type, url
created_at
```

---

## 🔐 Seguridad

1. **Autenticación**: JWT con clave secreta configurable
2. **User Isolation**: Carrito y pedidos filtrados por user_id en servidor
3. **Password Hashing**: bcrypt con salt 10
4. **Admin Enforcement**: Middleware `requireAdmin` valida role
5. **Input Validation**: Server-side para todos los inputs
6. **CORS**: Configurado para desarrollo local
7. **HTTPS**: Vercel proporciona SSL automáticamente

---

## 🚀 Flujo de Despliegue

### Desarrollo Local
```
npm run dev
  ├── Frontend: Vite @ :5173
  └── Backend: Express @ :4000
```

### Build
```
npm run build
  └── `dist/` contiene frontend compilado
```

### Producción (Vercel)
```
git push → Vercel detecta cambios
        → npm install
        → npm run build
        → Inicia servidor Node
        → Frontend: *.vercel.app
        → Backend: API sobre mismo dominio
```

---

## 📝 API Specification

### Autenticación
```
POST /api/auth/register
{nombre, apellido, cedula, email, password}
→ {token, user}

POST /api/auth/login
{email, password}
→ {token, user}

GET /api/auth/me (Header: Bearer token)
→ {user}
```

### Catálogo
```
GET /api/catalog
→ {categories, products, combos}
```

### Carrito (Autenticado)
```
GET /api/cart
→ {items, total}

POST /api/cart/items
{productId, comboId, quantity}
→ {item}

PATCH /api/cart/items/:id
{quantity}
→ {item}

DELETE /api/cart/items/:id
→ {}

DELETE /api/cart
→ {}
```

### Pedidos (Autenticado)
```
POST /api/orders
{nombre, apellido, cedula, telefono, etapaMz, correo, formaPago, comprobantePath, sugerencia}
→ {order, items}

GET /api/orders
→ {orders: [{...order, items}]}
```

### Admin (Autenticado + Admin Role)
```
GET /api/admin/orders
→ {orders: [{...order, cliente, items}]}

PATCH /api/admin/orders/:id/status
{status}
→ {order}
```

### Upload (Autenticado)
```
POST /api/upload/comprobante (FormData)
→ {url, original_name}
```

---

## 🎨 Diseño Visual

- **Color primario**: #dc2626 (rojo)
- **Fondo**: #080808 (casi negro)
- **Cards**: #111111 con border white/10
- **Texto**: white y gray-300
- **Rounding**: 3xl (rounded-3xl en Tailwind)
- **Responsive**: Mobile-first, breakpoints en md y lg

---

## 📊 Performance

- **Frontend**: Vite con Hot Module Replacement
- **Backend**: Express puro, sin ORM (directSQL)
- **Database**: SQLite in-memory caching
- **Static**: Imágenes desde Vercel CDN
- **Caching**: localStorage para token

---

## 🔄 Ciclo de Desarrollo

1. Cambios en código local
2. `npm run dev` para probar
3. `npm run test` para validar
4. `git commit` y `git push`
5. Vercel redeploya automáticamente
6. Verificar en producción

---

## 📚 Referencias

- **Vite**: https://vitejs.dev
- **React**: https://react.dev
- **Express**: https://expressjs.com
- **Tailwind**: https://tailwindcss.com
- **Vercel**: https://vercel.com/docs
- **JWT**: https://jwt.io
- **SQLite**: https://sqlite.org
- **Bcrypt**: https://www.npmjs.com/package/bcryptjs

---

**Última actualización**: Proyecto completado y validado sin errores.

    - service-worker.ts
    - manifest.json
- db/
  - schema.sql
  - policies.sql
- README.md
- package.json

Wireframes móviles (descripción funcional)
1) Header (sticky)
- Izquierda: logo compacto
- Centro: título "MENÚ TÍO CHETO"
- Derecha: icono usuario (login/profile) y botón carrito con badge (número items)

2) Home
- Sección "COMBOS": carrusel horizontal o grid 1 columna; cada tarjeta: imagen (cover), nombre, precio, breve descripción, botón "Agregar".
- Sección "CATEGORÍAS": grid horizontal scroll con thumbnails de categoría; al tocar, abre CategoryPage.
- Footer con botón fijo "TU CARRITO" (sticky bottom) en móvil para acceso rápido.

3) CategoryPage
- Lista vertical de ProductCard: imagen a la izquierda, nombre, precio y botón "+".
- Filtro rápido (disponibles / todos) y búsqueda.

4) Product/Combo Detail
- Imagen grande en top, abajo nombre, descripción, selector de cantidad, precio, botones "Agregar al carrito" y "Volver".

5) Cart (modal o página)
- Lista de items: thumbnail, nombre, qty controls, subtotal por item, botón eliminar.
- Sección resumen: subtotal, impuestos (si aplica), total.
- Botón grande "Continuar" -> Checkout.

6) Checkout
- Formulario con campos obligatorios: NOMBRE, ETAPA Y MZ-V, NÚMERO, CÉDULA, CORREO, FORMA DE PAGO (select), comprobante (upload, opcional según forma), SUGERENCIA.
- Mostrar información de transferencia configurable en la UI (texto editable desde admin en un futuro).
- Botón "Confirmar y enviar pedido".

7) Orders (Cliente)
- Lista de pedidos (most recent first): tarjeta con numero_pedido, fecha, total, estado.
- Al tocar, ver OrderDetail (detalle con productos y especificaciones y comprobante si existe).

8) Admin Orders
- Tabla/Lista con filtros por estado y fecha; cada fila muestra numero_pedido, cliente, teléfono, total, estado. Click -> detalles. Botón para cambiar estado.

PWA
- `manifest.json` con nombre, short_name, background_color, theme_color (rojo), icons.
- Service worker: cache first for assets, network-first for API calls (o stale-while-revalidate). Cache menú y assets para lectura offline.

Operaciones críticas (sugeridas)
- Crear un endpoint/pg function `create_order_from_cart(user_id, forma_pago, comprobante_path, extras...)` que:
  1. Verifique el carrito del usuario y precios actuales.
  2. Cree el pedido y copie los items en detalle_pedido con snapshot de precios.
  3. Calcule total y guarde.
  4. Borre `carrito_items` del carrito (vaciar carrito).
  5. Retorne `numero_pedido` y `pedido_id`.

Siguiente entregable propuesto (si lo apruebas)
- 1) SQL listo para ejecutar (ya generado en `db/schema.sql` y `db/policies.sql`) — validar juntos.
- 2) Wireframes en formato PNG/SVG (puedo generar bocetos simples o exportables si quieres).
- 3) Scaffolding inicial del proyecto (Vite + React + Tailwind) con páginas y componentes básicos.

Elementos pendientes / preguntas
- Credenciales y proyecto de Supabase para ejecutar DDL y policies.
- Confirmar si quieres que cree también las imágenes placeholders en `public/images/...`.
- Confirmar si admin users se crearán manualmente (INSERT en `roles`) o via interfaz.
- Decidir método para notificaciones (email/WhatsApp) y pago online (Stripe) — opcional para luego.


