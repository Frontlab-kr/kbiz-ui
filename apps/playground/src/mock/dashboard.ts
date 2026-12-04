/** 대시보드 예제용 가짜 서버. 값은 인덱스로 계산해 늘 같게 나온다. */

export type Period = 'today' | 'week' | 'month';

export interface Stat {
  key: 'members' | 'orders' | 'sales' | 'inquiries';
  label: string;
  value: number;
  unit: string;
  /** 직전 기간 대비 증감률(%) */
  delta: number;
}

export interface DailySales {
  date: string;
  amount: number;
}

export interface OrderStatusCount {
  key: string;
  label: string;
  count: number;
}

export interface PendingTask {
  label: string;
  count: number;
  to: string;
}

export interface NoticeItem {
  id: number;
  title: string;
  date: string;
  important: boolean;
}

export interface RecentMember {
  id: string;
  name: string;
  email: string;
  grade: string;
  joined: string;
}

export interface Dashboard {
  stats: Stat[];
  daily: DailySales[];
  orderStatus: OrderStatusCount[];
  pending: PendingTask[];
  notices: NoticeItem[];
  members: RecentMember[];
}

/** 예제 기준일. 결정적으로 만들기 위해 고정한다. */
const BASE = new Date(2026, 11, 4);
const scale: Record<Period, number> = { today: 1, week: 6.4, month: 27.5 };

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const names = ['김하늘', '이도현', '박서윤', '최지안', '정예준', '강민서', '조유진', '윤시우'];
const grades = ['일반', '일반', '실버', '골드', '일반'];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function getDashboard(period: Period): Promise<Dashboard> {
  await wait(350);
  const s = scale[period];
  const p = period === 'today' ? 0 : period === 'week' ? 1 : 2;

  const daily: DailySales[] = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(BASE);
    d.setDate(BASE.getDate() - 13 + i);
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    return { date: ymd(d), amount: (((i * 7919) % 23) + 18 + (weekend ? 12 : 0)) * 410_000 };
  });

  return {
    stats: [
      { key: 'members', label: '신규 회원', value: Math.round(48 * s), unit: '명', delta: [12.5, -3.2, 8.1][p]! },
      { key: 'orders', label: '주문', value: Math.round(312 * s), unit: '건', delta: [4.8, 6.3, -1.7][p]! },
      { key: 'sales', label: '매출', value: Math.round(daily[13]!.amount * s), unit: '원', delta: [-2.4, 9.7, 3.5][p]! },
      { key: 'inquiries', label: '답변 대기 문의', value: [7, 15, 23][p]!, unit: '건', delta: [-12.5, 7.1, -4.2][p]! },
    ],
    daily,
    orderStatus: [
      { key: 'paid', label: '결제완료', count: Math.round(86 * s) },
      { key: 'ready', label: '상품준비', count: Math.round(64 * s) },
      { key: 'shipping', label: '배송중', count: Math.round(102 * s) },
      { key: 'done', label: '배송완료', count: Math.round(51 * s) },
      { key: 'cancel', label: '취소요청', count: Math.round(9 * s) },
    ],
    pending: [
      { label: '취소 요청 처리', count: Math.round(9 * s), to: '/orders' },
      { label: '답변 대기 문의', count: [7, 15, 23][p]!, to: '/inquiries' },
      { label: '배송 지연 주문', count: [3, 8, 14][p]!, to: '/orders' },
      { label: '승인 대기 관리자', count: 2, to: '/admins' },
    ],
    notices: [
      { id: 1, title: '12월 정기 점검 안내(12/10 02:00~04:00)', date: '2026-12-03', important: true },
      { id: 2, title: '연말 배송 마감 일정 안내', date: '2026-12-01', important: false },
      { id: 3, title: '개인정보 처리방침 개정 안내', date: '2026-11-27', important: true },
      { id: 4, title: '관리자 화면 신규 기능 업데이트', date: '2026-11-20', important: false },
    ],
    members: Array.from({ length: 5 }, (_, i) => {
      const d = new Date(BASE);
      d.setDate(BASE.getDate() - Math.floor(i / 2));
      return {
        id: `M${String(10520 - i).padStart(6, '0')}`,
        name: names[(i * 3) % names.length]!,
        email: `user${10520 - i}@example.com`,
        grade: grades[i % grades.length]!,
        joined: ymd(d),
      };
    }),
  };
}
