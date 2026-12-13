import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        dir: 'dist',
        entryFileNames: 'index.js' // This will output the entry chunk as index.js
      }
    }
  }
});
