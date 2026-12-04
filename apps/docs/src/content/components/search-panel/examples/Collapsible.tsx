import { DateRangePicker, FormField, Input, Select } from '@kbiz-ui/react';
import { SearchPanel } from '@kbiz-ui/patterns';
import { useState } from 'react';

export default function Collapsible() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <SearchPanel aria-label="주문 조회조건" columns={3} collapsible onSearch={() => setCount((n) => n + 1)} onReset={() => undefined}>
        <FormField label="주문번호" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
        <FormField label="거래처" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
        <FormField label="상태" layout="horizontal" labelWidth={72}>
          <Select
            placeholder="전체"
            options={[
              { value: 'R', label: '접수' },
              { value: 'S', label: '출고' },
              { value: 'C', label: '취소' },
            ]}
          />
        </FormField>
        <SearchPanel.Item span={2}>
          <FormField label="주문일" layout="horizontal" labelWidth={72}>
            <DateRangePicker />
          </FormField>
        </SearchPanel.Item>
        <FormField label="담당자" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
      </SearchPanel>
      <p style={{ margin: 0 }}>조회 횟수: {count}</p>
    </div>
  );
}
