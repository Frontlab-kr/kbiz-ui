import './testPolyfills';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { DatePicker } from './DatePicker';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 4, 9, 0, 0)); // 2026-12-04 금요일
});
afterEach(() => vi.useRealTimers());

describe('DatePicker', () => {
  it('숫자만 쳐도 구분자가 들어가고 Enter로 확정된다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '등록일' });
    await userEvent.type(input, '20261204');
    expect(input).toHaveValue('2026.12.04');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2026-12-04');
  });

  it('YYYY-MM-DD 표시 형식', async () => {
    render(<DatePicker aria-label="등록일" format="YYYY-MM-DD" defaultValue="2026-01-05" />);
    expect(screen.getByRole('textbox')).toHaveValue('2026-01-05');
  });

  it('한 자리 월·일도 포커스를 잃으면 맞춘다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, '2026.1.5');
    await userEvent.tab();
    expect(input).toHaveValue('2026.01.05');
    expect(onChange).toHaveBeenCalledWith('2026-01-05');
  });

  it('잘못된 날짜는 마지막 값으로 되돌리고 onChange를 부르지 않는다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" defaultValue="2026-12-01" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, '20260230');
    await userEvent.tab();
    expect(input).toHaveValue('2026.12.01');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('범위 밖 날짜도 되돌린다', async () => {
    render(<DatePicker aria-label="등록일" min="2026-12-01" max="2026-12-31" />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, '20261115');
    await userEvent.tab();
    expect(input).toHaveValue('');
  });

  it('비우면 null', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" defaultValue="2026-12-01" onChange={onChange} />);
    await userEvent.clear(screen.getByRole('textbox'));
    await userEvent.tab();
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('달력을 열면 선택된 날짜에 포커스가 가고, 키보드로 고른다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" defaultValue="2026-12-04" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    const dialog = await screen.findByRole('dialog', { name: '날짜 선택' });
    expect(within(dialog).getByText('2026년 12월')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: '4일 2026년 12월 금요일' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}'); // 5일
    await userEvent.keyboard('{ArrowDown}'); // 12일
    expect(within(dialog).getByRole('button', { name: '12일 2026년 12월 토요일' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2026-12-12');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('2026.12.12');
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('공휴일은 이름을 함께 읽어 주고 고를 수 있다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" defaultValue="2026-12-04" holidays={{ '2026-12-25': '성탄절' }} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    const dialog = await screen.findByRole('dialog');
    const day = within(dialog).getByRole('button', { name: '25일 2026년 12월 금요일 성탄절' });
    expect(day).toHaveAttribute('title', '성탄절');
    await userEvent.click(day);
    expect(onChange).toHaveBeenCalledWith('2026-12-25');
  });

  it('PageUp/PageDown·Shift·Home/End로 이동한다', async () => {
    render(<DatePicker aria-label="등록일" defaultValue="2026-12-04" />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    const dialog = await screen.findByRole('dialog');
    await userEvent.keyboard('{PageUp}');
    expect(within(dialog).getByText('2026년 11월')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: /^4일 2026년 11월/ })).toHaveFocus();
    await userEvent.keyboard('{Shift>}{PageDown}{/Shift}');
    expect(within(dialog).getByText('2027년 11월')).toBeInTheDocument();
    await userEvent.keyboard('{Home}');
    expect(document.activeElement).toHaveAccessibleName(/일요일$/);
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toHaveAccessibleName(/토요일$/);
  });

  it('Esc로 닫으면 입력에 포커스가 돌아온다', async () => {
    render(<DatePicker aria-label="등록일" />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    await screen.findByRole('dialog');
    expect(screen.getByRole('button', { name: '4일 2026년 12월 금요일' })).toHaveFocus();
    expect(screen.getByRole('button', { name: '4일 2026년 12월 금요일' })).toHaveAttribute('aria-current', 'date');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('Alt+↓로 달력을 연다', async () => {
    render(<DatePicker aria-label="등록일" />);
    await userEvent.click(screen.getByRole('textbox'));
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
  });

  it('고를 수 없는 날짜는 눌러도 선택되지 않는다', async () => {
    const onChange = vi.fn();
    render(<DatePicker aria-label="등록일" min="2026-12-03" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    const day = await screen.findByRole('button', { name: '2일 2026년 12월 수요일' });
    expect(day).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(day);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('제어 컴포넌트', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>('2026-12-01');
      return (
        <>
          <DatePicker aria-label="등록일" value={v} onChange={setV} />
          <button type="button" onClick={() => setV('2026-01-31')}>
            바꾸기
          </button>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('button', { name: '바꾸기' }));
    expect(screen.getByRole('textbox')).toHaveValue('2026.01.31');
  });

  it('name을 주면 YYYY-MM-DD 값이 전송된다', () => {
    const { container } = render(
      <form>
        <DatePicker aria-label="등록일" name="regDate" defaultValue="2026-12-04" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('regDate')).toBe('2026-12-04');
  });

  it('FormField와 연결된다', () => {
    render(
      <FormField label="등록일" required error="필수 입력입니다.">
        <DatePicker />
      </FormField>,
    );
    const input = screen.getByRole('textbox', { name: '등록일' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('필수 입력입니다.');
  });

  it('비활성·읽기 전용이면 달력 버튼도 막힌다', () => {
    render(
      <>
        <DatePicker aria-label="a" disabled />
        <DatePicker aria-label="b" readOnly />
      </>,
    );
    for (const b of screen.getAllByRole('button', { name: '달력 열기' })) expect(b).toBeDisabled();
  });

  it('접근성 위반이 없다 (입력·달력)', async () => {
    const { container } = render(
      <FormField label="등록일">
        <DatePicker defaultValue="2026-12-04" min="2026-12-02" />
      </FormField>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    await expectNoA11yViolations(await screen.findByRole('dialog'));
  });
});
