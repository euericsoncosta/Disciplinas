import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração pronta: não é material de estudo.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
