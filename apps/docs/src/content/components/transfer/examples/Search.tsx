import { Transfer, type TransferItem } from '@kbiz-ui/react';

const users: TransferItem[] = [
  { key: 'E1001', title: '김민준', description: '영업1팀 · 과장' },
  { key: 'E1002', title: '이서연', description: '인사팀 · 대리' },
  { key: 'E1003', title: '박지호', description: '영업1팀 · 사원' },
  { key: 'E1004', title: '최수아', description: '재무팀 · 차장' },
  { key: 'E1005', title: '정예준', description: '영업2팀 · 대리' },
  { key: 'E1006', title: '강하은', description: '총무팀 · 사원' },
  { key: 'E1007', title: '조도윤', description: '해외영업팀 · 과장' },
  { key: 'E1008', title: '윤지우', description: '영업2팀 · 사원', disabled: true },
  { key: 'E1009', title: '장시우', description: '기술연구소 · 책임' },
  { key: 'E1010', title: '임서준', description: '기술연구소 · 선임' },
];

export default function Search() {
  return (
    <Transfer
      aria-label="영업팀 그룹 배정"
      dataSource={users}
      titles={['사용자', '그룹 구성원']}
      showSearch
      searchPlaceholder="이름·부서로 검색"
      render={(u) => `${u.title} (${u.description})`}
    />
  );
}
