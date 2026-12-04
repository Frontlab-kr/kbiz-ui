import { Statistic } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="오늘 주문" value={1284} suffix="건" />
      <Statistic title="오늘 매출" value={38452000} suffix="원" />
      <Statistic title="신규 가입" value={57} suffix="명" />
    </div>
  );
}
