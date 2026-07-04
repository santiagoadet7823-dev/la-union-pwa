# LA UNIÓN — Demo Operativa (PWA)

Prototipo interactivo que simula el ecosistema Vendedor / Repartidor / Administrador
en una sola app frontend, con persistencia en `localStorage`. Pensado para desplegar
en GitHub Pages antes del lunes.

## Stack
- Vite + React 19
- Tailwind CSS v4 (config CSS-first en `src/index.css`, sin `tailwind.config.js`)
- `vite-plugin-pwa` (manifest + Service Worker con auto-update)

## Correr en local
```bash
npm install
npm run dev
```

## Build de producción
```bash
npm run build
npm run preview   # sirve dist/ localmente para verificar
```

## Desplegar en GitHub Pages
1. Si el nombre del repositorio en GitHub **no** es `la-union-pwa`, editar
   `base: '/la-union-pwa/'` en `vite.config.js` (y `start_url` / `scope` del manifest)
   para que coincida con `/<nombre-real-del-repo>/`.
2. Subir el proyecto a un repo de GitHub.
3. Opción rápida con `gh-pages`:
   ```bash
   npm install -D gh-pages
   npm run build
   npx gh-pages -d dist
   ```
   Luego activar GitHub Pages apuntando a la rama `gh-pages` en
   Settings → Pages del repositorio.

## Estado actual (Paso 1 del checklist)
- ✅ Estructura Vite + React + Tailwind funcionando.
- ✅ Manifest PWA + Service Worker (autoUpdate) vía `vite-plugin-pwa`.
- ✅ Layout global con **Selector de Rol Flotante** (Vendedor / Repartidor / Administrador),
  estado reactivo por Context API, persistido en `localStorage`.
- ⏳ Módulos de cada rol: placeholders listos para Paso 2.

## Estructura relevante
```
src/
  context/RoleContext.jsx   # estado global de rol activo (sin auth)
  components/Layout.jsx     # header + slot de contenido
  components/RoleSwitcher.jsx  # selector flotante fijo abajo
  views/VendedorView.jsx
  views/RepartidorView.jsx
  views/AdminView.jsx
```
