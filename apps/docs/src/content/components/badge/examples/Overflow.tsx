import { Badge } from '@kbiz-ui/react';

const row = { display: 'flex', gap: 6, alignItems: 'center' } as const;

export default function Overflow() {
  return (
    <ul style={{ display: 'grid', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
      <li style={row}>
        미확인 주문 <Badge count={86} label="86건" />
      </li>
      <li style={row}>
        {/* 기본 기준 99를 넘으면 99+로 줄인다. 읽는 글은 실제 건수를 준다. */}
        미발송 송장 <Badge count={1284} label="1,284건" />
      </li>
      <li style={row}>
        {/* 큰 숫자를 다루는 화면은 기준을 올린다. */}
        재고 부족 품목 <Badge count={1284} overflowCount={999} color="primary" label="1,284건" />
      </li>
      <li style={row}>
        {/* 0건도 "없음"을 보여 줘야 하면 showZero */}
        오류 건수 <Badge count={0} showZero color="default" label="0건" />
      </li>
    </ul>
  );
}
