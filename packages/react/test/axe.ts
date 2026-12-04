import axe from 'axe-core';

/**
 * 렌더된 DOM을 axe로 검사해 위반이 있으면 실패시킨다.
 *
 * jsdom에는 레이아웃·색 계산이 없어 color-contrast 규칙은 여기서 판정되지 않는다(incomplete).
 * 명도 대비는 tokens 테스트(색 조합)와 Storybook a11y 애드온(실제 브라우저)에서 검사한다.
 */
export async function expectNoA11yViolations(container: Element): Promise<void> {
  const result = await axe.run(container, { resultTypes: ['violations'] });
  const summary = result.violations.map(
    (v) => `[${v.id}] ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`,
  );
  if (summary.length > 0) {
    throw new Error(`접근성 위반 ${summary.length}건\n${summary.join('\n')}`);
  }
}
