import react from '@vitejs/plugin-react';
import { defineProject } from 'vitest/config';
import { cssModules } from '../react/css-modules.ts';

export default defineProject({
  plugins: [react()],
  css: { modules: cssModules },
  test: {
    name: 'charts',
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    css: { include: /\.module\.css$/, modules: { classNameStrategy: 'scoped' } },
  },
});
