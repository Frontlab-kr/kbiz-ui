import { Gauge } from '@kbiz-ui/charts';

export default function Basic() {
  return <Gauge aria-label="12월 매출 목표 달성률" value={72} label="목표 대비" />;
}
