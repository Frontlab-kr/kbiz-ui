import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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

  it('본문에 입력 칸이 있으면 닫기 버튼이 아니라 첫 입력 칸에 포커스가 간다', async () => {
    render(
      <Demo>
        <label>
          사유 <input />
        </label>
      </Demo>,
    );
    await userEvent.click(screen.getByRole('button', { name: '삭제' }));
    expect(screen.getByRole('textbox', { name: '사유' })).toHaveFocus();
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

  it('draggable이면 제목 영역을 끌어 옮기고, 다시 열면 가운데로 돌아온다', async () => {
    const user = userEvent.setup();
    render(<Demo draggable />);
    await user.click(screen.getByRole('button', { name: '삭제' }));
    const dialog = screen.getByRole('dialog');
    const header = dialog.querySelector('.kb-Dialog-header') as HTMLElement;
    expect(header.className).toContain('kb-Dialog-draggable');

    fireEvent.pointerDown(header, { button: 0, pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(header, { pointerId: 1, clientX: 150, clientY: 130 });
    fireEvent.pointerUp(header, { pointerId: 1, clientX: 150, clientY: 130 });
    expect(dialog.style.left).toBe('50px');
    expect(dialog.style.top).toBe('30px');
    expect(dialog.style.right).toBe('-50px');
    expect(dialog.style.transform).toBe('');

    // 버튼 위에서 누르면 끌지 않는다
    fireEvent.pointerDown(screen.getByRole('button', { name: '닫기' }), { button: 0, pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(header, { pointerId: 2, clientX: 300, clientY: 300 });
    expect(dialog.style.left).toBe('50px');

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: '삭제' }));
    expect(screen.getByRole('dialog').style.left).toBe('');
  });

  it('draggable이 아니면 끌어도 움직이지 않는다', () => {
    render(<Dialog open title="상세">내용</Dialog>);
    const dialog = screen.getByRole('dialog');
    const header = dialog.querySelector('.kb-Dialog-header') as HTMLElement;
    fireEvent.pointerDown(header, { button: 0, pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(header, { pointerId: 1, clientX: 150, clientY: 130 });
    expect(dialog.style.left).toBe('');
  });
});
