# Deploy Manual a Vercel - 3 Minutos

## Paso 1: Descargar Git (si no lo tienes)
Descarga Git desde: https://git-scm.com/download/win
- Instala con las opciones por defecto
- Reinicia VS Code después de instalar

## Paso 2: Abrir Terminal en VS Code y ejecutar:

```bash
cd "c:\Users\shirl\OneDrive\Desktop\MENU TIO CHETO"
git init
git add .
git commit -m "Initial commit - Menu Tio Cheto App"
```

## Paso 3: Ir a GitHub y crear repositorio

1. Ve a https://github.com/new
2. Nombre del repositorio: `menu-tio-cheto`
3. Descripción: "Menu Digital Interactivo de Tio Cheto"
4. Selecciona "Private" (privado)
5. Haz clic en "Create Repository"

## Paso 4: Conectar tu código a GitHub

Copia y ejecuta los comandos que GitHub te muestra (algo como):

```bash
git branch -M main
git remote add origin https://github.com/[TU_USUARIO]/menu-tio-cheto.git
git push -u origin main
```

Sustituye `[TU_USUARIO]` con tu usuario de GitHub.

Cuando te pida contraseña: 
- Usuario: tu usuario de GitHub
- Contraseña: crea un "Personal Access Token" aquí: https://github.com/settings/tokens
  - Dale permisos de "repo"
  - Usa ese token como contraseña

## Paso 5: Deploy a Vercel

1. Ve a https://vercel.com/new
2. Haz clic en "Import Git Repository"
3. Pega: `https://github.com/[TU_USUARIO]/menu-tio-cheto.git`
4. Haz clic en "Import"
5. Vercel automáticamente detectará que es un proyecto Vite + Express
6. Haz clic en "Deploy"

**¡LISTO!** En 30 segundos Vercel te dará tu URL pública como:
```
https://menu-tio-cheto.vercel.app
```

## Alternativa rápida si tienes GitHub Desktop instalado:

1. Instala GitHub Desktop: https://desktop.github.com
2. Abre tu carpeta del proyecto en GitHub Desktop
3. Crea el repositorio localmente
4. Publica en GitHub
5. Deploy en Vercel

---

**¿Necesitas ayuda en algún paso? Dime qué error ves.**
