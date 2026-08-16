Scripts

create_admin.js
- Uso: `SUPABASE_URL=https://... SUPABASE_SERVICE_ROLE_KEY=... node scripts/create_admin.js admin@example.com`
- Busca el usuario en Auth y le asigna la fila `ADMIN` en `public.roles`.

E2E pruebas (Playwright)
- Instalar: `npm i` (asegúrate de tener @playwright/test instalado)
- Ejecutar:
  - `npx playwright install` (instala browsers)
  - `npm run test:e2e` (ejecuta las pruebas)

Notas
- Las pruebas asumen que el backend (Supabase) y la web están corriendo en `http://localhost:5173`.
- Ajusta `BASE_URL` si cambias de puerto/host.
