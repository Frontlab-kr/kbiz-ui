import reactDocgenTypescript from '@joshwooding/vite-plugin-react-docgen-typescript';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { cssModules } from '../../packages/react/css-modules.ts';

const reactSrc = fileURLToPath(new URL('../../packages/react/src', import.meta.url));
const gridSrc = fileURLToPath(new URL('../../packages/grid/src', import.meta.url));
const patternsSrc = fileURLToPath(new URL('../../packages/patterns/src', import.meta.url));
const chartsSrc = fileURLToPath(new URL('../../packages/charts/src', import.meta.url));
const iconsSrc = fileURLToPath(new URL('../../packages/icons/src', import.meta.url));

/**
 * GitHub Pages는 서버 라우팅이 없다. 문서 주소(/docs/<slug>)마다 index.html을 복사해
 * 바로 들어와도 200으로 열리게 하고, 그 밖의 주소는 404.html로 앱을 띄운다.
 */
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'kb-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const index = join(outDir, 'index.html');
      copyFileSync(index, join(outDir, '404.html'));
      const registry = readFileSync(new URL('./src/content/registry.ts', import.meta.url), 'utf8');
      const slugs = [...registry.matchAll(/^\s*(?:ready|planned)\('([a-z0-9-]+)'/gm)].map((m) => m[1]);
      for (const dir of ['docs', ...slugs.map((slug) => `docs/${slug}`)]) {
        mkdirSync(join(outDir, dir), { recursive: true });
        copyFileSync(index, join(outDir, dir, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    // 컴포넌트 props 표(API)를 TypeScript 타입과 JSDoc에서 만든다.
    reactDocgenTypescript({
      tsconfigPath: fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
      include: [`${reactSrc}/**/*.tsx`, `${gridSrc}/**/*.tsx`, `${patternsSrc}/**/*.tsx`, `${chartsSrc}/**/*.tsx`],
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
      '@kbiz-ui/charts': join(chartsSrc, 'index.ts'),
      '@kbiz-ui/icons/catalog': join(iconsSrc, 'catalog.ts'),
      '@kbiz-ui/icons': join(iconsSrc, 'index.ts'),
    },
  },
});
