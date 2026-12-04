import { Progress } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Progress aria-label="진행 중" percent={45} />
      <Progress aria-label="완료" percent={100} />
      <Progress aria-label="오류" percent={70} status="exception" />
      <Progress aria-label="작게" percent={30} size="small" />
    </div>
  );
}
