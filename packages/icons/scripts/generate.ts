/**
 * Google Material Symbols(Outlined, 굵기 400) SVG를 React 아이콘 컴포넌트 목록으로 만든다.
 * 결과(src/generated)는 저장소에 넣지 않고 빌드·타입검사·개발 서버 시작 때 다시 만든다.
 * 원본: @material-symbols/svg-400 (Apache-2.0)
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const pkgDir = dirname(require.resolve('@material-symbols/svg-400/package.json'));
const srcDir = join(pkgDir, 'outlined');
const outDir = join(here, '../src/generated');
const out = join(outDir, 'icons.ts');
const catalogOut = join(outDir, 'catalog.ts');

// 원본 버전이 같고 결과가 있으면 다시 만들지 않는다.
const version = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')).version as string;
const stamp = `// material-symbols ${version}`;
if (existsSync(out) && existsSync(catalogOut) && readFileSync(out, 'utf8').startsWith(stamp)) process.exit(0);

const pascal = (snake: string) => {
  const p = snake
    .split('_')
    .map((w) => (w ? w[0]!.toUpperCase() + w.slice(1) : ''))
    .join('');
  return /^[0-9]/.test(p) ? `Icon${p}` : p;
};

const files = readdirSync(srcDir).filter((f) => f.endsWith('.svg'));
const names = [...new Set(files.map((f) => f.replace(/(-fill)?\.svg$/, '')))].sort();
const lines: string[] = [
  stamp,
  '// 자동 생성 파일. 직접 고치지 말고 scripts/generate.ts를 고친다.',
  "import { createIcon } from '../createIcon';",
  '',
];
const catalog: Array<[string, string]> = [];
const seen = new Set<string>();
for (const name of names) {
  const base = pascal(name);
  for (const [suffix, file] of [
    ['', `${name}.svg`],
    ['Fill', `${name}-fill.svg`],
  ] as const) {
    const path = join(srcDir, file);
    if (!existsSync(path)) continue;
    const svg = readFileSync(path, 'utf8');
    const d = /<path d="([^"]+)"/.exec(svg)?.[1];
    if (!d) throw new Error(`path 없음: ${file}`);
    const id = base + suffix;
    if (seen.has(id)) throw new Error(`이름 겹침: ${id}`);
    seen.add(id);
    lines.push(`export const ${id} = /* @__PURE__ */ createIcon('${id}', '${d}');`);
  }
  catalog.push([name, base]);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(out, `${lines.join('\n')}\n`);
writeFileSync(
  catalogOut,
  `${stamp}\n// 자동 생성 파일. 문서의 아이콘 찾기에 쓰는 [원래 이름, 컴포넌트 이름] 목록.\nexport const iconCatalog: ReadonlyArray<readonly [string, string]> = ${JSON.stringify(catalog)};\n`,
);
// 아이콘 원본 라이선스(Apache-2.0) 고지를 패키지에 함께 싣는다.
copyFileSync(join(pkgDir, 'LICENSE'), join(here, '../THIRD_PARTY_NOTICES.md'));
console.log(`아이콘 ${names.length}개(채움 포함 ${seen.size}개) 생성 — ${(statSync(out).size / 1024 / 1024).toFixed(1)}MB`);
