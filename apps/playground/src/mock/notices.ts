/** 예제용 가짜 공지사항 서버. 모듈 안 변수에 두므로 등록·수정·삭제가 화면을 옮겨도 유지된다(새로고침하면 처음으로). */

export interface NoticeFile {
  name: string;
  size: number;
}

export interface Notice {
  id: number;
  category: string;
  title: string;
  author: string;
  /** YYYY-MM-DD */
  createdAt: string;
  views: number;
  visible: boolean;
  pinned: boolean;
  /** 게시 기간(선택) */
  period: [string | null, string | null];
  /** 본문 문단. 예제라 HTML 대신 문단 배열로 둔다. */
  body: string[];
  files: NoticeFile[];
}

export type NoticeInput = Omit<Notice, 'id' | 'author' | 'createdAt' | 'views'>;

export const categoryOptions = [
  { value: '일반', label: '일반' },
  { value: '점검', label: '점검' },
  { value: '정책', label: '정책' },
  { value: '이벤트', label: '이벤트' },
];

export const searchFieldOptions = [
  { value: 'title', label: '제목' },
  { value: 'body', label: '내용' },
  { value: 'both', label: '제목+내용' },
  { value: 'author', label: '작성자' },
];

const authors = ['운영팀', '고객지원팀', '시스템관리자', '마케팅팀'];
const subjects: Record<string, string[]> = {
  일반: ['고객센터 운영 시간 안내', '설 연휴 배송 일정 안내', '회원 등급 산정 기준 안내', '모바일 앱 업데이트 안내'],
  점검: ['정기 서버 점검 안내', '결제 시스템 점검 안내', '데이터베이스 이전 작업 안내'],
  정책: ['개인정보 처리방침 개정 안내', '이용약관 변경 안내', '환불 정책 변경 안내'],
  이벤트: ['신규 회원 가입 혜택 안내', '연말 감사 할인 행사', '리뷰 작성 적립금 행사'],
};

const fmt = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return fmt(d);
};

/** 오늘 기준 이 날수 안에 올라온 글은 새 글(N)로 표시한다. */
export const NEW_DAYS = 3;
export const isNew = (n: Notice) => n.createdAt >= daysAgo(NEW_DAYS - 1);

let db: Notice[] = Array.from({ length: 86 }, (_, i) => {
  const category = categoryOptions[i % 4]!.value;
  const list = subjects[category]!;
  const title = `${list[i % list.length]}${i % 5 === 0 ? ` (${Math.floor(i / 5) + 1}차)` : ''}`;
  return {
    id: 86 - i,
    category,
    title,
    author: authors[i % authors.length]!,
    createdAt: daysAgo(Math.floor(i * 4.3)),
    views: ((i * 7919) % 2400) + 12,
    visible: i % 11 !== 3,
    pinned: i === 2 || i === 9 || i === 17,
    period: [null, null],
    body: [
      `안녕하세요. ${authors[i % authors.length]}입니다.`,
      `${title}에 관해 알려 드립니다. 자세한 내용은 아래를 확인해 주세요.`,
      '변경 사항은 게시일부터 적용되며, 문의는 1:1 문의 또는 고객센터(0000-0000)로 해 주시기 바랍니다.',
      '항상 서비스를 이용해 주셔서 감사합니다.',
    ],
    files: i % 3 === 0 ? [{ name: `${category}_안내문.pdf`, size: 180_000 + i * 1000 }, ...(i % 6 === 0 ? [{ name: '첨부_일정표.xlsx', size: 24_576 }] : [])] : [],
  };
});
let seq = 86;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface NoticeQuery {
  field: string;
  keyword: string;
  category: string | null;
  page: number;
  pageSize: number;
}

export interface NoticeListResult {
  /** 상단 고정 글(검색과 상관없이 첫 페이지 위에 보인다) */
  pinned: Notice[];
  items: Notice[];
  total: number;
}

export async function listNotices(q: NoticeQuery): Promise<NoticeListResult> {
  await wait(250);
  const kw = q.keyword.trim();
  const hit = (n: Notice) => {
    if (!kw) return true;
    const body = n.body.join(' ');
    if (q.field === 'body') return body.includes(kw);
    if (q.field === 'both') return n.title.includes(kw) || body.includes(kw);
    if (q.field === 'author') return n.author.includes(kw);
    return n.title.includes(kw);
  };
  const sorted = [...db].sort((a, b) => b.id - a.id);
  const filtered = sorted.filter((n) => hit(n) && (!q.category || n.category === q.category));
  const start = (q.page - 1) * q.pageSize;
  return {
    pinned: q.page === 1 && !kw ? sorted.filter((n) => n.pinned && (!q.category || n.category === q.category)) : [],
    items: filtered.slice(start, start + q.pageSize),
    total: filtered.length,
  };
}

export async function getNotice(id: number): Promise<{ notice: Notice; prev: Notice | null; next: Notice | null } | null> {
  await wait(200);
  const sorted = [...db].sort((a, b) => b.id - a.id);
  const idx = sorted.findIndex((n) => n.id === id);
  if (idx < 0) return null;
  // 게시판 관습: 이전글 = 더 오래된 글(아래), 다음글 = 더 최근 글(위)
  return { notice: sorted[idx]!, prev: sorted[idx + 1] ?? null, next: sorted[idx - 1] ?? null };
}

export async function saveNotice(input: NoticeInput, id?: number): Promise<number> {
  await wait(500);
  if (id !== undefined) {
    db = db.map((n) => (n.id === id ? { ...n, ...input } : n));
    return id;
  }
  const notice: Notice = { ...input, id: ++seq, author: '운영팀', createdAt: daysAgo(0), views: 0 };
  db = [notice, ...db];
  return notice.id;
}

export async function deleteNotices(ids: number[]): Promise<void> {
  await wait(400);
  const set = new Set(ids);
  db = db.filter((n) => !set.has(n.id));
}

export const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)}MB` : `${Math.max(1, Math.round(bytes / 1024))}KB`;
