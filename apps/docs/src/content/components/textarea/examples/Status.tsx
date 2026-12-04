import { Textarea } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
      <Textarea aria-label="오류 상태" status="error" rows={2} />
      <Textarea aria-label="읽기 전용" readOnly rows={2} defaultValue="결재 완료된 문서는 고칠 수 없습니다." />
      <Textarea aria-label="크기 고정" resizable={false} rows={2} placeholder="크기 조절 손잡이 없음" />
    </div>
  );
}
