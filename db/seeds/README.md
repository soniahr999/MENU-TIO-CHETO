db/seeds - Plantillas y seeds

Coloca tus archivos Excel (CATEGORIAS.xlsx, PRODUCTOS.xlsx, COMBOS.xlsx) en la raíz del proyecto y ejecuta:

```bash
pip install -r requirements.txt
python data/import_xlsx.py
```

El script generará SQL en:
- db/seeds/categorias.sql
- db/seeds/productos.sql
- db/seeds/combos.sql

Revisa las columnas detectadas y valida los archivos generados antes de ejecutar en tu base.

Nota: se han añadido imágenes placeholder en `public/images/` y seeds de ejemplo en `db/seeds/` que usan esas rutas. Si prefieres usar Supabase Storage, sube las imágenes al bucket `images` y actualiza `imagen_path` en la BD para apuntar a la URL pública del storage.
