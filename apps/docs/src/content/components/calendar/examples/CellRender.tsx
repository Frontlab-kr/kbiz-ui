import { Calendar, type CalendarProps } from '@kbiz-ui/react';

// 날짜별 매출(원). 실제로는 조회 API 결과다. 마감되지 않은 날은 값이 없다.
const sales: Record<string, number> = {
  '2026-11-30': 2_310_000,
  '2026-12-01': 1_845_000,
  '2026-12-02': 2_072_500,
  '2026-12-03': 960_000,
  '2026-12-04': 3_120_000,
  '2026-12-05': 1_275_000,
};

const renderCell: CalendarProps['dateCellRender'] = (date) => {
  const amount = sales[date];
  if (amount === undefined) return null;
  return (
    <div style={{ textAlign: 'right', fontSize: 13 }}>
      <span style={{ color: 'var(--kb-color-text-secondary)' }}>매출 </span>
      <strong>{amount.toLocaleString('ko-KR')}</strong>원
    </div>
  );
};

export default function CellRender() {
  return <Calendar defaultMonth="2026-12" weekStartsOn={1} dateCellRender={renderCell} />;
}
