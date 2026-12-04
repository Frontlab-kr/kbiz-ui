import { Button, Descriptions, type DescriptionsItem } from '@kbiz-ui/react';

const items: DescriptionsItem[] = [
  { label: '거래처코드', children: 'C-00042' },
  { label: '거래처명', children: '(주)한빛상사' },
  { label: '대표자', children: '김민준' },
  { label: '구분', children: '매출' },
  { label: '여신 한도', children: '150,000,000원' },
  { label: '등록일', children: '2026.12.04' },
  { label: '주소', children: '서울특별시 중구 세종대로 110', span: 2 },
  { label: '비고', children: null },
];

export default function Basic() {
  return (
    <Descriptions
      title="거래처 상세"
      items={items}
      labelWidth={96}
      extra={
        <Button size="small" type="default">
          수정
        </Button>
      }
      style={{ width: '100%', maxWidth: 640 }}
    />
  );
}
