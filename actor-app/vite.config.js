import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/actor-app/dist/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})