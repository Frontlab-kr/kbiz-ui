import { Button, FormField, Input } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Validation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) setError('이메일을 입력하세요.');
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) setError('이메일 형식이 올바르지 않습니다.');
    else setError(undefined);
  };

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <FormField label="담당자 이메일" required error={error} help="세금계산서를 받을 주소">
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          확인
        </Button>
      </div>
    </form>
  );
}
