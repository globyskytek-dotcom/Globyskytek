import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 10000;
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  plugins: [react()],
  base: BASE_PATH,
  server: {
    port: PORT,
  },
  build: {
    outDir: 'dist/public',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});