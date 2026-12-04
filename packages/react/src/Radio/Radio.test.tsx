import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Radio, RadioGroup } from '.';

const options = ['전체', '사용', '미사용'];

// jsdom에는 ResizeObserver가 없다(Radix가 폼 안에서 크기를 잰다).
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

describe('RadioGroup', () => {
  it('라벨을 누르면 선택되고 onChange가 값을 받는다', async () => {
    const onChange = vi.fn();
    render(<RadioGroup aria-label="사용 여부" options={options} onChange={onChange} />);
    await userEvent.click(screen.getByText('사용'));
    expect(screen.getByRole('radio', { name: '사용' })).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith('사용');
  });

  it('방향키로 선택을 옮긴다', async () => {
    const onChange = vi.fn();
    render(<RadioGroup aria-label="사용 여부" options={options} defaultValue="전체" onChange={onChange} />);
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '전체' })).toHaveFocus();
    // 키를 누르자마자 떼도(keyup이 포커스 이동보다 먼저 와도) 선택이 따라온다.
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(screen.getByRole('radio', { name: '사용' })).toHaveFocus());
    expect(screen.getByRole('radio', { name: '사용' })).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith('사용');
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(screen.getByRole('radio', { name: '전체' })).toBeChecked());
    // 가로 배치여도 ↑↓가 동작한다.
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(screen.getByRole('radio', { name: '사용' })).toBeChecked());
    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => expect(screen.getByRole('radio', { name: '전체' })).toBeChecked());
  });

  it('Tab은 묶음을 한 번에 지나간다', async () => {
    render(
      <>
        <RadioGroup aria-label="사용 여부" options={options} defaultValue="사용" />
        <button type="button">다음</button>
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '사용' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: '다음' })).toHaveFocus();
  });

  it('제어 값을 따르고 비활성 선택지는 고를 수 없다', async () => {
    render(<RadioGroup aria-label="구분" options={['A', { label: 'B', value: 'B', disabled: true }]} value="A" />);
    expect(screen.getByRole('radio', { name: 'A' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'B' })).toBeDisabled();
  });

  it('Radio를 직접 넣을 수 있다', () => {
    render(
      <RadioGroup aria-label="결재" defaultValue="y">
        <Radio value="y">승인</Radio>
        <Radio value="n">반려</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: '승인' })).toBeChecked();
  });

  it('FormField 라벨이 그룹 이름이 되고 필수·오류가 붙는다', () => {
    render(
      <FormField label="사용 여부" required error="선택하세요.">
        <RadioGroup options={options} />
      </FormField>,
    );
    const group = screen.getByRole('radiogroup', { name: '사용 여부' });
    expect(group).toHaveAttribute('aria-required', 'true');
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('선택하세요.');
  });

  it('폼 안에서 name으로 값이 전송된다', () => {
    const { container } = render(
      <form>
        <RadioGroup aria-label="구분" name="useYn" options={['Y', 'N']} defaultValue="N" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('useYn')).toBe('N');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <FormField label="사용 여부">
          <RadioGroup options={options} defaultValue="전체" />
        </FormField>
        <RadioGroup aria-label="구분" options={options} direction="vertical" disabled />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
