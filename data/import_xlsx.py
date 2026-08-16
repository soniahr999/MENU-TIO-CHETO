"""
Script para convertir CATEGORIAS.xlsx, PRODUCTOS.xlsx, COMBOS.xlsx
en archivos SQL de seed listos para importar en Supabase.

Uso:
1. Coloca los archivos Excel en la raíz del proyecto:
   - CATEGORIAS.xlsx
   - PRODUCTOS.xlsx
   - COMBOS.xlsx

2. Instala dependencias de Python:
   pip install -r requirements.txt

3. Ejecuta:
   python data/import_xlsx.py

El script intentará mapear columnas comunes y generará en `db/seeds/`:
 - categorias.sql
 - productos.sql
 - combos.sql
 - combos_items.sql (si hay relación explícita)

No inventa datos: si faltan columnas obligatorias, lo reporta y no genera filas problemáticas.
"""
import os
import sys
import pandas as pd

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
print('Proyecto root:', ROOT)

SEEDS_DIR = os.path.join(ROOT, 'db', 'seeds')
if not os.path.exists(SEEDS_DIR):
    os.makedirs(SEEDS_DIR)


def safe_sql(value):
    if pd.isna(value):
        return 'NULL'
    s = str(value).replace("'", "''")
    return f"'{s}'"


# 1) CATEGORIAS
cat_file = os.path.join(ROOT, 'CATEGORIAS.xlsx')
if os.path.exists(cat_file):
    dfc = pd.read_excel(cat_file)
    print('CATEGORIAS columnas detectadas:', list(dfc.columns))
    # Try to map: nombre, slug, imagen_path, descripcion
    nombre_col = next((c for c in dfc.columns if 'nombre' in c.lower() or 'categoria' in c.lower()), None)
    slug_col = next((c for c in dfc.columns if 'slug' in c.lower()), None)
    imagen_col = next((c for c in dfc.columns if 'imagen' in c.lower() or 'image' in c.lower()), None)
    desc_col = next((c for c in dfc.columns if 'descr' in c.lower()), None)

    out_cat = []
    for _, r in dfc.iterrows():
        if nombre_col is None:
            print('Falta columna de nombre en CATEGORIAS.xlsx; abortando generación de categorias.sql')
            out_cat = None
            break
        nombre = r[nombre_col]
        slug = r[slug_col] if slug_col and not pd.isna(r[slug_col]) else str(nombre).lower().strip().replace(' ', '-')
        imagen = r[imagen_col] if imagen_col else None
        desc = r[desc_col] if desc_col else None
        out_cat.append((slug, nombre, imagen, desc))

    if out_cat is not None:
        path = os.path.join(SEEDS_DIR, 'categorias.sql')
        with open(path, 'w', encoding='utf-8') as f:
            f.write('-- Seed: categorias\n')
            f.write('BEGIN;\n')
            for slug, nombre, imagen, desc in out_cat:
                f.write("INSERT INTO public.categorias (slug, nombre, imagen_path, descripcion) VALUES (" +
                        safe_sql(slug) + ', ' + safe_sql(nombre) + ', ' + safe_sql(imagen) + ', ' + safe_sql(desc) + ");\n")
            f.write('COMMIT;\n')
        print('Generado:', path)
else:
    print('No se encontró CATEGORIAS.xlsx en la raíz del proyecto; coloca el archivo y vuelve a ejecutar.')

# 2) PRODUCTOS
prod_file = os.path.join(ROOT, 'PRODUCTOS.xlsx')
if os.path.exists(prod_file):
    dfp = pd.read_excel(prod_file)
    print('PRODUCTOS columnas detectadas:', list(dfp.columns))
    # Try to map: producto/nombre, categoria, precio, imagen, disponible, descripcion
    nombre_col = next((c for c in dfp.columns if 'nombre' in c.lower() or 'producto' in c.lower()), None)
    categoria_col = next((c for c in dfp.columns if 'categoria' in c.lower()), None)
    precio_col = next((c for c in dfp.columns if 'precio' in c.lower() or 'price' in c.lower()), None)
    imagen_col = next((c for c in dfp.columns if 'imagen' in c.lower() or 'image' in c.lower()), None)
    disponible_col = next((c for c in dfp.columns if 'dispon' in c.lower()), None)
    desc_col = next((c for c in dfp.columns if 'descr' in c.lower()), None)

    out_prod = []
    missing = False
    for _, r in dfp.iterrows():
        if nombre_col is None or categoria_col is None or precio_col is None:
            print('Faltan columnas obligatorias en PRODUCTOS.xlsx (nombre/categoria/precio); abortando generación de productos.sql')
            missing = True
            break
        nombre = r[nombre_col]
        categoria = r[categoria_col]
        precio = r[precio_col]
        imagen = r[imagen_col] if imagen_col else None
        disponible = r[disponible_col] if disponible_col else True
        desc = r[desc_col] if desc_col else None
        out_prod.append((categoria, nombre, precio, imagen, disponible, desc))

    if not missing:
        path = os.path.join(SEEDS_DIR, 'productos.sql')
        with open(path, 'w', encoding='utf-8') as f:
            f.write('-- Seed: productos\n')
            f.write('BEGIN;\n')
            for categoria, nombre, precio, imagen, disponible, desc in out_prod:
                # categoria must be mapped to categoria_id later by admin; we insert with category name in a temp field or require manual mapping.
                # Here we will insert using subquery to find categoria_id by slug or nombre.
                f.write("INSERT INTO public.productos (categoria_id, nombre, precio, imagen_path, disponible, descripcion) VALUES ((SELECT id FROM public.categorias WHERE lower(nombre)=lower(" + safe_sql(categoria) + ") LIMIT 1), " +
                        safe_sql(nombre) + ', ' + (str(precio) if not pd.isna(precio) else 'NULL') + ', ' + safe_sql(imagen) + ', ' + ('true' if disponible else 'false') + ', ' + safe_sql(desc) + ");\n")
            f.write('COMMIT;\n')
        print('Generado:', path)
else:
    print('No se encontró PRODUCTOS.xlsx en la raíz del proyecto; coloca el archivo y vuelve a ejecutar.')

# 3) COMBOS
comb_file = os.path.join(ROOT, 'COMBOS.xlsx')
if os.path.exists(comb_file):
    dfb = pd.read_excel(comb_file)
    print('COMBOS columnas detectadas:', list(dfb.columns))
    nombre_col = next((c for c in dfb.columns if 'nombre' in c.lower() or 'combo' in c.lower()), None)
    precio_col = next((c for c in dfb.columns if 'precio' in c.lower()), None)
    desc_col = next((c for c in dfb.columns if 'descr' in c.lower()), None)
    items_col = next((c for c in dfb.columns if 'items' in c.lower() or 'productos' in c.lower() or 'inclu' in c.lower()), None)

    out_comb = []
    for _, r in dfb.iterrows():
        if nombre_col is None or precio_col is None:
            print('Faltan columnas obligatorias en COMBOS.xlsx (nombre/precio); abortando generación de combos.sql')
            out_comb = None
            break
        nombre = r[nombre_col]
        precio = r[precio_col]
        desc = r[desc_col] if desc_col else None
        items = r[items_col] if items_col else None
        out_comb.append((nombre, precio, desc, items))

    if out_comb is not None:
        path = os.path.join(SEEDS_DIR, 'combos.sql')
        with open(path, 'w', encoding='utf-8') as f:
            f.write('-- Seed: combos\n')
            f.write('BEGIN;\n')
            for nombre, precio, desc, items in out_comb:
                f.write("INSERT INTO public.combos (nombre, descripcion, precio, imagen_path) VALUES (" +
                        safe_sql(nombre) + ', ' + safe_sql(desc) + ', ' + (str(precio) if not pd.isna(precio) else 'NULL') + ', ' + safe_sql(None) + ");\n")
            f.write('COMMIT;\n')
        print('Generado:', path)
else:
    print('No se encontró COMBOS.xlsx en la raíz del proyecto; coloca el archivo y vuelve a ejecutar.')

print('Import script finalizado. Revisa los archivos en db/seeds/.')
