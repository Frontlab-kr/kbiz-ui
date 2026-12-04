import { Combobox } from '@kbiz-ui/react';
import { useState } from 'react';
import { depts } from './data';

export default function Basic() {
  const [dept, setDept] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: 260 }}>
      <Combobox aria-label="부서" options={depts} value={dept} onChange={setDept} allowClear />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(dept)}</code>
      </p>
    </div>
  );
}
