/**
 * 공지사항 목록의 조회 상태(페이지·검색어·분류)를 주소 쿼리(`#/notices?page=2&q=점검`)에 둔다.
 * 그래서 상세에 들어갔다가 "목록"으로 돌아와도 보던 페이지가 그대로 남는다.
 */
export interface NoticeListState {
  page: number;
  field: string;
  q: string;
  category: string | null;
}

export function readListState(path: string): NoticeListState {
  const sp = new URLSearchParams(path.split('?')[1] ?? '');
  return {
    page: Math.max(1, Number(sp.get('page')) || 1),
    field: sp.get('field') || 'title',
    q: sp.get('q') ?? '',
    category: sp.get('category') || null,
  };
}

/** 기본값은 빼고 `?page=2&q=...` 꼴로 만든다. 남길 값이 없으면 빈 문자열. */
export function toQueryString(s: NoticeListState): string {
  const sp = new URLSearchParams();
  if (s.page > 1) sp.set('page', String(s.page));
  if (s.q) {
    sp.set('field', s.field);
    sp.set('q', s.q);
  }
  if (s.category) sp.set('category', s.category);
  const str = sp.toString();
  return str ? `?${str}` : '';
}

/** 현재 경로의 쿼리 부분(`?…`)만 떼어 낸다. 상세·수정 화면이 목록 상태를 이어 받을 때 쓴다. */
export const queryOf = (path: string) => (path.includes('?') ? `?${path.split('?')[1]}` : '');
