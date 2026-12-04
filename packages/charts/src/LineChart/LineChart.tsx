import { CartesianChart, type CartesianBaseProps, type ChartSeries } from '../cartesian/CartesianChart';

export interface LineChartProps<T> extends CartesianBaseProps<T> {
  /** 계열(선). 값이 비어 있으면 선이 끊긴다. */
  series: Array<Omit<ChartSeries<T>, 'type' | 'stack'>>;
  /** 선 모양. `smooth`는 부드러운 곡선. @default 'linear' */
  curve?: 'linear' | 'smooth';
  /** 점 표시. 기본은 항목이 24개 이하일 때. 마우스·키보드로 고른 항목은 늘 보인다. */
  showDots?: boolean;
}

/**
 * 선 차트. 일별 접속자·월별 추이처럼 시간에 따른 변화를 볼 때 쓴다.
 */
export function LineChart<T>({ series, ...rest }: LineChartProps<T>) {
  return <CartesianChart {...rest} series={series} kind="line" />;
}
