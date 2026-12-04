import { Button, FormField, MonthPicker, Select } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

const depts = [
  { value: 'all', label: '전체' },
  { value: 'sales', label: '영업1팀' },
  { value: 'support', label: '경영지원팀' },
];

/**
 * 조회조건 영역. 고밀도 화면에서는 size="small"로 다른 입력과 높이를 맞춘다.
 * 마감된 회계연도는 readOnly로 보여 주기만 한다. Enter로 바로 조회된다.
 */
export default function SearchForm() {
  const [month, setMonth] = useState<string | null>('2026-11');
  const [result, setResult] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setResult(month ? `${month} 급여 대장을 조회했습니다.` : '급여월을 입력하세요.');
  };
  return (
    <form
      onSubmit={submit}
      aria-label="급여 대장 조회조건"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: 12,
        padding: 16,
        borderRadius: 'var(--kb-radius-lg)',
        background: 'var(--kb-color-bg-muted)',
      }}
    >
      <FormField label="회계연도 시작">
        <MonthPicker size="small" value="2026-01" readOnly style={{ width: 120 }} />
      </FormField>
      <FormField label="급여월" required error={month ? undefined : '급여월을 입력하세요.'}>
        <MonthPicker size="small" value={month} onChange={setMonth} min="2026-01" max="2026-12" style={{ width: 120 }} />
      </FormField>
      <FormField label="부서">
        <Select size="small" options={depts} defaultValue="all" style={{ width: 140 }} />
      </FormField>
      <Button size="small" type="primary" htmlType="submit">
        조회
      </Button>
      <span role="status" style={{ flexBasis: '100%' }}>
        {result}
      </span>
    </form>
  );
}
