/** 예제용 가짜 정산 서버. 월별·거래처별 판매 정산(판매액 - 수수료 - 반품 = 지급액). */

export type SettleStatus = 'pending' | 'confirmed' | 'paid' | 'hold';

export interface Settlement {
  id: string;
  month: string;
  partner: string;
  bizNo: string;
  orders: number;
  sales: number;
  refund: number;
  fee: number;
  payout: number;
  status: SettleStatus;
  payDate: string;
  memo: string;
}

export interface SettlementLine {
  id: string;
  date: string;
  orderNo: string;
  product: string;
  qty: number;
  amount: number;
  feeRate: number;
  fee: number;
  kind: 'sale' | 'refund';
}

export interface SettlementQuery {
  month: string | null;
  partner: string;
  status: string | null;
}

export const statusOptions: { value: SettleStatus; label: string }[] = [
  { value: 'pending', label: '정산 대기' },
  { value: 'confirmed', label: '정산 확정' },
  { value: 'paid', label: '지급 완료' },
  { value: 'hold', label: '지급 보류' },
];
export const statusLabel = Object.fromEntries(statusOptions.map((o) => [o.value, o.label])) as Record<SettleStatus, string>;

const partners = [
  ['(주)한빛상사', '214-86-12345'],
  ['대성물산(주)', '101-81-54321'],
  ['새봄유통', '305-12-67890'],
  ['다온리빙', '120-87-11223'],
  ['미래푸드', '211-88-44556'],
  ['누리패션', '134-81-77889'],
  ['가람테크', '220-86-99001'],
  ['세움가구', '312-81-22334'],
  ['푸른식품', '107-86-55667'],
  ['한결생활', '409-81-88990'],
  ['온누리전자', '128-86-33445'],
  ['바른상회', '502-12-66778'],
] as const;
const products = ['무선 청소기', '원목 선반', '텀블러 500ml', '면 티셔츠', '견과 선물 세트', '공기청정기', '수납 서랍장', '울 머플러'];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function prevMonth(month: string, n: number) {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const d = new Date(y, m - 1 - n, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** 지난달까지 6개월 치 정산 */
export const latestMonth = '2026-11';

const db: Settlement[] = [];
const lines = new Map<string, SettlementLine[]>();
const rand = seeded(11);
for (let n = 0; n < 6; n++) {
  const month = prevMonth(latestMonth, n);
  partners.forEach(([partner, bizNo], i) => {
    const id = `S${month.replace('-', '')}-${String(i + 1).padStart(3, '0')}`;
    const feeRate = [0.08, 0.1, 0.12][i % 3]!;
    const count = 6 + Math.floor(rand() * 14);
    const ls: SettlementLine[] = Array.from({ length: count }, (_, k) => {
      const refund = rand() < 0.1;
      const qty = 1 + Math.floor(rand() * 5);
      const amount = Math.round((10 + rand() * 190) * 1000 * qty / 100) * 100 * (refund ? -1 : 1);
      const day = String(1 + Math.floor(rand() * 28)).padStart(2, '0');
      return {
        id: `${id}-${k + 1}`,
        date: `${month}-${day}`,
        orderNo: `${month.replace('-', '')}${day}-${String(100 + Math.floor(rand() * 899)).padStart(4, '0')}`,
        product: products[(i + k) % products.length]!,
        qty,
        amount,
        feeRate: feeRate * 100,
        fee: Math.round((amount * feeRate) / 10) * 10,
        kind: refund ? 'refund' : 'sale',
      };
    });
    ls.sort((a, b) => a.date.localeCompare(b.date));
    lines.set(id, ls);
    const sales = ls.filter((l) => l.kind === 'sale').reduce((s, l) => s + l.amount, 0);
    const refund = Math.abs(ls.filter((l) => l.kind === 'refund').reduce((s, l) => s + l.amount, 0));
    const fee = ls.reduce((s, l) => s + l.fee, 0);
    const status: SettleStatus = n === 0 ? (i % 5 === 0 ? 'hold' : 'pending') : n === 1 && i % 4 === 0 ? 'confirmed' : 'paid';
    db.push({
      id,
      month,
      partner,
      bizNo,
      orders: ls.length,
      sales,
      refund,
      fee,
      payout: sales - refund - fee,
      status,
      payDate: status === 'paid' ? `${prevMonth(month, -1)}-10` : '',
      memo: status === 'hold' ? '세금계산서 미수취' : '',
    });
  });
}

const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function searchSettlements(q: SettlementQuery): Promise<Settlement[]> {
  await wait();
  const kw = q.partner.trim();
  return db
    .filter((s) => !q.month || s.month === q.month)
    .filter((s) => !kw || s.partner.includes(kw) || s.bizNo.includes(kw))
    .filter((s) => !q.status || s.status === q.status)
    .map((s) => ({ ...s }));
}

export async function getSettlementLines(id: string): Promise<SettlementLine[]> {
  await wait(200);
  return (lines.get(id) ?? []).map((l) => ({ ...l }));
}

export async function changeStatus(ids: string[], status: SettleStatus, memo = '') {
  await wait(400);
  for (const s of db) {
    if (!ids.includes(s.id)) continue;
    s.status = status;
    if (status === 'paid') s.payDate = new Date().toISOString().slice(0, 10);
    if (memo) s.memo = memo;
  }
}
