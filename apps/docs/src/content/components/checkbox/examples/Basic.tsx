import { Checkbox } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [checked, setChecked] = useState(true);
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Checkbox checked={checked} onChange={setChecked}>
        사용
      </Checkbox>
      <span>값: {String(checked)}</span>
    </div>
  );
}
