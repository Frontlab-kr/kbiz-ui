import { Card } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 360 }}>
      <Card title="작게 (size=small)" size="small">
        머리글과 안쪽 여백이 작습니다.
      </Card>
      <Card title="테두리 없음 (bordered=false)" bordered={false} style={{ background: 'var(--kb-color-bg-subtle)' }}>
        배경색이 있는 영역 안에 둘 때 씁니다.
      </Card>
      <Card>제목 없는 상자</Card>
    </div>
  );
}
