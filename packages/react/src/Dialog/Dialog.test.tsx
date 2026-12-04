import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Dialog, type DialogProps } from './Dialog';

function Demo(props: Partial<DialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        삭제
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="거래처 삭제" description="선택한 거래처 2건을 삭제할까요?" {...props} />
    </>
  );
}

describe('Dialog', () => {
  it('열면 제목·설명을 가진 대화상자가 뜨고 포커스가 안으로 들어간다', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('button', { name: '삭제' }));
    const dialog = screen.getByRole('dialog', { name: '거래처 삭제' });
    expect(dialog).toHaveAccessibleDescription('선택한 거래처 2건을 삭제할까요?');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it('Esc로 닫히고 포커스가 연 버튼으로 돌아간다', async () => {
    render(<Demo />);
    const user = userEvent.setup();
    const trigger = screen.getByRole('button', { name: '삭제' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('취소·X 버튼은 onClose, 확인은 onOk를 부른다', async () => {
    const onOk = vi.fn();
    render(<Demo onOk={onOk} okText="삭제" okDanger />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: '삭제' }));
    await user.click(screen.getByRole('button', { name: '닫기' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: '삭제' }));
    await user.click(screen.getByRole('button', { name: '취소' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: '삭제' }));
    const dialog = screen.getByRole('dialog');
    await user.click(dialog.querySelectorAll('button')[2]!);
    expect(onOk).toHaveBeenCalledTimes(1);
  });

  it('Tab 포커스가 대화상자 안에 갇힌다', async () => {
    render(<Demo />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: '삭제' }));
    const dialog = screen.getByRole('dialog');
    for (let i = 0; i < 5; i++) {
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });

  it('footer={null}이면 하단 버튼이 없다', () => {
    render(<Dialog open title="상세" footer={null} closable={false}>내용</Dialog>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    render(
      <Dialog open title="거래처 등록" onClose={() => {}}>
        <label>
          거래처명 <input />
        </label>
      </Dialog>,
    );
    await expectNoA11yViolations(document.body);
  });
});
