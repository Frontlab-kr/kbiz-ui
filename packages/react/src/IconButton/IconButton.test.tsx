import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { IconButton } from './IconButton';

const Icon = <svg aria-hidden="true" focusable="false" width="14" height="14" />;

describe('IconButton', () => {
  it('label이 버튼 이름과 title이 된다', () => {
    render(<IconButton icon={Icon} label="행 추가" />);
    const button = screen.getByRole('button', { name: '행 추가' });
    expect(button).toHaveAttribute('title', '행 추가');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('hideTitle이면 title을 붙이지 않는다', () => {
    render(<IconButton icon={Icon} label="새로고침" hideTitle />);
    expect(screen.getByRole('button')).not.toHaveAttribute('title');
  });

  it('누르면 onClick이 호출되고, 처리 중에는 호출되지 않는다', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<IconButton icon={Icon} label="삭제" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(<IconButton icon={Icon} label="삭제" onClick={onClick} loading />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <IconButton icon={Icon} label="행 추가" />
        <IconButton icon={Icon} label="행 삭제" danger size="small" />
        <IconButton icon={Icon} label="엑셀" disabled />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
