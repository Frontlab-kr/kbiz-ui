import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Input } from './Input';

describe('Input', () => {
  it('ref는 input 요소를 가리키고 className은 바깥 상자에 붙는다', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="검색어" className="custom" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.parentElement).toHaveClass('custom');
  });

  it('입력하면 onChange가 호출된다', async () => {
    const onChange = vi.fn();
    render(<Input aria-label="검색어" onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox'), '삼성');
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('textbox')).toHaveValue('삼성');
  });

  it('앞뒤에 단위를 붙일 수 있다', () => {
    render(<Input aria-label="할인율" prefix="약" suffix="%" />);
    expect(screen.getByText('약')).toBeInTheDocument();
    expect(screen.getByText('%')).toBeInTheDocument();
  });

  it('allowClear: 비제어 입력을 지우고 포커스를 돌려준다', async () => {
    const onChange = vi.fn();
    render(<Input aria-label="검색어" allowClear defaultValue="삼성" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.click(screen.getByRole('button', { name: '입력 지우기' }));
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ target: input }));
    expect(screen.queryByRole('button', { name: '입력 지우기' })).not.toBeInTheDocument();
  });

  it('allowClear: 제어 입력도 onChange로 빈 값을 받는다', async () => {
    function Controlled() {
      const [v, setV] = useState('LG');
      return <Input aria-label="검색어" allowClear value={v} onChange={(e) => setV(e.target.value)} />;
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('button', { name: '입력 지우기' }));
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('비활성·읽기 전용이면 지우기 버튼이 없다', () => {
    render(
      <>
        <Input aria-label="a" allowClear defaultValue="x" disabled />
        <Input aria-label="b" allowClear defaultValue="x" readOnly />
      </>,
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('status="error"면 aria-invalid가 붙는다', () => {
    render(<Input aria-label="코드" status="error" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Input aria-label="검색어" allowClear defaultValue="삼성" />
        <Input aria-label="금액" suffix="원" status="warning" />
        <Input aria-label="코드" disabled />
      </>,
    );
    await expectNoA11yViolations(container);
  });

  it('showCount는 글자 수를 보여 주고 최대 글자 수를 설명으로 연결한다', async () => {
    render(<Input aria-label="거래처명" showCount maxLength={10} defaultValue="한빛" />);
    const input = screen.getByRole('textbox');
    expect(screen.getByText('2 / 10')).toHaveAttribute('aria-hidden', 'true');
    expect(input).toHaveAccessibleDescription('최대 10자');
    await userEvent.type(input, '상사');
    expect(screen.getByText('4 / 10')).toBeInTheDocument();
  });

  it('showCount 접근성 위반이 없다', async () => {
    const { container } = render(<Input aria-label="거래처명" showCount maxLength={10} />);
    await expectNoA11yViolations(container);
  });
});
