import { CartesianChart, type CartesianBaseProps, type ChartSeries } from '../cartesian/CartesianChart';

export interface ComboChartProps<T> extends CartesianBaseProps<T> {
  /** 계열. `type`으로 막대·선·영역을 고르고, 단위가 다른 값은 `axis: 'right'`로 오른쪽 축에 둔다. 기본 모양은 막대. */
  series: ChartSeries<T>[];
  /** 선 모양. @default 'linear' */
  curve?: 'linear' | 'smooth';
  /** 점 표시. 기본은 항목이 24개 이하일 때. */
  showDots?: boolean;
}

/**
 * 막대+선 혼합 차트. 매출(막대)과 전년 대비 증감률(선, 오른쪽 축)처럼 두 값을 함께 볼 때 쓴다.
 */
export function ComboChart<T>({ series, ...rest }: ComboChartProps<T>) {
  return <CartesianChart {...rest} series={series} kind="bar" />;
}
