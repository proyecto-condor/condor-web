/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import securityHeaders from './security-headers.json' with { type: 'json' }

/** Its own name in Activity Monitor / `ps` instead of "node" */
const processTitle: Plugin = {
  name: 'condor-process-title',
  configureServer() {
    process.title = 'condor-web'
  },
  configurePreviewServer() {
    process.title = 'condor-web'
  },
}

export default defineConfig({
  plugins: [processTitle, react(), tailwindcss()],
  // what the host has to send (§4); the dev server can't: Vite's reload needs inline scripts
  preview: { headers: securityHeaders },
  resolve: {
    // `@/…` = `src/…` (mirrored in tsconfig.app.json `paths`)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    environment: 'node',
  },
})
