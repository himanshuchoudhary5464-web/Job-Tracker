import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server: {
    host: true, // Exposes Vite to your Wi-Fi
    proxy: {
      // Any request starting with /api will be forwarded to your Express server
      '/api/auth/login': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
