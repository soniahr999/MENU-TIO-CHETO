# 🚀 Guía de Despliegue - Tío Cheto

Instrucciones para desplegar la aplicación a Vercel y otros proveedores.

---

## 🔷 Opción 1: Vercel (Recomendado)

Vercel es el host oficial de Next.js y ofrece despliegue gratuito con soporte para Node.js backend.

### Requisitos previos
1. Cuenta en [vercel.com](https://vercel.com)
2. Repositorio Git (GitHub, GitLab o Bitbucket)
3. Código confirmado en Git

### Pasos

#### 1. Conectar repositorio a Vercel

```bash
# Si no tienes Git inicializado
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tu-usuario/menu-tio-cheto.git
git branch -M main
git push -u origin main
```

#### 2. Crear proyecto en Vercel

1. Ve a [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Selecciona tu repositorio
4. **Framework Preset**: Vite
5. **Root Directory**: . (raíz del proyecto)
6. Click "Deploy"

#### 3. Configurar variables de entorno

En el dashboard de Vercel:

1. Ir a Settings → Environment Variables
2. Agregar:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = (cambiar a valor seguro)
   - `PORT` = `4000`

#### 4. Verificar configuración de build

Vercel debería detectar automáticamente:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

Si necesitas personalizar:

1. Proyecto → Settings → Build & Development
2. **Build Command**: `npm run build`
3. **Output Directory**: `dist`
4. **Install Command**: `npm install`

#### 5. Verificar rutas y rewrites

El archivo `vercel.json` está configurado para:
- Servir el frontend desde `dist/`
- Proxiar `/api/*` al servidor Node.js

Contenido de `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "functions": {
    "server/index.js": {
      "runtime": "nodejs20.x"
    }
  }
}
```

#### 6. Despliegue

El despliegue es **automático** al hacer push a main:

```bash
git push origin main
```

Vercel automáticamente:
1. Detecta cambios
2. Ejecuta `npm install`
3. Construye el frontend con `npm run build`
4. Inicia el servidor Node.js
5. Despliega en la URL asignada

#### 7. Verificar despliegue

- URL del proyecto: `https://tu-proyecto.vercel.app`
- Dashboard: [vercel.com/dashboard](https://vercel.com/dashboard)
- Logs: Deployments → Click en deployment → Logs

---

## 🗄️ Base de datos en producción

### Opción A: SQLite en Vercel (Desarrollo/Pequeña escala)

SQLite funciona en Vercel pero con limitaciones:
- **Pro**: No requiere configuración externa
- **Contra**: Base de datos se reinicia cada 24h, no persiste entre deployments

**No es recomendado para producción.**

### Opción B: PostgreSQL en Supabase (Recomendado)

#### Pasos

1. **Crear proyecto en Supabase**:
   - Ve a [supabase.com](https://supabase.com)
   - New Project → Completa datos
   - Espera inicialización (~5 min)

2. **Obtener credenciales**:
   - Settings → Database
   - Copia: Host, Database, User, Password, Port

3. **Actualizar código de conexión**:

   En `server/db.js`, reemplaza:
   ```javascript
   // Cambiar de SQLite a PostgreSQL
   import pg from 'pg'
   const pool = new pg.Pool({
     host: process.env.DB_HOST,
     database: process.env.DB_NAME,
     user: process.env.DB_USER,
     password: process.env.DB_PASSWORD,
     port: process.env.DB_PORT,
     ssl: { rejectUnauthorized: false }
   })
   ```

4. **Agregar variables en Vercel**:
   - Settings → Environment Variables
   - `DB_HOST` = tu.host.supabase.co
   - `DB_NAME` = postgres
   - `DB_USER` = postgres
   - `DB_PASSWORD` = (tu password)
   - `DB_PORT` = 5432

5. **Ejecutar migraciones**:
   ```bash
   psql -h tu.host.supabase.co -U postgres -d postgres < db/schema.sql
   psql -h tu.host.supabase.co -U postgres -d postgres < db/seeds/categorias.sql
   # etc...
   ```

### Opción C: Railway, Heroku, o similar

Similar a Supabase pero con diferentes proveedores.

---

## 📁 Archivos estáticos (Imágenes)

Las imágenes en `public/images/` se sirven automáticamente en Vercel.

**Verificar después del despliegue**:

```bash
# Debe retornar 200 OK
curl https://tu-proyecto.vercel.app/images/categorias/hamburguesas.jpg
```

---

## 🌐 Dominio personalizado

1. Compra dominio en [GoDaddy](https://godaddy.com), [Namecheap](https://namecheap.com), etc.
2. En Vercel:
   - Settings → Domains
   - Add Domain
   - Sigue instrucciones de DNS

Ejemplo: `menucheto.com` → Vercel DNS

---

## 🔒 HTTPS / SSL

Vercel proporciona HTTPS gratis automáticamente para:
- `*.vercel.app`
- Dominios personalizados configurados

No necesitas hacer nada adicional.

---

## 📊 Monitoreo

### Vercel Analytics
1. Settings → Analytics
2. Enable Analytics
3. Dashboard → Analytics para ver tráfico, performance

### Error tracking
1. Settings → Error Tracking
2. Los errores de servidor aparecen automáticamente

---

## 🆘 Solución de problemas

### El sitio dice "503 Service Unavailable"
1. Verifica logs en Deployments
2. ¿El servidor Express está iniciando?
3. ¿Hay errores de sintaxis en `server/index.js`?

### Las imágenes no cargan
1. ¿Están en `public/images/`?
2. ¿El nombre es exacto?
3. Recarga la caché: Settings → Deployments → Redeploy

### La base de datos SQLite está vacía
1. SQLite se reinicia cada 24h en Vercel
2. **Solución**: Migrar a PostgreSQL (ver Opción B arriba)

### Los formularios envían error "404"
1. Verifica que `/api/*` está correctamente ruteado
2. Logs de servidor: Deployments → Logs
3. ¿El puerto 4000 está en uso?

---

## 🚢 Despliegue Manual (Docker)

Para desplegar en tu propio servidor:

#### Crear Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 4000
CMD ["npm", "run", "server"]
```

#### Desplegar

```bash
docker build -t tio-cheto .
docker run -p 4000:4000 -e JWT_SECRET=secure-key tio-cheto
```

---

## 📝 Checklist de Despliegue

- [ ] Código confirmado en Git
- [ ] Todas las imágenes en `public/images/`
- [ ] Variables de entorno configuradas
- [ ] Base de datos lista (SQLite o PostgreSQL)
- [ ] Verificar logs sin errores
- [ ] Probar auth (login/register)
- [ ] Probar carrito y checkout
- [ ] Probar panel admin
- [ ] Dominio personalizado (opcional)
- [ ] Backup de base de datos configurado
- [ ] Monitoreo habilitado

---

## 🔄 Actualizaciones

Para actualizar el código en producción:

```bash
# Hacer cambios localmente
git add .
git commit -m "Descripción del cambio"
git push origin main

# Vercel automáticamente redeploya en ~2-3 minutos
```

---

## 📞 Contacto y Soporte

- **Documentación Vercel**: https://vercel.com/docs
- **Documentación Node.js**: https://nodejs.org/docs
- **Comunidad**: Stack Overflow, GitHub Discussions

---

**¿Necesitas ayuda?** Revisa los logs de despliegue en el dashboard de Vercel o contacta al equipo de desarrollo.
