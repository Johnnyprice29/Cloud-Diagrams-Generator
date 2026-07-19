import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Cloud-Diagrams-Generator/',
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          'gemini': ['@google/genai'],
          'export': ['html-to-image'],
        },
      },
    },
  },
});
