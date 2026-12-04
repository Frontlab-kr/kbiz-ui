import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { NumberInput } from './NumberInput';

describe('NumberInput', () => {
  it('입력하는 동안 천 단위 콤마를 넣고 숫자 값을 넘긴다', async () => {
    const onChange = vi.fn();
    render(<NumberInput aria-label="금액" onChange={onChange} />);
    const input = screen.getByRole('spinbutton', { name: '금액' });
    await userEvent.type(input, '1234567');
    expect(input).toHaveValue('1,234,567');
    expect(onChange).toHaveBeenLastCalledWith(1234567);
    expect(input).toHaveAttribute('aria-valuenow', '1234567');
  });

  it('중간에 입력해도 커서가 입력한 숫자 뒤에 있다', async () => {
    render(<NumberInput aria-label="금액" defaultValue={1234} />);
    const input = screen.getByRole<HTMLInputElement>('spinbutton');
    input.focus();
    input.setSelectionRange(1, 1); // "1|,234"
    await userEvent.keyboard('9');
    expect(input).toHaveValue('19,234');
    expect(input.selectionStart).toBe(2); // "19|,234"
  });

  it('붙여넣은 글자에서 숫자만 남긴다', async () => {
    render(<NumberInput aria-label="금액" />);
    const input = screen.getByRole('spinbutton');
    await userEvent.click(input);
    await userEvent.paste('₩1,500,000원');
    expect(input).toHaveValue('1,500,000');
  });

  it('precision: 소수 자릿수를 맞춘다', async () => {
    render(<NumberInput aria-label="환율" precision={2} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.type(input, '1350.5');
    expect(input).toHaveValue('1,350.5');
    await userEvent.tab();
    expect(input).toHaveValue('1,350.50');
    expect(input).toHaveAttribute('inputmode', 'decimal');
  });

  it('포커스를 잃으면 min·max 범위로 맞춘다', async () => {
    const onChange = vi.fn();
    render(<NumberInput aria-label="수량" min={1} max={100} onChange={onChange} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.type(input, '500');
    await userEvent.tab();
    expect(input).toHaveValue('100');
    expect(onChange).toHaveBeenLastCalledWith(100);
  });

  it('min이 0 이상이면 음수 기호를 받지 않는다', async () => {
    render(<NumberInput aria-label="수량" min={0} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.type(input, '-5');
    expect(input).toHaveValue('5');
  });

  it('위·아래 화살표로 step만큼, Shift를 누르면 10배 바꾼다', async () => {
    const onChange = vi.fn();
    render(<NumberInput aria-label="수량" defaultValue={10} step={5} max={100} onChange={onChange} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('15');
    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}');
    expect(input).toHaveValue('-35');
    await userEvent.keyboard('{Shift>}{ArrowUp}{ArrowUp}{ArrowUp}{/Shift}');
    expect(input).toHaveValue('100');
    expect(onChange).toHaveBeenLastCalledWith(100);
  });

  it('제어 컴포넌트: 바깥 값이 바뀌면 표시도 바뀐다', async () => {
    function Controlled() {
      const [v, setV] = useState<number | null>(1000);
      return (
        <>
          <NumberInput aria-label="금액" value={v} onChange={setV} />
          <button type="button" onClick={() => setV(2500000)}>
            채우기
          </button>
          <output>{String(v)}</output>
        </>
      );
    }
    render(<Controlled />);
    const input = screen.getByRole('spinbutton');
    expect(input).toHaveValue('1,000');
    await userEvent.click(screen.getByRole('button'));
    expect(input).toHaveValue('2,500,000');
    await userEvent.clear(input);
    expect(screen.getByRole('status')).toHaveTextContent('null');
  });

  it('name을 주면 콤마 없는 값이 폼으로 전송된다', () => {
    const { container } = render(
      <form>
        <NumberInput aria-label="금액" name="amount" defaultValue={1234567} />
      </form>,
    );
    const form = container.querySelector('form')!;
    expect(new FormData(form).get('amount')).toBe('1234567');
  });

  it('비우면 null', () => {
    const onChange = vi.fn();
    render(<NumberInput aria-label="금액" defaultValue={5} onChange={onChange} />);
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '' } });
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="공급가액" required>
        <NumberInput suffix="원" defaultValue={1500000} min={0} />
      </FormField>,
    );
    await expectNoA11yViolations(container);
  });

  describe('controls', () => {
    it('버튼으로 늘리고 줄이며, 범위 끝에서 막힌다', async () => {
      const onChange = vi.fn();
      render(<NumberInput aria-label="수량" controls defaultValue={9} max={10} min={0} onChange={onChange} />);
      const up = screen.getByRole('button', { name: '늘리기' });
      const down = screen.getByRole('button', { name: '줄이기' });
      expect(up).toHaveAttribute('tabindex', '-1');
      await userEvent.click(up);
      expect(onChange).toHaveBeenLastCalledWith(10);
      expect(screen.getByRole('spinbutton')).toHaveValue('10');
      expect(up).toBeDisabled();
      await userEvent.click(down);
      expect(onChange).toHaveBeenLastCalledWith(9);
    });

    it('읽기 전용이면 버튼도 막힌다', () => {
      render(<NumberInput aria-label="수량" controls readOnly defaultValue={1} />);
      expect(screen.getByRole('button', { name: '늘리기' })).toBeDisabled();
      expect(screen.getByRole('button', { name: '줄이기' })).toBeDisabled();
    });

    it('접근성 위반이 없다', async () => {
      const { container } = render(
        <FormField label="수량">
          <NumberInput controls suffix="개" />
        </FormField>,
      );
      await expectNoA11yViolations(container);
    });
  });
});
