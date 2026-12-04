import { density, palette, tokens, type Density } from './tokens';

/** CSS 변수 접두사 */
export const PREFIX = 'kb';

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** 그룹과 키로 CSS 변수 이름을 만든다. 예: ('color', 'primaryHover') → '--kb-color-primary-hover' */
export function varName(group: string, key: string): string {
  return `--${PREFIX}-${kebab(group)}-${kebab(key)}`;
}

function declarations(entries: Array<[string, string]>, indent = '  '): string {
  return entries.map(([name, value]) => `${indent}${name}: ${value};`).join('\n');
}

function densityEntries(d: Density): Array<[string, string]> {
  return Object.entries(density[d]).map(([k, v]) => [varName('size', k), v]);
}

/** tokens.css 전체 내용을 만든다. */
export function toCss(): string {
  const root: Array<[string, string]> = [];
  for (const [k, v] of Object.entries(palette)) root.push([varName('palette', k), v]);
  for (const [group, values] of Object.entries(tokens)) {
    for (const [k, v] of Object.entries(values)) root.push([varName(group, k), v]);
  }
  root.push(...densityEntries('default'));

  return [
    '/* @kbiz-ui/tokens — 자동 생성 파일. 직접 수정하지 말고 src/tokens.ts를 고치세요. */',
    ':root {',
    declarations(root),
    '}',
    '',
    '[data-density="compact"] {',
    declarations(densityEntries('compact')),
    '}',
    '',
  ].join('\n');
}
