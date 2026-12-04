// dist/tokens.css와 dist/fonts.css(+ Pretendard 폰트 파일)를 만든다.
// 망분리 환경에서 외부 CDN 없이 쓰도록 폰트를 패키지에 포함한다.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toCss } from '@kbiz-ui/tokens'; // 패키지 자기 참조 — 먼저 빌드된 dist를 쓴다

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const require = createRequire(import.meta.url);

writeFileSync(join(dist, 'tokens.css'), toCss());

const pretendardDir = dirname(require.resolve('pretendard/package.json'));
const fontsDir = join(dist, 'fonts');
mkdirSync(fontsDir, { recursive: true });
copyFileSync(
  join(pretendardDir, 'dist/web/variable/woff2/PretendardVariable.woff2'),
  join(fontsDir, 'PretendardVariable.woff2'),
);
copyFileSync(join(pretendardDir, 'dist/LICENSE.txt'), join(fontsDir, 'Pretendard-LICENSE.txt'));

writeFileSync(
  join(dist, 'fonts.css'),
  `/* Pretendard (SIL OFL 1.1) — 라이선스: ./fonts/Pretendard-LICENSE.txt */
@font-face {
  font-family: 'Pretendard Variable';
  font-weight: 45 920;
  font-style: normal;
  font-display: swap;
  src: url('./fonts/PretendardVariable.woff2') format('woff2-variations');
}
`,
);

console.log('tokens.css, fonts.css 생성 완료');
