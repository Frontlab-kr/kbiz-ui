import { FormField, Select } from '@kbiz-ui/react';

const banks = ['국민은행', '신한은행', '우리은행', '하나은행', '농협은행', '기업은행', '부산은행', '대구은행', '광주은행', '제주은행'].map(
  (name, i) => ({ value: String(i + 1).padStart(3, '0'), label: name }),
);

export default function Search() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 320 }}>
      <FormField label="거래 은행">
        <Select showSearch options={banks} placeholder="은행 이름 검색" allowClear />
      </FormField>
      <FormField label="취급 은행 (여러 개 + 검색)">
        <Select mode="multiple" showSearch options={banks} placeholder="은행 이름 검색" />
      </FormField>
    </div>
  );
}
