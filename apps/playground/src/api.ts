/** 예제용 가짜 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export interface Customer {
  code: string;
  name: string;
  kind: 'B' | 'S';
  owner: string;
  phone: string;
  limit: number;
  balance: number;
  since: string;
  active: boolean;
  memo: string;
}

export interface CustomerQuery {
  name: string;
  kind: string | null;
  owner: string | null;
  since: [string | null, string | null];
  active: 'all' | 'Y' | 'N';
  minLimit: number | null;
}

export const kindOptions = [
  { value: 'B', label: '매입' },
  { value: 'S', label: '매출' },
];

export const owners = ['김민준', '이서연', '박지호', '최수아', '정도윤', '강하은', '조현우', '윤지민'];

const prefixes = ['한빛', '대성', '가람', '세움', '누리', '동해', '미래', '하나', '서진', '태양', '푸른', '새솔'];
const suffixes = ['상사', '물산', '유통', '정밀', '테크', '수산', '건설', '식품', '전자', '산업'];

let db: Customer[] = Array.from({ length: 320 }, (_, i) => ({
  code: `C-${String(i + 1).padStart(5, '0')}`,
  name: `${i % 4 === 0 ? '(주)' : ''}${prefixes[i % prefixes.length]}${suffixes[(i * 7) % suffixes.length]}`,
  kind: i % 3 === 0 ? 'S' : 'B',
  owner: owners[i % owners.length]!,
  phone: `02-${String(1000 + ((i * 37) % 9000))}-${String(1000 + ((i * 91) % 9000))}`,
  limit: (((i * 7919) % 50) + 1) * 1_000_000,
  balance: ((i * 104729) % 9_000) * 1_000,
  since: `${2024 + (i % 3)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  active: i % 9 !== 0,
  memo: '',
}));
let seq = db.length;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function searchCustomers(q: CustomerQuery): Promise<Customer[]> {
  await wait(400);
  const name = q.name.trim();
  return db.filter(
    (c) =>
      (!name || c.name.includes(name) || c.code.includes(name)) &&
      (!q.kind || c.kind === q.kind) &&
      (!q.owner || c.owner === q.owner) &&
      (!q.since[0] || c.since >= q.since[0]) &&
      (!q.since[1] || c.since <= q.since[1]) &&
      (q.active === 'all' || c.active === (q.active === 'Y')) &&
      (q.minLimit === null || c.limit >= q.minLimit),
  );
}

export async function saveCustomers(changes: { created: Customer[]; updated: Customer[]; deleted: Customer[] }): Promise<void> {
  await wait(600);
  const deleted = new Set(changes.deleted.map((c) => c.code));
  const updated = new Map(changes.updated.map((c) => [c.code, c]));
  db = db.filter((c) => !deleted.has(c.code)).map((c) => updated.get(c.code) ?? c);
  for (const c of changes.created) db.unshift({ ...c, code: `C-${String(++seq).padStart(5, '0')}` });
}
