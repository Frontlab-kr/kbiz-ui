import { describe, expect, it } from 'vitest';
import { chart, color, status, toCss, varName, vars } from './index';

/** WCAG 상대 휘도 기반 대비율 */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = hex.replace('#', '');
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const c = parseInt(n.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe('토큰', () => {
  it('CSS 변수 이름을 kebab-case로 만든다', () => {
    expect(varName('color', 'primaryHover')).toBe('--kb-color-primary-hover');
    expect(varName('fontSize', '2xl')).toBe('--kb-font-size-2xl');
    expect(vars.color.primary).toBe('var(--kb-color-primary)');
    expect(vars.size.controlHeight).toBe('var(--kb-size-control-height)');
  });

  it('tokens.css에 기본·compact 밀도가 모두 들어간다', () => {
    const css = toCss();
    expect(css).toContain('--kb-color-primary: #1b64da;');
    expect(css).toContain('--kb-size-control-height: 32px;');
    expect(css).toMatch(/\[data-density="compact"\] \{\n {2}--kb-size-control-height: 28px;/);
  });

  // KWCAG 명도 대비 4.5:1 — 기본 테마에서 글자와 배경 조합을 지킨다.
  const pairs: Array<[string, string, string]> = [
    ['본문 / 배경', color.text, color.bg],
    ['보조 글자 / 배경', color.textSecondary, color.bg],
    ['보조 글자 / 조회조건 배경', color.textSecondary, color.bgSubtle],
    ['본문 / 화면 바탕', color.text, color.bgPage],
    ['보조 글자 / 화면 바탕', color.textSecondary, color.bgPage],
    ['보조 글자 / 진한 회색 바탕', color.textSecondary, color.bgMuted],
    ['주 색 글자 / 옅은 주 색', color.primary, color.primarySubtle],
    ['위험 글자 / 옅은 위험 색', color.danger, color.dangerSubtle],
    ['placeholder / 배경', color.textPlaceholder, color.bg],
    ['링크 / 배경', color.textLink, color.bg],
    ['주 버튼 글자 / 주 색', color.onPrimary, color.primary],
    ['주 버튼 글자 / hover', color.onPrimary, color.primaryHover],
    ['위험 버튼 글자 / 위험 색', color.onDanger, color.danger],
    ['오류 글자 / 배경', color.error, color.bg],
    ['신규(I)', status.newText, status.newBg],
    ['수정(U)', status.updateText, status.updateBg],
    ['삭제(D)', status.deleteText, status.deleteBg],
    ['경고', status.warningText, status.warningBg],
  ];
  it.each(pairs)('명도 대비 4.5:1 이상 — %s', (_, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(Object.entries(chart).filter(([k]) => k.startsWith('series')))('차트 계열 색은 흰 바탕·옅은 바탕 위 3:1 이상 — %s', (_, c) => {
    expect(contrast(c, color.bg)).toBeGreaterThanOrEqual(3);
    expect(contrast(c, color.bgSubtle)).toBeGreaterThanOrEqual(3);
  });

  it('차트 글자색은 흰 바탕 위 4.5:1 이상', () => {
    expect(contrast(chart.label, color.bg)).toBeGreaterThanOrEqual(4.5);
  });
});
