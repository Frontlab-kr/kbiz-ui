import { Button, Dialog, FormField, Input, NumberInput } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Form() {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState<string>();

  const save = () => {
    if (!name.trim()) {
      setError('거래처명을 입력하세요.');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setOpen(false);
      setName('');
      setError(undefined);
    }, 800);
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        거래처 등록
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 등록"
        okText="저장"
        onOk={save}
        confirmLoading={saving}
        maskClosable={false}
        width={520}
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <FormField label="거래처명" layout="horizontal" required error={error}>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput min={0} suffix="원" />
          </FormField>
        </div>
      </Dialog>
    </>
  );
}
