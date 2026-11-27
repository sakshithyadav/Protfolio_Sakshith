import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: '../site/assets/scratchcard',
    emptyOutDir: true,
    lib: {
      entry: 'src/main.jsx',
      name: 'ScratchCardWidget',
      formats: ['es'],
      fileName: () => 'scratchcard.js',
      cssFileName: 'scratchcard',
    },
  },
});
