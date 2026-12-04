import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Sparkline } from './Sparkline';

const week = [120, 132, 101, 134, 90, 230, 210];

describe('Sparkline', () => {
  it('최저·최고·마지막 값을 이름에 담는다', () => {
    render(<Sparkline aria-label="7일 주문 추세" data={week} valueFormat={(v) => `${v}건`} />);
    expect(screen.getByRole('img', { name: '7일 주문 추세: 최저 90건, 최고 230건, 마지막 210건' })).toBeInTheDocument();
  });

  it('선과 채움, 마지막 점을 그린다', () => {
    const { container } = render(<Sparkline aria-label="추세" data={week} width={100} />);
    expect(container.querySelectorAll('path')).toHaveLength(2);
    expect(container.querySelector('circle')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('width', '100');
    expect(container.querySelector('svg')).toHaveAttribute('height', '32');
  });

  it('area·showLast를 끌 수 있다', () => {
    const { container } = render(<Sparkline aria-label="추세" data={week} area={false} showLast={false} />);
    expect(container.querySelectorAll('path')).toHaveLength(1);
    expect(container.querySelector('circle')).not.toBeInTheDocument();
  });

  it('null은 선을 끊는다', () => {
    const { container } = render(<Sparkline aria-label="추세" data={[1, 2, null, 3, 4]} area={false} />);
    expect(container.querySelectorAll('path')).toHaveLength(2);
    expect(screen.getByRole('img')).toHaveAccessibleName('추세: 최저 1, 최고 4, 마지막 4');
  });

  it('막대로 그린다', () => {
    const { container } = render(<Sparkline aria-label="추세" data={week} type="bar" width={70} />);
    const bars = container.querySelectorAll('rect');
    expect(bars).toHaveLength(7);
    expect(bars[6]).toHaveAttribute('opacity', '1');
    expect(bars[0]).toHaveAttribute('opacity', '0.55');
  });

  it('데이터가 없으면 그렇게 읽는다', () => {
    render(<Sparkline aria-label="추세" data={[]} />);
    expect(screen.getByRole('img', { name: '추세: 데이터 없음' })).toBeInTheDocument();
  });

  it('값이 모두 같아도 그린다', () => {
    const { container } = render(<Sparkline aria-label="추세" data={[5, 5, 5]} />);
    expect(container.querySelector('path')?.getAttribute('d')).not.toMatch(/NaN/);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Sparkline aria-label="추세" data={week} />
        <Sparkline aria-label="막대 추세" data={week} type="bar" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
