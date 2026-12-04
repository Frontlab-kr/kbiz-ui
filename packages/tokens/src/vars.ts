import { varName } from './css';
import { density, tokens } from './tokens';

type Vars<T> = { readonly [K in keyof T]: string };

function build<T extends Record<string, string>>(group: string, values: T): Vars<T> {
  const out: Record<string, string> = {};
  for (const k of Object.keys(values)) out[k] = `var(${varName(group, k)})`;
  return out as Vars<T>;
}

/**
 * JS/TS에서 토큰을 CSS 변수 참조로 쓰기 위한 객체.
 * 예: `style={{ color: vars.color.primary }}` → `color: var(--kb-color-primary)`
 */
export const vars = {
  color: build('color', tokens.color),
  status: build('status', tokens.status),
  chart: build('chart', tokens.chart),
  space: build('space', tokens.space),
  font: build('font', tokens.font),
  fontSize: build('fontSize', tokens.fontSize),
  fontWeight: build('fontWeight', tokens.fontWeight),
  lineHeight: build('lineHeight', tokens.lineHeight),
  radius: build('radius', tokens.radius),
  borderWidth: build('borderWidth', tokens.borderWidth),
  shadow: build('shadow', tokens.shadow),
  zIndex: build('zIndex', tokens.zIndex),
  duration: build('duration', tokens.duration),
  size: build('size', density.default),
} as const;
