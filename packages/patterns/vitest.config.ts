import react from '@vitejs/plugin-react';
import { defineProject } from 'vitest/config';
import { cssModules } from '../react/css-modules.ts';

export default defineProject({
  plugins: [react()],
  css: { modules: cssModules },
  resolve: {
    alias: {
      '@kbiz-ui/react': new URL('../react/src/index.ts', import.meta.url).pathname,
      '@kbiz-ui/grid': new URL('../grid/src/index.ts', import.meta.url).pathname,
    },
  },
  test: {
    name: 'patterns',
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    css: { include: /\.module\.css$/, modules: { classNameStrategy: 'scoped' } },
  },
});
