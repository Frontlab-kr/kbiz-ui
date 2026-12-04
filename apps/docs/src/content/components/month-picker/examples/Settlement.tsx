import { FormField, MonthPicker } from '@kbiz-ui/react';
import { useState } from 'react';

/** 이번 달 'YYYY-MM' */
function thisMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** 정산은 지난 달까지만 가능하다. 이번 달을 기준으로 max를 잡아 미래 월을 막는다. */
export default function Settlement() {
  const max = thisMonth();
  const [month, setMonth] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <FormField label="정산월" required help="이번 달 이후는 고를 수 없습니다.">
        <MonthPicker value={month} onChange={setMonth} max={max} placeholder="YYYY.MM" />
      </FormField>
      <p style={{ margin: 0 }}>
        {month ? `${month.replace('-', '년 ')}월 정산 내역을 불러옵니다.` : '정산월을 고르세요.'}
      </p>
    </div>
  );
}
