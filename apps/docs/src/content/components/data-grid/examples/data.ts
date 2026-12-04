import type { GridColumn } from '@kbiz-ui/grid';

export interface Customer {
  code: string;
  name: string;
  kind: 'B' | 'S';
  owner: string;
  limit: number;
  balance: number;
  since: string;
  active: boolean;
}

const names = ['한빛상사', '대성물산', '가람유통', '세움정밀', '누리테크', '동해수산', '미래건설', '하나식품', '서진전자', '태양산업'];
const owners = ['김민준', '이서연', '박지호', '최수아', '정도윤'];

/** 예제용 거래처 데이터를 만든다. */
export function makeCustomers(count: number): Customer[] {
  return Array.from({ length: count }, (_, i) => ({
    code: `C-${String(i + 1).padStart(5, '0')}`,
    name: `${names[i % names.length]}${i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ''}`,
    kind: i % 3 === 0 ? 'S' : 'B',
    owner: owners[i % owners.length]!,
    limit: ((i * 7919) % 50) * 1_000_000 + 5_000_000,
    balance: ((i * 104729) % 9_000) * 1_000,
    since: `2026-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    active: i % 7 !== 0,
  }));
}

export const kindOptions = [
  { value: 'B', label: '매입' },
  { value: 'S', label: '매출' },
];

export const customerColumns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110, fixed: 'left' },
  { key: 'name', title: '거래처명', width: 160, fixed: 'left' },
  {
    title: '거래 정보',
    children: [
      { key: 'kind', title: '구분', width: 80, type: 'select', options: kindOptions },
      { key: 'owner', title: '담당자', width: 90 },
    ],
  },
  {
    title: '금액(원)',
    children: [
      { key: 'limit', title: '여신한도', width: 150, type: 'number', summary: 'sum' },
      { key: 'balance', title: '미수금', width: 150, type: 'number', summary: 'sum' },
    ],
  },
  { key: 'since', title: '등록일', width: 110, type: 'date' },
  { key: 'active', title: '사용', width: 64, type: 'checkbox' },
];
