# MENÚ DIGITAL TÍO CHETO

Aplicación web de menú interactivo con carrito de compras y gestión de pedidos para Tío Cheto. 

Tecnología: **Node.js + React + Vite + Tailwind CSS + SQLite + Express**

---

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar en desarrollo

El proyecto ejecuta el servidor Express (puerto 4000) y el cliente Vite (puerto 5173) en paralelo:

```bash
npm run dev
```

En otro terminal, si prefieres ejecutar solo el servidor o cliente:

```bash
npm run dev:server  # Solo servidor Express
npm run dev:client  # Solo cliente Vite (requiere servidor corriendo)
npm run server      # Servidor en modo producción
```

### 3. Acceder a la aplicación

- **Frontend**: http://localhost:5173
- **API**: http://localhost:4000/api
- **Health Check**: http://localhost:4000/api/health

---

## 📦 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia cliente y servidor juntos |
| `npm run dev:client` | Solo cliente Vite |
| `npm run dev:server` | Solo servidor Express |
| `npm run build` | Compila frontend para producción |
| `npm run preview` | Previsualiza build de producción |
| `npm run test` | Ejecuta pruebas con Vitest |
| `npm run test:e2e` | Ejecuta pruebas E2E con Playwright |

---

## 🗄️ Base de Datos

El proyecto usa **SQLite** (archivo `tio-cheto.db`). Se crea automáticamente al iniciar el servidor con:

- Tablas: `users`, `categories`, `products`, `combos`, `cart_items`, `orders`, `order_items`, `uploads`
- Datos semilla: Categorías de productos, combos, y usuario admin de prueba
- **Admin de prueba**: Email `admin@tiocheto.local`, Password `admin123456`

---

## 🎨 Características

✅ Registro y login con cédula única como identificador  
✅ Catálogo de productos y combos por categoría  
✅ Carrito de compras **per-usuario** (no global)  
✅ Checkout con datos de entrega (nombre, apellido, cédula, teléfono, etapa/mz)  
✅ Múltiples formas de pago: Efectivo y Transferencia  
✅ Soporte para comprobantes de pago (upload de imagen)  
✅ Historial de pedidos del usuario  
✅ Panel de cocina (admin) con estados de pedido en tiempo real  
✅ Diseño responsivo y moderno con Tailwind CSS  

---

## 📋 Estructura del Proyecto

```
├── server/
│   ├── index.js          # Servidor Express y rutas API
│   ├── db.js             # Inicialización y seeders de SQLite
│   └── api.test.js       # Pruebas unitarias (Vitest)
├── src/
│   ├── pages/            # Páginas (Home, Login, Checkout, etc)
│   ├── components/       # Componentes reutilizables
│   ├── hooks/            # Custom hooks (useAuth, useCart)
│   ├── services/         # Servicios (API client, storage)
│   └── App.jsx           # Rutas principales
├── public/
│   ├── images/           # Imágenes de productos y combos
│   └── manifest.json     # Metadatos PWA
├── db/
│   ├── schema.sql        # Esquema de base de datos
│   └── seeds/            # Scripts de datos semilla
├── vite.config.js        # Configuración Vite con proxy a /api
└── package.json          # Dependencias y scripts
```

---

## 🔐 Autenticación

- JWT con expiración de 7 días
- Tokens almacenados en `localStorage` con clave `tio-cheto-token`
- Cédula única como identificador por usuario
- Rol admin (`is_admin`) para acceso a panel de cocina

---

## 🖼️ Imágenes de Productos

**Ubicaciones esperadas:**

- Categorías: `public/images/categorias/{nombre}.jpg`
- Productos: `public/images/productos/{nombre}.jpg`
- Combos: `public/images/combos/{nombre}.jpg`
- Logo: `public/images/logo/`

**Instrucciones:**

1. Coloca imágenes reales en las carpetas correspondientes
2. Actualiza los nombres en la base de datos (`products.imagen`, `combos.imagen`)
3. Las imágenes se sirven automáticamente desde `/images/{ruta}`

**Ejemplo para producto "Big Burger":**
- Archivo: `public/images/productos/big-burger.jpg`
- Campo DB: `imagen = 'productos/big-burger.jpg'`
- URL: `/images/productos/big-burger.jpg`

---

## 📱 API Endpoints

### Autenticación
- `POST /api/auth/register` — Registrar nuevo usuario
- `POST /api/auth/login` — Iniciar sesión
- `GET /api/auth/me` — Obtener usuario autenticado

### Catálogo
- `GET /api/catalog` — Listar categorías, productos y combos

### Carrito (requiere auth)
- `GET /api/cart` — Ver items del carrito
- `POST /api/cart/items` — Agregar producto/combo
- `PATCH /api/cart/items/:id` — Actualizar cantidad
- `DELETE /api/cart/items/:id` — Eliminar item
- `DELETE /api/cart` — Vaciar carrito

### Pedidos (requiere auth)
- `POST /api/orders` — Crear pedido desde carrito
- `GET /api/orders` — Ver mis pedidos

### Admin (requiere auth + admin role)
- `GET /api/admin/orders` — Ver todos los pedidos
- `PATCH /api/admin/orders/:id/status` — Actualizar estado

### Upload (requiere auth)
- `POST /api/upload/comprobante` — Subir comprobante de pago

---

## 🧪 Pruebas

```bash
npm run test           # Pruebas unitarias
npm run test:e2e       # Pruebas E2E (requiere servidor corriendo)
```

---

## 📧 Información de Contacto

**Propietario:** Tío Cheto  
**Teléfono:** +593 (número de Tío Cheto)  
**Cuenta Banco Guayaquil:**
- Titular: Galan Celno Jose Adrian
- Número de cuenta: 0024528230 (Ahorro)
- Cédula: 0913390159
- Email: agalansud@gmail.com

---

## ⚖️ Licencia

Privado para uso exclusivo de Tío Cheto.

