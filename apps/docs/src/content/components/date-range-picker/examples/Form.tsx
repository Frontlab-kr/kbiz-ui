import { Button, DateRangePicker, FormField } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Form() {
  const [sent, setSent] = useState('');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString());
  };
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
      <FormField label="등록일" layout="horizontal" labelWidth={72}>
        <DateRangePicker name={['regFrom', 'regTo']} defaultValue={['2026-12-01', '2026-12-04']} />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          조회
        </Button>
      </div>
      <p role="status" style={{ margin: 0 }}>
        {sent && (
          <>
            전송 값: <code>{sent}</code>
          </>
        )}
      </p>
    </form>
  );
}
