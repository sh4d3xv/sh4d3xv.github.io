import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Using relative base path ensures smooth deployment on GitHub Pages regardless of repository name
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
