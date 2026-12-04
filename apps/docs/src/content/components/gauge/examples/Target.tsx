import { Gauge } from '@kbiz-ui/charts';

const won = (v: number) => `${v.toLocaleString('ko-KR')}만 원`;

export default function Target() {
  return (
    <Gauge
      aria-label="4분기 수금액"
      value={3_640}
      max={5_000}
      target={4_500}
      format={(v) => won(v)}
      targetFormat={(v) => won(v)}
      label="목표 4,500만 원 (눈금)"
      size={220}
    />
  );
}
