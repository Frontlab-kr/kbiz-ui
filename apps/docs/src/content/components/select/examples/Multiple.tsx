import { FormField, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const managers = ['김민준', '이서연', '박지호', '최수아', '정도윤', '강하은', '조현우'].map((name, i) => ({
  value: `E${i + 1}`,
  label: name,
}));

export default function Multiple() {
  const [value, setValue] = useState<string[]>(['E1', 'E2']);
  return (
    <div style={{ display: 'grid', gap: 12, width: 320 }}>
      <FormField label="담당자">
        <Select mode="multiple" options={managers} value={value} onChange={setValue} placeholder="여러 명 선택" allowClear />
      </FormField>
      <FormField label="참조자 (최대 2개 표시)">
        <Select mode="multiple" options={managers} defaultValue={['E3', 'E4', 'E5', 'E6']} maxTagCount={2} />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(value)}</code>
      </p>
    </div>
  );
}
