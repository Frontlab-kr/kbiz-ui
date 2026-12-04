import { Tabs } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Tabs
      aria-label="거래처 상세"
      items={[
        { key: 'info', label: '기본정보', children: <p>거래처코드, 거래처명, 대표자, 주소를 보여 줍니다.</p> },
        { key: 'trade', label: '거래내역', children: <p>최근 3개월 거래 목록을 보여 줍니다.</p> },
        { key: 'contact', label: '담당자', children: <p>거래처 담당자 연락처를 보여 줍니다.</p> },
        { key: 'file', label: '첨부파일', children: <p>계약서 사본</p>, disabled: true },
      ]}
    />
  );
}
