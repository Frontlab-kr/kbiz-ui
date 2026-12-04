/** 예제용 가짜 주문 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export type OrderStatus = 'paid' | 'preparing' | 'shipping' | 'delivered' | 'cancelRequested' | 'returnRequested' | 'canceled';

export interface OrderItem {
  product: string;
  option: string;
  qty: number;
  price: number;
}

export interface OrderHistory {
  status: OrderStatus;
  at: string;
  by: string;
}

export interface Order {
  orderNo: string;
  orderedAt: string;
  buyer: string;
  receiver: string;
  phone: string;
  address: string;
  items: OrderItem[];
  /** 목록 표시용: '상품명 외 N건' */
  productSummary: string;
  amount: number;
  shippingFee: number;
  payMethod: string;
  status: OrderStatus;
  invoiceNo: string;
  history: OrderHistory[];
}

export interface OrderQuery {
  ordered: [string | null, string | null];
  field: 'orderNo' | 'buyer' | 'receiver';
  keyword: string;
  payMethod: string | null;
}

export const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: 'paid', label: '결제완료' },
  { value: 'preparing', label: '상품준비' },
  { value: 'shipping', label: '배송중' },
  { value: 'delivered', label: '배송완료' },
  { value: 'cancelRequested', label: '취소요청' },
  { value: 'returnRequested', label: '반품요청' },
  { value: 'canceled', label: '취소완료' },
];
export const statusLabel = Object.fromEntries(statusOptions.map((o) => [o.value, o.label])) as Record<OrderStatus, string>;

export const payMethodOptions = ['신용카드', '계좌이체', '무통장입금', '간편결제', '휴대폰결제'].map((v) => ({ value: v, label: v }));
export const searchFieldOptions = [
  { value: 'orderNo', label: '주문번호' },
  { value: 'buyer', label: '주문자' },
  { value: 'receiver', label: '수령인' },
];

const names = ['김민준', '이서연', '박도윤', '최하은', '정지호', '강수아', '조예준', '윤지유', '장시우', '임서윤', '한주원', '오하린'];
const products = ['무선 이어폰', '텀블러 500ml', '캠핑 의자', '노트북 파우치', '핸드크림 세트', '블루투스 스피커', '요가 매트', '전기 포트', '데스크 램프', '면 티셔츠'];
const options = ['기본', '블랙', '화이트', 'L', 'M', '그레이'];
const roads = ['서울시 중구 세종대로 1', '부산시 해운대구 센텀로 2', '대전시 서구 둔산로 3', '경기도 성남시 판교로 4', '광주시 북구 첨단로 5'];
const statusCycle: OrderStatus[] = ['paid', 'paid', 'preparing', 'shipping', 'shipping', 'delivered', 'delivered', 'delivered', 'cancelRequested', 'returnRequested', 'preparing', 'delivered'];
const flow: OrderStatus[] = ['paid', 'preparing', 'shipping', 'delivered'];

const pad = (n: number, len = 2) => String(n).padStart(len, '0');
const BASE = new Date(2026, 11, 4, 18, 0).getTime();
const stamp = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function makeHistory(status: OrderStatus, orderedAt: number): OrderHistory[] {
  const steps: OrderStatus[] =
    status === 'cancelRequested' ? ['paid', 'cancelRequested'] : status === 'returnRequested' ? [...flow, 'returnRequested'] : flow.slice(0, flow.indexOf(status) + 1);
  return steps.map((s, k) => ({ status: s, at: stamp(orderedAt + k * 20 * 3_600_000), by: k === 0 || s.endsWith('Requested') ? '고객' : 'admin01' }));
}

let db: Order[] = Array.from({ length: 500 }, (_, i) => {
  const t = BASE - (i * 2.3 + (i % 5)) * 3_600_000 * 2;
  const status = statusCycle[(i * 5) % statusCycle.length]!;
  const count = (i % 4) + 1;
  const items = Array.from({ length: count }, (_, k) => ({
    product: products[(i + k * 3) % products.length]!,
    option: options[(i + k) % options.length]!,
    qty: ((i + k) % 3) + 1,
    price: (((i * 7 + k * 11) % 30) + 3) * 1_000,
  }));
  const amount = items.reduce((s, it) => s + it.qty * it.price, 0);
  const d = new Date(t);
  return {
    orderNo: `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(500 - i, 5)}`,
    orderedAt: stamp(t),
    buyer: names[i % names.length]!,
    receiver: names[(i * 5) % names.length]!,
    phone: `010-0000-${pad((i * 53) % 10000, 4)}`,
    address: `${roads[i % roads.length]}, ${(i % 20) + 1}층`,
    items,
    productSummary: count > 1 ? `${items[0]!.product} 외 ${count - 1}건` : items[0]!.product,
    amount,
    shippingFee: amount >= 50_000 ? 0 : 3_000,
    payMethod: payMethodOptions[i % payMethodOptions.length]!.value,
    status,
    invoiceNo: ['shipping', 'delivered', 'returnRequested'].includes(status) ? `5${pad((i * 7919) % 100000, 5)}${pad(i, 6)}` : '',
    history: makeHistory(status, t),
  };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function searchOrders(q: OrderQuery): Promise<Order[]> {
  await wait(400);
  const kw = q.keyword.trim();
  return db.filter(
    (o) =>
      (!kw || o[q.field].includes(kw)) &&
      (!q.payMethod || o.payMethod === q.payMethod) &&
      (!q.ordered[0] || o.orderedAt.slice(0, 10) >= q.ordered[0]) &&
      (!q.ordered[1] || o.orderedAt.slice(0, 10) <= q.ordered[1]),
  );
}

/** 상태 변경. 송장번호는 배송중으로 바꿀 때 함께 보낸다. 바뀐 주문을 돌려준다. */
export async function changeOrderStatus(changes: { orderNo: string; invoiceNo?: string }[], status: OrderStatus): Promise<Order[]> {
  await wait(500);
  const map = new Map(changes.map((c) => [c.orderNo, c]));
  const now = stamp(Date.now());
  const result: Order[] = [];
  db = db.map((o) => {
    const c = map.get(o.orderNo);
    if (!c) return o;
    const next = { ...o, status, invoiceNo: c.invoiceNo ?? o.invoiceNo, history: [...o.history, { status, at: now, by: 'admin01' }] };
    result.push(next);
    return next;
  });
  return result;
}
