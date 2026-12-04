import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Combobox } from '../Combobox';
import { Drawer, type DrawerProps } from './Drawer';

beforeAll(() => {
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.scrollIntoView ??= () => {};
});

function Demo(props: Partial<DrawerProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        상세
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} title="거래처 상세" {...props}>
        {props.children ?? <p>(주)한빛상사</p>}
      </Drawer>
    </>
  );
}

describe('Drawer', () => {
  it('열면 제목을 이름으로 가진 대화상자가 뜨고 포커스가 안으로 들어간다', async () => {
    render(<Demo placement="left" />);
    await userEvent.click(screen.getByRole('button', { name: '상세' }));
    const dialog = screen.getByRole('dialog', { name: '거래처 상세' });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(dialog.className).toContain('kb-Drawer-left');
  });

  it('Esc·X 버튼으로 닫히고 포커스가 연 버튼으로 돌아간다', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    const trigger = screen.getByRole('button', { name: '상세' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: '닫기' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('footer·extra를 그리고, footer가 없으면 하단 영역이 없다', async () => {
    const onSave = vi.fn();
    const { rerender } = render(
      <Drawer open title="거래처 상세" extra={<Button size="small">인쇄</Button>} footer={<Button onClick={onSave}>저장</Button>}>
        내용
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    expect(onSave).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '인쇄' })).toBeInTheDocument();
    rerender(
      <Drawer open title="거래처 상세">
        내용
      </Drawer>,
    );
    expect(document.querySelector('.kb-Dialog-footer')).toBeNull();
  });

  it('maskClosable={false}면 바깥을 눌러도 닫히지 않는다', async () => {
    const onClose = vi.fn();
    render(
      <Drawer open title="거래처 상세" onClose={onClose} maskClosable={false}>
        내용
      </Drawer>,
    );
    await userEvent.click(document.querySelector('.kb-Dialog-overlay')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('안에 둔 Combobox 목록은 패널 안에 그린다(모달이 클릭을 막지 않게)', async () => {
    const onClose = vi.fn();
    const onChange = vi.fn();
    render(
      <Drawer open title="거래처 상세" onClose={onClose}>
        <Combobox aria-label="담당자" options={[{ value: 'E1', label: '김민준' }]} onChange={onChange} />
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('combobox', { name: '담당자' }));
    expect(screen.getByRole('dialog')).toContainElement(screen.getByRole('listbox'));
    await userEvent.click(screen.getByRole('option', { name: /김민준/ }));
    expect(onChange).toHaveBeenCalledWith('E1');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    render(
      <Drawer open title="거래처 상세" description="선택한 거래처 정보" footer={<Button>저장</Button>}>
        내용
      </Drawer>,
    );
    await expectNoA11yViolations(screen.getByRole('dialog'));
  });
});
