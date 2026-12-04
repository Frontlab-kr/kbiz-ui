/** 공통코드 관리 예제용 가짜 서버. 실제 화면에서는 이 자리에 API 호출이 들어간다. */

export interface CodeGroup {
  groupCode: string;
  groupName: string;
  description: string;
  useYn: boolean;
  sortOrder: number;
  /** 등록일. 저장 전 신규 행은 빈 글자다. */
  regDate: string;
}

export interface CodeItem {
  code: string;
  codeName: string;
  sortOrder: number;
  useYn: boolean;
  remark: string;
  attr1: string;
  attr2: string;
  /** 등록일. 저장 전 신규 행은 빈 글자다. */
  regDate: string;
}

export interface CodeQuery {
  groupCode: string;
  groupName: string;
  useYn: string | null;
}

type Seed = [groupCode: string, groupName: string, description: string, items: [code: string, name: string, attr1?: string][]];

const seeds: Seed[] = [
  ['GENDER', '성별', '회원 성별', [['M', '남성'], ['F', '여성'], ['U', '선택 안 함']]],
  ['MEMBER_GRADE', '회원 등급', '구매 실적 기준 등급', [['BRONZE', '브론즈', '0'], ['SILVER', '실버', '1'], ['GOLD', '골드', '3'], ['VIP', 'VIP', '5']]],
  ['MEMBER_STATUS', '회원 상태', '', [['ACTIVE', '정상'], ['DORMANT', '휴면'], ['SUSPENDED', '이용 정지'], ['WITHDRAWN', '탈퇴']]],
  ['ORDER_STATUS', '주문 상태', '주문 처리 단계', [['ORDERED', '주문 접수'], ['PAID', '결제 완료'], ['PREPARING', '상품 준비 중'], ['SHIPPING', '배송 중'], ['DELIVERED', '배송 완료'], ['CANCELED', '주문 취소'], ['RETURNED', '반품']]],
  ['PAY_METHOD', '결제 수단', '', [['CARD', '신용카드'], ['BANK', '계좌이체'], ['VBANK', '가상계좌'], ['PHONE', '휴대폰 결제'], ['POINT', '포인트']]],
  ['INQUIRY_TYPE', '문의 유형', '1:1 문의 분류', [['ORDER', '주문·결제'], ['DELIVERY', '배송'], ['RETURN', '취소·반품·교환'], ['ACCOUNT', '회원 정보'], ['ETC', '기타']]],
  ['NOTICE_CATEGORY', '공지 분류', '', [['GENERAL', '일반'], ['EVENT', '이벤트'], ['SYSTEM', '시스템 점검'], ['POLICY', '약관·정책']]],
  ['BANK', '은행', '환불 계좌 은행. 추가 속성1은 금융기관 코드', [['KB', 'KB국민은행', '004'], ['SH', '신한은행', '088'], ['WR', '우리은행', '020'], ['HN', '하나은행', '081'], ['NH', 'NH농협은행', '011'], ['IBK', 'IBK기업은행', '003'], ['KAKAO', '카카오뱅크', '090'], ['TOSS', '토스뱅크', '092']]],
  ['DEPT', '부서', '관리자 소속 부서', [['MGMT', '경영지원팀'], ['OPS', '운영팀'], ['CS', '고객지원팀'], ['FIN', '재무팀'], ['DEV', '개발팀']]],
  ['DELIVERY_CO', '택배사', '추가 속성1은 배송 조회 URL 키', [['CJ', 'CJ대한통운', 'cj'], ['HANJIN', '한진택배', 'hanjin'], ['LOTTE', '롯데택배', 'lotte'], ['POST', '우체국택배', 'epost'], ['LOGEN', '로젠택배', 'logen']]],
  ['CUSTOMER_KIND', '거래처 구분', '', [['B', '매입'], ['S', '매출']]],
  ['YN', '예/아니요', '', [['Y', '예'], ['N', '아니요']]],
  ['REGION', '지역', '시·도', [['SEOUL', '서울특별시'], ['BUSAN', '부산광역시'], ['INCHEON', '인천광역시'], ['DAEGU', '대구광역시'], ['GWANGJU', '광주광역시'], ['DAEJEON', '대전광역시'], ['GYEONGGI', '경기도'], ['JEJU', '제주특별자치도']]],
  ['CLAIM_REASON', '반품 사유', '', [['CHANGE_MIND', '단순 변심'], ['DEFECT', '상품 불량'], ['WRONG', '오배송'], ['LATE', '배송 지연']]],
  ['LOGIN_RESULT', '로그인 결과', '접속 이력 결과 구분', [['SUCCESS', '성공'], ['FAIL_PW', '비밀번호 오류'], ['LOCKED', '계정 잠김'], ['IP_DENIED', '허용되지 않은 IP']]],
];

const day = (i: number) => `2025-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`;

let groups: CodeGroup[] = seeds.map(([groupCode, groupName, description], i) => ({
  groupCode,
  groupName,
  description,
  useYn: groupCode !== 'CLAIM_REASON',
  sortOrder: (i + 1) * 10,
  regDate: day(i),
}));

let items: Record<string, CodeItem[]> = Object.fromEntries(
  seeds.map(([groupCode, , , list], gi) => [
    groupCode,
    list.map(([code, codeName, attr1 = ''], i) => ({
      code,
      codeName,
      sortOrder: i + 1,
      useYn: !(groupCode === 'MEMBER_STATUS' && code === 'WITHDRAWN'),
      remark: '',
      attr1,
      attr2: '',
      regDate: day(gi + i),
    })),
  ]),
);

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);

export async function searchCodeGroups(q: CodeQuery): Promise<CodeGroup[]> {
  await wait(300);
  const code = q.groupCode.trim().toUpperCase();
  const name = q.groupName.trim();
  return groups
    .filter((g) => (!code || g.groupCode.includes(code)) && (!name || g.groupName.includes(name)) && (!q.useYn || g.useYn === (q.useYn === 'Y')))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function fetchCodeItems(groupCode: string): Promise<CodeItem[]> {
  await wait(200);
  return [...(items[groupCode] ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);
}

interface Changes<T> {
  created: T[];
  updated: T[];
  deleted: T[];
}

/** 코드 그룹 변경과 한 그룹의 상세 코드 변경을 한 번에(한 트랜잭션으로) 저장한다. */
export async function saveCodes(req: { groups: Changes<CodeGroup>; groupCode: string | null; items: Changes<CodeItem> }): Promise<void> {
  await wait(500);
  const removed = new Set(req.groups.deleted.map((g) => g.groupCode));
  const updated = new Map(req.groups.updated.map((g) => [g.groupCode, g]));
  groups = groups.filter((g) => !removed.has(g.groupCode)).map((g) => updated.get(g.groupCode) ?? g);
  for (const g of req.groups.created) {
    groups.push({ ...g, regDate: today() });
    items[g.groupCode] = [];
  }
  for (const code of removed) delete items[code];

  if (req.groupCode && items[req.groupCode]) {
    const gone = new Set(req.items.deleted.map((c) => c.code));
    const changed = new Map(req.items.updated.map((c) => [c.code, c]));
    items = {
      ...items,
      [req.groupCode]: [
        ...items[req.groupCode]!.filter((c) => !gone.has(c.code)).map((c) => changed.get(c.code) ?? c),
        ...req.items.created.map((c) => ({ ...c, regDate: today() })),
      ],
    };
  }
}
