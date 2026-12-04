import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Tooltip } from './Tooltip';

// jsdom에 없는 API (Radix 위치 계산용)
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

describe('Tooltip', () => {
  it('키보드 포커스로 뜨고 트리거 설명으로 연결되며 Esc로 닫힌다', async () => {
    render(
      <Tooltip title="엑셀로 내려받기">
        <button type="button">엑셀</button>
      </Tooltip>,
    );
    const user = userEvent.setup();
    await user.tab();
    const tip = await screen.findByRole('tooltip');
    expect(tip).toHaveTextContent('엑셀로 내려받기');
    expect(screen.getByRole('button', { name: '엑셀' })).toHaveAccessibleDescription('엑셀로 내려받기');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('마우스를 올리면 뜬다', async () => {
    render(
      <Tooltip title="새로 고침" mouseEnterDelay={0}>
        <button type="button">↻</button>
      </Tooltip>,
    );
    await userEvent.hover(screen.getByRole('button'));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('새로 고침');
  });

  it('title이 비면 트리거만 그린다', () => {
    render(
      <Tooltip title="">
        <button type="button">저장</button>
      </Tooltip>,
    );
    expect(screen.getByRole('button')).not.toHaveAttribute('data-state');
  });

  it('접근성 위반이 없다', async () => {
    render(
      <Tooltip title="도움말" open>
        <button type="button">?</button>
      </Tooltip>,
    );
    const tip = await screen.findByRole('tooltip');
    // 말풍선은 body 끝에 포털로 붙는다. 랜드마크 규칙(region)은 페이지 단위라 말풍선 상자만 검사한다.
    await expectNoA11yViolations(tip.closest('[data-radix-popper-content-wrapper]')!);
  });

  it('비활성 버튼도 마우스를 올리면 이유를 보여 준다', async () => {
    render(
      <Tooltip title="권한이 없습니다" mouseEnterDelay={0}>
        <button type="button" disabled>
          삭제
        </button>
      </Tooltip>,
    );
    const button = screen.getByRole('button', { name: '삭제' });
    expect(button.parentElement?.tagName).toBe('SPAN');
    await userEvent.hover(button.parentElement!);
    expect(await screen.findByRole('tooltip')).toHaveTextContent('권한이 없습니다');
  });

  it('disabled면 말풍선 없이 트리거만 그린다', () => {
    render(
      <Tooltip title="도움말" disabled>
        <button type="button">?</button>
      </Tooltip>,
    );
    expect(screen.getByRole('button')).not.toHaveAttribute('data-state');
  });

  it('arrow={false}면 꼬리를 그리지 않는다', async () => {
    render(
      <Tooltip title="도움말" open arrow={false}>
        <button type="button">?</button>
      </Tooltip>,
    );
    const tip = await screen.findByRole('tooltip');
    expect(tip.closest('[data-radix-popper-content-wrapper]')!.querySelector('svg')).toBeNull();
  });
});
