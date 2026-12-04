import { Combobox } from '@kbiz-ui/react';
import { depts } from './data';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 260 }}>
      <Combobox aria-label="오류 상태" options={depts} status="error" />
      <Combobox aria-label="작게" options={depts} size="small" defaultValue="D40" />
      <Combobox aria-label="비활성" options={depts} disabled defaultValue="D10" />
    </div>
  );
}
