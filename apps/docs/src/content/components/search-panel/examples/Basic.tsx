import { DateRangePicker, FormField, Input, Select, type DateRange } from '@kbiz-ui/react';
import { SearchPanel } from '@kbiz-ui/patterns';
import { useState } from 'react';

const initial = { name: '', kind: null as string | null, period: [null, null] as DateRange };

export default function Basic() {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <SearchPanel
        aria-label="거래처 조회조건"
        onSearch={() => setResult(JSON.stringify(form))}
        onReset={() => setForm(initial)}
      >
        <FormField label="거래처명" layout="horizontal" labelWidth={72}>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormField>
        <FormField label="구분" layout="horizontal" labelWidth={72}>
          <Select
            value={form.kind}
            onChange={(kind) => setForm({ ...form, kind })}
            placeholder="전체"
            options={[
              { value: 'B', label: '매입처' },
              { value: 'S', label: '매출처' },
            ]}
          />
        </FormField>
        <FormField label="등록일" layout="horizontal" labelWidth={72}>
          <DateRangePicker value={form.period} onChange={(period) => setForm({ ...form, period })} presets={false} />
        </FormField>
      </SearchPanel>
      <p style={{ margin: 0 }}>
        조회 값: <code>{result || '(조회 전)'}</code>
      </p>
    </div>
  );
}
