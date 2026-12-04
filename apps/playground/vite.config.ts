import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { cssModules } from '../../packages/react/css-modules.ts';

// 패키지를 빌드하지 않고 소스를 바로 쓴다(토큰 CSS만 빌드 필요).
export default defineConfig({
  plugins: [react()],
  css: { modules: cssModules },
  resolve: {
    alias: { '@kbiz-ui/react': new URL('../../packages/react/src/index.ts', import.meta.url).pathname },
  },
});
