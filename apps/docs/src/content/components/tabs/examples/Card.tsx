import { Tabs } from '@kbiz-ui/react';

export default function Card() {
  return (
    <Tabs
      type="card"
      aria-label="거래처 상세"
      items={[
        { key: 'info', label: '기본정보', children: <p>거래처 기본정보</p> },
        { key: 'trade', label: '거래내역', children: <p>최근 거래내역</p> },
        { key: 'file', label: '첨부파일', children: <p>첨부파일 목록</p> },
      ]}
    />
  );
}
