import './testPolyfills';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { DateRangePicker } from './DateRangePicker';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 4, 9, 0, 0));
});
afterEach(() => vi.useRealTimers());

describe('DateRangePicker', () => {
  it('빠른 선택: 오늘·1주·1개월·3개월', async () => {
    const onChange = vi.fn();
    render(<DateRangePicker aria-label="조회기간" onChange={onChange} />);
    const group = screen.getByRole('group', { name: '기간 빠른 선택' });
    expect(group).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '오늘' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-12-04', '2026-12-04']);
    expect(screen.getByRole('button', { name: '오늘' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: '1주' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-11-27', '2026-12-04']);
    await userEvent.click(screen.getByRole('button', { name: '1개월' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-11-04', '2026-12-04']);
    await userEvent.click(screen.getByRole('button', { name: '3개월' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-09-04', '2026-12-04']);
    expect(screen.getByRole('textbox', { name: '조회기간 시작일' })).toHaveValue('2026.09.04');
    expect(screen.getByRole('textbox', { name: '조회기간 종료일' })).toHaveValue('2026.12.04');
  });

  it('직접 입력하고, 순서가 거꾸로면 바꾼다', async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} presets={false} />);
    await userEvent.type(screen.getByRole('textbox', { name: '시작일' }), '20261231');
    await userEvent.type(screen.getByRole('textbox', { name: '종료일' }), '20261201');
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(['2026-12-01', '2026-12-31']);
    expect(screen.getByRole('textbox', { name: '시작일' })).toHaveValue('2026.12.01');
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
  });

  it('달력에서 두 번 눌러 기간을 고른다', async () => {
    const onChange = vi.fn();
    render(<DateRangePicker aria-label="조회기간" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    await screen.findByRole('dialog', { name: '시작일 선택' });
    await userEvent.click(screen.getByRole('button', { name: '10일 2026년 12월 목요일' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: '종료일 선택' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '3일 2026년 12월 목요일' }));
    expect(onChange).toHaveBeenCalledWith(['2026-12-03', '2026-12-10']);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('빠른 선택도 min·max 안으로 맞춘다', async () => {
    const onChange = vi.fn();
    render(<DateRangePicker aria-label="기간" min="2026-11-15" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '3개월' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-11-15', '2026-12-04']);
  });

  it('사용자 정의 빠른 선택', async () => {
    const onChange = vi.fn();
    render(
      <DateRangePicker
        aria-label="기간"
        onChange={onChange}
        presets={[{ label: '이번 달', range: () => ['2026-12-01', '2026-12-31'] }]}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: '이번 달' }));
    expect(onChange).toHaveBeenLastCalledWith(['2026-12-01', '2026-12-31']);
  });

  it('FormField 라벨이 입력 이름에 함께 들어간다', () => {
    render(
      <FormField label="등록일" required>
        <DateRangePicker />
      </FormField>,
    );
    expect(screen.getByRole('textbox', { name: '등록일 시작일' })).toHaveAttribute('aria-required', 'true');
    expect(screen.getByRole('textbox', { name: '등록일 종료일' })).toBeInTheDocument();
  });

  it('name으로 두 값을 전송한다', () => {
    const { container } = render(
      <form>
        <DateRangePicker aria-label="기간" name={['from', 'to']} defaultValue={['2026-12-01', '2026-12-04']} />
      </form>,
    );
    const data = new FormData(container.querySelector('form')!);
    expect(data.get('from')).toBe('2026-12-01');
    expect(data.get('to')).toBe('2026-12-04');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="조회기간">
        <DateRangePicker defaultValue={['2026-12-01', '2026-12-04']} />
      </FormField>,
    );
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: '달력 열기' }));
    await expectNoA11yViolations(await screen.findByRole('dialog'));
  });
});
