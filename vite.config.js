import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // relative paths: works from any folder or sub-path
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: true, chunkSizeWarningLimit: 700 },
});
