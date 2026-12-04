import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Tag } from './Tag';

describe('Tag', () => {
  it('글자와 색 클래스를 보인다 (error는 danger와 같다)', () => {
    render(<Tag color="error">중지</Tag>);
    expect(screen.getByText('중지')).toHaveClass('kb-Tag-danger');
  });

  it('삭제 버튼 이름은 "<글자> 삭제"이고 누르면 사라진다', async () => {
    const onClose = vi.fn();
    render(
      <Tag closable onClose={onClose}>
        영업1팀
      </Tag>,
    );
    await userEvent.click(screen.getByRole('button', { name: '영업1팀 삭제' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('영업1팀')).not.toBeInTheDocument();
  });

  it('preventDefault면 남고, visible로 제어할 수 있다', async () => {
    const { rerender } = render(
      <Tag closable onClose={(e) => e.preventDefault()}>
        남음
      </Tag>,
    );
    await userEvent.click(screen.getByRole('button', { name: '남음 삭제' }));
    expect(screen.getByText('남음')).toBeInTheDocument();
    rerender(<Tag visible={false}>남음</Tag>);
    expect(screen.queryByText('남음')).not.toBeInTheDocument();
  });

  it('closeLabel로 삭제 버튼 이름을 바꾼다', () => {
    render(
      <Tag closable closeLabel="조건 지우기: 구분">
        <b>구분</b>
      </Tag>,
    );
    expect(screen.getByRole('button', { name: '조건 지우기: 구분' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        {(['default', 'primary', 'info', 'success', 'warning', 'danger'] as const).map((c) => (
          <Tag key={c} color={c} closable>
            {c}
          </Tag>
        ))}
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
