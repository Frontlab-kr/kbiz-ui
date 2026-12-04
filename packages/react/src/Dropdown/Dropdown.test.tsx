import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Dropdown, DropdownButton, type DropdownMenuItem } from './Dropdown';

beforeAll(() => {
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.hasPointerCapture ??= () => false;
  proto.setPointerCapture ??= () => {};
  proto.releasePointerCapture ??= () => {};
  proto.scrollIntoView ??= () => {};
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

const items: DropdownMenuItem[] = [
  { key: 'download', label: '엑셀 다운로드' },
  { key: 'upload', label: '엑셀 업로드' },
  { key: 'template', label: '양식 받기', disabled: true },
  { type: 'divider' },
  { key: 'delete', label: '전체 삭제', danger: true },
];

describe('Dropdown', () => {
  it('트리거를 누르면 메뉴가 열리고, 항목을 고르면 onClick과 함께 닫힌다', async () => {
    const onClick = vi.fn();
    render(
      <Dropdown menu={{ items, onClick }}>
        <Button>엑셀</Button>
      </Dropdown>,
    );
    const trigger = screen.getByRole('button', { name: '엑셀' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    await userEvent.click(trigger);
    const menu = screen.getByRole('menu');
    expect(screen.getAllByRole('menuitem')).toHaveLength(4);
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: '양식 받기' })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(screen.getByRole('menuitem', { name: '엑셀 업로드' }));
    expect(onClick).toHaveBeenCalledWith({ key: 'upload' });
    await waitFor(() => expect(menu).not.toBeInTheDocument());
  });

  it('키보드로 열고 ↓·Enter로 고르며, 닫히면 트리거로 포커스가 돌아온다', async () => {
    const onClick = vi.fn();
    render(
      <Dropdown menu={{ items, onClick }}>
        <Button>엑셀</Button>
      </Dropdown>,
    );
    const trigger = screen.getByRole('button', { name: '엑셀' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: '엑셀 다운로드' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '엑셀 업로드' })).toHaveFocus();
    // 비활성 항목은 건너뛴다
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '전체 삭제' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledWith({ key: 'delete' });
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('Esc로 닫는다', async () => {
    render(
      <Dropdown menu={{ items }}>
        <Button>엑셀</Button>
      </Dropdown>,
    );
    await userEvent.click(screen.getByRole('button', { name: '엑셀' }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('disabled면 열리지 않는다', async () => {
    render(
      <Dropdown menu={{ items }} disabled>
        <Button>엑셀</Button>
      </Dropdown>,
    );
    await userEvent.click(screen.getByRole('button', { name: '엑셀' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다 (열린 상태 포함)', async () => {
    const { container } = render(
      <Dropdown menu={{ items }}>
        <Button>엑셀</Button>
      </Dropdown>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '엑셀' }));
    await expectNoA11yViolations(screen.getByRole('menu'));
  });
});

describe('DropdownButton', () => {
  it('주 동작과 메뉴 버튼이 나뉘고, 메뉴 버튼에 이름이 있다', async () => {
    const onClick = vi.fn();
    const onMenu = vi.fn();
    const { container } = render(
      <DropdownButton onClick={onClick} menu={{ items, onClick: onMenu }}>
        저장
      </DropdownButton>,
    );
    expect(screen.getByRole('group')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '저장 메뉴 더 보기' }));
    await userEvent.click(screen.getByRole('menuitem', { name: '엑셀 다운로드' }));
    expect(onMenu).toHaveBeenCalledWith({ key: 'download' });
    await expectNoA11yViolations(container);
  });

  it('disabled면 두 버튼 모두 막힌다', () => {
    render(
      <DropdownButton menu={{ items }} disabled>
        저장
      </DropdownButton>,
    );
    for (const b of screen.getAllByRole('button')) expect(b).toBeDisabled();
  });
});
