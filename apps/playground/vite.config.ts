import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { cssModules } from '../../packages/react/css-modules.ts';

const src = (pkg: string) => new URL(`../../packages/${pkg}/src/index.ts`, import.meta.url).pathname;

// 패키지를 빌드하지 않고 소스를 바로 쓴다(토큰 CSS만 빌드 필요).
export default defineConfig({
  plugins: [react()],
  css: { modules: cssModules },
  resolve: {
    alias: {
      '@kbiz-ui/react': src('react'),
      '@kbiz-ui/grid': src('grid'),
      '@kbiz-ui/patterns': src('patterns'),
      '@kbiz-ui/charts': src('charts'),
      '@kbiz-ui/icons': src('icons'),
    },
  },
});
