import { Checkbox, CheckboxGroup } from '@kbiz-ui/react';
import { useState } from 'react';

const regions = ['서울', '경기', '부산', '대구', '광주'];

export default function SelectAll() {
  const [selected, setSelected] = useState<string[]>(['서울', '경기']);
  const all = selected.length === regions.length;
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onChange={(on) => setSelected(on ? regions : [])}
      >
        전체 지역
      </Checkbox>
      <CheckboxGroup aria-label="지역" options={regions} value={selected} onChange={setSelected} />
    </div>
  );
}
