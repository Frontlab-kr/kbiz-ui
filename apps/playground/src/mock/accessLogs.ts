/** 예제용 가짜 접속 기록 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export type LogKind = 'login' | 'logout' | 'loginFail' | 'privacyView' | 'excel' | 'permission';

export interface AccessLog {
  id: number;
  at: string;
  adminId: string;
  adminName: string;
  kind: LogKind;
  ip: string;
  menu: string;
  detail: string;
  reason: string;
}

export interface AccessLogQuery {
  period: [string | null, string | null];
  admin: string | null;
  kind: string | null;
  ip: string;
}

export const kindOptions: { value: LogKind; label: string }[] = [
  { value: 'login', label: '로그인' },
  { value: 'logout', label: '로그아웃' },
  { value: 'loginFail', label: '로그인 실패' },
  { value: 'privacyView', label: '개인정보 조회' },
  { value: 'excel', label: '엑셀 다운로드' },
  { value: 'permission', label: '권한 변경' },
];
export const kindLabel = Object.fromEntries(kindOptions.map((o) => [o.value, o.label])) as Record<LogKind, string>;

export const admins = [
  { id: 'admin01', name: '김관리' },
  { id: 'admin02', name: '이운영' },
  { id: 'cs01', name: '박상담' },
  { id: 'cs02', name: '최응대' },
  { id: 'mkt01', name: '정마케팅' },
  { id: 'dev01', name: '강개발' },
];

const kindCycle: LogKind[] = ['login', 'privacyView', 'privacyView', 'excel', 'logout', 'login', 'loginFail', 'privacyView', 'logout', 'permission'];
const menus: Record<LogKind, string[]> = {
  login: ['로그인'],
  logout: ['로그아웃'],
  loginFail: ['로그인'],
  privacyView: ['회원·주문 > 회원 관리', '회원·주문 > 주문 관리', '고객 지원 > 1:1 문의 관리'],
  excel: ['회원·주문 > 회원 관리', '회원·주문 > 주문 관리', '시스템 > 접속 이력'],
  permission: ['시스템 > 관리자·권한 관리'],
};
const reasons: Partial<Record<LogKind, string[]>> = {
  privacyView: ['배송 문의 응대', '환불 처리 확인', '회원 본인 확인 요청'],
  excel: ['월간 정산 자료', '이벤트 당첨자 발송', '내부 감사 자료'],
  permission: ['담당 업무 변경', '신규 입사자 권한 부여'],
};

const pad = (n: number, len = 2) => String(n).padStart(len, '0');
const BASE = new Date(2026, 11, 4, 18, 30).getTime();

const db: AccessLog[] = Array.from({ length: 2000 }, (_, i) => {
  const d = new Date(BASE - i * 47 * 60_000 - ((i * 13) % 40) * 60_000);
  const kind = kindCycle[(i * 3 + (i >> 3)) % kindCycle.length]!;
  const admin = admins[(i * 7) % admins.length]!;
  const menu = menus[kind][i % menus[kind].length]!;
  const detail: Record<LogKind, string> = {
    login: '로그인 성공',
    logout: '정상 로그아웃',
    loginFail: `비밀번호 불일치 (${(i % 4) + 1}회)`,
    privacyView: `회원 ${['sky', 'blue', 'star', 'moon'][i % 4]}${pad((i * 7) % 300, 3)} 휴대전화·이메일 열람`,
    excel: `${((i * 37) % 900) + 20}건 다운로드`,
    permission: `${admins[(i + 1) % admins.length]!.id} 권한 그룹 변경`,
  };
  return {
    id: i + 1,
    at: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad((i * 17) % 60)}`,
    adminId: admin.id,
    adminName: admin.name,
    kind,
    ip: kind === 'loginFail' && i % 3 === 0 ? `203.0.113.${(i % 200) + 1}` : `10.0.${(i * 7) % 4}.${((i * 11) % 50) + 10}`,
    menu,
    detail: detail[kind],
    reason: reasons[kind]?.[i % reasons[kind]!.length] ?? '',
  };
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function searchAccessLogs(q: AccessLogQuery): Promise<AccessLog[]> {
  await wait(400);
  const ip = q.ip.trim();
  return db.filter(
    (l) =>
      (!q.period[0] || l.at.slice(0, 10) >= q.period[0]) &&
      (!q.period[1] || l.at.slice(0, 10) <= q.period[1]) &&
      (!q.admin || l.adminId === q.admin) &&
      (!q.kind || l.kind === q.kind) &&
      (!ip || l.ip.startsWith(ip)),
  );
}

/** 엑셀 다운로드 사유 기록. 실제로는 서버가 이 기록을 접속 이력에 남긴다. */
export async function logExcelDownload(_count: number, _reason: string): Promise<void> {
  await wait(200);
}
