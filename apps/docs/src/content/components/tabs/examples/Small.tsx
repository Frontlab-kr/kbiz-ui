import { Tabs } from '@kbiz-ui/react';

export default function Small() {
  return (
    <Tabs
      size="small"
      aria-label="기간"
      items={[
        { key: 'day', label: '일별', children: <p>일별 매출</p> },
        { key: 'month', label: '월별', children: <p>월별 매출</p> },
        { key: 'year', label: '연도별', children: <p>연도별 매출</p> },
      ]}
    />
  );
}
