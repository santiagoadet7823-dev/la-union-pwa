import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Base pública: GitHub Pages sirve el repo bajo /<nombre-repo>/
// Cambiar 'la-union-pwa' por el nombre real del repositorio antes de desplegar.
export default defineConfig({
  base: 'la-union-pwa',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'LA UNIÓN — Demo Operativa',
        short_name: 'LA UNIÓN',
        description: 'Prototipo interactivo: Vendedor, Repartidor y Administrador en una sola PWA.',
        theme_color: '#121417',
        background_color: '#121417',
        display: 'standalone',
        start_url: 'la-union-pwa',
        scope: 'la-union-pwa',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}']
      }
    })
  ]
})
