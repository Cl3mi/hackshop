import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',  // This will allow connections via both 127.0.0.1 and localhost
    port: 5173,       // Ensure the port matches what you're using
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            // Optional: log or modify request
          });
          proxy.on('proxyRes', (proxyRes, req, res) => {
            // Allow CORS
            res.setHeader('Access-Control-Allow-Origin', '*');
          });
        }
  },
})
