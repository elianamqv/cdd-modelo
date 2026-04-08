import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/cdd-modelo/',   // ← debe coincidir exactamente con el nombre de tu repositorio en GitHub
})
