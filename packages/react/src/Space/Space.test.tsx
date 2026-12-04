import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Space } from './Space';

describe('Space', () => {
  it('간격을 CSS 변수로 주고 빈 항목은 건너뛴다', () => {
    const { container } = render(
      <Space size={10}>
        <Button>조회</Button>
        {false}
        {null}
        <Button>저장</Button>
      </Space>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--kb-space-gap')).toBe('10px');
    expect(root.children).toHaveLength(2);
  });

  it('이름 있는 크기는 토큰을 쓴다', () => {
    const { container } = render(
      <Space size="large" direction="vertical">
        <span>가</span>
      </Space>,
    );
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--kb-space-gap')).toBe('var(--kb-space-lg)');
  });

  it('split은 항목 사이에만 넣고 읽지 않는다', () => {
    const { container } = render(
      <Space split="|">
        <a href="/a">가</a>
        <a href="/b">나</a>
        <a href="/c">다</a>
      </Space>,
    );
    const splits = container.querySelectorAll('[aria-hidden="true"]');
    expect(splits).toHaveLength(2);
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <Space role="group" aria-label="행 편집" wrap justify="end" block>
        <Button>행 추가</Button>
        <Button danger>행 삭제</Button>
      </Space>,
    );
    await expectNoA11yViolations(container);
  });
});
