import { Descriptions } from '@kbiz-ui/react';

const items = [
  { label: '주문번호', children: 'SO-2026-1204-001' },
  { label: '주문일', children: '2026.12.04' },
  { label: '납기일', children: '2026.12.18' },
  { label: '담당자', children: '이서연' },
  { label: '주문 금액', children: '12,500,000원' },
  { label: '결제 조건', children: '월말 마감 30일' },
];

/** column으로 한 줄의 항목 수를 정한다. 넓은 화면은 3~4, 팝업은 1~2 */
export default function Columns() {
  return <Descriptions aria-label="주문 요약" items={items} column={3} size="small" style={{ width: '100%' }} />;
}
