import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Popconfirm } from './Popconfirm';

beforeAll(() => {
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('Popconfirm', () => {
  it('열면 alertdialog로 문구를 읽고 확인 버튼에 포커스가 간다', async () => {
    const onConfirm = vi.fn();
    render(
      <Popconfirm title="초기화할까요?" description="입력한 조회조건이 지워집니다." onConfirm={onConfirm}>
        <Button>초기화</Button>
      </Popconfirm>,
    );
    await userEvent.click(screen.getByRole('button', { name: '초기화' }));
    const dialog = screen.getByRole('alertdialog', { name: '초기화할까요?' });
    expect(dialog).toHaveAccessibleDescription('입력한 조회조건이 지워집니다.');
    await waitFor(() => expect(screen.getByRole('button', { name: '확인' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  });

  it('위험 동작이면 취소에 포커스를 두고, 취소하면 onCancel 후 트리거로 돌아온다', async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <Popconfirm title="삭제할까요?" okType="danger" okText="삭제" onConfirm={onConfirm} onCancel={onCancel}>
        <Button danger>행 삭제</Button>
      </Popconfirm>,
    );
    const trigger = screen.getByRole('button', { name: '행 삭제' });
    await userEvent.click(trigger);
    await waitFor(() => expect(screen.getByRole('button', { name: '취소' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('onConfirm이 Promise면 처리 중을 표시하고, 실패하면 열어 둔다', async () => {
    let reject!: (e: unknown) => void;
    let resolve!: () => void;
    const onConfirm = vi
      .fn()
      .mockImplementationOnce(() => new Promise<void>((_, r) => (reject = r)))
      .mockImplementationOnce(() => new Promise<void>((r) => (resolve = r)));
    render(
      <Popconfirm title="저장할까요?" onConfirm={onConfirm}>
        <Button>저장</Button>
      </Popconfirm>,
    );
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    const ok = screen.getByRole('button', { name: '확인' });
    await userEvent.click(ok);
    expect(ok).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: '취소' })).toBeDisabled();
    reject(new Error('fail'));
    await waitFor(() => expect(ok).not.toHaveAttribute('aria-busy'));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();

    await userEvent.click(ok);
    resolve();
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  });

  it('disabled면 열리지 않는다', async () => {
    render(
      <Popconfirm title="삭제할까요?" disabled>
        <Button>삭제</Button>
      </Popconfirm>,
    );
    await userEvent.click(screen.getByRole('button', { name: '삭제' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다 (열린 상태 포함)', async () => {
    const { container } = render(
      <Popconfirm title="삭제할까요?" description="되돌릴 수 없습니다." okType="danger">
        <Button>삭제</Button>
      </Popconfirm>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '삭제' }));
    await expectNoA11yViolations(screen.getByRole('alertdialog'));
  });
});
