# ✅ LISTA DE VERIFICACIÓN FINAL

Uso esta lista para verificar que todo funciona correctamente.

---

## 🚀 Verificación de Inicio

### Paso 1: Instalar
```bash
npm install
```
- [ ] Sin errores
- [ ] Se creó `node_modules/`
- [ ] Se creó `package-lock.json`

### Paso 2: Iniciar
```bash
npm run dev
```
- [ ] Frontend: "Vite @ http://localhost:5173"
- [ ] Backend: "API Tío Cheto escuchando en http://localhost:4000"
- [ ] Sin errores en consola

### Paso 3: Abrir navegador
```
http://localhost:5173
```
- [ ] Carga página
- [ ] Se ve header con "TC" y "Tío Cheto"
- [ ] Se ven productos en grid

---

## 🔐 Verificación de Autenticación

### Registro
1. Click "Entrar" en header
2. Click "¿No tienes cuenta?"
3. Completa formulario:
   - [ ] Nombre: "Juan"
   - [ ] Apellido: "Pérez"
   - [ ] Cédula: "1234567890"
   - [ ] Email: "juan@test.com"
   - [ ] Contraseña: "test1234"
4. Click "Registrarse"
   - [ ] Sin errores
   - [ ] Redirige a home
   - [ ] Muestra "Juan Pérez" en header

### Login
1. Logout (click "Cerrar sesión")
2. Click "Entrar"
3. Email: "juan@test.com", Password: "test1234"
4. Click "Iniciar sesión"
   - [ ] Sin errores
   - [ ] Muestra "Juan Pérez" en header
   - [ ] Aparece "Mis pedidos" en navegación

### Admin Login
1. Logout
2. Email: "admin@tiocheto.local", Password: "admin123456"
3. Click "Iniciar sesión"
   - [ ] Sin errores
   - [ ] Muestra "Administrador" en header
   - [ ] Aparece "Cocina" en navegación roja

---

## 🛒 Verificación de Carrito

### Agregar Productos
1. En Home, click en cualquier producto
2. Aumenta cantidad si quieres
3. Click "Agregar al carrito"
   - [ ] No hay error
   - [ ] Contador en header sube
   - [ ] Toast o notificación visual

### Ver Carrito
1. Click "TU CARRITO" en header
   - [ ] Se ven los productos agregados
   - [ ] Muestra cantidad, precio unitario, subtotal
   - [ ] Total está correcto

### Modificar Carrito
1. En carrito, aumenta cantidad de 1 artículo
   - [ ] Subtotal se actualiza
   - [ ] Total se recalcula
2. Click "-" para reducir
   - [ ] Cantidad baja
   - [ ] Subtotal actualiza
3. Click icono de basura para eliminar
   - [ ] Artículo desaparece
   - [ ] Total se recalcula
4. Click "Vaciar carrito"
   - [ ] Todos los items desaparecen
   - [ ] Total = $0.00

---

## 💳 Verificación de Checkout

### Formulario
1. Agregar 1+ artículos al carrito
2. Click "Ir a pagar"
   - [ ] URL es http://localhost:5173/checkout
   - [ ] Total mostrado es correcto

3. Completa formulario:
   - [ ] Nombre: autollenado
   - [ ] Apellido: autollenado
   - [ ] Cédula: autollenada
   - [ ] Teléfono: puedes escribir
   - [ ] Etapa y MZ: puedes escribir
   - [ ] Correo: autollenado

4. Forma de pago = "Efectivo"
   - [ ] Click "Confirmar y enviar pedido"
   - [ ] Aparece "Pedido creado correctamente"
   - [ ] Número de pedido visible
   - [ ] Redirige a /orders

5. Vuelve a checkout, Forma de pago = "Transferencia"
   - [ ] Aparecen datos bancarios
   - [ ] Campo "Comprobante" disponible
   - [ ] Puedes escribir en "Sugerencia"

### Upload de Comprobante
1. En Checkout, selecciona forma de pago = "Transferencia"
2. Click en input "Comprobante"
3. Selecciona una imagen local
   - [ ] Archivo se acepta
   - [ ] Nombre aparece en input
4. Click "Confirmar y enviar pedido"
   - [ ] Pedido se crea
   - [ ] Archivo se sube a `/uploads`

---

## 📦 Verificación de Pedidos

### Ver Mis Pedidos
1. Login como usuario normal
2. Click "Mis pedidos" en header
   - [ ] Se ve lista de pedidos
   - [ ] Cada pedido muestra:
     - [ ] Número (#XXXXXX)
     - [ ] Total
     - [ ] Estado (Pendiente, etc)
   - [ ] Los propios pedidos aparecen en orden

### Ver Detalles
1. Si no hay pedidos, crear 2-3 pedidos de prueba
2. Click en un pedido
   - [ ] Se ven los items
   - [ ] Se ven cantidades y precios
   - [ ] Se ve estado actual

### Solo Ve Sus Pedidos
1. Logout
2. Login con otro usuario
3. Click "Mis pedidos"
   - [ ] NO ve pedidos del usuario anterior
   - [ ] Solo ve los propios (si existen)

---

## 🍳 Verificación de Panel Admin

### Acceder al Panel
1. Logout
2. Login como `admin@tiocheto.local` / `admin123456`
3. Click "Cocina" en header (rojo)
   - [ ] URL es http://localhost:5173/admin/orders
   - [ ] Se ve lista de TODOS los pedidos
   - [ ] No solo del admin

### Cambiar Estado
1. En lista de pedidos, busca uno
2. Click dropdown de estado
3. Selecciona "En preparación"
   - [ ] Estado se actualiza inmediatamente
   - [ ] Sin página de confirmación
4. Cambia a "Listo"
   - [ ] Se actualiza
5. Cambia a "Entregado"
   - [ ] Se actualiza
6. Cambia a "Cancelado"
   - [ ] Se actualiza

### Ver Todos los Pedidos
1. Como admin, deberías ver pedidos de todos los usuarios
2. Verifica que ves:
   - [ ] Números de pedidos diferentes
   - [ ] Nombres de clientes diferentes
   - [ ] Totales variados
   - [ ] Estados variados

### Solo Admin Puede Acceder
1. Logout
2. Login como usuario normal
3. Intenta acceder a http://localhost:5173/admin/orders
   - [ ] Redirige a home
   - [ ] No muestra panel

---

## 👤 Verificación de Perfil

### Ver Perfil
1. Login como usuario
2. Click "Perfil" en header
   - [ ] Se ve nombre completo
   - [ ] Se ve cédula
   - [ ] Se ve email
   - [ ] Todos autollenados correctamente

### Datos Correctos
- [ ] El nombre mostrado coincide con el registrado
- [ ] La cédula mostrada es la única por usuario
- [ ] El email es el del login

---

## 🏠 Verificación del Home

### Navegación
1. En home, deberías ver tabs/filtros por categoría:
   - [ ] Hamburguesas
   - [ ] Papas
   - [ ] Alitas
   - [ ] Tacos
   - [ ] Bandejitas
   - [ ] Bebidas

### Productos
1. Click en cada categoría
   - [ ] Productos cambian
   - [ ] Cada producto muestra:
     - [ ] Nombre
     - [ ] Descripción
     - [ ] Precio
     - [ ] Botón "Agregar"

### Combos
1. Busca sección de combos
   - [ ] Se ven combos distintos
   - [ ] Puedes agregar combos al carrito

### Filtros
1. Prueba cambiar categorías varias veces
   - [ ] Productos se actualizan
   - [ ] Sin errores

---

## 🖼️ Verificación de Imágenes

### Rutas Correctas
1. Open DevTools (F12) → Network
2. Recarga página
3. Busca requests a `/images/*`
   - [ ] Status 200 (OK) si existen
   - [ ] Status 404 si no existen (normal sin imágenes)

### Cuando Agregues Imágenes
1. Coloca imágenes en `public/images/`
2. Recarga página
   - [ ] Las imágenes deberían aparecer
   - [ ] Verifica Network status 200

---

## 📊 Verificación de Base de Datos

### Archivo Existe
```bash
ls data/tio_cheto.sqlite
```
- [ ] Archivo existe
- [ ] Tamaño > 10KB (tiene datos)

### Datos Semilla
1. En Home, deberías ver:
   - [ ] 6 categorías
   - [ ] ~18 productos
   - [ ] 7 combos
2. En admin (si eres admin):
   - [ ] Puedes crear pedidos
   - [ ] Puedes ver pedidos guardados

---

## 🔧 Verificación de API

### Health Check
```bash
curl http://localhost:4000/api/health
```
- [ ] Responde JSON
- [ ] Campo "ok" = true
- [ ] Muestra counts de tablas

### Catálogo
```bash
curl http://localhost:4000/api/catalog
```
- [ ] Retorna JSON
- [ ] Tiene "categories"
- [ ] Tiene "products"
- [ ] Tiene "combos"

### Sin Token (Auth fallida)
```bash
curl http://localhost:4000/api/cart
```
- [ ] Retorna error 401
- [ ] Mensaje "Token requerido"

### Con Token (Auth exitosa)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:4000/api/cart
```
- [ ] Retorna items
- [ ] No hay error

---

## 🧪 Verificación de Pruebas

### Unit Tests
```bash
npm run test
```
- [ ] Pruebas corren
- [ ] Todas pasan (✓)
- [ ] Sin errores

### E2E Tests (Playwright)
```bash
npm run test:e2e
```
- [ ] Tests inician
- [ ] Navegador abre automáticamente
- [ ] Pruebas corren
- [ ] Resumen al final

---

## 📱 Verificación de Responsiveness

### Móvil
1. F12 → Device Toolbar → Select "iPhone 12"
2. Recarga página
3. Verifica:
   - [ ] Layout se adapta
   - [ ] Botones funcionan
   - [ ] No hay overflow horizontal
   - [ ] Texto legible

### Tablet
1. F12 → Device Toolbar → Select "iPad"
2. Recarga página
3. Verifica:
   - [ ] Layout se adapta
   - [ ] Óptimo para pantalla más grande

### Desktop
1. Abre en pantalla normal
   - [ ] Se ve bien
   - [ ] No tiene espacios desperdiciados

---

## 🐛 Verificación de Errores

### Console
1. F12 → Console
2. Recarga página
3. Busca mensajes rojos de error
   - [ ] NO hay errores (rojo)
   - [ ] Warnings (amarillo) OK si son pocos

### Network
1. F12 → Network
2. Navega por la app
3. Busca requests en rojo (failed)
   - [ ] NO hay requests fallidas
   - [ ] Todos status 2xx o 3xx

### Backend Logs
1. En terminal donde corre `npm run dev`
2. Verifica logs
   - [ ] NO hay errores ("Error:", "ERROR")
   - [ ] Muestra "API Tío Cheto escuchando"

---

## ✨ Verificación Visual

### Colores
- [ ] Fondo oscuro (#080808)
- [ ] Cards oscuras (#111111)
- [ ] Acentos rojos (#dc2626)
- [ ] Texto blanco y gris

### Tipografía
- [ ] Títulos grandes y bold
- [ ] Texto cuerpo legible
- [ ] Sin fuentes cortadas

### Espaciado
- [ ] Padding consistente
- [ ] Márgenes ordenados
- [ ] No hay amontonamiento

### Redondeado
- [ ] Botones: rounded
- [ ] Cards: rounded-3xl
- [ ] Inputs: rounded-xl

---

## 🔐 Verificación de Seguridad

### Contraseña No Visible
1. Abre formulario de login
2. Ingresa contraseña
   - [ ] Caracteres aparecen como ●●●●

### Token en localStorage
1. F12 → Application → Local Storage
2. Busca "tio-cheto-token"
   - [ ] Token existe después de login
   - [ ] Token desaparece después de logout

### Cédula Única
1. Registra usuario con cédula "1111111111"
   - [ ] Éxito
2. Intenta registrar otro con la misma cédula
   - [ ] Error "Ya existe un usuario con esa cédula"

### Admin Role
1. Crea usuario normal
2. Intenta acceder a /admin/orders
   - [ ] Redirige (no entra)
3. Login como admin
4. Accede a /admin/orders
   - [ ] Entra exitosamente

---

## 📋 Checklist de Documentación

- [ ] README.md existe y está completo
- [ ] QUICKSTART.md es útil
- [ ] IMAGES_GUIDE.md tiene instrucciones claras
- [ ] DEPLOYMENT.md tiene pasos reales
- [ ] ARCHITECTURE.md describe el diseño
- [ ] PROJECT_COMPLETE.md resume el estado

---

## 🎯 Checklist General

- [ ] Proyecto inicia sin errores
- [ ] Frontend funciona
- [ ] Backend funciona
- [ ] Base de datos funciona
- [ ] Auth funciona
- [ ] Carrito funciona
- [ ] Pedidos funciona
- [ ] Admin funciona
- [ ] No hay imports rotos
- [ ] No hay errores en consola
- [ ] Documentación es completa
- [ ] Código es limpio

---

## 🎉 Resultado Final

Si todos los checklist están marcados ✅, tu proyecto está:

✨ **FUNCIONAL**
✨ **COMPLETO**
✨ **LISTO PARA PRODUCCIÓN**

---

**Fecha de verificación:** ___________  
**Responsable:** ___________  
**Resultado:** ✅ APROBADO

