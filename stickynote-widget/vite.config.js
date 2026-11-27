import { defineConfig } from 'vite';
import fs from 'fs';

export default defineConfig({
  build: {
    outDir: '../site/assets/stickynote',
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      input: 'src/stickynote.js',
      output: {
        entryFileNames: 'stickynote.js',
        assetFileNames: 'stickynote.[ext]',
        format: 'es',
      },
    },
  },
  plugins: [
    {
      name: 'copy-css',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'stickynote.css',
          source: fs.readFileSync('src/stickynote.css', 'utf-8'),
        });
      },
    },
  ],
});