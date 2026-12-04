import { Statistic } from '@kbiz-ui/react';

const man = (v: number | string | undefined) => `${(Number(v) / 10000).toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만`;

export default function Format() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="평균 처리 시간" value={3.4567} precision={1} suffix="시간" />
      <Statistic title="계약 이행률" value={98.5} precision={2} suffix="%" />
      <Statistic title="미수금" prefix="₩" value={128900000} />
      <Statistic title="연간 매출(만 원 단위)" value={1523400000} formatter={man} suffix="원" />
    </div>
  );
}
