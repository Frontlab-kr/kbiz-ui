/** 계열 순서에 따른 기본 색(토큰 CSS 변수). 8개를 넘으면 처음부터 다시 쓴다. */
export function seriesColor(index: number): string {
  return `var(--kb-chart-series${(index % 8) + 1})`;
}
