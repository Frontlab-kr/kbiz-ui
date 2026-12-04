import { Transfer, type TransferItem } from '@kbiz-ui/react';

const permissions: TransferItem[] = [
  { key: 'USER_READ', title: '사용자 조회', description: '사용자 목록과 상세 정보를 봅니다.' },
  { key: 'USER_WRITE', title: '사용자 등록·수정', description: '사용자를 추가하고 정보를 고칩니다.' },
  { key: 'ROLE_ADMIN', title: '권한 그룹 관리', description: '권한 그룹을 만들고 메뉴 권한을 부여합니다.' },
  { key: 'CODE_ADMIN', title: '공통코드 관리', description: '코드 그룹과 코드를 관리합니다.' },
  { key: 'EXCEL_DOWN', title: '엑셀 다운로드', description: '조회 결과를 엑셀로 내려받습니다.' },
  { key: 'PRIVACY', title: '개인정보 열람', description: '주민·연락처 등 가려진 정보를 봅니다. 결재 후 부여됩니다.', disabled: true },
  { key: 'AUDIT_LOG', title: '접속 기록 조회', description: '사용자 접속·변경 기록을 조회합니다.' },
];

export default function Permission() {
  return (
    <Transfer
      aria-label="관리자 권한 부여"
      dataSource={permissions}
      titles={['부여 가능 권한', '부여된 권한']}
      defaultTargetKeys={['USER_READ', 'PRIVACY']}
      listHeight={300}
    />
  );
}
