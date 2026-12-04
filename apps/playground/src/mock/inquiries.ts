/** 예제용 가짜 1:1 문의 서버. 120건을 인덱스로 결정적으로 만든다. */

export type InquiryStatus = 'waiting' | 'answered';

export interface InquiryAnswer {
  content: string;
  answeredBy: string;
  /** YYYY-MM-DD HH:mm */
  answeredAt: string;
}

export interface Inquiry {
  id: string;
  type: string;
  title: string;
  member: string;
  email: string;
  /** YYYY-MM-DD HH:mm */
  createdAt: string;
  status: InquiryStatus;
  content: string;
  orderNo: string | null;
  files: string[];
  answer: InquiryAnswer | null;
}

export interface InquiryQuery {
  period: [string | null, string | null];
  type: string | null;
  keyword: string;
}

export const typeOptions = [
  { value: '주문·결제', label: '주문·결제' },
  { value: '배송', label: '배송' },
  { value: '교환·반품', label: '교환·반품' },
  { value: '회원', label: '회원' },
  { value: '기타', label: '기타' },
];

export const answerTemplates = [
  {
    value: 'delay',
    label: '배송 지연 안내',
    text: '안녕하세요, 고객님. 문의 주신 주문은 현재 물류센터에서 출고 준비 중입니다. 1~2일 안에 출고될 예정이며, 출고되면 문자로 송장 번호를 알려 드리겠습니다. 이용에 불편을 드려 죄송합니다.',
  },
  {
    value: 'return',
    label: '교환·반품 절차 안내',
    text: '안녕하세요, 고객님. 교환·반품은 [마이페이지 > 주문 내역]에서 신청하실 수 있습니다. 신청 후 택배 기사님이 방문 회수하며, 상품 확인 후 3영업일 안에 처리됩니다.',
  },
  {
    value: 'thanks',
    label: '확인 후 처리 완료',
    text: '안녕하세요, 고객님. 말씀하신 내용을 확인하여 처리를 완료했습니다. 추가로 궁금하신 점이 있으면 언제든 문의해 주세요. 감사합니다.',
  },
];

const names = ['김하늘', '이도현', '박서윤', '최준서', '정예린', '강민재', '조유나', '윤시우', '장지안', '한태오'];
const titles: Record<string, string[]> = {
  '주문·결제': ['결제가 두 번 된 것 같아요', '쿠폰이 적용되지 않습니다', '무통장 입금 확인 부탁드립니다'],
  배송: ['배송이 언제 오나요?', '배송지를 바꾸고 싶어요', '송장 조회가 안 됩니다'],
  '교환·반품': ['사이즈 교환 문의', '불량 상품 반품 요청', '반품 회수가 안 왔어요'],
  회원: ['비밀번호 변경이 안 돼요', '회원 탈퇴 방법 문의', '적립금이 사라졌어요'],
  기타: ['매장 위치 문의', '대량 구매 문의', '제휴 제안드립니다'],
};

const pad = (n: number) => String(n).padStart(2, '0');
export const formatDateTime = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

// 지금 시각 기준으로 결정적인 간격(약 7~8시간)씩 과거로 펼친다. 앞쪽(최근) 글에 답변 대기가 몰린다.
const now = Date.now();
let db: Inquiry[] = Array.from({ length: 120 }, (_, i) => {
  const type = typeOptions[(i * 3) % 5]!.value;
  const created = new Date(now - (i * 7.5 + ((i * 13) % 5)) * 3600_000);
  const status: InquiryStatus = i < 14 || i % 9 === 4 ? 'waiting' : 'answered';
  const member = names[i % names.length]!;
  const hasOrder = type !== '회원' && type !== '기타';
  return {
    id: `Q${String(240000 + 120 - i)}`,
    type,
    title: titles[type]![i % 3]!,
    member,
    email: `user${String(i + 1).padStart(3, '0')}@example.com`,
    createdAt: formatDateTime(created),
    status,
    content: `${titles[type]![i % 3]!}\n\n안녕하세요. ${hasOrder ? '주문한 상품과 관련해' : ''} 확인 부탁드립니다. 빠른 답변 기다리겠습니다.`,
    orderNo: hasOrder ? `O2026${String(100000 + ((i * 7919) % 900000))}` : null,
    files: i % 4 === 0 ? ['캡처화면.png'] : [],
    answer:
      status === 'answered'
        ? { content: answerTemplates[i % 3]!.text, answeredBy: ['상담원 A', '상담원 B'][i % 2]!, answeredAt: formatDateTime(new Date(created.getTime() + 5 * 3600_000)) }
        : null,
  };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** 접수 후 이 시간이 지나도록 답변이 없으면 "지연"으로 본다. */
export const DELAY_HOURS = 48;
export const isDelayed = (q: Inquiry) =>
  q.status === 'waiting' && Date.now() - new Date(q.createdAt.replace(' ', 'T')).getTime() > DELAY_HOURS * 3600_000;

export async function searchInquiries(q: InquiryQuery): Promise<Inquiry[]> {
  await wait(350);
  const kw = q.keyword.trim();
  return db.filter(
    (r) =>
      (!q.type || r.type === q.type) &&
      (!q.period[0] || r.createdAt.slice(0, 10) >= q.period[0]) &&
      (!q.period[1] || r.createdAt.slice(0, 10) <= q.period[1]) &&
      (!kw || r.title.includes(kw) || r.member.includes(kw) || r.id.includes(kw) || r.content.includes(kw)),
  );
}

export async function answerInquiry(id: string, content: string): Promise<Inquiry> {
  await wait(500);
  const answer: InquiryAnswer = { content, answeredBy: '운영자(나)', answeredAt: formatDateTime(new Date()) };
  db = db.map((r) => (r.id === id ? { ...r, status: 'answered', answer } : r));
  return db.find((r) => r.id === id)!;
}
