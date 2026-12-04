/** 예제용 가짜 회원 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export type MemberStatus = 'active' | 'dormant' | 'suspended' | 'withdrawn';
export type MemberGrade = 'VIP' | 'GOLD' | 'SILVER' | 'BASIC';

export interface Member {
  id: number;
  userId: string;
  name: string;
  grade: MemberGrade;
  status: MemberStatus;
  /** 원본 번호. 화면에는 가운데를 가린 값을 보여 준다. */
  phone: string;
  email: string;
  joinedAt: string;
  lastLoginAt: string;
  totalOrder: number;
  marketing: boolean;
  memo: string;
}

export interface MemberOrder {
  orderNo: string;
  orderedAt: string;
  product: string;
  amount: number;
  status: string;
}

export interface MemberQuery {
  field: 'name' | 'userId' | 'email' | 'phone';
  keyword: string;
  grade: string | null;
  statuses: string[];
  joined: [string | null, string | null];
  marketing: 'all' | 'Y' | 'N';
}

export const searchFieldOptions = [
  { value: 'name', label: '이름' },
  { value: 'userId', label: '아이디' },
  { value: 'email', label: '이메일' },
  { value: 'phone', label: '휴대전화' },
];

export const gradeOptions: { value: MemberGrade; label: string }[] = [
  { value: 'VIP', label: 'VIP' },
  { value: 'GOLD', label: '골드' },
  { value: 'SILVER', label: '실버' },
  { value: 'BASIC', label: '일반' },
];

export const statusOptions: { value: MemberStatus; label: string }[] = [
  { value: 'active', label: '정상' },
  { value: 'dormant', label: '휴면' },
  { value: 'suspended', label: '정지' },
  { value: 'withdrawn', label: '탈퇴' },
];

export const statusLabel = Object.fromEntries(statusOptions.map((o) => [o.value, o.label])) as Record<MemberStatus, string>;
export const gradeLabel = Object.fromEntries(gradeOptions.map((o) => [o.value, o.label])) as Record<MemberGrade, string>;

/** 010-1234-5678 → 010-****-5678 */
export const maskPhone = (phone: string) => phone.replace(/^(\d{3})-\d{3,4}-(\d{4})$/, '$1-****-$2');
/** hong@example.com → ho**@example.com */
export const maskEmail = (email: string) => email.replace(/^(.{2})[^@]*/, (_, a: string) => `${a}**`);
/** 홍길동 → 홍*동 */
export const maskName = (name: string) => (name.length < 3 ? `${name[0]}*` : `${name[0]}${'*'.repeat(name.length - 2)}${name.at(-1)}`);

const lastNames = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오'];
const firstNames = ['민준', '서연', '도윤', '하은', '지호', '수아', '예준', '지유', '시우', '서윤', '주원', '하린', '은우', '지아', '건우'];
const idWords = ['sky', 'blue', 'happy', 'star', 'moon', 'sun', 'tree', 'river', 'cloud', 'mint'];
const products = ['무선 이어폰', '텀블러 500ml', '캠핑 의자', '노트북 파우치', '핸드크림 세트', '블루투스 스피커', '요가 매트', '전기 포트'];

const pad = (n: number, len = 2) => String(n).padStart(len, '0');
const day = (base: number, offset: number) => {
  const d = new Date(base - offset * 86_400_000);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const BASE = new Date(2026, 11, 4).getTime();

let db: Member[] = Array.from({ length: 300 }, (_, i) => {
  const word = idWords[i % idWords.length]!;
  const joinedOffset = 30 + ((i * 37) % 1400);
  const n = i + 1;
  const status: MemberStatus = n % 23 === 0 ? 'withdrawn' : n % 13 === 0 ? 'suspended' : n % 7 === 0 ? 'dormant' : 'active';
  return {
    id: i + 1,
    userId: `${word}${pad(i + 1, 3)}`,
    name: `${lastNames[i % lastNames.length]}${firstNames[(i * 7) % firstNames.length]}`,
    grade: (['BASIC', 'SILVER', 'BASIC', 'GOLD', 'BASIC', 'SILVER', 'VIP'] as const)[i % 7]!,
    status,
    phone: `010-0000-${pad(1000 + ((i * 47) % 9000), 4)}`,
    email: `${word}${i + 1}@example.com`,
    joinedAt: day(BASE, joinedOffset),
    lastLoginAt: day(BASE, status === 'dormant' ? 370 + (i % 90) : status === 'withdrawn' ? 20 + (i % 25) : (i * 3) % Math.min(joinedOffset, 60)),
    totalOrder: ((i * 7919) % 300) * 10_000 + ((i * 13) % 10) * 1_000,
    marketing: i % 3 !== 0,
    memo: '',
  };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function searchMembers(q: MemberQuery): Promise<Member[]> {
  await wait(400);
  const kw = q.keyword.trim().toLowerCase();
  return db.filter(
    (m) =>
      (!kw || String(m[q.field]).toLowerCase().includes(kw)) &&
      (!q.grade || m.grade === q.grade) &&
      (!q.statuses.length || q.statuses.includes(m.status)) &&
      (!q.joined[0] || m.joinedAt >= q.joined[0]) &&
      (!q.joined[1] || m.joinedAt <= q.joined[1]) &&
      (q.marketing === 'all' || m.marketing === (q.marketing === 'Y')),
  );
}

export async function changeMemberStatus(ids: number[], status: MemberStatus, _reason: string): Promise<void> {
  await wait(500);
  const set = new Set(ids);
  db = db.map((m) => (set.has(m.id) ? { ...m, status } : m));
}

export async function saveMemberMemo(id: number, memo: string): Promise<void> {
  await wait(300);
  db = db.map((m) => (m.id === id ? { ...m, memo } : m));
}

/** 개인정보 열람. 실제로는 서버가 사유와 함께 접속 기록을 남기고 원본을 돌려준다. */
export async function revealMember(id: number, _reason: string): Promise<Pick<Member, 'name' | 'phone' | 'email'>> {
  await wait(300);
  const m = db.find((x) => x.id === id)!;
  return { name: m.name, phone: m.phone, email: m.email };
}

export async function fetchMemberOrders(id: number): Promise<MemberOrder[]> {
  await wait(250);
  const count = id % 6;
  return Array.from({ length: count }, (_, k) => ({
    orderNo: `2026${pad(((id + k) % 11) + 1)}${pad(((id * 3 + k) % 27) + 1)}-${pad(id * 10 + k, 5)}`,
    orderedAt: day(BASE, k * 17 + (id % 9)),
    product: products[(id + k) % products.length]!,
    amount: (((id + k) * 37) % 20 + 1) * 5_000,
    status: k === 0 ? '배송중' : '배송완료',
  }));
}
