import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { IconButton } from '../IconButton';
import { Badge } from './Badge';

describe('Badge', () => {
  it('overflowCount를 넘으면 99+로 줄이고, 화면 낭독용 글을 둔다', () => {
    const { container } = render(<Badge count={120} label="새 알림 120건" />);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('99+');
    expect(screen.getByText('새 알림 120건')).toBeInTheDocument();
  });

  it('label이 없으면 숫자를 읽고, 0은 숨긴다(showZero면 보임)', () => {
    const { container, rerender } = render(<Badge count={3} />);
    expect(container).toHaveTextContent('33'); // 보이는 3 + 읽는 3
    rerender(<Badge count={0} />);
    expect(container).toHaveTextContent('');
    rerender(<Badge count={0} showZero />);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('0');
  });

  it('dot은 글 없이 점만 보이고 읽지 않는다', () => {
    const { container } = render(<Badge dot />);
    expect(container.querySelector('.kb-Badge-dot')).toBeInTheDocument();
    expect(container).toHaveTextContent('');
  });

  it('버튼에 붙일 때 접근성 위반이 없다', async () => {
    const icon = (
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <circle cx="7" cy="7" r="5" />
      </svg>
    );
    const { container } = render(
      <div>
        <Badge count={5} label="">
          <IconButton label="알림 5건" icon={icon} />
        </Badge>
        <Badge count={12} label="미결재 12건" color="primary" />
        <Badge dot>
          <IconButton label="메시지 (새 메시지 있음)" icon={icon} />
        </Badge>
      </div>,
    );
    expect(screen.getByRole('button', { name: '알림 5건' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
