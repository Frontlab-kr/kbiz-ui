import { CartesianChart, type CartesianBaseProps, type ChartSeries } from '../cartesian/CartesianChart';

export interface AreaChartProps<T> extends CartesianBaseProps<T> {
  /** 계열(영역). `stacked`면 쌓아서 합계 추이도 함께 보인다. */
  series: Array<Omit<ChartSeries<T>, 'type'>>;
  /** 선 모양. @default 'linear' */
  curve?: 'linear' | 'smooth';
  /** 점 표시. 기본은 항목이 24개 이하일 때. */
  showDots?: boolean;
}

/**
 * 영역 차트. 추이와 함께 양(누적)을 강조할 때 쓴다.
 */
export function AreaChart<T>({ series, ...rest }: AreaChartProps<T>) {
  return <CartesianChart {...rest} series={series} kind="area" />;
}
