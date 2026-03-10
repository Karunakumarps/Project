import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
     host: '0.0.0.0', // Makes the server accessible from other devices
    port: 5173,
    hmr: {
      timeout: 5000
    }
  },
  build: {
    // sourcemap: true
    sourcemap: false
  }
});