import react from '@vitejs/plugin-react';
import { defineProject } from 'vitest/config';
import { cssModules } from './css-modules.ts';

export default defineProject({
  plugins: [react()],
  css: { modules: cssModules },
  test: {
    name: 'react',
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    // 빌드와 같은 클래스 이름(kb-<컴포넌트>-<클래스>)으로 테스트한다.
    css: { include: /\.module\.css$/, modules: { classNameStrategy: 'scoped' } },
  },
});
