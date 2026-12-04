import { Statistic } from '@kbiz-ui/react';

export default function Trend() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="오늘 주문" value={1284} suffix="건" trend={{ value: 12.5, label: '전일 대비' }} />
      <Statistic title="이번 달 매출" value={4.82} precision={2} suffix="억 원" trend={{ value: -3.1, label: '전월 대비' }} />
      {/* 반품률은 낮을수록 좋으므로 감소를 초록으로 표시한다. */}
      <Statistic
        title="반품률"
        value={2.3}
        precision={1}
        suffix="%"
        trend={{ value: -0.4, label: '전월 대비', suffix: '%p' }}
        trendColor="inverse"
      />
      <Statistic title="평균 응답 시간" value={18} suffix="분" trend={{ value: 0, label: '전주 대비', suffix: '분' }} />
    </div>
  );
}
