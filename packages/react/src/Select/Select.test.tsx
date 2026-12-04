import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Select, type SelectOption } from './Select';

// jsdom에 없는 API (Radix Select가 쓴다)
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

const options: SelectOption[] = [
  { value: 'buy', label: '매입처' },
  { value: 'sell', label: '매출처' },
  { value: 'both', label: '매입·매출' },
  { value: 'stop', label: '거래 중지', disabled: true },
];

describe('Select', () => {
  it('키보드로 열고 골라 값을 넘긴다', async () => {
    const onChange = vi.fn();
    render(<Select aria-label="거래처 구분" options={options} onChange={onChange} />);
    const trigger = screen.getByRole('combobox', { name: '거래처 구분' });
    expect(trigger).toHaveTextContent('선택');
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('option', { name: '매출처' }));
    expect(onChange).toHaveBeenCalledWith('sell');
    expect(trigger).toHaveTextContent('매출처');
  });

  it('비활성 항목은 고를 수 없다', async () => {
    render(<Select aria-label="구분" options={options} />);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('option', { name: '거래 중지' })).toHaveAttribute('aria-disabled', 'true');
  });

  it('제어 컴포넌트와 지우기', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>('buy');
      return (
        <>
          <Select aria-label="구분" options={options} value={v} onChange={setV} allowClear />
          <output>{String(v)}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(screen.getByRole('combobox')).toHaveTextContent('매입처');
    await userEvent.click(screen.getByRole('button', { name: '선택 지우기' }));
    expect(screen.getByRole('status')).toHaveTextContent('null');
    expect(screen.getByRole('combobox')).toHaveTextContent('선택');
    expect(screen.queryByRole('button', { name: '선택 지우기' })).not.toBeInTheDocument();
  });

  it('FormField와 연결된다', () => {
    render(
      <FormField label="결제 조건" required error="필수 선택입니다.">
        <Select options={options} />
      </FormField>,
    );
    const trigger = screen.getByRole('combobox', { name: '결제 조건' });
    expect(trigger).toHaveAttribute('aria-required', 'true');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('필수 선택입니다.');
  });

  it('disabled면 열리지 않는다', () => {
    render(<Select aria-label="구분" options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('name을 주면 폼으로 값이 전송된다', () => {
    const { container } = render(
      <form>
        <Select aria-label="구분" name="type" options={options} defaultValue="both" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('type')).toBe('both');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="거래처 구분">
        <Select options={options} defaultValue="buy" allowClear />
      </FormField>,
    );
    await expectNoA11yViolations(container);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{Enter}');
    await expectNoA11yViolations(screen.getByRole('listbox'));
  });
});
