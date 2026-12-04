import reactDocgenTypescript from '@joshwooding/vite-plugin-react-docgen-typescript';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { cssModules } from '../../packages/react/css-modules.ts';

const reactSrc = fileURLToPath(new URL('../../packages/react/src', import.meta.url));
const gridSrc = fileURLToPath(new URL('../../packages/grid/src', import.meta.url));
const patternsSrc = fileURLToPath(new URL('../../packages/patterns/src', import.meta.url));

/** GitHub Pages에서 /docs/... 주소로 바로 들어와도 열리도록 index.html을 404.html로 복사한다. */
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'kb-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    // 컴포넌트 props 표(API)를 TypeScript 타입과 JSDoc에서 만든다.
    reactDocgenTypescript({
      tsconfigPath: fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
      include: [`${reactSrc}/**/*.tsx`, `${gridSrc}/**/*.tsx`, `${patternsSrc}/**/*.tsx`],
      exclude: ["**/*.test.tsx"],
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
    }),
    spaFallback(),
  ],
  css: { modules: cssModules },
  // 문서 예제는 패키지 소스를 바로 쓴다(빌드 없이 수정 사항이 반영된다).
  resolve: {
    alias: {
      '@kbiz-ui/react': join(reactSrc, 'index.ts'),
      '@kbiz-ui/grid': join(gridSrc, 'index.ts'),
      '@kbiz-ui/patterns': join(patternsSrc, 'index.ts'),
    },
  },
});
