import { Button, Combobox, DatePicker, Drawer, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const kinds = [
  { value: 'B', label: '법인' },
  { value: 'P', label: '개인' },
];
const managers = ['김민준', '이서연', '박지호'].map((name, i) => ({ value: `E${i + 1}`, label: name }));

export default function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>거래처 상세</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 상세 — C-00001"
        maskClosable={false}
        footer={
          <>
            <Button onClick={() => setOpen(false)}>닫기</Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              저장
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <FormField label="거래처명" layout="horizontal" required>
            <Input defaultValue="(주)한빛상사" />
          </FormField>
          <FormField label="구분" layout="horizontal">
            <Select options={kinds} defaultValue="B" />
          </FormField>
          <FormField label="담당자" layout="horizontal">
            <Combobox options={managers} defaultValue="E1" />
          </FormField>
          <FormField label="등록일" layout="horizontal">
            <DatePicker defaultValue="2026-12-04" />
          </FormField>
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput defaultValue={15000000} suffix="원" />
          </FormField>
        </div>
      </Drawer>
    </>
  );
}
