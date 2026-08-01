import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Un base relativo rende la stessa build utilizzabile sia su
  // username.github.io/nome-repository/ sia con un dominio personalizzato.
  base: './',
})
