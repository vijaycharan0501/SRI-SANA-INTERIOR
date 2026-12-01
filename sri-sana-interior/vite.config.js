import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import { writeSitemap } from './scripts/generate-sitemap.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function sitemapPlugin() {
  return {
    name: 'sri-sana-sitemap-generator',
    buildStart() {
      writeSitemap([path.resolve(__dirname, 'public')])
    },
    configureServer() {
      writeSitemap([path.resolve(__dirname, 'public')])
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@constants': path.resolve(__dirname, './src/constants'),
      '@context': path.resolve(__dirname, './src/context'),
      '@services': path.resolve(__dirname, './src/services'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
        },
      },
    },
  },
})
