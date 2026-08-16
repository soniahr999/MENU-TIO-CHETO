# 🖼️ Guía de Imágenes - Tío Cheto

Este documento describe cómo agregar imágenes reales al menú digital de Tío Cheto.

---

## 📂 Estructura de Carpetas

```
public/
├── images/
│   ├── categorias/      ← Imágenes de categorías
│   ├── productos/       ← Imágenes de productos individuales
│   ├── combos/          ← Imágenes de combos
│   └── logo/            ← Logo y branding
```

---

## 📌 Categorías

Las siguientes categorías están configuradas en el sistema:

| Categoría | Archivo esperado | Ubicación |
|-----------|-----------------|-----------|
| Hamburguesas | `hamburguesas.jpg` | `public/images/categorias/` |
| Papas | `papas.jpg` | `public/images/categorias/` |
| Alitas | `alitas.jpg` | `public/images/categorias/` |
| Tacos | `tacos.jpg` | `public/images/categorias/` |
| Bandejitas | `bandejitas.jpg` | `public/images/categorias/` |
| Bebidas | `bebidas.jpg` | `public/images/categorias/` |

---

## 🍔 Productos por Categoría

### Hamburguesas
- **big-burger.jpg** — Big Burger
- **alemana.jpg** — Alemana
- **francesa.jpg** — Francesa
- **tradicional.jpg** — Tradicional

### Papas
- **salchipapa.jpg** — Salchipapa
- **papas-full.jpg** — Papas Full
- **papi-pollo-presa.jpg** — Papi Pollo Presa
- **papi-pollo-pechuga.jpg** — Papi Pollo Pechuga
- **porcion.jpg** — Porción

### Alitas
- **alitas.jpg** — Alitas

### Tacos
- **taco-tradicional.jpg** — Tradicional
- **taco-mixto.jpg** — Mixto
- **taco-full.jpg** — Full

### Bandejitas
- **bandejita-personal.jpg** — Personal
- **bandejita-full.jpg** — Full

### Bebidas
- **jugo-jamaica.jpg** — Jugo de Jamaica
- **cola.jpg** — Cola
- **agua.jpg** — Agua

---

## 🎯 Combos

Todos los combos tienen imágenes en `public/images/combos/`:

- **big-duo.jpg** — Big Duo
- **entre-panas.jpg** — Entre Panas
- **familiar-burgers.jpg** — Familiar Burger's
- **papi-pollo-familiar.jpg** — Papi Pollo Familiar
- **papi-pollo-duo.jpg** — Papi Pollo Duo
- **peque-cheto.jpg** — Peque Cheto
- **tio-cheto.jpg** — Tío Cheto

---

## ⚙️ Especificaciones Técnicas

### Formato de Imágenes
- **Formato recomendado**: JPG o PNG
- **Tamaño máximo**: 2 MB
- **Resolución sugerida**: 
  - Categorías: 400×300 px (miniatura en carrusel)
  - Productos: 300×300 px (cuadrada en grilla)
  - Combos: 300×300 px (cuadrada en grilla)

### Nombres de Archivo
- Usa minúsculas
- Reemplaza espacios con guiones (`-`)
- No uses caracteres especiales
- Ejemplo: `papi-pollo-pechuga.jpg` ✅, `Papi-Pollo.jpg` ❌

---

## 📝 Pasos para Agregar Imágenes

### 1. Preparar las imágenes
- Toma fotos de los productos/categorías
- Redimensiona a la resolución recomendada
- Guarda como JPG o PNG con el nombre exacto de la tabla anterior

### 2. Copiar archivos
```bash
# En Windows (PowerShell)
Copy-Item "C:\Mis Fotos\hamburguesas.jpg" -Destination "public/images/categorias/"
Copy-Item "C:\Mis Fotos\big-burger.jpg" -Destination "public/images/productos/"
# etc...
```

### 3. Verificar desde el navegador
Después de iniciar el servidor (`npm run dev`), visita:
- http://localhost:5173 (frontend)
- Las imágenes deben aparecer automáticamente en el menú

### 4. Verificación en desarrollo
- Abre DevTools (F12)
- Pestaña Network
- Busca requests a `/images/...`
- Deben retornar status 200 ✅

---

## 🔗 URLs Automáticas

El servidor sirve las imágenes desde `/images/` automáticamente.

**Ejemplos:**
- `public/images/categorias/hamburguesas.jpg` → `http://localhost:5173/images/categorias/hamburguesas.jpg`
- `public/images/productos/big-burger.jpg` → `http://localhost:5173/images/productos/big-burger.jpg`
- `public/images/combos/big-duo.jpg` → `http://localhost:5173/images/combos/big-duo.jpg`

---

## 🚀 Despliegue en Producción

Cuando despliegues a Vercel:

1. Las carpetas de imágenes se copian automáticamente con el build
2. Las URLs seguirán siendo `/images/{ruta}`
3. No necesitas cambiar código

**Archivos que deben estar en carpetas:**
```
public/images/categorias/
public/images/productos/
public/images/combos/
public/images/logo/
```

---

## 🐛 Solución de Problemas

### Las imágenes no aparecen
1. Verifica que el archivo existe en la ruta correcta
2. Confirma que el nombre es exactamente igual al de la BD
3. Recarga el navegador (Ctrl+Shift+R para limpiar caché)
4. Revisa la consola del navegador (F12) para errores 404

### Imagen no se carga en producción
1. Asegúrate que `public/images/` está en el repositorio
2. Las imágenes deben estar versionadas en Git
3. Vercel las incluye automáticamente en el build

### La imagen se ve muy pixelada
- Aumenta la resolución original
- Usa una imagen de mejor calidad
- Revisa que el tamaño de visualización no sea mayor que la resolución

---

## 📊 Checklist Final

- [ ] Todas las imágenes de categorías en `public/images/categorias/`
- [ ] Todos los productos con imagen en `public/images/productos/`
- [ ] Todos los combos con imagen en `public/images/combos/`
- [ ] Los nombres de archivo coinciden exactamente con la BD
- [ ] Las imágenes se ven correctas en desarrollo
- [ ] Tested en navegador en teléfono móvil

---

**¿Necesitas ayuda?** Revisa el README.md o contacta al equipo de desarrollo.
