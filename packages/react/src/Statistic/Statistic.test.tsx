import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Statistic } from './Statistic';

describe('Statistic', () => {
  it('제목과 천 단위 구분 기호가 들어간 값, 단위를 보여 준다', () => {
    const { container } = render(<Statistic title="오늘 매출" value={12345678} suffix="원" />);
    expect(screen.getByText('오늘 매출')).toBeInTheDocument();
    expect(container).toHaveTextContent('12,345,678원');
  });

  it('precision으로 소수 자릿수를 맞추고 숫자 모양 문자열도 포맷한다', () => {
    const { container, rerender } = render(<Statistic value={98.456} precision={1} suffix="%" />);
    expect(container).toHaveTextContent('98.5%');
    rerender(<Statistic value="-1234567.5" precision={2} />);
    expect(container).toHaveTextContent('-1,234,567.50');
    rerender(<Statistic value="집계 중" />);
    expect(container).toHaveTextContent('집계 중');
  });

  it('groupSeparator·formatter를 지원한다', () => {
    const { container, rerender } = render(<Statistic value={1234567} groupSeparator=" " />);
    expect(container).toHaveTextContent('1 234 567');
    rerender(<Statistic value={3} formatter={(v) => `${v}일`} />);
    expect(container).toHaveTextContent('3일');
  });

  it('증가는 화살표를 숨기고 "전일 대비 12.5% 증가"로 읽히며 good 색이다', () => {
    const { container } = render(<Statistic title="주문" value={120} trend={{ value: 12.5, label: '전일 대비' }} />);
    const trend = container.querySelector('.kb-Statistic-trend')!;
    expect(trend).toHaveClass('kb-Statistic-good');
    expect(trend.querySelector('[aria-hidden="true"]')).toHaveTextContent('▲');
    expect(trend).toHaveTextContent('전일 대비 ▲12.5% 증가');
  });

  it('감소는 bad 색이고, inverse면 색이 뒤집힌다', () => {
    const { container, rerender } = render(<Statistic value={1} trend={{ value: -3.2 }} />);
    const get = () => container.querySelector('.kb-Statistic-trend')!;
    expect(get()).toHaveClass('kb-Statistic-bad');
    expect(get()).toHaveTextContent('3.2% 감소');
    rerender(<Statistic value={1} trend={{ value: -3.2 }} trendColor="inverse" />);
    expect(get()).toHaveClass('kb-Statistic-good');
    rerender(<Statistic value={1} trend={{ value: 0, suffix: '건' }} />);
    expect(get()).toHaveTextContent('변동 없음');
    expect(get()).not.toHaveClass('kb-Statistic-good');
    expect(get()).not.toHaveClass('kb-Statistic-bad');
  });

  it('loading이면 값 대신 자리표시와 "불러오는 중"을 보여 주고 aria-busy를 단다', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Statistic ref={ref} title="방문자" value={100} trend={{ value: 1 }} loading />);
    expect(ref.current).toHaveAttribute('aria-busy', 'true');
    expect(ref.current).toHaveTextContent('방문자불러오는 중');
    expect(ref.current).not.toHaveTextContent('100');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Statistic title="오늘 주문" value={1284} suffix="건" trend={{ value: 12.5, label: '전일 대비' }} />
        <Statistic
          title="반품률"
          value={2.31}
          precision={1}
          suffix="%"
          trend={{ value: -0.4, label: '전월 대비', suffix: '%p' }}
          trendColor="inverse"
        />
        <Statistic title="방문자" loading />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
