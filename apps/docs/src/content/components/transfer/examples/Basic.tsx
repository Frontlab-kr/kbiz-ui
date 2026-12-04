import { Transfer } from '@kbiz-ui/react';

const columns = [
  { key: 'code', title: '거래처코드' },
  { key: 'name', title: '거래처명' },
  { key: 'ceo', title: '대표자' },
  { key: 'bizNo', title: '사업자번호' },
  { key: 'tel', title: '전화번호' },
  { key: 'addr', title: '주소' },
  { key: 'manager', title: '담당자' },
  { key: 'regDate', title: '등록일' },
];

export default function Basic() {
  return (
    <Transfer
      aria-label="엑셀 다운로드 컬럼"
      dataSource={columns}
      titles={['전체 컬럼', '내려받을 컬럼']}
      defaultTargetKeys={['code', 'name']}
      listHeight={220}
    />
  );
}
