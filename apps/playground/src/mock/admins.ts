/** 관리자·권한 관리 예제용 가짜 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export type AdminStatus = 'ACTIVE' | 'LOCKED' | 'EXPIRED' | 'PENDING';

export interface Admin {
  loginId: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  role: string;
  status: AdminStatus;
  /** 최근 로그인 'YYYY-MM-DD HH:mm'. 없으면 빈 글자 */
  lastLogin: string;
  /** 비밀번호 변경일 'YYYY-MM-DD' */
  pwChangedAt: string;
  /** 접속 허용 IP. 비어 있으면 제한 없음 */
  allowIps: string[];
  useYn: boolean;
}

export interface AdminQuery {
  keyword: string;
  role: string | null;
  status: string | null;
}

export interface Role {
  id: string;
  name: string;
  /** 시스템 역할은 이름을 바꾸거나 지울 수 없다. */
  system?: boolean;
}

export const statusLabels: Record<AdminStatus, string> = { ACTIVE: '사용', LOCKED: '잠김', EXPIRED: '만료', PENDING: '승인 대기' };
export const depts = ['경영지원팀', '운영팀', '고객지원팀', '재무팀', '개발팀'];

/** 권한 종류. 순서대로 표의 열이 된다. */
export const actions = [
  { key: 'read', label: '조회' },
  { key: 'create', label: '등록' },
  { key: 'update', label: '수정' },
  { key: 'delete', label: '삭제' },
  { key: 'excel', label: '엑셀' },
  { key: 'privacy', label: '개인정보 조회' },
] as const;
export type Action = (typeof actions)[number]['key'];
export type MenuPerm = Record<Action, boolean>;
/** 역할 ID → 메뉴 키 → 권한 */
export type PermMap = Record<string, Record<string, MenuPerm>>;

export const menuGroups = [
  { name: '회원·주문', menus: [{ key: 'members', name: '회원 관리' }, { key: 'orders', name: '주문 관리' }, { key: 'customers', name: '거래처 관리' }] },
  { name: '고객 지원', menus: [{ key: 'notices', name: '공지사항' }, { key: 'inquiries', name: '1:1 문의' }] },
  { name: '시스템', menus: [{ key: 'codes', name: '공통코드' }, { key: 'admins', name: '관리자·권한' }, { key: 'accessLogs', name: '접속 이력' }] },
];
const menuKeys = menuGroups.flatMap((g) => g.menus.map((m) => m.key));

export const SUPER_ROLE = 'SUPER';

let roles: Role[] = [
  { id: SUPER_ROLE, name: '최고 관리자', system: true },
  { id: 'OPER', name: '운영 관리자', system: true },
  { id: 'CS', name: 'CS 상담원', system: true },
  { id: 'SETTLE', name: '정산 담당', system: true },
  { id: 'VIEW', name: '조회 전용', system: true },
];

const perm = (flags: string): MenuPerm =>
  Object.fromEntries(actions.map((a, i) => [a.key, flags[i] === '1'])) as MenuPerm;
const all = perm('111111');
const none = perm('000000');

let perms: PermMap = {
  SUPER: Object.fromEntries(menuKeys.map((k) => [k, all])),
  OPER: Object.fromEntries(menuKeys.map((k) => [k, k === 'admins' || k === 'codes' ? perm('100000') : perm('111110')])),
  CS: Object.fromEntries(
    menuKeys.map((k) => [k, k === 'members' ? perm('101001') : k === 'inquiries' ? perm('111010') : k === 'orders' || k === 'notices' ? perm('100000') : none]),
  ),
  SETTLE: Object.fromEntries(menuKeys.map((k) => [k, k === 'orders' || k === 'customers' ? perm('101010') : none])),
  VIEW: Object.fromEntries(menuKeys.map((k) => [k, k === 'admins' || k === 'accessLogs' ? none : perm('100000')])),
};

const names = ['김민준', '이서연', '박지호', '최수아', '정도윤', '강하은', '조현우', '윤지민', '장예준', '임채원', '한시우', '오지아', '서주원', '신하린', '권도현', '황서윤', '안유준', '송다은'];
const ids = ['mjkim', 'sylee', 'jhpark', 'sachoi', 'dyjung', 'hekang', 'hwcho', 'jmyoon', 'yjjang', 'cwlim', 'swhan', 'jaoh', 'jwseo', 'hrshin', 'dhkwon', 'syhwang', 'yjahn', 'desong'];
const roleCycle = ['OPER', 'CS', 'CS', 'SETTLE', 'VIEW', 'OPER', 'CS'];

const DAY = 86_400_000;
const date = (daysAgo: number) => new Date(Date.now() - daysAgo * DAY).toISOString().slice(0, 10);

let db: Admin[] = names.map((name, i) => {
  const status: AdminStatus = i >= 16 ? 'PENDING' : i % 7 === 3 ? 'LOCKED' : i % 11 === 9 ? 'EXPIRED' : 'ACTIVE';
  return {
    loginId: ids[i]!,
    name,
    email: `${ids[i]}@example.com`,
    phone: `010-0000-${String(1001 + i * 17).padStart(4, '0')}`,
    dept: i === 0 ? '개발팀' : depts[i % depts.length]!,
    role: i === 0 ? SUPER_ROLE : roleCycle[i % roleCycle.length]!,
    status,
    lastLogin: status === 'PENDING' ? '' : `${date(i % 5)} ${String(9 + (i % 9)).padStart(2, '0')}:${String((i * 13) % 60).padStart(2, '0')}`,
    pwChangedAt: date(((i * 23) % 130) + 1),
    allowIps: i % 4 === 0 ? ['10.0.0.0/24', '192.168.10.15'] : i % 3 === 0 ? ['10.0.0.0/24'] : [],
    useYn: status !== 'EXPIRED',
  };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function searchAdmins(q: AdminQuery): Promise<Admin[]> {
  await wait(300);
  const kw = q.keyword.trim();
  return db.filter(
    (a) => (!kw || a.name.includes(kw) || a.loginId.includes(kw)) && (!q.role || a.role === q.role) && (!q.status || a.status === q.status),
  );
}

export async function saveAdmin(admin: Admin, isNew: boolean): Promise<void> {
  await wait(400);
  if (isNew) {
    if (db.some((a) => a.loginId === admin.loginId)) throw new Error('이미 쓰는 아이디입니다.');
    db = [{ ...admin, status: 'ACTIVE', lastLogin: '', pwChangedAt: date(0) }, ...db];
  } else db = db.map((a) => (a.loginId === admin.loginId ? { ...a, ...admin } : a));
}

/** 상태만 바꾼다(잠금 해제·승인·반려). 반려하면 계정을 지운다. */
export async function changeAdminStatus(loginIds: string[], action: 'unlock' | 'approve' | 'reject'): Promise<void> {
  await wait(400);
  const set = new Set(loginIds);
  if (action === 'reject') db = db.filter((a) => !set.has(a.loginId));
  else db = db.map((a) => (set.has(a.loginId) ? { ...a, status: 'ACTIVE', useYn: true } : a));
}

export async function resetPassword(loginIds: string[]): Promise<void> {
  await wait(400);
  const set = new Set(loginIds);
  db = db.map((a) => (set.has(a.loginId) ? { ...a, pwChangedAt: date(0), status: a.status === 'LOCKED' ? 'ACTIVE' : a.status } : a));
}

export async function fetchRoles(): Promise<Role[]> {
  await wait(150);
  return roles;
}

export async function fetchPermissions(): Promise<{ roles: Role[]; perms: PermMap }> {
  await wait(300);
  return { roles, perms: structuredClone(perms) };
}

export async function savePermissions(next: { roles: Role[]; perms: PermMap }): Promise<void> {
  await wait(500);
  roles = next.roles;
  perms = structuredClone(next.perms);
}

/** 권한이 하나도 없는 메뉴 권한 표(새 역할용) */
export const emptyPerms = (): Record<string, MenuPerm> => Object.fromEntries(menuKeys.map((k) => [k, { ...none }]));
