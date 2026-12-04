import { CartesianChart, type CartesianBaseProps, type ChartSeries } from '../cartesian/CartesianChart';

export interface BarChartProps<T> extends CartesianBaseProps<T> {
  /** 계열(막대 묶음). 여러 개면 나란히, `stacked`면 쌓는다. */
  series: Array<Omit<ChartSeries<T>, 'type'>>;
  /** 가로 막대. 항목 이름이 길거나(부서·상품명) 순위를 보일 때. @default false */
  horizontal?: boolean;
}

/**
 * 막대 차트. 월별 매출, 부서별 건수처럼 항목끼리 크기를 비교할 때 쓴다.
 */
export function BarChart<T>({ series, ...rest }: BarChartProps<T>) {
  return <CartesianChart {...rest} series={series} kind="bar" />;
}
