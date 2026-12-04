import { Button, FormField, NumberInput } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Form() {
  const [sent, setSent] = useState('');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString());
  };
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 280 }}>
      <FormField label="단가">
        <NumberInput name="price" defaultValue={12000} min={0} suffix="원" />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          전송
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
