import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { cssModules } from './css-modules.ts';

export default defineConfig({
  plugins: [react()],
  css: { modules: cssModules },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@radix-ui\//, /^radix-ui($|\/)/, /^@kbiz-ui\//],
    },
    emptyOutDir: true,
  },
});
