import { Button, Combobox, DatePicker, Dialog, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const kinds = [
  { value: 'B', label: '법인' },
  { value: 'P', label: '개인' },
  { value: 'S', label: '간이' },
];
const managers = ['김민준', '이서연', '박지호', '최수아', '정도윤'].map((name, i) => ({ value: `E${i + 1}`, label: name }));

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
          <FormField label="구분" layout="horizontal">
            <Select options={kinds} defaultValue="B" />
          </FormField>
          <FormField label="담당자" layout="horizontal">
            <Combobox options={managers} placeholder="이름 검색" />
          </FormField>
          <FormField label="거래 시작일" layout="horizontal">
            <DatePicker />
          </FormField>
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput min={0} suffix="원" />
          </FormField>
        </div>
      </Dialog>
    </>
  );
}
