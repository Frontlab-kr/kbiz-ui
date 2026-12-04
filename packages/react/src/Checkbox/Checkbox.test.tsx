import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Checkbox, CheckboxGroup } from '.';

// jsdom에는 ResizeObserver가 없다(Radix가 폼 안에서 크기를 잰다).
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

describe('Checkbox', () => {
  it('라벨을 누르면 선택되고 onChange가 선택 여부를 받는다', async () => {
    const onChange = vi.fn();
    render(<Checkbox onChange={onChange}>사용</Checkbox>);
    const box = screen.getByRole('checkbox', { name: '사용' });
    await userEvent.click(screen.getByText('사용'));
    expect(box).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('Space로 바꾼다', async () => {
    render(<Checkbox defaultChecked>사용</Checkbox>);
    const box = screen.getByRole('checkbox');
    box.focus();
    await userEvent.keyboard(' ');
    expect(box).not.toBeChecked();
  });

  it('제어 컴포넌트', async () => {
    function Controlled() {
      const [on, setOn] = useState(false);
      return (
        <>
          <Checkbox checked={on} onChange={setOn}>
            동의
          </Checkbox>
          <output>{String(on)}</output>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('status')).toHaveTextContent('true');
  });

  it('indeterminate는 aria-checked="mixed"', () => {
    render(<Checkbox indeterminate aria-label="전체 선택" />);
    expect(screen.getByRole('checkbox', { name: '전체 선택' })).toHaveAttribute('aria-checked', 'mixed');
  });

  it('비활성이면 바뀌지 않는다', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox disabled onChange={onChange}>
        사용
      </Checkbox>,
    );
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('폼 안에서 name과 value가 전송된다', async () => {
    const { container } = render(
      <form>
        <Checkbox name="agree" value="Y" defaultChecked>
          동의
        </Checkbox>
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('agree')).toBe('Y');
  });

  it('FormField 라벨·오류가 연결된다', () => {
    render(
      <FormField label="약관 동의" required error="동의가 필요합니다.">
        <Checkbox />
      </FormField>,
    );
    const box = screen.getByRole('checkbox', { name: '약관 동의' });
    expect(box).toHaveAttribute('aria-required', 'true');
    expect(box).toHaveAttribute('aria-invalid', 'true');
    expect(box).toHaveAccessibleDescription('동의가 필요합니다.');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Checkbox>사용</Checkbox>
        <Checkbox defaultChecked>신규</Checkbox>
        <Checkbox indeterminate aria-label="전체 선택" />
        <Checkbox disabled defaultChecked>
          비활성
        </Checkbox>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('CheckboxGroup', () => {
  const options = ['매출처', '매입처', { label: '기타', value: 'etc', disabled: true }];

  it('선택지 순서대로 값을 넘긴다', async () => {
    const onChange = vi.fn();
    render(<CheckboxGroup aria-label="거래 구분" options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: '매입처' }));
    await userEvent.click(screen.getByRole('checkbox', { name: '매출처' }));
    expect(onChange).toHaveBeenLastCalledWith(['매출처', '매입처']);
    expect(screen.getByRole('checkbox', { name: '기타' })).toBeDisabled();
  });

  it('제어 값을 따른다', () => {
    render(<CheckboxGroup aria-label="거래 구분" options={options} value={['매입처']} />);
    expect(screen.getByRole('checkbox', { name: '매입처' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: '매출처' })).not.toBeChecked();
  });

  it('FormField 라벨이 그룹 이름이 된다', () => {
    render(
      <FormField label="거래 구분" help="복수 선택">
        <CheckboxGroup options={options} />
      </FormField>,
    );
    const group = screen.getByRole('group', { name: '거래 구분' });
    expect(group).toHaveAccessibleDescription('복수 선택');
    // 안쪽 체크박스는 도움말을 중복으로 갖지 않는다
    expect(screen.getByRole('checkbox', { name: '매출처' })).not.toHaveAttribute('aria-describedby');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="거래 구분">
        <CheckboxGroup options={options} defaultValue={['매출처']} direction="vertical" />
      </FormField>,
    );
    await expectNoA11yViolations(container);
  });

  it('전체 선택: 일부 선택이면 mixed, 누르면 비활성이 아닌 것을 모두 고르고 다시 누르면 푼다', async () => {
    const onChange = vi.fn();
    render(
      <CheckboxGroup
        aria-label="거래 유형"
        checkAll
        options={['매입', '매출', { label: '위탁', value: '위탁', disabled: true }]}
        defaultValue={['매입']}
        onChange={onChange}
      />,
    );
    const all = screen.getByRole('checkbox', { name: '전체' });
    expect(all).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(all);
    expect(onChange).toHaveBeenLastCalledWith(['매입', '매출']);
    // 비활성 '위탁'은 고르지 않았으므로 여전히 일부 선택
    expect(all).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(all);
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(all).toHaveAttribute('aria-checked', 'false');
  });

  it('전체 선택: 모두 고르면 체크되고 라벨을 바꿀 수 있다', async () => {
    const { container } = render(
      <FormField label="결제 수단">
        <CheckboxGroup checkAll="모두" options={['현금', '카드']} defaultValue={['현금', '카드']} />
      </FormField>,
    );
    expect(screen.getByRole('checkbox', { name: '모두' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(screen.getByRole('checkbox', { name: '카드' }));
    expect(screen.getByRole('checkbox', { name: '모두' })).toHaveAttribute('aria-checked', 'mixed');
    await expectNoA11yViolations(container);
  });
});

