import { Collapse } from '@kbiz-ui/react';

const faq = [
  { key: 'q1', label: '여신 한도는 누가 바꿀 수 있나요?', children: '영업팀장 이상만 바꿀 수 있습니다.' },
  { key: 'q2', label: '거래처를 삭제하면 전표도 지워지나요?', children: '아니요. 사용 안 함으로 바뀌고 전표는 남습니다.' },
  { key: 'q3', label: '사업자번호가 중복되면?', children: '저장할 때 중복 확인 메시지가 나옵니다.' },
];

export default function Accordion() {
  return <Collapse accordion items={faq} defaultActiveKey="q1" />;
}
