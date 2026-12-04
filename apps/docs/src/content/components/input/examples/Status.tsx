import { Input } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="오류 상태" status="error" defaultValue="오류" />
      <Input aria-label="경고 상태" status="warning" defaultValue="경고" />
      <Input aria-label="읽기 전용" readOnly defaultValue="읽기 전용" />
      <Input aria-label="비활성" disabled defaultValue="비활성" />
    </div>
  );
}
