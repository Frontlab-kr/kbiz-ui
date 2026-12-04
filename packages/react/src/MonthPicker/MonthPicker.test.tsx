import '../DatePicker/testPolyfills';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { MonthPicker } from './MonthPicker';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 4, 9, 0, 0)); // 2026-12
});
afterEach(() => vi.useRealTimers());

describe('MonthPicker', () => {
  it('숫자만 쳐도 구분자가 들어가고 Enter로 확정된다', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '정산월' });
    await userEvent.type(input, '202611');
    expect(input).toHaveValue('2026.11');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2026-11');
  });

  it('YYYY-MM 표시 형식, 한 자리 월은 포커스를 잃으면 맞춘다', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" format="YYYY-MM" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, '2026.3');
    await userEvent.tab();
    expect(input).toHaveValue('2026-03');
    expect(onChange).toHaveBeenCalledWith('2026-03');
  });

  it('잘못되거나 범위 밖이면 마지막 값으로 되돌린다', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" defaultValue="2026-05" max="2026-12" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, '202713');
    await userEvent.tab();
    expect(input).toHaveValue('2026.05');
    await userEvent.clear(input);
    await userEvent.type(input, '202701');
    await userEvent.tab();
    expect(input).toHaveValue('2026.05');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('비우면 null', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" defaultValue="2026-05" onChange={onChange} />);
    await userEvent.clear(screen.getByRole('textbox'));
    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('월 표를 열면 선택된 월에 포커스가 가고, 방향키·PageUp으로 고른다', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" defaultValue="2026-05" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '월 선택 열기' }));
    const dialog = await screen.findByRole('dialog', { name: '월 선택' });
    expect(within(dialog).getByText('2026년')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: '5월' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}'); // 6월
    await userEvent.keyboard('{ArrowDown}'); // 9월
    expect(within(dialog).getByRole('button', { name: '9월' })).toHaveFocus();
    await userEvent.keyboard('{PageUp}'); // 2025년 9월
    expect(within(dialog).getByText('2025년')).toBeInTheDocument();
    await userEvent.keyboard('{Home}'); // 7월
    expect(within(dialog).getByRole('button', { name: '7월' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2025-07');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('2025.07');
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('선택 없으면 이번 달에 포커스, 이번 달은 aria-current', async () => {
    render(<MonthPicker aria-label="정산월" />);
    await userEvent.click(screen.getByRole('button', { name: '월 선택 열기' }));
    const dialog = await screen.findByRole('dialog');
    const dec = within(dialog).getByRole('button', { name: '12월' });
    expect(dec).toHaveFocus();
    expect(dec).toHaveAttribute('aria-current', 'date');
  });

  it('고를 수 없는 월은 눌러도 선택되지 않는다', async () => {
    const onChange = vi.fn();
    render(<MonthPicker aria-label="정산월" defaultValue="2026-12" disabledMonth={(m) => m === '2026-11'} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '월 선택 열기' }));
    const nov = within(await screen.findByRole('dialog')).getByRole('button', { name: '11월' });
    expect(nov).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(nov);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Alt+↓로 연다', async () => {
    render(<MonthPicker aria-label="정산월" />);
    await userEvent.click(screen.getByRole('textbox'));
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
  });

  it('제어 컴포넌트와 name 전송', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>('2026-12');
      return (
        <form>
          <MonthPicker aria-label="정산월" name="ym" value={v} onChange={setV} />
          <button type="button" onClick={() => setV('2025-01')}>
            바꾸기
          </button>
        </form>
      );
    }
    const { container } = render(<Controlled />);
    await userEvent.click(screen.getByRole('button', { name: '바꾸기' }));
    expect(screen.getByRole('textbox')).toHaveValue('2025.01');
    expect(new FormData(container.querySelector('form')!).get('ym')).toBe('2025-01');
  });

  it('FormField와 연결되고 접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="정산월" required error="필수 입력입니다.">
        <MonthPicker defaultValue="2026-12" />
      </FormField>,
    );
    const input = screen.getByRole('textbox', { name: '정산월' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toHaveAccessibleDescription('필수 입력입니다.');
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '월 선택 열기' }));
    await expectNoA11yViolations(await screen.findByRole('dialog'));
  });
});
