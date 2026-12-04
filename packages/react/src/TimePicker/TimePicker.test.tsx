import '../DatePicker/testPolyfills';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { TimePicker } from './TimePicker';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 4, 14, 37, 20));
});
afterEach(() => vi.useRealTimers());

describe('TimePicker', () => {
  it('숫자만 쳐도 콜론이 들어가고 Enter로 확정된다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="출근 시각" onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '출근 시각' });
    await userEvent.type(input, '0930');
    expect(input).toHaveValue('09:30');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('09:30');
  });

  it('잘못된 시각은 마지막 값으로 되돌린다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="출근 시각" defaultValue="09:00" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, '2575');
    await userEvent.tab();
    expect(input).toHaveValue('09:00');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('↑↓는 커서가 있는 부분을 바꾼다(분은 minuteStep 간격)', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="예약 시각" defaultValue="09:50" minuteStep={10} onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>('textbox');
    await userEvent.click(input);
    input.setSelectionRange(1, 1); // 시
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('10:50');
    input.setSelectionRange(4, 4); // 분
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('10:00');
    await userEvent.keyboard('{ArrowDown}');
    expect(input).toHaveValue('10:50');
    expect(onChange).toHaveBeenLastCalledWith('10:50');
  });

  it('오전·오후 표시. 값은 24시간이다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="시각" use12Hours defaultValue="14:30" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('오후 02:30');
    await userEvent.clear(input);
    await userEvent.type(input, '오전 9:05');
    await userEvent.tab();
    expect(input).toHaveValue('오전 09:05');
    expect(onChange).toHaveBeenCalledWith('09:05');
  });

  it('목록에서 시·분을 고르고 확인한다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="시각" defaultValue="09:00" minuteStep={15} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '시각 목록 열기' }));
    const dialog = await screen.findByRole('dialog', { name: '시각 선택' });
    const hours = within(dialog).getByRole('listbox', { name: '시' });
    expect(hours).toHaveFocus();
    expect(within(hours).getByRole('option', { name: '09' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}'); // 11시
    await userEvent.tab();
    const minutes = within(dialog).getByRole('listbox', { name: '분' });
    expect(minutes).toHaveFocus();
    expect(within(minutes).getAllByRole('option')).toHaveLength(4);
    await userEvent.click(within(minutes).getByRole('option', { name: '45' }));
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole('button', { name: '확인' }));
    expect(onChange).toHaveBeenCalledWith('11:45');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('11:45');
  });

  it('목록에서 Enter로 확정, Esc는 바꾸지 않고 닫는다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="시각" defaultValue="09:00" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
    await screen.findByRole('dialog');
    await userEvent.keyboard('{ArrowDown}{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
    expect(input).toHaveFocus();

    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
    await screen.findByRole('dialog');
    await userEvent.keyboard('{ArrowUp}{Enter}');
    expect(onChange).toHaveBeenCalledWith('08:00');
  });

  it('초 단위와 오전·오후 목록', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="시각" format="HH:mm:ss" use12Hours defaultValue="13:05:10" onChange={onChange} />);
    expect(screen.getByRole('textbox')).toHaveValue('오후 01:05:10');
    await userEvent.click(screen.getByRole('button', { name: '시각 목록 열기' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getAllByRole('listbox').map((l) => l.getAttribute('aria-label'))).toEqual(['오전/오후', '시', '분', '초']);
    await userEvent.click(within(dialog).getByRole('option', { name: '오전' }));
    await userEvent.click(within(dialog).getByRole('button', { name: '확인' }));
    expect(onChange).toHaveBeenCalledWith('01:05:10');
  });

  it('고를 수 없는 시각은 확정되지 않는다', async () => {
    const onChange = vi.fn();
    render(<TimePicker aria-label="시각" defaultValue="09:00" disabledTime={(t) => t.hour < 9 || t.hour >= 18} onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.type(input, '0700');
    await userEvent.tab();
    expect(input).toHaveValue('09:00');
    await userEvent.click(screen.getByRole('button', { name: '시각 목록 열기' }));
    const dialog = await screen.findByRole('dialog');
    await userEvent.keyboard('{ArrowUp}'); // 8시
    expect(within(dialog).getByRole('button', { name: '확인' })).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('FormField와 연결되고 접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="출근 시각" required>
        <TimePicker defaultValue="09:00" format="HH:mm:ss" />
      </FormField>,
    );
    expect(screen.getByRole('textbox', { name: '출근 시각' })).toHaveAttribute('aria-required', 'true');
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '시각 목록 열기' }));
    await expectNoA11yViolations(await screen.findByRole('dialog'));
  });
});
