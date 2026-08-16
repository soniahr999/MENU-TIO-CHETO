Despliegue automático en Vercel — MENÚ TÍO CHETO

Guía rápida para publicar la app en Vercel y conectar Supabase.

1) Subir el repositorio a GitHub
- Crea un repo nuevo en GitHub e inserta todo el contenido del proyecto.

2) Conectar repo a Vercel
- En Vercel, "New Project" -> Import Git Repository -> selecciona tu repo.
- Build command: `npm run build` (Vite)
- Output directory: `dist`

3) Variables de entorno en Vercel (Project Settings -> Environment Variables)
- `VITE_SUPABASE_URL` = https://<tu-proyecto>.supabase.co
- `VITE_SUPABASE_ANON_KEY` = <anon-public-key>
- `SUPABASE_URL` = same as VITE_SUPABASE_URL
- `SUPABASE_SERVICE_ROLE_KEY` = <service_role_key>  (SET COMO SECRET, NO EXPONER)

GitHub Actions / Secrets necesarios (para workflow automático `seed-and-deploy`):
- `SUPABASE_DB_URL`: la cadena de conexión Postgres completa para psql. Ejemplo:
  `postgresql://postgres:<password>@db.<region>.supabase.co:5432/postgres`
  (Obténla en Settings → Database → Connection string en Supabase.)
- `VERCEL_TOKEN`: token de Vercel (Personal Token) con permisos de deploy.
- `VERCEL_ORG_ID`: ID de tu organización en Vercel.
- `VERCEL_PROJECT_ID`: ID del proyecto en Vercel.

Notas de seguridad:
- Guarda `SUPABASE_DB_URL` y `SUPABASE_SERVICE_ROLE_KEY` como GitHub Secrets; no exponerlos en el repositorio.
- `SUPABASE_DB_URL` permite ejecutar SQL contra tu base; el workflow lo usa para crear tablas y seeds.


4) Crear la función segura (ya incluida)
- Archivo: `/api/create-order.js` — esta función hace POST al RPC `create_order_from_cart` usando `SUPABASE_SERVICE_ROLE_KEY`.
- No incluyas la service_role en el frontend; solo como variable en Vercel.

5) Ejecutar SQL en Supabase
- En Supabase SQL Editor ejecuta en orden:
  - `db/schema.sql`
  - `db/functions.sql`
  - `db/policies.sql`
- Ejecuta los seeds generados en `db/seeds/*.sql`.

6) Subir imágenes al bucket Storage
- En Supabase Storage crea bucket `images` público.
- Sube las carpetas `combos/`, `productos/`, `categorias/`, `logo/`.
- Asegúrate de que los `imagen_path` en las tablas apunten a `images/combos/...` o a URLs públicas.

7) Añadir admin
- En Supabase SQL Editor inserta el admin en `public.roles`.

8) Deploy
- Vercel detectará cambios y desplegará; al terminar verás la URL pública (ej. https://menu-tio-cheto.vercel.app)

Notas de seguridad
- La `SUPABASE_SERVICE_ROLE_KEY` da privilegios elevados: ponla sólo en Vercel Secrets.
- Asegura RLS policies antes de exponer la API pública.

Si quieres, genero también un workflow de GitHub Actions para ejecutar los seeds automáticamente cuando hagas push a `main` (requiere que añadas `SUPABASE_SERVICE_ROLE_KEY` como secret `SUPABASE_SERVICE_ROLE_KEY` en GitHub). Dime si lo deseas.
