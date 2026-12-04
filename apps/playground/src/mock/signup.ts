/** 관리자 계정 신청 예제용 가짜 서버. */

export const departmentOptions = [
  { value: 'ops', label: '운영팀' },
  { value: 'cs', label: '고객지원팀' },
  { value: 'mkt', label: '마케팅팀' },
  { value: 'dev', label: '개발팀' },
  { value: 'fin', label: '재무팀' },
];

/** 이미 쓰고 있는 아이디(예제). */
const takenIds = ['admin', 'lock', 'test', 'manager'];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function checkUserId(id: string): Promise<boolean> {
  await wait(400);
  return !takenIds.includes(id.trim().toLowerCase());
}

export interface SignupRequest {
  name: string;
  userId: string;
  email: string;
  phone: string;
  department: string | null;
  reason: string;
  agreeMarketing: boolean;
}

/** 신청을 받는다. 실제로는 비밀번호도 함께 서버로 보내지만 예제는 아무것도 저장하지 않는다. */
export async function submitSignup(_req: SignupRequest): Promise<void> {
  await wait(700);
}
