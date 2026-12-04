import { Collapse } from '@kbiz-ui/react';

const items = [
  { key: 'a', label: '상세 조건', children: '등록일·담당자·여신 한도 조건' },
  { key: 'b', label: '정렬 기준', children: '거래처명 오름차순' },
];

export default function Variants() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Collapse ghost items={items} defaultActiveKey="a" />
      <Collapse size="small" items={items} />
    </div>
  );
}
