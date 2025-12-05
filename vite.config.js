import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,      // exposes it to LAN
    port: 2000,      // starting port (try 2000 first)
    strictPort: false // if 2000 is busy, it will try 2001, 2002, etc.
  }
})
