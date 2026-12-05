import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serve o site em /<nome-do-repositorio>/
  base: '/Agencia-Dany-Beer/',
  plugins: [react()],
})
