import '../DatePicker/testPolyfills';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Slider } from './Slider';

describe('Slider', () => {
  it('손잡이는 slider 역할이고 이름·최솟값·최댓값·현재 값을 가진다', () => {
    render(<Slider aria-label="음량" min={0} max={50} defaultValue={20} />);
    const s = screen.getByRole('slider', { name: '음량' });
    expect(s).toHaveAttribute('aria-valuemin', '0');
    expect(s).toHaveAttribute('aria-valuemax', '50');
    expect(s).toHaveAttribute('aria-valuenow', '20');
  });

  it('방향키·Home·End로 값을 바꾸고 onChange·onChangeComplete를 부른다', async () => {
    const onChange = vi.fn();
    const onChangeComplete = vi.fn();
    render(<Slider aria-label="할인율" step={5} defaultValue={10} onChange={onChange} onChangeComplete={onChangeComplete} />);
    const s = screen.getByRole('slider');
    s.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith(15);
    expect(onChangeComplete).toHaveBeenLastCalledWith(15);
    expect(s).toHaveAttribute('aria-valuenow', '15');
    await userEvent.keyboard('{End}');
    expect(onChange).toHaveBeenLastCalledWith(100);
    await userEvent.keyboard('{Home}');
    expect(s).toHaveAttribute('aria-valuenow', '0');
  });

  it('제어형 value', async () => {
    function Controlled() {
      const [v, setV] = useState(30);
      return (
        <>
          <Slider aria-label="진척률" value={v} onChange={setV} />
          <output>{v}</output>
        </>
      );
    }
    render(<Controlled />);
    screen.getByRole('slider').focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(screen.getByRole('status')).toHaveTextContent('32');
  });

  it('range면 손잡이 두 개에 "최소"·"최대" 이름이 붙고 [a, b]를 돌려준다', async () => {
    const onChange = vi.fn();
    render(<Slider range aria-label="가격" defaultValue={[20, 60]} onChange={onChange} />);
    const lo = screen.getByRole('slider', { name: '가격 최소' });
    const hi = screen.getByRole('slider', { name: '가격 최대' });
    expect(lo).toHaveAttribute('aria-valuenow', '20');
    expect(hi).toHaveAttribute('aria-valuenow', '60');
    hi.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith([20, 61]);
  });

  it('aria-labelledby면 보이는 라벨 뒤에 최소·최대가 붙는다', () => {
    render(
      <>
        <span id="lbl">가격 범위</span>
        <Slider range aria-labelledby="lbl" />
      </>,
    );
    expect(screen.getByRole('slider', { name: '가격 범위 최소' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: '가격 범위 최대' })).toBeInTheDocument();
  });

  it('tooltip.formatter는 말풍선과 aria-valuetext에 쓰인다', () => {
    render(<Slider aria-label="예산" defaultValue={30} tooltip={{ formatter: (v) => `${v}만원`, open: true }} />);
    const s = screen.getByRole('slider');
    expect(s).toHaveAttribute('aria-valuetext', '30만원');
    expect(s).toHaveTextContent('30만원');
  });

  it('tooltip={false}면 말풍선이 없다', () => {
    render(<Slider aria-label="값" defaultValue={30} tooltip={false} />);
    expect(screen.getByRole('slider')).toHaveTextContent('');
  });

  it('marks 라벨을 보여 준다', () => {
    render(<Slider aria-label="등급" marks={{ 0: '0%', 50: '50%', 100: '100%' }} />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('disabled면 키보드로 바뀌지 않는다', async () => {
    const onChange = vi.fn();
    render(<Slider aria-label="값" disabled defaultValue={10} onChange={onChange} />);
    const s = screen.getByRole('slider');
    expect(s).toHaveAttribute('aria-disabled', 'true');
    s.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Slider aria-label="음량" defaultValue={40} marks={{ 0: '0', 100: '100' }} />
        <Slider range aria-label="가격" defaultValue={[10, 50]} tooltip={{ formatter: (v) => `${v}만원` }} />
        <Slider aria-label="비활성" disabled />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
