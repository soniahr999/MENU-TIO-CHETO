# ⚡ Guía de Inicio Rápido - Tío Cheto

Pasos para empezar a usar la aplicación inmediatamente.

---

## 🚀 Ejecutar en 3 Pasos

### 1. Instalar
```bash
npm install
```

### 2. Iniciar
```bash
npm run dev
```

### 3. Abrir
- Frontend: http://localhost:5173
- API: http://localhost:4000/api

---

## 👤 Cuentas de Prueba

### Admin (Cocina)
- Email: `admin@tiocheto.local`
- Password: `admin123456`
- Acceso: Panel de órdenes en `/admin/orders`

### Usuario Nuevo
1. Ve a http://localhost:5173/register
2. Completa: Nombre, Apellido, Cédula, Email, Contraseña
3. Listo para comprar

---

## 🛒 Flujo de Compra

1. **Home** (`/`) — Explora productos por categoría
2. **Agregar a carrito** — Click en producto
3. **Ver carrito** (`/cart`) — Ajusta cantidades
4. **Checkout** (`/checkout`) — Completa datos + forma de pago
5. **Ver órdenes** (`/orders`) — Historial de pedidos

---

## 🍳 Panel de Cocina (Admin)

1. Login como `admin@tiocheto.local`
2. Ve a `/admin/orders`
3. Ve todos los pedidos en tiempo real
4. Cambia estado: Pendiente → En preparación → Listo → Entregado

---

## 📸 Agregar Imágenes

Las imágenes se cargan de `public/images/`.

Estructura esperada:
```
public/images/
├── categorias/
│   ├── hamburguesas.jpg
│   ├── papas.jpg
│   └── ...
├── productos/
│   ├── big-burger.jpg
│   ├── salchipapa.jpg
│   └── ...
└── combos/
    ├── big-duo.jpg
    └── ...
```

**Instrucciones detalladas**: Ver [IMAGES_GUIDE.md](IMAGES_GUIDE.md)

---

## 🔧 Comandos Útiles

| Comando | Uso |
|---------|-----|
| `npm run dev` | Inicia todo en desarrollo |
| `npm run dev:client` | Solo frontend (necesita servidor corriendo) |
| `npm run dev:server` | Solo backend |
| `npm run build` | Compilar para producción |
| `npm run test` | Pruebas unitarias |
| `npm run test:e2e` | Pruebas de navegador |

---

## 🐛 Problemas Comunes

### ❌ "API no responde"
- ¿El servidor está corriendo? `npm run dev:server`
- ¿Puerto 4000 está disponible?

### ❌ "Las imágenes no cargan"
- ¿Están en `public/images/`?
- ¿El nombre exacto coincide?
- Recarga con Ctrl+Shift+R

### ❌ "Login no funciona"
- ¿El servidor Express está corriendo?
- ¿Base de datos existe en `data/tio_cheto.sqlite`?

### ❌ "Carrito vacío después de logout"
- Es normal. El carrito es por usuario.
- Cada usuario tiene su propio carrito.

---

## 📱 Teléfono

La app es totalmente responsive. Prueba en:
- Chrome DevTools (F12 → modo móvil)
- iPhone/Android físico en `http://192.168.x.x:5173`

---

## 🌐 Desplegar a Vercel

1. Push código a GitHub
2. Conectar en [vercel.com/dashboard](https://vercel.com/dashboard)
3. Vercel automáticamente:
   - Detecta Vite
   - Compila frontend
   - Levanta servidor Node
4. URL en formato: `https://proyecto.vercel.app`

**Ver detalles**: [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📞 Datos Bancarios (Guardados)

Para transferencias:
- **Banco**: Guayaquil
- **Cuenta**: 0024528230 (Ahorro)
- **Titular**: Galan Celno Jose Adrian
- **Cédula**: 0913390159
- **Email**: agalansud@gmail.com

---

## ✅ Checklist de Primer Uso

- [ ] `npm install` sin errores
- [ ] `npm run dev` arranca sin errores
- [ ] Frontend abre en http://localhost:5173
- [ ] API responde en http://localhost:4000/api/health
- [ ] Puedo registrarme
- [ ] Puedo hacer login
- [ ] Puedo agregar productos al carrito
- [ ] Puedo ver mis órdenes
- [ ] Admin puede ver todas las órdenes

---

## 💡 Tips

- **Guardar constrasña en navegador**: Recomendado para desarrollo
- **Limpiar localStorage**: Abre DevTools (F12) → Application → Clear site data
- **Ver logs del servidor**: Terminal donde ejecutas `npm run dev`
- **Probar con múltiples usuarios**: Abre incógnito + otra ventana
- **Cambiar puerto**: `PORT=5000 npm run dev:server`

---

## 📚 Documentación Completa

- [README.md](README.md) — Todos los detalles técnicos
- [ARCHITECTURE.md](ARCHITECTURE.md) — Estructura y diseño
- [IMAGES_GUIDE.md](IMAGES_GUIDE.md) — Cómo agregar imágenes
- [DEPLOYMENT.md](DEPLOYMENT.md) — Cómo desplegar en producción

---

## 🎉 ¡Listo!

Disfruta tu menú digital interactivo. Cualquier duda, revisa la documentación o contacta al equipo.

---

**Creado para: Tío Cheto** 🍔
**Stack: React + Express + SQLite** ⚡
**Última actualización:** Proyecto completado
