import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Popover } from './Popover';

beforeAll(() => {
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('Popover', () => {
  it('클릭하면 열리고 제목이 이름이 되며, Esc로 닫으면 트리거로 포커스가 돌아온다', async () => {
    const user = userEvent.setup();
    render(
      <Popover title="(주)한빛상사" content={<p>여신 한도 1,500만 원</p>}>
        <Button>요약</Button>
      </Popover>,
    );
    const trigger = screen.getByRole('button', { name: '요약' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: '(주)한빛상사' });
    expect(dialog).toHaveTextContent('여신 한도 1,500만 원');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('제어 모드', async () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <span>{open ? '열림' : '닫힘'}</span>
          <Popover aria-label="필터" content="내용" open={open} onOpenChange={setOpen}>
            <Button>필터</Button>
          </Popover>
        </>
      );
    }
    render(<Demo />);
    await userEvent.click(screen.getByRole('button', { name: '필터' }));
    expect(screen.getByText('열림')).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: '필터' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다 (열린 상태 포함)', async () => {
    const { container } = render(
      <Popover title="거래처 요약" content="내용">
        <Button>요약</Button>
      </Popover>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '요약' }));
    await expectNoA11yViolations(screen.getByRole('dialog'));
  });
});
