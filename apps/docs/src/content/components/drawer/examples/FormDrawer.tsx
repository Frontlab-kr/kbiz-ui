import { Button, Drawer, FormField, Input, Select, Textarea, ToastProvider, useToast } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

const depts = [
  { value: 'S1', label: '영업1팀' },
  { value: 'PU', label: '구매팀' },
  { value: 'GA', label: '총무팀' },
];

interface Values {
  name: string;
  dept: string;
  phone: string;
  memo: string;
}
const initial: Values = { name: '', dept: '', phone: '', memo: '' };

function Register() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});

  const set = (key: keyof Values) => (v: string) => setValues((prev) => ({ ...prev, [key]: v }));
  const close = () => {
    setOpen(false);
    setValues(initial);
    setErrors({});
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = '이름을 입력하세요.';
    if (!values.dept) next.dept = '부서를 선택하세요.';
    if (values.phone && !/^0\d{1,2}-\d{3,4}-\d{4}$/.test(values.phone)) next.phone = '010-1234-5678 형식으로 입력하세요.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    toast.success(`${values.name} 담당자를 등록했습니다.`);
    close();
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        담당자 등록
      </Button>
      <Drawer
        open={open}
        onClose={close}
        title="담당자 등록"
        description="* 표시는 필수 항목입니다."
        width={420}
        maskClosable={false}
        footer={
          <>
            <Button onClick={close}>취소</Button>
            {/* 폼 바깥(하단 영역)의 버튼은 form 속성으로 폼과 잇는다. */}
            <Button type="primary" htmlType="submit" form="manager-form">
              등록
            </Button>
          </>
        }
      >
        <form id="manager-form" onSubmit={submit} noValidate style={{ display: 'grid', gap: 12 }}>
          <FormField label="이름" required error={errors.name}>
            <Input value={values.name} onChange={(e) => set('name')(e.target.value)} />
          </FormField>
          <FormField label="부서" required error={errors.dept}>
            <Select options={depts} value={values.dept || null} onChange={(v) => set('dept')(v ?? '')} />
          </FormField>
          <FormField label="휴대전화" error={errors.phone} help="예: 010-1234-5678">
            <Input value={values.phone} onChange={(e) => set('phone')(e.target.value)} inputMode="tel" />
          </FormField>
          <FormField label="메모">
            <Textarea value={values.memo} onChange={(e) => set('memo')(e.target.value)} rows={3} />
          </FormField>
        </form>
      </Drawer>
    </>
  );
}

export default function FormDrawer() {
  return (
    <ToastProvider>
      <Register />
    </ToastProvider>
  );
}
