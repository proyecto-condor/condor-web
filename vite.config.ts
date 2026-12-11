/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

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
  resolve: {
    // `@/…` = `src/…` (mirrored in tsconfig.app.json `paths`)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    environment: 'node',
  },
})
