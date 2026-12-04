import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function LoadingDemo() {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };

  return (
    <div className="row">
      <Button type="primary" loading={saving} onClick={save}>
        {saving ? '저장 중' : '저장'}
      </Button>
      <Button disabled>비활성</Button>
    </div>
  );
}
