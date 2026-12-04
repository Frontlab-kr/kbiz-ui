import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Gauge } from './Gauge';

describe('Gauge', () => {
  it('meter로 값과 범위를 알린다', () => {
    render(<Gauge aria-label="매출 목표 달성률" value={72} label="목표 대비" />);
    const meter = screen.getByRole('meter', { name: '매출 목표 달성률' });
    expect(meter).toHaveAttribute('aria-valuenow', '72');
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '100');
    expect(meter).toHaveAttribute('aria-valuetext', '72%');
    expect(meter).toHaveTextContent('72%목표 대비');
  });

  it('min·max·format을 쓴다', () => {
    render(<Gauge aria-label="매출" value={3_600} max={5_000} format={(v, p) => `${v.toLocaleString('ko-KR')}만 원 (${Math.round(p)}%)`} />);
    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('aria-valuetext', '3,600만 원 (72%)');
  });

  it('범위를 넘으면 호는 가득 채우고 글자는 실제 비율을 쓴다', () => {
    render(<Gauge aria-label="달성률" value={112} />);
    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('aria-valuenow', '100');
    expect(meter).toHaveAttribute('aria-valuetext', '112%');
  });

  it('구간 색을 고른다', () => {
    const thresholds = [
      { value: 0, color: 'red' },
      { value: 70, color: 'orange' },
      { value: 100, color: 'green' },
    ];
    const { container, rerender } = render(<Gauge aria-label="g" value={50} thresholds={thresholds} />);
    const bar = () => container.querySelectorAll('path')[1];
    expect(bar()).toHaveAttribute('stroke', 'red');
    rerender(<Gauge aria-label="g" value={85} thresholds={thresholds} />);
    expect(bar()).toHaveAttribute('stroke', 'orange');
    rerender(<Gauge aria-label="g" value={100} thresholds={thresholds} />);
    expect(bar()).toHaveAttribute('stroke', 'green');
  });

  it('0이면 값 호를 그리지 않는다', () => {
    const { container } = render(<Gauge aria-label="g" value={0} />);
    expect(container.querySelectorAll('path')).toHaveLength(1);
  });

  it('목표 눈금을 그리고 읽어 준다', () => {
    const { container } = render(<Gauge aria-label="g" value={72} target={90} />);
    expect(container.querySelector('line')).toBeInTheDocument();
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuetext', '72%, 목표 90%');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Gauge aria-label="매출 목표 달성률" value={72} label="목표 대비" target={90} />);
    await expectNoA11yViolations(container);
  });
});
