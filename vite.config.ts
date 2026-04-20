import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/investment-personality-test-v2/',
  plugins: [react(), tailwindcss()],
})
