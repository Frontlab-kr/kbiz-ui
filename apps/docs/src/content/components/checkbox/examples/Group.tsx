import { CheckboxGroup, FormField } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Group() {
  const [types, setTypes] = useState<string[]>(['sales']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <FormField label="거래 구분">
        <CheckboxGroup
          options={[
            { label: '매출처', value: 'sales' },
            { label: '매입처', value: 'purchase' },
            { label: '외주처', value: 'outsource' },
            { label: '폐업', value: 'closed', disabled: true },
          ]}
          value={types}
          onChange={setTypes}
        />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(types)}</code>
      </p>
    </div>
  );
}
