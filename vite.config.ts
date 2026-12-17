import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function offlinePrecacheManifest(): Plugin {
  return {
    name: 'offline-precache-manifest',
    generateBundle(_options, bundle) {
      const emittedFiles = Object.values(bundle)
        .filter((item) => item.type === 'asset' || item.type === 'chunk')
        .map((item) => `/${item.fileName}`)

      const files = [
        '/',
        '/index.html',
        '/manifest.webmanifest',
        '/icon.svg',
        ...emittedFiles,
      ]

      this.emitFile({
        type: 'asset',
        fileName: 'precache-manifest.json',
        source: JSON.stringify([...new Set(files)], null, 2),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), offlinePrecacheManifest()],
})
