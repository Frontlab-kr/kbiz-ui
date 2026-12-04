import { CheckboxGroup, FormField } from '@kbiz-ui/react';
import { useState } from 'react';

const regions = ['서울', '경기', '부산', '대구', { label: '광주(마감)', value: '광주', disabled: true }];

export default function CheckAll() {
  const [selected, setSelected] = useState<string[]>(['서울']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <FormField label="배송 지역">
        <CheckboxGroup checkAll options={regions} value={selected} onChange={setSelected} />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(selected)}</code>
      </p>
    </div>
  );
}
