import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Builds the LeetCode section as a self-contained ES module + one CSS file,
// emitted straight into the vanilla site's assets folder.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: '../site/assets/leetcode',
    emptyOutDir: true,
    lib: {
      entry: 'src/main.jsx',
      name: 'LeetCodeWidget',
      formats: ['es'],
      fileName: () => 'leetcode.js',
      cssFileName: 'leetcode',
    },
  },
});
