/** 예제용 가짜 상품 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export type SaleStatus = 'onSale' | 'soldOut' | 'stopped';

export interface Product {
  code: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  cost: number;
  /** 마진율(%). 화면에서 판매가·원가로 다시 계산해 보여 준다. */
  margin?: number;
  stock: number;
  status: SaleStatus;
  visible: boolean;
  createdAt: string;
}

export interface ProductQuery {
  keyword: string;
  category: string | null;
  status: string | null;
  period: [string | null, string | null];
  lowStock: boolean;
}

export const categoryOptions = [
  { value: '가전', label: '가전' },
  { value: '가구', label: '가구' },
  { value: '생활', label: '생활' },
  { value: '패션', label: '패션' },
  { value: '식품', label: '식품' },
];

export const statusOptions: { value: SaleStatus; label: string }[] = [
  { value: 'onSale', label: '판매중' },
  { value: 'soldOut', label: '품절' },
  { value: 'stopped', label: '판매중지' },
];
export const statusLabel = Object.fromEntries(statusOptions.map((o) => [o.value, o.label])) as Record<SaleStatus, string>;

/** 재고가 이 수량 미만이면 부족으로 본다. */
export const LOW_STOCK = 10;

const names: Record<string, string[]> = {
  가전: ['무선 청소기', '공기청정기', '전기 포트', '블루투스 스피커', '제습기', '전자레인지'],
  가구: ['책상 의자', '원목 선반', '2인 소파', '수납 서랍장', '접이식 테이블'],
  생활: ['텀블러 500ml', '극세사 수건 세트', '방향제', '다용도 정리함', '욕실 매트'],
  패션: ['면 티셔츠', '데님 바지', '경량 패딩', '캔버스 운동화', '울 머플러'],
  식품: ['유기농 현미 4kg', '견과 선물 세트', '제주 감귤 5kg', '드립백 커피 30개', '김 선물 세트'],
};
const brands = ['한빛', '누리', '다온', '미래', '새봄'];
/** 카테고리별 판매가 범위(원) */
const priceRange: Record<string, [number, number]> = { 가전: [49000, 890000], 가구: [39000, 590000], 생활: [3900, 49000], 패션: [9900, 159000], 식품: [8900, 79000] };

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seeded(7);
let db: Product[] = Array.from({ length: 180 }, (_, i) => {
  const category = categoryOptions[i % categoryOptions.length]!.value;
  const list = names[category]!;
  const [lo, hi] = priceRange[category]!;
  const price = Math.round((lo + rand() * (hi - lo)) / 100) * 100;
  const stock = rand() < 0.12 ? 0 : Math.floor(rand() * 400);
  const day = String(1 + (i % 28)).padStart(2, '0');
  const month = String(1 + Math.floor(i / 28) % 12).padStart(2, '0');
  return {
    code: `P${String(10001 + i)}`,
    name: `${list[i % list.length]}${i >= list.length ? ` ${Math.floor(i / list.length) + 1}호` : ''}`,
    category,
    brand: brands[i % brands.length]!,
    price,
    cost: Math.round(price * (0.45 + rand() * 0.25) / 100) * 100,
    stock,
    status: stock === 0 ? 'soldOut' : rand() < 0.08 ? 'stopped' : 'onSale',
    visible: rand() > 0.1,
    createdAt: `2026-${month}-${day}`,
  };
});

const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function searchProducts(q: ProductQuery): Promise<Product[]> {
  await wait();
  const kw = q.keyword.trim().toLowerCase();
  return db
    .filter((p) => !kw || p.name.toLowerCase().includes(kw) || p.code.toLowerCase().includes(kw))
    .filter((p) => !q.category || p.category === q.category)
    .filter((p) => !q.status || p.status === q.status)
    .filter((p) => !q.period[0] || p.createdAt >= q.period[0])
    .filter((p) => !q.period[1] || p.createdAt <= q.period[1])
    .filter((p) => !q.lowStock || p.stock < LOW_STOCK)
    .map((p) => ({ ...p }));
}

export async function saveProducts(changes: { created: Product[]; updated: Product[]; deleted: Product[] }) {
  await wait(400);
  const gone = new Set(changes.deleted.map((p) => p.code));
  db = db.filter((p) => !gone.has(p.code));
  for (const u of changes.updated) db = db.map((p) => (p.code === u.code ? { ...u } : p));
  db = [...changes.created.map((p) => ({ ...p })), ...db];
}

let seq = 10181;
export function nextProductCode() {
  return `P${seq++}`;
}
